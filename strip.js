function initStrip(box,bg){
 const $=s=>box.querySelector(s),t=(b,e)=>bg?b:e;
 box.innerHTML=`<div class="mesh"><canvas role="img"></canvas><div class="figtag"><span></span> ${t("Модел в 3D","3D model")}</div>
 <button class="reset" title="${t("Върни началния изглед","Restore initial view")}" aria-label="${t("Върни началния изглед","Restore initial view")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a9 9 0 1 1 2.5 7M3 4v7h7"/></svg></button>
 <div class="hint">${t("Завъртете с мишка или пръст","Drag to rotate")}</div></div>
 <div class="instrument"><label>${t("Полуусуквания","Half-twists")} <output id="tw"></output><input type="range" min="0" max="4" step="1" value="1" aria-label="${t("Полуусуквания","Half-twists")}"></label>
 <button class="cut"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/></svg><span></span></button></div>
 <div class="readouts" aria-live="polite"></div>`;
 const c=$('canvas'),x=c.getContext('2d'),control=$('input'),cut=$('.cut'),ini=()=>({yaw:-.65,tilt:.53,n:1,slice:false});
 const state=window.stripstate||(window.stripstate=ini());
 const {cos,sin,PI}=Math;
 function draw(){
  const {yaw,tilt,n,slice}=state,W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;
  const ratio=Math.min(2.5,devicePixelRatio||1);
  c.width=W*ratio;c.height=H*ratio;x.scale(ratio,ratio);
  const pts=[],S=160,N=16,mid=N/2;
  for(let i=0;i<=S;i++){
   let u=i*PI*2/S,a=u+yaw,b=n*u/2+.24;
   pts.push(Array.from({length:N+2},(_,j)=>{
    let v=(j-(j>mid?1:0)-mid)*.051+(slice?(j>mid?.09:-.09):0),r=1+v*cos(b);
    let z=v*sin(b),q=r*sin(a);
    return [r*cos(a),q*sin(tilt)-z*cos(tilt),q*cos(tilt)+z*sin(tilt)]
   }))
  }
  let flat=pts.flat(),xx=flat.map(p=>p[0]),yy=flat.map(p=>p[1]),left=Math.min(...xx),right=Math.max(...xx),top=Math.min(...yy),bottom=Math.max(...yy);
  const scale=Math.min((W-32)/(right-left),(H-75)/(bottom-top));
  for(let p of flat){p[0]=(p[0]-(left+right)/2)*scale+W/2;p[1]=(p[1]-(top+bottom)/2)*scale+H/2+3}
  let shade=x.createRadialGradient(0,0,0,0,0,1);shade.addColorStop(0,'rgba(24,87,86,.23)');shade.addColorStop(1,'rgba(24,87,86,0)');
  x.save();x.translate(W/2,H-39);x.scale(W*.43,20);x.fillStyle=shade;x.fillRect(-1,-1,2,2);x.restore();
  let faces=[];
  for(let i=0;i<S;i++)for(let j=0;j<=N;j++){
    if(j===mid)continue;
    let a=pts[i][j],b=pts[i+1][j],d=pts[i][j+1],e=pts[i+1][j+1];
    let A=b.map((v,k)=>(v-a[k])/(k===2?1:scale)),B=d.map((v,k)=>(v-a[k])/(k===2?1:scale)),[l,m,h]=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
    let light=Math.abs((-.3*l-.72*m+.57*h)/Math.hypot(l,m,h));
    let g=Math.min(1,.12+.8*light+.09*a[2]);
    let col=`rgb(${8+155*g**3},${73+147*g},${84+120*g})`;
    faces.push({i,j,a,b,d,e,col,z:a[2]+b[2]+d[2]+e[2]})
  }
  function line(a,b,color,width){x.strokeStyle=color;x.lineWidth=width;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
  x.lineJoin='round';x.lineCap='round';
  for(let {i,j,a,b,d,e,col} of faces.sort((a,b)=>a.z-b.z)){
    x.fillStyle=x.strokeStyle=col;x.lineWidth=.85;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...e);x.lineTo(...d);x.closePath();x.fill();x.stroke();
    if(i%4===0)line(a,d,'rgba(6,63,69,.39)',.7);
    if(j===0||j===N)line(j===0?a:d,j===0?b:e,'#094d54',1.45);
    if(j>0&&j!==mid+1)line(a,b,'rgba(4,61,72,.3)',.58);
    if((j===mid-1||j===mid+1)&&(slice||i%4<2)){
      const p=j===mid-1?d:a,q=j===mid-1?e:b;
      line(p,q,'#fff2cc',3.3);line(p,q,'#ed5f2d',2.2)
    }
  }
 }
 function update(){
  const {n,slice}=state,odd=n%2,parts=slice?2-odd:1,edges=slice?4-2*odd:2-odd;
  control.value=n;$('#tw').value=n;cut.setAttribute('aria-pressed',String(slice));
  $('.cut span').textContent=slice?t('Съедини','Rejoin'):t('Разрежи','Cut');
  const facts=[[t('Части','Pieces'),parts],[t('Гранични окръжности','Boundary circles'),edges],[t('Ориентируема','Orientable'),slice||!odd?t('Да','Yes'):t('Не','No')]];
  $('.readouts').innerHTML=facts.map(([a,b])=>`<div>${a}<strong>${b}</strong></div>`).join('');
  c.setAttribute('aria-label',`${t('Лента','Strip')}, ${n} ${t('полуусуквания','half-twists')}. `+facts.map(a=>a.join(': ')).join(', '));
  draw()
 }
 control.oninput=()=>{state.n=+control.value;update()};cut.onclick=()=>{state.slice=!state.slice;update()};
 $('.reset').onclick=()=>{Object.assign(state,ini());update()};
 let point;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);point=[e.clientX,e.clientY]};
 c.onlostpointercapture=()=>point=null;
 c.onpointermove=e=>{if(!point)return;state.yaw+=(e.clientX-point[0])*.012;state.tilt=Math.max(-1.51,Math.min(1.51,state.tilt+(e.clientY-point[1])*.012));point=[e.clientX,e.clientY];draw()};
 const observer=new ResizeObserver(draw);observer.observe(c);update();return ()=>observer.disconnect()
}
