// 3D model of the G+2 house. Sizes in metres, taken from drawing sheets 1 to 5.
(async()=>{
const $=i=>document.getElementById(i),box=$('model'),END=237,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const names=[[0,'Site and excavation'],[11,'Foundations and plinth'],[42,'Concrete frame'],[88,'Frame and brickwork'],[112,'Brickwork'],[144,'Plaster and waterproofing'],[175,'Tiles, doors and windows'],[203,'Painting'],[237,'Finished']];
let T;try{T=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js')}catch(e){return}
let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,1,200);
scene.add(new T.HemisphereLight(0xeaf6ff,0xb59a78,1.9));
const sun=new T.DirectionalLight(0xfff0d2,2.9);sun.position.set(17,26,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.bias=-.0004;
Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:90});scene.add(sun);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const mt={earth:M(0x9c7550),grass:M(0x86b45c),road:M(0x565a60),conc:M(0xb4b8bd),str:M(0xb4b8bd),wall:M(0xc4674a),trim:M(0xc4674a),glass:M(0x5fb4e0,{roughness:.15}),frame:M(0x2a2c30),door:M(0xe0562b),yellow:M(0xffc61a),leaf:M(0x4f8a3c,{flatShading:true}),bark:M(0x6b4a32),floor:M(0xd9d4ca)};
const geo=new T.BoxGeometry(1,1,1).translate(0,.5,0),parts=[];
const X=x=>x-4.425,Z=y=>6.425-y;
const B=(x0,x1,y0,y1,z,h,mat,a=-1,b=-1,lvl=0)=>{const m=new T.Mesh(geo,mt[mat]);m.position.set(X((x0+x1)/2),z,Z((y0+y1)/2));m.scale.set(x1-x0,h,y1-y0);m.castShadow=m.receiveShadow=true;m.u={h,a,b,lvl};scene.add(m);parts.push(m);return m};
// plot with a pit
B(-1.575,10.425,-4,-1.1,-2.1,2.1,'grass');B(-1.575,10.425,13.95,16,-2.1,2.1,'grass');B(-1.575,-1.1,-1.1,13.95,-2.1,2.1,'grass');B(9.95,10.425,-1.1,13.95,-2.1,2.1,'grass');
B(-1.575,10.425,-4,16,-2.5,.4,'earth');B(-1.575,10.425,-9,-4,-2.5,2.42,'road');
for(let i=0;i<5;i++)B(-1+i*2.4,.2+i*2.4,-6.6,-6.4,-.08,.02,'floor');
const fill=B(-1.1,9.95,-1.1,13.95,-2.1,2.1,'earth'),lawn=B(-1.1,9.95,-1.1,13.95,-.02,.03,'grass',222,237);
const gx=[.175,4.175,8.675],gy=[.175,4.175,8.675,12.675];
for(const x of gx)for(const y of gy){B(x-1.1,x+1.1,y-1.1,y+1.1,-1.95,.45,'conc',11,24);B(x-.175,x+.175,y-.175,y+.175,-1.5,1.6,'conc',24,34)}
B(0,8.85,0,12.85,0,.45,'conc',34,41);
[-.3,-.6,-.9].forEach((d,i)=>B(2.2,3.7,d,d+.3,0,.45-.15*(i),'conc',36,41));
const wall=(ax,p,t,a,b,z,mat,d0,d1,l,op=[])=>{ // ax 'x': runs along x at y=p
  const W=(s,e,zz,h,m=mat,th=t,q0=d0,q1=d1)=>e-s>.01&&(ax=='x'?B(s,e,p-th/2,p+th/2,zz,h,m,q0,q1,l):B(p-th/2,p+th/2,s,e,zz,h,m,q0,q1,l));
  let c=a;for(const [s,w,sill,top,kind] of op){const e=s+w,mid=d0+(d1-d0)*.6;W(c,s,z,2.55);if(sill)W(s,e,z,sill,mat,t,d0,mid);W(s,e,z+top,2.55-top,mat,t,mid,d1);
    if(kind=='w'){W(s,e,z+sill,top-sill,'glass',.05,176,196);for(const k of [s,s+w/2-.03,e-.06])W(k,k+.06,z+sill,top-sill,'frame',.12,176,190);W(s-.15,e+.15,z+top,.1,'yellow',t+.5,180,200)}
    if(kind=='d')W(s,e,z,top,'door',.07,184,200);c=e}W(c,b,z,2.55)};
for(let i=0;i<3;i++){const z=.45+3*i,f=42+23*i,w=88+18.6*i,v=w+18.6;
  for(const x of gx)for(const y of gy)B(x-.18,x+.18,y-.18,y+.18,z,2.6,'str',f,f+11,i);
  const bz=z+2.55,l=i+.5;
  const E=(p,m)=>p<1?.115:p>m?m+.06:p;for(const y of gy)B(.35,8.5,E(y,12.6)-.12,E(y,12.6)+.12,bz,.44,'str',f+10,f+16,l);for(const x of gx)B(E(x,8.6)-.12,E(x,8.6)+.12,.35,12.5,bz,.44,'str',f+10,f+16,l);
  B(0,8.85,0,4.3,z+2.875,.125,'str',f+15,f+23,l);B(0,8.85,6.35,12.85,z+2.875,.125,'str',f+15,f+23,l);B(0,5.5,4.3,6.35,z+2.875,.125,'str',f+15,f+23,l);B(8.56,8.85,4.3,6.35,z+2.875,.125,'str',f+15,f+23,l);
  const W=(s,n)=>[s,n,.9,2.1,'w'],o=.115;
  wall('x',o,.23,0,8.85,z,'wall',w,v,i,i?[W(1,1.5),W(5.5,1.5)]:[W(.35,1.5),[2.4,1.1,0,2.1,'d'],W(5.5,1.5)]);
  wall('x',12.85-o,.23,0,8.85,z,'wall',w,v,i,[W(1.55,1.2),W(5.67,1.5)]);
  wall('y',o,.23,.23,12.62,z,'wall',w,v,i,[W(1.37,1.5),W(5.8,1.2)]);
  wall('y',8.85-o,.23,.23,12.62,z,'wall',w,v,i,[W(1.37,1.5),W(4.7,1.2),[7.3,.6,1.5,2.1,'w'],W(9.9,1.5)]);
  const D=s=>[s,.9,0,2.1];
  wall('x',9.95,.115,.23,4.175,z,'trim',w,v,i,[D(1.2)]);wall('y',4.175,.115,.23,12.62,z,'trim',w,v,i,[D(2.8),D(4.5),[6.9,.75,0,2.1],D(8.9)]);
  wall('x',4.175,.115,4.2,8.62,z,'trim',w,v,i);wall('x',6.46,.115,4.2,8.62,z,'trim',w,v,i);wall('x',8.675,.115,4.2,8.62,z,'trim',w,v,i,[[7.5,.75,0,2.1]]);
  wall('y',5.7,.115,6.5,8.6,z,'trim',w,v,i);wall('y',7.2,.115,6.5,8.6,z,'trim',w,v,i);
  B(.23,8.62,.23,4.1,z,.02,'floor',175,185,i);B(.23,4.1,4.1,12.62,z,.02,'floor',175,185,i);B(4.2,8.62,6.5,12.62,z,.02,'floor',175,185,i);
  for(let k=0;k<10;k++){B(5.5+k*.23,5.73+k*.23,4.3,5.3,z+k*.15,.15,'conc',f+16,f+23,i);B(7.57-k*.23,7.8-k*.23,5.35,6.35,z+1.35+k*.15,.15,'conc',f+16,f+23,i+(i<2?0:.2))}
  B(7.8,8.55,4.3,6.35,z+1.35,.15,'conc',f+16,f+23,i)}
const pr=[126,144,3];B(0,8.85,0,.15,9.45,1,'wall',...pr);B(0,8.85,12.7,12.85,9.45,1,'wall',...pr);B(0,.15,.15,12.7,9.45,1,'wall',...pr);B(8.7,8.85,.15,12.7,9.45,1,'wall',...pr);
const cab=M(0xc4674a);mt.cab=cab;B(4.06,8.8,4.06,6.55,9.45,2.4,'cab',128,144,3);B(3.8,8.95,3.85,6.75,11.85,.12,'conc',138,146,3);
const g=[205,216];B(-1.575,-1.45,-4,16,0,.9,'floor',...g);B(10.3,10.425,-4,16,0,.9,'floor',...g);B(-1.45,10.3,15.88,16,0,.9,'floor',...g);B(-1.45,1.2,-4,-3.88,0,.9,'floor',...g);B(4.2,5,-4,-3.88,0,.9,'floor',...g);
B(2.2,3.7,-3.9,-.9,0,.05,'conc',216,226);
B(5.4,9.4,-3.2,-1.5,.28,.55,'yellow',229,233);B(6.2,8.6,-3.1,-1.6,.83,.5,'glass',231,235);for(const x of [5.9,8.3])B(x,x+.6,-3.25,-1.45,.02,.5,'frame',227,230);
const tree=(x,y,s,a)=>{B(x-.1,x+.1,y-.1,y+.1,0,1.3*s,'bark',a,a+5);for(const [dx,dz,h,r] of [[0,0,1.9,.95],[.4,.3,1.5,.65],[-.4,-.2,1.6,.7]]){const m=new T.Mesh(new T.IcosahedronGeometry(1,1),mt.leaf);m.position.set(X(x)+dx*s,h*s,Z(y)+dz*s);m.scale.setScalar(r*s);m.castShadow=true;m.u={h:r*s,a:a+3,b:a+9,lvl:0,ball:1};scene.add(m);parts.push(m)}};
tree(.2,14.7,1.5,224);tree(8.6,14.6,1.7,226);tree(-.4,-2.6,.9,227);
// tower crane
const crane=new T.Group(),jib=new T.Group();const bar=(p,x,y,z,a,b,c)=>{const m=new T.Mesh(geo,mt.yellow);m.position.set(x,y,z);m.scale.set(a,b,c);m.castShadow=true;p.add(m);return m};
for(const x of [-.45,.45])for(const z of [-.45,.45])bar(crane,x,0,z,.12,15,.12);
for(let i=0;i<15;i++)for(const s of [-.45,.45]){let m=bar(crane,-.45,i,s,.07,1.35,.07);m.rotation.z=-.73;m=bar(crane,s,i,-.45,.07,1.35,.07);m.rotation.x=.73}
bar(crane,0,-2.5,0,2.4,2.5,2.4).material=mt.conc;
for(const z of [-.35,.35])bar(jib,4.2,0,z,16,.12,.12);bar(jib,5.4,.9,0,13.6,.12,.12);for(let i=0;i<13;i++){const m=bar(jib,-.8+i,0,0,.07,1.3,.07);m.rotation.z=i%2?.75:-.75}
bar(jib,-3.2,-1,0,1.4,1.5,1).material=mt.conc;bar(jib,0,0,0,.16,2.6,.16);bar(jib,.7,-1.2,0,1,1.2,1).material=mt.glass;bar(jib,9,-2.4,0,.04,2.4,.04).material=mt.frame;const load=bar(jib,9,-3,0,1.6,.6,.5);load.material=mt.conc;
jib.position.y=15;crane.add(jib);crane.position.set(X(-4.2),0,Z(11));scene.add(crane);

const C=c=>new T.Color(c),mix=(m,cs,t)=>m.color.copy(C(cs[0])).lerp(C(cs[1]),Math.min(1,Math.max(0,(t-144)/28))).lerp(C(cs[2]),Math.min(1,Math.max(0,(t-203)/22)));
let day=END,cut=9,th=.62,ph=1.2,tth=th,tph=ph,ty=6.2,tty=6.2,rad=50,trad=50,raf=0,play=0,last=0;
const rooms=[['Living',2.1,2.1],['Dining',2.1,7],['Kitchen',2.1,11.3],['Bedroom 1',6.4,2.1],['Bedroom 2',6.4,10.8],['Stair',6.4,5.3]],tags=rooms.map(r=>{const e=document.createElement('span');e.textContent=r[0];box.append(e);return e}),v=new T.Vector3();
const draw=()=>{for(const m of parts){const u=m.u;if(m===fill)continue;const p=u.a<0?1:Math.min(1,Math.max(0,(day-u.a)/(u.b-u.a)));m.visible=p>0&&u.lvl<=cut;if(u.ball)m.scale.setScalar(Math.max(.01,u.h*p));else m.scale.y=Math.max(.001,u.h*p)}
  const e=day<11?day/11:day<34?1:Math.max(0,1-(day-34)/6);fill.scale.y=Math.max(.08,2.09-2*e);
  mix(mt.wall,[0xc4674a,0xc9c5bd,0xfdfcf8],day);mix(mt.trim,[0xc4674a,0xc9c5bd,0xf3efe6],day);mix(mt.str,[0xb4b8bd,0xc9c5bd,0xfdfcf8],day);mix(cab,[0xc4674a,0xc9c5bd,0xffc61a],day);
  crane.visible=day>12&&day<200&&cut>3;jib.rotation.y=-.35+Math.sin(day*.07)*.55;
  const k=calm?1:.14;th+=(tth-th)*k;ph+=(tph-ph)*k;ty+=(tty-ty)*k;rad+=(trad-rad)*k;
  const r=rad*Math.max(1,1.15/cam.aspect);cam.position.set(r*Math.sin(ph)*Math.sin(th),ty+r*Math.cos(ph),r*Math.sin(ph)*Math.cos(th));cam.lookAt(0,ty,0);R.render(scene,cam);
  const w=box.clientWidth,h=box.clientHeight,on=cut<3;rooms.forEach((q,i)=>{const s=tags[i].style;s.display=on?'':'none';if(on){v.set(X(q[1]),.6+3*cut,Z(q[2])).project(cam);s.left=(v.x+1)*w/2+'px';s.top=(1-v.y)*h/2+'px'}});
  return Math.abs(tth-th)+Math.abs(tph-ph)+Math.abs(tty-ty)+Math.abs(trad-rad)/20>.002};
const label=()=>{const d=Math.round(day);$('day').value=d;$('stage').textContent=names.filter(n=>n[0]<=d).pop()[1];$('dn').textContent='Day '+d;$('play').textContent=play?'Pause':'Watch it being built'};
const tick=t=>{raf=0;if(play){day=Math.min(END,day+Math.min(60,t-last)*.026);tth+=Math.min(60,t-last)*.00006;if(day>=END)play=0;label()}last=t;if(draw()||play)go()},go=()=>{raf||=requestAnimationFrame(tick)};
const level=l=>{cut=l;if(l<3){play=0;day=END;tph=.62;tty=.6+3*l;trad=37}else{tph=1.2;tty=6.2;trad=50}document.querySelectorAll('#levels button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l==l));label();go()};
const start=()=>{if(cut<3)level(9);if(day>=END)day=0;play=1;last=performance.now();label();go()};
const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();go()};
R.domElement.setAttribute('aria-hidden','true');box.append(R.domElement);box.classList.add('on');$('ctl').hidden=false;
new ResizeObserver(size).observe(box);size();
let px=null,py;box.onpointerdown=e=>{px=e.clientX;py=e.clientY;box.setPointerCapture(e.pointerId)};box.onpointermove=e=>{if(px===null)return;tth-=(e.clientX-px)*.008;if(e.pointerType=='mouse')tph=Math.min(1.42,Math.max(.25,tph-(e.clientY-py)*.006));px=e.clientX;py=e.clientY;go()};box.onpointerup=box.onpointercancel=()=>{px=null};
box.onkeydown=e=>{const d={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(d){tth+=d;e.preventDefault();go()}};
$('day').oninput=e=>{play=0;if(cut<3)level(9);day=+e.target.value;label();go()};$('play').onclick=()=>{if(play){play=0;label()}else start()};
document.querySelectorAll('#levels button').forEach(b=>b.onclick=()=>level(+b.dataset.l));label();
window.houseModel={set:d=>{play=0;day=d;label();for(let i=0;i<90;i++)draw()},level:l=>{level(l);for(let i=0;i<90;i++)draw()}};
if(!calm&&!window.noauto)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();start()}},{threshold:.45}).observe(box);
})();
