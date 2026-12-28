/* Install button and offline copy */
window.OFF=(()=>{
 const TX={en:{get:'Install to use offline',res:'Finish saving for offline use',upd:'Update the offline copy',go:'Saving',keep:'Keep this page open until it finishes.',done:'Saved. The compendium works without internet.',size:n=>`About ${n} MB to download, once.`,bad:'The download stopped. Check the internet and storage space, then press the button again. It will carry on from where it stopped.',old:'This browser cannot save the compendium. Try an up-to-date Chrome, Edge or Safari.',
   ios:'On iPhone and iPad: open this page in Safari, press Share, then "Add to Home Screen". Open the compendium from the new icon and press this button there to save it.',
   man:'To put an icon on this device, open the browser menu and choose "Install app" or "Add to Home screen".'},
  ar:{get:'ثبّت الموسوعة لاستعمالها دون إنترنت',res:'أكمل الحفظ للاستعمال دون إنترنت',upd:'حدّث النسخة المحفوظة',go:'جارٍ الحفظ',keep:'أبقِ هذه الصفحة مفتوحة حتى ينتهي الحفظ.',done:'تم الحفظ، وتعمل الموسوعة الآن دون إنترنت.',size:n=>`نحو ${n} ميغابايت تُنزَّل مرة واحدة.`,bad:'توقف التنزيل. تحقق من الإنترنت ومساحة التخزين ثم اضغط الزر مرة أخرى، وسيكمل من حيث توقف.',old:'هذا المتصفح لا يستطيع حفظ الموسوعة. جرّب نسخة حديثة من Chrome أو Edge أو Safari.',
   ios:'في الآيفون والآيباد: افتح الصفحة في Safari ثم اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية». ثم افتح الموسوعة من الأيقونة الجديدة واضغط هذا الزر هناك لحفظها.',
   man:'لإضافة أيقونة إلى الجهاز افتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».'}};
 const say=(k,a)=>{const f=l=>typeof TX[l][k]==='function'?TX[l][k](a):TX[l][k];return one(f('en'),f('ar'))};
 const can='serviceWorker'in navigator&&'caches'in window&&'DecompressionStream'in window;
 const app=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 let ask=null,man=null,have={},busy=false,pc=0,msg='';
 const load=()=>{try{have=JSON.parse(localStorage.aqoff||'{}')}catch(e){have={}}},keep=()=>{try{localStorage.aqoff=JSON.stringify(have)}catch(e){}};
 load();
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;paint()});
 addEventListener('appinstalled',()=>{ask=null;paint()});
 const abs=p=>new URL(p,document.baseURI).href;
 const left=()=>man?man.packs.filter(p=>!(have.p||[]).includes(p[0])):[];
 const mb=l=>Math.max(1,Math.round(l.reduce((a,p)=>a+p[1],0)/1e6));
 const saved=()=>man?!left().length:!!have.done;
 function paint(){
  const b=document.getElementById('off');if(!b)return;const L=left(),ok=saved();
  b.innerHTML=`${ok&&!ask?'':`<button class="cta inst" data-a="install" ${busy?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>${busy?`${say('go')} <bdi>${pc}%</bdi>`:say(have.done&&!ok?'upd':(have.p||[]).length&&!ok?'res':'get')}</button>`}
   ${busy?`<div class="prog" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div>`:''}
   <p role="status">${busy?say('keep'):msg?say(msg):ok?say('done'):man?say('size',mb(L)):''}</p>`;
 }
 async function core(){
  // the page itself, its data and fonts
  const c=await caches.open('aq-core'),want=man.core.map(abs);
  await Promise.all(want.map(async u=>{if(u.includes('?v=')&&await c.match(u))return;const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error(u);await c.put(u,r)}));
  for(const k of await c.keys())if(k.url.includes('?v=')&&!want.includes(k.url))await c.delete(k);
 }
 async function save(){
  busy=true;msg='';pc=0;paint();
  try{
   try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch(e){}
   if(!man)await list();if(!man)throw Error('list');
   await core();
   const L=left(),all=L.reduce((a,p)=>a+p[1],0)||1;let got=0;const c=await caches.open('aq-books');
   for(const [n,size] of L){
    const r=await fetch(`pack/${n}.bin`);if(!r.ok)throw Error(n);
    // count bytes as they arrive so the bar moves on slow connections
    let seen=0;const count=new TransformStream({transform(ch,ct){seen+=ch.length;const x=Math.min(99,Math.floor((got+seen)/all*100));if(x!==pc){pc=x;paint()}ct.enqueue(ch)}});
    const J=await new Response(r.body.pipeThrough(count).pipeThrough(new DecompressionStream('gzip'))).json(),E=Object.entries(J);
    for(let i=0;i<E.length;i+=24)await Promise.all(E.slice(i,i+24).map(([p,s])=>c.put(abs(p),new Response(s,{headers:{'Content-Type':'application/json'}}))));
    got+=size;have.p=[...(have.p||[]).filter(x=>x.split('-')[0]!==n.split('-')[0]),n];keep();
   }
   have.done=1;keep();if(!ios&&!app()&&!installed)msg='';
  }catch(e){msg='bad'}
  busy=false;paint();
 }
 let installed=false;
 async function press(){
  if(!can){msg='old';return paint()}
  if(ios&&!app()){msg='ios';return paint()}
  const p=ask;ask=null;
  if(p){p.prompt();try{installed=(await p.userChoice).outcome==='accepted'}catch(e){}}
  if(!saved())await save();
  if(!p&&!app()&&msg!=='bad'){const b=document.querySelector('#off p');if(b)b.insertAdjacentHTML('afterend',`<p>${say('man')}</p>`)}
 }
 async function list(){try{const r=await fetch('off.json',{cache:'no-cache'});if(r.ok)man=await r.json()}catch(e){}}
 async function start(){
  if(!can)return;
  try{await navigator.serviceWorker.register('sw.js')}catch(e){return}
  // the browser may have cleared the saved books
  try{if((have.p||[]).length&&!await(await caches.open('aq-books')).match(abs('lane/idx.json'))&&have.done){have={};keep()}}catch(e){}
  await list();if(man&&have.done)core().catch(()=>{});
  paint();
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-a=install]'))press()});
 if(document.readyState==='complete')start();else addEventListener('load',start);
 return {paint};
})();
/* Unique visitors, at the foot of every page. GoatCounter, no cookies. Each browser is counted once, the first time it opens the site. */
(()=>{
 const P='/Aqeedah-Compendium/visitors',H='https://zax1972.goatcounter.com/',el=document.getElementById('visits');
 if(!el||!/\.github\.io$/.test(location.hostname))return;
 let seen=true;try{seen=!!localStorage.aqseen}catch(e){} // no storage: cannot tell a new visitor from an old one, so do not count
 const show=n=>{if(!n)return;el.innerHTML=`<span class="ven">Unique visitors: <b>${n}</b></span><span class="var" lang="ar">عدد الزوار: <b>${n}</b></span>`;el.hidden=false};
 const read=()=>fetch(H+'counter/'+encodeURIComponent(P)+'.json').then(r=>r.json()).then(j=>{const c=String(j.count||'').replace(/[^\d.,\s]/g,'').trim();show(c&&c!=='0'?c:seen?'1':'')}).catch(()=>{});
 if(seen)return read();
 window.goatcounter={no_onload:true,no_events:true};
 const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter=H+'count';
 g.onload=()=>{const G=window.goatcounter;if(G.filter&&G.filter())return read();
  G.count({path:P,title:'Aqeedah Compendium: unique visitors'});seen=true;try{localStorage.aqseen='1'}catch(e){}setTimeout(read,1500)};
 g.onerror=read;document.head.append(g);
})();
