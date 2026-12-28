/* Press and hold an Arabic word: its meaning in Lane's Lexicon */
window.LANE=(()=>{
 const TX={en:{t:"Lane's Lexicon",none:"Lane's Lexicon has no entry I could match to this word. It may be a name, or a word from the last letters of the alphabet, which Lane did not finish.",root:'Root',wait:'Looking it up…',fail:'This could not be loaded. Check the connection and try again.',type:'Look up an Arabic word',go:'Look up',close:'Close',copy:'Copy this passage',copied:'Copied',many:'More than one root is possible. The likeliest is first.',more:n=>`Show all ${n} entries under this root`},
  ar:{t:'معجم لين',none:'لم أجد لهذه الكلمة مدخلا في معجم لين. وقد تكون علمًا، أو من أواخر حروف المعجم التي لم يتمها لين.',root:'الجذر',wait:'جارٍ البحث…',fail:'تعذر التحميل. تحقق من الاتصال وحاول مرة أخرى.',type:'ابحث عن كلمة عربية',go:'ابحث',close:'إغلاق',copy:'انسخ هذا النص',copied:'تم النسخ',many:'تحتمل الكلمة أكثر من جذر، وأرجحها الأول.',more:n=>`أظهر جميع المداخل (${n}) تحت هذا الجذر`}};
 const s=(k,a)=>{const v=TX[st.lang==='ar'?'ar':'en'][k];return typeof v==='function'?v(a):v};
 const MK=/[\u064b-\u0655\u0670\u0640]/g,WORD=/[\u0621-\u063a\u0640-\u0655\u0670\u0671]+/g;
 const bare=w=>w.replace(MK,'').replace(/ٱ/g,'ا'),k1=w=>norm(w).replace(/ء$/,'');
 const hash=w=>{let x=0;for(const c of w)x=(x*31+c.charCodeAt(0))%8191;return x%128};
 const box=document.createElement('section');box.id='lane';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');document.body.append(box);
 const spot=document.createElement('div');spot.id='spot';spot.hidden=true;document.body.append(spot);
 let back=null,para='',turn=0;
 async function ids(w){
  const one=async x=>{if(x.length<2)return null;return (await get(`lane/w/${hash(x)}.json`))[x]||null};
  // the word as written, then without attached particles
  const t=[w];for(const p of ['و','ف','ال','ب','ل','ك','س'])if(w.startsWith(p)&&w.length-p.length>2)t.push(w.slice(p.length));
  if(!w.startsWith('ال'))t.push('ال'+w);
  if(w[0]==='ا')t.push('أ'+w.slice(1),'إ'+w.slice(1));if(w.endsWith('ه'))t.push(w.slice(0,-1)+'ة');
  for(const x of t){const r=await one(x);if(r)return r}
  const I=await get('lane/idx.json'),q=bare(w).replace(/[أإآؤئ]/g,'ء'),i=I.k.findIndex(k=>k===q||k.length===2&&k+k[1]===q);return i<0?[]:[i];
 }
 const PIN={'شفاعه':'شَفَعَهُ','ايمان':'إِيمَانٌ','كفر':'كُفْرٌ','نفاق':'نَافَقَ','نزول':'نَزَلَ','نزوله':'نَزَلَ','علم':'عِلْمٌ','شرك':'شِرْكٌ','كسب':'كَسَبَ','كرامه':'كَرُمَ','كرامات':'كَرُمَ'};
 // a verbal noun belongs to the verb form it comes from
 const form=w=>{const y=norm(w).replace(/^(و|ف)?(ال|بال|كال|لل)?/,''),x=/^ت..ي.$/.test(y)?y:y.replace(/(ه|ها|هم|ات)$/,'');return /^ت..ي.$/.test(x)?2:/^است..ا.?$/.test(x)?10:/^ا.ت.ا.$/.test(x)?8:0};
 // how well a headword fits the word pressed
 function fit(h,w){
  h=k1(bare(h)).replace(/^ال/,'').split(' ')[0];w=k1(w);if(!h)return 0;const W=[w];if(w.includes('صراط'))W.push('سراط');
  for(const p of ['و','ف'])if(w.startsWith(p))W.push(w.slice(1));
  for(const x of [...W])for(const p of ['ال','بال','كال','لل','ب','ل','ك'])if(x.startsWith(p))W.push(x.slice(p.length));
  for(const x of [...W]){if(x.endsWith('ات')&&x.length>3)W.push(x.slice(0,-2)+'ه');for(const p of ['هما','هم','هن','ها','كم','نا','ه','ك'])if(x.endsWith(p)&&x.length-p.length>2){const y=x.slice(0,-p.length);W.push(y);if(y.endsWith('ت'))W.push(y.slice(0,-1)+'ه')}}
  let m=0;for(const x of W){if(x===h)m=Math.max(m,50+h.length);else if(h.length>2&&x.startsWith(h)&&x.length-h.length<4)m=Math.max(m,20+h.length*3-(x.length-h.length));else if(x.length>2&&h.startsWith(x)&&h.length-x.length<2)m=Math.max(m,18+x.length)}
  // same consonants with a different long vowel, as in استواء and استوى
  if(!m){const sk=x=>x.replace(/[اويءه]/g,'');for(const x of W)if(sk(x).length>1&&sk(x)===sk(h)&&x[0]===h[0])m=Math.max(m,12+h.length)}
  return m;
 }
 const AR=/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefe][\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefe\s\u200c-\u200f]*/g;
 const fmt=h=>h.split('\n').map(p=>`<p>${p.split(/(<\/?i>)/).map(x=>/^<\/?i>$/.test(x)?x:esc(x).replace(AR,m=>{const e=m.match(/\s*$/)[0];return `<bdi lang="ar" dir="rtl">${m.slice(0,m.length-e.length)}</bdi>${e}`})).join('')}</p>`).join('');
 const plain=h=>h.replace(/<[^>]+>/g,'').replace(/\s+/g,' ');
 const letters=k=>[...k].map(c=>c==='ء'?'أ':c).join(' ');
 async function root(i,w,el){
  const me=++turn;el.innerHTML=`<p class="note">${s('wait')}</p>`;
  try{
   const I=await get('lane/idx.json'),E=(await get(`lane/${I.s[i]}.json`))[i];if(me!==turn)return;
   const F=form(w),noun=/^(و|ف)?(ال|بال|كال|لل)/.test(w);
   // Lane often gives a verbal noun only inside its verb, after "inf. n."
   const W=norm(w).replace(/^(و|ف)?(ال|بال|كال|لل)?/,''),inf=h=>{const m=/inf\. n\.(.{0,90})/.exec(h.slice(0,420));return m&&W.length>3&&(norm(m[1]).match(WORD)||[]).includes(W)?56:0};
   const pin=PIN[W]||(/^ملا[يئ]ك/.test(W)?'مَأْلَكٌ':'');
   const R=E.map((e,j)=>{const v=(/^\S+(?: \S+){0,3}? (\d+)\b/.exec(e[1])||[])[1];return [(pin&&plain(e[1]).startsWith(pin)?200:0)+Math.max(fit(e[0],w),inf(e[1]))+(F&&+v===F?60:0)+(noun&&!v?4:0)*(fit(e[0],w)>0),j]}).sort((a,b)=>b[0]-a[0]||(a[0]?E[b[1]][1].length-E[a[1]][1].length:a[1]-b[1])),best=R[0][0]>0?R[0][1]:0;
   const item=j=>`<details${j===best?' open':''}><summary><b lang="ar">${esc(E[j][0])}</b><span>${esc(plain(E[j][1]).slice(0,110))}</span></summary><div class="ent" dir="ltr" lang="en">${fmt(E[j][1])}</div></details>`;
   const order=[best,...E.keys()].filter((j,x,a)=>a.indexOf(j)===x);
   el.innerHTML=order.slice(0,12).map(item).join('')+(order.length>12?`<button class="btn" id="lnmore">${s('more',order.length)}</button>`:'');
   const b=$('#lnmore',el);if(b)b.onclick=()=>b.outerHTML=order.slice(12).map(item).join('');
   el.parentNode.scrollTop=0;
  }catch(e){if(me===turn)el.innerHTML=`<p class="note">${s('fail')}</p>`}
 }
 async function look(word){
  const w=bare(word),me=++turn;$('.lw',box).textContent=word;$('.lr',box).innerHTML='';const el=$('.le',box);el.innerHTML=`<p class="note" role="status">${s('wait')}</p>`;
  try{
   const r=await ids(w);if(me!==turn)return;if(!r.length){el.innerHTML=`<p class="note" role="status">${s('none')}</p>`;return}
   const I=await get('lane/idx.json');if(me!==turn)return;
   $('.lr',box).innerHTML=`<span>${s('root')}</span>`+r.map((i,j)=>`<button data-r="${i}" lang="ar" aria-pressed="${!j}">${letters(I.k[i])}</button>`).join('')+(r.length>1?`<small>${s('many')}</small>`:'');
   box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));root(+b.dataset.r,w,el)});
   root(r[0],w,el);
  }catch(e){if(me===turn)el.innerHTML=`<p class="note" role="status">${s('fail')}</p>`}
 }
 function open(word,p){
  para=p||'';const was=!box.hidden;if(!was)back=document.activeElement;
  box.dir=st.lang==='ar'?'rtl':'ltr';box.setAttribute('aria-label',s('t'));
  box.innerHTML=`<div class="sheet"><header><div><strong class="lw" lang="ar"></strong><span>${s('t')}</span></div><button class="btn" data-ln="x">${s('close')}</button></header><div class="lr"></div><div class="lb" tabindex="0"><div class="le"></div></div>
  <footer><form><input class="fld" lang="ar" dir="rtl" name="w" aria-label="${s('type')}" placeholder="${s('type')}"><button class="btn">${s('go')}</button></form>${para?`<button class="btn" data-ln="c">${s('copy')}</button>`:''}</footer></div>`;
  box.hidden=false;if(!was)history.pushState({lane:1},'');
  $('form',box).onsubmit=e=>{e.preventDefault();const m=e.target.w.value.match(WORD);if(m)look(m[0])};
  $('[data-ln=x]',box).focus({preventScroll:true});look(word);
 }
 function shut(){if(box.hidden)return;box.hidden=true;box.innerHTML='';spot.hidden=true;turn++;if(back&&back.focus)back.focus({preventScroll:true})}
 const close=()=>{history.state&&history.state.lane?history.back():shut()};
 addEventListener('popstate',shut);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-ln=x]'))close();
  else if(e.target.closest('[data-ln=c]')){const b=e.target.closest('[data-ln=c]');navigator.clipboard&&navigator.clipboard.writeText(para).then(()=>b.textContent=s('copied')).catch(()=>{})}});
 addEventListener('keydown',e=>{if(box.hidden)return;
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}
  else{e.stopImmediatePropagation();if(e.key==='Tab'){const f=[...box.querySelectorAll('button,input,summary,[tabindex="0"]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&(i<0||i===f.length-1)){e.preventDefault();f[0].focus()}}}},true);
 // the word under the finger
 function at(el,x,y){
  const w=document.createTreeWalker(el,4);let best=null,near=9;
  for(let n;n=w.nextNode();){
   const box=n.parentElement;if(!box||!n.data.trim())continue;
   const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(y<b.top-8||y>b.bottom+8||x<b.left-10||x>b.right+10)continue;
   for(const m of n.data.matchAll(WORD)){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
    for(const q of r.getClientRects()){const d=Math.max(q.left-x,x-q.right,0)+Math.max(q.top-y,y-q.bottom,0);if(d<near){near=d;best=[m[0],q,n]}}}
  }
  return best;
 }
 let timer=0,sx=0,sy=0,fired=0;
 const stop=()=>{clearTimeout(timer);timer=0};
 addEventListener('pointerdown',e=>{stop();fired=0;if(!e.isPrimary||e.button||e.target.closest('input,select,textarea,#top .seg,#top .schools'))return;
  const el=e.target.nodeType===1?e.target:e.target.parentElement;sx=e.clientX;sy=e.clientY;
  timer=setTimeout(()=>{timer=0;const h=at(el,sx,sy);if(!h)return;fired=Date.now();getSelection().removeAllRanges();
   if(!el.closest('#lane')){const q=h[1];spot.style.cssText=`left:${q.left-3}px;top:${q.top}px;width:${q.width+6}px;height:${q.height}px`;spot.hidden=false}
   if(navigator.vibrate)try{navigator.vibrate(15)}catch(_){}
   const p=h[2].parentElement.closest('p,h3,li,q,blockquote,[lang=ar]');open(h[0],p&&!el.closest('#lane')?p.textContent.trim():para)},430)},{passive:true});
 addEventListener('pointermove',e=>{if(timer&&Math.hypot(e.clientX-sx,e.clientY-sy)>9)stop()},{passive:true});
 for(const t of ['pointerup','pointercancel'])addEventListener(t,stop,{passive:true});
 addEventListener('scroll',()=>{stop();if(box.hidden)spot.hidden=true},{passive:true,capture:true});
 // the press that opened the lexicon must not also follow a link or open the browser's own menu
 addEventListener('click',e=>{if(fired){fired=0;e.preventDefault();e.stopImmediatePropagation()}},true);
 addEventListener('contextmenu',e=>{const el=e.target.nodeType===1?e.target:e.target.parentElement;if(fired||timer||(e.pointerType==='touch'&&el.closest('[lang=ar],#lane')))e.preventDefault()},true);
 return {open};
})();
