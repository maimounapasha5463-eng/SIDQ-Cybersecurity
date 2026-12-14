// Bridge between the Node server and the Weka models (ml/src/SidqServe.java).
// Keeps one long-running Java process and talks to it over stdin/stdout (Base64 per line).
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'ml'), MODEL = path.join(DIR, 'model');
const JAR = process.env.WEKA_JAR || path.join(DIR, 'weka.jar');

function missing() {
  if (process.env.ML_CMD) return null; // test hook: any command speaking the same protocol
  if (!fs.existsSync(JAR)) return 'no_weka_jar';
  if (!fs.existsSync(path.join(DIR, 'out', 'SidqServe.class'))) return 'not_compiled';
  if (!['header.model', 'rf.model', 'knn.model'].every(f => fs.existsSync(path.join(MODEL, f)))) return 'no_model';
  return null;
}
function command() {
  if (process.env.ML_CMD) { const p = process.env.ML_CMD.split(' '); return [p[0], p.slice(1)]; }
  return ['java', ['-Xmx768m', '-cp', JAR + path.delimiter + path.join(DIR, 'out'), 'SidqServe', MODEL]];
}
function metrics() { try { return JSON.parse(fs.readFileSync(path.join(MODEL, 'metrics.json'), 'utf8')); } catch (e) { return null; } }

let proc = null, readyP = null, readyRes = null, pending = [], dead = null, chain = Promise.resolve();
function fail(reason) {
  dead = reason; proc = null;
  pending.splice(0).forEach(p => { clearTimeout(p.t); p.res(null); });
  if (readyRes) readyRes(false);
}
function start() {
  if (proc) return readyP;
  dead = null; let buf = '';
  readyP = new Promise(r => { readyRes = r; });
  const [c, args] = command();
  try { proc = spawn(c, args, { stdio: ['pipe', 'pipe', 'ignore'] }); } catch (e) { fail('no_java'); return readyP; }
  proc.on('error', () => fail('no_java'));
  proc.on('exit', () => fail('exited'));
  proc.stdin.on('error', () => {});
  proc.stdout.setEncoding('utf8');
  proc.stdout.on('data', d => {
    buf += d; let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (l === 'READY') readyRes(true);
      else if ((l.startsWith('RF=') || l === 'ERR') && pending.length) { const p = pending.shift(); clearTimeout(p.t); p.res(l); }
    }
  });
  setTimeout(() => readyRes(false), 60000).unref();
  return readyP;
}
function ask(text) {
  return new Promise(async res => {
    const ok = await start();
    if (!ok || !proc) return res(null);
    const p = { res, t: setTimeout(() => { const i = pending.indexOf(p); if (i >= 0) pending.splice(i, 1); res(null); }, 10000) };
    pending.push(p);
    proc.stdin.write(Buffer.from(text, 'utf8').toString('base64') + '\n');
  });
}
async function predict(text) {
  const why = missing();
  if (why) return { status: 'off', reason: why };
  const line = await (chain = chain.then(() => ask(text), () => ask(text)));
  const m = line && line.match(/^RF=([\d.]+);KNN=([\d.]+)$/);
  if (!m) return { status: 'off', reason: dead || 'no_answer' };
  return { status: 'ok', rf: +m[1], knn: +m[2], metrics: metrics() };
}
module.exports = { predict, missing };
