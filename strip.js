function initStrip(box,bg){
 const $=s=>box.querySelector(s),t=(b,e)=>bg?b:e;
 box.innerHTML=`<div class="mesh"><canvas role="img"></canvas><div class="figtag"><span></span> ${t("Модел в 3D","3D model")}</div>
 <button class="reset" title="${t("Върни началния изглед","Restore initial view")}" aria-label="${t("Върни началния изглед","Restore initial view")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2.5 7M3 4v7h7"/></svg></button>
 <div class="hint">${t("Завъртете с мишка или пръст","Drag to rotate")}</div></div>
 <div class="v-seam v-opts"><span>${t('Къде да режем?','Where to cut?')}</span><div class="v-buttons"><button data-third="0">${t('По средата','Along the middle')}</button><button data-third="1">${t('На ⅓ от ширината','At one third')}</button></div></div><div class="instrument"><label>${t("Полуусуквания","Half-twists")} <output id="tw"></output><input type="range" min="0" max="4" step="1" value="1" aria-label="${t("Полуусуквания","Half-twists")}"></label>
 <button class="cut"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/></svg><span></span></button></div>
 <div class="v-trace v-slider"><label><span>${t('Проследете стария ръб','Trace the original edge')}</span><output></output><input type="range" min="0" max="200" value="0" step="1" aria-label="${t('Път по стария ръб','Position on the original edge')}"></label><button class="v-play"></button></div>
 <div class="readouts" aria-live="polite"></div><div class="v-strip-note"></div>`;
 const c=$('canvas'),x=c.getContext('2d'),control=$('input'),cut=$('.cut'),ini=()=>({yaw:-.65,tilt:.53,n:1,slice:false,third:0,walk:0});
 const state=window.stripstate||(window.stripstate=ini());
 const {cos,sin,PI}=Math;
 function draw(){
  const {yaw,tilt,n,slice}=state,W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;
  const ratio=Math.min(2.5,devicePixelRatio||1);
  c.width=W*ratio;c.height=H*ratio;x.scale(ratio,ratio);
  const third=state.third,odd=n%2,S=128;
  // A cut on a one-sided strip visits both parallel lines before closing.
  const breaks=third?(odd?[-1,-1/3,1/3,1]:[-1,-1/3,1]):[-1,0,1];
  const layers=breaks.length-1,pts=[],rows=[];
  for(let k=0;k<layers;k++){
   let M=Math.round((breaks[k+1]-breaks[k])*8);
   for(let j=0;j<=M;j++){
    const v=(breaks[k]+(breaks[k+1]-breaks[k])*j/M)*.385+(slice?(k-(layers-1)/2)*(layers===3?.128:.18):0);
    rows.push({k,j,M,v})
   }
  }
  for(let i=0;i<=S;i++){
   let u=i*PI*2/S,a=u+yaw,b=n*u/2+.24;
   pts.push(rows.map(({v})=>{
    let r=1+v*cos(b),z=v*sin(b),q=r*sin(a);
    return [r*cos(a),q*sin(tilt)-z*cos(tilt),q*cos(tilt)+z*sin(tilt)]
   }))
  }
  let flat=pts.flat(),xx=flat.map(p=>p[0]),yy=flat.map(p=>p[1]),left=Math.min(...xx),right=Math.max(...xx),top=Math.min(...yy),bottom=Math.max(...yy);
  const scale=Math.min((W-32)/(right-left),(H-75)/(bottom-top));
  for(let p of flat){p[0]=(p[0]-(left+right)/2)*scale+W/2;p[1]=(p[1]-(top+bottom)/2)*scale+H/2+3}
  let shade=x.createRadialGradient(0,0,0,0,0,1);shade.addColorStop(0,'rgba(24,87,86,.23)');shade.addColorStop(1,'rgba(24,87,86,0)');
  x.save();x.translate(W/2,H-39);x.scale(W*.43,20);x.fillStyle=shade;x.fillRect(-1,-1,2,2);x.restore();
  let faces=[];
  for(let i=0;i<S;i++)for(let j=0;j<rows.length;j++){
    if(rows[j].j===rows[j].M)continue;
    let a=pts[i][j],b=pts[i+1][j],d=pts[i][j+1],e=pts[i+1][j+1];
    let A=b.map((v,k)=>(v-a[k])/(k===2?1:scale)),B=d.map((v,k)=>(v-a[k])/(k===2?1:scale)),[l,m,h]=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
    let light=Math.abs((-.3*l-.72*m+.57*h)/Math.hypot(l,m,h));
    let g=Math.min(1,.12+.8*light+.09*a[2]);
    let col=`rgb(${8+155*g**3},${73+147*g},${84+120*g})`;
    if(slice&&rows[j].k===1&&(third||!odd))col=`rgb(${157+95*g},${69+118*g},${29+74*g})`;
    faces.push({i,j,a,b,d,e,col,z:a[2]+b[2]+d[2]+e[2]})
  }
  function line(a,b,color,width){x.strokeStyle=color;x.lineWidth=width;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
  x.lineJoin='round';x.lineCap='round';
  for(let {i,j,a,b,d,e,col} of faces.sort((a,b)=>a.z-b.z)){
    x.fillStyle=x.strokeStyle=col;x.lineWidth=.85;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...e);x.lineTo(...d);x.closePath();x.fill();x.stroke();
    if(i%4===0)line(a,d,'rgba(6,63,69,.39)',.7);
    const row=rows[j];
    if(row.j)line(a,b,'rgba(4,61,72,.25)',.58);
    if(!row.j||row.j+1===row.M){
     const isTop=!row.j,edge=isTop?row.k:row.k+1,start=isTop?a:d,end=isTop?b:e;
     if(!edge||edge===layers){
       const show=(!edge||odd),lap=(!edge?0:1);
       const traversed=state.walk/100>lap+i/S;
       line(start,end,show&&traversed?'#ffe473':'#094d54',show&&traversed?3.9:1.55)
     }else if(slice||i%4<2){
       line(start,end,'#fff2cc',3.3);line(start,end,'#ba3d21',1.8)
     }
    }
  }
  const pos=state.walk/100,side=odd&&pos>=1&&pos<2?rows.length-1:0;
  const marker=pts[Math.round((pos%1)*S)][side];
  x.beginPath();x.arc(marker[0],marker[1],6,0,2*PI);x.fillStyle='#ffdc45';x.fill();x.strokeStyle='#503e1d';x.lineWidth=2;x.stroke()
 }
 const tracing=$('.v-trace input'),play=$('.v-trace button'),note=$('.v-strip-note');
 let frame=0;
 function pause(){cancelAnimationFrame(frame);frame=0;play.textContent=t('Пусни','Play')}
 function trace(){
  tracing.max=state.n%2?200:100;tracing.value=state.walk;
  $('.v-trace output').textContent=String(+(state.walk/100).toFixed(2)).replace('.',t(',','.'))+' / '+(tracing.max/100);
  draw()
 }
 function update(){
  const {n,slice,third}=state,odd=n%2,parts=slice?(third?2:2-odd):1,edges=slice?(third?4-odd:4-2*odd):2-odd;
  control.value=n;$('#tw').value=n;cut.setAttribute('aria-pressed',String(slice));
  $('.cut span').textContent=slice?t('Съедини','Rejoin'):t('Разрежи','Cut');
  box.querySelectorAll('[data-third]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.third===third));
  note.textContent=!slice?
    (third&&odd?t('Започнете по едната прекъсната линия. След първата обиколка шевът ви отвежда на другата линия. Продължете, докато се върнете в началото.','Start on one dashed line. After one lap the seam takes you to the other line. Continue until you return to your starting point.'):
     t('Жълтата точка следва един ръб, дори когато минава зад лентата. Червеният пунктир показва разреза. Колко парчета очаквате?','The yellow dot follows one edge, even behind the strip. The dashed red line marks the cut. How many pieces do you expect?')):
    (odd?(third?t('Оранжевата част е тясна лента на Мьобиус. Двете крайни ивици образуват една дълга зелена лента с две страни. Двете ленти са зацепени.','The orange piece is a narrow Möbius band. The two outer strips form one long, two-sided green band. The two bands are linked.'):
     t('След едно завъртане около отвора сте в другата половина. Двете половини са една дълга двустранна лента. Опитайте разрез на една трета.','After one circuit around the hole you are in the other half. The two halves make one long, two-sided band. Try cutting at one third.')):
     (third?t('Шевът не разменя страните. Получавате две двустранни ленти, едната два пъти по-широка от другата.','The seam does not exchange sides. You get two two-sided bands, one twice as wide as the other.'):
     t('Шевът връща всяка половина към самата нея. Получавате две еднакво широки двустранни ленти.','The seam takes each half back to itself. You get two two-sided bands of equal width.')));
  const facts=[[t('Части','Pieces'),parts],[t('Гранични окръжности','Boundary circles'),edges],[t('Ориентируема','Orientable'),(!odd||slice&&!third)?t('Да','Yes'):t('Не','No')]];
  $('.readouts').innerHTML=facts.map(([a,b])=>`<div>${a}<strong>${b}</strong></div>`).join('');
  c.setAttribute('aria-label',`${t('Лента','Strip')}, ${n} ${t('полуусуквания','half-twists')}. `+facts.map(a=>a.join(': ')).join(', '));
  pause();trace()
 }
 tracing.oninput=()=>{pause();state.walk=+tracing.value;trace()};
 play.onclick=()=>{
  if(frame){pause();return}
  if(state.walk>=+tracing.max)state.walk=0;
  const from=state.walk,started=performance.now();play.textContent=t('Пауза','Pause');
  const step=now=>{state.walk=Math.min(+tracing.max,from+Math.max(0,Math.floor((now-started)/34)));trace();
   if(state.walk>=+tracing.max)pause();else frame=requestAnimationFrame(step)};
  frame=requestAnimationFrame(step)
 };
 box.querySelectorAll('[data-third]').forEach(btn=>btn.onclick=()=>{state.third=+btn.dataset.third;state.slice=false;state.walk=0;update()});
 control.oninput=()=>{state.n=+control.value;state.walk=0;update()};cut.onclick=()=>{state.slice=!state.slice;update()};
 $('.reset').onclick=()=>{Object.assign(state,ini());update()};
 let point;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);point=[e.clientX,e.clientY]};
 c.onlostpointercapture=()=>point=null;
 c.onpointermove=e=>{if(!point)return;state.yaw+=(e.clientX-point[0])*.012;state.tilt=Math.max(-1.51,Math.min(1.51,state.tilt+(e.clientY-point[1])*.012));point=[e.clientX,e.clientY];draw()};
 const observer=new ResizeObserver(draw);observer.observe(c);update();return ()=>{pause();observer.disconnect()}
}
