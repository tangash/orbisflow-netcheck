'use strict';
const $=id=>document.getElementById(id);
const words={ru:{title:'Проверка интернета',desc:'Проверка обычных HTTPS-соединений (2.4.1). Никаких приложений устанавливать не нужно.',network:'Тип подключения',operator:'Оператор (необязательно)',unknown:'Не знаю',wifi:'Домашний интернет / Wi-Fi',mobile:'Мобильный интернет',other:'Другой',destinations:'Адреса тестовых узлов',external:'Также проверить публичные тестовые страницы сторонних хостингов',privacy:'Браузер обратится к нашему серверу и, если вы выбрали, к сторонним тестовым страницам. Эти сети видят ваш IP. Мы сохраняем результаты, время и выбранные тип сети и оператора до 30 дней, без записи IP в нашей базе. Тест добровольный; сетевой оператор может видеть факт соединения.',consent:'Я согласен на проверку и передачу указанных результатов',start:'Начать проверку',results:'Результаты',retry:'Повторить отправку',save:'Сохранить отчёт',note:'Ошибка HTTPS не доказывает блокировку. Это не проверка VPN. При сомнениях в безопасности не запускайте тест.',running:'Проверка',sent:'Результаты отправлены.',unsent:'Отправить не удалось. Отчёт сохранён в этом браузере, если хранилище доступно. Можно сохранить файл.',loading:'Загрузка списка…',failed:'Не удалось получить список серверов.',verified:'Ответ подтверждён',opaque:'Непрозрачный ответ: HTTP-статус неизвестен',timeout:'Истекло время ожидания',error:'Ошибка сети или браузера',http_error:'Ошибка HTTP',invalid_body:'Ответ не соответствует ожидаемому',discard:'Удалить локальный отчёт',pending:'Есть неотправленный отчёт.'},tm:{title:'Internet barlagy',desc:'Adaty HTTPS birikmelerini barlamak. Programma gurmak gerek däl.',network:'Birikmäniň görnüşi',operator:'Operator (hökmany däl)',unknown:'Bilmeýärin',wifi:'Öý interneti / Wi-Fi',mobile:'Mobil internet',other:'Başga',destinations:'Synag serwerleriniň salgylary',external:'Beýleki hostingleriň açyk synag sahypalaryny hem barlamak',privacy:'Brauzer biziň serwerimize we saýlasaňyz, beýleki synag sahypalaryna ýüz tutar. Olar IP salgyňyzy görüp biler. Biz netijeleri, wagty we saýlanan tor görnüşini hem operatory 30 güne çenli saklaýarys; IP salgysyny maglumat bazamyzda saklamaýarys. Gatnaşmak meýletin, operator birikmäni görüp biler.',consent:'Barlaga we görkezilen netijeleri ibermäge razy',start:'Barlagy başlat',results:'Netijeler',retry:'Täzeden iber',save:'Hasabaty ýatda sakla',note:'HTTPS ýalňyşlygy blokirlemäni subut etmeýär. Bu VPN barlagy däl. Howpsuzlyga şübheňiz bolsa, barlagy başlatmaň.',running:'Barlag',sent:'Netijeler iberildi.',unsent:'Ibermek başartmady. Mümkin bolsa hasabat brauzerde saklandy. Faýly ýatda saklap bilersiňiz.',loading:'Sanaw ýüklenýär…',failed:'Serwerleriň sanawyny alyp bolmady.',verified:'Jogap tassyklandy',opaque:'Jogap alyndy, HTTP ýagdaýy belli däl',timeout:'Wagt gutardy',error:'Tor ýa-da brauzer ýalňyşlygy',http_error:'HTTP ýalňyşlygy',invalid_body:'Garaşylýan jogap däl',discard:'Ýerli hasabaty poz',pending:'Iberilmedik hasabat bar.'}};
Object.assign(words.ru,{inconclusive:'Не удалось определить доступность',asset_verified:'Получен HTTP 2xx статического ресурса',asset_opaque:'Получен непрозрачный ответ ресурса',manual_open:'Открыто вручную',manual_failed:'Не открыто вручную',open:'Открыть страницу',manual_choose:'Не проверял(а)',manual_send:'Отправить ручные результаты',manual_hint:'Необязательно: откройте страницу в новой вкладке, вернитесь и отметьте результат. Не открывайте, если это небезопасно.'});
Object.assign(words.tm,{inconclusive:'Elýeterliligini kesgitläp bolmady',asset_verified:'Statik çeşmeden HTTP 2xx jogaby alyndy',asset_opaque:'Çeşmäniň jogaby alyndy, HTTP ýagdaýy belli däl',manual_open:'El bilen açyldy',manual_failed:'El bilen açylmady',open:'Sahypany aç',manual_choose:'Barlamadym',manual_send:'El bilen barlanan netijeleri iber',manual_hint:'Hökmany däl: sahypany täze penjirede açyň, yzyna dolanyp netijäni belläň. Howpsuz däl bolsa açmaň.'});

Object.assign(words.ru,{desc:'Проверим качество обычных HTTPS-соединений. Никаких приложений устанавливать не нужно.',privacy:'При нажатии кнопки браузер обратится ко всем указанным тестовым узлам. Эти серверы и ваш оператор могут видеть факт соединения и ваш IP. Мы получим результаты и время проверки и сохраним их до 30 дней; IP не записывается в нашу базу измерений. Участие добровольное.',start:'Начать проверку',consent:'Нажимая «Начать проверку», вы соглашаетесь на эти запросы и передачу результатов.',opaque:'Ответ получен (HTTP-статус скрыт)',asset_opaque:'Получен ответ статического ресурса (HTTP-статус скрыт)',timeout:'Нет ответа за отведённое время',inconclusive:'Доступность не определена',unsent:'Результаты получены, но сервер не принял отчёт. Повторите отправку той же кнопкой.',retry:'Повторить отправку',failed:'Не удалось получить список серверов или выполнить проверку. Попробуйте ещё раз.',note:'Это проверка HTTPS, а не VPN. Тайм-аут и ошибки не доказывают блокировку. Не запускайте проверку, если это небезопасно.',again:'Повторить проверку',result_summary:'Получено ответов: ',unknown_summary:'Без подтверждённого ответа: ',pending:'Есть неотправленный отчёт. Можно повторить отправку.'});
Object.assign(words.tm,{desc:'Adaty HTTPS birikmelerini barlamak. Programma gurmak gerek däl.',privacy:'Düwmä basanyňyzda brauzer görkezilen ähli synag serwerlerine ýüz tutar. Serwerler we internet operatoryňyz birikmäni hem IP salgyňyzy görüp biler. Biz netijeleri we barlag wagtyny 30 güne çenli saklaýarys; IP salgysy barlag maglumatlar bazasynda saklanmaýar. Gatnaşmak meýletin.',consent:'«Barlagy başlat» düwmesine basmak bilen bu talaplara we netijeleri ibermäge razy bolýarsyňyz.',opaque:'Jogap alyndy (HTTP ýagdaýy belli däl)',timeout:'Bellenen wagtda jogap gelmedi',inconclusive:'Elýeterliligini kesgitläp bolmady',unsent:'Netijeler alyndy, emma serwere iberilmedi. Şol bir düwme bilen täzeden iberiň.',failed:'Serwerleriň sanawyny alyp ýa-da barlag geçirip bolmady. Täzeden synanyşyň.',again:'Täzeden barla',result_summary:'Jogap alyndy: ',unknown_summary:'Tassyklanan jogap ýok: '});
let lang='ru',report=null,busy=false,listed=null,pending=false;
const tr=k=>words[lang][k]||k;
function localRead(){try{const r=JSON.parse(localStorage.getItem('orbisflow-netcheck-pages-v3-pending'));if(r&&Date.now()-Date.parse(r.time)<=30*86400000&&Array.isArray(r.results)&&r.consent===true)return r;localWrite(null);return null;}catch{return null;}}
function localWrite(o){try{if(o)localStorage.setItem('orbisflow-netcheck-pages-v3-pending',JSON.stringify(o));else localStorage.removeItem('orbisflow-netcheck-pages-v3-pending');return true;}catch{return false;}}
function setButton(){ $('discard').hidden=!pending; $('discard').disabled=busy; $('save').hidden=!report; $('save').disabled=busy; $('start').disabled=busy; $('start').textContent=tr(pending?'retry':report?'again':'start'); }
function render(){
 if(!report)return;$('out').hidden=false;$('rows').replaceChildren();
 const positive=new Set(['verified','opaque','asset_verified','asset_opaque','manual_open']);
 const n=report.results.filter(r=>positive.has(r.status)).length;
 $('overview').textContent=tr('result_summary')+n+'/'+report.results.length+' · '+tr('unknown_summary')+(report.results.length-n);
 for(const r of report.results){const d=document.createElement('div');d.className='result';const a=document.createElement('strong');a.textContent=r.name||r.target;const b=document.createElement('div');b.className=['verified','asset_verified','manual_open'].includes(r.status)?'ok':['opaque','asset_opaque','inconclusive','timeout'].includes(r.status)?'warn':'bad';b.textContent=tr(r.status)+(r.ms==null?'':` · ${r.ms} ms`)+(r.mbit==null?'':` · ${r.mbit} Mbit/s`);d.append(a,b);$('rows').append(d);}
}
function translate(){document.documentElement.lang=lang==='tm'?'tk':'ru';document.querySelectorAll('[data-i]').forEach(x=>x.textContent=tr(x.dataset.i));$('lang').textContent=lang==='ru'?'Türkmençe':'Русский';setButton();if(report)render();}
async function loadTargets(){const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);try{const r=await fetch('./targets.json',{cache:'no-store',signal:ctl.signal});if(!r.ok)throw Error();const v=await r.json();if(!Array.isArray(v)||!v.length||v.length>30)throw Error();listed=v;$('destinations').replaceChildren();for(const t of listed){const li=document.createElement('li');li.textContent=t.name+' — '+t.url;$('destinations').append(li);}return v;}finally{clearTimeout(timer);}}
async function request(url,mode,method,bytes=null,publicProbe=false,tag='owned_ping'){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),bytes===102400?20000:publicProbe?12000:8000),start=performance.now();
 const info={method:tag,status:'error'};const elapsed=()=>Math.round(performance.now()-start);
 const result=(status,ms=null)=>{info.status=status;info.elapsed=elapsed();return {status,ms,info};};
 try{
  const u=new URL(url);if(!publicProbe)u.searchParams.set('_nc',crypto.randomUUID());
  const r=await fetch(u,{mode,method,credentials:'omit',cache:'no-store',redirect:publicProbe?(mode==='no-cors'?'follow':'manual'):'error',referrerPolicy:'no-referrer',signal:controller.signal});info.response=r.type;info.http=r.status;
  if(r.type==='opaque'||r.type==='opaqueredirect')return result('opaque',elapsed());
  if(!r.ok){if(r.body)r.body.cancel().catch(()=>{});return result('http_error',elapsed());}
  if(bytes!==null){const rd=r.body?.getReader();if(!rd)return result('error');let n=0,parts=[];try{for(;;){const {done,value}=await rd.read();if(done)break;n+=value.length;if(n>bytes)return result('invalid_body');if(bytes===22)parts.push(value);}}finally{await rd.cancel().catch(()=>{});}if(n!==bytes)return result('invalid_body');if(bytes===22&&parts.map(v=>new TextDecoder().decode(v)).join('')!=='orbisflow-netcheck-v1\n')return result('invalid_body');}
  else if(r.body)r.body.cancel().catch(()=>{});
  return result('verified',elapsed());
 }catch(e){info.error=['AbortError','TypeError','SecurityError','NetworkError'].includes(e?.name)?e.name:'Other';return result(info.error==='AbortError'?'timeout':'error');}finally{clearTimeout(timer);}
}
async function measure(t){
 let status='error',ms=null,mbit=null;const details={attempts:[]};
 const run=async(...args)=>{const r=await request(...args);details.attempts.push(r.info);return r;};
 if(t.kind==='owned'){
  const runs=[];let last;for(let i=0;i<3;i++){last=await run(t.url+'/ping','cors','GET',22,false,'owned_ping');if(last.status==='verified')runs.push(last.ms);}
  if(runs.length){status='verified';runs.sort((a,b)=>a-b);ms=runs[Math.floor(runs.length/2)];const d=await run(t.url+'/test-100kb.bin','cors','GET',102400,false,'owned_download');if(d.status==='verified'&&d.ms>0)mbit=Math.min(100000,Math.round(102400*8/d.ms)/1000);}else status=last.status;
 }else{
  let r=await run(t.url+'/','cors','GET',null,true,'root_cors');
  if(r.status==='verified'||r.status==='http_error'||r.status==='opaque'){status=r.status;ms=r.ms;}
  else{
   r=await run(t.url+'/','no-cors','GET',null,true,'root_opaque');
   if(['verified','opaque','http_error'].includes(r.status)){status=r.status;ms=r.ms;}
   else if(t.asset&&typeof t.asset.path==='string'&&/^\/[A-Za-z0-9_./-]{1,160}$/.test(t.asset.path)&&!t.asset.path.includes('//')&&!t.asset.path.split('/').some(s=>s==='.'||s==='..')){
    details.asset_path=t.asset.path;r=await run(t.url+t.asset.path,'cors','GET',null,true,'asset_cors');
    if(r.status!=='verified'&&r.status!=='opaque')r=await run(t.url+t.asset.path,'no-cors','GET',null,true,'asset_opaque');
    if(r.status==='verified'||r.status==='opaque'){status=r.status==='verified'?'asset_verified':'asset_opaque';ms=r.ms;}else status=details.attempts.every(a=>a.status==='timeout')?'timeout':'inconclusive';
   }else status=details.attempts.every(a=>a.status==='timeout')?'timeout':'inconclusive';
  }
 }
 return {target:t.id,name:t.name,status,ms,mbit,details};
}

async function submit(){
 if(!report)return;pending=true;const saved=localWrite(report);
 for(let i=0;i<2;i++){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);
  try{const r=await fetch('https://netcheck.orbisflow.org/api/report',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(report),signal:ctl.signal});if(!r.ok||(await r.json()).ok!==true)throw Error();pending=false;localWrite(null);$('status').textContent=tr('sent');return;}
  catch{}finally{clearTimeout(timer);}
 }
 $('status').textContent=tr(saved?'unsent':'unsaved');
}
$('lang').onclick=()=>{lang=lang==='ru'?'tm':'ru';translate();};
$('start').onclick=async()=>{
 if(busy)return;busy=true;setButton();
 try{
  if(pending){await submit();return;}
  $('out').hidden=true;$('progress').hidden=false;$('progress').value=0;$('status').textContent=tr('loading');
  const ts=listed||await loadTargets();
  report={id:crypto.randomUUID(),time:new Date().toISOString(),network:'unknown',operator:'unknown',consent:true,methodology:'3.0-pages',results:[]};
  let done=0;const progress=()=>{$('status').textContent=`${tr('running')} ${done}/${ts.length}`;$('progress').value=100*done/ts.length;};progress();
  for(const t of ts.filter(t=>t.kind==='owned')){report.results.push(await measure(t));done++;progress();}
  const ext=ts.filter(t=>t.kind!=='owned');
  for(let i=0;i<ext.length;i+=3){const rs=await Promise.all(ext.slice(i,i+3).map(async t=>{const r=await measure(t);done++;progress();return r;}));report.results.push(...rs);}
  render();await submit();
 }catch{$('status').textContent=tr('failed');}finally{busy=false;$('progress').hidden=true;setButton();}
};
Object.assign(words.ru,{privacy:'При нажатии кнопки браузер обращается к перечисленным тестовым сайтам. Они, GitHub и оператор могут видеть IP и факт соединения. Отчёт без IP в нашей базе хранится до 30 дней. Если отправка невозможна, отчёт сохраняется в браузере (до 30 дней при повторном открытии) и отправляется автоматически, пока страница открыта. Его можно удалить или скачать. Участие добровольное.',unsent:'Проверка завершена. Отчёт сохранён на устройстве; повторим отправку автоматически, пока страница открыта.',unsaved:'Проверка завершена, но отчёт не отправлен и хранилище недоступно. Скачайте отчёт, если это безопасно.'});
Object.assign(words.tm,{privacy:'Düwmä basanyňyzda brauzer görkezilen synag sahypalaryna ýüz tutýar. Olar, GitHub we operator IP salgyňyzy hem birikmäni görüp biler. Hasabat IP salgysyz maglumat bazamyzda 30 güne çenli saklanýar. Ibermek başartmasa, hasabat brauzerde saklanýar we sahypa açyk wagty awtomatik gaýtadan iberilýär. Ony pozup ýa-da ýükläp alyp bilersiňiz. Gatnaşmak meýletin.',unsent:'Barlag tamamlandy. Hasabat enjamda saklandy; sahypa açyk wagty gaýtadan iberiler.',unsaved:'Barlag tamamlandy, ýöne hasabat iberilmedi we saklanyp bilinmedi. Howpsuz bolsa hasabaty ýükläp alyň.'});
$('save').onclick=()=>{if(!report)return;const u=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='orbisflow-netcheck-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
$('discard').onclick=()=>{if(busy)return;localWrite(null);pending=false;report=null;$('out').hidden=true;$('status').textContent='';setButton();};
async function retryPending(){if(busy||!pending||!report||document.hidden)return;if(Date.now()-Date.parse(report.time)>30*86400000){$('discard').click();return;}busy=true;setButton();try{await submit();}finally{busy=false;setButton();}}
window.addEventListener('online',retryPending);document.addEventListener('visibilitychange',retryPending);setInterval(retryPending,60000);
report=localRead();pending=!!report;translate();if(pending)$('status').textContent=tr('pending');
// Only the same-origin target list is fetched before consent; no external probes.
busy=true;setButton();loadTargets().catch(()=>{if(!pending)$('status').textContent=tr('failed');}).finally(()=>{busy=false;setButton();retryPending();});

