// SIDQ backend: serves the prototype and performs live URL checks.
// Zero dependencies. Requires Node 18+.   Run:  node server.js
// It NEVER opens or fetches the submitted link. It only asks third-party
// services (RDAP, Google Web Risk, VirusTotal, OpenPhish feed) about it.
const http = require('http'), fs = require('fs'), path = require('path'), net = require('net');
const ml = require('./ml');

// ---- minimal .env loader (no dependency) ----
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) {}

const PORT = +process.env.PORT || 3000;
const WEBRISK_KEY = process.env.WEBRISK_API_KEY || '';
const VT_KEY = process.env.VIRUSTOTAL_API_KEY || '';
const OPENPHISH_ON = (process.env.OPENPHISH || 'on') !== 'off';
// Base URLs are overridable only so the logic can be tested against mocks.
const RDAP_BASE = process.env.RDAP_BASE || 'https://rdap.org/domain/';
const WEBRISK_BASE = process.env.WEBRISK_BASE || 'https://webrisk.googleapis.com/v1/uris:search';
const VT_BASE = process.env.VT_BASE || 'https://www.virustotal.com/api/v3/urls/';
const OPENPHISH_URL = process.env.OPENPHISH_URL || 'https://openphish.com/feed.txt';
const TIMEOUT = 8000;

// ---- validation: only public domain names, never IPs / localhost / internal ----
const SECOND_LEVEL = new Set(['co', 'com', 'net', 'org', 'gov', 'ac', 'sch', 'edu', 'mil']);
function parseTarget(raw) {
  if (typeof raw !== 'string' || raw.length > 2048) return null;
  let u;
  try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()); } catch (e) { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const h = u.hostname.toLowerCase().replace(/\.$/, '');
  if (!h || h.length > 253 || net.isIP(h) || h.startsWith('[') || !h.includes('.')) return null;
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(h)) return null;
  if (/\.(local|localhost|internal|lan|home|corp|test|invalid|example)$/.test(h)) return null;
  const tld = h.split('.').pop();
  if (!/^[a-z]{2,24}$|^xn--[a-z0-9-]+$/.test(tld)) return null;
  // Query string and fragment are dropped: they can hold personal tokens.
  return { host: h, url: u.protocol + '//' + h + (u.port ? ':' + u.port : '') + u.pathname };
}
function registrable(h) {
  const p = h.split('.');
  if (p.length >= 3 && p[p.length - 2].length <= 3 && SECOND_LEVEL.has(p[p.length - 2])) return p.slice(-3).join('.');
  return p.slice(-2).join('.');
}

// ---- tiny helpers ----
const sig = () => AbortSignal.timeout(TIMEOUT);
async function getJson(url, opts = {}) {
  const r = await fetch(url, { signal: sig(), redirect: 'follow', ...opts });
  return { status: r.status, json: r.status === 200 ? await r.json().catch(() => null) : null, r };
}

// ---- sources ----
async function srcRdap(host) {
  try {
    const dom = registrable(host);
    const { status, json } = await getJson(RDAP_BASE + encodeURIComponent(dom), { headers: { accept: 'application/rdap+json' } });
    if (status === 404) return { status: 'notfound', domain: dom };
    if (status !== 200 || !json) return { status: 'error', domain: dom };
    const ev = (json.events || []).find(e => e.eventAction === 'registration');
    let registrar = null;
    (json.entities || []).forEach(en => {
      if ((en.roles || []).includes('registrar') && en.vcardArray) {
        const fn = (en.vcardArray[1] || []).find(v => v[0] === 'fn'); if (fn) registrar = fn[3];
      }
    });
    if (!ev) return { status: 'ok', domain: dom, registered: null, ageDays: null, registrar };
    const d = new Date(ev.eventDate);
    return { status: 'ok', domain: dom, registered: d.toISOString().slice(0, 10), ageDays: Math.floor((Date.now() - d) / 864e5), registrar };
  } catch (e) { return { status: 'error' }; }
}
async function srcWebRisk(url) {
  if (!WEBRISK_KEY) return { status: 'off' };
  try {
    const q = new URLSearchParams();
    ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE'].forEach(t => q.append('threatTypes', t));
    q.set('uri', url);
    const { status, json } = await getJson(WEBRISK_BASE + '?' + q, { headers: { 'x-goog-api-key': WEBRISK_KEY } });
    if (status !== 200 || !json) return { status: 'error' };
    const t = json.threat && json.threat.threatTypes;
    return { status: 'ok', flagged: !!(t && t.length), threats: t || [] };
  } catch (e) { return { status: 'error' }; }
}
async function srcVirusTotal(url) {
  if (!VT_KEY) return { status: 'off' };
  try {
    const id = Buffer.from(url).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
    const { status, json } = await getJson(VT_BASE + id, { headers: { 'x-apikey': VT_KEY } });
    if (status === 404) return { status: 'notfound' }; // never analysed by VirusTotal
    if (status !== 200 || !json) return { status: 'error' };
    const s = (json.data && json.data.attributes && json.data.attributes.last_analysis_stats) || {};
    return { status: 'ok', malicious: s.malicious || 0, suspicious: s.suspicious || 0, harmless: s.harmless || 0, total: Object.values(s).reduce((a, b) => a + b, 0) };
  } catch (e) { return { status: 'error' }; }
}
let feed = { at: 0, urls: new Set(), hosts: new Set(), ok: false };
async function srcOpenPhish(host, url) {
  if (!OPENPHISH_ON) return { status: 'off' };
  try {
    if (Date.now() - feed.at > 36e5) {
      const r = await fetch(OPENPHISH_URL, { signal: sig() });
      if (!r.ok) throw new Error('feed ' + r.status);
      const urls = new Set(), hosts = new Set();
      (await r.text()).split(/\r?\n/).forEach(l => { const p = parseTarget(l); if (p) { urls.add(p.url.replace(/\/$/, '')); hosts.add(p.host); } });
      feed = { at: Date.now(), urls, hosts, ok: true };
    }
    const exact = feed.urls.has(url.replace(/\/$/, ''));
    return { status: 'ok', flagged: exact || feed.hosts.has(host), exact };
  } catch (e) { feed.at = Date.now() - 36e5 + 6e4; return { status: 'error' }; } // retry in a minute
}

// ---- rate limit + cache ----
const hits = new Map(); const cache = new Map();
function limited(ip) {
  const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 6e4);
  a.push(now); hits.set(ip, a);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < 6e4)) hits.delete(k);
  return a.length > 40;
}

async function checkUrl(t) {
  const c = cache.get(t.url);
  if (c && Date.now() - c.at < 6e5) return c.data;
  const [rdap, webrisk, virustotal, openphish] = await Promise.all([srcRdap(t.host), srcWebRisk(t.url), srcVirusTotal(t.url), srcOpenPhish(t.host, t.url)]);
  const data = { host: t.host, checkedAt: new Date().toISOString(), sources: { rdap, webrisk, virustotal, openphish } };
  cache.set(t.url, { at: Date.now(), data });
  if (cache.size > 2000) cache.delete(cache.keys().next().value);
  return data;
}

// ---- HTTP ----
const STATIC = { '/': 'index.html', '/index.html': 'index.html', '/styles.css': 'styles.css', '/app.js': 'app.js' };
const MIME = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8' };
function send(res, code, obj, extra = {}) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra });
  res.end(JSON.stringify(obj));
}
const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || '';
  const cors = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ? { 'access-control-allow-origin': origin, vary: 'origin', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS' } : {};
  const p = req.url.split('?')[0];
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (p === '/api/status') return send(res, 200, { ok: true, sources: { rdap: true, webrisk: !!WEBRISK_KEY, virustotal: !!VT_KEY, openphish: OPENPHISH_ON, ml: !ml.missing() } }, cors);
  if (p === '/api/check-url' && req.method === 'POST') {
    const ip = req.socket.remoteAddress || '?';
    if (limited(ip)) return send(res, 429, { error: 'rate_limited' }, cors);
    let body = ''; let big = false;
    req.on('data', d => { body += d; if (body.length > 4096) { big = true; req.destroy(); } });
    req.on('end', async () => {
      if (big) return;
      let j; try { j = JSON.parse(body); } catch (e) { return send(res, 400, { error: 'bad_json' }, cors); }
      const t = parseTarget(j && j.url);
      if (!t) return send(res, 400, { error: 'invalid_url' }, cors);
      try { send(res, 200, await checkUrl(t), cors); } catch (e) { send(res, 500, { error: 'server_error' }, cors); }
    });
    return;
  }
  // Ollama AI: forward message text only to our local Python server (never to an external AI API).
  if (p === '/api/ai' && req.method === 'POST') {
    const ip = req.socket.remoteAddress || '?';
    if (limited(ip)) return send(res, 429, { error: 'rate_limited' }, cors);
    let body = '', tooLarge = false;
    req.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body, 'utf8') > 8192) { tooLarge = true; req.destroy(); }
    });
    req.on('end', async () => {
      if (tooLarge) return;
      let j; try { j = JSON.parse(body); } catch (_) { return send(res, 400, { error: 'bad_json' }, cors); }
      const text = j && typeof j.text === 'string' ? j.text.trim() : '';
      if (!text || text.length > 2000) return send(res, 400, { error: 'invalid_message' }, cors);
      try {
        const r = await fetch('http://127.0.0.1:8765/analyze', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ text }),
          signal: AbortSignal.timeout(90000)
        });
        const data = await r.json();
        return send(res, r.ok ? 200 : 503, data, cors);
      } catch (e) {
        return send(res, 503, { error: 'ai_unavailable' }, cors);
      }
    });
    return;
  }
  // WhatsApp Style Guard: on-device profiling, no disk persistence.
  if ((p === '/api/style/profile' || p === '/api/style/compare') && req.method === 'POST') {
    const ip = req.socket.remoteAddress || '?';
    if (limited(ip)) return send(res, 429, { error: 'rate_limited' }, cors);
    const maxBytes = p.endsWith('profile') ? 180000 : 16000;
    let parts = [], count = 0, tooLarge = false;
    req.on('data', chunk => {
      count += chunk.length;
      if (count > maxBytes) { tooLarge = true; parts = []; }
      else if (!tooLarge) parts.push(chunk);
    });
    req.on('end', async () => {
      if (tooLarge) return send(res, 413, { error: 'request_too_large' }, cors);
      let data;
      try { data = JSON.parse(Buffer.concat(parts).toString('utf8')); }
      catch (_) { return send(res, 400, { error: 'bad_json' }, cors); }
      try {
        const remotePath = p.endsWith('profile') ? '/style/profile' : '/style/compare';
        const response = await fetch('http://127.0.0.1:8765' + remotePath, {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify(data), signal: AbortSignal.timeout(90000)
        });
        const result = await response.json();
        return send(res, response.status, result, cors);
      } catch (_) { return send(res, 503, { error: 'ai_unavailable' }, cors); }
    });
    return;
  }
  if (p === '/api/ml' && req.method === 'POST') {
    const ip = req.socket.remoteAddress || '?';
    if (limited(ip)) return send(res, 429, { error: 'rate_limited' }, cors);
    let body = ''; let big = false;
    req.on('data', d => { body += d; if (body.length > 16384) { big = true; req.destroy(); } });
    req.on('end', async () => {
      if (big) return;
      let j; try { j = JSON.parse(body); } catch (e) { return send(res, 400, { error: 'bad_json' }, cors); }
      const text = j && typeof j.text === 'string' ? j.text.slice(0, 2000) : '';
      if (!text.trim()) return send(res, 400, { error: 'empty' }, cors);
      try { send(res, 200, await ml.predict(text), cors); } catch (e) { send(res, 500, { error: 'server_error' }, cors); }
    });
    return;
  }
  if (req.method === 'GET' && STATIC[p]) {
    const f = STATIC[p];
    return fs.readFile(path.join(__dirname, f), (e, buf) => {
      if (e) { res.writeHead(404); return res.end('Not found'); }
      res.writeHead(200, { 'content-type': MIME[f.split('.').pop()], 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' });
      res.end(buf);
    });
  }
  res.writeHead(404); res.end('Not found');
});
if (require.main === module) server.listen(PORT, () => {
  console.log('SIDQ running at http://localhost:' + PORT);
  console.log('Live sources -> RDAP: on | OpenPhish: ' + (OPENPHISH_ON ? 'on' : 'off') + ' | Google Web Risk: ' + (WEBRISK_KEY ? 'on' : 'no key') + ' | VirusTotal: ' + (VT_KEY ? 'on' : 'no key') + ' | ML (Weka): ' + (ml.missing() ? 'off (' + ml.missing() + ')' : 'on'));
});
module.exports = { server, parseTarget, registrable };
