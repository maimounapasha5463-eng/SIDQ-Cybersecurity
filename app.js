const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang='en',mode='url',last=null,img=false;
const x=p=>p[lang=='ar'?1:0],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const T={
tag:['Beyond Detecting Scams. Understanding Them.','لا نكتفي بكشف الاحتيال، بل نفهمه.'],
hero:['Think Before You Trust.','فكّر قبل أن تثق.'],
sub:['SIDQ checks the whole interaction: what the message says, who claims to be writing, what you are asked to do, and where the link leads.','يفحص صدق التفاعل كاملاً: ما تقوله الرسالة، ومن يدّعي إرسالها، وما يُطلب منك، وإلى أين يقود الرابط.'],
cta1:['Check Something Suspicious','افحص شيئاً مشبوهاً'],cta2:['How SIDQ Works','كيف يعمل صدق'],
t_url:['Website or link','موقع أو رابط'],t_msg:['Message','رسالة'],t_img:['Screenshot','لقطة شاشة'],t_org:['Organization','جهة'],
phu:['https://example.ae/…','https://example.ae/…'],phm:['Paste the SMS, WhatsApp message or email here','ألصق رسالة SMS أو واتساب أو بريداً هنا'],pho:['Extracted text appears here (simulated OCR)','يظهر النص المستخرج هنا (محاكاة OCR)'],
drop:['Drop an image here or tap to choose (PNG, JPG, WebP, max 5 MB)','أسقط صورة هنا أو اضغط للاختيار (PNG, JPG, WebP، حتى 5 ميغابايت)'],
priv:['Never submit passwords, OTPs or full card numbers. Message text is sent to your local SIDQ server and, when running, the local Ollama AI service. Screenshots stay in your browser; URLs may be checked by enabled reputation services.','لا ترسل كلمات المرور أو رموز التحقق أو أرقام البطاقات كاملة. يُرسل نص الرسالة إلى خادم صدق المحلي وخدمة Ollama المحلية إذا كانت تعمل. تبقى الصور في المتصفح وقد تُفحص الروابط بمصادر السمعة المفعّلة.'],
consent:['I agree to local text analysis by SIDQ and, if running, Ollama AI. Any URLs may be checked with enabled external reputation services. Uploaded images remain in my browser.','أوافق على تحليل النص محلياً بواسطة صدق وOllama إذا كانت تعمل. وقد تُفحص الروابط لدى خدمات السمعة المفعّلة. تبقى الصور المرفوعة في المتصفح.'],
go:['Analyze Now','حلّل الآن'],demo:['Try a sample: ','جرّب مثالاً: '],
needc:['Please tick the consent box first.','يرجى الموافقة أولاً.'],badu:['Enter a valid link (e.g. https://example.ae).','أدخل رابطاً صالحاً.'],needm:['Paste a message first.','ألصق رسالة أولاً.'],needi:['Choose a valid image first.','اختر صورة صالحة أولاً.'],badf:['Only PNG, JPG or WebP images up to 5 MB are accepted.','الصور المقبولة PNG أو JPG أو WebP حتى 5 ميغابايت.'],
needn:['Enter the organization name.','أدخل اسم الجهة.'],
n_style:['Style Guard','حارس أسلوب الكتابة'],n_scan:['Scan','فحص'],n_verify:['Verify an Organization','التحقق من جهة'],n_after:['After-Scam Help','بعد الاحتيال'],n_report:['Report','الإبلاغ'],n_learn:['Learn','تعلّم'],
h_how:['Three-layer verification','التحقق بثلاث طبقات'],
l1:['1 · Link safety','١ · أمان الرابط'],l1d:['Domain patterns, redirects, reputation sources.','أنماط النطاق وإعادة التوجيه ومصادر السمعة.'],
l2:['2 · Identity','٢ · الهوية'],l2d:['Does the claimed organization exist, and does the website match its official domain?','هل الجهة المدّعاة موجودة وهل الموقع يطابق نطاقها الرسمي؟'],
l3:['3 · Intent','٣ · القصد'],l3d:['What are you asked to do? Pressure, payments, OTPs.','ماذا يُطلب منك؟ ضغط، دفع، رموز تحقق.'],
why:['A clean link does not make a message genuine, and a registered company does not prove the sender represents it. SIDQ keeps the layers separate.','الرابط النظيف لا يجعل الرسالة حقيقية، وتسجيل شركة لا يثبت أن المرسل يمثّلها. صدق يُبقي الطبقات منفصلة.'],
h_faq:['Questions','أسئلة'],
f1:['Will SIDQ ever say a link is safe?','هل سيقول صدق إن الرابط آمن؟'],f1a:['No. Finding no threat match is not proof of safety. The best result is “No Known Threats Detected”.','لا. عدم وجود تطابق مع تهديد ليس دليل أمان. أفضل نتيجة هي «لم تُرصد تهديدات معروفة».'],
f2:['Is my data stored?','هل تُخزَّن بياناتي؟'],f2a:['SIDQ does not store anything. Message text is analyzed by the machine-learning model on the SIDQ server; screenshots stay in your browser. For links, only the address (without query parameters) is passed on to the reputation services you have enabled.','لا يخزّن صدق أي شيء. نص الرسالة يُحلَّل بنموذج التعلّم الآلي على خادم صدق، واللقطات تبقى في متصفحك. وبالنسبة للروابط يُمرَّر العنوان فقط (دون معاملات الاستعلام) إلى خدمات السمعة المفعّلة.'],
steps:[['Extracting content','استخراج المحتوى'],['Identifying suspicious patterns','رصد الأنماط المشبوهة'],['Checking URL indicators','فحص مؤشرات الرابط'],['Verifying claimed identity','التحقق من الهوية المدّعاة'],['Preparing the security report','إعداد التقرير']],
vgo:['Verify','تحقق'],vinfo:['Compares a claimed organization and website against the official domain in the sample database (6 entries, simulated). If the SIDQ server is running, the website also gets the same live link checks as the scanner. It cannot prove that a sender is authorized.','يقارن جهة وموقعاً مدّعيين بالنطاق الرسمي في القاعدة التجريبية (6 جهات، محاكاة). وإذا كان خادم صدق يعمل يخضع الموقع أيضاً لنفس الفحوص المباشرة للماسح. ولا يمكنه إثبات تفويض المرسل.'],phn:['Organization name (e.g. Emirates NBD)','اسم الجهة (مثل Emirates NBD)'],phw:['Claimed website','الموقع المدّعى'],
h_after:['Already Interacted With This Message?','هل تفاعلت مع الرسالة؟'],
rnote:['Open each official site by typing its address yourself. SIDQ does not file reports for you. Re-verify these links before production.','افتح كل موقع رسمي بكتابة عنوانه بنفسك. صدق لا يقدّم بلاغات نيابة عنك. أعد التحقق من الروابط قبل الإطلاق.'],
h_quiz:['Quick quiz','اختبار سريع'],
disc:['SIDQ provides automated security guidance and does not guarantee that a website, message, or organization is safe. Always verify sensitive requests through official channels.','يقدّم صدق إرشادات أمنية آلية ولا يضمن أن موقعاً أو رسالة أو جهة آمنة. تحقق دائماً من الطلبات الحساسة عبر القنوات الرسمية.']};
const TYPES=[['gov','Government entity','جهة حكومية'],['bank','Bank','مصرف'],['telecom','Telecom company','شركة اتصالات'],['delivery','Delivery company','شركة توصيل'],['insurance','Insurance provider','شركة تأمين'],['private','Private business','نشاط خاص']];
const DB=[{n:'ADCB',r:/adcb|abu dhabi commercial|أبوظبي التجاري/i,d:'adcb.com',k:'adcb',t:'bank'},{n:'Emirates NBD',r:/emirates ?nbd|enbd|الإمارات دبي الوطني/i,d:'emiratesnbd.com',k:'emiratesnbd',t:'bank'},{n:'ICP (Identity, Citizenship, Customs & Port Security)',r:/\bicp\b|emirates id|الهوية والجنسية/i,d:'icp.gov.ae',k:'icp',t:'gov'},{n:'Ministry of Interior',r:/ministry of interior|\bmoi\b|وزارة الداخلية/i,d:'moi.gov.ae',k:'moi',t:'gov'},{n:'Emirates Post',r:/emirates post|البريد/i,d:'emiratespost.ae',k:'emiratespost',t:'delivery'},{n:'du',r:/\bdu\b/i,d:'du.ae',k:'du',t:'telecom'}];
const SM=[[['Bank SMS','رسالة مصرف'],'ADCB Alert: Your account will be suspended within 24 hours. Verify now and enter the OTP sent to you: http://adcb-secure-verify.top/login'],[['Government fee','رسوم حكومية'],'ICP notice: Your Emirates ID renewal has an unpaid fine of AED 350. Pay immediately to avoid legal action: https://icp-gov-pay.xyz/pay'],[['Job offer','عرض وظيفة'],'Remote job offer from Gulf Talent Solutions LLC! Salary AED 12,000/month. Pay AED 500 registration fee to confirm your employment. Reply on WhatsApp now.'],[['Genuine notice','إشعار حقيقي'],'Emirates NBD: Your appointment at the Business Bay branch is confirmed for 10 Nov at 11:00. No action is needed.']];
const SRC={ml:['Machine-learning classifier (Weka: Random Forest + kNN)','مصنّف تعلّم آلي (Weka: Random Forest + kNN)'],m:['Message text','نص الرسالة'],u:['Local URL pattern check','فحص محلي لنمط الرابط'],d:['Sample organization database (simulated)','قاعدة جهات تجريبية (محاكاة)'],w:['Google Web Risk (live)','Google Web Risk (مباشر)'],v:['VirusTotal (live)','VirusTotal (مباشر)'],o:['OpenPhish feed (live)','قائمة OpenPhish (مباشر)'],r:['RDAP domain registry (live)','سجل النطاقات RDAP (مباشر)']};
const API=location.port=='3000'?'':'http://localhost:3000';
let sidqAiRequest=0;
async function getOllamaAnalysis(text){
  try{
    const response=await fetch(API+'/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(100000)});
    const data=await response.json();
    if(!response.ok)return {error:data.error||'ai_unavailable'};
    return data;
  }catch(e){return {error:'ai_unavailable'};}
}
async function showOllamaAnalysis(text,requestId){
  const result=await getOllamaAnalysis(text);
  if(requestId!==sidqAiRequest)return;
  const box=document.getElementById('sidq-ollama-result');
  if(!box)return;
  if(result.error){
    box.innerHTML='<b>'+esc(x(['Ollama AI analysis: unavailable','تحليل Ollama: غير متاح']))+'</b><p class="note">'+
      esc(x(['Start ai-backend\\START_AI.cmd, keep its window open, and try Analyze Now again. Your other SIDQ checks remain available.',
        'شغّل ملف START_AI.cmd في مجلد ai-backend واترك النافذة مفتوحة ثم أعد المحاولة. الفحوص الأخرى ما زالت متاحة.']))+'</p>';
    return;
  }
  const signs=(result.signals||[]).map(v=>'<li>'+esc(v)+'</li>').join('');
  box.innerHTML='<b>'+esc(x(['Local Ollama AI analysis (Llama 3.2)','تحليل Ollama المحلي (Llama 3.2)']))+'</b>'+
    '<p class="note">'+esc(x(['Preliminary rules-based risk: ','مستوى الخطر الأولي بالقواعد: ']))+'<b>'+esc(result.risk||'UNKNOWN')+'</b></p>'+
    (signs?'<ul>'+signs+'</ul>':'')+
    '<div class="ai-response" dir="auto">'+esc(result.analysis||'No AI response')+'</div>'+
    '<p class="note">'+esc(x(['AI output can be inaccurate. It does not verify the sender or establish that a message is genuine.',
    'قد يخطئ الذكاء الاصطناعي، ولا يتحقق من هوية المرسل أو يثبت صحة الرسالة.']))+'</p>';
}

async function getExt(u){try{const r=await fetch(API+'/api/check-url',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:u}),signal:AbortSignal.timeout(25000)});if(!r.ok)return{err:r.status};return await r.json()}catch(e){return{err:0}}}
async function getMl(t){try{const r=await fetch(API+'/api/ml',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:t}),signal:AbortSignal.timeout(20000)});if(!r.ok)return{status:'off',reason:'http'+r.status};return await r.json()}catch(e){return{status:'off',reason:'server'}}}
function mlFindings(m,add,ver,unv){
if(!m||m.status!='ok'){const why={no_weka_jar:'weka.jar is missing',not_compiled:'the Java code is not compiled',no_model:'no model has been trained yet',no_java:'Java is not installed',server:'the SIDQ server is not reachable'}[m&&m.reason]||'the classifier did not answer';const whyA={no_weka_jar:'ملف weka.jar غير موجود',not_compiled:'لم يُترجم كود Java',no_model:'لم يُدرَّب أي نموذج بعد',no_java:'Java غير مثبّت',server:'خادم صدق غير متاح'}[m&&m.reason]||'لم يستجب المصنّف';unv.push(['Machine-learning classifier: not used ('+why+').','مصنّف التعلّم الآلي: لم يُستخدم ('+whyA+').']);return 0}
const rf=Math.round(m.rf*100),kn=Math.round(m.knn*100),p=(m.rf+m.knn)/2,pc=Math.round(p*100),mt=m.metrics;
const q=mt?[' Model quality (cross-validated on '+mt.n+' messages): F1 '+mt.rf.f1.toFixed(2)+' (Random Forest), '+mt.knn.f1.toFixed(2)+' (kNN).',' جودة النموذج (تحقق متقاطع على '+mt.n+' رسالة): F1 ‏'+mt.rf.f1.toFixed(2)+' (Random Forest)، '+mt.knn.f1.toFixed(2)+' (kNN).']:[' Model quality is unknown (no metrics file).',' جودة النموذج غير معروفة (لا يوجد ملف مقاييس).'];
const dis=Math.abs(m.rf-m.knn)>.5?[' The two models disagree, so treat this result as weak.',' النموذجان غير متفقين لذا اعتبر النتيجة ضعيفة.']:['',''];
const stat=['Scam probability: Random Forest '+rf+'%, kNN '+kn+'%.'+dis[0]+q[0],'احتمال الاحتيال: Random Forest ‏'+rf+'%، kNN ‏'+kn+'%.'+dis[1]+q[1]];
if(p>=.5){add(3,'s',[p>=.8?'ML model: message strongly resembles scams':'ML model: message resembles scams',p>=.8?'نموذج التعلّم الآلي: الرسالة تشبه الاحتيال بقوة':'نموذج التعلّم الآلي: الرسالة تشبه الاحتيال'],stat,SRC.ml);return p>=.8?.5:0}
ver.push(['ML classifier found a low scam resemblance ('+pc+'% average). This is a statistical estimate, not proof that the message is genuine.'+q[0],'المصنّف وجد تشابهاً منخفضاً مع الاحتيال ('+pc+'% متوسط). هذا تقدير إحصائي وليس دليلاً على أن الرسالة حقيقية.'+q[1]]);return 0}
function extFindings(e,add,ver,unv){const s=e.sources;let rp=false,hit=false,extra=0,age=null;const live=[];
const off=(n,a)=>unv.push([n+': no API key set on the server, not checked.',a+': لا يوجد مفتاح API على الخادم، لم يُفحص.']),fail=(n,a)=>unv.push([n+': the service did not answer, not checked.',a+': لم تستجب الخدمة، لم يُفحص.']);
const w=s.webrisk;if(w.status=='ok'){rp=true;live.push('Google Web Risk');if(w.flagged){hit=true;add(1,'c',['Listed by Google Web Risk','مدرج لدى Google Web Risk'],['Google lists this address as: '+w.threats.join(', ').toLowerCase().replace(/_/g,' ')+'.','تدرج Google هذا العنوان ضمن: '+w.threats.join('، ')+'.'],SRC.w)}else ver.push(['Google Web Risk: no match in its threat lists (not a guarantee of safety).','Google Web Risk: لا تطابق في قوائم التهديدات (وليس ضماناً للأمان).'])}else w.status=='off'?off('Google Web Risk','Google Web Risk'):fail('Google Web Risk','Google Web Risk');
const v=s.virustotal;if(v.status=='ok'){rp=true;live.push('VirusTotal');if(v.malicious>=2){hit=true;add(1,'c',['Flagged by VirusTotal engines','مُعلَّم من محركات VirusTotal'],[v.malicious+' of '+v.total+' security engines flag this address as malicious.',v.malicious+' من '+v.total+' محرك أمني تعلّم هذا العنوان كخبيث.'],SRC.v)}else if(v.malicious+v.suspicious>=1)add(1,'s',['Flagged by a VirusTotal engine','مُعلَّم من محرك في VirusTotal'],[(v.malicious+v.suspicious)+' of '+v.total+' engines flag this address. A single flag can be a false positive.',(v.malicious+v.suspicious)+' من '+v.total+' محرك تعلّم العنوان، وعلامة واحدة قد تكون إنذاراً كاذباً.'],SRC.v);else ver.push(['VirusTotal: '+v.total+' engines checked, none flagged it (not a guarantee of safety).','VirusTotal: فُحص بـ '+v.total+' محرك ولم يعلّمه أي منها (وليس ضماناً للأمان).'])}else if(v.status=='notfound')unv.push(['VirusTotal: this exact address has never been analysed there, so there is no verdict.','VirusTotal: لم يُحلَّل هذا العنوان من قبل فلا يوجد حكم.']);else v.status=='off'?off('VirusTotal','VirusTotal'):fail('VirusTotal','VirusTotal');
const o=s.openphish;if(o.status=='ok'){rp=true;live.push('OpenPhish');if(o.flagged){hit=true;add(1,'c',['Listed in the OpenPhish phishing feed','مدرج في قائمة OpenPhish للتصيّد'],[o.exact?'This exact address is on the live phishing feed.':'This website is on the live phishing feed.',o.exact?'هذا العنوان تحديداً موجود في قائمة التصيّد المباشرة.':'هذا الموقع موجود في قائمة التصيّد المباشرة.'],SRC.o)}else ver.push(['OpenPhish: not on the current phishing feed (new phishing sites are often not listed yet).','OpenPhish: غير موجود في قائمة التصيّد الحالية (مواقع التصيّد الجديدة قد لا تكون مدرجة بعد).'])}else o.status=='off'?0:fail('OpenPhish feed','قائمة OpenPhish');
const d=s.rdap;if(d.status=='ok'&&d.ageDays!=null){live.push('RDAP');age=d.ageDays;ver.push(['Domain '+d.domain+' was registered on '+d.registered+' ('+d.ageDays+' days ago)'+(d.registrar?' via '+d.registrar:'')+'.','النطاق '+d.domain+' سُجّل في '+d.registered+' (قبل '+d.ageDays+' يوماً)'+(d.registrar?' عبر '+d.registrar:'')+'.']);
if(d.ageDays<30){add(1,'s',['Very recently registered domain','نطاق مسجّل حديثاً جداً'],['Registered only '+d.ageDays+' days ago. Phishing sites are often brand new. This alone proves nothing.','سُجّل قبل '+d.ageDays+' يوماً فقط. مواقع التصيّد غالباً جديدة، وهذا وحده لا يثبت شيئاً.'],SRC.r);if(d.ageDays<7)extra=.5}}else if(d.status=='notfound')unv.push(['Domain registration (RDAP): no record found for '+d.domain+'. Some registries do not publish RDAP data.','تسجيل النطاق (RDAP): لا سجل لـ '+d.domain+'. بعض السجلات لا تنشر بيانات RDAP.']);else unv.push(['Domain age and registrant (RDAP): the registry did not return data, not checked.','عمر النطاق والمسجِّل (RDAP): لم يُرجِع السجل بيانات، لم يُفحص.']);
return{rp,hit,extra,age,live}}
const R=[['urg',/urgent|immediately|\bnow\b|within \d+|24 hours|عاجل|فور/i,'s',['Urgency and pressure','ضغط وإلحاح'],['The message pushes you to act quickly.','تدفعك الرسالة للتصرف بسرعة.']],
['thr',/suspend|block|legal action|\bfine\b|arrest|terminat|إيقاف|تعليق|غرامة|إجراء قانوني/i,'s',['Threat or suspension warning','تهديد أو تحذير بالتعليق'],['Warns of suspension, fines or legal action.','تحذّر من إيقاف أو غرامة أو إجراء قانوني.']],
['otp',/\botp\b|password|\bpin\b|cvv|كلمة المرور|رمز التحقق/i,'c',['Asks for OTP or password','يطلب رمز تحقق أو كلمة مرور'],['The text asks for a secret code. Genuine organizations never ask for these by message or link.','يطلب النص رمزاً سرياً. الجهات الحقيقية لا تطلبه برسالة أو رابط.']],
['pay',/\bpay\b|payment|\bfee\b|transfer|دفع|رسوم|تحويل/i,'s',['Payment request','طلب دفع'],['Asks for money or a fee. Do not pay until verified independently.','يطلب مالاً أو رسوماً. لا تدفع قبل التحقق المستقل.']],
['job',/\bjob\b|salary|remote|invest|profit|returns|وظيفة|راتب|استثمار|أرباح/i,'s',['Job or investment offer','عرض وظيفة أو استثمار'],['Unsolicited offers that involve paying money are a common scam pattern.','العروض غير المطلوبة المقترنة بدفع مال نمط احتيال شائع.']],
['app',/\.apk|download|install|تحميل|تثبيت/i,'s',['Download or install instruction','طلب تنزيل أو تثبيت'],['Asks you to install something.','يطلب منك تثبيت شيء.']]];
const ACT={otp:['Never share OTPs or passwords. Contact your bank through its official app or the number on your card.','لا تشارك الرموز أو كلمات المرور. تواصل مع مصرفك عبر تطبيقه أو الرقم على بطاقتك.'],pay:['Do not pay. Check any fee on the organization’s official website or app, typed in by you.','لا تدفع. تحقق من أي رسوم عبر الموقع أو التطبيق الرسمي بكتابة العنوان بنفسك.'],job:['Legitimate employers do not charge applicants. Verify the company and recruiter independently.','أصحاب العمل الحقيقيون لا يتقاضون رسوماً من المتقدمين. تحقق من الشركة والموظف بشكل مستقل.'],app:['Do not install anything from the message.','لا تثبّت أي شيء من الرسالة.'],link:['Do not open the link. SIDQ never opens links for you.','لا تفتح الرابط. صدق لا يفتح الروابط نيابةً عنك.']};
const LV=[['High Risk','عالي الخطورة','Several strong warning signs. Do not click, pay or reply.','علامات تحذير قوية. لا تضغط ولا تدفع ولا ترد.'],['Suspicious','مشبوه','Some warning signs. Verify independently before acting.','علامات تحذير. تحقق بشكل مستقل قبل أي تصرف.'],['Inconclusive','غير حاسم','Not enough evidence either way. Treat with caution.','لا أدلة كافية في أي اتجاه. تعامل بحذر.'],['No Known Threats Detected','لم تُرصد تهديدات معروفة','No warning signs in what you provided. This is not a guarantee of safety.','لا علامات تحذير فيما قدّمته. وهذا ليس ضماناً للأمان.']];
const BL={c:['Confirmed evidence','دليل مؤكد'],s:['Suspicious indicator','مؤشر مشبوه'],k:['Unverified claim','ادعاء غير موثّق'],u:['Could not be checked','تعذّر الفحص']};
const urlInfo=r=>{try{const u=new URL(/^[a-z]+:\/\//i.test(r)?r:'https://'+r);if(!/^https?:$/.test(u.protocol)||!u.hostname.includes('.'))return null;return{host:u.hostname.toLowerCase(),https:u.protocol=='https:'}}catch(e){return null}};
const offi=(h,o)=>h==o.d||h.endsWith('.'+o.d),look=(h,o)=>h.split(/[.-]/).includes(o.k)||(o.k.length>5&&h.includes(o.k));
function analyze(text,url,sim,ext,ml){const it=[],ver=[],unv=[],act=new Set();let sc=0,ex=null;
const add=(l,s,n,e,src)=>{it.push({l,s,n,e,src});sc+={c:3,s:1.5,k:0,u:0}[s]};
R.forEach(([k,re,s,n,e])=>{if(re.test(text)){add(3,s,n,e,SRC.m);act.add(k)}});
if(text)sc+=mlFindings(ml,add,ver,unv);
const claims=DB.filter(o=>o.r.test(text)),info=url&&urlInfo(url);
if(info){const h=info.host,tl=h.split('.').pop();act.add('link');
if(!info.https)add(1,'s',['No HTTPS','بلا HTTPS'],['The link is not encrypted.','الرابط غير مشفّر.'],SRC.u);else ver.push(['The link uses HTTPS (encryption only; it does not prove trust).','الرابط يستخدم HTTPS (تشفير فقط ولا يثبت الثقة).']);
if(/^\d+(\.\d+){3}$/.test(h))add(1,'s',['IP address instead of a name','عنوان IP بدل اسم'],['Legitimate services rarely use raw IP links.','الخدمات الحقيقية نادراً ما تستخدم عناوين IP.'],SRC.u);
if(h.includes('xn--'))add(1,'s',['Look-alike characters','أحرف مشابهة'],['The domain uses encoded characters that can imitate other names.','يستخدم النطاق أحرفاً مشفّرة قد تحاكي أسماء أخرى.'],SRC.u);
if(['top','xyz','icu','click','live','cfd','sbs'].includes(tl))add(1,'s',['Domain ending often seen in scams','نهاية نطاق شائعة في الاحتيال'],['“.'+tl+'” is cheap and frequently abused. This alone proves nothing.','«.'+tl+'» رخيصة وكثيراً ما تُساء استخدامها، وهذا وحده لا يثبت شيئاً.'],SRC.u);
if(['bit.ly','tinyurl.com','cutt.ly','t.co'].includes(h))add(1,'s',['Shortened link','رابط مختصر'],['The real destination is hidden.','الوجهة الحقيقية مخفية.'],SRC.u);
if((h.match(/-/g)||[]).length>=2)add(1,'s',['Many hyphens in the domain','شرطات كثيرة في النطاق'],['Long hyphenated names are a common impersonation trick.','الأسماء الطويلة بشرطات أسلوب انتحال شائع.'],SRC.u);
ver.push(['Link domain: '+h,'نطاق الرابط: '+h]);
if(ext&&ext.sources){ex=extFindings(ext,add,ver,unv);if(ex.hit)sc+=2;sc+=ex.extra}else unv.push(['Reputation databases and domain age (RDAP): not checked, because the SIDQ server is not reachable. Start it with “node server.js”.','قواعد السمعة وعمر النطاق (RDAP): لم تُفحص لأن خادم صدق غير متاح. شغّله بالأمر «node server.js».']);}
claims.forEach(o=>{add(2,'k',['Claims to be '+o.n,'يدّعي أنه '+o.n],['The sender’s identity is not verified.','هوية المرسل غير موثّقة.'],SRC.m);
if(info){if(offi(info.host,o))ver.push(['Link domain matches the official domain '+o.d+' (sample record, simulated).','نطاق الرابط يطابق النطاق الرسمي '+o.d+' (سجل تجريبي).']);
else{add(2,'c',['Domain does not match the official domain','النطاق لا يطابق النطاق الرسمي'],['Sample record lists '+o.d+' but the link goes to '+info.host+'.','السجل التجريبي يذكر '+o.d+' لكن الرابط يذهب إلى '+info.host+'.'],SRC.d);
if(look(info.host,o))add(2,'s',['Look-alike of a known name','يشبه اسماً معروفاً'],['The domain contains “'+o.k+'” but is not the official site.','يحتوي النطاق «'+o.k+'» لكنه ليس الموقع الرسمي.'],SRC.d)}}});
const co=text.match(/([A-Z][A-Za-z&]+(?: [A-Z][A-Za-z&]+)*) (?:LLC|FZ-?LLC|Ltd|Trading)/);
if(co)add(2,'k',['Claims to be '+co[0],'يدّعي أنه '+co[0]],['Even if a company with this name is registered, that does not prove this sender represents it.','حتى لو كانت شركة بهذا الاسم مسجّلة فهذا لا يثبت أن المرسل يمثّلها.'],SRC.m);
if(info&&!claims.length)unv.push(['No known organization identified, so the domain could not be compared.','لم تُحدَّد جهة معروفة لذا تعذّرت مقارنة النطاق.']);
if(text)unv.push(['Sender identity (number or account): cannot be verified from the message alone.','هوية المرسل (الرقم أو الحساب): لا يمكن التحقق منها من الرسالة وحدها.']);
if(claims.length||co)unv.push(['Company registration (National Economic Register): not connected, not checked. Registration would not prove authorization anyway.','تسجيل الشركة (السجل الاقتصادي الوطني): غير متصل ولم يُفحص، والتسجيل لا يثبت التفويض.']);
if(text&&!['urg','thr','otp','pay','job','app'].some(k=>act.has(k)))ver.push(['No pressure, secret-code, payment or download requests found in the text.','لا ضغط ولا طلب رموز أو دفع أو تنزيل في النص.']);
return{it,ver,unv,act,lv:sc>=4?0:sc>=1.5?1:(info?(ex&&ex.rp&&!(ex.age!=null&&ex.age<90)?3:2):3),url:info,sim,ext:ex,claims:claims.length||co}}
function rep(r,text){const l=LV[r.lv],cn=n=>r.it.filter(i=>i.l==n&&(i.s=='c'||i.s=='s')).length;
const ly=[[1,r.url?(cn(1)?cn(1)+' warning(s) in link patterns':'No warning signs in link patterns'):'No link provided',r.url?(cn(1)?cn(1)+' تحذير في نمط الرابط':'لا علامات تحذير في نمط الرابط'):'لم يُقدَّم رابط',r.ext?(r.ext.live.length?['Live checks used: '+r.ext.live.join(', ')+'.','فحوص مباشرة: '+r.ext.live.join('، ')+'.']:['No live reputation source answered.','لم يستجب أي مصدر سمعة مباشر.']):['Reputation sources not reached.','لم يتم الوصول لمصادر السمعة.']].flat(),
[2,r.claims?'Identity not verified':'No organization identified',r.claims?'الهوية غير موثّقة':'لم تُحدَّد جهة','Registration, website, sender and authorization are separate questions.','التسجيل والموقع والمرسل والتفويض أسئلة منفصلة.'],
[3,cn(3)?cn(3)+' warning(s) in the request':'No pressure or sensitive request found',cn(3)?cn(3)+' تحذير في الطلب':'لا ضغط ولا طلب حساس','What is the sender asking you to do?','ماذا يطلب منك المرسل؟']];
const acts=[...r.act].filter(k=>ACT[k]).map(k=>ACT[k]);acts.push(['Verify through a channel you find yourself: the official app, or a website typed in by you.','تحقق عبر قناة تجدها بنفسك: التطبيق الرسمي أو موقع تكتب عنوانه.']);
const li=a=>'<li>'+esc(x(a))+'</li>';
return (r.extErr!=null?'<p class="note">⚠ '+esc(x(r.extErr==429?['Too many checks in a short time. Wait a minute and try again. Live reputation checks were skipped.','عدد كبير من الفحوص في وقت قصير. انتظر دقيقة وحاول مجدداً. تم تخطي فحوص السمعة المباشرة.']:['Live link checks were not available: the SIDQ server is not running or not reachable. Start it with “node server.js” and open http://localhost:3000. Only local pattern checks were used.','فحوص الرابط المباشرة غير متاحة: خادم صدق لا يعمل أو لا يمكن الوصول إليه. شغّله بالأمر «node server.js» وافتح http://localhost:3000. استُخدمت الفحوص المحلية فقط.']))+'</p>':'')+(r.sim?'<p class="note">⚠ '+esc(x(['Simulated OCR: no OCR service is connected. Sample text was used; edit it if your screenshot differs.','محاكاة OCR: لا توجد خدمة OCR متصلة. استُخدم نص تجريبي، عدّله إن اختلفت لقطتك.']))+'</p>':'')+
'<div class="lv l'+r.lv+'"><h2>'+esc(x(l))+'</h2><p>'+esc(l[lang=='ar'?3:2])+'</p><div class="meter">'+[0,1,2,3].map(i=>'<i class="'+(i==r.lv?'on':'')+'"></i>').join('')+'</div></div>'+
'<div class="grid" style="margin-top:.8rem">'+ly.map(a=>'<div class="card"><b>'+esc(x(T['l'+a[0]]))+'</b><p>'+esc(a[lang=='ar'?2:1])+'</p><p class="note">'+esc(a[lang=='ar'?4:3])+'</p></div>').join('')+'</div>'+
'<div class="card"><b>'+esc(x(['Risk indicators','مؤشرات الخطر']))+'</b>'+(r.it.length?r.it.map(i=>'<div class="it"><span class="b b-'+i.s+'">'+esc(x(BL[i.s]))+'</span> <b>'+esc(x(i.n))+'</b><p>'+esc(x(i.e))+'</p><p class="note">'+esc(x(['Source: ','المصدر: ']))+esc(x(i.src))+'</p></div>').join(''):'<p class="note">'+esc(x(['No indicators found.','لم تُرصد مؤشرات.']))+'</p>')+'</div>'+
'<div class="two"><div class="card"><b>'+esc(x(['What we verified','ما تحققنا منه']))+'</b><ul>'+(r.ver.length?r.ver.map(li).join(''):'<li>—</li>')+'</ul></div><div class="card"><b>'+esc(x(['What we could not verify','ما لم نستطع التحقق منه']))+'</b><ul>'+(r.unv.length?r.unv.map(li).join(''):'<li>—</li>')+'</ul></div></div>'+
'<div class="card"><b>'+esc(x(['Recommended actions','الإجراءات الموصى بها']))+'</b><ul>'+acts.map(li).join('')+'</ul>'+(r.lv<2?'<p><a href="#after">'+esc(x(['Already responded? Get a response plan','تفاعلت مع الرسالة؟ احصل على خطة']))+'</a> · <a href="#report">'+esc(x(['Where to report','أين تُبلّغ']))+'</a></p>':'')+'</div>'+
(text?'<div class="card"><p class="note">'+esc(x(['Message as analyzed (long numbers masked):','الرسالة كما حُلّلت (الأرقام الطويلة مخفية):']))+'</p><p dir="auto">'+esc(text.replace(/\d{6,}/g,'••••••'))+'</p></div>':'')+
'<p class="note">'+esc(x(['Checks labelled “not connected” or “simulated” are not live. No link was opened.','الفحوص المعنونة «غير متصل» أو «محاكاة» ليست مباشرة. لم يُفتح أي رابط.']))+'</p>'}
const err=p=>$('#err').textContent=p?x(p):'';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function run(){err(null);if(!$('#consent').checked)return err(T.needc);const requestId=++sidqAiRequest;let text='',url='',sim=false;
if(mode=='url'){url=$('#in-url').value.trim();if(!urlInfo(url))return err(T.badu)}
else if(mode=='msg'){text=$('#in-msg').value.trim();if(!text)return err(T.needm)}
else{if(!img)return err(T.needi);text=$('#in-ocr').value.trim();if(!text){text=SM[0][1];$('#in-ocr').value=text;sim=true}}
if(text){const m=text.match(/https?:\/\/[^\s]+|\bwww\.[^\s]+/i);if(m)url=m[0].replace(/[.,;)]+$/,'')}
const ep=url&&urlInfo(url)?getExt(url):null,mp=text?getMl(text):null;
$('#out').innerHTML='<div class="card" id="ld">'+T.steps.map(s=>'<p class="step">○ '+esc(x(s))+'</p>').join('')+'</div>';
for(const s of $$('.step')){await sleep(420);s.classList.add('d');s.textContent='● '+s.textContent.slice(2)}
await sleep(300);const ex=ep?await ep:null,ok=ex&&ex.sources;const ml=mp?await mp:null;const rr=analyze(text,url,sim,ok?ex:null,ml);if(ep&&!ok)rr.extErr=ex.err;last={r:rr,text};$('#out').innerHTML=rep(last.r,text)+(text?'<div class="card" id="sidq-ollama-result"><b>'+esc(x(['Local Ollama AI analysis','تحليل Ollama المحلي']))+'</b><p class="note">'+esc(x(['Analyzing with Llama 3.2…','جارٍ التحليل بواسطة Llama 3.2…']))+'</p></div>':'');if(text)showOllamaAnalysis(text,requestId);$('#out').scrollIntoView({behavior:'smooth'})}
function setMode(m){if(m=='org'){location.hash='verify';return}mode=m;['url','msg','img'].forEach(k=>$('#p-'+k).hidden=k!=m);$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.m==m));err(null)}
function pick(f){if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>5e6){img=false;$('#pv').hidden=true;return err(T.badf)}
$('#pv').src=URL.createObjectURL(f);$('#pv').hidden=false;img=true;err(null)}
async function vrf(){const n=$('#vn').value.trim(),w=$('#vw').value.trim(),ty=$('#vt').value;if(!n){$('#vo').innerHTML='<p class="err">'+esc(x(T.needn))+'</p>';return}
const o=DB.find(o=>o.r.test(n)),i=w&&urlInfo(w);let ws;
if(w&&!i)ws=['Not a valid web address.','عنوان غير صالح.'];else if(!w)ws=['No website provided.','لم يُدخل موقع.'];
else if(!o)ws=['Cannot compare: not in the sample database. This is not proof either way.','تعذّرت المقارنة: غير موجودة في العينة، وهذا ليس دليلاً في أي اتجاه.'];
else if(offi(i.host,o))ws=['Matches the official domain in the sample record ('+o.d+').','يطابق النطاق الرسمي في السجل التجريبي ('+o.d+').'];
else ws=['Does NOT match the official domain in the sample record ('+o.d+').','لا يطابق النطاق الرسمي في السجل التجريبي ('+o.d+').'];
const rows=[[['Organization','الجهة'],[n,n]],[['Official website (sample record)','الموقع الرسمي (سجل تجريبي)'],o?[o.d,o.d]:['Not found in sample database','غير موجود في العينة']],[['Domain comparison','مقارنة النطاق'],ws],
[['Company registration','تسجيل الشركة'],['Not checked: National Economic Register not connected','لم يُفحص: السجل الاقتصادي الوطني غير متصل']],[['Website authenticity','أصالة الموقع'],ws],[['Sender identity','هوية المرسل'],['Cannot be verified from a name or website alone','لا يمكن التحقق منها من اسم أو موقع فقط']],[['Authorization to represent','التفويض بالتمثيل'],['Cannot be verified','لا يمكن التحقق منه']],
[['Source','المصدر'],['Sample database (simulated)','قاعدة تجريبية (محاكاة)']],[['Last verification','آخر تحقق'],['Prototype sample, not a live verification','عينة تجريبية وليست تحققاً مباشراً']]];
if(o&&ty!=o.t&&ty)rows.push([['Type','النوع'],['Selected type differs from the sample record','النوع المختار يختلف عن السجل التجريبي']]);
const base='<div class="card"><table>'+rows.map(r=>'<tr><td>'+esc(x(r[0]))+'</td><td dir="auto">'+esc(x(r[1]))+'</td></tr>').join('')+'</table></div>',tail='<p class="note">'+esc(x(['A similar registered name never makes a website or sender genuine.','تشابه اسم مسجّل لا يجعل الموقع أو المرسل حقيقياً.']))+'</p>';
$('#vo').innerHTML=base+(i?'<div class="card"><p class="note">'+esc(x(['Running live link checks…','جارٍ إجراء فحوص الرابط المباشرة…']))+'</p></div>':'')+tail;
if(!i)return;const ex=await getExt(w),ok=ex&&ex.sources,r=analyze('',w,false,ok?ex:null),li=a=>'<li>'+esc(x(a))+'</li>';
$('#vo').innerHTML=base+'<div class="card"><b>'+esc(x(['Live checks on the claimed website','فحوص مباشرة على الموقع المدّعى']))+'</b>'+(ok?'':'<p class="note">⚠ '+esc(x(['The SIDQ server is not reachable, so only local pattern checks ran. Start it with “node server.js”.','خادم صدق غير متاح لذا جرت الفحوص المحلية فقط. شغّله بالأمر «node server.js».']))+'</p>')+'<div class="lv l'+r.lv+'" style="margin:.6rem 0"><b>'+esc(x(LV[r.lv]))+'</b></div>'+r.it.map(i=>'<div class="it"><span class="b b-'+i.s+'">'+esc(x(BL[i.s]))+'</span> <b>'+esc(x(i.n))+'</b><p>'+esc(x(i.e))+'</p><p class="note">'+esc(x(['Source: ','المصدر: ']))+esc(x(i.src))+'</p></div>').join('')+'<p><b>'+esc(x(['Verified','تم التحقق']))+'</b></p><ul>'+r.ver.map(li).join('')+'</ul><p><b>'+esc(x(['Not verified','لم يُتحقق']))+'</b></p><ul>'+r.unv.map(li).join('')+'</ul></div>'+tail}
const AF=[['link',['I clicked the link','ضغطت على الرابط'],['Close the page and enter nothing more. Clear browser data and run a device security scan.','أغلق الصفحة ولا تُدخل شيئاً. امسح بيانات المتصفح وأجرِ فحصاً أمنياً للجهاز.']],['pw',['I entered my password','أدخلت كلمة المرور'],['Change it through the official website or app (typed by you), enable multi-factor authentication, and change it anywhere you reused it.','غيّرها عبر الموقع أو التطبيق الرسمي (بكتابة العنوان بنفسك) وفعّل المصادقة متعددة العوامل وغيّرها أينما أعدت استخدامها.']],['otp',['I shared an OTP','شاركت رمز تحقق'],['Contact your bank or provider immediately through an independently verified official channel.','تواصل فوراً مع مصرفك أو مزوّد الخدمة عبر قناة رسمية موثّقة مستقلة.']],['card',['I entered card details','أدخلت بيانات بطاقة'],['Contact your bank immediately to secure or block the card.','تواصل مع مصرفك فوراً لتأمين البطاقة أو إيقافها.']],['app',['I downloaded an app','نزّلت تطبيقاً'],['Disconnect from the internet, uninstall the app, run a security scan, change passwords from a different clean device, and ask trusted technical help if needed.','افصل الإنترنت وأزل التطبيق وأجرِ فحصاً أمنياً وغيّر كلمات المرور من جهاز نظيف آخر واطلب مساعدة تقنية موثوقة عند الحاجة.']],['mon',['I transferred money','حوّلت مالاً'],['Tell your bank right away, keep all records and screenshots, and report to the police (see Report). Recovery is not guaranteed.','أبلغ مصرفك فوراً واحتفظ بكل السجلات ولقطات الشاشة وبلّغ الشرطة (انظر الإبلاغ). الاسترداد غير مضمون.']]];
const RD=[[['Ministry of Interior','وزارة الداخلية'],'https://www.moi.gov.ae',['Federal police and public-safety information','معلومات الشرطة والسلامة العامة'],['Anyone in the UAE seeking official guidance on reporting crime','أي شخص في الإمارات يبحث عن إرشاد رسمي للإبلاغ']],[['Dubai Police eCrime','شرطة دبي – eCrime'],'https://www.ecrime.ae',['Online cybercrime reporting','الإبلاغ عن الجرائم الإلكترونية'],['People targeted in Dubai','المستهدفون في دبي']],[['Abu Dhabi Police (Aman service)','شرطة أبوظبي (خدمة أمان)'],'https://www.adpolice.gov.ae',['Confidential reporting service','خدمة إبلاغ سرّية'],['People targeted in Abu Dhabi','المستهدفون في أبوظبي']]];
const GD=[[['Fake bank messages','رسائل مصرفية مزيفة'],['Banks do not ask for OTPs, PINs or passwords by message. Open your bank app yourself.','المصارف لا تطلب الرموز أو كلمات المرور برسالة. افتح تطبيق مصرفك بنفسك.']],[['Government impersonation','انتحال جهة حكومية'],['Official government sites typically end in .gov.ae. Check fines on official portals, never via texted links.','المواقع الحكومية الرسمية تنتهي عادةً بـ gov.ae. تحقق من المخالفات عبر المنصات الرسمية لا الروابط النصية.']],[['Fake delivery notices','إشعارات توصيل مزيفة'],['Unexpected “redelivery fee” links are common. Track on the courier’s official site.','روابط «رسوم إعادة التوصيل» المفاجئة شائعة. تتبّع الشحنة عبر موقع الناقل الرسمي.']],[['Fake job offers','عروض وظائف مزيفة'],['Real employers do not charge application or registration fees.','أصحاب العمل الحقيقيون لا يتقاضون رسوم تقديم أو تسجيل.']],[['Investment scams','احتيال الاستثمار'],['Guaranteed returns and pressure to act fast are red flags.','العوائد المضمونة والضغط للتسرّع علامات خطر.']],[['OTP fraud','احتيال رموز التحقق'],['An OTP is a key to your money. Never read it out, even to “staff”.','الرمز مفتاح أموالك. لا تذكره أبداً حتى لـ«موظف».']],[['Fake websites','مواقع مزيفة'],['Look-alikes swap letters, add hyphens or odd endings. Type addresses yourself.','المواقع المشابهة تبدّل الحروف وتضيف شرطات ونهايات غريبة. اكتب العناوين بنفسك.']]];
const QZ=[[['A text from “your bank” asks for the OTP you just received.','رسالة من «مصرفك» تطلب الرمز الذي وصلك.'],[['Send it quickly','أرسله بسرعة'],['Never share it; contact the bank via its official app','لا تشاركه؛ تواصل مع المصرف عبر تطبيقه الرسمي']],1],[['A message demands an AED 350 fine now via a .xyz link.','رسالة تطلب غرامة 350 درهماً فوراً عبر رابط .xyz.'],[['Pay to avoid trouble','ادفع لتجنّب المشاكل'],['Do not pay; check on the official government portal','لا تدفع؛ تحقق عبر المنصة الحكومية الرسمية']],1],[['A recruiter asks for a registration fee before you start.','موظف توظيف يطلب رسوم تسجيل قبل بدء العمل.'],[['A normal step','خطوة عادية'],['A scam warning sign','علامة احتيال']],1]];
function apply(){document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';$('#lg').textContent=lang=='ar'?'English':'العربية';
$$('[data-t]').forEach(e=>e.textContent=x(T[e.dataset.t]));$$('[data-p]').forEach(e=>e.placeholder=x(T[e.dataset.p]));
$('#nav').innerHTML=['style','scan','verify','after','report','learn'].map(k=>'<a href="#'+k+'">'+esc(x(T['n_'+k]))+'</a>').join('');
$('#tabs').innerHTML=['url','msg','img','org'].map(k=>'<button data-m="'+k+'">'+esc(x(T['t_'+k]))+'</button>').join('');$$('#tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));setMode(mode);
$('#demos').innerHTML=SM.map((s,i)=>'<button class="chip" data-i="'+i+'">'+esc(x(s[0]))+'</button>').join('');$$('.chip').forEach(b=>b.onclick=()=>{setMode('msg');$('#in-msg').value=SM[b.dataset.i][1];$('#consent').checked=true;run()});
$('#layers').innerHTML=[1,2,3].map(n=>'<div class="card"><b>'+esc(x(T['l'+n]))+'</b><p>'+esc(x(T['l'+n+'d']))+'</p></div>').join('');
$('#faq').innerHTML=[1,2].map(n=>'<details><summary>'+esc(x(T['f'+n]))+'</summary><p>'+esc(x(T['f'+n+'a']))+'</p></details>').join('');
const v=$('#vt').value;$('#vt').innerHTML='<option value="">'+esc(x(['Organization type','نوع الجهة']))+'</option>'+TYPES.map(t=>'<option value="'+t[0]+'">'+esc(x([t[1],t[2]]))+'</option>').join('');$('#vt').value=v;
$('#aq').innerHTML='<p>'+esc(x(['Tick everything that applies:','حدّد كل ما ينطبق:']))+'</p>'+AF.map(a=>'<label class="chk"><input type="checkbox" value="'+a[0]+'"'+(afs.has(a[0])?' checked':'')+'><span>'+esc(x(a[1]))+'</span></label>').join('');
$$('#aq input').forEach(c=>c.onchange=()=>{c.checked?afs.add(c.value):afs.delete(c.value);plan()});plan();
$('#rd').innerHTML=RD.map(r=>'<div class="card"><b>'+esc(x(r[0]))+'</b><p>'+esc(x(r[2]))+'</p><p class="note">'+esc(x(r[3]))+'</p><a href="'+r[1]+'" target="_blank" rel="noopener noreferrer">'+r[1].replace('https://','')+'</a></div>').join('');
$('#gd').innerHTML=GD.map(g=>'<details><summary>'+esc(x(g[0]))+'</summary><p>'+esc(x(g[1]))+'</p></details>').join('');
$('#qz').innerHTML=QZ.map((q,i)=>'<div class="card"><p><b>'+esc(x(q[0]))+'</b></p>'+q[1].map((o,j)=>'<button class="opt" data-q="'+i+'" data-j="'+j+'">'+esc(x(o))+'</button>').join('')+'</div>').join('');
$$('.opt').forEach(b=>b.onclick=()=>{const q=QZ[b.dataset.q];$$('[data-q="'+b.dataset.q+'"]').forEach(o=>{o.classList.add(o.dataset.j==q[2]?'ok':'no');o.disabled=true;if(o.dataset.j!=q[2]&&o!=b)o.classList.remove('no')});if(b.dataset.j!=q[2])b.classList.add('no')});
$('#vo').innerHTML='';if(last)$('#out').innerHTML=rep(last.r,last.text)}
const afs=new Set();
function plan(){$('#ap').innerHTML=afs.size?AF.filter(a=>afs.has(a[0])).map(a=>'<div class="card"><b>'+esc(x(a[1]))+'</b><p>'+esc(x(a[2]))+'</p></div>').join('')+'<p><a href="#report">'+esc(x(['Where to report','أين تُبلّغ']))+'</a></p>':''}
function route(){const h=location.hash.slice(1),v=['style','scan','verify','after','report','learn'].includes(h)?h:'style';$$('.view').forEach(e=>e.hidden=e.id!='v-'+v);$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+v))}
$('#lg').onclick=()=>{lang=lang=='ar'?'en':'ar';apply();route()};$('#go').onclick=run;$('#vb').onclick=vrf;
$('#c1').onclick=()=>{location.hash='style'};$('#c2').onclick=()=>{$('#how').scrollIntoView({behavior:'smooth'})};
$('#file').onchange=e=>pick(e.target.files[0]);
['dragover','dragleave','drop'].forEach(ev=>$('#drop').addEventListener(ev,e=>{e.preventDefault();$('#drop').classList.toggle('hv',ev=='dragover');if(ev=='drop')pick(e.dataTransfer.files[0])}));
addEventListener('hashchange',route);apply();route();


// --- SIDQ WhatsApp Style Guard ---
// Reference messages stay in this tab's memory; no automatic WhatsApp access.
let styleProfile = null;
let styleImported = null;
let styleSource = 'manual';
let styleContact = '';
const styleDemo = [
  'brooo 😂 where u', 'hahaha okayyy', 'u coming today?', 'bro send that pic 😂',
  'wyd rn brooo', 'hahahaha no way 😂', 'okiee see u', 'bruh 😂😂',
  'idk man haha', 'yea broo', 'wbu??', 'omgggg 😂', 'haha come fasttt',
  'noooo bro 😂', 'u got it?', 'brooo lets go', 'lol thats crazy 😂',
  'okayyyy bet', 'pls send pic', 'haha yea i know', 'u home yet?',
  'bro waittt 😂', 'hahaha yalla', 'lol noooo'
];
const showStyleError = m => { $('#style-error').textContent = m || ''; };
const styleProfileBox = () => $('#style-profile-result');
const styleResultBox = () => $('#style-compare-result');
function invalidateStyleProfile() {
  // Never compare a new contact's message against an old demo/other contact profile.
  styleProfile = null;
  styleProfileBox().replaceChildren();
  styleResultBox().replaceChildren();
}
async function styleRequest(path, body) {
  const response = await fetch(API + path, {
    method:'POST', headers:{'content-type':'application/json'},
    body:JSON.stringify(body), signal:AbortSignal.timeout(100000)
  });
  const raw = await response.text();
  let json;
  try { json = JSON.parse(raw); }
  catch { throw new Error('Server returned an unexpected response. Restart START_AI.cmd and START_SIDQ.cmd.'); }
  if (!response.ok) throw new Error(json.error || 'service_unavailable');
  return json;
}
function parseWhatsAppExport(data) {
  const entries = [];
  // WhatsApp text exports differ by phone and region, and may contain multiline messages.
  const ios = /^\[\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp]\.?[Mm]\.?)?\]\s*([^:]+):\s*(.*)$/;
  const android = /^\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp]\.?[Mm]\.?)?\s+-\s+([^:]+):\s*(.*)$/;
  const timeFirst = /^\[\d{1,2}:\d{2}(?::\d{2})?\s*[AaPp]\.?[Mm]\.?,?\s+\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\]\s*([^:]+):\s*(.*)$/;
  for (const original of data.split(/\r?\n/)) {
    const line = original.replace(/[\u200e\u200f\u202a-\u202e]/g,'');
    const match = line.match(ios) || line.match(android) || line.match(timeFirst);
    if (match) entries.push({sender:match[1].trim(), text:match[2].trim()});
    else if (entries.length && line.trim()) entries[entries.length - 1].text += '\n' + line.trim();
  }
  return entries.filter(e => e.sender && e.text && !/<media omitted>|image omitted|sticker omitted|<attached:|this message was deleted/i.test(e.text));
}
function styleChooseSender() {
  invalidateStyleProfile();
  const chosen = $('#style-sender').value;
  if (chosen === '' || !styleImported) {
    $('#style-history').value = '';
    styleContact = '';
    return showStyleError('Choose a contact to build a new profile.');
  }
  const senders = JSON.parse($('#style-sender').dataset.senders || '[]');
  const name = senders[Number(chosen)];
  if (!name) return showStyleError('Choose a valid contact.');
  const messages = styleImported.filter(x => x.sender === name)
    .map(x => x.text.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean).slice(-100);
  styleContact = name;
  styleSource = 'import';
  $('#style-history').value = messages.join('\n');
  const n = messages.length;
  showStyleError(n >= 12
    ? `Selected ${name}: ${n} messages ready. Click Build communication profile.`
    : `Selected ${name}: only ${n} messages. At least 12 are needed.`);
}
$('#style-file').onchange = async event => {
  invalidateStyleProfile();
  styleImported = null;
  styleContact = '';
  $('#style-history').value = '';
  $('#style-sender').disabled = true;
  $('#style-sender').innerHTML = '<option value="">Select a contact after importing a chat</option>';
  const f = event.target.files?.[0];
  if (!f) return;
  if (f.size > 2_000_000 || !/\.txt$/i.test(f.name))
    return showStyleError('Please extract the ZIP and choose a WhatsApp .txt file smaller than 2 MB.');
  const entries = parseWhatsAppExport(await f.text());
  if (!entries.length) return showStyleError('No WhatsApp messages recognized. Check the export format or paste messages manually.');
  styleImported = entries;
  const counts = new Map();
  for (const entry of entries) counts.set(entry.sender, (counts.get(entry.sender) || 0) + 1);
  const senders = [...counts.keys()].sort((a,b) => counts.get(b) - counts.get(a));
  $('#style-sender').disabled = false;
  $('#style-sender').innerHTML = '<option value="">Choose a contact</option>' +
    senders.map((name,i) => '<option value="'+i+'">'+esc(name)+' ('+counts.get(name)+' messages)</option>').join('');
  $('#style-sender').dataset.senders = JSON.stringify(senders);
  // Automatically select the sender with the most messages, but make it explicit
  // and let the user switch to the intended person before profiling.
  $('#style-sender').value = '0';
  styleChooseSender();
  showStyleError(`${entries.length} messages imported. Auto-selected ${senders[0]} (${counts.get(senders[0])} messages). Change the contact above if needed, then build a NEW profile.`);
};
$('#style-sender').onchange = styleChooseSender;
$('#style-history').addEventListener('input', () => {
  if (styleProfile) {
    invalidateStyleProfile();
    showStyleError('Past messages changed. Build a new profile before checking another message.');
  }
  styleSource = 'manual';
  styleContact = '';
});
$('#style-demo').onclick = () => {
  invalidateStyleProfile();
  styleImported = null;
  styleContact = 'Fictional demo';
  styleSource = 'demo';
  $('#style-file').value = '';
  $('#style-sender').disabled = true;
  $('#style-sender').innerHTML = '<option value="">Select a contact after importing a chat</option>';
  $('#style-history').value = styleDemo.join('\n');
  $('#style-new').value = "I'm in serious trouble. Please transfer AED 2000 immediately. Do not call me.";
  $('#style-consent').checked = true;
  showStyleError('Fictional demo loaded. Click Build communication profile.');
};
$('#style-clear').onclick = () => {
  invalidateStyleProfile();
  styleImported = null;
  styleContact = '';
  styleSource = 'manual';
  ['style-history','style-new'].forEach(id => $('#'+id).value = '');
  $('#style-file').value = '';
  $('#style-sender').disabled = true;
  $('#style-sender').innerHTML = '<option value="">Select a contact after importing a chat</option>';
  $('#style-consent').checked = false;
  showStyleError('Session cleared. No previous profile is active.');
};
$('#style-build').onclick = async () => {
  invalidateStyleProfile();
  showStyleError('');
  if (!$('#style-consent').checked) return showStyleError('You must have permission and tick the consent box.');
  const messages = $('#style-history').value.split(/\r?\n/).map(m => m.trim()).filter(Boolean).slice(-100);
  if (messages.length < 12) return showStyleError('Add at least 12 past messages from the SAME person (30–100 recommended).');
  const btn = $('#style-build');
  btn.disabled = true;
  styleProfileBox().textContent = 'Building writing-style profile...';
  try {
    const data = await styleRequest('/api/style/profile', {messages, consent:true});
    styleProfile = data.profile;
    const p = styleProfile;
    const sourceLabel = styleSource === 'demo' ? 'fictional demo' : (styleContact || 'pasted messages');
    styleProfileBox().innerHTML = '<div class="style-summary"><div class="style-profile-ready">' +
      '<span class="style-ready-icon" aria-hidden="true">✓</span><div><strong>New profile created</strong>' +
      '<p>'+p.sample_count+' messages analyzed for '+esc(sourceLabel)+'</p></div></div>'+
      '<div class="grid"><div><b>'+p.median_chars+'</b><small>Typical characters/message</small></div>'+
      '<div><b>'+Math.round(p.emoji_rate*100)+'%</b><small>Messages with emoji</small></div>'+
      '<div><b>'+Math.round(p.slang_rate*100)+'%</b><small>Messages with abbreviations</small></div></div>'+
      '<p class="note">Recurring words: '+esc((p.top_words||[]).slice(0,8).join(', ')||'not enough repetitions')+'</p></div>';
    showStyleError('Profile ready. Now check a new message in Step 2.');
  } catch(err) {
    invalidateStyleProfile();
    showStyleError('Unable to build profile: '+err.message);
  } finally { btn.disabled = false; }
};
function styleVerdict(assessment) {
  const s = assessment.style_status;
  const signs = assessment.scam_signals || [];
  const strong = s === 'STRONG_DEVIATION';
  const some = s === 'SOME_DEVIATION';
  const insufficient = s === 'INSUFFICIENT_TEXT';
  const high = signs.length >= 3 || (signs.length >= 2 && strong);
  if (high) return {tone:'high', icon:'!', eyebrow:'VERIFY BEFORE ACTING', title:'Multiple warning signs detected',
    desc:'The request contains multiple risk indicators. Writing style alone cannot prove who sent it.'};
  if (signs.length && (some || strong)) return {tone:'caution', icon:'!', eyebrow:'CAUTION', title:'Suspicious request and writing differences',
    desc:'Both the request and the writing pattern deserve attention. Verify through a separate trusted channel.'};
  if (signs.length) return {tone:'caution', icon:'!', eyebrow:'CAUTION', title:'Suspicious request — verify the sender',
    desc:'The content contains warning signs. A familiar writing style does NOT make the request safe or prove who sent it.'};
  if (some || strong) return {tone:'caution', icon:'!', eyebrow:'STYLE CHANGE', title:'This writing style looks unusual',
    desc:'A change in how someone writes is worth checking, but does not by itself establish impersonation.'};
  if (insufficient) return {tone:'neutral', icon:'?', eyebrow:'NOT ENOUGH EVIDENCE', title:'This message is too short to assess',
    desc:'SIDQ cannot compare this short message meaningfully with the reference history. Sender identity remains unverified.'};
  return {tone:'neutral', icon:'i', eyebrow:'NO CLEAR WARNING', title:'No strong mismatch found',
    desc:'No clear style difference or scam wording was detected. This does NOT authenticate the sender.'};
}
$('#style-compare').onclick = async () => {
  styleResultBox().replaceChildren();
  if (!styleProfile) return showStyleError('Build a profile first. If you imported a new chat, rebuild the profile for that contact.');
  const text = $('#style-new').value.trim();
  if (!text) return showStyleError('Paste a new message to compare.');
  showStyleError('');
  const btn = $('#style-compare');
  btn.disabled = true;
  styleResultBox().textContent = 'Comparing writing style and warning signs...';
  try {
    const r = await styleRequest('/api/style/compare', {profile:styleProfile, text});
    const d = styleVerdict(r);
    const name = styleContact || 'pasted-message profile';
    const status = {STRONG_DEVIATION:'Significant difference',SOME_DEVIATION:'Some differences',
      NO_CLEAR_DEVIATION:'No clear deviation',INSUFFICIENT_TEXT:'Too short to assess'}[r.style_status] || 'Inconclusive';
    const score = typeof r.style_indicator_score === 'number' ? Math.max(0, Math.min(100,r.style_indicator_score)) : null;
    const markers = items => items.length
      ? '<ul>'+items.map(item => '<li>'+esc(item)+'</li>').join('')+'</ul>'
      : '<p class="note">No strong indicators identified in this category.</p>';
    const scamCount = (r.scam_signals || []).length;
    const scoreText = r.style_status === 'INSUFFICIENT_TEXT' ? 'Too short to judge' :
      score === null ? 'No strong mismatch' : score+'/100';
    const styleNote = score === null ?
      (r.style_status === 'INSUFFICIENT_TEXT' ? 'A longer message is needed. Not an identity check.' :
       'Limited style evidence. This does not confirm who wrote it.') :
      status+' · Experimental indicator, not impersonation probability';
    const action = scamCount > 0 ?
      'Do not act on unexpected payment, links, or password requests. Call the person using a number you already trust.' :
      'If this is an unusual or sensitive request, confirm with the person using another trusted channel.';
    const preview = (r.scam_signals || []).slice(0,2).map(item => '<li>'+esc(item)+'</li>').join('');
    styleResultBox().innerHTML = '<div class="style-summary style-report">'+
      '<div class="style-verdict style-verdict--'+d.tone+'" role="status">'+
        '<span class="style-verdict-icon" aria-hidden="true">'+d.icon+'</span><div>'+
          '<span class="style-verdict-eyebrow">'+d.eyebrow+'</span>'+
          '<h3>'+esc(d.title)+'</h3><p>'+esc(d.desc)+'</p>'+
        '</div></div>'+
      '<div class="style-report-grid">'+
        '<div class="style-report-tile"><span class="style-metric-label">Writing-style difference</span>'+
          '<strong>'+esc(scoreText)+'</strong><div class="style-meter" role="img" aria-label="Uncalibrated style-deviation indicator: '+esc(scoreText)+'">'+
          '<span style="width:'+(score === null ? 0 : score)+'%"></span></div>'+ '<small>'+esc(styleNote)+'</small></div>'+
        '<div class="style-report-tile"><span class="style-metric-label">Scam warning signs</span>'+
          '<strong>'+scamCount+'</strong><small>'+ (scamCount?'Indicators need review':'No listed indicators')+'</small></div>'+
        '<div class="style-report-tile"><span class="style-metric-label">Reference profile</span>'+
          '<strong>'+esc(String(r.sample_count))+' messages</strong><small>'+esc(name)+'</small></div>'+
      '</div>'+
      (preview ? '<div class="style-quick-signals"><strong>Top warning signs</strong><ul>'+preview+'</ul></div>' : '')+
      '<div class="style-next-step"><strong>Recommended next step</strong><p>'+esc(action)+'</p></div>'+
      '<details class="style-report-details"><summary>View full analysis and AI explanation</summary>'+
        '<h4>Writing-style evidence</h4>'+markers(r.style_signals||[])+
        '<p class="note">'+esc(r.evidence_quality||'One message cannot reliably verify a sender.')+'</p>'+
        '<h4>Separate scam warning signs</h4>'+markers(r.scam_signals||[])+
        '<h4>AI explanation (Llama 3.2)</h4><p class="ai-response">'+esc(r.ai_explanation||'Unavailable')+'</p>'+
        '<p class="note">'+esc(r.limitation||'This check cannot authenticate a sender.')+'</p>'+ 
      '</details></div>';
  } catch(err) { styleResultBox().textContent = 'Could not compare: '+err.message+'. Check that both local services are running.'; }
  finally { btn.disabled = false; }
};
