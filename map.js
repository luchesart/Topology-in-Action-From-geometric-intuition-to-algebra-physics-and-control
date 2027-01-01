(function(){
'use strict';
const $=s=>document.querySelector(s),topbar=$('#top'),dialog=$('#find');
let root=$('#main');
const {chapters:C,sections:S,experiments:E}=COURSE;
// Chapter XL · no changes to the course data files.
const atgTerms=[{"id":202,"sec":317,"g":332,"bg":"флаг","en":"flag","aliases":["инцидентност","incidence"]},{"id":203,"sec":317,"g":332,"bg":"тензор на флаговете","en":"flag tensor","aliases":["аритметична тензорна геометрия","arithmetic tensor geometry","Tomov","Томов"]},{"id":204,"sec":318,"g":332,"bg":"барицентрично подразделяне","en":"barycentric subdivision","aliases":[]},{"id":205,"sec":319,"g":332,"bg":"тензорен ранг","en":"tensor rank","aliases":["прост тензор","simple tensor"]},{"id":206,"sec":319,"g":332,"bg":"подранг","en":"subrank","aliases":["единичен диагонал","unit diagonal"]},{"id":207,"sec":319,"g":332,"bg":"ранг по стените","en":"face rank","aliases":["ранг по лицата","face flattening"]},{"id":208,"sec":320,"g":332,"bg":"двойствен граф","en":"dual graph","aliases":["dual forest","гора"]},{"id":209,"sec":322,"g":332,"bg":"маргинална сума","en":"margin","aliases":["сянка","shadow","marginal sum"]},{"id":210,"sec":325,"g":332,"bg":"прост етикет","en":"prime label","aliases":["divisibility","делимост"]},{"id":211,"sec":329,"g":332,"bg":"тензорна степен","en":"tensor power","aliases":["тензорен квадрат","tensor square"]}];
if(!C.some(c=>c.first===315))C.push({"roman":"XL","first":315,"last":332,"bg":"Аритметична тензорна геометрия и топология","en":"Arithmetic tensor geometry and topology"});
if(!S.some(s=>s.id===315))S.push(...[{"id":315,"start":650,"end":650,"bg":"Какъв е родът на нулата?","en":"What is the genus of zero?"},{"id":316,"start":651,"end":651,"bg":"Къде са шевовете?","en":"Where are the seams?"},{"id":317,"start":652,"end":652,"bg":"Преди да съберем знаците","en":"Before the signs cancel"},{"id":318,"start":653,"end":653,"bg":"Тензор, който можем да разлистваме","en":"A tensor we can leaf through"},{"id":319,"start":654,"end":654,"bg":"Колко струва една таблица?","en":"How much does a table cost?"},{"id":320,"start":655,"end":655,"bg":"Две мравки върху един тетраедър","en":"Two ants on a tetrahedron"},{"id":321,"start":656,"end":656,"bg":"Повърхнина в три числа","en":"A surface in three numbers"},{"id":322,"start":657,"end":657,"bg":"Две съобщения с еднакви сенки","en":"Two messages with the same shadows"},{"id":323,"start":658,"end":658,"bg":"Къде се крие октаедърът?","en":"Where is the octahedron hiding?"},{"id":324,"start":659,"end":659,"bg":"Можем ли да изпратим само числа?","en":"Can we send just numbers?"},{"id":325,"start":660,"end":660,"bg":"Как да изпратим тор по пощата","en":"How to send a torus by post"},{"id":326,"start":661,"end":661,"bg":"Заличаваме един ръб","en":"Erasing an edge"},{"id":327,"start":662,"end":662,"bg":"Къде се крие двойката?","en":"Where is the factor of two hiding?"},{"id":328,"start":663,"end":663,"bg":"Два часовника и един тетраедър","en":"Two clocks and a tetrahedron"},{"id":329,"start":664,"end":664,"bg":"Осем единици или девет равни числа?","en":"Eight ones or nine equal entries?"},{"id":330,"start":665,"end":665,"bg":"Къде изчезна дръжката?","en":"Where did the handle go?"},{"id":331,"start":666,"end":666,"bg":"Да забравим само една посока","en":"Forgetting just one direction"},{"id":332,"start":667,"end":667,"bg":"Речник и три задачи за проверка","en":"Glossary and three checks"}]);
if(!E.some(e=>e.id===25))E.push(...[{"id":25,"sections":[315,316,317,318],"start":650,"end":653,"bg":"Какъв е родът на нулата?","en":"What is the genus of zero?","questionBg":"Какво заличава сумирането по ръбовете?","questionEn":"What does summing over edges erase?"},{"id":26,"sections":[322,323,324],"start":657,"end":659,"bg":"Еднакви сенки","en":"Matching shadows","questionBg":"Как се получават еднакви сенки от две различни съобщения?","questionEn":"How can different messages have identical shadows?"},{"id":27,"sections":[325,326],"start":660,"end":661,"bg":"Тор по пощата","en":"A torus by post","questionBg":"Кой делител разграничава двата плика?","questionEn":"Which divisor distinguishes the envelopes?"},{"id":28,"sections":[319,320,321,330],"start":654,"end":665,"bg":"Три ранга","en":"Three ranks","questionBg":"Как се разпознава повърхнина?","questionEn":"How do we identify a surface?"},{"id":29,"sections":[327,328,329,331],"start":662,"end":666,"bg":"Кога можем да делим?","en":"When may we divide?","questionBg":"Кога не стигат локалните проверки?","questionEn":"When do local checks fall short?"}]);
if(!PATHS.some(p=>p.steps.some(s=>s.exp===25)))PATHS.push({"bg":"От една нула до тор","en":"From zero to a torus","infoBG":"Двама геометри ви изпращат сметките си. И в двата случая сборът е нула. Какво трябва да запазите, за да различите сфера от тор?","infoEN":"Two geometers send you their calculations. Each sum is zero. What must you keep to tell a sphere from a torus?","steps":[{"sec":315,"exp":25,"guide":"geometers","bg":"Вземете границата на един триъгълник два пъти. Какво трябва да запишете, за да различите двете събираеми при върха A?","en":"Take the boundary of a triangle twice. What should you record to distinguish the two contributions at vertex A?","ansBG":"Запишете ръба. При обход A → B → C → A приносът при A е −1 по AB и +1 по CA. Ако съберем по ръбовете, оставяме само нулата. Тройката (връх, ръб, стена) запазва всяко събираемо на собствено място.","ansEN":"Record the edge. On the walk A → B → C → A the contribution at A is −1 along AB and +1 along CA. Summing over edges leaves only zero. The triple (vertex, edge, face) gives each contribution its own address."},{"sec":322,"exp":26,"guide":"messages","bg":"При закрита последна цифра получавате 01. Коя цифра липсва при четен брой единици? А при нечетен? Можете ли да решите само по броевете?","en":"Hiding the last bit leaves 01. Which bit is missing under even parity? Under odd parity? Can the counts alone decide?","ansBG":"При четен брой единици думата е 011, а при нечетен е 010. Всяка двойка има по едно допълване от всеки вид. Дори да преброим двойките и в трите проекции, пълните думи не са определени.","ansEN":"With an even number of ones the word was 011; with an odd number it was 010. Every pair has one completion of each kind. Even counting pairs in all three projections does not determine the full words."},{"sec":325,"exp":27,"guide":"post","bg":"Оставете ръба 04. Сравнете делителите 53 · 107 и 53 · 107 · 239. Кое ново сведение разкрива множителят 239?","en":"Keep edge 04. Compare the divisors 53 · 107 and 53 · 107 · 239. What new information does 239 reveal?","ansBG":"Числата 53 и 107 избират върха 0 и ръба 04. Двете съседни стени дават противоположни знаци и броевете са (1,1). Умножете делителя 53 · 107 по 239. При d = 1 355 369 остава само флагът със стена 239: (1,0).","ansEN":"The labels 53 and 107 select vertex 0 and edge 04. The adjacent faces give opposite signs, so the counts are (1,1). Multiply the divisor 53 · 107 by 239. At d = 1,355,369 only the flag with face 239 remains: (1,0)."},{"sec":321,"exp":28,"guide":"recover","bg":"Торът и бутилката на Клайн имат χ = 0. При Q = 8 и R = 26 как да ги различим по стените над ℚ?","en":"A torus and a Klein bottle both have χ = 0. Given Q = 8 and R = 26, how can the faces over ℚ distinguish them?","ansBG":"При тази триангулация имаме 27 ръба и 18 стени. За тора има точно една линейна зависимост с точност до множител между стените: rF = 17. За бутилката на Клайн такава зависимост над ℚ липсва: rF = 18. Разликата е в ориентируемостта.","ansEN":"This triangulation has 27 edges and 18 faces. The torus has one independent relation among face slices, so rF = 17. For the Klein bottle there is no such relation over ℚ, so rF = 18. The distinction is orientability."},{"sec":328,"exp":29,"guide":"paths","bg":"Намерете по един подходящ път по модули 2, 3 и 5. Можете ли да приложите едни и същи деления и в трите случая?","en":"Find a working path modulo each of 2, 3 and 5. Can you use the same divisions in all three cases?","ansBG":"По модул 2 използвайте 0 → 2 → 1 → 3, по модул 3 изберете 0 → 1 → 2 → 3, а по модул 5 опитайте 0 → 1 → 3 → 2. Съответните най-малки общи кратни са 15, 10 и 6. Всяко от тях се дели на две от трите прости числа. Нито един от тези пътища не работи навсякъде. По модул 6 различни пътища могат да се съчетаят по трите оси с коефициенти 3 и 4. Вижте с. 672.","ansEN":"Modulo 2 use 0 → 2 → 1 → 3, modulo 3 use 0 → 1 → 2 → 3, and modulo 5 try 0 → 1 → 3 → 2. Their least common multiples are 15, 10 and 6 respectively. Each is divisible by two of the three primes. None of these paths works everywhere. Modulo 6 one can combine different paths on each axis with coefficients 3 and 4. See p. 672."}]});
// Chapter XLI · attaching a disc and comparing three loops on the Klein bottle.
const kleinTitle = {bg:'От думата abba до Клайновата бутилка',en:'From abba to the Klein bottle'};
const kleinReadings=[
 {page:676,bg:'Как се получава бутилката на Клайн?',en:'How do we get the Klein bottle?'},
 {page:677,bg:'Две отражения на правата',en:'Two reflections on the line'},
 {page:678,bg:'Как се четат формулите?',en:'How do we read the formulas?'},
 {page:679,bg:'Цялата илюстрация',en:'Full illustration'}
];
const kleinSteps = [
 {sec:333,exp:30,guide:'abba',page:674,name:['abba · една дъга, цяла обиколка','abba · one arc, one full turn'],
  bg:'Пуснете анимацията. Докато едната точка обикаля ръба на диска от p₀ до p₀, колко пъти другата се връща във v? Коя дума ще прочетете, ако тръгнете от p₃?',
  en:'Play the animation. As one dot goes around the rim of the disk from p₀ back to p₀, how many times does the other return to v? What word do you read if you start at p₃?',
  ansBG:'Четири пъти. На всяка четвърт от ръба съответства една цяла обиколка по халка. От p₃ четем aabb. Преместихме само началото на четенето. Представете си еластична нишка по ръба на диска. След залепването можем да я свием по диска до точката v.',
  ansEN:'Four times. Each quarter of the rim gives one full turn around a ring. From p₃ we read aabb. All we changed was where we began reading. Picture an elastic thread around the rim of the disk. Once we attach the disk, we can shrink the thread across it to the point v.'},
 {sec:333,exp:30,guide:'abab',page:675,name:['abab · какво пропускат двата брояча?','abab · what do the two counters miss?'],
  bg:'Сравнете abab и abba. И в двата случая броячите показват по 2. Можем ли да свием и двете примки до точка, без да късаме нишката или да я вдигаме от повърхнината?',
  en:'Compare abab with abba. Both counters read 2 in each case. Can we shrink both loops to a point without cutting the thread or lifting it off the surface?',
  ansBG:'Само abba се свива. Броячите пропускат реда на обиколките. Двете примки дават една и съща двойка (2, 2), затова са хомоложни. Представете си две огледала на числовата ос, A при 0 и B при 1. Прилагайте отраженията отдясно наляво. ABBA връща всяка точка на мястото ѝ, както изисква залепването. ABAB я измества с четири единици наляво. Примка, която се свива, не може да даде такова изместване.',
  ansEN:'Only abba shrinks. The counters miss the order of the turns. Both loops give the same pair (2, 2), so they are homologous. Picture two mirrors on the number line, A at 0 and B at 1. Apply the reflections from right to left. ABBA brings every point back to its starting place, as the gluing requires. ABAB moves it four units to the left. A loop that shrinks cannot produce such a shift.'},
 {sec:333,exp:30,guide:'ab',page:675,name:['ab · колко повторения са нужни?','ab · how many copies do we need?'],
  bg:'Примката ab минава по веднъж по всяка халка. Колко копия са нужни, за да покажат двата брояча същото като при abba? Ще се свие ли нишката тогава?',
  en:'The loop ab goes around each ring once. How many copies will give the same counts as abba? Will the thread shrink to a point then?',
  ansBG:'Две копия дават (2, 2), колкото ръбът на диска. В хомологията можем да извадим тези обиколки и да получим (0, 0). Едно копие дава (1, 1), а можем да изваждаме само цели граници. Затова класът на ab има ред 2. При огледалата всяко ab мести точката с още две единици наляво. Тя никога не се връща. Колкото и пъти да повторим ab, получената примка не може да се свие. Това означава безкраен ред във фундаменталната група.',
  ansEN:'Two copies give (2, 2), just like the rim of the disk. In homology we can subtract those turns and get (0, 0). One copy gives (1, 1), and we can only subtract whole copies of the boundary. So the homology class of ab has order two. With the mirrors, each ab moves the point two more units to the left. It never returns. No positive number of repeats gives a loop that shrinks. This is what infinite order in the fundamental group means.'}
];
if(!C.some(c=>c.first===333))C.push({roman:'XLI',first:333,last:333,bg:'Хомотопия и хомология на примки',en:'Homotopy and homology of loops'});
if(!S.some(s=>s.id===333))S.push({id:333,start:674,end:679,...kleinTitle});
if(!E.some(e=>e.id===30))E.push({id:30,sections:[333,5,53,138,139,140,307],start:674,end:679,...kleinTitle,
 questionBg:kleinSteps[1].bg,questionEn:kleinSteps[1].en});
if(!PATHS.some(p=>p.steps.some(s=>s.exp===30)))PATHS.push({
 bg:'Три примки на Клайновата бутилка',en:'Three loops on the Klein bottle',
 infoBG:'Представете си две халки с обща точка v и по един брояч на всяка. Буквата a означава цяла обиколка по лявата халка, а b — по дясната. Броячът прибавя 1 по стрелката и изважда 1 в обратната посока.',
 infoEN:'Picture two rings meeting at a point v, each with a counter. The letter a means one full turn around the left ring and b means one around the right. Each counter adds 1 for a turn with the arrow and subtracts 1 for a turn against it.',
 steps:kleinSteps
});
const kleinPathNo=PATHS.findIndex(p=>p.steps[0]?.exp===30)+1;
const circles16=E.find(item=>item.id===16);
if(circles16){
 circles16.questionBg='На колко области делят равнината две окръжности?';
 circles16.questionEn='How many regions do two circles divide the plane into?';
}
const atgIds=new Set(atgTerms.map(g=>g.id));
for(const g of atgTerms)if(!GLOSSARY.some(x=>x.id===g.id))GLOSSARY.push(g);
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
let lang='bg',bg=true,view='path',a=1,b=1,sectionPage=0,detach;
const t=(b,e)=>bg?b:e,loc=item=>safe(item[lang]),page=n=>t('с. ','p. ')+n;
const hash=(v=view,n=a,j=b,l=lang)=>`#${l}/${v}/${n}${v==='path'?'/'+j:''}`;
const pdf=(n=1,l=lang)=>`Topology_in_Action_Expanded_${l.toUpperCase()}.pdf#page=${n}`;
// The extra plates on pp. 668–673 precede §333.
const pdfPageCount=679;
const open=(url,body,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener">${body}</a>`;
const sec=n=>S[n-1],exp=n=>E[n-1],gloss=id=>atgIds.has(id)?hash("section",332):`dictionary.html#term-${id}-${lang}`;
const pgSpan=o=>page(o.start)+(o.end!==o.start?'–'+o.end:'');
let done=new Set(read('steps','').split(',').filter(k=>/^\d+-\d+$/.test(k)));
done=new Set([...done].filter(key=>{const [i,j]=key.split('-').map(Number);return !!PATHS[i-1]?.steps[j-1]}));
const tally=i=>PATHS[i-1].steps.filter((_,k)=>done.has(i+'-'+(k+1))).length;
const modelCss=document.createElement('style');modelCss.textContent=".v-space{grid-template-columns:minmax(0,1.56fr) minmax(295px,1fr)}\n.v-model{min-width:0;border-right:1px solid var(--line);display:flex;flex-direction:column;justify-content:center}\n.v-full{margin-top:22px}\n.v-full .v-toolbar>b{font-weight:550;font-size:14px;color:var(--muted)}\n.v-full .pathhead .return{margin:0}\n.v-toolbar,.v-slider,.v-opts,.v-buttons,.v-more,.v-more a,.v-seam{display:flex;align-items:center;gap:8px}\n.v-toolbar{background:#f8faf8;justify-content:space-between;font-size:16px;padding:13px 17px 3px;color:var(--teal)}\n.v-toolbar .v-reset{flex:none;padding:6px 9px;min-height:34px;background:white;color:#435e65}\n.v-figure{background:#f8faf8;display:flex;align-items:center;justify-content:center;flex:1;padding:2px 6px 4px;overflow:hidden}\n.v-figure svg{width:100%;height:auto;max-height:392px;display:block;font-family:\"Segoe UI\",Arial,sans-serif}\n.v-controls,.v-info,.v-strip-note,.v-trace,.v-seam{border-top:1px solid var(--line);padding:14px 18px;font-size:14px;line-height:1.45}\n.v-controls{display:grid;grid-template-columns:minmax(0,1fr);gap:13px}\n.v-info,.v-strip-note{background:#f1f8f6;color:#244451;font-size:15px;line-height:1.53}\n.v-info strong{display:block;color:#07695e;margin-bottom:5px;font-size:16px;font-variant-numeric:tabular-nums}\n.v-info strong:empty{display:none}\n.v-opts,.v-buttons,.v-more{flex-wrap:wrap}\n.v-opts>span,.v-guess-title,.v-slider span{font-weight:600}\n.v-opts .v-buttons{flex:auto}\n.v-buttons{gap:6px}\n.v-model button:not(.cut,.reset),.v-guess button{font:600 14px/1.26 'Segoe UI',Arial,sans-serif;padding:8px 11px;background:white;border:1px solid #c4d6d3;border-radius:8px;min-height:36px;color:#245056}\n.v-buttons button{flex:auto}\n.v-model button:disabled{opacity:.5;cursor:default}\n.v-space .v-buttons button[aria-pressed=true],.v-space button.v-play{color:white;background:#096f68;border-color:#096f68}\n.v-space .v-play{min-width:95px;flex-shrink:0;gap:6px}\n.v-space button:not(.cut,.reset):hover:enabled{color:var(--ink);background:#e2f0ef;border-color:#438a81}\n.v-slider label{flex:1;min-width:0;display:grid;grid-template-columns:1fr auto;align-items:center;gap:1px 5px}\n.v-slider input{height:22px}\n.v-slider output{color:var(--teal);font-size:15px;font-variant-numeric:tabular-nums;font-weight:bold}\n.v-guess{margin-top:16px;width:100%}.v-guess-title{font-size:14px;margin-bottom:8px}\n.v-reply{font-size:14px;line-height:1.45;color:#06665e}.v-reply:not(:empty){padding-top:10px}.v-reply.retry{color:#a03920}\n.v-space .ref .booklink{background:#f3f6f5;color:#2d5a5a;border:1px solid #d6e0de}.v-space .ref .booklink:hover{background:#dfefeb}\n.v-more{margin-top:14px;font-size:14px;gap:8px 10px}.v-more b{font-weight:600;color:#52686a}.v-more a{padding:7px 10px;gap:5px;background:#e6f2ee;color:#06665e;border-radius:8px;font-weight:600}.v-more a:hover{background:#d6eae4}\n.v-space .instrument{padding:11px 18px}.v-space .v-seam,.v-space .v-trace{padding:11px 18px}\n.v-space .readouts{padding-block:11px}\n.v-space .prompt{padding:clamp(20px,2.1vw,30px)}\n.v-space #answer{margin:17px 0}\n.v-catalog .listing a{padding-block:10px}\nnav{gap:clamp(12px,1.5vw,25px)}\n@media(max-width:1190px){nav a svg{display:none}nav{gap:13px}.top{gap:10px}.tools{gap:6px}.v-space{grid-template-columns:minmax(0,1.47fr) minmax(260px,1fr)}}\n@media(min-width:901px) and (max-width:1070px){.v-space{grid-template-columns:minmax(0,1.6fr) minmax(224px,1fr)}.v-space .prompt{padding:17px}.v-space h2{font-size:21px}.v-model button:not(.cut,.reset){font-size:13px;padding:7px 8px}}\n@media(max-width:730px){.v-model{border-right:none;border-bottom:1px solid var(--line)}.v-space .v-figure{padding:0 1px}.v-space .v-toolbar{padding:10px 12px 4px}.v-space .instrument,.v-space .v-seam,.v-space .v-trace,.v-space .v-controls,.v-info,.v-strip-note{padding:11px 12px}.v-space .v-controls{gap:10px}.v-space .v-buttons button{padding:8px;font-size:14px}.v-space .prompt{padding:17px}.v-space .v-play{min-width:83px;padding:9px 7px}.v-space .mesh{min-height:260px}.v-space input[type=range]{height:26px}.v-full{margin-top:14px}.v-figure svg{max-width:560px}.v-full+.pager .next{margin-left:auto}.v-full+.pager .return{font-size:13px}}\n@media(max-width:520px){nav{gap:6px}nav a{font-size:13px}.v-model .hint{font-size:12px}.v-space .v-slider label{display:flex;flex-wrap:wrap;justify-content:space-between}.v-space .v-slider input{flex-basis:100%}.v-info,.v-strip-note{font-size:14px}.v-space .v-figure svg{font-synthesis:weight}.v-opts>span,.v-slider span{font-size:13px}.v-catalog .listing a{max-width:215px}.pathhead .return{margin:0}}\n@media(max-width:385px){nav a{font-size:12px}nav{gap:4px}.v-space .v-buttons button{font-size:13px}.v-space .v-play{min-width:78px;font-size:13px}.v-toolbar{font-size:14px}}\n\n\n/* Put the prediction before the controls on narrow screens. */\n@media(max-width:730px){\n .v-space>.prompt{display:contents}\n .v-space>.prompt .kicker{order:-4;margin:16px 16px 7px}\n .v-space>.prompt h2{order:-3;margin:0 16px;font-size:20px}\n .v-space>.prompt .v-guess{order:-2;margin:13px 16px 16px;width:auto}\n .v-space>.v-model{border-top:1px solid var(--line)}\n .v-space>.prompt #answer{margin:0 16px 14px;width:auto;border-top:0}\n .v-space>.prompt .ref{margin:0 16px 16px;width:auto}\n .v-space .v-guess-title{display:none}\n}\n.v-full .v-toolbar>b{font-size:13px;letter-spacing:.25px}\n.v-full+.pager .next{font-size:14px}\n.v-space .mesh{max-height:430px}\n.v-info,.v-strip-note{min-height:96px}\n.v-control label{font-variant-numeric:tabular-nums}\n.v-space .v-guess button[aria-pressed=true]:hover,.v-model .v-buttons button[aria-pressed=true]:hover{color:white;background:#096f68}\n\n";document.head.append(modelCss);
// Geometric models. All SVG coordinates are in the same 540 × 310 frame.
const models=new Map(), visuals=[3,4,10,11,8,12,7,2,27,48,20,50,35,79,245,248];
const demo=(id,bg,en,initial,draw)=>models.set(id,{id,bg,en,initial,draw});
const {PI:pi,sin,cos,abs,sqrt,atan2,hypot,min,max,round,floor}=Math,tau=2*pi;
const ink='#17374a',teal='#08776e',gold='#bb690c',red='#bc4238',blue='#3661a5',soft='#aac1c6';
const fmt=(x,n=2)=>Number(x.toFixed(n)).toString().replace('.',t(',','.')).replace(/^-/, '−');
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),pt=(x,y,r,a)=>[x+r*cos(a),y-r*sin(a)];
const brush=(c,w,f,d)=>`stroke="${c}" stroke-width="${w}" fill="${f}" ${d?'stroke-dasharray="'+d+'"':''}`;
const line=(x,y,X,Y,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" ${brush(c,w,'none',d)}/>`;
function arrow(x,y,X,Y,c=ink,w=2.5){
 const a=atan2(Y-y,X-x),l=min(7+w,hypot(X-x,Y-y)*.48);
 return line(x,y,X,Y,c,w)+[a-.48,a+.48].map(q=>line(X,Y,X-l*cos(q),Y-l*sin(q),c,w)).join('')
}
const dot=(x,y,r=5,f=teal,c='white',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" ${brush(c,w,f)}/>`;
const txt=(x,y,str,c=ink,size=17,align='middle',weight=600)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${align}" dominant-baseline="central" font-weight="${weight}">${safe(str)}</text>`;
const path=(d,c=ink,w=2,f='none',dash='')=>`<path d="${d}" ${brush(c,w,f,dash)}/>`;
const poly=(ps,c=ink,w=2,f='none',d='')=>`<polyline points="${ps.map(p=>p.slice(0,2).map(x=>+x.toFixed(2)).join(',')).join(' ')}" ${brush(c,w,f,d)}/>`;
const ellipse=(x,y,rx,ry,c=ink,w=2,f='none',d='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${brush(c,w,f,d)}/>`;
const choose=(key,label,options)=>({key,label,options}),slider=(key,label,lo,hi,step,value,play)=>({key,label,lo,hi,step,value,play}),actions=list=>({list});
demo(3,'Разрежете лентата','Cut the strip',{},null);

const extraQuestions={
4:['Навийте листа на цилиндър. Каква повърхност ще получите, ако огънете цилиндъра и слепите двете гранични окръжности без обръщане?','Roll the sheet into a cylinder. Which surface do you get if you bend it and glue its two boundary circles without a reversal?',
'Остават две окръжности. Когато ги слепим без обръщане, всяка точка от шева има околност като отворен диск. Получава се тор без ръб.','Two circles remain. When we join them without a reversal, every point on the seam has a neighbourhood like an open disc. We get a torus with no boundary.'],
7:['Преместете P на екватора, после към северния полюс N. Коя от двете проекции е по-далеч от оста и защо?','Move P to the equator and then towards the north pole N. Which projection is farther from the axis, and why?',
'Разстоянието от N до равнината при южния полюс е два пъти по-голямо от разстоянието до екваториалната равнина. От подобието на триъгълниците получаваме същото отношение за разстоянията на проекциите до оста. В южния полюс и двете са нула.','The plane at the south pole is twice as far from N as the equatorial plane. Similar triangles give the same ratio for the distances to the axis. At the south pole both distances vanish.'],
8:['Изберете точка от екватора. Колко нейни копия ще намерите след разрязване, след премахване и след свиване на екватора в точка?','Pick a point on the equator. How many copies of it remain after cutting, deleting or collapsing the equator?',
'След разрязване има по едно копие върху всеки от двата нови ръба. След премахване няма нито едно. При свиване точката има един образ, общ за целия екватор. В него двете сфери се допират.','Cutting gives one copy on each new rim. Deleting leaves none. Collapsing gives a single image shared by the entire equator. The two spheres meet at that point.'],
12:['Какво става с двете отбелязани точки, когато свиете ръба на диска? А когато го премахнете?','What happens to the two marked points when you collapse the rim of the disc? What if you delete it?',
'При свиване целият ръб става една точка и затваря сферата. При премахване и двете точки изчезват. Остава отворен диск, който можем да разтегнем до цялата равнина.','Collapsing the entire rim to a point closes the sphere. Deleting the rim removes both points. An open disc remains, which we can stretch into the whole plane.']
};
const visualQuestion=id=>{
 const q=extraQuestions[id];
 return q?{sec:id,bg:q[0],en:q[1],ansBG:q[2],ansEN:q[3]}:PATHS.flatMap(p=>p.steps).find(s=>!s.exp&&s.sec===id)
};
Object.assign(visualQuestion(10),{
 bg:'Разрежете тора по един меридиан. Можете ли да стигнете от единия бряг на разреза до другия, без да пресичате разреза?',
 en:'Cut the torus along one meridian. Can you reach the opposite bank without crossing the cut?'
});
Object.assign(visualQuestion(79),{
 ansBG:'Общата фаза се съкращава в произведението 2z̄w, а модулите не се променят. Затова образът е една неподвижна точка, докато двойката (z, w) описва окръжност върху S³.',
 ansEN:'The common phase cancels in 2z̄w and the moduli stay fixed. The image is a single stationary point as the pair (z, w) traces a circle in S³.'
});


// Roll about the long axis, then bend that axis into a ring.
demo(4,'От квадрат до тор','From a square to a torus',{p:0,turn:32},(s,t)=>{
 const roll=min(1,s.p/50),bend=max(0,(s.p-50)/50),q=s.turn*pi/180,ax=.24,ny=20,nx=36;
 const mesh=Array.from({length:nx+1},(_,i)=>Array.from({length:ny+1},(_,j)=>{
   const u=2*i/nx-1,v=pi*(2*j/ny-1),b=pi*bend*u;
   const h=roll?sin(roll*v)/roll:v;
   const r=roll?(cos(roll*v)-.5*(1+cos(roll*pi)))/roll:0;
   const R=bend?(1+1.52*bend)/bend:0;
   const x=bend?(R+r)*sin(b):u*pi,z=bend?R*(cos(b)-1)+r*cos(b):r;
   const X=x*cos(ax)+z*sin(ax),Z=z*cos(ax)-x*sin(ax);
   return [X,-h*cos(q)-Z*sin(q),-Z*cos(q)+h*sin(q)]
 }));
 const pts=mesh.flat(),X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),w=max(...X)-min(...X),h=max(...Y)-min(...Y);
 const scale=min(457/w,227/h,62),cx=(max(...X)+min(...X))/2,cy=(max(...Y)+min(...Y))/2;
 for(const p of pts){p[0]=round((265+(p[0]-cx)*scale)*10)/10;p[1]=round((139+(p[1]-cy)*scale)*10)/10}
 let faces=[];
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const A=mesh[i][j],B=mesh[i+1][j],C=mesh[i+1][j+1],D=mesh[i][j+1];
  const nx1=(B[1]-A[1])*(D[2]-A[2])-(B[2]-A[2])*(D[1]-A[1]),
        ny1=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]),
        nz=((B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]))/scale;
  const light=abs((-.4*nx1-.45*ny1+.79*nz)/(hypot(nx1,ny1,nz)||1));
  const color=`rgb(${round(26+155*light**2)},${round(106+115*light)},${round(113+95*light)})`;
  const segment=(a,b,c,width)=>line(a[0],a[1],b[0],b[1],c,width);
  let img=poly([A,B,C,D,A],color,.9,color);
  if(i%4===0)img+=segment(A,D,'#16494c66',.85);
  if(j%2===0)img+=segment(A,B,'#16494c66',.85);
  if(!j)img+=segment(A,B,'#b33a20',3.3);
  if(j===ny-1)img+=segment(D,C,'#b33a20',3.3);
  if(!i)img+=segment(A,D,'#273b9c',3.3);
  if(i===nx-1)img+=segment(B,C,'#273b9c',3.3);
  faces.push({z:A[2]+B[2]+C[2]+D[2],img})
 }
 const first=s.p<50,done=s.p===100;
 const svg=faces.sort((a,b)=>a.z-b.z).map(f=>f.img).join('')+
  line(20,284,48,284,'#b33a20',4)+txt(57,284,t(first?'Свободни страни':'Първи шев',first?'Free edges':'First seam'),ink,17,'start')+
  line(268,284,296,284,'#273b9c',4)+txt(305,284,t(first?'Свободни страни':done?'Втори шев':'Два свободни ръба',first?'Free edges':done?'Second seam':'Two free rims'),ink,17,'start');
 const stat=[t('Лист · 1 гранична окръжност','Sheet · 1 boundary circle'),t('Цилиндър · 2 гранични окръжности','Cylinder · 2 boundary circles'),t('Тор · без ръб','Torus · no boundary')][first?0:done?2:1];
 const note=first?t('Проследете контура на листа. Четирите страни образуват една затворена линия. Съединете червените страни без обръщане.','Trace the outline of the sheet. All four edges make up one closed curve. Join the red edges without reversing them.'):
 done?t('Двете сини окръжности вече са един шев. Върнете плъзгача малко назад, за да видите кои точки сме отъждествили.','The two blue circles now form one seam. Move the slider back a little to see which points we identified.'):
 t('Всяка синя страна вече е окръжност. Огънете тръбата и съединете отворите. Можете да разтягате листа.','Each blue edge is now a circle. Bend the tube to join the openings. The sheet is allowed to stretch.');
 return {svg,alt:stat+'. '+note,stat,note,controls:[slider('p',t('Слепване','Gluing'),0,100,1,s.p+'%',true),
 actions([[t('Квадрат','Square'),{p:0}],[t('Цилиндър','Cylinder'),{p:50}],[t('Тор','Torus'),{p:100}]]),
 slider('turn',t('Наклон на модела','Tilt the model'),10,80,1,s.turn+'°',false)]}
});

demo(8,'Един екватор, три операции','One equator, three operations',{p:0,mode:0,angle:35},(s,t)=>{
 const q=s.p/100,shrink=s.mode===2,deleted=s.mode===1&&q>0,h=103+q*(shrink?19:-15),gap=shrink?0:38*q,
  r=shrink?103*(1-q):h,R=(h*h+r*r)/(2*h),d=h-R,a=Math.acos(-d/R),x=349,y=154;
 const back=`<defs>${['#55ad9e','#7197cd'].map((c,k)=>`<radialGradient id="sp8${k}" cx="30%" cy="28%" r="80%"><stop stop-color="#f8ffff"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}</defs>`;
 const coord=s.angle*pi/180;
 let svg=back+txt(77,32,t('Екватор','Equator'),ink,18)+ellipse(77,111,58,58,red,3,'#fff')+
  line(77,111,...pt(77,111,58,coord),soft,2)+dot(...pt(77,111,58,coord),7,red)+
  txt(77,201,t('Избрана точка','Chosen point'),ink,16)+dot(77,228,7,red)+arrow(151,154,199,154,soft);
 for(const sign of [-1,1]){
  const cy=y+sign*gap,c=sign<0?teal:blue,k=sign<0?0:1;
  const p=(u,v)=>[x+R*sin(u)*cos(v),cy+sign*(d+R*cos(u))];
  const arc=Array.from({length:85},(_,i)=>p((i/42-1)*a,0));
  svg+=poly(arc,c,2,'url(#sp8'+k+')');
  for(let j=1;j<5;j++)svg+=poly(Array.from({length:36},(_,i)=>p(a*i/35,pi*j/5)),c+'88',1);
  for(let j=1;j<6;j++){
   const [X,Y]=p(a*j/6,0);svg+=line(2*x-X,Y,X,Y,c+'69',1)
  }
  if(r>0)svg+=line(x-r,cy,x+r,cy,deleted?'white':red,4)+(deleted?line(x-r,cy,x+r,cy,red,2,'6 7'):'')
 }
 if(!deleted)for(const sign of [-1,1])svg+=dot(x+r*cos(coord),y+sign*gap,7.5,red);
 const n=!q||shrink?1:deleted?0:2;
 svg+=txt(77,265,t('Копия: ','Copies: ')+n,red,19);
 const stat=!q?t('Сфера · екваторът е на мястото си','Sphere · equator intact'):deleted?t('Два отворени диска · без ръб','Two open discs · no boundary'):!shrink?t('Два затворени диска · два ръба','Two closed discs · two rims'):q<1?t('Една сфера · все по-малък екватор','One sphere · a shrinking equator'):t('Две сфери с обща точка','Two spheres sharing one point');
 const note=!q?t('Вляво гледате екватора отгоре, вдясно — отстрани. Преместете червената точка. Изберете какво да направите с екватора.','The equator is seen from above at left and edge-on at right. Move the red point. Choose an operation.'):
 deleted?t('Пунктираните линии показват къде е бил екваторът. Те не принадлежат на получените части. Можете да се приближите до тях, но не и да стъпите върху тях.','The dashed lines show where the equator used to be. They do not belong to the pieces. You can approach them but never step onto them.'):
 !shrink?t('Червената точка е станала две точки. Преместете я по екватора вляво и проследете двете копия върху ръбовете вдясно.','One red point has become two. Move it along the equator on the left and trace both copies on the right.'):
 q<1?t('Докато червеният кръг не се свие до точка, двете половини споделят цяла окръжност.','Until the red circle shrinks to a point, the two halves still share a whole circle.'):
 t('Променете избраната точка. Вдясно тя вече не мърда. Премахнете мислено общата точка: пространството се разпада на две части.','Move the selected point. Its image on the right no longer moves. Imagine removing the shared point: the space splits into two parts.');
 return {svg,stat,note,alt:stat+'. '+note,controls:[choose('mode',t('Операция','Operation'),[t('Разрез','Cut'),t('Премахване','Delete'),t('Свиване','Collapse')]),slider('p',t('До крайния резултат','Progress'),0,100,1,s.p+'%',true),slider('angle',t('Точка на екватора','Point on the equator'),0,360,1,s.angle+'°',false),actions([[t('Преди','Before'),{p:0}],[t('След','After'),{p:100}]])]}
});

{
  const clamp=x=>max(0,min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const trace=(f,a,b,n=52)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
  const redLine='#b43638', tan='#fce7cc', pale='#cdece5';
  const rim=(pts,c=redLine,w=4,dash='')=>poly(pts,'#fff',w+2,'none',dash)+poly(pts,c,w,'none',dash);
  const mark=p=>dot(...p,9,'white',ink,2)+dot(...p,5,gold,'none',0);
  // Project a tube swept along a circular arc. Depth increases towards the eye.
  // Cache only the geometry: movement of the tracer need not redraw the mesh.
  const tubeCache=new Map();
  function pipe(key,a,b,r,cx){
    const R=a>pi/2?r:r+(190/a-r)*smooth(1-a/(pi/2));
    const u=i=>b+a*(2*i-1),k=.51,h=sqrt(1-k*k),w=43;
    const axis=trace(i=>[R*sin(u(i)),-k*R*cos(u(i))],0,1,80);
    const mid=j=>(min(...axis.map(q=>q[j]))+max(...axis.map(q=>q[j])))/2;
    const X=cx-mid(0),Y=147-mid(1);
    const point=(i,v)=>{
      const x=(R+w*cos(v))*sin(u(i)),y=-(R+w*cos(v))*cos(u(i)),z=w*sin(v);
      return [X+x,Y+k*y-h*z,h*y+k*z]
    };
    const f=(i,v)=>point(i,v).slice(0,2);
    if(!tubeCache.has(key)){
      const n=48,m=20,F=[];
      const sites=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>point(i/n,j*tau/m)));
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const angle=u((i+.5)/n),v=tau*(j+.5)/m;
        const light=.5+.5*(.84*sin(v)-(.36*sin(angle)+.35*cos(angle))*cos(v));
        const interior=k*sin(v)-h*cos(angle)*cos(v)<0;
        const tint=interior?18+10*light:26+42*light;
        const fill='hsl(173,43%,'+tint.toFixed(1)+'%)';
        const pts=[sites[i][j],sites[i+1][j],sites[i+1][j+1],sites[i][j+1]];
        const d=pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
        F.push([pts.reduce((a,q)=>a+q[2],0),'<polygon points="'+d+'" stroke="'+fill+'" stroke-width="1" stroke-linejoin="round" fill="'+fill+'"/>'])
      }
      if(tubeCache.size>=3)tubeCache.delete(tubeCache.keys().next().value);
      tubeCache.set(key,F.sort((l,r)=>l[0]-r[0]).map(q=>q[1]).join(''))
    }
    return {f,svg:tubeCache.get(key)}
  }

  demo(10,'Два разреза на тора','Two ways to cut a torus',{p:0,mode:0},(s,t)=>{
    const disk=s.mode===1,p=s.p,cut=clamp(p/25),open=smooth((p-25)/40),walk=clamp((p-65)/35);
    const a=pi-(pi-.57)*open,b=-.57*(1-open);
    const tube=disk?pipe('disk',pi,0,131,199):pipe('m'+open,a,b,151,270);
    let svg=tube.svg,stat,note;
    const cutPath=f=>rim(trace(f,0,1),redLine,3,'7 6')+(p?rim(trace(f,0,cut),redLine,4):'')+(p<25?mark(f(cut)):'');
    if(!disk){
      const cross=(i,v)=>tube.f(i,v+pi/2);
      if(p<=25)svg+=cutPath(v=>cross(0,v*tau));
      else{
        for(let i of [0,1])svg+=rim(trace(v=>cross(i,v),0,tau),redLine,3.8);
        if(p>=65){
          const route=q=>tube.f(q,pi/2);
          svg+=poly(trace(route,0,1),ink,3,'none','5 6')+poly(trace(route,0,walk),'#ffe090',4.5);
          for(let i of [0,1]){const [x,y]=route(i);svg+=txt(x,y-22,i?'B':'A',ink,20)+dot(x,y,5,ink)}
          svg+=mark(route(walk))
        }
      }
      stat=p<25?t('Един тор без ръб','One torus with no boundary'):t('1 цилиндър · 2 гранични окръжности','1 cylinder · 2 boundary circles');
      note=p<25?t('Меридианът обикаля тръбата напряко. Пуснете анимацията. Ще се отдели ли парче?','A meridian runs around the tube. Start cutting. Will a piece come loose?'):
        p<65?t('Раздалечете двата края. Червените окръжности са две копия на един и същ меридиан.','Pull the ends apart. The red circles are two copies of the same meridian.'):
        t('Проследете точката от A до B по тръбата. Тя стига до другия бряг, без да пресича разреза. Опитайте с малка окръжност.','Follow the dot along the tube from A to B. It reaches the opposite bank without crossing the cut. Now try the small circle.');
    }else{
      const at=(x,y,v)=>[x+30*cos(tau*v),y+22*sin(tau*v)];
      const x=199,y=204,q=clamp((p-25)/40),xx=x+245*open,yy=y-70*open-65*sin(pi*q);
      if(p<=25)svg+=cutPath(v=>at(x,y,v));
      else{
        svg+=ellipse(x,y,30,22,redLine,4,'#173f43')+ellipse(xx,yy,30,22,redLine,4,'#8bd2c5');
        if(p>=65){
          svg+=txt(xx,yy-44,t('диск','disc'),teal,18);
          for(const [a,b] of [[x,y],[xx,yy]])svg+=poly(trace(v=>at(a,b,v),0,walk),gold,4)+mark(at(a,b,walk));
        }
      }
      stat=p<25?t('Един тор без ръб','One torus with no boundary'):t('2 части · по 1 гранична окръжност','2 pieces · 1 boundary circle each');
      note=p<25?t('Този път ножицата обикаля малка област върху повърхността. Ще даде ли разрезът отново цилиндър?','This time the scissors go around a small patch of the surface. Will the result still be a cylinder?'):
      t('Отделя се диск. Дръжката остава върху другото парче. Отново има два ръба, но сега няма път по повърхността от единия до другия.','A disc comes off. The other piece keeps its handle. There are still two rims, but no path along the surface connects them.');
    }
    svg+=txt(270,286,p<25?t('По линията на разреза','Along the cut'):p<65?t('Раздалечаване на ръбовете','Pulling the edges apart'):disk?t('По двата отделни ръба','Along the two separate rims'):t('От единия бряг до другия','From one bank to the other'),ink,17);
    return {svg,stat,note,alt:t('Тор с червен разрез. ','A torus with a red cut. ')+stat,
      controls:[choose('mode',t('Разрез','Cut'),[t('Меридиан','Meridian'),t('Малка окръжност','Small circle')]),
        slider('p',t('Разрежете и проследете','Cut and trace'),0,100,1,p+'%',true),
        actions([[t('Преди','Before'),{p:0}],[t('След разреза','After cutting'),{p:65}],[t('До края','Finish'),{p:100}]])]}
  });
  demo(11,'Два разреза на бутилката на Клайн','Two cuts on the Klein bottle',{p:0,mode:0},(s,t)=>{
    const d=s.mode===1,p=s.p,cut=clamp(p/40),r=smooth((p-40)/30),walk=clamp((p-70)/30);
    let svg='',stat,note;
    const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
    const side=(x,y,h)=>arrow(x,y+h,x,y,blue,3.8);
    const twist=(x,y,w,h)=>arrow(x+w,y,x,y,gold,3.8)+arrow(x,y+h,x+w,y+h,gold,3.8);
    const border=(x,y,h,a)=>line(x,y,x,y+h,'white',6)+line(x,y,x,y+h,redLine,3.4,'6 5')+line(x,y,x,y+h*a,redLine,4);
    if(!d){
      const x=82+96*r,y=71,h=140,w=540-2*x,hh=37*r;
      const arc=(j,v)=>[270-w/2*cos(v),y+h*j-hh*sin(v)];
      svg+=rect(x,y,w,h,pale)+ellipse(270,y+h,w/2,hh,'none',0,pale);
      if(r>0){
        svg+=ellipse(270,y,w/2,hh,'none',0,'#def4ef');
        for(const i of [0,1]){
          svg+=poly(trace(v=>arc(i,v),0,pi),redLine,4,'none',i?'6 6':'')+poly(trace(v=>arc(i,v),pi,tau),redLine,4)
        }
        // The blue pair of sides winds to a single vertical seam on the front.
        const sx=x+r*w/2,dy=hh*sqrt(max(0,1-(1-r)**2));
        svg+=line(x,y,x,y+h,teal,2)+line(x+w,y,x+w,y+h,teal,2);
        if(r<1)svg+=side(x+w-r*w/2,y+dy,h);
        svg+=side(sx,y+dy,h)
      }else{
        svg+=side(x,y,h)+side(x+w,y,h)+twist(x,y,w,h);
        for(let i of [0,1]){
          const start=i?x:x+w,end=i?x+w:x,yy=i?y+h:y,xx=start+cut*(end-start);
          svg+=line(start,yy,end,yy,redLine,2.4,'6 5')+line(start,yy,xx,yy,redLine,4.2);
          svg+=txt(270,yy+(i?25:-24),'C',redLine,20);
          if(cut>0)svg+=mark([xx,yy])
        }
        svg+=txt(270,141,'K',teal,30)
      }
      if(p>=70){
        const trc=v=>arc(0,tau*v+1.5*pi);
        svg+=poly(trace(trc,0,walk),gold,4)+mark(trc(walk))+txt(398,69,'C₁',redLine,18)+txt(398,211,'C₂',redLine,18)
      }
      stat=p<40?t('C · един шев с обръщане','C · one reversing seam'):t('C · 1 цилиндър, 2 ръба','C · 1 cylinder, 2 rims');
      note=p<40?t('Двете стрелки по C сочат в противоположни посоки. Двете точки при рязането означават едно и също място. Кои страни остават слепени?','The arrows along C point in opposite directions. As you cut, the two dots represent the same point. Which edges stay joined?'):
        p<70?t('Отваряме шева C. Сините страни остават слепени без обръщане. Вижте как правоъгълникът се навива на тръба.','Open seam C. The blue edges stay joined without a twist. Watch the rectangle roll into a tube.'):
        t('Точката прави цяла обиколка по горния ръб, без да стигне до долния. Двата ръба принадлежат на един цилиндър.','The dot goes all the way around the top rim without reaching the bottom one. Both rims belong to one cylinder.');
    }else{
      const y=70,h=148,W=108,l=54-12*r,x=l+W*(1-r),b=x+2*W+24*r,e=b+W,R=e+W*r;
      // Slide the coordinate seam: the left piece of B reappears to the right of the blue join.
      svg+=rect(l,y,x-l,h,tan)+rect(x,y,2*W,h,pale)+rect(b,y,R-b,h,tan);
      if(r<1)svg+=side(l,y,h);
      svg+=side(e,y,h);
      if(r===0)svg+=twist(l,y,4*W,h);
      else{
        svg+=twist(x,y,2*W,h);
        if(r<1)svg+=line(l,y,x,y,gold,3)+line(l,y+h,x,y+h,gold,3)+line(b,y,R,y,gold,3)+line(b,y+h,R,y+h,gold,3);
        else svg+=twist(b,y,R-b,h)
      }
      if(r<.70)svg+=txt((l+x)/2,144,'B',gold,22);
      svg+=txt(x+W,144,'A',teal,24)+txt(b+W/2,144,'B',gold,22);
      if(r>.3)svg+=txt((e+R)/2,144,'B',gold,22);
      const f=clamp(cut*2),g=clamp(cut*2-1);
      svg+=border(x,y,h,f)+border(x+2*W,y,h,g);
      if(r>0)svg+=border(b,y,h,1)+border(R,y,h,1);
      if(r===0){
        for(const i of [0,1]){
          const xx=x+2*W*i;
          svg+=txt(xx,y-23,i?'P':'Q',ink,18)+txt(xx,y+h+24,i?'Q':'P',ink,18);
          svg+=txt(xx+22*(1-2*i),144,'D',redLine,17);
        }
        svg+=mark([cut<.5?x:x+2*W,y+h*(cut<.5?f:g)])
      }
      if(p>=70){
        for(const z of [x,b]){
          const a=clamp(walk*2),q=clamp(walk*2-1);
          svg+=line(z,y,z,y+h*a,ink,4)+line(z+2*W,y,z+2*W,y+h*q,ink,4)+mark([walk<.5?z:z+2*W,y+h*(walk<.5?a:q)]);
          svg+=txt(z+W,y-24,t('лента на Мьобиус','Möbius band'),ink,17)
        }
      }
      stat=p<40?t('D · два отрязъка, една окръжност','D · two segments, one circle'):t('D · 2 ленти на Мьобиус, по 1 ръб','D · 2 Möbius bands, 1 rim each');
      note=p<40?t('Тръгнете от Q надолу до P. Продължете от другото P до Q. Буквите съвпадат по двойки заради обръщането.','Start at Q and go down to P. Continue from the other P to Q. The reversing seam matches identical letters.'):
        p<70?t('Средната ивица A се отделя. Преместваме лявата част на B до дясната: сините им страни са слепени през цялото време.','The central strip A separates. Move the left part of B beside the right part: their blue edges have been joined all along.'):
        t('Във всяка лента горната и долната страна са слепени с обръщане. Затова точката се прехвърля от единия червен отрязък на другия. Заедно те образуват един ръб.','In each band the top and bottom are joined with a reversal. The dot therefore passes from one red segment to the other. Together they form a single rim.');
    }
    svg+=txt(270,284,p<40?t('Съединете стрелките с еднакъв цвят','Match arrows of the same colour'):p<70?t('Кои страни остават слепени?','Which sides stay joined?'):t('Проследете ръба','Trace the rim'),ink,17);
    return {svg,stat,note,alt:t('Правоъгълен модел на бутилката на Клайн. ','Rectangle model of the Klein bottle. ')+stat,
      controls:[choose('mode',t('Разрез','Cut'),[t('C · по шева','C · along the seam'),t('D · два отрязъка','D · two segments')]),
        slider('p',t('Разрежете и проследете','Cut and trace'),0,100,1,p+'%',true),
        actions([[t('Преди','Before'),{p:0}],[t('След разреза','After cutting'),{p:70}],[t('До края','Finish'),{p:100}]])]}
  });
}

{
 // Orthographic view: x points towards the observer, z towards the north pole.
 function globe(id,cx,cy,r){
  const u=.32, v=sqrt(1-u*u);
  const project=(a,b)=>[cx+r*sin(a)*cos(b),cy+r*(u*cos(a)*cos(b)-v*sin(b)),v*cos(a)*cos(b)+u*sin(b)];
  function trace(f,front,back,w=1.2,n=100){
   let last=f(0),d=['',''],old=-1;
   for(let j=1;j<=n;j++){
    const p=f(j/n),k=p[2]+last[2]<0?1:0;
    if(k!==old)d[k]+='M'+last[0].toFixed(2)+' '+last[1].toFixed(2);
    d[k]+='L'+p[0].toFixed(2)+' '+p[1].toFixed(2);
    old=k;last=p;
   }
   return (back&&d[1]?path(d[1],back,w,'none','4 5'):'')+(d[0]?path(d[0],front,w):'')
  }
  const image=`<defs><radialGradient id="globe${id}" cx="31%" cy="24%" r="80%"><stop stop-color="#fcfffe"/><stop offset=".58" stop-color="#d6ede9"/><stop offset="1" stop-color="#90c5c2"/></radialGradient></defs>`+
   ellipse(cx,cy,r,r,teal,1.8,'url(#globe'+id+')')+
   seq(12,j=>trace(q=>project(j*pi/6,pi*(q-.5)),'#9cc9c6',null,1,44))+
   seq(5,j=>trace(q=>project(tau*q,(j-2)*pi/6),'#9cc9c6',null,1));
  return {project,trace,image}
 }
 function littleAnt(x,y,turn,scale,hidden=false){
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})" opacity="${hidden ? .55 : 1}" stroke-linecap="round" stroke-linejoin="round">`+
   ellipse(0,0,16,13,'white',1,'#ffffffea')+
   seq(2,k=>`<g transform="scale(1 ${k?1:-1})">`+
    path('M-3 1L-7 6L-12 8 M0 2L0 8L-3 10 M3 1L7 6L11 7 M10 1L13 3L15 6',ink,1.65)+'</g>')+
   ellipse(-7,0,5.7,4.2,ink,1.1,ink)+dot(1,0,3.8,red,ink,1)+dot(8,0,3.9,ink,ink,1)+dot(9,-1,1,'white','none',0)+'</g>'
 }
 demo(2,'Мравката и ръбът','The ant and the edge',{mode:0,p:30},(s,t)=>{
  const flat=s.mode===2, side=s.mode===1, edge=flat&&s.p>=50;
  const cx=136,cy=154,r=106,x=406,y=154,d=83;
  const a=(s.p-(side?50:0))*pi/100;
  const silhouette=!flat&&(side?s.p===0||s.p===100:s.p===50);
  const rear=!flat&&!side&&s.p>50;
  let svg=txt(cx,22,flat?t('Плосък диск','Flat disc'):t('Сфера','Sphere'))+
   txt(x,22,t('Около мравката','Around the ant'))+line(270,42,270,265,'#cedfda',1.25);
  if(flat){
   const b=cx+r*min(s.p/50,1);
   svg+=ellipse(cx,cy,r,r,red,3.7,'#f8e9d4')+
    ellipse(cx,cy,r*.67,r*.67,'#e4cda9',1.4)+ellipse(cx,cy,r*.33,r*.33,'#e4cda9',1.4)+
    line(cx,cy,cx+r,cy,gold,2,'4 5')+line(cx,cy,b,cy,red,4)+dot(cx,cy,4,gold)+littleAnt(b,cy,0,.98);
  }else{
   const {image,project,trace}=globe(2,cx,cy,r),[ax,ay]=project(a,0);
   const from=side?-pi/2:0;
   svg+=image+trace(q=>project(q*tau,0),teal,'#689c9f',2.2)+
    trace(q=>project(from+(a-from)*q,0),red,red,4.1)+dot(...project(from,0).slice(0,2),5.5,red)+
    littleAnt(ax,ay,atan2(-.32*sin(a),cos(a))*180/pi,.98,rear);
  }
  // The straight part of the half-disc belongs to the chart; the dashed arc does not.
  svg+=edge ? path(`M${x} ${y-d}a${d} ${d} 0 0 0 0 ${2*d}`,gold,2,'#f8e9d4','5 5')+
    line(x,y-d,x,y+d,red,4)+line(x+37,y-8,x+53,y+8,red,3)+line(x+37,y+8,x+53,y-8,red,3)
   :ellipse(x,y,d,d,flat?gold:teal,2,flat?'#f8e9d4':'#d6ede9','5 5');
  svg+=seq(edge?3:4,j=>{
   const a=(j+1)*pi/2;
   return arrow(...pt(x,y,27,a),...pt(x,y,65,a),ink,2.4)
  })+littleAnt(x,y,0,1.36);
  const state=edge?t('Истински ръб','Real edge'):flat?t('Вътрешна точка','Interior point'):silhouette?t('На очертанието','On the outline'):rear?t('Отзад','Behind the sphere'):t('Отпред','In front');
  const local=edge?t('Полудиск','Half-disc'):t('Цял диск','Full disc');
  svg+=txt(cx,286,state,edge?red:ink,17)+txt(x,286,local,edge?red:teal,17);
  return {svg,alt:state+'. '+t('Местен модел: ','Local model: ')+local+'.',
   controls:[choose('mode',t('Изглед','View'),[t('Сфера отпред','Front view'),t('Сфера отстрани','Side view'),t('Диск','Disc')]),
    slider('p',t('Зададени стъпки','Steps requested'),0,100,1,s.p+'',true),
    actions([[t('До очертанието','To the outline'),{mode:0,p:50}],[t('Още 20 стъпки','20 more steps'),{p:min(100,s.p+20)},s.p>80],[t('До ръба на диска','To the disc edge'),{mode:2,p:50}]])],
   stat:t('Изминати стъпки: ','Steps taken: ')+(edge?50:s.p)+' · '+state.toLowerCase(),
   note:edge?t('Мравката спира на стъпка 50. Може да тръгне в двете посоки по ръба или навътре, но отвъд ръба няма повърхност.','The ant stops at step 50. It can follow the edge in either direction or turn back inwards. Beyond the rim there is no surface.'):
    flat?t('Задайте повече от 50 стъпки. Колко от тях може да направи мравката, без да напуска диска?','Ask the ant to take more than 50 steps forward. How many can it take without leaving the disc?'):
    side?t('Само гледната точка се промени. На стъпка 50 същата мравка се вижда отпред. Около нея пак има място във всички посоки.','Only the viewpoint changed. At step 50 the ant is on the near side. It still has room in every direction.'):
    silhouette?t('Погледнете сферата отстрани, без да местите мравката. После я оставете да направи още 20 стъпки. На диска ще успее ли?','Switch to the side view without moving the ant. Then try 20 more steps. Could it do that on the disc?'):
    rear?t('Пунктирът показва скритата част от пътя. Мравката продължава по сферата. Вижте я отстрани.','The dashed trail is hidden behind the sphere. The ant keeps walking. Try the side view.'):
    t('Стигнете до очертанието на стъпка 50. Вдясно виждате отблизо накъде може да тръгне мравката.','Reach the outline at step 50. The close-up on the right shows which way the ant can go.')
  }
 });
 demo(79,'Две стрелки, една точка','Two arrows, one point',{alpha:0,phi:45,theta:60},(s,t)=>{
  const a=s.alpha*pi/180, f=s.phi*pi/180, h=s.theta*pi/180;
  const rz=cos(h/2),rw=sin(h/2),pole=!s.theta||s.theta===180;
  function complex(y,name,col,length,arg,angle){
   const x=88,r=54,rad=r*length,[ex,ey]=pt(x,y,rad,arg);
   let diagram=ellipse(x,y,r,r,'#acc4c4',1.5,'white')+
    line(x-r-6,y,x+r+6,y,'#b7cacc',1.3)+line(x,y-r-6,x,y+r+6,'#b7cacc',1.3)+
    txt(18,y,name,col,21)+txt(161,y-14,'|'+name+'| = '+fmt(length),ink,16,'start')+
    txt(161,y+14,length<1e-8?t('без ъгъл','no angle'):(angle%360)+'°',col,18,'start');
   if(rad>1e-6)diagram+=ellipse(x,y,rad,rad,col,1.65,'none','4 4')+
    (rad>15?arrow(x,y,ex,ey,col,3):line(x,y,ex,ey,col,3));
   return diagram+dot(x,y,3,ink,'white',1)+dot(ex,ey,rad>15?3.5:3,col,'white',1);
  }
  const x=411,y=151,r=102,{project,trace,image}=globe(79,x,y,r);
  const [px,py,depth]=project(f,pi/2-h);
  const vals=[sin(h)*cos(f),sin(h)*sin(f),cos(h)].map(v=>fmt(abs(v)<1e-9?0:v,2));
  let svg=complex(82,'z',teal,rz,a,s.alpha)+complex(228,'w',blue,rw,a+f,s.alpha+s.phi)+
   line(33,155,242,155,'#d7e4e3',1.3)+txt(274,134,'h',ink,20)+arrow(249,155,298,155,ink,2.4)+
   txt(x,21,'h(z, w) ∈ S²',ink,18)+image;
  if(!pole)svg+=trace(q=>project(q*tau,pi/2-h),gold,gold,2.4);
  svg+=line(x,y,px,py,ink,1.7,depth<0?'4 4':'')+dot(x,y,3.5,ink)+
    dot(px,py,9,'white',red,2.5)+dot(px,py,5,depth<-.00001?'white':red,red,1.4)+
    txt(x,284,depth<-.00001?t('Отзад','Far side'):depth>.00001?t('Отпред','Near side'):t('На очертанието','On the outline'),red,17);
  return {svg,alt:t('Стрелките z и w се проектират в точката ','The arrows z and w map to the point ')+vals.join('; ')+t(' върху сферата.',' on the sphere.'),
   controls:[slider('alpha',t('Завъртете и двете · α','Rotate both · α'),0,360,1,s.alpha+'°',true),
    slider('phi',t('Завъртете само w · φ','Rotate w alone · φ'),0,360,1,s.phi+'°',true),
    slider('theta',t('Ъгъл от северния полюс · θ','Angle from the north pole · θ'),0,180,1,s.theta+'°',false)],
   stat:'h(z, w) ≈ ('+vals.join('; ')+')',
   note:pole?(s.theta===0?t('На северния полюс w = 0.','At the north pole w = 0.'):t('На южния полюс z = 0.','At the south pole z = 0.'))+t(' Нулевата стрелка няма посока. Дори да завъртите другата, образът остава на полюса.',' A zero arrow has no direction. Even if you rotate the other arrow, the image stays at the pole.'):
    t('Завъртете двете стрелки заедно, после само w. Общият ъгъл α се съкращава в произведението z̄w. От разликата на ъглите φ зависи къде върху златистата окръжност ще попаднете.','Rotate both arrows together, then just w. The common angle α cancels in the product z̄w. The angle difference φ tells you where you land on the gold circle.')
  }
 });
}

demo(7,'Проекция от северния полюс','Projection from the north pole',{a:120},(s,t)=>{
 const x=141,y=151,R=103,a=s.a*pi/180, north=s.a===180, south=s.a===0;
 // Angle measured from the south pole in a meridian half-plane.
 const px=x+R*sin(a),py=y+R*cos(a),u=north?null:Math.tan(a/2);
 const end=515, reach=(end-x)/R;
 let svg=`<defs><radialGradient id="s7ball" cx="32%" cy="24%" r="80%"><stop stop-color="#f6fffe"/><stop offset="1" stop-color="#c5e5e0"/></radialGradient></defs>`+
  ellipse(x,y,R,R,teal,2.4,'url(#s7ball)')+line(x,y-R,x,y+R,soft,1.8,'5 4');
 for(const k of [1,2]){
   const yy=y+(k-1)*R,col=k===1?blue:teal,visible=!north&&k*u<=reach;
   svg+=line(14,yy,end,yy,col,2.4)+seq(5,j=>line(x+(j-1)*R,yy-5,x+(j-1)*R,yy+5,col,1.8))+
    txt(5,yy-22,k===1?'z = 0':'z = −1',col,16,'start')+
    txt(517,yy+22,north?'—':(k===1?'|u|':'|2u|')+(south||s.a===90?' = ':' ≈ ')+fmt(k*u,2)+(visible?'':'  →'),col,18,'end');
 }
 if(!north){
   const beyond=2*u>reach;
   svg+=(beyond?arrow(x,y-R,end,y-R+(end-x)/u,ink,2.6):line(x,y-R,x+2*u*R,y+R,ink,2.6));
   svg+=dot(px,py,8,red,'#fff',1.8);
   for(const k of [1,2])if(k*u<=reach)svg+=dot(x+k*u*R,y+(k-1)*R,5,k===1?blue:teal,'white',1.5);
   const xl=px-23*cos(a/2), yl=py+23*sin(a/2);
   svg+=dot(xl,yl,11.5,'white','none',0)+txt(xl,yl,'P',red,17);
 }
 svg+=dot(x,y-R,6,'#f8faf8',north?red:ink,2.4)+txt(x,y-R-22,north?'P = N':'N',north?red:ink,18)+txt(x,y+R+23,'S',ink,18);
 if(!south)svg+=dot(x,y+R,4,ink);
 const stat=north?t('В N проекцията не е определена.','The projection is undefined at N.'):
   south?t('И двете проекции са на оста.','Both projections lie on the axis.'):
   t('Разстоянието до оста се удвоява.','The distance to the axis doubles.');
 const note=north?t('От N през самата N не можем да прекараме единствена права. Върнете плъзгача съвсем малко и вижте колко далеч е образът.',
   'N alone does not determine a line. Move back just one degree and see how far away the image is.'):
   south?t('Правата NS съвпада с оста. Тя пресича първата равнина в центъра на сферата, а втората в S.',
   'The line NS is the axis. It meets the first plane at the centre of the sphere and the second at S.'):
   s.a===90?t('На екватора P съвпада с първия си образ. Продължете по правата от N през P: на втората равнина сте на две единици от оста.',
   'On the equator, P coincides with its first image. Continue along the line from N through P: on the second plane you are two units from the axis.'):
   2*u>reach?t('Стрелката показва накъде продължава правата извън чертежа. Колкото повече P наближава N, толкова по-далеч се отместват двата образа. Няма най-голямо разстояние.',
   'The arrow continues beyond the diagram. The closer P gets to N, the farther away both images move. There is no largest distance.'):
   t('Гледате сечение през полюсите. Проследете правата от N през P. До втората равнина слизате два пъти по-ниско, затова се отмествате и два пъти по-далеч встрани.',
   'This is a slice through the poles. Follow the line from N through P. The second plane is twice as far down, so you move twice as far sideways.');
 return {svg,alt:t('Сечение на сферата и проекции от N върху две успоредни равнини.','A sphere in cross-section with projections from N onto two parallel planes.')+
   (north?'':` |u| ≈ ${fmt(u)}, |2u| ≈ ${fmt(2*u)}.`),stat,note,
   controls:[slider('a',t('Ъгъл от южния полюс','Angle from the south pole'),0,180,1,s.a+'°',true),
     actions([[t('Южен полюс','South pole'),{a:0}],[t('Екватор','Equator'),{a:90}],[t('До N','Near N'),{a:170}]])]};
});
demo(12,'Затворете сферата','Close the sphere',{p:0,mode:0},(s,t)=>{
 const del=!!s.mode, end=s.p===100, r=92, cy=145, a=s.p*pi/100, c=sin(.44*a), h=cos(.44*a);
 // Project the cap of angular radius a. Scale the early caps so the flat limit is the original disc.
 const R=a?r/(a<pi/2?sin(a):1):r;
 const H=(1-cos(a))*R*c, yn=cy-H/2, yc=yn+R*c;
 const circle=(q)=>a?[R*sin(q*a),yn+R*c*(1-cos(q*a))]:[r*q,cy];
 const ball='url(#s12fill)', warm='#af570a';
 let svg=`<defs><radialGradient id="s12fill" cx="32%" cy="25%" r="80%"><stop stop-color="#f8ffff"/><stop offset=".65" stop-color="#d5efea"/><stop offset="1" stop-color="#9ad0c5"/></radialGradient></defs>`;
 function surface(x,original){
   const [rx,ry]=original?[r,cy]:circle(1),height=original?1:h;
   const gap=!original&&del, final=!original&&end;
   let g='';
   // The projected silhouette is the visible part of the rim joined to the apparent horizon.
   if(original||cos(a)>=c)g+=ellipse(x,ry,rx,rx*height,'none',0,ball);
   else if(cos(a)<=-c)g+=ellipse(x,yc,R,R,teal,1.9,ball);
   else {
     const dy=-R*cos(a)/c, dx=sqrt(max(0,R*R-dy*dy)), right=(x+dx)+' '+(yc+dy), left=(x-dx)+' '+(yc+dy);
     const horizon='M'+left+' A'+R+' '+R+' 0 '+(dy>0?1:0)+' 1 '+right;
     g+=path(horizon+' A'+rx+' '+rx*height+' 0 '+(dy<0?1:0)+' 1 '+left+' Z','none',0,ball)+path(horizon,teal,1.9);
   }
   const at=(q,θ)=>{
     const [w,y]=original?[q*r,cy]:circle(q);
     return [x+w*cos(θ), y+height*w*sin(θ)];
   };
   const front=(q,θ)=>original||cos(a*q)*h+c*sin(a*q)*sin(θ)>=0;
   // Dashed arcs show portions on the far side of the cap.
   function curve(fn,colour,width,hidden=false){
     let out='',pts=[],seen;
     const flush=()=>{if(pts.length>1)out+=poly(pts,colour,seen?width:width*.76,'none',hidden?'4 5':seen?'':'4 6')};
     for(let j=0;j<=60;j++){
       const [q,θ]=fn(j/60),v=front(q,θ),xy=at(q,θ);
       if(seen!==v&&pts.length){pts.push(xy);flush();pts=[]}
       pts.push(xy);seen=v;
     }
     flush();return out;
   }
   g+=seq(8,i=>curve(q=>[q,(i+.5)*pi/4],'#6baba7',1.1));
   for(const q of [.25,.75,.5])g+=curve(f=>[q,f*tau],q===.5?blue:'#7bafaf',q===.5?2.7:1.2);
   if(!final)g+=curve(f=>[1,f*tau],gap?'#906d50':warm,gap?2.3:3.3,gap);
   g+=dot(x,original?cy:yn,4.7,ink);
   if(final){
     g+=dot(x,ry,6.6,gap?'#f8faf8':warm,gap?warm:'white',2.2)+txt(x,ry+22,gap?t('S липсва','S missing'):'A = B = S',warm,16);
   } else if(!gap){
     for(const side of [-1,1]){
       const X=x+side*rx;
       g+=dot(X,ry,6,warm,'white',1.8)+'<g stroke="#f8faf8" stroke-width="4" paint-order="stroke">'+txt(X+side*15,ry,side<0?'A':'B',warm,17)+'</g>';
     }
   }
   return g;
 }
 svg+=surface(123,true)+surface(414,false)+arrow(248,cy,289,cy,ink,2.6)+
   txt(123,287,t('Затворен диск','Closed disc'),ink,18)+
   txt(414,287,end?(del?'S² ∖ {S}':'S²'):del?t('Без ръба','Rim excluded'):s.p===50?t('Полусфера','Hemisphere'):t('С ръба','Rim included'),teal,18);
 const stat=del?t('Точките A и B са премахнати.','Neither A nor B remains.'):end?t('Целият ръб става една точка.','The whole rim becomes one point.'):t('A и B още са различни.','A and B are still distinct.');
 const note=end?(del?t('Без ръба на диска няма точка, която да попадне в южния полюс S. Получавате сфера без една точка, хомеоморфна на равнината.',
  'Without the rim, no point maps to the south pole S. You get a sphere minus one point, homeomorphic to the plane.'):
  t('Всеки радиус стана меридиан от северния до южния полюс. Синята окръжност стана екватор. Само точките от оранжевия ръб се сляха в една.',
  'Each radius became a meridian from the north pole to the south pole. The blue circle became the equator. Only points on the orange rim merged.')):
  del?t('Пунктирът по края показва къде е бил ръбът. Точките му вече ги няма. Довършете огъването и вижте какво ще липсва на сферата.',
    'Dashes mark where the rim used to be. Its points are gone. Finish bending the disc and see what the sphere will lack.'):
  s.p===50?t('Ръбът сега е екваторът на полусферата. Продължете да огъвате диска и вижте как A и B се приближават.',
    'The rim is now the equator of the hemisphere. Keep bending the disc and watch A and B approach each other.'):
  t('Проследете A и B върху оранжевия ръб. Огънете диска, докато отворът се затвори. Какво става със синята окръжност на половината радиус?',
    'Follow A and B on the orange rim. Bend the disc until the opening closes. What happens to the blue circle at half the radius?');
 return {svg,stat,note,alt:t('Диск и огънатият му образ. ','A disc and its bent image. ')+stat,
  controls:[choose('mode',t('Какво да направим с ръба?','What shall we do with the rim?'),[t('Свийте ръба','Collapse the rim'),t('Премахнете ръба','Remove the rim')]),
    slider('p',t('Огъване','Bending'),0,100,1,s.p+'%',true),
    actions([[t('Диск','Disc'),{p:0}],[t('Полусфера','Hemisphere'),{p:50}],[t('Резултат','Result'),{p:100}]])]};
});

// The dial, the lifted angle and the sampled path.
demo(27,'Какво пропуска снимката?','What does a photograph miss?',{p:0,mode:0},(s,t)=>{
  const u=s.p/100, d=[-1,1,0][s.mode], v=min(2,u)+d*max(0,u-2);
  const x=119,y=141,c=u>2?(d<0?red:d>0?teal:ink):teal;
  const hand=(r,a)=>pt(x,y,r,pi/2-tau*a), X=q=>285+72*q, Y=q=>224-54*q;
  const val=q=>min(2,q)+d*max(0,q-2);
  let svg=txt(x,21,t('Циферблат','Clock face'))+txt(388,21,t('Обороти със знак','Signed turns'))+
    ellipse(x,y,99,99,soft,1.5,'white')+
    seq(60,i=>line(...hand(i%5?92:86,i/60),...hand(96,i/60),i%5?soft:ink,i%5?1.2:2.4))+
    seq(12,i=>txt(...hand(73,i/12),i||12,ink,17))+
    line(x,y,...hand(60,0),soft,1.6,'4 4')+
    arrow(...hand(-12,v),...hand(60,v),c,4)+dot(x,y,6,ink)+
    seq(4,i=>line(285,Y(i),506,Y(i),soft,1,'4 5')+txt(267,Y(i),i,ink,16))+
    seq(4,i=>line(X(i),Y(3),X(i),Y(0),soft,1,'4 5')+txt(X(i),244,i,ink,16))+
    line(285,Y(3),285,Y(0),ink,1.6)+line(285,Y(0),510,Y(0),ink,1.6)+
    seq(3,i=>{
      const q=min(i+1,u);
      return (q>i?line(X(i),Y(val(i)),X(q),Y(val(q)),i===2?c:teal,4.5):'')+
        (u>=i?dot(X(i),Y(val(i)),4,teal):'');
    })+
    line(X(u),Y(v),X(u),224,c,2,'4 4')+dot(X(u),Y(v),7,c)+
    txt(x,277,t('Ъгъл: ','Angle: ')+fmt((round(v*100)%100)*3.6,1)+'°',c,18)+
    txt(389,277,t('Време t','Time t'),ink,17);
  let note=u===0?t('Пуснете часовника. За единица време стрелката прави един оборот. Броим въртенето по часовниковата стрелка със знак плюс.','Start the clock. Each turn takes one time unit. We count clockwise turns as positive.'):
    u<2?t('Сравнете t = 0 и t = 1. Стрелката е на едно и също място, но графиката помни първия оборот.','Compare t = 0 and t = 1. The hand is in the same place, but the graph remembers the first turn.'):
    u===2?t('Отново сме на 12. Изберете какво да стане през последната единица време. Как ще завърши графиката?','Back at 12. Choose what happens in the last time unit. Where will the graph end?'):
    d<0?t('При връщането графиката слиза. В края стрелката е изминала три обиколки, но е натрупала само един оборот: 2 − 1 = 1.','The graph falls as the hand turns back. In the end it has travelled three laps but gained just one turn: 2 − 1 = 1.'):
    d>0?t('Три оборота напред дават същата крайна снимка като два напред и един назад. Сравнете височината на графиката при t = 3.','Three forward turns end at the same clock reading as two forward and one back. Compare the graph heights at t = 3.'):
    t('Стрелката остава на 12, а графиката е хоризонтална. Сменете последното движение и сравнете трите крайни снимки.','The hand stays at 12 and the graph is flat. Change the final motion and compare the three final photographs.');
  return {svg,alt:t('Стрелка на часовник и графика на натрупаните обороти.','Clock hand and graph of accumulated turns.'),
    controls:[slider('p',t('Време','Time'),0,300,1,'t = '+fmt(u),true),
      choose('mode',t('След t = 2','After t = 2'),[t('Назад','Backwards'),t('Напред','Forwards'),t('Стоп','Stop')]),
      actions([0,1,2,3].map(i=>['t = '+i,{p:i*100}]))],
    stat:t('Общо обиколки: ','Distance in turns: ')+fmt(min(2,u)+abs(d)*max(0,u-2))+t(' · Със знак: ',' · Net turns: ')+fmt(v),note};
});

demo(48,'Два корена си разменят местата','Two roots trade places',{p:0,mode:0},(s,t)=>{
  const a=s.p*pi/180, b=a/2+s.mode*pi, y=141,r=79;
  const axis=x=>line(x-102,y,x+102,y,soft,1.5)+line(x,y-99,x,y+99,soft,1.5)+
    ellipse(x,y,r,r,soft,2)+txt(x-100,y-15,'−1',ink,16)+txt(x+98,y-15,'1',ink,16)+
    txt(x+15,y-91,'i',ink,16)+txt(x+16,y+94,'−i',ink,16)+dot(x,y,3,ink);
  const trace=(x,start,angle,c)=>angle===0?'':poly(Array.from({length:101},(_,i)=>pt(x,y,r,start+min(angle,tau)*i/100)),c,4);
  const z=pt(126,y,r,a),w=pt(414,y,r,b),other=pt(414,y,r,b+pi);
  const roots=['1','i','−1','−i'], a0=s.mode*pi;
  let svg=txt(126,21,t('Числото z','Number z'),blue,18)+txt(414,21,t('Корените на z','Roots of z'),ink,18)+
    axis(126)+axis(414)+trace(126,0,a,blue)+trace(414,a0,a/2,teal)+trace(414,a0+pi,a/2,gold)+
    arrow(126,y,...z,blue,3)+dot(...z,7,blue)+
    line(414,y,...other,gold,2.7,'6 4')+dot(...other,6,gold)+
    arrow(414,y,...w,teal,3.5)+dot(...w,8,teal)+
    txt(270,119,'w² = z',ink,17)+arrow(296,141,244,141,ink,2.5)+
    txt(126,263,'θ = '+s.p+'°',blue,18)+txt(414,263,'φ = '+(s.p/2+s.mode*180)+'°',teal,18)+
    dot(75,292,6,teal)+txt(88,292,t('следеният корен w','tracked root w'),ink,16,'start')+
    dot(289,292,6,gold)+txt(302,292,t('другият корен −w','other root −w'),ink,16,'start');
  const stat=s.p%180===0?'z = '+roots[(s.p/90)%4]+'  ·  w = '+roots[(s.p/180+s.mode*2)%4]+'  ·  −w = '+roots[(s.p/180+s.mode*2+2)%4]:
    t('Завъртане на z: ','Rotation of z: ')+s.p+'°'+t(' · на w: ',' · of w: ')+s.p/2+'°';
  const note=s.p===0?t('Следете плътната зелена стрелка. Когато повдигнем корена на квадрат, ъгълът му се удвоява. Колко ще се завърти стрелката за един оборот на z?','Follow the solid green arrow. Squaring a root doubles its angle. How far will the arrow turn in one full trip of z?'):
    s.p===360?t('Числото отново е 1, но двата корена са си разменили местата. Без скок не можем да се върнем към началния корен само за една обиколка.','The number is 1 again, but the roots have traded places. We cannot get back to the starting root in one lap without a jump.'):
    s.p===720?t('Едва след два оборота на z следеният корен се връща в началото. Сменете началния корен и повторете опита.','Only after two turns of z does the tracked root return to its start. Switch the initial root and repeat.'):
    t('Двата корена са в противоположни краища на един диаметър. При всяко завъртане на z с ъгъл θ всеки корен се завърта с θ/2.','The two roots lie at opposite ends of a diameter. Whenever z turns through an angle θ, each root turns through θ/2.');
  return {svg,alt:t('Единичната окръжност и двата квадратни корена на движещото се число.','A number on the unit circle and its two moving square roots.'),
    controls:[slider('p',t('Завъртане на z','Rotation of z'),0,720,2,s.p+'°',true),
      choose('mode',t('Начален корен','Initial root'),['+1','−1']),
      actions([0,180,360,540,720].map(p=>[p+'°',{p}]))],stat,note};
});

demo(248,'Между два кадъра','Between snapshots',{p:0,mode:0},(s,t)=>{
  const a=pi*s.p/180, times=s.mode?[0,45,90,180,270]:[0,90,180,270];
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const time=p=>{const g=gcd(p,180);return p===0?'0':(p===g?'':String(p/g))+'π'+(g===180?'':'/'+180/g)};
  const dial=(x,k,c,label)=>{
    const y=95,hand=pt(x,y,57,k*a);
    return txt(x,18,label,c,18)+ellipse(x,y,61,61,soft,1.5,'white')+
      seq(12,i=>line(...pt(x,y,i%3===0?50:55,i*pi/6),...pt(x,y,59,i*pi/6),i%3===0?ink:soft,1.5))+
      arrow(x,y,...hand,c,3)+dot(...hand,6,c)+dot(x,y,4,ink)+
      txt(x,178,k*s.p+'°',c,17);
  };
  let svg=dial(132,1,teal,t('Един оборот','One turn'))+dial(408,5,gold,t('Пет оборота','Five turns'))+
    txt(270,76,'t',ink,17)+txt(270,102,time(s.p),ink,20)+
    line(20,196,520,196,soft,1);
  svg+=times.map((p,i)=>{
    const x=270+(i-(times.length-1)/2)*(s.mode?102:125),y=242;
    const c=p===45?red:ink,active=p===s.p;
    const z=pt(x,y,24,pi*p/180),w=pt(x,y,24,pi*5*p/180);
    return (active?ellipse(x,y,35,35,c,2,'#e4f2ee'):'')+ellipse(x,y,26,26,soft,1.5,'white')+
      line(x,y,...z,teal,4)+line(x,y,...w,gold,2,'3 3')+dot(x,y,3,ink)+dot(...z,7,teal, 'white',1)+
      dot(...w,4,gold,'white',1)+txt(x,292,time(p),c,17);
  }).join('');
  const note=s.mode?t('На допълнителния кадър при t = π/4 бързата стрелка е изпреварила бавната с половин оборот. За да видите разликата, натиснете π/4.','At the extra snapshot t = π/4 the faster hand is half a turn ahead. Select π/4 to see the difference.'):
    t('На всеки от четирите кадъра двете точки съвпадат. Между два поредни кадъра бързата стрелка прави цял оборот повече. Добавете кадър при π/4.','The two dots overlap in all four snapshots. Between consecutive frames the faster hand makes one extra full turn. Add a frame at π/4.');
  return {svg,alt:t('Две стрелки се движат с различни скорости. Отдолу са снимките на двете стрелки, наложени една върху друга.','Two hands at different speeds, with snapshots of their positions superimposed below.'),
    controls:[slider('p',t('Време','Time'),0,360,1,'t = '+time(s.p),true),
      choose('mode',t('Снимки','Snapshots'),[t('Четири кадъра','Four frames'),t('Още един при π/4','Extra at π/4')]),
      actions(times.map(p=>[time(p),{p}]))],
    stat:t('Съвпадения: 4 от ','Matching frames: 4 of ')+times.length+' · '+t('Преднина: ','Lead: ')+4*s.p+'°',note};
});

demo(20,'Шест деления и безброй стъпки','Six positions, infinitely many steps',{n:1,k:1},(s,t)=>{
  const k=s.k+1, n=s.n, image=i=>((k*i)%6+6)%6, v=image(n);
  const orbit=[...new Set(Array.from({length:6},(_,i)=>image(i)))].sort((a,b)=>a-b);
  const p=orbit.length, K=(p===1?'':p)+'ℤ', I='{'+orbit.join(', ')+'}';
  const num=i=>String(i).replace('-','−'), dial=(i,r)=>pt(133,117,r,pi/2-i*tau/6);
  const fibre=[n-p,n,n+p];
  const svg=dot(133,117,105,'#fff',soft,1.3)+dot(133,117,93,'#eef5f1','#c4d9d7',1)+
    seq(30,i=>line(...dial(i/5,95),...dial(i/5,i%5?99:103),soft,i%5?1.6:3))+
    (p>1?poly(Array.from({length:p+1},(_,i)=>dial(image(i),77)),teal,1.8,'none','4 5'):'')+
    arrow(133,117,...dial(v,52),gold,5)+dot(133,117,8,gold)+dot(133,117,3,'white',gold,0)+
    seq(6,i=>{
      const [x,y]=dial(i,77), hit=orbit.includes(i);
      return (i===v?dot(x,y,23,'#fff4d8',gold,2.4):'')+
        dot(x,y,17,hit?teal:'#fff',hit?teal:soft,1.7)+txt(x,y,i,hit?'white':'#5f7280',20);
    })+
    line(266,23,266,204,'#cfdddc',1.5)+
    txt(395,30,t('Едно и също деление','Same position'),ink,18)+
    seq(3,i=>{
      const y=70+49*i, selected=i===1;
      return arrow(356,y,445,119+(i-1)*15,selected?gold:soft,selected?3:2)+
        dot(327,y,20,selected?'#fff4d8':'white',selected?gold:soft,selected?2.5:1.6)+
        txt(327,y,num(fibre[i]),ink,18);
    })+
    dot(476,119,25,teal,'#b1d6ce',3)+txt(476,119,v,'white',23)+
    txt(397,208,'f('+num(n)+') = '+v,ink,19)+
    txt(270,241,t('Кои цели числа дават 0?','Which integers give 0?'),blue,17)+
    line(12,276,528,276,soft,2)+
    seq(13,i=>{
      const x=30+i*40,j=i-6, zero=image(j)===0;
      return (j===n?dot(x,276,19,'#fff4d8',gold,2.5):'')+
        dot(x,276,15,zero?blue:'#fff',zero?blue:soft,1.3)+txt(x,276,num(j),zero?'white':ink,16);
    });
  const stat=t('Ядро: ','Kernel: ')+K+'  ·  '+t('Образ: ','Image: ')+I;
  const delta=n+p<=6?p:-p, shift='n '+(delta>0?'+':'−')+' '+p, turns=k*p/6;
  const why=p===1?t('Шест деления са цял оборот. Всяко цяло число праща стрелката в нулата.','Six positions make a full turn. Every integer sends the hand to zero.'):
    t(`Сравнете n и ${shift}. Стрелката сочи ${v} и в двата случая: ${k} × ${p} = ${k*p} деления са ${turns===1?'един цял оборот':turns+' цели оборота'}.`,
      `Compare n and ${shift}. Both give ${v}: ${k} × ${p} = ${k*p} positions make ${turns===1?'one full turn':turns+' full turns'}.`);
  return {svg,stat,
    alt:t(`Стрелката е на ${v}. Числата ${fibre.map(num).join(', ')} дават едно и също деление. `,`The hand points to ${v}. The integers ${fibre.map(num).join(', ')} give the same position. `)+stat,
    controls:[
      choose('k',t('Деления на стъпка','Positions per step'),['1','2','3','4','5','6']),
      slider('n',t('Брой стъпки n','Step count n'),-6,6,1,num(n),true),
      actions([['n − 1',{n:n-1},n<=-6],['n = 0',{n:0}],['n + 1',{n:n+1},n>=6],...(p===1?[]:[[shift,{n:n+delta}]])])
    ],
    note:why+' '+t('Сините числа са ядрото, а зелените деления — образът.','The blue numbers form the kernel; the green positions form the image.')
  };
});

demo(50,'Защо краищата се съкращават?','Why do the endpoints cancel?',{e:1,rev:0,face:0},(s,t)=>{
  const {e,rev,face}=s, V=[[142,45],[40,221],[244,221]];
  const edges=[[0,1],[1,2],rev?[0,2]:[2,0]], label=i=>'ABC'[i];
  const coeff=(i,j)=>i<e?Number(edges[i][1]===j)-Number(edges[i][0]===j):0;
  const sums=V.map((_,j)=>coeff(0,j)+coeff(1,j)+coeff(2,j));
  const signed=x=>x>0?'+'+x:x<0?'−'+(-x):'0', color=x=>x>0?teal:x<0?red:ink;
  const result=e===0?'0':e===1?'B − A':e===2?'C − A':rev?'2C − 2A':'0';
  const chain=edges.slice(0,e).map(([a,b])=>label(a)+label(b)).join(' + ')||'0';
  const svg=path('M142 45 L40 221 L244 221 Z',soft,2,face?'#c7e9dc':'#fff','5 6')+
    (face?txt(142,162,'ABC',teal,24):'')+
    seq(3,i=>{
      const [a,b]=edges[i], [x,y]=V[a], [u,v]=V[b], X=f=>x+f*(u-x), Y=f=>y+f*(v-y);
      return i<e?line(x,y,u,v,blue,4)+arrow(X(.42),Y(.42),X(.61),Y(.61),blue,5):'';
    })+
    seq(3,i=>{
      const [x,y]=V[i],v=sums[i],c=color(v);
      return dot(x,y,20,c,'white',2)+txt(x,y,label(i),'white',20)+
        (v?txt(x+(i===0?43:0),y+(i===0?0:39),signed(v),c,20):'');
    })+
    txt(142,287,t(face?'С лице':'Само рамка',face?'Face included':'Frame only'),ink,18)+
    line(282,22,282,290,'#cfdddc',1.5)+
    txt(326,35,'∂',ink,22)+seq(3,j=>txt(389+54*j,35,label(j),ink,19))+
    line(300,56,523,56,soft,1.5)+
    seq(3,i=>{
      const y=83+44*i,[a,b]=edges[i];
      return txt(326,y,label(a)+label(b),i<e?blue:'#71868f',17)+seq(3,j=>{
        const c=coeff(i,j),x=389+54*j;
        return (c?dot(x,y,18,c>0?'#d7efe5':'#fbe4de','none',0):'')+
          txt(x,y,i<e?signed(c):'·',c?color(c):'#71868f',18);
      });
    })+
    line(300,197,523,197,soft,1.5)+
    txt(326,224,'Σ',ink,21)+seq(3,j=>txt(389+54*j,224,signed(sums[j]),color(sums[j]),20))+
    txt(411,273,'∂c = '+result,ink,21);
  const stat='c = '+chain+'   ·   ∂c = '+result;
  const note=e===0?t('Започнете с AB. При тръгване от върха записвате −1, при пристигане — +1.','Start with AB. Record −1 at the vertex you leave and +1 at the vertex you reach.'):
    e===1?t('От A тръгвате (−1), в B пристигате (+1). Добавете BC и вижте какво става в колоната на B.','You leave A (−1) and reach B (+1). Add BC and watch the B column.'):
    e===2?t('В B веднъж пристигате и веднъж тръгвате. Остават само началото A и краят C.','You enter B once and leave it once. Only the start A and the end C remain.'):
    rev?t('Два ръба тръгват от A и два завършват в C. С цели коефициенти това не е цикъл. Обърнете AC.','Two edges leave A and two enter C. With integer coefficients this is not a cycle. Reverse AC.'):
    face?t('Вече c е границата на лицето ABC. Всеки връх участва с двата знака, затова ∂(∂ABC) = 0.','Now c is the boundary of the face ABC. Each vertex occurs with both signs, so ∂(∂ABC) = 0.'):
    t('Всеки връх се съкращава. Контурът е цикъл, но в рамката няма лице, чиято граница да е той. Добавете лицето.','Every vertex cancels. The outline is a cycle, but the frame has no face whose boundary it could be. Add the face.');
  return {svg,stat,note,
    alt:t(face?'Запълнен триъгълник. ':'Триъгълна рамка. ',face?'Filled triangle. ':'Triangular frame. ')+stat+'. '+note,
    controls:[
      slider('e',t('Ръбове в сумата','Edges in the sum'),0,3,1,e+' / 3',true),
      choose('rev',t('Трети ръб','Third edge'),['C → A','A → C']),
      choose('face',t('Триъгълник','Triangle'),[t('Само рамка','Frame only'),t('С лице','Add face')])
    ]
  };
});

demo(35,'Къде отива центърът?','Where does the centre go?',{shrink:28,axis:32},(s,t)=>{
  const rho=(100-s.shrink)/100, a=s.axis*pi/180, L=125,R=415,Y=152,r=97,u=r*rho,atCentre=rho===0;
  const ray=(cx,rad,i)=>pt(cx,Y,rad,a+i*pi);
  const diam=(cx,rad)=>line(...ray(cx,rad,0),...ray(cx,rad,1),soft,1.8,'5 4');
  const end=(cx,rad,i,hollow=false)=>{
    const col=i?gold:blue;
    return dot(...ray(cx,rad,i),6.5,hollow?'white':col,hollow?col:'white',2.2);
  };
  const arc=(cx,rad)=>{
    if(rad<16)return '';
    const p0=a+pi*.29,p1=p0+.48;
    return path('M'+pt(cx,Y,rad,p0)+' A'+rad+' '+rad+' 0 0 0 '+pt(cx,Y,rad,p1),teal,3)+
      arrow(...pt(cx,Y,rad,p1-.08),...pt(cx,Y,rad,p1),teal,2.4);
  };
  const dist=t('Разстояние','Distance');
  let svg=txt(L,23,t('В диска','In the disc'))+txt(R,23,t('По радиуса до ръба','Out to the rim'))+
    ellipse(L,Y,r,r,soft,2,'#eaf2f4')+
    seq(3,i=>ellipse(L,Y,r*(i+1)/4,r*(i+1)/4,'#c9dade',1,'none','3 5'))+
    diam(L,r)+ellipse(L,Y,u,u,teal,3,'#d6eeea')+arc(L,u)+
    seq(2,i=>{
      const c=i?gold:blue;
      return (r-u>19?arrow(...ray(L,r-3,i),...ray(L,u+8,i),c,2.3):'')+
        (u>=7?end(L,u,i):'');
    })+
    (atCentre?dot(L,Y,6,red):u<7?seq(2,i=>dot(...ray(L,u,i),u*.9,i?gold:blue,'none',0)):dot(L,Y,2,ink,'none',0))+
    txt(L,281,dist+' = '+fmt(2*rho),ink,17)+
    txt(270,130,'R',ink,19)+arrow(239,Y,301,Y,atCentre?red:ink,2.7)+
    ellipse(R,Y,r,r,atCentre?soft:teal,3,'none',atCentre?'6 5':'')+
    (atCentre?txt(R,Y,'R(0) = ?',red,22):diam(R,r)+arc(R,r)+dot(R,Y,2,ink,'none',0))+
    seq(2,i=>end(R,r,i,atCentre))+
    txt(R,281,atCentre?t('Две различни граници','Two distinct limits'):dist+' = 2',atCentre?red:ink,17);
  return {svg,alt:atCentre?t('В центъра двете точки съвпадат. Отворените кръгчета са различните граници на образите им.','At the centre the points coincide. Open circles mark the two distinct limits of their images.'):
    t('Две срещуположни точки се приближават към центъра. Образите им по радиусите остават в двата края на един диаметър.','Two opposite points approach the centre. Projecting along radii keeps their images at opposite ends of a diameter.'),
    controls:[slider('shrink',t('Свиване','Contraction'),0,100,1,s.shrink+'%',true),
      slider('axis',t('Завъртете диаметъра','Rotate the diameter'),0,180,1,s.axis+'°',false),
      actions([[t('На ръба','On the rim'),{shrink:0}],[t('Близо до центъра','Near the centre'),{shrink:96}],[t('В центъра','At the centre'),{shrink:100}]])],
    stat:atCentre?t('Не можем да продължим R непрекъснато в центъра.','No choice of R(0) gives continuity.'):
      t('Радиус: ','Radius: ')+fmt(rho)+t(' · Образът прави един оборот.',' · The image makes one turn.'),
    note:atCentre?
      t('Когато приближаваме центъра от двата края на диаметъра, получаваме различни граници. А защо не помага друг начин на прибиране? Всяка ретракция би превърнала свиването в непрекъсната деформация върху ръба от едно навиване до нула, а при такава деформация навиването се запазва.',
        'Approaching from opposite sides gives different limits for R(0). Why can’t another rule work? Any retraction would turn this contraction into a continuous deformation on the rim from winding one to winding zero, but such deformations preserve winding.'):
      t('От всяка точка x ≠ 0 продължете лъча от центъра до ръба: R(x) = x/|x|. Приближете двете точки до центъра. Ако там имаше непрекъснато продължение, колко близо една до друга щяха да бъдат точките вдясно?',
        'Follow the ray from the centre through each point x ≠ 0 to the rim: R(x) = x/|x|. Move the two points towards the centre. If the map extended continuously there, how close would the points on the right have to get?')};
});

demo(245,'Молив и наблюдател','Tracking the pencil',{observer:0,turn:54},(s,t)=>{
  const b=s.observer/100,theta=s.turn*pi/180,edge=b===1,inside=b<1,closed=s.turn===360,atStart=s.turn===0||closed,hit=edge&&atStart;
  const L=112,R=420,Y=151,r=83,B=L+b*r,[x,y]=pt(L,Y,r,atStart?0:theta);
  // For b>1 measure continuously from the negative real ray. For b=1
  // the one-sided limits at the start and end are +i and -i.
  const phi=edge?pi/2+theta/2:inside?
    (atStart?theta:atan2(sin(theta),cos(theta)-b)+(theta>pi?tau:0)):
    pi+(atStart?0:atan2(-sin(theta),b-cos(theta)));
  const arc=(cx,rad,start,finish,c,w,shade='none')=>{
    const n=max(1,Math.ceil(abs(finish-start)*32)),pts=Array.from({length:n+1},(_,i)=>pt(cx,Y,rad,start+(finish-start)*i/n));
    return poly(shade==='none'?pts:[[cx,Y],...pts,[cx,Y]],c,w,shade);
  };
  const half=inside?pi:Math.asin(1/b),extreme=inside?0:Math.acos(1/b);
  const low=inside?0:edge?pi/2:theta>=extreme?pi-half:phi;
  const high=inside||edge?phi:theta<=pi?pi:theta>=tau-extreme?pi+half:phi;
  const shade=inside?'#e4f3ef':'#f8ebd3';
  const label=hit?t('Няма посока','No direction'): (edge?'φ = ':'Δφ = ')+fmt((phi-(b>1?pi:0))*180/pi,1)+'°';
  let svg=txt(151,23,t('Път на молива','Pencil path'))+txt(R,23,t('Посока от b','Direction from b'))+
    line(306,44,306,255,'#dbe6e7',1.5)+
    ellipse(L,Y,r,r,soft,2.5,'#edf5f5')+line(15,Y,293,Y,soft,1.4)+line(L,Y-r-14,L,Y+r+14,soft,1.4)+
    seq(3,i=>line(L+i*r,Y-5,L+i*r,Y+5,soft,2))+
    (s.turn?arc(L,r,0,theta,teal,4.5):'')+
    (hypot(x-B,y-Y)>23?arrow(B,Y,x,y,gold,2.8):line(B,Y,x,y,gold,2.5))+
    dot(B,Y,8,hit?red:gold,'white',2)+
    '<g transform="translate('+x+' '+y+') rotate(-49)"><path d="M1 0L11 -5H35V5H11Z" fill="#f3cb73" stroke="'+ink+'" stroke-width="1.5"/><path d="M11 -5V5M29 -5V5" stroke="'+ink+'" stroke-width="1.6"/><path d="M1 0L7 -3V3Z" fill="'+ink+'"/></g>'+
    dot(x,y,4.5,hit?red:teal,'white',1.3)+
    txt(151,278,'b = '+fmt(b)+'   ·   t = '+s.turn+'°',ink,18)+
    ellipse(R,Y,r,r,soft,2,'#fff')+
    (inside?ellipse(R,Y,r-1,r-1,'none',0,shade):arc(R,r-1,pi-half,pi+half,'none',0,shade))+
    seq(12,i=>line(...pt(R,Y,r-8,i*tau/12),...pt(R,Y,r-2,i*tau/12),soft,1.6))+
    (s.turn&&high>low?arc(R,r,low,high,teal,5):'')+
    (edge?seq(2,i=>dot(...pt(R,Y,r,pi/2+i*pi),5,'white',teal,2)):'')+
    (hit?txt(R,Y,'?',red,36):arrow(R,Y,...pt(R,Y,r-5,phi),gold,3.8)+dot(...pt(R,Y,r,phi),5,teal)+dot(R,Y,5,ink))+
    txt(R,278,label,hit?red:ink,18);
  return {svg,alt:t('Моливът обикаля единичната окръжност. Стрелката вдясно следи посоката от b към върха му. ','The pencil moves along the unit circle. The arrow on the right tracks the direction from b to the tip. ')+label,
    controls:[slider('turn',t('Ъгъл на молива','Pencil angle'),0,360,1,s.turn+'°',true),
      slider('observer',t('Наблюдател b','Observer b'),0,200,1,fmt(b),false),
      actions([['b = 0',{observer:0,turn:0}],['b = 1',{observer:100,turn:0}],['b = 2',{observer:200,turn:0}]])],
    stat:edge?t('При b = 1 навиването не е определено.','At b = 1 winding is undefined.'):
      closed?t('Навиване след една обиколка: ','Winding after one lap: ')+(inside?'+1':'0'):
      t('Завъртане на посоката: ','Rotation of the direction: ')+fmt((phi-(inside?0:pi))/tau,3)+t(' об.',' turns'),
    note:edge?t('При 0° и 360° моливът е точно в b. Сравнете посоките при 1° и 359°: те са почти противоположни. Затова не можем да свържем краищата непрекъснато.',
       'At 0° and 360° the pencil is at b. Compare the directions at 1° and 359°: they are almost opposite. There is no continuous way to join the ends.'):
      inside?t('Върхът обикаля около вас. Проследете зелената следа вдясно, после преместете b близо до 1. В коя част от обиколката стрелката се върти най-бързо?',
       'The tip goes around you. Follow the green trace on the right, then move b close to 1. Where does the arrow turn fastest?'):
      t('Моливът остава вляво от вас. Стрелката се люлее в оцветения сектор и се връща в началното си положение, без да направи пълен оборот.',
       'The pencil stays to your left. The arrow swings within the shaded sector and returns to its starting direction without making a full turn.')};
});

const visualStates=new Map(), answers=new Map();
// Model IDs are section IDs. Keep the PDF link and the in-map section
// reference together in both the gallery and the learning paths.
function bindModelReading(box,id){
 if(id!==3 && id!==8 && id!==7){
  topbar.querySelector('nav [data-view="section"]').href=sectionLink(id,sec(id).start);
  return;
 }
 const ref=box.closest('.workspace').querySelector('.ref');
 const book=ref.querySelector('.booklink'),chapter=ref.querySelector('.xref');
 function show(section,n=sec(section).start,topic=sec(section)[lang]){
  if(book.title===topic && book.getAttribute('href')===pdf(n))return;
  book.setAttribute('href',pdf(n));
  book.innerHTML=icon('book')+'<span>'+t('Учебник','Textbook')+' · '+page(n)+'</span>'+icon('out',16);
  book.title=topic;
  const destination=sectionLink(section,n);
  chapter.setAttribute('href',destination);
  topbar.querySelector('nav [data-view="section"]').href=destination;
  chapter.textContent='§'+num(section)+' · '+topic;
 }
 if(id===7){
  // Both planes and the limiting case at N are discussed on page 31.
  show(7,31,t('Една права, две проекционни равнини','One line, two projection planes'));
  return;
 }
 if(id===8){
  function equator(){
   const mode=visualStates.get(id).mode;
   if(mode===1)show(7,30,t('Премахване на екватора','Removing the equator'));
   else if(mode===2)show(12,38,t('Свиване на екватора в точка','Collapsing the equator to a point'));
   else show(8,33,t('Разрязване по екватора','Cutting along the equator'));
  }
  // The model handles selections and reset before the click bubbles here.
  box.addEventListener('click',e=>{
   if(e.target.closest('.v-reset,button[aria-pressed]'))equator();
  });
  equator();
  return;
 }
 function stripReading(e){
  const s=window.stripstate;
  if(!s.slice || e?.target.closest('.cut,.instrument input'))s.readingEdge=false;
  else if(e?.target.closest('.v-trace button,.v-trace input'))s.readingEdge=true;
  if(!s.slice)show(3);
  else if(s.third)show(9,35,t('Как шевът свързва двете следи','How the seam joins the two tracks'));
  else if(s.readingEdge)show(9,35,t('Старият и новият ръб','The original and the new edge'));
  else show(9,34,t('Разрез по средната линия','Cutting along the centre line'));
 }
 box.addEventListener('click',stripReading);
 box.addEventListener('input',stripReading);
 stripReading();
}
function mountModel(box,id){
 if(id===3)return initStrip(box,bg);
 const model=models.get(id);
 let state=visualStates.get(id)||{...model.initial},controls=[],playing='',timer=0;
 const find=key=>box.querySelector(key);
 const startName=t('Пусни','Play'),pauseName=t('Пауза','Pause');
 box.innerHTML=`<div class="v-toolbar"><b>${view==='visual'?t('Променете модела','Explore the model'):loc(model)}</b><button type="button" class="v-reset">${icon('reset',16)}${t('Отначало','Reset')}</button></div><div class="v-figure"><svg viewBox="0 0 540 310" role="img" stroke-linejoin="round" stroke-linecap="round"></svg></div>
 <div class="v-controls"></div><div class="v-info"><strong></strong><div></div></div>`;
 const holder=find('.v-controls'),art=find('.v-figure svg');
 function paint(){
  const data=model.draw(state,t);
  art.innerHTML=data.svg;art.setAttribute('aria-label',data.alt);
  const stat=find('.v-info strong'),note=find('.v-info div');
  if(stat.innerHTML!==data.stat)stat.innerHTML=data.stat;
  if(note.innerHTML!==data.note)note.innerHTML=data.note;
  controls=data.controls.filter(Boolean);
  controls.forEach((v,i)=>{
    let row=holder.children[i];
    if(!row){row=document.createElement('div');holder.append(row)}
    if(v.list||v.options){
     const isChoice=!!v.options,items=isChoice?v.options.map((s,k)=>[s,{[v.key]:k}]):v.list;
     const html=(v.label?`<span>${v.label}</span>`:'')+`<div class="v-buttons">${items.map(([name,delta,disabled],j)=>`<button data-index="${i}" data-item="${j}" ${isChoice?'aria-pressed="'+(state[v.key]===j)+'"':''} ${disabled?'disabled':''}>${name}</button>`).join('')}</div>`;
     row.className='v-control v-opts';row.setAttribute('role','group');row.setAttribute('aria-label',v.label||t('Готови положения','Presets'));
     if(row._html!==html){
      const focused=document.activeElement,was=row.contains(focused)?focused.dataset.item:null;
      row.innerHTML=html;row._html=html;
      if(was!=null)row.querySelector('[data-item="'+was+'"]')?.focus({preventScroll:true})
     }
    }else{
     const sig=[v.key,v.play].join('/');
     if(row._html!==sig){
       row.className='v-control v-slider';
       row.innerHTML=`<label><span></span><output></output><input type="range"></label>${v.play?'<button class="v-play"></button>':''}`;row._html=sig
     }
     const slider=row.querySelector('input'),btn=row.querySelector('button');
     row.querySelector('span').textContent=v.label;
     row.querySelector('output').textContent=v.value;
     slider.dataset.key=v.key;slider.min=v.lo;slider.max=v.hi;slider.step=v.step;slider.value=state[v.key];
     slider.setAttribute('aria-label',v.label);slider.setAttribute('aria-valuetext',v.value);
     if(btn){
       btn.dataset.play=v.key;const on=playing===v.key;
       btn.innerHTML=`<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="${on?'M3 2h4v12H3zm6 0h4v12H9z':'M3 1l11 7-11 7z'}"/></svg>${on?pauseName:startName}`;
       btn.setAttribute('aria-label',(on?pauseName:startName)+': '+v.label);
     }
    }
  });
  while(holder.children.length>controls.length)holder.lastElementChild.remove();
  visualStates.set(id,state)
 }
 function stop(){cancelAnimationFrame(timer);playing='';find('.v-info').setAttribute('aria-live','polite')}
 function play(k){
   const v=controls.find(o=>o.key===k),start=performance.now();
   if(state[k]>=v.hi)state[k]=v.lo;
   const from=state[k];playing=k;find('.v-info').setAttribute('aria-live','off');paint();
   const tick=now=>{
    if(!box.isConnected||playing!==k)return;
    const value=min(v.hi,from+floor(max(0,(now-start)/6000)*(v.hi-v.lo)/v.step)*v.step);
    if(value!==state[k]){
     state[k]=value;
     if(value>=v.hi)stop();paint()
    }
    if(playing)timer=requestAnimationFrame(tick)
   };
   timer=requestAnimationFrame(tick)
 }
 holder.oninput=e=>{if(e.target.type==='range'){stop();state[e.target.dataset.key]=+e.target.value;paint()}};
 holder.onclick=e=>{
  const btn=e.target.closest('button');if(!btn||btn.disabled)return;
  const {play:k,index,item}=btn.dataset, running=playing;stop();
  if(k){if(running!==k)play(k);else paint();return}
  const v=controls[index];if(v.list)Object.assign(state,v.list[item][1]);else state[v.key]=+item;paint()
 };
 find('.v-reset').onclick=()=>{stop();state={...model.initial};paint();resetGuess(id)};
 stop();paint();return stop
}

// Each prediction refers to the question, independently of any later exploration.
const guesses={
 3:[1,['Една','Две','Три'],['One','Two','Three']],
 4:[0,['Тор','Сфера','Диск'],['Torus','Sphere','Disc']],
 10:[0,['Да','Не'],['Yes','No']],
 11:[1,['Да','Не'],['Yes','No']],
 8:[2,['2, 1, 0','1, 0, 2','2, 0, 1']],
 12:[1,['И в двата случая изчезват','Сливат се / изчезват','Изчезват / сливат се'],['Gone in both cases','Merge / disappear','Disappear / merge']],
 7:[2,['При z = 0','Еднакво далеч','При z = −1'],['At z = 0','Equally far','At z = −1']],
 2:[1,['Да','Не'],['Yes','No']],
 27:[0,['Един оборот със знак +','Няма нетно завъртане','Три оборота със знак +'],['One net turn','No net turn','Three net turns']],
 48:[2,['1','i','−1']],
 20:[1,['Четните','Кратните на 3','Само кратните на 6'],['Even numbers','Multiples of 3','Only multiples of 6']],
 50:[1,['C − A','0','A − C']],
 35:[0,['От 1 до 0','От 1 до 2','От 0 до −1'],['From 1 to 0','From 1 to 2','From 0 to −1']],
 79:[2,['Окръжност','Две точки','Неподвижна точка'],['A circle','Two points','One fixed point']],
 245:[0,['1, 0','1, 1','0, 1']],
 248:[1,['Да','Не'],['Yes','No']]
};
function prediction(id){
 const [correct,bs,es]=guesses[id],opts=t(bs,es||bs),selected=answers.get(id);
 return `<div class="v-guess"><div class="v-guess-title">${t('Вашата прогноза','Your prediction')}</div><div class="v-buttons" role="group" aria-label="${t('Прогноза','Prediction')}">${opts.map((name,i)=>`<button data-guess="${i}" aria-pressed="${i===selected}">${name}</button>`).join('')}</div>
 <div role="status" class="v-reply"></div></div>`
}
function resetGuess(id){
 answers.delete(id);document.querySelectorAll('.v-guess button').forEach(b=>b.setAttribute('aria-pressed','false'));
 $('.v-reply').textContent='';$('#answer').open=false
}
function activate(id){
 const area=$('.v-guess'),reply=area.querySelector('.v-reply');
 function update(){
  const chosen=answers.get(id);if(chosen==null)return;
  area.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',chosen===i));
  const ok=chosen===guesses[id][0];
  reply.textContent=ok?t('Точно така. Можете ли да обясните защо?','Correct. Can you explain why?'):t('Опитайте пак. Проследете движението или вижте обяснението.','Try again. Trace the motion or open the explanation.');
  reply.classList.toggle('retry',!ok)
 }
 update();
 area.onclick=e=>{const btn=e.target.closest('button');if(btn){answers.set(id,+btn.dataset.guess);update()}};
 const box=$('.v-model');
 detach=mountModel(box,id);
 bindModelReading(box,id);
 if(id===3)box.querySelector('.reset').addEventListener('click',()=>resetGuess(id));
}
function visualLink(id){
 return `<a href="${hash('visual',id)}">${icon('light',17)}${loc(models.get(id))} ${icon('right',14)}</a>`
}
const moreModels={3:[4,8,12],281:[3,10,11],10:[4,8,11],11:[3,10],311:[8,12],2:[7,8,12],302:[7,12],35:[8,12,245],27:[48,248],48:[27,20],20:[27,50],50:[20,12],79:[7,48],245:[27,248],248:[27,245]};
function relatedVisuals(id){
 const links=moreModels[id]||[];
 return links.length?`<div class="v-more"><b>${t('Опитайте и','Try next')}</b>${links.map(visualLink).join('')}</div>`:''
}
const modelSurface=id=>`<div class="v-model ${id===3?'strip':''}"></div>`;
function visual(){
 const item=models.get(a),idx=visuals.indexOf(a),s=visualQuestion(a),n=a;
 root.innerHTML=`<aside class="paths catalog v-catalog"><div class="asidetitle">${t('Нагледни модели','Visual models')}<span>${visuals.length}</span></div>
 <div class="listing">${visuals.map((id,i)=>`<a href="${hash('visual',id)}" ${id===a?'aria-current="true"':''}><span>${num(i+1)}</span>${loc(models.get(id))}</a>`).join('')}</div></aside>
 <section class="lesson" tabindex="-1" id="content"><div class="pathhead"><div class="kicker">${t('Модел','Model')} ${num(idx+1)} / ${visuals.length}<i></i>§${num(a)}</div>
 ${pathFor(q=>q.sec===a&&!q.exp)}</div>
 <h1>${loc(item)}</h1>
 <div class="workspace v-space v-full">${modelSurface(a)}
 <div class="prompt"><div class="kicker">${t('Преди опита','Before you start')}</div>
 <h2>${loc(s)}</h2>${prediction(n)}
 <details id="answer"><summary>${icon('light',20)}<span>${t('Обяснение','Explanation')}</span>${icon('down',17)}</summary><p>${safe(s['ans'+lang.toUpperCase()])}</p></details>
 <div class="ref">${open(pdf(sec(a).start),icon('book')+t('Учебник','Textbook')+' · '+page(sec(a).start)+icon('out',16),'booklink')}
 <a class="xref" href="${hash('section',a)}">§${num(a)} · ${loc(sec(a))}</a></div></div></div>
 <div class="pager"><a class="prev" href="${hash('visual',visuals[(idx+visuals.length-1)%visuals.length])}" aria-label="${t('Назад','Back')}">${icon('back')}</a>
 <a href="${hash('experiment',1)}" class="return">${icon('lab')}${t('Числени опити','Numerical lab')}</a>
 <a class="next" href="${hash('visual',visuals[(idx+1)%visuals.length])}">${t('Следващ модел','Next model')}${icon('arrow')}</a></div></section>`;
 activate(a)
}


// A section may cover several experiments. Pass the exact page to the
// internal reader, while retaining the original /section/N links.
function sectionLink(chapter,p,l=lang){
 const s=sec(chapter);
 return hash('section',chapter,1,l)+(s&&Number.isInteger(p)&&p>=s.start&&p<=s.end?'/p'+p:'')
}
function parse(){
 const [l,v,n,j]=location.hash.slice(1).split('/');
 lang=(l==='en'||l==='bg'?l:read('lang','bg'))==='en'?'en':'bg';bg=lang==='bg';write('lang',lang);
 view=['path','experiment','section','visual'].includes(v)?v:'path';
 a=view==='visual'?(models.has(+n)?+n:3):cap(n,view==='path'?PATHS.length:view==='experiment'?E.length:S.length);b=view==='path'?cap(j,PATHS[a-1].steps.length):1;
 sectionPage=0;
 if(view==='section'&&/^p[1-9][0-9]{0,3}$/.test(j)){
  const p=+j.slice(1),s=sec(a);
  if(p>=s.start&&p<=s.end)sectionPage=p
 }
 if(!l&&read('last','')){const [m,k]=read('last','1-1').split('-');a=cap(m,PATHS.length);b=cap(k,PATHS[a-1].steps.length)}
 if(view==='visual')write('visual',String(a));
 if(view==='path')write('last',a+'-'+b);
 if(!l)try{history.replaceState(null,'',hash())}catch{}
}
function top(){
 const title=t('Топологията в действие','Topology in Action');
 document.documentElement.lang=lang;
 document.title=title+' · '+loc(view==='path'?PATHS[a-1]:view==='section'?sec(a):view==='visual'?models.get(a):exp(a));
 const [m,k]=read('last','1-1').split('-'),i=cap(m,PATHS.length),j=cap(k,PATHS[i-1].steps.length);
 const tab=(v,link,img,bg,en)=>`<a data-view="${v}" href="${link}" ${view===v?'aria-current="page"':''}>${icon(img,18)}${t(bg,en)}</a>`;
 topbar.innerHTML=`<a class="brand" href="${hash('path',1,1)}"><img width="45" height="43" src="knot.svg" alt=""><div><strong>${title}</strong><small>${t('Лъчезар Томов','Latchezar Tomov')}</small></div></a>
 <nav>${tab('path',hash('path',i,j),'map','Карта','Study map')}${tab('visual',hash('visual',view==='visual'?a:view==='path'&&models.has(PATHS[a-1].steps[b-1].sec)&&!PATHS[a-1].steps[b-1].exp?PATHS[a-1].steps[b-1].sec:read('visual','3')),'light','Модели','Models')}${tab('experiment',hash('experiment',activeLab()||1)+(labVariant(activeLab())?'/'+labVariant(activeLab()):''),'lab','Опити','Lab')}${tab('section',view==='section'?sectionLink(a,sectionPage):hash('section',1),'book','Учебник','Textbook')}${tab('dict','dictionary.html#'+lang,'dict','Речник','Dictionary')}</nav>
 <div class="tools"><button id="share" aria-label="${t('Копирай връзка','Copy link')}" title="${t('Копирай връзка','Copy link')}">${icon('link',20)}</button><button id="search" aria-label="${t('Търсене','Search')}" title="${t('Търсене','Search')} (/)">${icon('search',21)}</button>
 <div class="switch">${['bg','en'].map(l=>`<a aria-pressed="${l===lang}" href="${view==='section'?sectionLink(a,sectionPage,l):hash(view,a,b,l)}${labVariant(activeLab())?'/'+labVariant(activeLab()):''}" lang="${l}">${l==='bg'?'БГ':'EN'}</a>`).join('')}</div></div>`;
 $('#search').onclick=search;
 $('#share').onclick=async e=>{
  const variant=labVariant(activeLab());
  const route=view==='section'?sectionLink(a,sectionPage):hash()+(variant?'/'+variant:'');
  const link=location.protocol==='file:'?route:location.href.split('#')[0]+route;
  const el=e.currentTarget,previous=el.innerHTML;
  try{await navigator.clipboard.writeText(link);el.innerHTML=icon('check');setTimeout(()=>{el.innerHTML=previous},1800)}
  catch{prompt(t('Копирайте адреса','Copy this address'),link)}
 };
 $('#skip').textContent=t('Към задачата','Skip to lesson');$('#skip').onclick=e=>{e.preventDefault();$('#content')?.focus()};
 $('#footer').innerHTML=`<span>${t('Лъчезар Томов · Разширено издание','Latchezar Tomov · Expanded edition')} · 2026–2027</span><span>${t('Учебници','Textbooks')} · ${open(pdf(1,'bg'),'Български')} / ${open(pdf(1,'en'),'English')}</span>`;
}

function side(){
 const active=view==='path'?a:PATHS.findIndex(p=>p.steps.some(s=>view==='section'?s.sec===a:s.exp===a))+1;
 const all=PATHS.reduce((n,p)=>p.steps.length+n,0);
 return `<aside class="paths"><div class="asidetitle">${t('Учебни маршрути','Learning paths')}<span>${num(PATHS.length)}</span></div>
 <div class="lines">${PATHS.map((p,i)=>{
 let count=tally(i+1),full=count===p.steps.length,select=p.steps.findIndex((s,k)=>!done.has((i+1)+'-'+(k+1)))+1||1;
 return `<a class="node ${full?'full':''}" ${active===i+1?'aria-current="true"':''} href="${hash('path',i+1,select)}">
 <span class="index">${full?icon('check',16):num(i+1)}</span><div><b>${loc(p)}</b><small>${count?count+' / ':''}${p.steps.length} ${t('стъпки','steps')}</small></div>${icon('right',16)}</a>`
 }).join('')}</div>
 <div class="overall"><span>${t('Завършени стъпки','Steps complete')}</span><b>${done.size} / ${all}</b><progress value="${done.size}" max="${all}"></progress></div></aside>`
}
// Allow only known routes. PDF names, sections and page numbers are local.
function cutTarget(key){
 const extra=/^(third|middle)-([012])-([0-9]{1,2})$/.exec(key);
 if(extra){
  const third=extra[1]==='third';
  return +extra[3]>(third?60:48)?null:third?[9,35]:[281,563]
 }
 const walk=/-w([0-9]{1,3})$/.exec(key);
 if(walk){
  if(+walk[1]>100||!+walk[1])return null;
  key=key.slice(0,-walk[0].length);
  if(!/^(torus|disk|klein-)/.test(key))return null
 }
 if(key==='')return [281,563];
 if(key==='third')return [9,35];
 if(/^(torus|klein-c)-2$/.test(key)||/^(torus|disk)(-1)?$/.test(key))return [10,36];
 if(/^klein-[cd](-1)?$/.test(key))return [11,37];
 if(/^klein-blue(-1)?$/.test(key))return [281,565];
 return null;
}
// The selected matrix example determines the page. Extra numbers restore its controls.
function matrixTarget(key){
 const m=/^(square|orientation|fibres|thin)(?:-v(\d{1,4}(?:-\d{1,4}){1,5}))?$/.exec(key||'square');
 if(!m)return null;
 const [page,limits]={
  square:[570,[16,16,16,16,1,100]],
  orientation:[570,[2000,2]],
  fibres:[571,[300,100]],
  thin:[572,[2,50,100]]
 }[m[1]];
 if(m[2]){
  const values=m[2].split('-').map(Number);
  if(values.length!==limits.length||values.some((x,i)=>x>limits[i]))return null;
  if(m[1]==='thin'&&values[1]===0)return null;
 }
 return [283,page];
}
// Route fields are numeric grid values, not expressions. A link can restore an
// example, a numbered step or a student's edited settings, in either language.
function makeGuideCodec(manifest){
 const binary=[0,1],circle=[0,360],angle=[0,180];
 // [min,max,scale (grid units per unit)] or an explicit set of stops.
 const rules={
  4:{n:[2,18],x:[-90,90],y:circle,signs:binary},
  5:{t:angle,u:circle,b:circle,south:binary},
  6:{a:[0,2.1,100],t:circle},
  7:{e:[0,31],f:[0,3],chain:[0,4]},
  8:{h:[-3.5,3.5,10]},
  9:{v:binary,r:[.55,1,100],t:[0,360,10],N:{stops:[24,360,3600]},half:binary},
  10:{word:'text',past:'text'},
  11:{h:[-3,3,100],x:[-3,3,100]},
  12:{fill:binary,close:binary,rips:binary},
  13:{closed:binary,N:[2,24],a:[.05,.75,20]},
  14:{t:angle,u:circle,third:[0,2]},
  15:{disk:binary,end:binary,motion:[0,100]},
  16:{sep:[0,40],paint:binary,arc16:[0,3]},
  17:{a:[0,2],angle:[0,360,.2],part:[0,100,.1],n:binary},
  18:{degree:[-2,3],a:[0,11]},
  19:{perm:[1234,4321],first:[1,4],lap:{stops:[0,1,2,3,4,5,6,7,8,-1,-2,-3,-4,-5,-6,-7,-8]}},
  20:{field:[0,2],a:[-4,4]},
  21:{x:[0,3],y:[0,3],n:[0,4]},
  22:{x:[0,4],merge:binary},
  23:{n:[2,2],x:[0,90],y:circle,signs:binary,constant:[0,4]},
  24:{loop:binary,del:[0,2],shrink:[0,100,.2]},
  25:{panel:[0,3],move:[0,100],seam:[0,2],dots:[0,6],walk:[0,2],row:[0,3],sheet:[0,3],edge:[0,5],rev:binary,omit:binary,weights:[0,2],flip:binary},26:{panel:[0,3],hidden:[0,2],pair:[0,3],drop:binary,fill:binary,word:[0,7],divisor:[1,7163],recipient:binary,other:binary,model:[0,2],amount:[0,4],initial:binary},
  27:{mode:[0,3],hi:[0,999],mid:[0,99999],lo:[0,99999],drop:binary,mask:[0,63]},28:{mode:[0,3],mask:[0,63],move:[0,3],type:[0,3],depth:[0,2],level:[0,7],ratio:binary},
  29:{topic:[0,3],laps:[-5,5],ring:[0,2],mark:[0,9],scale:[2,6],path:[0,2],mod:[0,6],power:[1,6],vx:[0,6],vy:[0,6],vz:[0,6],witness:[0,1],layer:[0,7]}
 };
 function pack(n,state){
  return Object.entries(rules[n]).filter(([k])=>k!=='arc16'||state.arc16).map(([k,r])=>{
   const v=state[k];
   if(r==='text')return 'w'+v.replace(/A/g,'c').replace(/B/g,'d').replace(/,/g,'z');
   if(n===14&&k==='t'&&!Number.isInteger(v))return v<90?'north':'south';
   if(n===6&&k==='a'&&(v===Math.SQRT2||v===17/12))return v===Math.SQRT2?'root':'ratio';
   if(r.stops)return r.stops.indexOf(v);
   return Math.round((v-r[0])*(r[2]||1))
  }).join('-')
 }
 function unpack(n,text){
  const values=text.split('-'),entries=Object.entries(rules[n]),state={};
  if((n===16&&values.length===2)||(n===25&&values.length===10)||(n===26&&values.length===7)){
    while(values.length<entries.length)values.push('0')
  }
  if(values.length!==entries.length)return null;
  for(const [i,[k,r]] of entries.entries()){
   const v=values[i];
   if(r==='text'){
    if(!/^w[abcd]{0,12}(?:z[abcd]{1,12}){0,5}$/.test(v)||(k==='word'&&v.includes('z')))return null;
    state[k]=v.slice(1).replace(/c/g,'A').replace(/d/g,'B').replace(/z/g,',');continue
   }
   if(n===14&&k==='t'&&(v==='north'||v==='south')){
    const angle=Math.acos(1/Math.sqrt(3))*180/Math.PI;
    state[k]=v==='north'?angle:180-angle;continue
   }
   if(n===6&&k==='a'&&(v==='root'||v==='ratio')){state[k]=v==='root'?Math.SQRT2:17/12;continue}
   if(!/^(?:0|[1-9]\d{0,4})$/.test(v))return null;
   if(r.stops){if(+v>=r.stops.length)return null;state[k]=r.stops[+v];continue}
   const value=+(r[0]+Number(v)/(r[2]||1)).toFixed(8);
   if(value<r[0]||value>r[1])return null;
   state[k]=value
  }
  if(n===7){
   const {e,f,chain}=state,has=m=>(e&m)===m;
   if(((f&1)&&!has(7))||((f&2)&&!has(28))||!has([0,7,28,27,0][chain]))return null
  }
  if(n===19&&String(state.perm).split('').sort().join('')!=='1234')return null;
  if(n===24&&state.loop&&state.del===2)return null;
  if(n===23&&!((state.x===54&&state.y===22)||([44,45,46,89].includes(state.x)&&state.y===0)))return null;
  return state
 }
 function parse(n,key){
  const list=manifest[n];
  if(!Array.isArray(list)||typeof key!=='string'||key.length>170)return null;
  if(!key)key=list[0].key;
  const m=/^([a-z][a-z0-9-]*?)(?:-s([1-9]))?(?:-v([a-z0-9-]+))?$/.exec(key);
  if(!m)return null;
  const index=list.findIndex(v=>v.key===m[1]),item=list[index],step=+(m[2]||1)-1;
  if(!item||step>=item.count)return null;
  const edited=m[3]?unpack(n,m[3]):null;
  if(m[3]&&!edited)return null;
  return {index,step,item,edited}
 }
 const snap=(n,k,value)=>{
  const r=rules[n][k],scale=r[2]||1;
  return +(r[0]+Math.round((value-r[0])*scale)/scale).toFixed(8)
 };
 // Authored steps keep their own reading, even when two lessons use the
 // same picture. Resolve a manual change from its state, not the URL prefix.
 function reading(n,base,u){
  if(!u)return base;
  let key;
  switch(n){
   case 4:
    if(u.n===2&&u.y%360===0&&Math.abs(u.x-45)<=1)key='tangent';
    break;
   case 5:
    if(u.t>=179&&u.u===180)key='pole';
    break;
   case 6:
    if(u.a===Math.SQRT2||u.a===17/12||u.a===1.41)key='merge';
    else if(u.a>=1.49&&u.a<=1.51)key='threshold';
    break;
   case 7:
    if(u.e===31&&u.f===1)key='classes';
    break;
   case 9:
    if(u.v&&u.r===.99&&(u.half||u.N>=360))key=u.half?'shift':'samples';
    break;
   case 10:{
    const word=u.past.split(',')[0]||u.word;
    if(word==='abAB')key='commutator';
    else if(word==='abBA')key='backtrack';
    else if(word==='aAbB')key='order';
    break;
   }
   case 12:
    if(u.rips)key='rips';
    break;
   case 14:
    if(u.third===1)key='height';
    break;
   case 15:
    key=u.disk?(u.end?'half-disc':'puncture'):(u.end?'endpoint':'split');
    break;
   case 21:
    if(u.x===0&&u.y===0)key='torus';
    else if((u.x===0&&u.y===1)||(u.x===1&&u.y===0))key='mixed';
    else if(u.x===3||u.y===3)key='eight';
    else if(u.x===2||u.y===2)key='six';
    break;
   case 22:
    if(u.merge)key=u.x===4?'poles':'relation';
    else if(u.x===4)key='sphere';
    break;
   case 23:
    key=u.constant>1?'powers':u.constant===1?'empty':
        u.y===0&&Math.abs(u.x-45)<=1?'tangent':'signs';
    break;
   case 24:
    key=u.loop?(u.del?'ends':'loop'):(u.del?'remove':'bridge');
    break;
  }
  return key?manifest[n].find(item=>item.key===key)||base:base
 }
 return {pack,parse,snap,reading}
}

const guideLinks={"4":[{"key":"pairs","page":573,"sec":284,"name":["Двойки слоеве","Pairs of fibres"],"count":4},{"key":"over","page":574,"sec":284,"name":["Коя е отгоре?","Which is on top?"],"count":3},{"key":"tangent","page":575,"sec":284,"name":["Обща допирателна","Common tangent"],"count":3},{"key":"zoom","page":576,"sec":284,"name":["Скритият минус","Hidden minus sign"],"count":4}],"5":[{"key":"latitude","page":578,"sec":285,"name":["Една обиколка","One circuit"],"count":3},{"key":"fringes","page":579,"sec":285,"name":["Светло и тъмно","Bright and dark"],"count":4},{"key":"reference","page":581,"sec":285,"name":["Опорното рамо","Reference arm"],"count":3},{"key":"pole","page":582,"sec":285,"name":["Последният градус","The last degree"],"count":4}],"6":[{"key":"merge","page":583,"sec":286,"name":["Двоен корен","Double root"],"count":3},{"key":"ellipse","page":585,"sec":286,"name":["Обход на елипсата","Around the ellipse"],"count":5},{"key":"threshold","page":586,"sec":286,"name":["Прагът 1,5","Threshold at 1.5"],"count":3},{"key":"tail","page":584,"sec":286,"name":["След 26 стъпки","Beyond step 26"],"count":3}],"7":[{"key":"diagonal","page":588,"sec":287,"name":["Диагоналът","The diagonal"],"count":4},{"key":"classes","page":589,"sec":287,"name":["Четири цикъла","Four cycles"],"count":4},{"key":"corner","page":115,"sec":50,"name":["Краища на път","Ends of a path"],"count":4},{"key":"island","page":116,"sec":51,"name":["Изолиран връх","Isolated vertex"],"count":3}],"8":[{"key":"shore","page":590,"sec":288,"name":["Два еднакви бряга","Matching shores"],"count":3},{"key":"split","page":371,"sec":178,"name":["Разделяне","Splitting"],"count":3},{"key":"node","page":591,"sec":288,"name":["Седло отблизо","Saddle close-up"],"count":3},{"key":"cap","page":372,"sec":178,"name":["Последната шапка","The final cap"],"count":4}],"9":[{"key":"indices","page":243,"sec":108,"name":["Три нули","Three zeros"],"count":3},{"key":"rim","page":244,"sec":108,"name":["Нула на ръба","Zero on the rim"],"count":3},{"key":"samples","page":245,"sec":108,"name":["360 снимки","360 snapshots"],"count":3},{"key":"shift","page":245,"sec":108,"name":["Половин стъпка","Half a step"],"count":4}],"10":[{"key":"backtrack","page":298,"sec":138,"name":["По същия път","Backtracking"],"count":3},{"key":"order","page":300,"sec":139,"name":["Ред на стъпките","Order of deletion"],"count":5},{"key":"cards","page":301,"sec":139,"name":["Три карти","Three cards"],"count":4},{"key":"commutator","page":302,"sec":140,"name":["Два брояча","Two counters"],"count":5}],"11":[{"key":"saddle","page":375,"sec":178,"name":["През седлото","Across the saddle"],"count":3},{"key":"near-node","page":374,"sec":178,"name":["Под лупа","Under a lens"],"count":4},{"key":"scan","page":373,"sec":178,"name":["От край до край","Scan one loop"],"count":4},{"key":"summit","page":591,"sec":288,"name":["Към върха","To the summit"],"count":3}],"12":[{"key":"survival","page":409,"sec":192,"name":["Същият отвор?","The same hole?"],"count":3},{"key":"barcode","page":407,"sec":192,"name":["Прочети баркода","Read the barcode"],"count":3},{"key":"euler","page":409,"sec":192,"name":["Ръб или лице?","Edge or face?"],"count":3},{"key":"rips","page":401,"sec":190,"name":["Правило на Рипс","Rips rule"],"count":3}],"13":[{"key":"escape","page":11,"sec":1,"name":["Все остава нещо","A gap remains"],"count":3},{"key":"threshold","page":11,"sec":1,"name":["Точно на границата","At the threshold"],"count":3},{"key":"sensor","page":10,"sec":1,"name":["Обхват на датчик","Sensor range"],"count":3},{"key":"finite","page":12,"sec":1,"name":["Колко множества?","How many sets?"],"count":3}],"14":[{"key":"poles","page":84,"sec":35,"name":["До полюса","To the pole"],"count":3},{"key":"equator","page":82,"sec":35,"name":["По екватора","On the equator"],"count":5},{"key":"latitude","page":85,"sec":35,"name":["По паралела","Along a parallel"],"count":3},{"key":"height","page":85,"sec":35,"name":["Трето показание","A third reading"],"count":4}],"15":[{"key":"split","page":619,"sec":302,"name":["Две посоки","Two directions"],"count":3},{"key":"endpoint","page":619,"sec":302,"name":["Краят на отсечка","An endpoint"],"count":3},{"key":"puncture","page":621,"sec":302,"name":["Пробит диск","Punctured disc"],"count":3},{"key":"half-disc","page":65,"sec":27,"name":["На ръба на диска","On the rim"],"count":3}],"16":[{"key":"coincidence","page":623,"sec":303,"name":["Една или две?","One or two?"],"count":3},{"key":"lens","page":622,"sec":303,"name":["Общата леща","The lens"],"count":3},{"key":"tangent","page":623,"sec":303,"name":["При допир","At tangency"],"count":3},{"key":"components","page":622,"sec":303,"name":["Какво пропускаме?","What is missing?"],"count":3}],"17":[{"key":"ray","page":625,"sec":304,"name":["Колко стъпки?","How many steps?"],"count":3},{"key":"offset","page":89,"sec":36,"name":["Изместено начало","Off centre"],"count":3},{"key":"no-direction","page":625,"sec":304,"name":["Без посока","No direction"],"count":4},{"key":"retract","page":624,"sec":304,"name":["От диск към кълбо","Disc to ball"],"count":3}],"18":[{"key":"order","page":626,"sec":305,"name":["Ред на действията","Order matters"],"count":3},{"key":"zero","page":626,"sec":305,"name":["Когато L = 0","When L = 0"],"count":3},{"key":"sign","page":628,"sec":305,"name":["Знакът на L","The sign of L"],"count":3},{"key":"levels","page":627,"sec":305,"name":["Целите нива","Integer levels"],"count":3}],"19":[{"key":"circuit","page":629,"sec":306,"name":["Четири етажа","Four floors"],"count":5},{"key":"swap","page":630,"sec":306,"name":["Смяна на краища","Swap two ends"],"count":3},{"key":"stabilizer","page":631,"sec":306,"name":["Кога се връщам?","Return times"],"count":4},{"key":"relabel","page":631,"sec":306,"name":["Нови номера","New labels"],"count":3}],"20":[{"key":"double","page":632,"sec":307,"name":["Удвояване","Which are doubles?"],"count":3},{"key":"parity","page":634,"sec":307,"name":["Един и същ клас","The same class"],"count":4},{"key":"coefficients","page":634,"sec":307,"name":["Смяна на числата","Change the scalars"],"count":3},{"key":"kernel","page":633,"sec":307,"name":["Ядро и образ","Kernel and image"],"count":3}],"21":[{"key":"torus","page":635,"sec":308,"name":["От ръб до лице","Edge to face"],"count":3},{"key":"mixed","page":637,"sec":308,"name":["Окръжност и сфера","Circle and sphere"],"count":3},{"key":"six","page":636,"sec":308,"name":["Шест генератора","Six generators"],"count":3},{"key":"eight","page":636,"sec":308,"name":["Тор или осморка?","Torus or eight?"],"count":4}],"22":[{"key":"paths","page":638,"sec":309,"name":["Първият път","The first path"],"count":4},{"key":"relation","page":640,"sec":309,"name":["Три маршрута","Three round trips"],"count":3},{"key":"sphere","page":639,"sec":309,"name":["От окръжност до сфера","Circle to sphere"],"count":3},{"key":"poles","page":640,"sec":309,"name":["Слети полюси","Glued poles"],"count":3}],"23":[{"key":"signs","page":641,"sec":310,"name":["Знаци и брой","Signs and counts"],"count":3},{"key":"tangent","page":575,"sec":284,"name":["Обща допирателна","Common tangent"],"count":3},{"key":"empty","page":642,"sec":310,"name":["Празни слоеве","Empty fibres"],"count":3},{"key":"powers","page":643,"sec":310,"name":["След степенуване","After a power map"],"count":3}],"24":[{"key":"bridge","page":646,"sec":311,"name":["Скъсете моста","Shorten the bridge"],"count":3},{"key":"loop","page":644,"sec":311,"name":["Малка окръжност","Shrinking circle"],"count":4},{"key":"remove","page":27,"sec":6,"name":["Без моста","Remove the bridge"],"count":4},{"key":"ends","page":646,"sec":311,"name":["Липсващ край","Missing endpoint"],"count":3}],"25":[{"key":"geometers","page":650,"sec":315,"name":["Двамата геометри","The two geometers"],"count":3},{"key":"seams","page":651,"sec":316,"name":["Пребройте шевовете","Count the seams"],"count":4},{"key":"arrivals","page":652,"sec":317,"name":["Пристигане и тръгване","Arrival and departure"],"count":3},{"key":"flags","page":653,"sec":318,"name":["Прелистете тензора","Leaf through the tensor"],"count":4}],"26":[{"key":"messages","page":657,"sec":322,"name":["Скритата буква","The hidden letter"],"count":3},{"key":"shadows","page":657,"sec":322,"name":["Премахнете една дума","Remove one word"],"count":4},{"key":"octahedron","page":658,"sec":323,"name":["Обвивка или тяло?","Shell or solid?"],"count":3},{"key":"labels","page":659,"sec":324,"name":["Етикети от прости числа","Prime labels"],"count":6}],"27":[{"key":"post","page":660,"sec":325,"name":["Двата плика","Two envelopes"],"count":4},{"key":"flag","page":660,"sec":325,"name":["От двете страни на 04","Either side of 04"],"count":3},{"key":"erase","page":661,"sec":326,"name":["Без ръб 04","Erase edge 04"],"count":3},{"key":"forest","page":661,"sec":326,"name":["Кои ръбове да изтрием?","Which edges should we erase?"],"count":4}],"28":[{"key":"pages","page":654,"sec":319,"name":["Три прозрачни страници","Three transparent pages"],"count":4},{"key":"ants","page":655,"sec":320,"name":["Двете мравки","The two ants"],"count":4},{"key":"recover","page":656,"sec":321,"name":["Коя е повърхнината?","Which surface is it?"],"count":4},{"key":"scale","page":665,"sec":330,"name":["Две единици сред милиони","Two units among millions"],"count":4}],"29":[{"key":"double","page":662,"sec":327,"name":["Две обиколки","Two laps"],"count":4},{"key":"clocks","page":663,"sec":328,"name":["Три часовника","Three clocks"],"count":4},{"key":"paths","page":663,"sec":328,"name":["Избор на път","Choosing a path"],"count":4},{"key":"powers","page":664,"sec":329,"name":["Осем или девет?","Eight or nine?"],"count":5}]};
guideLinks[30]=kleinSteps.map(({guide:key,page,sec,name})=>({key,page,sec,name,count:1}));
const guideCodec=makeGuideCodec(guideLinks);
// The cards and the chapter catalogue share the same two-way links.
for(const e of E){
 for(const {sec:k} of guideLinks[e.id]||[]){
  if(!e.sections.includes(k))e.sections.push(k);
 }
}
let lastLab=null;
function labTarget(n,key){
 if(n===30){
  const item=kleinSteps.find(s=>s.guide===(key===''?'abba':key));
  return item?[item.sec,item.page]:null
 }
 if(n>=4){
  const match=guideCodec.parse(n,key);
  if(n===14&&match?.edited?.third===2)return [35,85];
  if(n===29&&match?.item.key==='powers'){
   // An explicit choice takes precedence over the second step's preset.
   const eight=match.edited?match.edited.topic===3&&match.edited.witness===1:match.step===1;
   if(eight)return [331,666];
  }
  if(!match)return null;
  const item=guideCodec.reading(n,match.item,match.edited);
  return [item.sec,item.page]
 }
 if(typeof key!=='string')return null;
 if(n===1)return cutTarget(key);
 if(n===3)return matrixTarget(key);
 if(n!==2)return null;
 // Turns k+5, 20(c+1.6), r%, d%, s%.
 const m=/^(crossing|shrink|snapshots|laps)(?:-v(\d{1,2})-(\d{1,2})-(\d{1,3})-(\d{1,3})-(f?\d{1,3}))?$/.exec(key||'crossing');
 if(!m)return null;
 if(m[2]!=null){
  const [k,c,r,d]=m.slice(2,6).map(Number),s=m[6][0]==='f'?Number(m[6].slice(1))/6:+m[6];
  if((m[6][0]==='f'&&!s)||k>10||c>64||r>100||d>100||s>100||r%5||d%5)return null;
 }
 return [282,{crossing:566,shrink:567,snapshots:568,laps:569}[m[1]]];
}
function activeLab(){
 return view==='path'?PATHS[a-1].steps[b-1].exp:view==='experiment'?a:null;
}
function labVariant(n){
 const key=location.hash.split('/')[view==='experiment'?3:4];
 if(key&&labTarget(n,key))return key;
 const fixed=view==='path'?PATHS[a-1].steps[b-1].guide:null;
 return fixed&&labTarget(n,fixed)?fixed:'';
}
function player(n){
 const variant=labVariant(n);
 const suffix=variant?'-'+variant:'';
 return `<div class="labtop"><span>${icon('lab')}${t('Опит','Experiment')} ${num(n)} · ${loc(exp(n))}</span>${open('lab.html#'+n+'-'+lang+suffix,t('Отделен прозорец','Open lab')+icon('out',16))}</div><iframe title="${loc(exp(n))}" id="lab" src="lab.html?embed=1&v=30klein1#${n}-${lang}${suffix}"></iframe>`
}
function connect(){
 if(!root.isConnected)return;const f=$('#lab');if(!f)return;
 f.onload=()=>{try{let d=f.contentDocument;if(!d?.body)return;
 let sizing=()=>{if(f.isConnected){let s=d.querySelector('main')||d.body;f.style.height=Math.ceil(s.getBoundingClientRect().height+Math.max(0,s.getBoundingClientRect().top)+30)+'px'}};
 const ro=new ResizeObserver(sizing);ro.observe(d.querySelector('main')||d.body);sizing();detach=()=>ro.disconnect()
 }catch{}};
}
function route(){
 const p=PATHS[a-1],s=p.steps[b-1],lesson=sec(s.sec),n=s.exp,activity=n?exp(n):lesson,pp=labTarget(n,labVariant(n))?.[1]??activity.start,
 key=a+'-'+b,marked=done.has(key),last=b===p.steps.length,next=last?hash('path',a%PATHS.length+1,1):hash('path',a,b+1),
 prev=b>1?hash('path',a,b-1):a>1?hash('path',a-1,PATHS[a-2].steps.length):null;
 const visualId=n?null:s.sec;
 const prompt=`<div class="prompt"><div class="kicker">${t('Въпрос','Question')} ${num(b)}</div><h2>${loc(s)}</h2>${n?"":prediction(visualId)}
 <details id="answer"><summary>${icon('light',20)}<span>${t('Провери отговора','Check the answer')}</span>${icon('down',17)}</summary><p>${safe(s['ans'+lang.toUpperCase()])}</p></details>
 <div class="ref">${open(pdf(pp),icon('book')+`<span>${t('Учебник','Textbook')} · ${page(pp)}</span>`+icon('out',17),'booklink')}
 <a class="xref" href="${hash('section',s.sec)}">§${num(s.sec)} · ${loc(lesson)}</a></div></div>`;
 const widget=n?`<div class="inlab">${player(n)}</div>`:modelSurface(visualId);
 root.innerHTML=side()+`<section class="lesson" tabindex="-1" id="content">
 <div class="pathhead"><div class="kicker">${t('Маршрут','Path')} ${num(a)}<i></i>${t('Стъпка','Step')} ${b} ${t('от','of')} ${p.steps.length}</div>
 <div class="steps">${p.steps.map((v,k)=>`<a href="${hash('path',a,k+1)}" title="${loc(v)}" aria-label="${t('Стъпка','Step')} ${k+1}" class="${done.has(a+'-'+(k+1))?'checked':''}" ${k+1===b?'aria-current="step"':''}>${done.has(a+'-'+(k+1))?icon('check',15):k+1}</a>`).join('')}</div></div>
 <h1>${loc(p)}</h1><p class="intro">${safe(p['info'+lang.toUpperCase()])}</p>
 <div class="workspace ${n?'expanded':'v-space'}">${widget}${prompt}</div>${relatedVisuals(s.sec)}
 <div class="pager">${prev?`<a class="prev" href="${prev}" aria-label="${t('Назад','Previous')}">${icon('back')}</a>`:''}
 <label class="mark"><input type="checkbox" ${marked?'checked':''} id="finished"><span>${t('Завърших стъпката','Step complete')}</span></label>
 <a class="next" href="${next}">${last?t(a===PATHS.length?'Към началото':'Следващ маршрут',a===PATHS.length?'Start again':'Next path'):t('Следваща стъпка','Next step')}${icon('arrow')}</a></div>
 <details class="contents"><summary>${icon('list')}${t('Всички стъпки в маршрута','All steps in this path')}${icon('down')}</summary>
 ${p.steps.map((v,k)=>`<a href="${hash('path',a,k+1)}"><b>${num(k+1)}</b><span>${loc(v)}</span>${icon('right')}</a>`).join('')}</details>
 </section>`;
 root.querySelector('#finished').onchange=e=>{
  if(e.target.checked)done.add(key);else done.delete(key);write('steps',[...done].join(','));
  $('.paths').outerHTML=side();const current=$('.steps [aria-current]');current.innerHTML=e.target.checked?icon('check',15):b;
 };
 if(n)connect();else activate(visualId)
}

function pathFor(predicate){
 const i=PATHS.findIndex(p=>p.steps.some(predicate));
 if(i<0)return '';
 const b=PATHS[i].steps.findIndex(predicate);
 return `<a class="return" href="${hash('path',i+1,b+1)}">${icon('map')}${loc(PATHS[i])} · ${t('стъпка','step')} ${b+1} ${icon('right',15)}</a>`
}
function kleinPlate(){
 return open(pdf(679),icon('book',16)+t('Илюстрация · с. 679','Illustration · p. 679')+icon('out',15),'klein-plate')
}
function laboratory(){
 const item=exp(a),variant=labVariant(a),pp=labTarget(a,variant)?.[1]??item.start;
 root.innerHTML=`<aside class="paths catalog"><div class="asidetitle">${t('Числена лаборатория','Numerical lab')}<span>${num(E.length)}</span></div>
 <div class="listing">${E.map(e=>`<a href="${hash('experiment',e.id)}" ${e.id===a?'aria-current="true"':''}><span>${num(e.id)}</span>${loc(e)}</a>`).join('')}</div></aside>
 <section class="lesson" tabindex="-1" id="content"><div class="pathhead"><div class="kicker">${t('Опит','Experiment')} ${num(a)}<i></i>§${num(item.sections[0])}</div>
 ${open(pdf(pp),icon('book')+t('Учебник','Textbook')+' · '+page(pp)+icon('out',16),'booklink')}</div>
 <h1>${loc(item)}</h1>
 ${pathFor(s=>s.exp===a)}
 <div class="inlab">${player(a)}</div>
 <div class="linksline">${a===30?kleinPlate():''}${item.sections.map(n=>`<a data-sec="${n}" href="${hash('section',n)}">§${num(n)}</a>`).join('')}</div></section>`;
 connect()
}
function experimentForSection(n,k){
 const start=hash('experiment',n);
 if(lastLab?.id===n&&lastLab.chapter===k&&lastLab.page===sectionPage)return start+lastLab.suffix;
 const cards=(guideLinks[n]||[]).filter(x=>x.sec===k);
 let variant=(cards.find(x=>x.page===sectionPage)||cards[0])?.key;
 if(n===1){
  if(k===9&&sectionPage===35)variant='third';
  if(k===10)variant='torus';
  if(k===11)variant='klein-c';
  if(k===281&&sectionPage===565)variant='klein-blue';
 }
 if(n===2&&k===282)variant=['crossing','shrink','snapshots','laps'][sectionPage-566];
 if(n===3&&k===283)variant=({570:'square',571:'fibres',572:'thin'})[sectionPage];
 if(n===30&&k===307)variant='ab';
 if(n===30&&k===140)variant='abab';
 if(n===29&&k===331)variant='powers-s2';
 return start+(variant?'/'+variant:'')
}
function textbook(){
 const selected=sec(a),current=C.find(c=>c.first<=a&&c.last>=a);
 const study=E.filter(e=>e.sections.includes(a)||(a===331&&e.id===29));
 if(lastLab?.chapter===a&&lastLab.page===sectionPage){
  topbar.querySelector('nav [data-view="experiment"]').href=experimentForSection(lastLab.id,a);
 }else{
  lastLab=null;
  if(study.length)topbar.querySelector('nav [data-view="experiment"]').href=experimentForSection(study[0].id,a);
 }
 const related=GLOSSARY.filter(e=>e.sec===a||e.g===a||(a===332&&atgIds.has(e.id))||(a===333&&[52,55,73,196].includes(e.id)));
 root.innerHTML=`<aside class="paths catalog"><div class="asidetitle">${t('Глави','Chapters')}<span>${num(C.length)}</span></div><div class="listing">
 ${C.map(c=>`<a href="${hash('section',c.first)}" ${current===c?'aria-current="true"':''}><span>${c.roman}</span>${loc(c)}</a>`).join('')}</div></aside>
 <section class="lesson book" tabindex="-1" id="content"><div class="pathhead"><div class="kicker">${t('Глава','Chapter')} ${current.roman}<i></i>${t('Раздел','Section')} ${num(a)}</div>
 <a href="${pdf().split('#')[0]}" class="return" download>${icon('download',16)}PDF · ${lang.toUpperCase()}</a></div>
 <h1>${loc(selected)}</h1>
 <div class="booktools">${open(pdf(sectionPage||selected.start),icon('book')+t('Отвори учебника','Open textbook')+' · '+(sectionPage?page(sectionPage):pgSpan(selected))+icon('out',16),'booklink')}
 ${pathFor(s=>s.sec===a)}</div>
 <div class="linksline">${a===333?kleinPlate():''}${models.has(a)?visualLink(a):''}${study.map(e=>`<a href="${experimentForSection(e.id,a)}">${icon('lab',16)}${t('Опит','Lab')} ${e.id} · ${loc(e)}</a>`).join('')}${related.map(e=>`<a href="${a===332&&atgIds.has(e.id)?hash('section',e.sec):gloss(e.id)}">${icon('dict',16)}${loc(e)}</a>`).join('')}</div>
 ${a===333?`<p class="intro">${t('Можем ли да свием нишката до точка, без да я късаме? Това е въпрос за хомотопия. За да сравним примките по хомология, броим обиколките по всяка халка със знак според посоката. Можем да добавяме или да изваждаме цели обиколки по ръба на диска.','Can we shrink the thread to a point without cutting it? That is a question about homotopy. To compare loops by homology, we count the turns around each ring, giving opposite directions opposite signs. We may add or subtract complete trips around the rim of the disk.')}</p><h2 class="chapter">${t('Маршрут 10 · Три примки','Path 10 · Three loops')}</h2><div class="toc">${kleinSteps.map((s,i)=>`<div class="row"><a href="${hash('path',kleinPathNo,i+1)}"><b>${num(i+1)}</b>${s.name[bg?0:1]}</a>${open(pdf(s.page),page(s.page)+icon('out',16))}</div>`).join('')}</div>`:''}
 ${a===333?`<h2 class="chapter">${t('Към примера','Further reading')}</h2><div class="toc">${kleinReadings.map(r=>`<div class="row"><a href="${sectionLink(333,r.page)}">${loc(r)}</a>${open(pdf(r.page),page(r.page)+icon('out',16))}</div>`).join('')}</div>`:''}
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
 if(pg&&+pg[1]>=1&&+pg[1]<=pdfPageCount)rows.push({rank:-1,h:open(pdf(+pg[1]),`<strong>${t('Учебник','Textbook')} · ${page(+pg[1])}</strong><small>PDF</small>`+icon('out',16))});
 PATHS.forEach((p,k)=>push(p,hash('path',k+1,1),t('Маршрут','Path')+' '+(k+1),p.steps.flatMap(s=>[s.bg,s.en]),.15));
 visuals.forEach(id=>{const s=visualQuestion(id);push(models.get(id),hash('visual',id),t('Модел','Model')+' · §'+id,[s.bg,s.en,sec(id).bg,sec(id).en,'§'+id,...(id===3?['Мьобиус','Мебиус','Möbius','Moebius','Mobius','разрязване','лента','strip']:[])])});
 E.forEach(e=>push(e,hash('experiment',e.id),t('Опит','Experiment')+' '+e.id,[e.questionBg,e.questionEn,'опит '+e.id,'lab '+e.id,'experiment '+e.id,...(e.id===30?['абелизация','abelianisation','abelianization','2-торзия','2-torsion','бутилка на Клайн','бутилката на Клайн','абелизиране','залепване на клетка','attaching map','Клайнова бутилка','aabb','фундаментална група','fundamental group','торзия','torsion']:[])]));
 if(q){
 for(const [number,items] of Object.entries(guideLinks))for(const item of items){
  const e=exp(+number);
  push({bg:item.name[0],en:item.name[1]},hash('experiment',+number)+'/'+item.key,t('Опит ','Experiment ')+number+' · '+page(item.page),[e.bg,e.en,'§'+item.sec,...(+number===30?[item.key]:[])],.12)
 }
 GLOSSARY.forEach(g=>push(g,gloss(g.id),t('Речник','Glossary'),g.aliases||[]));
 kleinReadings.forEach(r=>push(r,sectionLink(333,r.page),'§333 · '+page(r.page),['§333'],.18));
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
 if(view!=='section')lastLab=null;
 const same=old===view+'/'+a+'/'+b&&oldLang!==lang;

 const preserve=same&&oldFrame;
 const host=root;
 if(preserve)root=document.createElement('main');
 else {if(detach)detach();detach=null}
 if(view==='path')route();else if(view==='experiment')laboratory();else if(view==='visual')visual();else textbook();
 if(preserve){
  let t=root;root=host;
  for(let k of ['.paths','.pathhead','h1','.intro','.prompt','.pager','.contents','.labtop','.return','.linksline','.v-more']){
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
 if(active&&innerWidth<=900)listing.scrollLeft=active.offsetLeft-listing.offsetLeft-9;
 const sel=$('.node[aria-current]');if(sel&&innerWidth<=900)$('.lines').scrollLeft=sel.offsetLeft-20;
 if(!same)window.scrollTo(0,0);
 const mounted=activeLab(),chosen=labVariant(mounted);
 if(mounted)labReference({id:mounted,variant:chosen});
}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();search()}});
// Only an active experiment can change the reading and the shared route.
function labReference(data){
 const {id}=data,third=id===1&&data.third;
 if(activeLab()!==id)return;
 const variant=id===3?(data.variant||'square'):id===2?(data.variant||'crossing'):(data.variant??(third?'third':''));
 const target=labTarget(id,variant);
 if(!target)return;
 const step=view==='path'?PATHS[a-1].steps[b-1]:null;
 const item=exp(id),[chapter,n]=target;
 const suffix=variant?'/'+variant:'';
 const current=hash()+suffix;
 lastLab={id,chapter,page:n,suffix};
 if(location.hash!==current){try{history.replaceState(null,'',current)}catch{}}
 for(const el of document.querySelectorAll('.switch a[lang]'))el.href=hash(view,a,b,el.lang)+suffix;
 // Both the top tabs and the lesson's own return link carry the selection.
 const i=PATHS.findIndex(p=>p.steps.some(s=>s.exp===id));
 if(i>=0){
  const j=PATHS[i].steps.findIndex(s=>s.exp===id&&(id!==30||s.guide===(variant||'abba')));
  const back=hash('path',i+1,j+1)+suffix;
  topbar.querySelector('nav [data-view="path"]').href=back;
  const other=root.querySelector('.return');
  if(!step&&other){
   other.href=back;
   if(id===30)other.innerHTML=icon('map')+loc(PATHS[i])+' · '+t('стъпка','step')+' '+(j+1)+' '+icon('right',15)
  }
 }
 topbar.querySelector('nav [data-view="experiment"]').href=hash('experiment',id)+suffix;
 topbar.querySelector('nav [data-view="section"]').href=sectionLink(chapter,n);
 const link=root.querySelector('.booklink'),launch=root.querySelector('.labtop a');
 if(!link||!launch)return;
 launch.href='lab.html#'+id+'-'+lang+(variant?'-'+variant:'');
 link.href=pdf(n);
 const label=t('Учебник','Textbook')+' · ' + page(n);
 link.innerHTML=icon('book')+(step?'<span>'+label+'</span>':label)+icon('out',step?17:16);
 if(!step){
  for(const entry of root.querySelectorAll('.linksline a[data-sec]')){
   const k=Number(entry.dataset.sec);
   entry.href=sectionLink(k,k===chapter?n:0);
  }
  root.querySelector('.pathhead .kicker').innerHTML=t('Опит','Experiment')+' '+num(id)+'<i></i>§'+num(chapter);
  return;
 }
 const ref=root.querySelector('.ref .xref');
 ref.href=sectionLink(chapter,n);
 ref.textContent='§'+num(chapter)+' · '+sec(chapter)[lang];
 const title=root.querySelector('.prompt h2');
 if(id===30){
  const currentWord=kleinSteps.find(s=>s.guide===(variant||'abba'));
  if(currentWord){
   if(title.textContent!==currentWord[lang])root.querySelector('#answer').open=false;
   title.textContent=currentWord[lang];
   root.querySelector('#answer p').textContent=currentWord['ans'+lang.toUpperCase()];
   return
  }
 }
 const guided=step.guide&&guideCodec.parse(id,variant)?.item.key===step.guide;
 const question=!guided&&typeof data.question==='string'?data.question:step[lang];
 const solution=!guided&&typeof data.solution==='string'?data.solution:step['ans'+lang.toUpperCase()];
 if(title.textContent!==question)root.querySelector('#answer').open=false;
 title.textContent=question;
 root.querySelector('#answer p').textContent=solution;
}
window.addEventListener('message',e=>{
 const frame=$('#lab');
 if(!frame||e.source!==frame.contentWindow)return;
 // A local file can report an opaque origin. Web embeds must be same-origin.
 if(e.origin!==location.origin&&!(location.protocol==='file:'&&e.origin==='null'))return;
 if(e.data?.type==='topology-lab'&&e.data.lang===lang){
  if((Number.isInteger(e.data.id)&&e.data.id>=4&&e.data.id<=E.length)||e.data.id===3||e.data.id===2||(e.data.id===1&&typeof e.data.third==='boolean'))labReference(e.data);
  return
 }
 if(e.data?.type!=='topology-height')return;
 const size=e.data.height;if(Number.isInteger(size)&&size>200&&size<8000)frame.style.height=size+'px';
});
window.addEventListener('hashchange',render);
render()

})();
