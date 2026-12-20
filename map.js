(function(){
'use strict';
const $=s=>document.querySelector(s),topbar=$('#top'),dialog=$('#find');
let root=$('#main');
const {chapters:C,sections:S,experiments:E}=COURSE;
const icon=(name,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${({
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
 dict:'M20 20H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14v14H6a2 2 0 0 0-2 2M8 13l3-7h1l3 7m-6-2h5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',out:'M6 18 18 6M6 6h12v12',
 check:'m4 12 5 5L20 6',down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',close:'M5 5l14 14m0-14L5 19',
 light:'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8H9zm1 4h4',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 link:'M9 15l6-6m-2-4 1-1a4.25 4.25 0 1 1 6 6l-4 4a4 4 0 0 1-5.8 0m.8 5-1 1a4.25 4.25 0 1 1-6-6l4-4a4 4 0 0 1 5.8 0',reset:'M3 11a9 9 0 1 1 2.5 7M3 4v7h7', expand:'M3 10V3h7m4 0h7v7m0 4v7h-7M3 14v7h7',
 list:'M4 5h.2M9 5h11M4 12h.2M9 12h11M4 19h.2M9 19h11'
})[name]}"/></svg>`;
const read=(k,f)=>{try{return localStorage.getItem('topology-'+k)||f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem('topology-'+k,v)}catch{}};
const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=n=>String(n).padStart(2,'0'),cap=(n,max)=>n>0&&n<=max&&Number.isInteger(+n)?+n:1;
let lang='bg',bg=true,view='path',a=1,b=1,detach,plates;
const t=(b,e)=>bg?b:e,loc=item=>safe(item[lang]),page=n=>t('с. ','p. ')+n;
const hash=(v=view,n=a,j=b,l=lang)=>`#${l}/${v}/${n}${v==='path'?'/'+j:''}`;
const pdf=(n=1,l=lang)=>`Topology_in_Action_Expanded_${l.toUpperCase()}.pdf#page=${n}`;
const open=(url,body,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener">${body}</a>`;
const sec=n=>S[n-1],exp=n=>E[n-1],gloss=id=>`dictionary.html#term-${id}-${lang}`;
const pgSpan=o=>page(o.start)+(o.end!==o.start?'–'+o.end:'');
let done=new Set(read('steps','').split(',').filter(k=>/^\d+-\d+$/.test(k)));
const tally=i=>PATHS[i-1].steps.filter((_,k)=>done.has(i+'-'+(k+1))).length;
function parse(){
 const [l,v,n,j]=location.hash.slice(1).split('/');
 lang=(l==='en'||l==='bg'?l:read('lang','bg'))==='en'?'en':'bg';bg=lang==='bg';write('lang',lang);
 view=['path','experiment','section'].includes(v)?v:'path';
 a=cap(n,view==='path'?PATHS.length:view==='experiment'?E.length:S.length);b=view==='path'?cap(j,PATHS[a-1].steps.length):1;
 if(!l&&read('last','')){const [m,k]=read('last','1-1').split('-');a=cap(m,PATHS.length);b=cap(k,PATHS[a-1].steps.length)}
 if(view==='path')write('last',a+'-'+b);
 if(!l)try{history.replaceState(null,'',hash())}catch{}
}
function top(){
 const title=t('Топологията в действие','Topology in Action');
 document.documentElement.lang=lang;
 document.title=title+' · '+loc(view==='path'?PATHS[a-1]:view==='section'?sec(a):exp(a));
 const [m,k]=read('last','1-1').split('-'),i=cap(m,PATHS.length),j=cap(k,PATHS[i-1].steps.length);
 const tab=(v,link,img,bg,en)=>`<a href="${link}" ${view===v?'aria-current="page"':''}>${icon(img,18)}${t(bg,en)}</a>`;
 topbar.innerHTML=`<a class="brand" href="${hash('path',1,1)}"><img width="45" height="43" src="knot.svg" alt=""><div><strong>${title}</strong><small>${t('Лъчезар Томов','Latchezar Tomov')}</small></div></a>
 <nav>${tab('path',hash('path',i,j),'map','Карта','Study map')}${tab('experiment',hash('experiment',view==='experiment'?a:1),'lab','Опити','Lab')}${tab('section',hash('section',view==='section'?a:1),'book','Учебник','Textbook')}${tab('dict','dictionary.html#'+lang,'dict','Речник','Dictionary')}</nav>
 <div class="tools"><button id="share" aria-label="${t('Копирай връзка','Copy link')}" title="${t('Копирай връзка','Copy link')}">${icon('link',20)}</button><button id="search" aria-label="${t('Търсене','Search')}" title="${t('Търсене','Search')} (/)">${icon('search',21)}</button>
 <div class="switch">${['bg','en'].map(l=>`<a aria-pressed="${l===lang}" href="${hash(view,a,b,l)}" lang="${l}">${l==='bg'?'БГ':'EN'}</a>`).join('')}</div></div>`;
 $('#search').onclick=search;
 $('#share').onclick=async e=>{
  const link=location.protocol==='file:'?hash():location.href.split('#')[0]+hash();
  const el=e.currentTarget,previous=el.innerHTML;
  try{await navigator.clipboard.writeText(link);el.innerHTML=icon('check');setTimeout(()=>{el.innerHTML=previous},1800)}
  catch{prompt(t('Копирайте адреса','Copy this address'),link)}
 };
 $('#skip').textContent=t('Към задачата','Skip to lesson');$('#skip').onclick=e=>{e.preventDefault();$('#content')?.focus()};
 $('#footer').innerHTML=`<span>${t('Лъчезар Томов · Десета редакция','Latchezar Tomov · Tenth revision')} · 2026</span><span>${t('Учебници','Textbooks')} · ${open(pdf(1,'bg'),'Български')} / ${open(pdf(1,'en'),'English')}</span>`;
}

function side(){
 const active=view==='path'?a:PATHS.findIndex(p=>p.steps.some(s=>view==='section'?s.sec===a:s.exp===a))+1;
 const all=PATHS.reduce((n,p)=>p.steps.length+n,0);
 return `<aside class="paths"><div class="asidetitle">${t('Учебни маршрути','Learning paths')}<span>08</span></div>
 <div class="lines">${PATHS.map((p,i)=>{
 let count=tally(i+1),full=count===p.steps.length,select=p.steps.findIndex((s,k)=>!done.has((i+1)+'-'+(k+1)))+1||1;
 return `<a class="node ${full?'full':''}" ${active===i+1?'aria-current="true"':''} href="${hash('path',i+1,select)}">
 <span class="index">${full?icon('check',16):num(i+1)}</span><div><b>${loc(p)}</b><small>${count?count+' / ':''}${p.steps.length} ${t('стъпки','steps')}</small></div>${icon('right',16)}</a>`
 }).join('')}</div>
 <div class="overall"><span>${t('Завършени стъпки','Steps complete')}</span><b>${done.size} / ${all}</b><progress value="${done.size}" max="${all}"></progress></div></aside>`
}
function player(n){
 return `<div class="labtop"><span>${icon('lab')}${t('Опит','Experiment')} ${num(n)} · ${loc(exp(n))}</span>${open('lab.html#'+n+'-'+lang,t('Отделен прозорец','Open lab')+icon('out',16))}</div><iframe title="${loc(exp(n))}" id="lab" src="lab.html?embed=1#${n}-${lang}"></iframe>`
}
function connect(){
 if(!root.isConnected)return;const f=$('#lab');if(!f)return;
 f.onload=()=>{try{let d=f.contentDocument;if(!d?.body)return;
 let sizing=()=>{if(f.isConnected){let s=d.querySelector('main')||d.body;f.style.height=Math.ceil(s.getBoundingClientRect().height+Math.max(0,s.getBoundingClientRect().top)+30)+'px'}};
 const ro=new ResizeObserver(sizing);ro.observe(d.querySelector('main')||d.body);sizing();detach=()=>ro.disconnect()
 }catch{}};
}
function loadPlate(){
 function show(){let img=$('#plate');if(img&&window.PLATES){img.src=PLATES[img.dataset.key];img.onload=()=>img.classList.add('visible')}}
 if(!plates)plates=new Promise((ok,no)=>{const s=document.createElement('script');s.src='plates.js';s.onload=ok;s.onerror=no;document.head.append(s)});
 plates.then(show).catch(()=>{if($('#plate'))$('#plate').alt=t('Отворете страницата в PDF','Open the PDF page')})
}
function route(){
 const p=PATHS[a-1],s=p.steps[b-1],lesson=sec(s.sec),n=s.exp,activity=n?exp(n):lesson,pp=activity.start,
 key=a+'-'+b,marked=done.has(key),last=b===p.steps.length,next=last?hash('path',a%8+1,1):hash('path',a,b+1),
 prev=b>1?hash('path',a,b-1):a>1?hash('path',a-1,PATHS[a-2].steps.length):null;
 const strip=s.sec===3;
 const prompt=`<div class="prompt"><div class="kicker">${t('Въпрос','Question')} ${num(b)}</div><h2>${loc(s)}</h2>
 <details id="answer"><summary>${icon('light',20)}<span>${t('Провери отговора','Check the answer')}</span>${icon('down',17)}</summary><p>${safe(s['ans'+lang.toUpperCase()])}</p></details>
 <div class="ref">${open(pdf(pp),icon('book')+`<span>${t('Учебник','Textbook')} · ${page(pp)}</span>`+icon('out',17),'booklink')}
 <a class="xref" href="${hash('section',s.sec)}">§${num(s.sec)} · ${loc(lesson)}</a></div></div>`;
 const widget=n?`<div class="inlab">${player(n)}</div>`:strip?`<div class="strip"></div>`:
 `<a class="plate" target="_blank" rel="noopener" href="${pdf(pp)}"><img id="plate" data-key="${lang+s.sec}" alt="${loc(lesson)}"><span>${page(pp)} ${icon('expand',16)}</span></a>`;
 root.innerHTML=side()+`<section class="lesson" tabindex="-1" id="content">
 <div class="pathhead"><div class="kicker">${t('Маршрут','Path')} ${num(a)}<i></i>${t('Стъпка','Step')} ${b} ${t('от','of')} ${p.steps.length}</div>
 <div class="steps">${p.steps.map((v,k)=>`<a href="${hash('path',a,k+1)}" title="${loc(v)}" aria-label="${t('Стъпка','Step')} ${k+1}" class="${done.has(a+'-'+(k+1))?'checked':''}" ${k+1===b?'aria-current="step"':''}>${done.has(a+'-'+(k+1))?icon('check',15):k+1}</a>`).join('')}</div></div>
 <h1>${loc(p)}</h1><p class="intro">${safe(p['info'+lang.toUpperCase()])}</p>
 <div class="workspace ${n?'expanded':''}">${widget}${prompt}</div>
 <div class="pager">${prev?`<a class="prev" href="${prev}" aria-label="${t('Назад','Previous')}">${icon('back')}</a>`:''}
 <label class="mark"><input type="checkbox" ${marked?'checked':''} id="finished"><span>${t('Завърших стъпката','Step complete')}</span></label>
 <a class="next" href="${next}">${last?t(a===8?'Към началото':'Следващ маршрут',a===8?'Start again':'Next path'):t('Следваща стъпка','Next step')}${icon('arrow')}</a></div>
 <details class="contents"><summary>${icon('list')}${t('Всички стъпки в маршрута','All steps in this path')}${icon('down')}</summary>
 ${p.steps.map((v,k)=>`<a href="${hash('path',a,k+1)}"><b>${num(k+1)}</b><span>${loc(v)}</span>${icon('right')}</a>`).join('')}</details>
 </section>`;
 root.querySelector('#finished').onchange=e=>{
  if(e.target.checked)done.add(key);else done.delete(key);write('steps',[...done].join(','));
  $('.paths').outerHTML=side();const current=$('.steps [aria-current]');current.innerHTML=e.target.checked?icon('check',15):b;
 };
 if(strip)detach=initStrip($('.strip'),bg);else if(!n)loadPlate();else connect()
}

function pathFor(predicate){
 const i=PATHS.findIndex(p=>p.steps.some(predicate));
 if(i<0)return '';
 const b=PATHS[i].steps.findIndex(predicate);
 return `<a class="return" href="${hash('path',i+1,b+1)}">${icon('map')}${loc(PATHS[i])} · ${t('стъпка','step')} ${b+1} ${icon('right',15)}</a>`
}
function laboratory(){
 const item=exp(a);
 root.innerHTML=`<aside class="paths catalog"><div class="asidetitle">${t('Числена лаборатория','Numerical lab')}<span>24</span></div>
 <div class="listing">${E.map(e=>`<a href="${hash('experiment',e.id)}" ${e.id===a?'aria-current="true"':''}><span>${num(e.id)}</span>${loc(e)}</a>`).join('')}</div></aside>
 <section class="lesson" tabindex="-1" id="content"><div class="pathhead"><div class="kicker">${t('Опит','Experiment')} ${num(a)}<i></i>§${num(item.sections[0])}</div>
 ${open(pdf(item.start),icon('book')+t('Учебник','Textbook')+' · '+pgSpan(item)+icon('out',16),'booklink')}</div>
 <h1>${loc(item)}</h1>
 ${pathFor(s=>s.exp===a)}
 <div class="inlab">${player(a)}</div>
 <div class="linksline">${item.sections.map(n=>`<a href="${hash('section',n)}">§${num(n)}</a>`).join('')}</div></section>`;
 connect()
}
function textbook(){
 const selected=sec(a),current=C.find(c=>c.first<=a&&c.last>=a);
 const study=E.filter(e=>e.sections.includes(a));
 const related=GLOSSARY.filter(e=>e.sec===a||e.g===a);
 root.innerHTML=`<aside class="paths catalog"><div class="asidetitle">${t('Глави','Chapters')}<span>39</span></div><div class="listing">
 ${C.map(c=>`<a href="${hash('section',c.first)}" ${current===c?'aria-current="true"':''}><span>${c.roman}</span>${loc(c)}</a>`).join('')}</div></aside>
 <section class="lesson book" tabindex="-1" id="content"><div class="pathhead"><div class="kicker">${t('Глава','Chapter')} ${current.roman}<i></i>${t('Раздел','Section')} ${num(a)}</div>
 <a href="${pdf().split('#')[0]}" class="return" download>${icon('download',16)}PDF · ${lang.toUpperCase()}</a></div>
 <h1>${loc(selected)}</h1>
 <div class="booktools">${open(pdf(selected.start),icon('book')+t('Отвори учебника','Open textbook')+' · '+pgSpan(selected)+icon('out',16),'booklink')}
 ${pathFor(s=>s.sec===a)}</div>
 <div class="linksline">${study.map(e=>`<a href="${hash('experiment',e.id)}">${icon('lab',16)}${t('Опит','Lab')} ${e.id} · ${loc(e)}</a>`).join('')}${related.map(e=>`<a href="${gloss(e.id)}">${icon('dict',16)}${loc(e)}</a>`).join('')}</div>
 <h2 class="chapter">${current.roman}. ${loc(current)}</h2>
 <div class="toc">${S.slice(current.first-1,current.last).map(s=>`<div class="row ${s.id===a?'selected':''}"><a href="${hash('section',s.id)}"><b>§${num(s.id)}</b> ${loc(s)}</a>${open(pdf(s.start),pgSpan(s)+icon('out',16))}</div>`).join('')}</div></section>`
}
function search(){
 $('#findbox').innerHTML=`<div class="searchbar">${icon('search')}<input type="search" id="query" placeholder="${t('Тема, опит, термин, § или страница','Topic, lab, term, § or page')}" aria-label="${t('Търсене','Search')}"><button id="close" aria-label="${t('Затвори','Close')}">${icon('close')}</button></div><div id="results"></div>`;
 const query=$('#query'),norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[-–—]/g,' ').replace(/\s+/g,' ').trim();
 function results(){
 const q=norm(query.value);let rows=[];
 function push(o,url,tip,more=[],boost=0){
  const words=[o.bg,o.en,...more].map(w=>norm(String(w)));
  const rank=!q?1:words.includes(q)?0:words.some(w=>w.startsWith(q))?1:words.some(w=>w.includes(q))?2:9;
  if(rank<9)rows.push({rank:rank+boost,h:`<a href="${url}"><strong>${loc(o)}</strong><small>${tip}</small>${icon('right',16)}</a>`})
 }
 const pg=q.match(/^(?:с|стр|p|page)?\.?\s*(\d+)$/);
 if(pg&&+pg[1]>=1&&+pg[1]<=649)rows.push({rank:-1,h:open(pdf(+pg[1]),`<strong>${t('Учебник','Textbook')} · ${page(+pg[1])}</strong><small>PDF</small>`+icon('out',16))});
 PATHS.forEach((p,k)=>push(p,hash('path',k+1,1),t('Маршрут','Path')+' '+(k+1),p.steps.flatMap(s=>[s.bg,s.en]),.15));
 E.forEach(e=>push(e,hash('experiment',e.id),t('Опит','Experiment')+' '+e.id,[e.questionBg,e.questionEn,'опит '+e.id,'lab '+e.id,'experiment '+e.id]));
 if(q){
 GLOSSARY.forEach(g=>push(g,gloss(g.id),t('Речник','Glossary'),g.aliases||[]));
 S.forEach(s=>push(s,hash('section',s.id),'§'+num(s.id)+' · '+pgSpan(s),['§'+s.id,'§'+num(s.id),'§ '+s.id],.1));
 C.forEach(c=>push(c,hash('section',c.first),t('Глава','Chapter')+' '+c.roman))
 }
 $('#results').innerHTML=rows.sort((a,b)=>a.rank-b.rank).map(r=>r.h).join('')||`<p>${t('Няма съвпадения. Опитайте например „ядро“ или „§35“.','No matches. Try “kernel” or “§35”.')}</p>`;
 $('#results').scrollTop=0
 }
 results();query.oninput=results;query.onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click()};$('#close').onclick=()=>dialog.close();
 $('#results').onclick=e=>{if(e.target.closest('a'))dialog.close()};
 dialog.showModal();query.focus()
}

function render(){
 let old=view+'/'+a+'/'+b,oldLang=lang;
 const oldFrame=$('#lab'),oldOpen=$('#answer')?.open;
 parse();top();
 const same=old===view+'/'+a+'/'+b&&oldLang!==lang;

 const preserve=same&&oldFrame;
 const host=root;
 if(preserve)root=document.createElement('main');
 else {if(detach)detach();detach=null}
 if(view==='path')route();else if(view==='experiment')laboratory();else textbook();
 if(preserve){
  let t=root;root=host;
  for(let k of ['.paths','.pathhead','h1','.intro','.prompt','.pager','.contents','.labtop','.return','.linksline']){
   const now=root.querySelector(k),fresh=t.querySelector(k);
   if(now&&fresh)now.replaceWith(fresh)
  }
  const fresh=t.querySelector('iframe');
  oldFrame.title=fresh.title;
  oldFrame.src=fresh.getAttribute('src')
 }
 if(same&&oldOpen&&$('#answer'))$('#answer').open=true;
 let listing=$('.listing'),active=listing?.querySelector('[aria-current]');
 if(active)listing.scrollTop=active.offsetTop-listing.offsetTop-listing.clientHeight*.35;
 const sel=$('.node[aria-current]');if(sel&&innerWidth<=900)$('.lines').scrollLeft=sel.offsetLeft-20;
 if(!same)window.scrollTo(0,0);
}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();search()}});
window.addEventListener('message',e=>{
 const frame=$('#lab');if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.type!=='topology-height')return;
 const size=e.data.height;if(Number.isInteger(size)&&size>200&&size<8000)frame.style.height=size+'px';
});
window.addEventListener('hashchange',render);
render()

})();
