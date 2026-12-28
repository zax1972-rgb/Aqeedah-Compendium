'use strict';
const VER=(document.currentScript.src.split('?v=')[1]||'');
const $=(s,e=document)=>e.querySelector(s), main=$('#main'), nav=$('#nav'), reader=$('#reader');
const SCH={A:['Athari','الأثرية',''],S:["Ash'ari",'الأشاعرة',''],M:['Maturidi','الماتريدية','']};
const BOOK={"sa":["Al-Sunnah","السنة لعبد الله بن أحمد","'Abdullah ibn Ahmad, d. 290 AH","عبد الله بن أحمد ت 290هـ","A"],
 "si":["Al-Sunnah (Ibn Abi 'Asim)","السنة لابن أبي عاصم","Ibn Abi 'Asim, d. 287 AH, with al-Albani's notes","ابن أبي عاصم ت 287هـ، ومعه ظلال الجنة للألباني","A"],
 "kz":["Al-Tawhid (Ibn Khuzaymah)","التوحيد لابن خزيمة","Ibn Khuzaymah, d. 311 AH","ابن خزيمة ت 311هـ","A"],
 "aj":["Al-Shari'ah","الشريعة","al-Ajurri, d. 360 AH","الآجري ت 360هـ","A"],
 "ib":["Al-Ibanah al-Kubra","الإبانة الكبرى","Ibn Battah, d. 387 AH","ابن بطة ت 387هـ","A"],
 "lk":["Sharh Usul I'tiqad","شرح أصول الاعتقاد","al-Lalaka'i, d. 418 AH","اللالكائي ت 418هـ","A"],
 "by":["Al-Asma' wa al-Sifat","الأسماء والصفات","al-Bayhaqi, d. 458 AH. He was an Ash'ari; the book is here because your list places it with the early collections","البيهقي ت 458هـ، وهو أشعري، وذكر هنا لوروده في القائمة مع كتب الأثر","A"],
 "ws":["Al-Wasitiyyah","العقيدة الواسطية","Ibn Taymiyyah, d. 728 AH","ابن تيمية ت 728هـ","A"],
 "hm":["Al-Hamawiyyah","الفتوى الحموية","Ibn Taymiyyah, d. 728 AH","ابن تيمية ت 728هـ","A"],
 "td":["Al-Tadmuriyyah","التدمرية","Ibn Taymiyyah, d. 728 AH","ابن تيمية ت 728هـ","A"],
 "mn":["Minhaj al-Sunnah","منهاج السنة","Ibn Taymiyyah, d. 728 AH","ابن تيمية ت 728هـ","A"],
 "mf":["Majmu' al-Fatawa","مجموع الفتاوى","Ibn Taymiyyah, d. 728 AH","ابن تيمية ت 728هـ","A"],
 "sw":["Al-Sawa'iq al-Mursalah","الصواعق المرسلة","Ibn al-Qayyim, d. 751 AH","ابن القيم ت 751هـ","A"],
 "ij":["Ijtima' al-Juyush","اجتماع الجيوش الإسلامية","Ibn al-Qayyim, d. 751 AH","ابن القيم ت 751هـ","A"],
 "kf":["Al-Kafiyah al-Shafiyah","الكافية الشافية","Ibn al-Qayyim, d. 751 AH","ابن القيم ت 751هـ","A"],
 "sf":["Shifa' al-'Alil","شفاء العليل","Ibn al-Qayyim, d. 751 AH","ابن القيم ت 751هـ","A"],
 "kt":["Kitab al-Tawhid","كتاب التوحيد","Muhammad ibn 'Abd al-Wahhab, d. 1206 AH","محمد بن عبد الوهاب ت 1206هـ","A"],
 "ks":["Kashf al-Shubuhat","كشف الشبهات","Muhammad ibn 'Abd al-Wahhab, d. 1206 AH","محمد بن عبد الوهاب ت 1206هـ","A"],
 "ut":["Al-Usul al-Thalathah","الأصول الثلاثة","Muhammad ibn 'Abd al-Wahhab, d. 1206 AH","محمد بن عبد الوهاب ت 1206هـ","A"],
 "ty":["Taysir al-'Aziz al-Hamid","تيسير العزيز الحميد","Sulayman ibn 'Abdullah, d. 1233 AH","سليمان بن عبد الله ت 1233هـ","A"],
 "fm":["Fath al-Majid","فتح المجيد","'Abd al-Rahman ibn Hasan, d. 1285 AH","عبد الرحمن بن حسن ت 1285هـ","A"],
 "ds":["Al-Durar al-Saniyyah","الدرر السنية","collected by Ibn Qasim, d. 1392 AH; volumes 1 to 3, on creed","جمع ابن قاسم ت 1392هـ، الأجزاء 1-3 في العقائد","A"],
 "ia":["Al-Ibanah","الإبانة","al-Ash'ari, d. 324 AH","الأشعري ت 324هـ","S"],
 "mq":["Maqalat al-Islamiyyin","مقالات الإسلاميين","al-Ash'ari, d. 324 AH","الأشعري ت 324هـ","S"],
 "tg":["Risalah ila Ahl al-Thaghr","رسالة إلى أهل الثغر","al-Ash'ari, d. 324 AH","الأشعري ت 324هـ","S"],
 "in":["Al-Insaf","الإنصاف","al-Baqillani, d. 403 AH","الباقلاني ت 403هـ","S"],
 "lm":["Luma' al-Adillah","لمع الأدلة","al-Juwayni, d. 478 AH","الجويني ت 478هـ","S"],
 "ir":["Sharh al-Irshad","شرح الإرشاد","Abu al-Qasim al-Ansari, d. 511 or 512 AH, on al-Juwayni's al-Irshad","أبو القاسم الأنصاري ت 511 أو 512هـ، على إرشاد الجويني","S"],
 "at":["Asas al-Taqdis","أساس التقديس","al-Razi, d. 606 AH","الرازي ت 606هـ","S"],
 "mw":["Sharh al-Mawaqif","شرح المواقف","al-Iji, d. 756 AH, with al-Jurjani's commentary","الإيجي ت 756هـ، بشرح الجرجاني","S"],
 "tw":["Al-Tawhid (al-Maturidi)","التوحيد للماتريدي","al-Maturidi, d. 333 AH","الماتريدي ت 333هـ","M"],
 "tl":["Ta'wilat Ahl al-Sunnah","تأويلات أهل السنة","al-Maturidi, d. 333 AH","الماتريدي ت 333هـ","M"],
 "bk":["Bahr al-Kalam","بحر الكلام","Abu al-Mu'in al-Nasafi, d. 508 AH","أبو المعين النسفي ت 508هـ","M"],
 "tm":["Al-Tamhid","التمهيد في أصول الدين","Abu al-Mu'in al-Nasafi, d. 508 AH","أبو المعين النسفي ت 508هـ","M"],
 "sb":["Al-Bidayah min al-Kifayah","البداية من الكفاية","Nur al-Din al-Sabuni, d. 580 AH","نور الدين الصابوني ت 580هـ","M"]};
const OCR='bk tm sb',NOPR='in';
const BKS=s=>Object.keys(BOOK).filter(k=>BOOK[k][4]===s);
const T={
 en:{search:'Search the issues',langs:['English','العربية','Both'],off:'off',next2:'Next chapter',prev2:'Previous chapter',conts:'Contents',conti:'All the issues',subs:'Sub-issues',branch:'Branch issues in the books',openall:'Open all chapters',closeall:'Close all chapters',fcont:'Find an issue',under:'Part of',subn:'sub-issues',big:'Larger text',small:'Smaller text',menu:'Chapters',nf:'I did not find this issue discussed in this school\'s books here.',ocr:'This text was read from a scan by computer, so some words are wrong.',noprint:'This digital copy has its own page numbers, not those of the printed book.',nosham:'Not on shamela.ws',srch:'Search inside a book',which:'Book',busy2:'Searching this book…',res:'pages found',cmp:'Compared views',all:'All headings in the books',books:'The books',about:'About this compendium',
  show:"Show the books' own words",hide:"Hide the books' own words",nohad:'(as quoted in the book; not found in the seven collections searched)',dl:'Daleel',dshow:'Show the daleel',dhide:'Hide the daleel',nodl:'No daleel was found beside this view in the books searched. Open the page above to read around it.',dcon:'Daleel is on. Open any issue below to read it under each opinion.',dcoff:'Open any issue below, then press Daleel under an opinion.',cited:'As cited in another school\'s book:',filter:'Filter headings',insearch:'Search inside the books for this chapter',go:'Search',jump:'Go',vol:'Volume',page:'Page',prev:'Previous page',next:'Next page',close:'Close book',sham:'Open on Shamela',issues:'issues',none:'No issue matches those words. Try one word, or search inside the books from a chapter page.',pick:'Turn on at least one school at the top to see its view.',found:'pages found',nof:'Nothing found in this book.',busy:'Reading the books…',fail:'That page could not be loaded. Check your internet connection and try again.',cont:'Contents',more:'Showing the first 60 pages.'},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],off:'مخفي',next2:'الكتاب التالي',prev2:'الكتاب السابق',conts:'فهرس المسائل',conti:'فهرس المسائل',subs:'مسائل فرعية',branch:'فروع في الكتب',openall:'فتح جميع الكتب',closeall:'إغلاق الجميع',fcont:'ابحث عن مسألة',under:'من مسألة',subn:'مسألة فرعية',big:'تكبير الخط',small:'تصغير الخط',menu:'الأبواب',nf:'لم يوقف على بحث هذه المسألة في كتب هذه المدرسة هنا.',ocr:'هذا النص مقروء آليا من نسخة مصورة، ففيه كلمات مصحفة.',noprint:'ترقيم الصفحات هنا إلكتروني غير موافق للمطبوع.',nosham:'ليس في موقع الشاملة',srch:'البحث في كتاب',which:'الكتاب',busy2:'جارٍ البحث في الكتاب…',res:'صفحة',cmp:'المسائل المقارنة',all:'جميع عناوين الكتب',books:'الكتب',about:'عن الموسوعة',
  show:'إظهار نصوص الكتب',hide:'إخفاء نصوص الكتب',nohad:'(كما في الكتاب، ولم يوقف عليه في الكتب السبعة المبحوثة)',dl:'الدليل',dshow:'إظهار الأدلة',dhide:'إخفاء الأدلة',nodl:'لم يوقف على دليل بجوار هذا القول في الكتب التي بُحث فيها. افتح الموضع أعلاه لقراءة ما حوله.',dcon:'الأدلة ظاهرة. افتح أي مسألة أدناه لقراءة دليل كل قول تحته.',dcoff:'افتح أي مسألة أدناه ثم اضغط «الدليل» تحت القول.',cited:'كما ورد في كتاب مذهب آخر:',filter:'تصفية العناوين',insearch:'البحث في نصوص الكتب ضمن هذا الكتاب',go:'بحث',jump:'انتقال',vol:'الجزء',page:'الصفحة',prev:'الصفحة السابقة',next:'الصفحة التالية',close:'إغلاق الكتاب',sham:'فتح في المكتبة الشاملة',issues:'مسألة',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة، أو ابحث في نصوص الكتب من صفحة الباب.',pick:'اختر مدرسة واحدة على الأقل من الأعلى.',found:'صفحة',nof:'لا توجد نتائج في هذا الكتاب.',busy:'جارٍ البحث في الكتب…',fail:'تعذر تحميل الصفحة. تحقق من الاتصال ثم حاول مرة أخرى.',cont:'الفهرس',more:'تظهر أول 60 صفحة.'}};
const IC={"ilm":"M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14","tawhid":"M12 3v18M8 7c0-3 4-4 4-4s4 1 4 4-4 5-4 5-4-2-4-5zM6 21h12","sifat":"M12 3l2.6 5.6 6 .8-4.400 4.200 1.100 6L12 16.700 6.700 19.600l1.100-6L3.400 9.400l6-.8z","kalam":"M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5","ruya":"M2 12c4-7 16-7 20 0-4 7-16 7-20 0zM12 9a3 3 0 1 0 .1 0z","qadar":"M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0","iman":"M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z","nubuwwa":"M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7M3 21h18","akhira":"M3 18h18M6 18a6 6 0 0 1 12 0M12 4v4M4.500 9.500l2 2M19.500 9.500l-2 2M2 21h20","sahaba":"M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6"};
const icon=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[i]}"/></svg>`;
const BK='<svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>';
const LIST='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>';
const IMAM={A:['Ahmad, d. 241 AH','أحمد ت 241هـ'],S:["al-Ash'ari, d. 324 AH",'الأشعري ت 324هـ'],M:['al-Maturidi, d. 333 AH','الماتريدي ت 333هـ']};
const PART=[['Foundations','الأصول','ilm tawhid'],['Allah','الإلهيات','sifat kalam ruya qadar'],['Faith and prophethood','الإيمان والنبوات','iman nubuwwa'],['The Hereafter and the ummah','السمعيات والإمامة','akhira sahaba']];
let D, st={lang:'both',on:'ASM',q:false,d:false,fs:0};
try{Object.assign(st,JSON.parse(localStorage.getItem('aqeedah')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('aqeedah',JSON.stringify(st))}catch(e){}};
const t=k=>T[st.lang==='ar'?'ar':'en'][k];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tw=(en,ar)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(ar)}</span>`:'');
const one=(en,ar)=>st.lang==='ar'?`<span lang="ar">${esc(ar)}</span>`:`<span>${esc(en)}</span>`;
const cache={};
const get=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete cache[u];throw e}));
const norm=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const low=s=>norm(s.toLowerCase()).replace(/['’‘`-]/g,'');
const schools=()=>Object.keys(SCH).filter(s=>st.on.includes(s));

function chrome(){
 const ar=st.lang==='ar',h=document.documentElement;h.lang=ar?'ar':'en';h.dir=ar?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand .en').hidden=ar;$('.brand .ar').hidden=!ar;
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(SCH).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const ar=st.lang==='ar',cnt=c=>c.babs.reduce((a,b)=>a+b.m.length,0),C=i=>D.chapters.find(c=>c.id===i);
 document.body.dataset.page=cur||'home';
 nav.innerHTML=`<a class="ct" href="#/contents"${cur==='contents'?' aria-current="page"':''}>${LIST}${one(T.en.conts,T.ar.conts)}</a>`+PART.map(p=>`<h2>${one(p[0],p[1])}</h2>`+p[2].split(' ').map(C).map(c=>`<a href="#/c/${c.id}"${c.id===cur?' aria-current="page"':''}>${icon(c.id)}${one(c.en,c.ar)}<small>${cnt(c)}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#/books"${cur==='books'?' aria-current="page"':''}>${BK}${one(T.en.books,T.ar.books)}</a><a href="#/about"${cur==='about'?' aria-current="page"':''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01"/></svg>${one(T.en.about,T.ar.about)}</a>`;
 const on=$('[aria-current]',nav);if(on&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,on.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,ar,sub)=>`<div class="ban">${i?`<span class="med">${i}</span>`:''}<div><h1>${tw(en,ar)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const rl=r=>`#/b/${r[0]}/${r[1]}/${r[5]}-${r[6]}`;
const ttl=(m,h)=>`${st.lang!=='ar'?`<a href="${h}">${esc(m.en)}</a>`:''}${st.lang!=='en'?`<a lang="ar" href="${h}">${esc(m.ar)}</a>`:''}`;
let DL=null;
const COL={bu:['Bukhari','البخاري',1681],mt:['Muslim','مسلم',1727],ad:['Abu Dawud','أبو داود',1726],ti:['Tirmidhi','الترمذي',1435],na:["Nasa'i",'النسائي',829],im:['Ibn Majah','ابن ماجه',1198],ah:['Ahmad','أحمد',25794]};
const XB={};
const SH='https://shamela.ws/book/',OUT='<svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const KIND={H:['Hadith','حديث'],A:['Early report','أثر'],R:['Reasoning','تعليل'],I:['Consensus','إجماع']};
const refX=r=>{const b=XB[r[0]],ar=st.lang==='ar';return `<a class="ref ${b[3]}"${ar?' lang="ar"':''} target="_blank" rel="noopener" href="${SH+b[2]}${r[1]?'/'+r[1]:''}">${OUT}${b[ar?1:0]} <bdi>${r[2]}/${r[3]}</bdi></a>`};
const vpg=r=>D.books[r[0]].vols.length>1?`${r[2]}/${r[3]}`:(st.lang==='ar'?'ص':'p. ')+r[3];
const refA=r=>XB[r[0]]?refX(r):st.lang==='ar'?`<a class="ref ${BOOK[r[0]][4]}" lang="ar" href="${rl(r)}">${BK}${BOOK[r[0]][1]} <bdi>${vpg(r)}</bdi></a>`:`<a class="ref ${BOOK[r[0]][4]}" href="${rl(r)}">${BK}${BOOK[r[0]][0]}, ${vpg(r)}</a>`;
function kind(s,h){
 if(s[0]==='Q'){const n=s.slice(1),[a,b]=n.split('-')[0].split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${a}/${b}">${one("Qur'an",'القرآن')} <bdi>${n}</bdi></a>`}
 const k=KIND[s[0]],ar=st.lang==='ar';
 return `<span class="kd">${one(k[0],k[1])}${s!=='H'?'':h&&h.length?': '+h.map(x=>`<a${ar?' lang="ar"':''} target="_blank" rel="noopener" href="${SH+COL[x[0]][2]}${x[2]?'/'+x[2]:''}">${COL[x[0]][ar?1:0]}${x[1]?` <bdi>${x[1]}</bdi>`:''}</a>`).join(ar?'، ':', '):`<small> ${t('nohad')}</small>`}</span>`;
}
function daleel(id,s){
 const L=(DL[id]||{})[s];if(!L)return `<p class="note">${t('nodl')}</p>`;
 return L.map(e=>{const r=e.slice(3),sc=(XB[r[0]]||[])[3]||BOOK[r[0]][4];return `<div class="ev">${kind(e[0],e[2])}${st.lang!=='ar'?`<p>${esc(e[1])}</p>`:''}${st.lang!=='en'?`<blockquote lang="ar">${esc(r[4])}</blockquote>`:''}<div class="src">${sc!==s?`<small>${t('cited')}</small>`:''}${refA(r)}</div></div>`}).join('');
}
async function fillDl(d){
 const x=$('div',d),[id,s]=d.dataset.dl.split('|');
 if(!DL)try{DL=await get('daleel.json?v='+VER)}catch(e){x.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 x.innerHTML=daleel(id,s);
}
const dlbox=(id,s)=>{const k=`d-${id}-${s}`,o=st.d||opened.has(k);return `<details class="dl" data-k="${k}" data-dl="${id}|${s}"${o?' open':''}><summary>${one(T.en.dl,T.ar.dl)}</summary><div>${o&&DL?daleel(id,s):''}</div></details>`};
function cells(m){
 const on=schools();if(!on.length)return `<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 return `<div class="cells" style="--n:${on.length};--n2:${Math.min(2,on.length)}">`+on.map(s=>{const o=m.ops[s];if(!o)return `<section class="cell ${s}"><h4>${tw(SCH[s][0],SCH[s][1])}</h4><p class="nf">${one(T.en.nf,T.ar.nf)}</p></section>`;
  return `<section class="cell ${s}"><h4>${tw(SCH[s][0],SCH[s][1])}</h4>`+
  (st.lang==='both'?`<div class="duo"><p>${esc(o.en)}</p><p lang="ar">${esc(o.ar)}</p></div>`:st.lang==='ar'?`<p lang="ar">${esc(o.ar)}</p>`:`<p>${esc(o.en)}</p>`)+
  (st.q?o.refs.map(r=>`<blockquote lang="ar">${esc(r[4])}<cite>${BOOK[r[0]][1]} ${vpg(r)}</cite></blockquote>`).join(''):'')+
  `<div class="refs">`+o.refs.map(r=>st.lang==='ar'?`<a class="ref" lang="ar" href="${rl(r)}">${BK}${BOOK[r[0]][1]} <bdi>${vpg(r)}</bdi></a>`:`<a class="ref" href="${rl(r)}">${BK}${BOOK[r[0]][0]}, ${vpg(r)}</a>`).join('')+`</div>${dlbox(m.id,s)}</section>`}).join('')+`</div>`;
}
const opened=new Set();
function masala(m){
 const P=m.p&&D.masail[m.p];
 return `<article class="mas" id="m-${m.id}">${P?`<p class="und">${t('under')} ${one(P.en,P.ar)}</p>`:''}<h3>${ttl(m,'#/m/'+m.id)}</h3>${cells(m)}`+
 (m.s?`<div class="subs"><h4>${one(T.en.subs,T.ar.subs)}</h4>${m.s.map(i=>D.masail[i]).map(x=>`<details id="m-${x.id}" data-k="${x.id}"${opened.has(x.id)?' open':''}><summary>${tw(x.en,x.ar)}</summary>${cells(x)}</details>`).join('')}</div>`:'')+
 (m.nb?`<details class="br" data-k="b-${m.id}" data-b="${m.id}"${opened.has('b-'+m.id)?' open':''}><summary>${one(T.en.branch,T.ar.branch)}</summary><div></div></details>`:'')+`</article>`;
}
document.addEventListener('toggle',async e=>{const d=e.target;if(!d.dataset||!d.dataset.k)return;if(d.dataset.dl){if(!st.d)d.open?opened.add(d.dataset.k):opened.delete(d.dataset.k);if(d.open&&!$('div',d).innerHTML)fillDl(d);return}d.open?opened.add(d.dataset.k):opened.delete(d.dataset.k);
 if(!d.open||!d.dataset.b)return;const x=$('div',d);
 try{const L=(await get('near.json?v='+VER))[d.dataset.b].filter(r=>st.on.includes(BOOK[r[0]][4]));
  x.innerHTML=[...new Set(L.map(r=>r[0]))].map(k=>`<div class="${BOOK[k][4]}"><h5>${one(BOOK[k][0],BOOK[k][1])}</h5><ul>${L.filter(r=>r[0]===k).map(r=>`<li><a lang="ar" href="#/b/${k}/${r[1]}/${r[2]}-${r[3]}">${esc(r[4])}</a></li>`).join('')}</ul></div>`).join('')||`<p class="note">${t('pick')}</p>`;
 }catch(z){x.innerHTML=`<p class="note">${t('fail')}</p>`}},true);
const qbtn=()=>`<button class="btn" data-a="daleel" aria-pressed="${st.d}">${st.d?t('dhide'):t('dshow')}</button><button class="btn" data-a="quotes" aria-pressed="${st.q}">${st.q?t('hide'):t('show')}</button>`;
function home(){
 drawNav('');
 const n=Object.keys(D.masail).length,ar=st.lang==='ar';
 main.innerHTML=`<div class="hero"><h1><span lang="ar">موسوعة العقيدة المقارنة</span>${ar?'':'<span>Three schools of creed, side by side</span>'}</h1>
 <div class="arches">${Object.entries(SCH).map(([k,v])=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar?'':`<strong>${v[0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${v[1]}</strong>`}<small${ar?' lang="ar"':''}>${IMAM[k][ar?1:0].replace(/, | (?=ت )/,'<br>')}</small></span></button>`).join('')}</div>
 <p>${one(`${n} issues, each view linked to its page in the book. Tap an arch to show or hide that school.`,`${n} مسألة، وكل قول محال إلى صفحته في كتابه. اضغط على المحراب لإظهار المدرسة أو إخفائها.`)}</p><a class="cta" href="#/contents">${LIST}${one('See all the issues','فهرس جميع المسائل')}</a><div id="off"></div></div><button class="tip" data-a="try"><span class="med"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/></svg></span><span>${tw("Press and hold any Arabic word to see its meaning in Lane's Lexicon",'اضغط مطولا على أي كلمة عربية لترى معناها في معجم لين')}</span></button>`+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="home">${p[2].split(' ').map(i=>D.chapters.find(c=>c.id===i)).map(c=>`<a href="#/c/${c.id}"><span class="med">${icon(c.id)}</span><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('');
 window.OFF&&OFF.paint();
}
let cOpen=null;
function contents(){
 drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?D.chapters.map(c=>c.id):['ilm']);
 const n=Object.values(D.masail).filter(m=>!m.p).length,sn=Object.keys(D.masail).length-n;
 main.innerHTML=banner(LIST,T.en.conti,T.ar.conti,`${n} ${t('issues')}, ${sn} ${t('subn')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('fcont')}" aria-label="${t('fcont')}"><button class="btn" data-a="all"></button><button class="btn" data-a="daleel" aria-pressed="${st.d}">${st.d?t('dhide'):t('dshow')}</button></div><p class="note" id="dn">${st.d?t('dcon'):t('dcoff')}</p><div id="cl"></div>`;
 const lab=()=>{$('[data-a=all]').textContent=cOpen.size===D.chapters.length?t('closeall'):t('openall')};
 const draw=f=>{const w=low(f).split(/\s+/).filter(Boolean),hit=(m,c)=>{const s=low([m.en,m.ar,c.en,c.ar].join(' '));return w.every(x=>s.includes(x))};let any=false;
  const li=(m,no)=>`<li><a href="#/m/${m.id}"><b>${no}</b>${tw(m.en,m.ar)}</a></li>`;
  $('#cl').innerHTML=PART.map(p=>{const h=p[2].split(' ').map(i=>D.chapters.find(c=>c.id===i)).map(c=>{let k=0;
   const body=c.babs.map(b=>{const L=b.m.map(i=>D.masail[i]).map(m=>{const no=++k,S=(m.s||[]).map((i,j)=>[D.masail[i],no+'.'+(j+1)]),me=hit(m,c),ss=S.filter(x=>me||hit(x[0],c));return me||ss.length?li(m,no)+(ss.length?`<li class="sb"><ul>${ss.map(x=>li(...x)).join('')}</ul></li>`:''):''}).join('');return L?`<h4>${tw(b.en,b.ar)}</h4><ul>${L}</ul>`:''}).join('');
   if(!body)return '';any=true;return `<details class="ch" data-c="${c.id}"${w.length||cOpen.has(c.id)?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}</summary>${body}<a class="go" href="#/c/${c.id}">${one('Open this chapter','فتح هذا الكتاب')}</a></details>`}).join('');return h?`<h2>${tw(p[0],p[1])}</h2><div class="chs">${h}</div>`:''}).join('')||`<p class="note">${t('none')}</p>`};
 draw('');lab();$('#cf').oninput=e=>draw(e.target.value);
 $('[data-a=all]').onclick=()=>{cOpen=new Set(cOpen.size===D.chapters.length?[]:D.chapters.map(c=>c.id));draw($('#cf').value);lab()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value)return;e.target.open?cOpen.add(c):cOpen.delete(c);lab()},true);
}
let tab='cmp';
function chapter(id){
 const c=D.chapters.find(x=>x.id===id);if(!c)return home();drawNav(id);
 const cnt=c.babs.reduce((a,b)=>a+b.m.length,0),ix=D.chapters.indexOf(c),pv=D.chapters[ix-1],nx=D.chapters[ix+1],go=(x,l,k)=>x?`<a class="${k}" href="#/c/${x.id}"><small>${t(l)}</small>${one(x.en,x.ar)}</a>`:'<span></span>';
 main.innerHTML=banner(icon(id),c.en,c.ar,`${cnt} ${t('issues')}`)+`<div class="bar"><div class="seg tabs"><button data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button></div>${tab==='cmp'?qbtn():''}</div>${tab==='cmp'&&c.babs.length>1?`<div class="chips">${c.babs.map((x,i)=>`<button data-bab="${i}">${one(x.en,x.ar)}</button>`).join('')}</div>`:''}<div id="body"></div><div class="pn">${go(pv,'prev2','pv')}${go(nx,'next2','nx')}</div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map((x,i)=>`<h2 id="bab${i}">${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(D.masail[i])).join('')).join('');
 else headings(c,b);
}
const inR=(rg,i)=>rg.some(([a,z])=>i>=a&&i<z);
function vp(k,i){const v=D.books[k].vols;let x=v[0];for(const y of v)if(y[1]<=i)x=y;return x}
const books=()=>schools().flatMap(BKS);
async function headings(c,b){
 b.innerHTML=`<p class="note">${one('Headings in the books that mention this subject, picked out by their wording. To search a full text, open Books.','عناوين الكتب المتعلقة بهذا الباب، جُمعت بحسب ألفاظها. وللبحث في النص الكامل افتح صفحة الكتب.')}</p><input class="fld" id="hf" lang="ar" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc"></div>`;
 const bx=$('.toc',b);if(!books().length){bx.innerHTML=`<p class="note">${t('pick')}</p>`;return}
 try{
  const J=await get(`heads/${c.id}.json?v=${VER}`),L=books().filter(k=>J[k]).map(k=>[k,J[k]]);
  const draw=f=>{f=norm(f.trim());bx.innerHTML=L.map(([k,h])=>{const g=f?h.filter(x=>norm(x[1]).includes(f)):h;
   return g.length?`<section class="${BOOK[k][4]}"><h3>${one(BOOK[k][0],BOOK[k][1])} (${g.length})</h3><ol>${g.map(x=>`<li><a lang="ar" class="${/^(كتاب|باب)/.test(x[1])?'l1':''}" href="#/b/${k}/${x[0]}/${x[2]}-${x[3]}"><span>${esc(x[1])}</span><small>${vp(k,x[0])[0]}</small></a></li>`).join('')}</ol></section>`:''}).join('')||`<p class="note">${t('none')}</p>`};
  draw('');$('#hf').oninput=e=>draw(e.target.value);
 }catch(e){bx.innerHTML=`<p class="note">${t('fail')}</p>`}
}
let run=0;
async function inside(k,w,box){
 w=norm(w.trim()).replace(/\s+/g,' ');if(w.length<2)return;const me=++run,B=D.books[k],N=Math.ceil(B.n/D.chunk),h=[];let cnt=0;
 box.innerHTML=`<p class="note" role="status">${t('busy2')}</p>`;
 try{
  for(let i=0;i<N;i+=8){const pk=await Promise.all([...Array(Math.min(8,N-i))].map((_,j)=>fetch(`lib/${k}/${i+j}.json`).then(r=>{if(!r.ok)throw 1;return r.json()})));
   if(me!==run||!box.isConnected)return;
   pk.forEach((ps,j)=>ps.forEach((p,y)=>{const f=flat(p),at=find(f,w);if(at){cnt++;if(h.length<60)h.push([(i+j)*D.chunk+y,p[0],p[1],f,...at])}}));
   if(N>8)$('p',box).textContent=t('busy2')+' '+Math.round(Math.min(1,(i+8)/N)*100)+'%'}
  box.innerHTML=cnt?`<section class="${BOOK[k][4]}"><h3>${one(BOOK[k][0],BOOK[k][1])}<span>${cnt} ${t("res")}</span></h3>${cnt>60?`<p class="note" style="padding:0 14px;margin:0">${t('more')}</p>`:''}<ol>${h.map(([ix,v,p,f,a,z])=>{const s=Math.max(0,f.lastIndexOf(' ',Math.max(0,a-45)));return `<li><a lang="ar" href="#/b/${k}/${ix}/${a}-${z}"><span>${esc(f.slice(s,a))}<mark>${esc(f.slice(a,z))}</mark>${esc(f.slice(z,z+70))}</span><small>${v}/${p}</small></a></li>`}).join('')}</ol></section>`:`<p class="note" role="status">${t('nof')}</p>`;
 }catch(e){if(me===run)box.innerHTML=`<p class="note" role="status">${t('fail')}</p>`}
}
// position of w in f, ignoring vowel marks
function find(f,w){const g=norm(f),a=g.indexOf(w);if(a<0)return null;if(g.length===f.length)return [a,a+w.length];
 let j=0,s=-1;for(let i=0;i<f.length;i++){if(j===a&&s<0&&norm(f[i]))s=i;if(norm(f[i]))j++;if(j===a+w.length)return [s,i+1]}return [0,0]}
function results(q){
 const w=low(q).split(/\s+/).filter(Boolean);drawNav('');
 const h=Object.values(D.masail).filter(m=>{const c=D.chapters.find(x=>x.id===m.ch);const s=low([m.en,m.ar,c.en,c.ar,...Object.values(m.ops).filter(Boolean).flatMap(o=>[o.en,o.ar])].join(' '));return w.every(x=>s.includes(x))});
 h.sort((a,b)=>w.filter(x=>low(b.en+b.ar).includes(x)).length-w.filter(x=>low(a.en+a.ar).includes(x)).length);
 document.body.dataset.page='search';main.innerHTML=`<h1 class="plain">${h.length} ${t('issues')}</h1><div class="bar">${qbtn()}</div>`+(h.length?h.map(masala).join(''):`<p class="note">${t('none')}</p>`);
}
const MISS=[['Al-Irshad',"al-Juwayni. Its commentary by his student al-Ansari is used instead",'الإرشاد للجويني، واستعين بشرحه لتلميذه أبي القاسم الأنصاري','S'],['Al-Shamil','al-Juwayni','الشامل للجويني','S'],["Tawali' al-Anwar",'al-Baydawi','طوالع الأنوار للبيضاوي','S'],['Sharh al-Jawharah','al-Bajuri','شرح جوهرة التوحيد للباجوري','S'],['Tabsirat al-Adillah',"Abu al-Mu'in al-Nasafi",'تبصرة الأدلة لأبي المعين النسفي','M'],["Al-'Aqa'id al-Nasafiyyah and its commentary",'Najm al-Din al-Nasafi and al-Taftazani','العقائد النسفية وشرحها للتفتازاني','M'],['Al-Musayarah and al-Musamarah','Ibn al-Humam and Ibn Abi Sharif','المسايرة والمسامرة','M'],["Bayan Wahm al-Mu'tazilah and al-Maqalat",'al-Maturidi. No text was found; both are generally counted as lost','بيان وهم المعتزلة والمقالات للماتريدي، ولم يوقف لهما على نص، والمشهور أنهما مفقودان','M']];
function lib(){
 drawNav('books');
 const note=k=>[D.books[k].s?'':one(T.en.nosham,T.ar.nosham),OCR.includes(k)?one(T.en.ocr,T.ar.ocr):'',NOPR===k?one(T.en.noprint,T.ar.noprint):''].filter(Boolean).map(x=>`<small class="tag">${x}</small>`).join('');
 main.innerHTML=banner(BK,T.en.books,T.ar.books)+`<form class="bar" id="bs"><label class="bksel">${t('which')} <select class="fld" name="k">${Object.keys(SCH).map(s=>`<optgroup label="${SCH[s][st.lang==='ar'?1:0]}">${BKS(s).map(k=>`<option value="${k}"${k==='ws'?' selected':''}>${esc(BOOK[k][st.lang==='ar'?1:0])}</option>`).join('')}</optgroup>`).join('')}</select></label><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" aria-label="${t('srch')}" placeholder="${t('srch')}"><button class="btn">${t('go')}</button></form><div id="res" class="toc"></div>`+
 Object.keys(SCH).map(s=>`<h2>${tw(SCH[s][0],SCH[s][1])}</h2><div class="toc">`+BKS(s).map(k=>{const b=BOOK[k],d=D.books[k];return `<section class="${s} bkc"><h3>${tw(b[0],b[1])}</h3><p>${one(b[2],b[3])}</p>${note(k)}<div class="refs">${d.vols.map(v=>`<a class="ref" aria-label="${b[0]}, ${t('vol')} ${v[0]}" href="#/b/${k}/${v[1]}">${d.vols.length>1?v[0]:one('Open','فتح')}</a>`).join('')}</div></section>`}).join('')+`</div>`).join('')+
 `<h2>${tw('Listed but not available','كتب مطلوبة لم تتوفر')}</h2><div class="note"><p>${one('Neither shamela.ws nor the OpenITI corpus had a text of these, so nothing here is quoted from them.','لم يوجد لهذه الكتب نص في موقع الشاملة ولا في مجموعة OpenITI، فلم ينقل عنها شيء.')}</p><ul>${MISS.map(m=>`<li>${one(m[0]+': '+m[1],m[2])}</li>`).join('')}</ul></div>`;
 $('#bs').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);inside(f.get('k'),f.get('w'),$('#res'))};
}
function about(){
 drawNav('about');const n=Object.keys(D.masail).length,r=Object.values(D.masail).flatMap(m=>Object.values(m.ops).filter(Boolean)).reduce((a,o)=>a+o.refs.length,0);
 main.innerHTML=banner('','About this compendium','عن هذه الموسوعة')+(st.lang!=='ar'?`<div class="note"><p>It compares ${n} issues and sub-issues of creed across three schools, with ${r} references to 35 books. All the books are included page by page, except al-Durar al-Saniyyah, of which only the three volumes on creed are here.</p><p><b>Who wrote what.</b> The questions, the short Arabic and English summaries, and the choice of passage and daleel are the work of an AI, Claude. They have not been reviewed by a scholar. They are study notes: read the cited page, and ask a qualified teacher before teaching from them. Passages were found by searching the texts, so a reference may point to a nearby discussion instead of the clearest statement.</p><p><b>The schools are not uniform.</b> Each summary gives a school's best-known view in these books. Al-Ash'ari's al-Ibanah, Maqalat and Risalah are closer to the hadith scholars than later Ash'ari works, so where they differ both are given. The Athari column joins the early collections, Ibn Taymiyyah and Ibn al-Qayyim, and the Najdi scholars, who do not agree on everything. Al-Bayhaqi was an Ash'ari, though his al-Asma' wa al-Sifat is shelved with the early collections. Where a school's books here do not discuss an issue, the page says so.</p><p><b>Hadith.</b> Each hadith was looked up by its wording in the six books and Ahmad's Musnad. A number says where a hadith is, not how strong it is. The English is a short gist, not a translation.</p><p><b>The texts.</b> 28 books come from al-Maktabah al-Shamilah, and each page has a link to the same page on <a href="https://shamela.ws">shamela.ws</a>. Seven are not on that site and come from other digital copies in the <a href="https://github.com/OpenITI">OpenITI corpus</a>: al-Insaf, Sharh al-Irshad, Asas al-Taqdis, Sharh al-Mawaqif, Bahr al-Kalam, al-Tamhid and al-Bidayah. The last three were read from scans by computer and contain wrong words, so check them against a printed copy. The Books page lists the works that could not be found. OpenITI texts are licensed CC BY-NC-SA 4.0 for non-commercial use.</p><p><b>Visitor count.</b> The number at the foot of the page counts each browser once, using GoatCounter and no cookies. What you read or look up is not sent.</p><p><b>Word meanings.</b> Press and hold any Arabic word to open Edward William Lane's Arabic-English Lexicon (1863 to 1893) at its root. The root is worked out by computer. Where a word could come from several roots, they are all offered, and some guesses will be wrong. Lane did not finish the letters after qaf, so entries there are shorter or missing.</p></div>`:'')+(st.lang!=='en'?`<div class="note" lang="ar"><p>تقارن الموسوعة ${n} مسألة أصلية وفرعية في العقيدة بين ثلاث مدارس، وفيها ${r} إحالة إلى 35 كتابًا. والكتب مضمّنة صفحة صفحة، إلا الدرر السنية ففيها الأجزاء الثلاثة الأولى في العقائد فقط.</p><p>المسائل والخلاصات العربية والإنجليزية واختيار النصوص والأدلة من عمل الذكاء الاصطناعي (Claude)، ولم يراجعها أحد من أهل العلم. فهي للدراسة، فارجع إلى الصفحة المحال إليها واسأل أهل العلم قبل تدريسها. وقد عُثر على النصوص بالبحث، فربما أحالت بعض الإحالات إلى موضع قريب لا إلى أصرح موضع.</p><p>وليست كل مدرسة على قول واحد، فالمذكور هو المشهور في هذه الكتب. وكتب الأشعري: الإبانة والمقالات ورسالة أهل الثغر أقرب إلى أهل الحديث من كتب المتأخرين، فذُكر القولان حيث اختلفا. والبيهقي أشعري وإن ذُكر كتابه مع كتب الأثر.</p><p>وبُحث عن كل حديث بلفظه في الكتب الستة ومسند أحمد، والرقم للدلالة على الموضع لا للحكم على الحديث.</p><p>ومن الكتب 28 كتابًا من المكتبة الشاملة، ولكل صفحة منها رابط إلى موقعها. وسبعة ليست في الموقع أُخذت من نسخ رقمية أخرى في مجموعة OpenITI، وهي: الإنصاف وشرح الإرشاد وأساس التقديس وشرح المواقف وبحر الكلام والتمهيد والبداية. والثلاثة الأخيرة مقروءة آليًّا من نسخ مصورة ففيها تصحيف، فلتراجع على المطبوع. ورخصة نصوص OpenITI هي CC BY-NC-SA 4.0 للاستعمال غير التجاري.</p><p>وعدد الزوار أسفل الصفحة يحسب كل متصفح مرة واحدة بخدمة GoatCounter دون ملفات تعريف الارتباط، ولا يُرسل ما تقرؤه أو تبحث عنه.</p><p>واضغط مطولا على أي كلمة عربية لفتح معجم إدوارد لين العربي الإنجليزي عند جذرها. ويُستخرج الجذر آليا فقد يخطئ، وتُعرض الجذور المحتملة كلها. ولم يتم لين ما بعد حرف القاف، فمداخله أقصر أو ناقصة.</p></div>`:'');
}
/* ---- book reader ---- */
const flat=p=>p.slice(2).map(x=>x.slice(1)).join('\n');
function shamela(k,i){const B=D.books[k];if(!B.s)return '';let o=0;for(const x of B.m){if(x[0]>i)break;o=x[1]}return `https://shamela.ws/book/${B.s}/${i+o}`}
let back='#/',lastFocus=null;
async function openBook(k,i,hl){
 const B=D.books[k];if(!BOOK[k]||!(i>=0&&i<B.n))return location.replace('#/books');
 if(reader.hidden)lastFocus=document.activeElement;
 const c=Math.floor(i/D.chunk);let pg;
 try{pg=(await get(`lib/${k}/${c}.json`))[i%D.chunk]}catch(e){pg=null}
 if(!location.hash.startsWith(`#/b/${k}/${i}`))return;
 reader.hidden=false;reader.style.setProperty('--fs',st.fs||0);document.body.style.overflow='hidden';reader.className=BOOK[k][4];
 const vol=vp(k,i),v=pg?pg[0]:vol[0],p=pg?pg[1]:'';
 let body='';
 if(pg){let o=0;const [s,e]=hl||[-1,-1];
  body=pg.slice(2).map(x=>{const y=x[0],s0=x.slice(1),a=o;o+=s0.length+1;if(y==='r')return '<hr>';
   let h;const f=Math.max(0,s-a),g=Math.min(s0.length,e-a);
   h=hl&&g>f&&s<a+s0.length&&e>a?esc(s0.slice(0,f))+'<mark>'+esc(s0.slice(f,g))+'</mark>'+esc(s0.slice(g)):esc(s0);
   return y==='h'?`<h3>${h}</h3>`:`<p class="${y}">${h}</p>`}).join('')
 }else body=`<p>${t('fail')}</p>`;
 reader.setAttribute('aria-label',BOOK[k][0]);
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one(BOOK[k][0],BOOK[k][1])}<small>${B.vols.length>1?`${t('vol')} ${v}, `:''}${t('page')} ${p}</small></div><div class="seg"><button data-fs="-1" aria-label="${t('small')}">A−</button><button data-fs="1" aria-label="${t('big')}">A+</button></div>${pg&&shamela(k,i)?`<a class="btn" target="_blank" rel="noopener" href="${shamela(k,i)}">${t('sham')}</a>`:''}</header>
 <div class="leaf" tabindex="0">${OCR.includes(k)||NOPR===k?`<p class="warn">${t(NOPR===k?'noprint':'ocr')}</p>`:''}<article lang="ar">${body}<div class="fol">${v}/${p}</div></article></div>
 <footer><button class="btn" data-go="${i-1}" ${i?'':'disabled'}>${t('prev')}</button><form class="bar" style="margin:0"><label>${t('vol')} <select name="v">${B.vols.map(x=>`<option${x[0]===v?' selected':''}>${x[0]}</option>`).join('')}</select></label><label>${t('page')} <input name="p" inputmode="numeric" value="${p}"></label><button class="btn">${t('jump')}</button></form><button class="btn" data-go="${i+1}" ${i<B.n-1?'':'disabled'}>${t('next')}</button></footer>`;
 const leaf=$('.leaf',reader),mk=$('mark',reader);leaf.focus({preventScroll:true});if(mk)leaf.scrollTop=mk.getBoundingClientRect().top-leaf.getBoundingClientRect().top-90;
 reader.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.replace(`#/b/${k}/${b.dataset.go}`));
 $('form',reader).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),V=B.vols.find(x=>x[0]==f.get('v'));let P=parseInt(f.get('p').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||V[2];
  jump(k,V,P)};
 $('select',reader).onchange=e=>location.replace(`#/b/${k}/${B.vols.find(x=>x[0]==e.target.value)[1]}`);
}
// page numbers can repeat or skip, so look the number up in the text itself
async function jump(k,V,P){const B=D.books[k],end=(B.vols.find(x=>x[1]>V[1])||[0,B.n])[1];let a=V[1],z=end-1;
 try{while(a<z){const m=(a+z)>>1,p=(await get(`lib/${k}/${Math.floor(m/D.chunk)}.json`))[m%D.chunk];p[1]<P?a=m+1:z=m}}catch(e){}
 location.replace(`#/b/${k}/${a}`)}
function closeBook(){location.hash=back}
let shown=null;
function route(){
 const h=location.hash||'#/',a=h.slice(2).split('/');
 if(a[0]==='b'){if(shown===null){shown='#/books';back='#/books';lib()}
  return openBook(a[1],+a[2],a[3]?a[3].split('-').map(Number):null)}
 const was=!reader.hidden;reader.hidden=true;reader.innerHTML='';document.body.style.overflow='';
 if(was&&shown===h){lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});return}
 if(shown!==h&&a[0]!=='s')tab='cmp';
 shown=back=h;drawer(false);
 if(a[0]!=='s')$('#q').value='';
 if(a[0]==='c')chapter(a[1]);
 else if(a[0]==='m'&&D.masail[a[1]]){const m=D.masail[a[1]];if(m.p)opened.add(m.id);chapter(m.ch);const e=$('#m-'+m.id);if(e){e.scrollIntoView();e.classList.add('hit')}return}
 else if(a[0]==='s'){$('#q').value=decodeURIComponent(a[1]||'');results($('#q').value)}
 else if(a[0]==='contents')contents();else if(a[0]==='books')lib();else if(a[0]==='about')about();else home();
 scrollTo(0,0);
}
function drawer(o){nav.classList.toggle('open',o);$('#shade').hidden=!o;$('#menu').setAttribute('aria-expanded',o);if(o)$('a',nav).focus({preventScroll:true})}
$('#shade').onclick=()=>drawer(false);
function redraw(){
 // keep the issue being read in place when a switch changes the layout
 const m=[...document.querySelectorAll('.mas')].find(e=>e.getBoundingClientRect().bottom>90),y=m&&m.getBoundingClientRect().top;
 save();chrome();const a=(shown||'#/').slice(2).split('/');
 a[0]==='c'?chapter(a[1]):a[0]==='m'?chapter(D.masail[a[1]].ch):a[0]==='s'?results($('#q').value):a[0]==='contents'?contents():a[0]==='books'?lib():a[0]==='about'?about():home();
 if(m){const e=document.getElementById(m.id);if(e&&scrollY>0)scrollBy(0,e.getBoundingClientRect().top-y)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 const refocus=s=>{const x=$(s);x&&x.focus({preventScroll:true})};
 if(d.l){st.lang=d.l;redraw();refocus(`[data-l=${d.l}]`)}
 else if(d.s){st.on=Object.keys(SCH).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');redraw();refocus(b.classList.contains('arch')?`.arch[data-s=${d.s}]`:`.sw[data-s=${d.s}]`)}
 else if(d.bab){$('#bab'+d.bab).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.fs){st.fs=Math.max(-2,Math.min(5,(st.fs||0)+ +d.fs));save();reader.style.setProperty('--fs',st.fs)}
 else if(d.tab){tab=d.tab;redraw();refocus(`[data-tab=${d.tab}]`)}
 else if(d.a==='quotes'){st.q=!st.q;redraw();refocus('[data-a=quotes]')}
 else if(d.a==='daleel'){st.d=!st.d;if(!st.d)for(const k of [...opened])if(k.startsWith('d-'))opened.delete(k);const go=()=>{redraw();refocus('[data-a=daleel]')};DL||!st.d?go():get('daleel.json?v='+VER).then(x=>{DL=x;go()}).catch(go)}
 else if(d.a==='close')closeBook();
 else if(d.a==='try')LANE.open('التوحيد');
 else if(b.id==='menu'){drawer(!nav.classList.contains('open'))}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){drawer(false);$('#menu').focus()}if(reader.hidden)return;if(e.key==='Escape')closeBook();
 if(!/INPUT|SELECT/.test(e.target.tagName)){if(e.key==='ArrowLeft')$('[data-go]:last-of-type',reader)?.click();if(e.key==='ArrowRight')$('[data-go]',reader)?.click()}
 if(e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,select,[tabindex]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let deb;$('#q').addEventListener('input',e=>{clearTimeout(deb);const v=e.target.value;deb=setTimeout(()=>{const was=(location.hash||'').startsWith('#/s/');const h=v.trim()?'#/s/'+encodeURIComponent(v):'#/';was?location.replace(h):location.hash=h},220)});
chrome();
fetch('data.json?v='+VER).then(r=>r.json()).then(async d=>{D=d;if(st.d)try{DL=await get('daleel.json?v='+VER)}catch(e){}addEventListener('hashchange',route);route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
