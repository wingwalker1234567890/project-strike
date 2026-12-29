/* drive.js — the car, the keys and buttons, the dials and the engine sound of the public PROJECT RUSH, for the Rome night drive (2026-12-23).
   owner: "汽车的物体属性、按键分布等都沿用公网上的赛车模式". Assembled by tools/roma/mkdrive.py from rush/index.html: cars, playerDyn, tilt steering, gauge, engine are that code
   unchanged; what is new is only the glue (positions are x,z here; the road is flat; walls are Rome's own grids). */
window.RUSH=(env=>{
const $=id=>document.getElementById(id),clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const isTouch=matchMedia('(pointer:coarse)').matches||('ontouchstart' in window);
let store={};try{store=JSON.parse(localStorage.getItem('neonrush.v1')||'{}')||{}}catch(e){store={}}
const save=()=>{try{localStorage.setItem('neonrush.v1',JSON.stringify(store))}catch(e){}};
let state='load',prevState='',autoGas=store.ag!==false,muted=false,camMode=0,shake=0,driftTotal=0;
const onKerb=false,cars=[];let player=null,mode='race',diff=1;
const CARS=[
 {name:'疾风 GT',desc:'均衡 · 新手首选',brk:86,color:0x2a62c9,acc:24,max:74,grip:7.6,turn:2.1},
 {name:'Smart 8888',desc:'小巧 · 起步快、转弯灵，极速较低',brk:90,color:0xf0b81a,acc:26,max:64,grip:9,turn:2.6,model:'smart',secret:'smart'},
 {name:'Countach',desc:'超跑 · 极速最高、加速最猛，弯道要早刹车',brk:84,color:0xe8eaee,acc:28,max:85,grip:7.2,turn:2.0,model:'countach'},
 {name:'LM Vision',desc:'耐力赛原型车 · 抓地力强，高速过弯稳',brk:90,color:0xf0f0f0,acc:26,max:82,grip:8.6,turn:2.2,model:'mazda'},
 {name:'F175 方程式',desc:'方程式赛车 · 加速、刹车、过弯都最强，最难驾驭',brk:96,color:0xd40000,acc:30,max:86,grip:9.2,turn:2.4,model:'ferrari'}];
/* owner 2026-12-27: the ice car; same line as in ../rush/index.html */
if(window.__R8URL&&window.__makeIceBody)CARS.push({name:'冰封 R8',desc:'冰雪车身 · 自带冰霜特效，抓地好、出弯快',brk:92,color:0x2f8fe0,acc:28,max:80,grip:8.6,turn:2.2,model:'r8',ice:true});
if(window.__GALURL&&window.__makeGalaxy)CARS.push({name:'银河宾利',desc:'星云车漆 · 行驶时紫光裹身、蓝色尾焰，稳重极速高',brk:90,color:0x7a4fd8,acc:27,max:84,grip:8.2,turn:2.1,model:'gal0',skin:0},
 {name:'冰雪宾利 敞篷',desc:'极地冰雪车漆 · 敞篷，自带冰霜特效，好开',brk:90,color:0x3f78c8,acc:27,max:81,grip:8.5,turn:2.2,model:'gal1',skin:1,ice:true});
if(window.__LAMURL&&window.__makeGalaxy)CARS.push({name:'银河大牛',desc:'深空车漆 · 一眼看进星云里，细闪；行驶时紫光裹身、三道蓝焰',brk:92,color:0x5a35d8,acc:30,max:86,grip:8.4,turn:2.2,model:'gal2',skin:2});
if(window.__APOURL&&window.__makeDragon)CARS.push({name:'火龙 Apollo',desc:'一条火龙活在车身里 · 冲刺时昂首怒吼，身后烈焰，车轮烧红',brk:92,color:0xd8420c,acc:30,max:86,grip:8.5,turn:2.2,model:'gal3',skin:3,fire:true,secret:'dragon'});
let R8I=null,R8M=null,R8P=null;const r8=()=>R8P=R8P||new Promise((ok,no)=>new THREE.GLTFLoader().load(window.__R8URL,r=>{R8I=window.__makeIceBody(THREE,{pano:window.__R8URL.replace(/[^/]*$/,isTouch?'arctic.webp':'arctic_h.webp'),bright:hdr*.8});R8M=R8I.mats8(null);R8M.HEAD.emissiveIntensity=1.2;R8M.TAIL.emissiveIntensity=.7;ok(r.scene)},undefined,no));
const PAINTS=[0xd40000,0xff6a1a,0xffc400,0x2bb34a,0x1fb5c9,0x1f4fd6,0x7a2fd0,0xff4fa3,0xf2f2f2,0x8a9099,0x2a2d33,0x0a0a0c];
const PAINTMAT={countach:/^Material\.012$/,mazda:/^carpaint$/,ferrari:/^CAR_CHASSIS$/};/* smart: one texture for the whole car — cannot be repainted */
const carCol=i=>{const v=store['paint'+i];return v===undefined||v===null?null:v};
const q0=new URLSearchParams(location.search).get('car');/* the Smart is a hidden car (see rush/index.html) */const shut=c=>!!c.secret&&!store[c.secret];let sel=q0!==null&&CARS[+q0]?+q0:CARS[store.car|0]?store.car??2:2;if(shut(CARS[sel]))sel=2;
const keys={},tch={};
addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();
 if(e.repeat)return;if(state==='gate'&&(e.code==='Enter'||e.code==='Space')){env.go();return}
 if(e.code==='KeyP'||e.code==='Escape')togglePause();
 if(e.code==='KeyC')camMode=(camMode+1)%3;
 if(e.code==='KeyR')resetPlayer();
 if(e.code==='KeyM')setMute(!muted)});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(state==='run'||state==='count')togglePause()});
PAD.bind(tch);/* pad.js: fingers, free layout */
/* owner 2026-12-11: tilt steering (gyroscope) for phones and iPads, and vibration feedback on Android.
   The tilt is worked out from the gravity direction in the plane of the screen, whichever way the device is turned, so it is
   the same on iOS and Android and works whether the device is held upright or tipped back. Steering = how far the screen is
   tilted left/right from where it was held when the race started (small dead zone, then proportional, full lock at ~26°). */
const GY={on:false,k:+(store.gs||1),tilt:0,zero:0,ok:0};
function gyroTilt(e){const d2r=Math.PI/180,b=e.beta*d2r,g=e.gamma*d2r;const dx=Math.sin(g)*Math.cos(b),dy=-Math.sin(b),dz=-Math.cos(g)*Math.cos(b);
 /* owner 2026-12-11: on the iPad in landscape the car kept pulling left — the reported screen angle can't be trusted there.
    Which way the screen is turned now comes from gravity itself (the device edge that points up), checked against the
    page's own shape (wider than tall = landscape); the browser's angle is only used when the device lies nearly flat. */
 const land=innerWidth>innerHeight;let o;
 if(land&&Math.abs(dx)>.25)o=dx<0?90:270;else if(!land&&Math.abs(dy)>.25)o=dy<0?0:180;
 else{o=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0);o=((o%360)+360)%360}
 GY.o=o;o*=d2r;
 const sx=Math.cos(o)*dx-Math.sin(o)*dy,sy=Math.sin(o)*dx+Math.cos(o)*dy;return Math.atan2(sx,Math.hypot(sy,dz))/d2r}
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;GY.tilt=gyroTilt(e);GY.ok=performance.now()});
function gyroSteer(){if(!GY.on||performance.now()-GY.ok>800)return null;let a=GY.tilt-GY.zero;const dz=2.2,full=26/GY.k;
 const m=Math.max(0,Math.abs(a)-dz)/(full-dz);return -Math.sign(a)*Math.min(1,Math.pow(m,1.25))}
window.__gyroCenter=()=>{GY.zero=clamp(GY.tilt,-15,15)};
function setSteer(v,fromClick){const msg=$('gyroMsg');
 const apply=on=>{GY.on=on;document.body.classList.toggle('gyro',on);$('gsSeg').hidden=!on;document.querySelectorAll('#steerSeg button').forEach(b=>b.classList.toggle('on',b.dataset.v===(on?'gyro':'btn')));store.steer=on?'gyro':'btn';save()};
 if(v!=='gyro'){apply(false);msg.hidden=true;return}
 const ask=window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function';
 if(ask&&fromClick){DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted'){apply(true);msg.hidden=false;msg.textContent='已开启：开赛时手里拿着的角度就是“正中”。'}else{apply(false);msg.hidden=false;msg.textContent='没有得到“运动与方向”权限，仍用按钮转向。要开启，请重新打开这个页面再选一次并点“允许”。'}}).catch(()=>{apply(false);msg.hidden=false;msg.textContent='这台设备不能使用陀螺仪，仍用按钮转向。'})}
 else if(ask){apply(false)}/* iOS asks again after a reload: needs a tap */
 else{apply(true);msg.hidden=false;msg.textContent='已开启：开赛时手里拿着的角度就是“正中”。';setTimeout(()=>{if(!GY.ok){apply(false);msg.textContent='没有读到陀螺仪数据，仍用按钮转向。'}},1500)}}
/* vibration: Android browsers only (Safari on iPhone / iPad has no vibration for web pages) */
const canVib=isTouch&&typeof navigator.vibrate==='function';let vibOn=store.vib!==false,vibT=0;
function buzz(p){if(!canVib||!vibOn)return;const n=performance.now();if(n-vibT<70)return;vibT=n;try{navigator.vibrate(p)}catch(e){}}
function pInput(){
 const L=keys.ArrowLeft||keys.KeyA||tch.left,R=keys.ArrowRight||keys.KeyD||tch.right,br=keys.ArrowDown||keys.KeyS||tch.brake;
 const own=keys.ArrowUp||keys.KeyW||tch.gas,gas=own||(isTouch&&autoGas&&!br&&!PAD.S.on);
 const gs=(L||R)?null:gyroSteer();
 return {auto:isTouch&&autoGas&&!own,gas:gas?1:0,brake:br?1:0,steer:gs!==null?gs:(L?1:0)-(R?1:0),analog:gs!==null,hb:!!(keys.Space||tch.drift),nitro:!!(keys.ShiftLeft||keys.ShiftRight||keys.KeyN||tch.nitro)}}
function resetPlayer(){if(!player||!(state==='run'||state==='count'))return;env.reset();shake=0}
/* physics() of RUSH for the player, on the flat */
function dyn(c,inp,dt){
 const fx=Math.sin(c.h),fz=Math.cos(c.h),rx=Math.cos(c.h),rz=-Math.sin(c.h);
 let vf=c.vx*fx+c.vz*fz,vl=c.vx*rx+c.vz*rz;const S=c.st;let maxS=S.max,acc=S.acc;
 const useN=inp.nitro&&c.nitro>.01&&vf>5;c.boosting=useN;
 if(useN){maxS*=1.3;acc+=22;c.nitro=Math.max(0,c.nitro-dt*(c.isPlayer?.3:.22))}
 const v0=vf;
 if(inp.gas>0&&vf<maxS)vf+=acc*inp.gas*dt*(1-.55*Math.max(0,vf)/maxS);
 if(inp.brake>0){if(vf>1)vf-=38*inp.brake*dt;else if(vf>-15)vf-=14*inp.brake*dt}
 /* owner 2026-12-14 "手动挡，车不踩油门，怎么感觉象刹车": letting off the gas took off 30 % of the speed every second — at 250 km/h
    that is over 2 g, more than half a full stop. The player's car now coasts like a real one: air drag, rolling resistance and a
    little engine braking (about 0.35 g at 250 km/h, 0.1 g at 70 km/h). AI cars keep their old behaviour so race pace is unchanged. */
 if(!inp.gas&&!inp.brake){if(c.isPlayer){const a=Math.abs(vf);vf-=Math.sign(vf)*(.6+.0004*a*a+.012*a)*dt}else vf-=vf*.3*dt+Math.sign(vf)*1.2*dt;if(Math.abs(vf)<.4)vf=0}
 if(vf>maxS)vf-=(vf-maxS)*1.6*dt;
 if(c.isPlayer){/* owner 2026-12-09: "方向盘一打就过头". Keys / touch buttons are on-off, so the wheel is turned in gradually (slower the
   faster you go, like NFS on a keyboard) and comes back to centre quickly; a tap now gives a small correction, not a swerve */
  const ps=Math.abs(vf),tgt=inp.steer,back=tgt===0||tgt*c.steer<0;const rate=inp.analog?(back?9:6/(1+ps/60)):back?7.5:3.2/(1+ps/45);const d=tgt-c.steer;c.steer+=clamp(d,-rate*dt,rate*dt)}
 playerDyn(c,inp,vf,vl,v0,fx,fz,rx,rz,dt)}
/* player car: a two-axle (bicycle) model. Each axle makes lateral force from its slip angle, capped by tyre grip x load;
   braking/accelerating shifts load between axles, downforce adds grip at speed, the handbrake / brake-tap unloads the rear for drifts,
   and a light stability assist (like ESC) stops it from spinning unless you ask it to */
function playerDyn(c,inp,vf,vl,v0,fx,fz,rx,rz,dt){const S=c.st,m=1300,I=2100,a=1.22,b=1.38,L=a+b,hc=.46,g0=9.81;
 const sp=Math.abs(vf);const dmax=.38/(1+sp/18);const del=c.steer*dmax;
 const down=3.2*vf*vf,mu=1.42+(S.grip-7.6)*.06;
 const Fzf=Math.max(800,(m*g0*b/L)-m*c.ax*hc/L+down*.46),Fzr=Math.max(800,(m*g0*a/L)+m*c.ax*hc/L+down*.54);
 if(inp.hb&&sp>14)c.drifting=true;
 if(inp.brake&&Math.abs(inp.steer)>.3&&vf>22&&!c.drifting&&!c.kick){c.drifting=true;c.kick=.4;c.rr+=Math.sign(inp.steer)*.55}
 if(c.kick>0)c.kick=Math.max(0,c.kick-dt);
 const vx=Math.max(Math.abs(vf),3);
 const af=Math.atan2(vl+a*c.rr,vx)*Math.sign(vf||1)-del,ar=Math.atan2(vl-b*c.rr,vx)*Math.sign(vf||1);
 const Cf=95000,Cr=105000;const rearMu=mu*(inp.hb?.42:c.kick>0?.55:1)*(c.drifting&&inp.gas?.86:1);
 const sat=(F,max)=>max*Math.tanh(F/max);
 const Fyf=sat(-Cf*af,mu*Fzf),Fyr=sat(-Cr*ar,rearMu*Fzr);
 let dvl=(Fyf*Math.cos(del)+Fyr)/m-c.rr*vf,drr=(a*Fyf*Math.cos(del)-b*Fyr)/I;
 vl+=dvl*dt;c.rr+=drr*dt;
 const beta=Math.atan2(vl,vx);
 const assist=c.drifting?.9:4.2;
 const rMax=c.drifting?9:.95*(mu*g0+down/m)/Math.max(sp,4);c.rr+=(clamp(vf*Math.tan(del)/L,-rMax,rMax)-c.rr)*Math.min(1,assist*dt*(sp<6?4:1));
 if(!c.drifting)vl*=1-Math.min(1,1.6*dt);if(Math.abs(beta)>.9){vl*=1-Math.min(1,3*dt)}
 if(sp<3){vl*=1-Math.min(1,6*dt)}
 if(c.drifting&&Math.abs(beta)<.06&&!inp.hb&&c.kick<=0&&sp>0)c.drifting=false;
 vf-=Math.abs(Fyf*Math.sin(del))/m*dt*.6;
 if(inp.hb)vf-=vf*.25*dt;
 c.vx=fx*vf+rx*vl;c.vz=fz*vf+rz*vl;c.vl=vl;c.acc=(vf-v0)/dt;c.vfp=vf;
 c.ax+=(c.acc-c.ax)*Math.min(1,dt*6);c.ay+=(dvl+c.rr*vf-c.ay)*Math.min(1,dt*6);
 c.h+=c.rr*dt;
 if(c.drifting&&Math.abs(vl)>3.5&&sp>14){c.driftPts+=Math.abs(vl)*dt*12;c.nitro=Math.min(1,c.nitro+Math.abs(vl)*dt*.011)}
 else if(!c.drifting&&c.driftPts>0){if(c.driftPts>40){c.combo=c.comboT>0?Math.min(5,(c.combo||1)+1):1;const p=Math.round(c.driftPts*c.combo);pop('漂移 +'+p+(c.combo>1?'  ×'+c.combo:''),'#45c8ff');driftTotal+=p;c.nitro=Math.min(1,c.nitro+.04*c.combo);c.comboT=3}c.driftPts=0}
 if(c.comboT>0){c.comboT-=dt;if(c.comboT<=0)c.combo=0}
 if(sp>60)c.nitro=Math.min(1,c.nitro+dt*.008)}
const gctx=$('gauge').getContext('2d'),mini=$('mini'),mx=mini.getContext('2d');
function drawMini(){const S=300,c=player,{P,N,fin}=env.track(),k=S/2/330,R=S/2-4;mx.clearRect(0,0,S,S);mx.save();mx.beginPath();mx.arc(S/2,S/2,R,0,7);mx.fillStyle='rgba(12,16,26,.62)';mx.fill();mx.clip();
 const fx=Math.sin(c.h),fz=Math.cos(c.h),rx=-Math.cos(c.h),rz=Math.sin(c.h);
 const tp=(x,z)=>{const dx=x-c.x,dz=z-c.z;return [S/2+(dx*rx+dz*rz)*k,S/2-(dx*fx+dz*fz)*k]};
 mx.lineJoin='round';mx.lineCap='round';mx.beginPath();for(let i=0;i<N;i+=3){const p=P[i];const [x,y]=tp(p.x,p.z);i?mx.lineTo(x,y):mx.moveTo(x,y)}
 mx.strokeStyle='rgba(0,0,0,.45)';mx.lineWidth=16;mx.stroke();mx.strokeStyle='#f4f4f6';mx.lineWidth=9;mx.stroke();
 {const [x,y]=tp(P[fin].x,P[fin].z);mx.fillStyle='#ff2f6d';mx.beginPath();mx.arc(x,y,7,0,7);mx.fill()}
 for(const o of cars){if(!o.alive||o.isPlayer||o.idle||Math.abs(o.prog-player.prog)>400)continue;const [x,y]=tp(o.pos.x,o.pos.z);mx.fillStyle=o.kind==='traffic'?'#9aa0aa':o.kind==='police'?(blinkT<.5?'#ff3040':'#3a6bff'):'#ff3b4e';mx.beginPath();mx.arc(x,y,o.kind==='traffic'?5:8,0,7);mx.fill();mx.strokeStyle='#fff';mx.lineWidth=2;if(o.kind==='ai')mx.stroke()}
 mx.fillStyle='#2f8cff';mx.strokeStyle='#fff';mx.lineWidth=3;mx.beginPath();mx.moveTo(S/2,S/2-17);mx.lineTo(S/2+12,S/2+13);mx.lineTo(S/2,S/2+6);mx.lineTo(S/2-12,S/2+13);mx.closePath();mx.fill();mx.stroke();
 mx.restore();mx.strokeStyle='rgba(255,255,255,.75)';mx.lineWidth=4;mx.beginPath();mx.arc(S/2,S/2,R,0,7);mx.stroke();
 const nx=S/2+(-rz)*(R-24),ny=S/2-(-fz)*(R-24);mx.font='bold 30px system-ui,sans-serif';mx.textAlign='center';mx.textBaseline='middle';mx.fillStyle='#fff';mx.fillText('N',nx,ny)}
function drawGauge(sp,rv,gear){const g=gctx,cx=230,cy=226,R=192;g.clearRect(0,0,460,460);
 const a0=Math.PI*.75,a1=Math.PI*2.25,va=v=>a0+(a1-a0)*v/10;
 g.beginPath();g.arc(cx,cy,R+16,0,7);const bg=g.createRadialGradient(cx,cy,40,cx,cy,R+16);bg.addColorStop(0,'rgba(12,16,26,.75)');bg.addColorStop(1,'rgba(12,16,26,.35)');g.fillStyle=bg;g.fill();
 g.lineCap='butt';g.lineWidth=12;g.strokeStyle='rgba(255,255,255,.2)';g.beginPath();g.arc(cx,cy,R,a0,a1);g.stroke();
 g.strokeStyle='#ff2f4a';g.beginPath();g.arc(cx,cy,R,va(8),a1);g.stroke();
 g.strokeStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(cx,cy,R,a0,va(Math.min(rv,8)));g.stroke();
 g.fillStyle='#fff';g.font='italic 30px "Russo One",system-ui';g.textAlign='center';g.textBaseline='middle';
 for(let v=0;v<=10;v+=.5){const a=va(v),ci=Math.cos(a),si=Math.sin(a),r1=v%1?R-20:R-32;g.strokeStyle=v>=8?'#ff4a5e':'#fff';g.lineWidth=v%1?3:5;g.beginPath();g.moveTo(cx+ci*r1,cy+si*r1);g.lineTo(cx+ci*(R-8),cy+si*(R-8));g.stroke();
  if(!(v%1)){g.fillStyle=v>=8?'#ff4a5e':'#fff';g.fillText(v,cx+ci*(R-56),cy+si*(R-56))}}
 const na=va(rv);g.strokeStyle='#ff3b5c';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(cx+Math.cos(na)*58,cy+Math.sin(na)*58);g.lineTo(cx+Math.cos(na)*(R-14),cy+Math.sin(na)*(R-14));g.stroke();
 g.fillStyle='#fff';g.font='italic 96px "Russo One",system-ui';g.fillText(Math.round(sp*3.6),cx,cy-6);
 g.font='22px system-ui,sans-serif';g.fillStyle='#d8d8e0';g.fillText('km/h',cx+120,cy-32);
 g.font='italic 64px "Russo One",system-ui';g.fillStyle='#fff';g.fillText(gear,cx,cy+80);
 g.font='bold 20px system-ui,sans-serif';g.fillStyle='rgba(230,230,240,.75)';g.fillText('ABS',cx-62,cy+150);g.fillText('TCS',cx,cy+156);g.fillText('ESC',cx+62,cy+150)}
const SLc=$('sl'),SLx=SLc.getContext('2d'),SLp=[];for(let i=0;i<90;i++)SLp.push({a:Math.random()*6.283,r:Math.random(),v:.6+Math.random()*.9,w:.6+Math.random()*1.4});
let slOn=false;
function drawSL(r,boost){const I=clamp((r-.55)/.4,0,1)*.55+(boost?.6:0);const W=innerWidth,H=innerHeight;
 if(I<=.01){if(slOn){SLx.clearRect(0,0,SLc.width,SLc.height);slOn=false}return}slOn=true;
 const dpr=Math.min(devicePixelRatio,1.5);if(SLc.width!==Math.round(W*dpr)){SLc.width=Math.round(W*dpr);SLc.height=Math.round(H*dpr)}
 const x=SLx;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);const cx=W/2,cy=H*.5,D=Math.hypot(W,H)*.55;
 if(boost){const gr=x.createRadialGradient(cx,cy,D*.35,cx,cy,D);gr.addColorStop(0,'rgba(20,40,80,0)');gr.addColorStop(1,'rgba(30,70,160,.28)');x.fillStyle=gr;x.fillRect(0,0,W,H)}
 x.lineCap='round';const sp=(boost?2.6:1.5)*(.5+r);
 for(const p of SLp){p.r+=p.v*sp*.016*(.3+p.r);if(p.r>1.05){p.r=.32+Math.random()*.1;p.a=Math.random()*6.283}
  const r0=D*p.r,r1=r0+D*(.06+.16*I)*p.v,ca=Math.cos(p.a),sa=Math.sin(p.a);const al=I*Math.min(1,(p.r-.32)*3)*.55;
  x.strokeStyle=boost?`rgba(190,225,255,${al})`:`rgba(255,250,240,${al*.8})`;x.lineWidth=p.w*(boost?1.6:1);x.beginPath();x.moveTo(cx+ca*r0,cy+sa*r0);x.lineTo(cx+ca*r1,cy+sa*r1);x.stroke()}}
function pop(t,col){const d=document.createElement('div');d.className='pop';d.textContent=t;d.style.color=col;$('pops').appendChild(d);setTimeout(()=>d.remove(),1400)}
function hud(){const c=player,sp=Math.hypot(c.vx,c.vz),vf=Math.max(0,c.vfp||0),gs=(c.top||c.st.max)/6;
 const gear=c.vfp<-1?'R':Math.min(6,Math.floor(vf/gs)+1),w=typeof gear==='number'?(vf-(gear-1)*gs)/gs:.2;const rpm=gear===1?.12+w*.88:.38+w*.62;c.rv=(c.rv||1)+((1+rpm*8.5+(c.boosting?.4:0))-(c.rv||1))*.3;
 drawGauge(sp,c.rv,gear);
 const hn=$('hN');hn.style.width=(c.nitro*100).toFixed(1)+'%';hn.classList.toggle('full',c.nitro>.98);
 drawSL(sp/(c.top||c.st.max)*.9,c.boosting);
 {const d=$('drift');if(c.driftPts>20){const m=c.comboT>0?Math.min(5,(c.combo||1)+1):1;d.innerHTML='漂移 <b class="num">'+Math.round(c.driftPts)+'</b>'+(m>1?'<i class="num">×'+m+'</i>':'')}else d.textContent=''}
 drawMini()}
let AC=null,au=null;
function initAudio(){if(AC){AC.resume&&AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();
 const master=AC.createGain();master.gain.value=muted?0:.5;master.connect(AC.destination);env.audio(AC,master);
 /* engine: three detuned oscillators through soft distortion, a resonant low-pass and a gain we can duck on gear shifts */
 const os=[['sawtooth',1,0],['sawtooth',2,7],['square',.5,-5],['triangle',3,3]].map(([t,m,d])=>{const o=AC.createOscillator();o.type=t;o.detune.value=d;o.m=m;return o});
 const ws=AC.createWaveShaper();{const n=1024,cu=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;cu[i]=Math.tanh(x*2.6)}ws.curve=cu}
 const mixG=AC.createGain();mixG.gain.value=.35;const og=[.5,.32,.4,.12];os.forEach((o,k)=>{const gg=AC.createGain();gg.gain.value=og[k];o.connect(gg);gg.connect(mixG);o.start()});
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=800;lp.Q.value=4;const eg=AC.createGain();eg.gain.value=0;const duck=AC.createGain();duck.gain.value=1;
 mixG.connect(ws);ws.connect(lp);lp.connect(duck);duck.connect(eg);eg.connect(master);
 const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),dd=buf.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
 const mk=(type,f,qq)=>{const s=AC.createBufferSource();s.buffer=buf;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=qq;const g=AC.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(master);s.start();return {g,fl}};
 const sq=mk('bandpass',1700,6),wd=mk('lowpass',600,.7),sc=mk('bandpass',2600,2),nx=mk('highpass',1400,.7),rd=mk('lowpass',160,1);
 const so=AC.createOscillator();so.type='triangle';const sg=AC.createGain();sg.gain.value=0;so.connect(sg);sg.connect(master);so.start();
 au={master,os,lp,eg,duck,sq,wd,sc,nx,rd,so,sg,buf,gear:1,thr:0,mixG};
 /* owner 2026-12-10: real engine recordings replace the synth once they are loaded — "Car Engine Loop 96kHz, 4s" by qubodup
    (CC-BY 3.0), pitched with the rpm (see below). Earlier a second CC0 loop was
    cross-faded in too (removed 2026-12-10). The old synth stays as a fallback if the file cannot be loaded. */
 const ld=u=>fetch(u).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no)));
 /* owner 2026-12-10: "一直国威国威" — the low loop (0.84 s) repeated audibly and beat against the second recording. Now only the
    qubodup recording is used, and to hide its 4 s loop it is played by two voices: every 2–3.5 s a new voice starts at a random
    point of the recording and cross-fades over the old one, so no pattern repeats. */
 ld('../rush/audio/engine_hi.wav').then(hi=>{const E={buf:hi,f0:87,rate:1,v:[],nextT:0,g:AC.createGain()};E.g.gain.value=0;E.g.connect(lp);
  E.spawn=t=>{const s=AC.createBufferSource();s.buffer=hi;s.loop=true;s.playbackRate.value=E.rate;const g=AC.createGain();g.gain.value=0;s.connect(g);g.connect(E.g);s.start(t,Math.random()*hi.duration);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.45);for(const o of E.v){o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+.45);o.s.stop(t+.5)}
   E.v=[{s,g}];E.nextT=t+2+Math.random()*1.5};
  E.spawn(AC.currentTime+.02);au.smp=E;window.__smp=1;mixG.gain.setTargetAtTime(0,AC.currentTime,.1);lp.Q.value=.7}).catch(()=>{})}catch(e){AC=null}}
function setMute(m){muted=m;if(au)au.master.gain.setTargetAtTime(m?0:.5,AC.currentTime,.05)}
/* owner 2026-12-09: background music — "Asphalt Kings" for the race and the menu, "Redline Pursuit" for the police chase.
   Streamed from <audio> elements through the game's master gain (so M / mute silences it too, and it works on iPad,
   where an <audio> element's own volume cannot be set). Quieter in the menu and while paused; ♪ turns it off and on. */
const MUS={el:{},g:null,cur:null,on:true};try{MUS.on=localStorage.getItem('rush_music')!=='off'}catch(_){}
function musicInit(){if(MUS.g||!AC||!au)return;try{MUS.g=AC.createGain();MUS.g.gain.value=0;MUS.g.connect(au.master);
  for(const [k,f] of [['race','../rush/music/asphalt_kings.mp3'],['cop','../rush/music/redline_pursuit.mp3']]){const a=new Audio(f);a.loop=true;a.preload='auto';a.crossOrigin='anonymous';a.setAttribute('playsinline','');AC.createMediaElementSource(a).connect(MUS.g);MUS.el[k]=a}}catch(e){MUS.g=null}}
function musicTick(){if(!AC||!au)return;musicInit();if(!MUS.g)return;
  const want=(state==='run'||state==='count'||state==='pause'||state==='done'||state==='over')&&mode==='cop'?'cop':'race';
  if(MUS.cur!==want){const old=MUS.el[MUS.cur];if(old)old.pause();MUS.cur=want;const a=MUS.el[want];if(a){try{a.currentTime=0}catch(_){}const p=a.play();p&&p.catch&&p.catch(()=>{MUS.cur=null})}}
  else{const a=MUS.el[want];if(a&&a.paused&&MUS.on){const p=a.play();p&&p.catch&&p.catch(()=>{})}}
  const v=!MUS.on?0:state==='run'||state==='count'?.5:state==='pause'?.18:.3;MUS.g.gain.setTargetAtTime(v,AC.currentTime,.35)}
setInterval(musicTick,250);window.__mus=MUS;
document.getElementById('musBtn').addEventListener('click',e=>{e.preventDefault();MUS.on=!MUS.on;try{localStorage.setItem('rush_music',MUS.on?'on':'off')}catch(_){}e.currentTarget.style.opacity=MUS.on?1:.45;initAudio();musicTick()});
document.getElementById('musBtn').style.opacity=MUS.on?1:.45;
function burst(t,dur,type,f,q,vol){const s=AC.createBufferSource();s.buffer=au.buf;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(au.master);s.start(t,Math.random()*1.5);s.stop(t+dur+.02)}
function sfxHit(j){buzz(Math.round(Math.min(160,25+j*7)));if(!au)return;const t=AC.currentTime;burst(t,.35,'lowpass',700,1,Math.min(.9,j/20));burst(t,.12,'bandpass',2200,3,Math.min(.4,j/40))}
/* owner 2026-12-10: "换挡声太频繁、太重复" — every shift now sounds a little different: how deep and long the engine dips, the
   pitch of the clunk, and now and then a turbo "pssh" or an exhaust crackle instead of the same click every time */
function sfxShift(hard){const t=AC.currentTime,dip=rnd(.22,.5)*(hard?.8:1.2),len=rnd(.12,.22);au.duck.gain.cancelScheduledValues(t);au.duck.gain.setValueAtTime(Math.min(.7,dip),t);au.duck.gain.linearRampToValueAtTime(1,t+len);
 const r=Math.random();burst(t,rnd(.06,.11),'bandpass',rnd(180,340),rnd(1.5,3),rnd(.25,.45)*(hard?1:.6));
 if(r<.3)burst(t+.01,rnd(.18,.3),'highpass',rnd(2500,4200),.8,rnd(.06,.11));
 else if(r<.5&&hard)sfxPops(1+((Math.random()*2)|0));
 else if(r<.7)burst(t+.02,.04,'highpass',rnd(2600,3600),1,rnd(.05,.1))}
function sfxPops(n){const t=AC.currentTime;for(let k=0;k<n;k++){const tt=t+.05+k*rnd(.05,.12);burst(tt,.05,'bandpass',rnd(500,900),1.5,rnd(.25,.5))}}
function sfxNitro(){const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(900,t+.5);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+.6);const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;o.connect(f);f.connect(g);g.connect(au.master);o.start(t);o.stop(t+.65);burst(t,.5,'highpass',1500,.7,.25)}
function updAudio(){if(!au)return;const t=AC.currentTime,c=player,sp=Math.max(0,c.vfp||0),gs=(c.top||c.st.max)/5;
 /* 5 gears with hysteresis: no shift up and down again when the speed hovers at a gear boundary, and at least 0.9 s per gear */
 if(!au.gT)au.gT=0;let gear=au.gear||1;const okT=t-au.gT>.9;
 if(sp>gear*gs*1.0&&gear<5&&okT)gear++;else if(gear>1&&sp<(gear-1)*gs-.18*gs&&okT)gear--;if(sp<3)gear=1;
 const w=clamp((sp-(gear-1)*gs)/gs,-.2,1.12),rpm=clamp(gear===1?.15+w*.85:.32+w*.68,.12,1.08);c.gear=gear;
 const run=state==='run'||state==='count'||state==='done';const thr=run?(window.__auto?1:pInput().gas):0;
 if(gear!==au.gear)au.gT=t;if(run&&gear>au.gear&&sp>8&&t-(au.sT||0)>1.4){sfxShift(thr>.6);au.sT=t;buzz(12)}au.gear=gear;
 if(run&&au.thr>0&&thr===0&&rpm>.6&&sp>20)sfxPops(2+((Math.random()*3)|0));au.thr=thr;
 if(c.boosting&&!au.wb){sfxNitro();buzz([35,40,60])}au.wb=c.boosting;
 const f0=34+rpm*150+(c.boosting?12:0);for(const o of au.os)o.frequency.setTargetAtTime(f0*o.m,t,.03);
 if(au.smp){const E=au.smp;E.rate=clamp(f0/E.f0,.5,2.4);if(t>E.nextT)E.spawn(t+.02);for(const o of E.v)o.s.playbackRate.setTargetAtTime(E.rate,t,.03);E.g.gain.setTargetAtTime(1.5+thr*.9,t,.05);
  au.lp.frequency.setTargetAtTime(600+rpm*3800+thr*3200,t,.05)}else
 au.lp.frequency.setTargetAtTime(260+rpm*2100+thr*900,t,.05);au.eg.gain.setTargetAtTime(run?.07+thr*.08+(c.boosting?.05:0):0,t,.08);
 const slip=Math.abs(c.vl||0);au.sq.g.gain.setTargetAtTime(run&&(c.drifting||slip>5)&&sp>10?Math.min(.22,slip*.018):0,t,.05);au.sq.fl.frequency.setTargetAtTime(1300+slip*40+Math.sin(t*17)*120,t,.05);
 au.wd.g.gain.setTargetAtTime(run?Math.min(.28,sp*.0035):0,t,.1);au.wd.fl.frequency.setTargetAtTime(300+sp*14,t,.1);
 au.rd.g.gain.setTargetAtTime(run?Math.min(.35,sp*.005):0,t,.1);
 au.nx.g.gain.setTargetAtTime(run&&c.boosting?.13:0,t,.06);
 if(!au.rb){const g=AC.createGain();g.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=260;const o1=AC.createOscillator(),o2=AC.createOscillator();o1.type='square';o2.type='triangle';o1.connect(lp);o2.connect(lp);lp.connect(g);g.connect(au.master);o1.start();o2.start();au.rb={g,o1,o2}}
 {const f=Math.max(6,sp/1.5);au.rb.o1.frequency.setTargetAtTime(f,t,.03);au.rb.o2.frequency.setTargetAtTime(f*2,t,.03);au.rb.g.gain.setTargetAtTime(run&&onKerb?Math.min(.3,.12+sp*.004):0,t,.03);if(run&&onKerb&&t-(au.kv||0)>.13){au.kv=t;buzz(14)}}
 c.scrape=(c.scrape||0)-1/60;au.sc.g.gain.setTargetAtTime(run&&c.scrape>0&&sp>6?Math.min(.3,sp*.006):0,t,.03);au.sc.fl.frequency.setTargetAtTime(1800+Math.random()*1600,t,.02);
 siren(t,run&&mode==='cop')}

const flameU={value:0};
function merge(gs){const P=[],U=[],I=[];let n=0;for(const g of gs){P.push(...g.attributes.position.array);U.push(...g.attributes.uv.array);for(const i of g.index.array)I.push(i+n);n+=g.attributes.position.count}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g}
const flameG=(()=>{const a=new THREE.PlaneGeometry(1.7,.5,1,1);a.rotateX(-Math.PI/2);a.rotateY(Math.PI/2);a.translate(0,0,-.83);const b=a.clone();b.rotateZ(Math.PI/2);return merge([a,b])})();
const flameMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:flameU,hdr:{value:1}},
 vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float t,hdr;varying vec2 vU;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=vU.x;float y=vU.y-.5;
  float w=mix(.2,.03,pow(x,.7))*(1.+.35*n(vec2(x*9.-t*38.,t*7.)));
  float core=exp(-y*y/(w*w*.5));float outer=exp(-y*y/(w*w*3.));
  float shock=.75+.25*cos(x*42.-t*6.)*smoothstep(.0,.15,x)*(1.-smoothstep(.45,.7,x));
  float tail=1.-smoothstep(.35,1.,x+.25*n(vec2(x*6.-t*30.,y*8.)));
  vec3 cHot=vec3(.75,.9,1.),cBlue=vec3(.18,.38,1.),cTip=vec3(.55,.25,.9);
  vec3 col=mix(cHot,cBlue,smoothstep(.0,.3,x));col=mix(col,cTip,smoothstep(.4,.9,x)*.7);col=mix(col,cHot*1.4,core*(1.-smoothstep(.0,.25,x))*.7);
  float a=(core*1.4+outer*.5)*shock*tail*smoothstep(0.,.04,x);
  gl_FragColor=vec4(col*a*1.6*hdr,1.);}`});
/* ===== opponents, police chase and online races for the Rome drive (2026-12-23; owner: "把对手和警察追捕和联机，加进去") =====
   RUSH's own code for the drivers, collisions, the chase and the rooms, on one long line through all four stages ("route"): the other cars live on that line whatever stage is
   loaded, so nobody has to wait for anybody's download. LO/HI: how far left and right of the line a car can be at each point (worked out from the squares' obstacle grids by
   tools/roma/lanes.cjs). Far cars and the mirror image use the light copies in ../rush/car/lo.glb. */
let P=[],T=[],Nm=[],LO=[],HI=[],K=[],SQg=[],N=0,GF=0,G0=0;const step=2,cl=i=>i<0?0:i>N-1?N-1:i,wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
function route(r){({P,T,Nm,LO,HI,SQ:SQg,fin:GF,start:G0}=r);N=P.length;K=P.map((_,i)=>Math.abs(wrapA(Math.atan2(T[cl(i+6)].x,T[cl(i+6)].z)-Math.atan2(T[cl(i-6)].x,T[cl(i-6)].z))));for(let q=0;q<2;q++){LO=LO.map((_,i)=>{let m=-99;for(let j=-4;j<=4;j++)m=Math.max(m,LO[cl(i+j)]);return m});HI=HI.map((_,i)=>{let m=99;for(let j=-4;j<=4;j++)m=Math.min(m,HI[cl(i+j)]);return m})}
 for(let i=0;i<N;i++)if(HI[i]<LO[i]+.4){const m=(HI[i]+LO[i])/2;LO[i]=m-.2;HI[i]=m+.2}}
const AICOL=[0xe8b512,0xe9e9ec,0x18181b,0xd8571b,0x2f8a5a],AINAME=['Marco','Elise','Luca','Sofia','Matteo'];
/* owner 2026-12-27: the Bentley in two finishes (../rush/fx-galaxy.js), loaded when somebody drives it */
const GAL=[null,null,null,null],GALS={},GURL=k=>k===3?window.__APOURL:k===2?window.__LAMURL:window.__GALURL;let GALC=null;
const gal=k=>GAL[k]=GAL[k]||(GALS[GURL(k)]=GALS[GURL(k)]||new Promise((ok,no)=>new THREE.GLTFLoader().load(GURL(k),r=>ok(r.scene),undefined,no))).then(s=>{const lo=isTouch,IB=k===1?window.__makeIceBody(THREE,{pano:'../rush/car/'+(lo?'arctic.webp':'arctic_h.webp'),bright:hdr*.55,snow:.42}):null,DG=k===3?window.__makeDragon(THREE,{dir:GURL(k).replace(/[^/]*$/,''),low:lo,q:GURL(k).replace(/^[^?]*/,'')}):null,X=window.__makeGalaxy(THREE,{spec:k===3?'apollo':k===2?'lambo':'bentley',dragon:DG,tex:GURL(k).replace(/[^/]*$/,lo?'galaxy.webp':'galaxy_h.webp'),ice:IB,bright:hdr*.8,ani:lo?4:8,low:lo});X.src=s;X.IB=IB;X.DG=DG;return X});
function galTick(dt,camera,car,state,sc){if(!GALC)return;const {X,c}=GALC;if(CARS[sel].skin!==c.k){X.trails.visible=false;if(X.DG)X.DG.rest();GALC=null;return}if(X.trails.parent!==sc)sc.add(X.trails);const v=Math.hypot(car.vx,car.vz),on=state==='run'||state==='done';
 const p=on&&camMode!==2?Math.min(1,.55*clamp((v-5)/32,0,1)+(car.boosting?.55:0)+(car.drifting?.2:0)):0;X.tick(dt,c,p,camera);if(X.IB)X.IB.tick(dt,window.__ice&&window.__ice.on?window.__ice.power():0);if(X.DG)X.DG.game(dt,{boost:car.boosting,v,run:state==='run'},AC,au&&au.master)}
/* --- models --- */
const gl_=new THREE.GLTFLoader(),HI_={},LOW={};let lowP=null,scene=null,envMap=null;
const prep=o=>{o.traverse(m=>{if(!m.isMesh)return;for(const t of[].concat(m.material)){if(t.transmission){t.transmission=0;t.transparent=true;t.opacity=.55;t.depthWrite=false}t.envMapIntensity=1.2;if(envMap)t.envMap=envMap}});return o};
const lows=()=>lowP=lowP||new Promise(k=>gl_.load('../rush/car/lo.glb',r=>{r.scene.traverse(m=>{if(m.isMesh){LOW[m.name]=m;const pt=/_paint$/.test(m.name);m.material=new THREE.MeshStandardMaterial({vertexColors:!pt,roughness:.42,metalness:.25,envMapIntensity:1.2});if(envMap)m.material.envMap=envMap}});k()},undefined,e=>{console.error('lo',e);k()}));
const HF={gt3r:['gt3r',0,0],police:['police',5.04,0],smart:['smart',3.49,0],countach:['countach',4.87,Math.PI],mazda:['mazda',4.75,0],ferrari:['ferrari',5.6,0]};
const high=k=>HI_[k]=HI_[k]||new Promise(ok=>{const f=HF[k];gl_.load('../rush/car/'+(f?f[0]:k)+'.glb',r=>{if(!f){ok(prep(r.scene));return}const o=r.scene,w=new THREE.Group();o.rotation.y=f[2];w.add(o);if(f[1]){w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);o.scale.setScalar(f[1]/(bb.max.z-bb.min.z));w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);o.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2)}ok(prep(w))},undefined,e=>{console.error('car',k,e);ok(null)})});
let TRAF=null;const traffic=()=>TRAF=TRAF||high('traffic16').then(s=>s?s.children.slice().map(n=>{const w=new THREE.Group();w.add(n);w.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(w);n.position.x-=(b.min.x+b.max.x)/2;n.position.z-=(b.min.z+b.max.z)/2;n.position.y-=b.min.y;return {w,len:b.max.z-b.min.z,wid:b.max.x-b.min.x}}):[]);
/* a car on the road: g > body > [near model, far model]; meshes come in when they are loaded */
function makeCar(kind,key,color,pick){const g=new THREE.Group(),body=new THREE.Group(),m={g,body,hi:null,lo:null,len:HF[key]?HF[key][1]||4.7:4.4,wid:2,key,dead:false};g.rotation.order='YXZ';g.add(body);scene.add(g);
 if(kind==='traffic'){traffic().then(l=>{if(m.dead||!l.length)return;const q=l[pick%l.length];m.lo=q.w.clone(true);m.len=q.len;m.wid=q.wid;body.add(m.lo)});return m}
 lows().then(()=>{if(m.dead)return;const w=new THREE.Group();for(const n of[key,key+'_paint'])if(LOW[n]){const q=LOW[n].clone();if(/_paint/.test(n)){q.material=q.material.clone();q.material.color.setHex(color).convertSRGBToLinear();q.material.metalness=.45;q.material.roughness=.3}w.add(q)}m.lo=w;body.add(w)});
 if(key==='r8'){m.len=4.43;m.wid=1.94;r8().then(s=>{if(m.dead)return;for(const k of['hi','lo']){const c=R8I.car8(s,R8M);if(envMap)for(const q in R8M)R8M[q].envMap=envMap;c.g.visible=false;m[k]=c.g;body.add(c.g)}}).catch(e=>console.error('r8',e));return m}
 if(/^gal\d$/.test(key)){const k=+key[3];m.len=[4.87,4.87,4.95,5.05][k];m.wid=[1.95,1.95,2.03,2.04][k];gal(k).then(X=>{if(m.dead)return;for(const h of['hi','lo']){const c=X.game(X.src,k,k===1,false);if(envMap)c.g.traverse(o=>{if(o.isMesh)o.material.envMap=envMap});c.g.visible=false;m[h]=c.g;body.add(c.g)}}).catch(e=>console.error('gal',e));return m}
 high(key).then(t=>{if(!t||m.dead)return;const w=t.clone(true);if(key==='gt3r'){const pm=new THREE.MeshPhysicalMaterial({color:new THREE.Color(color).convertSRGBToLinear(),metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.06,envMap,envMapIntensity:1.2});w.traverse(q=>{if(q.isMesh&&q.material.name==='EXT_Carpaint_Inst')q.material=pm})}w.visible=false;m.hi=w;body.add(w)});return m}
function newCar(kind,st,color,key,pick){return {kind,st,m:makeCar(kind,key,color,pick||0),pos:new THREE.Vector3(),y:0,h:0,vx:0,vz:0,vl:0,vfp:0,idx:0,prog:0,off:0,steer:0,drifting:false,nitro:.35,boosting:false,wreck:0,spin:0,roll:0,pitch:0,rr:0,air:0,sPv:0,sRv:0,ax:0,ay:0,acc:0,
 lane:0,laneT:0,laneHome:0,laneTimer:0,finished:false,finishT:0,nm:0,stuck:0,alive:true,isPlayer:false,name:'',col:'#ccc'}}
function place(c,i,lane,v){i=cl(Math.round(i));lane=clamp(lane,LO[i],HI[i]);c.idx=i;c.prog=i;c.pos.set(P[i].x+Nm[i].x*lane,0,P[i].z+Nm[i].z*lane);c.h=Math.atan2(T[i].x,T[i].z);c.vx=Math.sin(c.h)*(v||0);c.vz=Math.cos(c.h)*(v||0);c.vl=0;c.off=c.lane=c.laneT=c.laneHome=lane}
const drop=c=>{c.alive=false;c.m&&(c.m.dead=true,scene.remove(c.m.g))};
function clearCars(){for(const c of cars)if(c!==player)drop(c);cars.length=0}
/* where a car is on the line, and the edge of the road (police in a square may leave the line: there the square's own grid counts) */
function track(c){let bi=c.idx,bd=1e18;for(let j=-24;j<=24;j++){const i=cl(c.idx+j),d=(c.pos.x-P[i].x)**2+(c.pos.z-P[i].z)**2;if(d<bd){bd=d;bi=i}}c.idx=bi;const p=P[bi],n=Nm[bi],t=T[bi],d=(c.pos.x-p.x)*n.x+(c.pos.z-p.z)*n.z;c.prog=bi+((c.pos.x-p.x)*t.x+(c.pos.z-p.z)*t.z)/step;c.off=d;
 if(c.kind==='police'&&SQg[bi]){const g=env.grid(c.pos.x,c.pos.z);if(g===0){c.fx=c.pos.x;c.fz=c.pos.z;return}if(g===1&&c.fx!==undefined&&Math.hypot(c.fx-c.pos.x,c.fz-c.pos.z)<6){c.pos.x=c.fx;c.pos.z=c.fz;c.vx*=-.35;c.vz*=-.35;c.h+=rnd(-.5,.5);return}}
 const fx=Math.sin(c.h),fz=Math.cos(c.h),sn=Math.abs(fx*n.x+fz*n.z),lo=LO[bi]-.35+sn*1.2,hi=HI[bi]+.35-sn*1.2,e=d>hi?hi:d<lo?lo:d;if(e===d)return;const s=d>e?1:-1;c.pos.x+=n.x*(e-d);c.pos.z+=n.z*(e-d);
 const vn=c.vx*n.x+c.vz*n.z;if(vn*s>0){const vt=c.vx*t.x+c.vz*t.z,imp=Math.abs(vn),k=1-Math.min(.5,imp*.03);c.vx=t.x*vt*k-n.x*vn*.3;c.vz=t.z*vt*k-n.z*vn*.3;const hd=fx*n.x+fz*n.z;c.h-=Math.sign(hd*(n.x*fz-n.z*fx))*Math.min(.45,imp*.03)*Math.min(1,sn*3)*.15;if(imp>4)sparks(c.pos.x+n.x*s,.5,c.pos.z+n.z*s,imp*1.6,-n.x*s,-n.z*s,imp)}}
/* --- sparks --- */
const SPN=220,SPp=new Float32Array(SPN*3).fill(-99),SPv=[],SPg=new THREE.BufferGeometry();let spI=0,spOn=0;SPg.setAttribute('position',new THREE.BufferAttribute(SPp,3));for(let i=0;i<SPN;i++)SPv.push([0,0,0,0]);
const SPm=new THREE.Points(SPg,new THREE.PointsMaterial({color:0xffb45a,size:.09,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));SPm.frustumCulled=false;SPm.visible=false;
function sparks(x,y,z,n,ux,uz,j){n=Math.min(40,n|0);for(let k=0;k<n;k++){const i=spI++%SPN,s=2+Math.random()*Math.min(12,j);SPp.set([x,y,z],i*3);SPv[i]=[ux*s+rnd(-2,2),rnd(.5,4.5),uz*s+rnd(-2,2),rnd(.25,.7)]}spOn=1}
const dust=()=>{},emit=()=>{};
function sparkStep(dt){if(!spOn)return;let any=0;for(let i=0;i<SPN;i++){const v=SPv[i];if(v[3]<=0)continue;v[3]-=dt;if(v[3]<=0){SPp[i*3+1]=-99;continue}any=1;v[1]-=9.8*dt;SPp[i*3]+=v[0]*dt;SPp[i*3+1]=Math.max(.03,SPp[i*3+1]+v[1]*dt);SPp[i*3+2]+=v[2]*dt}SPg.attributes.position.needsUpdate=true;SPm.visible=!!any;spOn=any}
/* --- lamps of all other cars in one draw call; pools of light and contact shadows on the road in two --- */
const LN=120,Lp=new Float32Array(LN*3),Lc=new Float32Array(LN*4),Lg=new THREE.BufferGeometry();Lg.setAttribute('position',new THREE.BufferAttribute(Lp,3));Lg.setAttribute('c',new THREE.BufferAttribute(Lc,4));
const Lm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{h:{value:800},hdr:{value:1}},vertexShader:'attribute vec4 c;varying vec3 v;uniform float h;void main(){v=c.rgb;vec4 p=modelViewMatrix*vec4(position,1.);p.z+=.35;gl_Position=projectionMatrix*p;gl_PointSize=min(c.a*h/max(1.,-p.z),h*.2);}',fragmentShader:'varying vec3 v;uniform float hdr;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);gl_FragColor=vec4(v*(a*a*a*.8+smoothstep(.22,.05,r)*1.6)*hdr,1.);}'}),Lpts=new THREE.Points(Lg,Lm);Lpts.frustumCulled=false;Lpts.renderOrder=4;
const poolTex=(f)=>{const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d'),d=g.createImageData(64,128);for(let y=0;y<128;y++)for(let x=0;x<64;x++){const v=f((x-31.5)/32,y/127);d.data.set([255,255,255,255*clamp(v,0,1)],(y*64+x)*4)}g.putImageData(d,0,0);return new THREE.CanvasTexture(c)};
const flat=(()=>{const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return g})();
const mkI=(tex,o)=>{const m=new THREE.InstancedMesh(flat,new THREE.MeshBasicMaterial(Object.assign({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},o)),44);m.frustumCulled=false;m.count=0;if(!('color' in o))m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(44*3),3);return m};
const pool=mkI(poolTex((x,y)=>{const w=.25+.75*(1-y),e=Math.max(0,1-Math.abs(x)/w);return e*e*(3-2*e)*Math.min(1,(1-y)*0+y*7)*(1-y)**1.5*1.3}),{blending:THREE.AdditiveBlending}),shad=mkI(poolTex((x,y)=>{const q=Math.max(Math.abs(x),Math.abs(y*2-1));return .85*(1-clamp((q-.55)/.45,0,1))**1.4}),{color:0});shad.renderOrder=1;pool.renderOrder=2;
const mt=new THREE.Matrix4(),qt=new THREE.Quaternion(),ev=new THREE.Euler(),UPv=new THREE.Vector3(1,1,1),cq=new THREE.Color();
let blinkT=0,hdr=1;
function init(o){scene=o.scene;hdr=o.hdr;Lm.uniforms.hdr.value=hdr;SPm.material.color.multiplyScalar(hdr*2);scene.add(SPm,Lpts,pool,shad)}
function setEnv(t){envMap=t;const f=o=>o&&o.traverse&&o.traverse(m=>{if(m.isMesh)for(const q of[].concat(m.material)){q.envMap=t;q.needsUpdate=true}});for(const k in LOW)LOW[k].material.envMap=t;for(const c of cars)if(c!==player&&c.m.g)f(c.m.g)}
/* once a picture: poses, near or far model, lamps */
function show(dt,cam,H){sparkStep(dt);blinkT=(blinkT+dt*2.2)%1;let nl=0,np=0,ns=0;Lm.uniforms.h.value=H*.9;const L=(x,y,z,r,g,b,s)=>{if(nl<LN){Lp.set([x,y,z],nl*3);Lc.set([r,g,b,s],nl*4);nl++}},near=[];
 const flatAt=(m,k,c,f,s,w,l,col)=>{const fx=Math.sin(c.h),fz=Math.cos(c.h);ev.set(0,c.h+(l<0?Math.PI:0),0);mt.compose(new THREE.Vector3(c.pos.x+fx*f+fz*s,.035,c.pos.z+fz*f-fx*s),qt.setFromEuler(ev),new THREE.Vector3(w,1,Math.abs(l)));m.setMatrixAt(k,mt);if(col)m.setColorAt(k,col)};
 const me=player?player.prog:0;
 for(const c of cars){if(c===player)continue;const m=c.m,vis=Math.abs(c.prog-me)<150&&c.alive;m.g.visible=vis;if(!vis)continue;m.g.position.set(c.pos.x,0,c.pos.z);m.g.rotation.y=c.h;
  {const d=Math.min(dt,1/30),tp=clamp(-(c.acc||0)*.002,-.02,.016),tr=clamp(-c.vl*.005,-.02,.02);c.pitch+=(tp-c.pitch)*Math.min(1,d*5);c.roll+=(tr-c.roll)*Math.min(1,d*5);m.body.rotation.set(c.pitch,0,c.roll+(c.wreck>0?Math.sin(c.wreck*7)*.05:0))}
  const dx=cam.position.x-c.pos.x,dz=cam.position.z-c.pos.z,D=Math.hypot(dx,dz)||1,fx=Math.sin(c.h),fz=Math.cos(c.h),fr=(dx*fx+dz*fz)/D;if(m.hi)near.push([D,m]);
  const lh=m.len/2,w=m.wid*.36,y=m.key==='ferrari'?.5:.7,br=(c.acc||0)<-6?1:0,hf=clamp(fr*1.6+.1,0,1),tf=clamp(-fr*1.6+.1,0,1);
  for(const s of m.key==='ferrari'?[0]:[-1,1]){const sx=fz*w*s,sz=-fx*w*s;if(hf>0&&c.wreck<=0)L(c.pos.x+fx*lh+sx,y-.05,c.pos.z+fz*lh+sz,1.0*hf,.96*hf,.86*hf,.62+D*.007);if(tf>0)L(c.pos.x-fx*lh+sx,y+.06,c.pos.z-fz*lh+sz,(.55+.75*br)*tf,.03*tf,.02*tf,.34+.12*br+D*.005)}
  if(c.boosting)L(c.pos.x-fx*(lh+.3),.4,c.pos.z-fz*(lh+.3),.35*tf,.6*tf,1.5*tf,.7);
  if(c.kind==='police'){const a=blinkT<.5,f=(blinkT*8%1)<.6?1:.25;L(c.pos.x-fz*.32,1.5,c.pos.z+fx*.32,a?2*f:.05,.03,.03,1.1+D*.012);L(c.pos.x+fz*.32,1.5,c.pos.z-fx*.32,.03,.08,a?.06:2.2*f,1.1+D*.012);if(np<43&&D<90)flatAt(pool,np++,c,-5,0,9,12,cq.setRGB(a?.16*f*hdr:0,0,a?0:.22*f*hdr))}
  if(np<43&&D<150&&c.wreck<=0)flatAt(pool,np++,c,lh+6.5,0,5.2,13,cq.setRGB(.11*hdr,.10*hdr,.08*hdr));if(ns<44&&D<120)flatAt(shad,ns++,c,0,0,m.wid+.7,m.len+.8)}
 near.sort((a,b)=>a[0]-b[0]);near.forEach(([D,m],k)=>{const v=k<2&&D<26;m.hi.visible=v;if(m.lo)m.lo.visible=!v});
 Lg.setDrawRange(0,nl);Lg.attributes.position.needsUpdate=Lg.attributes.c.needsUpdate=true;Lpts.visible=nl>0;pool.count=np;shad.count=ns;pool.visible=np>0;shad.visible=ns>0;pool.instanceMatrix.needsUpdate=shad.instanceMatrix.needsUpdate=true;if(pool.instanceColor)pool.instanceColor.needsUpdate=true}
/* the wet road's mirror image: only light models, no flat things */
let mir=[];function mirror(on){if(on){mir=[];for(const c of cars)if(c!==player&&c.m.hi&&c.m.hi.visible&&c.m.lo){mir.push(c.m);c.m.hi.visible=false;c.m.lo.visible=true}pool.visible=shad.visible=false}else{for(const m of mir){m.hi.visible=true;m.lo.visible=false}pool.visible=pool.count>0;shad.visible=shad.count>0}}
/* --- the race --- */
let score=0,takedowns=0,bust=0,styleCR=0,heatCool=0,finishOrder=0,raceT=0,over=false,resT=0,lastSec=-1;
const slot=s=>[G0-1-((s/2)|0)*4,(s%2?1:-1)*2.7];
const aiSt=k=>({acc:23+rnd(-1,1.5),max:(48.5+k*1.3+rnd(-1,1))*diff,grip:5.6*diff,turn:2.15});
function reset0(){clearCars();cars.push(player);styleCR=0;raceT=0;score=0;takedowns=0;bust=0;driftTotal=0;heatCool=1.5;finishOrder=0;over=false;resT=0;lastSec=-1;player.finished=false;player.finishT=0;player.dirty=0;player.name=NET.inRace?'你':'你 (Player)';player.nm=0;$('result').hidden=true;$('board').innerHTML='';$('hud').dataset.mode=mode}
const trafficLane=i=>{const r=[LO[i]+.4,HI[i]-.4];return Math.random()<.75?r[0]:r[1]};   /* mostly on the right-hand side */
function setup(){reset0();if(mode==='cop')high('police');if(mode==='race'){let a=0;for(let s=0;s<6;s++){const [i,l]=slot(s);if(s===4){env.putPlayer(i,l);continue}const k=a++,c=newCar('ai',aiSt(k),AICOL[k],'gt3r');c.name=AINAME[k];place(c,i,l);c.laneHome=[-1.6,1.6,0,-2.6,2.6][k];c.nitro=.5;cars.push(c)}}
 if(mode!=='solo')for(let k=0;k<9;k++){const i=Math.floor(G0+130+k*(GF-G0-260)/9+rnd(-15,15)),c=newCar('traffic',{acc:9,max:rnd(11,16),grip:9,turn:2},0,'',(Math.random()*16)|0);place(c,i,trafficLane(i),c.st.max);cars.push(c)}
 $('lb').hidden=mode!=='race';$('bustBox').hidden=mode!=='cop'}
const HEATS=()=>Math.min(5,1+Math.floor(raceT/40)),heat=HEATS;
function racers(){return cars.filter(c=>c===player||c.kind==='ai'||c.kind==='human').sort((a,b)=>a.finished&&b.finished?a.finishT-b.finishT:a.finished?-1:b.finished?1:b.prog-a.prog)}
/* traffic that has reached the end, or was left far behind, turns up again further ahead */
function reuse(c){const l=cars.filter(o=>o===player||o.kind==='human'),q=l[(Math.random()*l.length)|0]||player,i=Math.floor(q.prog+rnd(170,320));if(i>GF-60){c.idle=1;c.vx=c.vz=0;c.pos.y=0;c.prog=c.idx=N-1;c.pos.set(P[N-1].x,0,P[N-1].z+400);return}c.idle=0;place(c,i,trafficLane(i),c.st.max)}
function tick(dt,t,go){raceT=t;if(mode==='solo'&&!NET.inRace)return;
 for(const c of cars){if(c===player||!c.alive)continue;if(c.remote){mpInterp(c);c.nm-=dt;continue}if(c.idle)continue;
  const inp=go?aiInput(c,dt):{gas:0,brake:0,steer:0,hb:false,nitro:false};if(c.kind!=='traffic'){const left=(N-4-c.idx)*step-((c.name.length*3)%9),v=Math.hypot(c.vx,c.vz);if(v>Math.sqrt(2*26*Math.max(0,left))){inp.gas=0;inp.nitro=false;inp.brake=v>1?1:0}if(left<3){c.vx*=.8;c.vz*=.8;inp.gas=inp.brake=0}}
  physics(c,inp,dt);c.nm-=dt;const sp=Math.hypot(c.vx,c.vz);if(go&&c.wreck<=0&&!c.finished&&c.idx<GF){c.stuck=sp<2.5?c.stuck+dt:0;if(c.stuck>3){place(c,c.idx+3,c.lane,0);c.stuck=0}}
  if(c.kind==='traffic'&&(c.idx>GF-50||c.prog<player.prog-170&&!NET.inRace))reuse(c);
  if(c.kind==='police'&&c.wreck<=0&&c.wasWreck)drop(c);c.wasWreck=c.wreck>0;
  if(c.kind==='ai'&&!c.finished&&c.prog>=GF){c.finished=true;c.finishT=raceT;c.place=++finishOrder}}
 if(go)collide();for(let i=cars.length-1;i>=0;i--)if(!cars[i].alive)cars.splice(i,1);
 if(mode==='cop'&&state==='run'){heatCool-=dt;const want=1+Math.min(3,heat()),have=cars.filter(c=>c.kind==='police').length;if(have<want&&heatCool<=0){spawnCop();heatCool=4;if(have===0)pop('警察来了！','#ff3040')}
  let near=0,dmin=1e9;for(const o of cars){if(o.kind!=='police'||o.wreck>0)continue;const d=Math.hypot(o.pos.x-player.pos.x,o.pos.z-player.pos.z);dmin=Math.min(dmin,d);if(d<12)near++;if(d>260)place(o,player.prog-Math.floor(rnd(25,40)),player.off,Math.hypot(player.vx,player.vz)+6)}
  const psp=Math.hypot(player.vx,player.vz);if(near&&psp<14)bust=Math.min(1,bust+dt*.45*near);else bust=Math.max(0,bust-dt*(dmin>40?.35:.15));
  if(bust>=1)env.end(false);else if(raceT>=180)env.end(true)}
 if(resT>0&&(resT-=dt)<=0)results()}
/* the player is over the line (race), caught or away (chase) */
let won=true;function finish(win){won=win;if(mode==='race'&&!player.finished){player.finished=true;player.finishT=raceT;player.place=++finishOrder;const r=racers().indexOf(player)+1;pop('完赛！第 '+r+' 名','#ff6a2b')}resT=mode==='race'?3:1.4}
const fmt3=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return String(m).padStart(2,'0')+':'+(s<10?'0':'')+s.toFixed(3)};
function results(){over=true;const c=player;let title,body,rows;if(mode==='race'){const pos=racers().indexOf(c)+1,ord=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th'),key='romaR'+sel,old=store[key],nb=!old||c.finishT<old;if(nb)store[key]=c.finishT;
  rows=[['比赛奖励',[12000,8000,5000,3000,2000,1000][pos-1]||0],['完美驾驶',c.dirty?0:3000],['技巧奖励（漂移·超车）',styleCR+Math.round(driftTotal*.4)]];if(nb)rows.push(['新纪录',2000]);title=`<span class="ord num">${ord(pos)}</span><span class="rt num">${fmt3(c.finishT)}</span>`;body=`<p class="m">漂移得分 ${driftTotal} · ${CARS[sel].name}</p>`}
 else{const s=Math.floor(raceT*10)+takedowns*500+driftTotal+score,nb=s>(store.romaC||0);if(nb)store.romaC=s;rows=[[won?'成功逃脱':'被捕',won?6000:500],['撞毁警车 ×'+takedowns,takedowns*800],['漂移',Math.floor(driftTotal/2)]];title=`<span class="ord num" style="font-size:40px">${won?'成功逃脱':'被捕了'}</span><span class="rt num">${s}</span>`;body=`<p class="m">坚持 ${fmt3(Math.min(180,raceT))}${nb?' · 新纪录':''}</p>`}
 const tot=rows.reduce((a,b)=>a+b[1],0);store.cr=(store.cr||0)+tot;save();body+=`<div class="rws">${rows.map(r=>`<div><span>${r[0]}</span><b class="num">+${r[1].toLocaleString()} CR</b></div>`).join('')}<div class="tot"><span>总计</span><b class="num">+${tot.toLocaleString()} CR</b></div></div>`;if(NET.inRace)body+='<div id="mpStand"></div>';
 $('rTitle').innerHTML=title;$('rBody').innerHTML=body;$('next').textContent=NET.inRace?(NET.host?'回到房间（大家一起）':'回到房间'):'再来一次';$('rMenu').textContent=NET.inRace?'离开房间':'返回菜单';if(NET.inRace)mpStandings();$('result').hidden=false;$('tc').hidden=true}
let boardT=0,lastPos=0;
function raceHud(dt){const c=player;if(mode==='race'){const r=racers(),pos=r.indexOf(c)+1;$('hPos').textContent=pos;$('hPosN').textContent='/'+r.length;boardT-=dt;if(boardT<=0||pos!==lastPos){boardT=.25;lastPos=pos;const v=Math.max(30,Math.hypot(c.vx,c.vz)),sh=pos<=4?r.slice(0,4):[...r.slice(0,3),c];
   $('board').innerHTML=sh.map(o=>{let gap='';if(o!==c){const t=(c.prog-o.prog)*step/v;gap=(t<0?'-':'+')+Math.abs(t).toFixed(2)+' s'}return `<div class="r${o===c?' me':''}"><i class="num">${r.indexOf(o)+1}</i><span>${o.name}</span><em class="num">${gap}</em></div>`}).join('')}}
 else if(mode==='cop'){const lv=heat();$('hHeat').textContent='★'.repeat(lv)+'☆'.repeat(5-lv)+'　剩 '+Math.max(0,Math.ceil(180-raceT))+' 秒';$('hBust').style.width=(bust*100).toFixed(1)+'%';$('bustBox').classList.toggle('warn',bust>.5)}}
/* (2026-12-23, night) owner: "the police cars have no siren". RUSH's was a soft triangle tone, lost under rain and engine. A two-tone horn now, one for the nearest car, louder the nearer it is, from its side, pitch rising as it comes */
let sirN=null;function siren(t,run){if(!sirN){const g=AC.createGain(),f=AC.createBiquadFilter(),p=AC.createStereoPanner?AC.createStereoPanner():null,o=['sawtooth','square'].map((y,k)=>{const q=AC.createOscillator(),h=AC.createGain();q.type=y;h.gain.value=k?.35:.6;q.detune.value=k?6:0;q.connect(h);h.connect(f);q.start();return q});f.type='bandpass';f.frequency.value=950;f.Q.value=.5;f.connect(g);g.gain.value=0;if(p){g.connect(p);p.connect(au.master)}else g.connect(au.master);sirN={g,o,p}}
 let c=null,d=1e9;for(const o of cars)if(o.kind==='police'&&o.alive&&o.wreck<=0){const q=Math.hypot(o.pos.x-player.pos.x,o.pos.z-player.pos.z);if(q<d){d=q;c=o}}const on=run&&c&&d<190;sirN.g.gain.setTargetAtTime(on?1.5*(1-d/190)**1.6+.08:0,t,.08);if(!on)return;
 const dx=c.pos.x-player.pos.x,dz=c.pos.z-player.pos.z,cl=((player.vx-c.vx)*dx+(player.vz-c.vz)*dz)/Math.max(1,d),k=clamp(1+cl/340,.85,1.18),hi=(t%1.16)<.58;for(const o of sirN.o)o.frequency.setTargetAtTime((hi?585:438)*k,t,.012);if(sirN.p){const s=dx*Math.cos(player.h)-dz*Math.sin(player.h);sirN.p.pan.setTargetAtTime(clamp(-s/Math.max(8,d),-.8,.8),t,.1)}window.__siren={d,g:sirN.g.gain.value}}

function follow(c,lane,tsMax){
 const sp=Math.hypot(c.vx,c.vz);const la=Math.floor(6+sp*.45/step),ti=cl(c.idx+la);
 lane=clamp(lane,LO[ti],HI[ti]);const tx=P[ti].x+Nm[ti].x*lane,tz=P[ti].z+Nm[ti].z*lane;
 const d=wrapA(Math.atan2(tx-c.pos.x,tz-c.pos.z)-c.h);
 let k=0;const range=Math.floor((25+sp*1.5)/step);for(let j=0;j<range;j+=3)k=Math.max(k,K[cl(c.idx+j)]);
 const R=12*step/Math.max(k,.001),ts=Math.min(tsMax,Math.sqrt(c.st.grip*4.2*.92*R));
 return {steer:clamp(d*3,-1,1),gas:sp<ts?1:0,brake:sp>ts+4?.8:0,hb:false,nitro:false,ts}}
function blocker(c){const fx=Math.sin(c.h),fz=Math.cos(c.h);let block=null,bd=1e9;const lim=c.kind==='traffic'?14:24;
 for(const o of cars){if(o===c||!o.alive)continue;const dx=o.pos.x-c.pos.x,dz=o.pos.z-c.pos.z,ah=dx*fx+dz*fz;if(ah<2||ah>lim)continue;
  if(Math.abs(o.off-c.lane)<2.5&&ah<bd){bd=ah;block=o}}return block}
function aiInput(c,dt){
 const b=blocker(c);
 if(c.kind==='ai'){
  if(b){const opts=[b.off-3.3,b.off+3.3].filter(l=>l>LO[c.idx]-.4&&l<HI[c.idx]+.4);if(opts.length){c.laneT=opts.reduce((a,l)=>Math.abs(l-c.lane)<Math.abs(a-c.lane)?l:a);c.laneTimer=3}}
  else if(c.laneTimer>0)c.laneTimer-=dt;else c.laneT=c.laneHome;
  c.lane+=(c.laneT-c.lane)*Math.min(1,dt*1.6);
  let mx=c.st.max;if(mode==='race'&&player){const gap=player.prog-c.prog;mx*=clamp(1+gap*.0014,.7,1.2);c.rb=gap}
  const inp=follow(c,c.lane,mx);
  if(b&&!b.isPlayer&&Math.abs(b.off-c.lane)<2.4)inp.ts=Math.min(inp.ts,Math.hypot(b.vx,b.vz));
  if(c.nitro>.4&&inp.ts>=mx-1&&Math.random()<((c.rb||0)>40?.05:(c.rb||0)<-120?.004:.02))c.useN=1.6;
  if(c.useN>0){c.useN-=dt;inp.nitro=true}
  c.nitro=Math.min(1,c.nitro+dt*.025);
  return inp}
 if(c.kind==='traffic'){const inp=follow(c,c.lane,c.st.max);if(b){const bs=Math.hypot(b.vx,b.vz);const sp=Math.hypot(c.vx,c.vz);if(sp>bs-1){inp.gas=0;inp.brake=.6}}return inp}
 const dx=player.pos.x-c.pos.x,dz=player.pos.z-c.pos.z,dd=Math.hypot(dx,dz),sp=Math.hypot(c.vx,c.vz);
 c.nitro=Math.min(1,c.nitro+dt*.05);
 if(dd<65){const lead=Math.min(.5,dd/70);const tx=player.pos.x+player.vx*lead,tz=player.pos.z+player.vz*lead;
  const df=wrapA(Math.atan2(tx-c.pos.x,tz-c.pos.z)-c.h);
  return {steer:clamp(df*3,-1,1),gas:Math.abs(df)<1.7?1:.4,brake:0,hb:Math.abs(df)>.9&&sp>22,nitro:dd>18&&Math.abs(df)<.35&&c.nitro>.2}}
 if(c.prog-player.prog>20)return follow(c,clamp(player.off,-5,5),18);
 const inp=follow(c,clamp(player.off,-5,5),c.st.max*(dd>120?1.18:1));inp.nitro=c.nitro>.3&&dd>90;return inp}

function physics(c,inp,dt){
 if(c.wreck>0){c.wreck-=dt;inp={gas:0,brake:.3,steer:0,hb:true,nitro:false};c.h+=c.spin*dt;c.spin*=Math.exp(-1.2*dt)}
 const fx=Math.sin(c.h),fz=Math.cos(c.h),rx=Math.cos(c.h),rz=-Math.sin(c.h);
 let vf=c.vx*fx+c.vz*fz,vl=c.vx*rx+c.vz*rz;const S=c.st;let maxS=S.max,acc=S.acc;
 const useN=inp.nitro&&c.nitro>.01&&vf>5;c.boosting=useN;
 if(useN){maxS*=1.3;acc+=22;c.nitro=Math.max(0,c.nitro-dt*(c.isPlayer?.3:.22))}
 const v0=vf;
 if(inp.gas>0&&vf<maxS)vf+=acc*inp.gas*dt*(1-.55*Math.max(0,vf)/maxS);
 if(inp.brake>0){if(vf>1)vf-=38*inp.brake*dt;else if(vf>-15)vf-=14*inp.brake*dt}
 /* owner 2026-12-14 "手动挡，车不踩油门，怎么感觉象刹车": letting off the gas took off 30 % of the speed every second — at 250 km/h
    that is over 2 g, more than half a full stop. The player's car now coasts like a real one: air drag, rolling resistance and a
    little engine braking (about 0.35 g at 250 km/h, 0.1 g at 70 km/h). AI cars keep their old behaviour so race pace is unchanged. */
 if(!inp.gas&&!inp.brake){if(c.isPlayer){const a=Math.abs(vf);vf-=Math.sign(vf)*(.6+.0004*a*a+.012*a)*dt}else vf-=vf*.3*dt+Math.sign(vf)*1.2*dt;if(Math.abs(vf)<.4)vf=0}
 if(vf>maxS)vf-=(vf-maxS)*1.6*dt;
 if(c.isPlayer){/* owner 2026-12-09: "方向盘一打就过头". Keys / touch buttons are on-off, so the wheel is turned in gradually (slower the
   faster you go, like NFS on a keyboard) and comes back to centre quickly; a tap now gives a small correction, not a swerve */
  const ps=Math.abs(vf),tgt=inp.steer,back=tgt===0||tgt*c.steer<0;const rate=inp.analog?(back?9:6/(1+ps/60)):back?7.5:3.2/(1+ps/45);const d=tgt-c.steer;c.steer+=clamp(d,-rate*dt,rate*dt)}
 else c.steer+=(inp.steer-c.steer)*Math.min(1,dt*5);
 if(c.isPlayer&&c.wreck<=0&&c.air<=.12){playerDyn(c,inp,vf,vl,v0,fx,fz,rx,rz,dt);track(c);return}
 if(c.isPlayer&&c.wreck<=0){/* airborne: no tyre contact, so no steering, throttle or braking; the car keeps its momentum and yaw rate, with only air drag */
  const dr=1-Math.min(1,.004*Math.hypot(c.vx,c.vz)*dt);c.vx*=dr;c.vz*=dr;c.rr=(c.rr||0)*(1-Math.min(1,.6*dt));c.h+=c.rr*dt;
  c.vfp=c.vx*fx+c.vz*fz;c.vl=c.vx*rx+c.vz*rz;c.acc=0;c.pos.x+=c.vx*dt;c.pos.z+=c.vz*dt;track(c);return}
 const sp=Math.abs(vf);
 if(inp.hb&&sp>16)c.drifting=true;else if(c.isPlayer&&inp.brake&&Math.abs(inp.steer)>.3&&vf>22&&!c.drifting){c.drifting=true;c.kick=.35;vl+=Math.sign(inp.steer)*-4.5}else if(Math.abs(vl)<3||sp<10)c.drifting=false;
 if(c.kick>0){c.kick-=dt}
 let turn=S.turn*c.steer*Math.min(1,sp/10)*(1-.35*Math.min(1,sp/85))*(vf<0?-1:1);
 if(c.drifting)turn*=1.55;
 const latMax=S.grip*4.2*(c.drifting?1.75:1)/Math.max(sp,1);turn=clamp(turn,-latMax,latMax);
 const grip=c.drifting?(inp.hb||c.kick>0?.9:1.55):S.grip;const nl=vl*Math.exp(-grip*dt);const lost=Math.abs(vl)-Math.abs(nl);vl=nl;
 if(vf>=0)vf+=lost*(c.drifting?.55:.9);
 if(inp.hb)vf-=vf*.22*dt;
 c.vx=fx*vf+rx*vl;c.vz=fz*vf+rz*vl;c.vl=vl;c.acc=(vf-v0)/dt;c.vfp=vf;
 if(c.wreck<=0)c.h+=turn*dt;
 c.pos.x+=c.vx*dt;c.pos.z+=c.vz*dt;
 if(c.isPlayer){if(c.drifting&&Math.abs(vl)>4&&sp>14){c.driftPts+=Math.abs(vl)*dt*12;c.nitro=Math.min(1,c.nitro+Math.abs(vl)*dt*.011)}
  else if(!c.drifting&&c.driftPts>0){if(c.driftPts>40){c.combo=c.comboT>0?Math.min(5,(c.combo||1)+1):1;const p=Math.round(c.driftPts*c.combo);pop('漂移 +'+p+(c.combo>1?'  ×'+c.combo:''),'#45c8ff');driftTotal+=p;styleCR+=Math.round(p*.4);c.nitro=Math.min(1,c.nitro+.04*c.combo);c.comboT=3}c.driftPts=0}
  if(c.comboT>0){c.comboT-=dt;if(c.comboT<=0)c.combo=0}
  if(sp>60)c.nitro=Math.min(1,c.nitro+dt*.008)}
 track(c)}
function spawnCop(){const st={acc:27,max:(58+Math.min(7,Math.floor(raceT/25)))*diff,grip:8.4,turn:2.3};const c=newCar('police',st,0,'police');
 /* owner 2026-12-10: "警车追逐模式，为啥没有警车" — cops used to appear 270–420 m behind you (out of sight) and needed minutes to
    catch up. Now the first one comes in 45–70 m behind with its siren, and later ones either close behind or waiting ahead */
 const ps=Math.hypot(player.vx,player.vz),have=cars.filter(o=>o.kind==='police').length,ahead=have>0&&Math.random()<.4;
 const back=ahead?-Math.floor(rnd(70,110)):Math.floor(rnd(18,28)+(have?rnd(0,12):0));
 place(c,Math.round(player.prog)-back,player.off+rnd(-2,2),ahead?Math.min(18,ps):Math.min(80,ps+12));c.prog=player.prog-back;c.nitro=.8;cars.push(c)}

function collide(){
 for(let a=0;a<cars.length;a++){const A=cars[a];if(!A.alive)continue;
  for(let b=a+1;b<cars.length;b++){const B=cars[b];if(!B.alive)continue;
   const dx=B.pos.x-A.pos.x,dz=B.pos.z-A.pos.z,d2=dx*dx+dz*dz;if(d2>64)continue;
   const fx=Math.sin(A.h),fz=Math.cos(A.h);const dl=dx*fx+dz*fz,dw=dx*fz-dz*fx;
   const e=(dl/4.6)**2+(dw/2.05)**2;const d=Math.sqrt(d2)||.01,nx=dx/d,nz=dz/d;
   if(e<1){const o=(1-Math.sqrt(e))*1.4;A.pos.x-=nx*o;A.pos.z-=nz*o;B.pos.x+=nx*o;B.pos.z+=nz*o;
    const j=(A.vx-B.vx)*nx+(A.vz-B.vz)*nz;
    if(j>0){const ma=A.kind==='traffic'?1.5:1,mb=B.kind==='traffic'?1.5:1,im=1.7*j;const ka=im*mb/(ma+mb),kb=im*ma/(ma+mb);A.vx-=nx*ka;A.vz-=nz*ka;B.vx+=nx*kb;B.vz+=nz*kb;hit(A,B,j)}}
   else if(e<2.4&&(A.isPlayer||B.isPlayer)){const o=A.isPlayer?B:A;if(o.kind==='ai'&&o.nm<=0&&state==='run'){const rel=Math.hypot(A.vx-B.vx,A.vz-B.vz);if(rel>5){o.nm=5;player.nitro=Math.min(1,player.nitro+.08);styleCR+=300;pop('极限超车 +300','#ffd24a')}}
    if(o.kind==='traffic'&&o.nm<=0){const rel=Math.hypot(A.vx-B.vx,A.vz-B.vz);
     if(rel>16){o.nm=3;player.nitro=Math.min(1,player.nitro+.07);score+=100;pop('擦肩而过 +100','#ffd24a')}}}}}}
function hit(A,B,j){
 const pl=A.isPlayer?A:B.isPlayer?B:null,o=pl===A?B:A;
 if(pl){if(j>8&&o.kind!=='police')pl.dirty=(pl.dirty||0)+1;shake=Math.max(shake,Math.min(1,j/22));if(j>5)sfxHit(j)}
 if(pl&&o.kind==='police'&&j>11&&o.wreck<=0&&state==='run'){wreck(o,4);takedowns++;score+=500;pl.nitro=Math.min(1,pl.nitro+.25);pop('撞毁警车 +500','#ff6a2b')}
 else if(o.kind==='traffic'&&j>13&&o.wreck<=0)wreck(o,2.5);
 else if(pl&&o.kind==='ai'&&j>20&&o.wreck<=0)wreck(o,1.3);
 if(j>4){const x=(A.pos.x+B.pos.x)/2,z=(A.pos.z+B.pos.z)/2,y=(A.y+B.y)/2,ux=B.pos.z-A.pos.z,uz=A.pos.x-B.pos.x,ul=Math.hypot(ux,uz)||1;sparks(x,y+.5,z,j*1.6,ux/ul,uz/ul,j);sparks(x,y+.5,z,j*1.2,-ux/ul,-uz/ul,j)}
 if(j>8){const x=(A.pos.x+B.pos.x)/2,z=(A.pos.z+B.pos.z)/2,y=(A.y+B.y)/2;dust(x,y+.2,z,4+j*.3,j)}}
function wreck(c,t){c.wreck=t;c.spin=rnd(4,7)*(Math.random()<.5?-1:1);for(const q of[[1,0],[-1,0],[0,1],[0,-1]])sparks(c.pos.x,c.y+.6,c.pos.z,14,q[0],q[1],14);for(let q2=0;q2<8;q2++)emit(c.pos.x,c.y+1,c.pos.z,0x6a6460,2.2,1.4,rnd(-2,2),rnd(1,3),rnd(-2,2))}

const NET={on:false,host:false,peer:null,conns:new Map(),conn:null,code:'',myId:0,players:[],opts:{ai:true,traffic:true},inRace:false,sendT:0,standT:0,autoJ:0};
const NCH='ABCDEFGHJKMNPQRSTUVWXYZ23456789',NPRE='prome-';
const peerOpt=()=>{const q=new URLSearchParams(location.search),o={debug:1,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}]}};
 if(q.get('peerhost')){o.host=q.get('peerhost');o.port=+(q.get('peerport')||9000);o.path=q.get('peerpath')||'/';o.secure=q.get('peersecure')==='1'}return o};
const mpMsg=t=>{$('mpMsg').textContent=t};
const mpLog=t=>{(window.__mplog=window.__mplog||[]).push(Math.round(performance.now())+' '+t);if(window.__mplog.length>60)window.__mplog.shift()};
const r2=v=>Math.round(v*100)/100;
function mpSendAll(m){for(const c of NET.conns.values())if(c.open)try{c.send(m)}catch(e){}}
function mpHost(){if(!window.Peer){mpMsg('联机组件没有加载成功，请刷新页面再试');return}
 mpLeave(true);let code='';for(let i=0;i<4;i++)code+=NCH[Math.floor(Math.random()*NCH.length)];
 mpMsg('正在创建房间…');const p=new Peer(NPRE+code,peerOpt());NET.peer=p;
 p.on('open',()=>{Object.assign(NET,{on:true,host:true,code,myId:1,players:[{id:1,car:sel,r:env.ready()}],inRace:false});mpMsg('');lobbyShow()});
 p.on('connection',c=>{c.on('open',()=>{
   if(NET.inRace||NET.players.length>=6){try{c.send({t:'full',race:NET.inRace})}catch(e){}setTimeout(()=>c.close(),400);return}
   let id=2;while(NET.players.some(q=>q.id===id))id++;c._id=id;NET.conns.set(id,c);NET.players.push({id,car:0,r:false});
   c.send({t:'hello',id,code});lobbyBroadcast();pop('玩家 '+id+' 进入房间','#45c8ff')});
  c.on('data',d=>mpOnHost(c,d));c.on('close',()=>{mpLog('close '+c._id);mpDrop(c._id)});c.on('error',e=>{mpLog('err '+c._id+' '+(e&&e.type||e));mpDrop(c._id)})});
 p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
 p.on('error',e=>{if(NET.on&&e.type!=='unavailable-id')return;mpMsg(e.type==='unavailable-id'?'房间号刚好被占用了，请再点一次“创建房间”':'创建房间失败（'+(e.type||e)+'），请检查网络后再试');mpLeave(true)})}
function mpJoin(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);if(code.length!==4){mpMsg('请输入 4 位房间号');return}
 if(!window.Peer){mpMsg('联机组件没有加载成功，请刷新页面再试');return}
 mpLeave(true);mpMsg('正在加入房间 '+code+'…');const p=new Peer(undefined,peerOpt());NET.peer=p;
 const to=setTimeout(()=>{if(!NET.on){mpMsg('连不上房间 '+code+'：请检查房间号；也可能是网络不允许直连');mpLeave(true)}},15000);
 p.on('open',()=>{const c=p.connect(NPRE+code,{reliable:true,serialization:'json'});NET.conn=c;
  c.on('open',()=>{NET.code=code;c.send({t:'car',car:sel,r:env.ready()})});
  c.on('data',d=>{if(d&&d.t==='hello')clearTimeout(to);mpOnClient(d)});
  c.on('close',()=>{if(NET.on)mpLost('和房主的连接断开了（房主可能已离开）')})});
 p.on('error',e=>{clearTimeout(to);if(NET.on&&e.type!=='peer-unavailable')return;mpMsg(e.type==='peer-unavailable'?'找不到房间 '+code+'（房间号不对，或房主已经离开）':'加入失败（'+(e.type||e)+'）');mpLeave(true)})}
function mpLeave(quiet){if(NET.host)mpSendAll({t:'bye'});
 try{NET.conn&&NET.conn.close()}catch(e){}for(const c of NET.conns.values())try{c.close()}catch(e){}
 try{NET.peer&&NET.peer.destroy()}catch(e){}
 Object.assign(NET,{on:false,host:false,peer:null,conn:null,code:'',myId:0,players:[],inRace:false});NET.conns=new Map();
 $('lobby').hidden=true;if(!quiet)mpMsg('')}
function mpLost(t){const wasRace=NET.inRace;mpLeave(true);env.toGate();mpMsg(t)}
function mpDrop(id){if(!NET.host||!NET.conns.has(id))return;NET.conns.delete(id);NET.players=NET.players.filter(q=>q.id!==id);
 const c=cars.find(o=>o.nid==='p'+id);if(c){c.alive=false}mpSendAll({t:'gone',id:'p'+id});lobbyBroadcast();pop('玩家 '+id+' 离开了','#ff9a6a')}
function lobbyBroadcast(){mpSendAll({t:'lobby',players:NET.players,opts:NET.opts,code:NET.code});lobbyRender()}
function lobbyShow(){over=false;$('result').hidden=true;env.toGate();$('gate').hidden=true;$('lobby').hidden=false;lobbyRender()}
function lobbyRender(){if(!NET.on)return;$('lbCode').textContent=NET.code;$('lbN').textContent=NET.players.length+' / 6';
 $('lbPlayers').innerHTML=NET.players.map(q=>`<li class="${q.id===NET.myId?'me':''}"><span>玩家 ${q.id}${q.id===1?'（房主）':''}${q.id===NET.myId?' · 你':''}</span><b>${esc(CARS[q.car]?CARS[q.car].name:'')}${q.r?'':' · 载入中…'}</b></li>`).join('');
 $('lbCar').innerHTML=CARS.map((c,i)=>shut(c)?'':`<button data-v="${i}" class="${i===sel?'on':''}">${esc(c.name)}</button>`).join('');
 $('lbHostOpts').hidden=!NET.host;$('lbStart').hidden=!NET.host;$('lbWait').hidden=NET.host;$('lbAI').checked=NET.opts.ai;$('lbTraffic').checked=NET.opts.traffic}
function mpOnHost(c,d){if(!d||!d.t)return;const id=c._id;
 if(d.t==='car'){const q=NET.players.find(q=>q.id===id);if(q){q.car=clamp(d.car|0,0,CARS.length-1);q.r=!!d.r;lobbyBroadcast()}}
 else if(d.t==='s'&&NET.inRace){const car=cars.find(o=>o.nid==='p'+id);if(car)mpSnap(car,d.s)}}
function mpOnClient(d){if(!d||!d.t)return;
 if(d.t==='hello'){Object.assign(NET,{on:true,host:false,myId:d.id,code:d.code});mpMsg('');lobbyShow()}
 else if(d.t==='full'){mpMsg(d.race?'这个房间正在比赛，请等这一局结束再加入':'房间已满（最多 6 人）');mpLeave(true)}
 else if(d.t==='lobby'){NET.players=d.players;NET.opts=d.opts;if(!$('lobby').hidden)lobbyRender()}
 else if(d.t==='start')startOnline(d);
 else if(d.t==='w'&&NET.inRace){for(const a of d.c){if(a[0]==='p'+NET.myId)continue;const car=cars.find(o=>o.nid===a[0]);if(car)mpSnap(car,a)}}
 else if(d.t==='gone'){const car=cars.find(o=>o.nid===d.id);if(car)car.alive=false;pop('玩家 '+d.id.slice(1)+' 离开了','#ff9a6a')}
 else if(d.t==='room'){if(NET.inRace&&!over)return;NET.inRace=false;lobbyShow()}
 else if(d.t==='bye')mpLost('房主关闭了房间')}
/* one car as a short array: id, x, z, y, heading, vx, vz, progress, flags, finish time */
function mpPack(c){return [c.nid,r2(c.pos.x),r2(c.pos.z),r2(c.y),r2(c.h),r2(c.vx),r2(c.vz),Math.round(c.prog*10)/10,(c.boosting?1:0)|(c.drifting?2:0)|(c.finished?4:0)|(c.wreck>0?8:0),c.finished?r2(c.finishT):0]}
function mpSnap(c,a){const t=performance.now()/1000;(c.snaps=c.snaps||[]).push({t,x:a[1],z:a[2],y:a[3],h:a[4],vx:a[5],vz:a[6],p:a[7],f:a[8],ft:a[9]});if(c.snaps.length>12)c.snaps.shift()}
function mpInterp(c){const S=c.snaps;if(!S||!S.length)return;const rt=performance.now()/1000-.1;let a=S[0],b=null;
 for(let i=S.length-1;i>=0;i--){if(S[i].t<=rt){a=S[i];b=S[i+1]||null;break}}
 if(b){const k=clamp((rt-a.t)/Math.max(.001,b.t-a.t),0,1);c.pos.x=a.x+(b.x-a.x)*k;c.pos.z=a.z+(b.z-a.z)*k;c.y=a.y+(b.y-a.y)*k;c.h=a.h+wrapA(b.h-a.h)*k;c.vx=b.vx;c.vz=b.vz;c.prog=a.p+(b.p-a.p)*k}
 else{const e=Math.min(.25,Math.max(0,rt-a.t));c.pos.x=a.x+a.vx*e;c.pos.z=a.z+a.vz*e;c.y=a.y;c.h=a.h;c.vx=a.vx;c.vz=a.vz;c.prog=a.p}
 const L=S[S.length-1];c.boosting=!!(L.f&1);c.drifting=!!(L.f&2);c.vl=c.drifting?5:0;c.wreck=L.f&8?.3:0;
 if(L.f&4&&!c.finished){c.finished=true;c.finishT=L.ft;if(state==='run'||state==='done')pop((c.name||'')+' 完赛','#9fd6ff')}
 c.vfp=Math.hypot(c.vx,c.vz);const n=cl(Math.round(c.prog));c.idx=n;c.off=(c.pos.x-P[n].x)*Nm[n].x+(c.pos.z-P[n].z)*Nm[n].z}
function mpTick(dt){
 if(!NET.on){const q=new URLSearchParams(location.search).get('room');if(q&&!NET.autoJ&&state==='gate'){NET.autoJ=1;$('mpCode').value=q.toUpperCase();mpJoin(q)}return}
 if(!NET.inRace||!player)return;NET.sendT-=dt;if(NET.sendT>0)return;NET.sendT=.05;
 if(NET.host)mpSendAll({t:'w',c:cars.filter(c=>c.alive&&c.nid).map(mpPack)});
 else if(NET.conn&&NET.conn.open){try{NET.conn.send({t:'s',s:mpPack(player)})}catch(e){}}
 if(over){NET.standT-=.05;if(NET.standT<=0){NET.standT=.5;mpStandings()}}}
function mpStandings(){const el=$('mpStand');if(!el)return;const r=racers();
 el.innerHTML='<p class="m" style="margin:6px 0">本局排名（实时更新）</p>'+r.map((o,k)=>`<div class="${o===player?'me':''}"><span>${k+1}. ${esc(o.name)}</span><b class="num">${o.finished?fmt3(o.finishT):'比赛中…'}</b></div>`).join('')}
function mpResultUI_(){const on=NET.inRace;$('again').textContent=on?(NET.host?'回到房间（大家一起）':'回到房间'):'再来一次';$('toMenu2').textContent=on?'离开房间':'返回菜单';if(on){NET.standT=0;mpStandings()}}
function mpBackToRoom(){if(NET.host){NET.inRace=false;mpSendAll({t:'room'});lobbyShow()}else{lobbyShow()}}
/* the chosen car: same file, size and paint as in RUSH. root: the group that moves; body: what leans */
const FILES={smart:['smart',3.49,0],countach:['countach',4.87,Math.PI],mazda:['mazda',4.75,0],ferrari:['ferrari',5.6,0]};
const M={root:new THREE.Group(),body:new THREE.Group(),wheels:[],flames:[],len:4.87,wid:2,solid:true};M.root.add(M.body);
function loadCar(done){M.body.clear();for(const w of M.wheels)M.root.remove(w.pv);M.wheels=[];M.flames=[];M.solid=true;const want=sel,st=CARS[sel],f=st.model?FILES[st.model]:['gt3r',0,0];
 M.rim=0;M.glow=1;M.cut=0;if(st.skin!==undefined){const k=st.skin;gal(k).then(X=>{if(want!==sel)return;const c=X.game(X.src,k,k===1,true);M.solid=false;for(const q of['len','wid','hgt','rim','glow','cut'])M[q]=c[q];M.body.add(c.body);for(const w of c.wheels){M.root.add(w.pv);M.wheels.push(w)}GALC={X,c:Object.assign({},c,{g:M.root})};done(M)}).catch(e=>console.error('car',e));return}
 if(st.model==='r8'){r8().then(s=>{if(want!==sel)return;const c=R8I.car8(s,R8M);M.solid=false;M.len=c.len;M.wid=c.wid;M.hgt=c.hgt;M.rim=c.rim;M.glow=c.glow;M.body.add(c.body);for(const w of c.wheels){M.root.add(w.pv);M.wheels.push(w)}for(const s2 of[-1,1]){const fl=new THREE.Mesh(flameG,flameMat);fl.position.set(s2*.62,.33,-M.len/2+.04);fl.frustumCulled=false;fl.visible=false;M.body.add(fl);M.flames.push(fl)}done(M)}).catch(e=>console.error('car',e));return}
 new THREE.GLTFLoader().load('../rush/car/'+f[0]+'.glb',r=>{if(want!==sel)return;const o=r.scene,w=new THREE.Group(),col=carCol(sel);
  if(f[1]){o.rotation.y=f[2];w.add(o);w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w);o.scale.setScalar(f[1]/(bb.max.z-bb.min.z));w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);o.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);
   const sz=bb.getSize(new THREE.Vector3());M.len=sz.z;M.wid=sz.x;const re=PAINTMAT[st.model];
   o.traverse(m=>{if(!m.isMesh)return;const one=mt=>{if(mt.transmission){mt.transmission=0;mt.transparent=true;mt.opacity=.55;mt.depthWrite=false}
     if(re&&col!==null&&re.test(mt.name||'')){const n=mt.clone();n.color.setHex(col);n.metalness=Math.min(n.metalness,.4);n.roughness=Math.max(n.roughness,.32);if(n.sheen!==undefined)n.sheen=0;if(n.map){n.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb = vec3(dot(diffuseColor.rgb / max(diffuse, vec3(1e-3)), vec3(.3,.59,.11))) * 1.35 * diffuse;')};n.customProgramCacheKey=()=>'paintlum'}return n}return mt};
    m.material=Array.isArray(m.material)?m.material.map(one):one(m.material)});M.body.add(w)}
  else{ /* 疾风 GT: wheels hang separately */M.solid=false;M.len=4.6;M.wid=2;let paint=null;o.traverse(m=>{if(!m.isMesh)return;const t=m.material;if(/Glass|Windows/.test(t.name)&&!t.userData.g){t.userData.g=1;t.transparent=true;t.opacity=.88;t.color.multiplyScalar(.35);t.depthWrite=false}
    if(t.name==='EXT_Carpaint_Inst'&&col!==null){paint=paint||new THREE.MeshPhysicalMaterial({color:new THREE.Color(col),metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.06});m.material=paint}});
   for(let k=0;k<4;k++){const q=o.getObjectByName('W'+k),pv=new THREE.Group();pv.position.copy(q.position);q.position.set(0,0,0);pv.add(q);M.root.add(pv);M.wheels.push({pv,w:q})}w.add(o.getObjectByName('BODY'));M.body.add(w)}
  for(const s of st.model==='ferrari'?[0]:[-1,1]){const fl=new THREE.Mesh(flameG,flameMat);fl.position.set(s*(M.solid?M.wid*.2:.075),st.model==='ferrari'?.35:.42,-M.len/2+.04);fl.frustumCulled=false;fl.visible=false;M.body.add(fl);M.flames.push(fl)}
  done(M)},undefined,e=>console.error('car',e))}
/* the body leans and dips as in RUSH's sync(); called once a frame */
function pose(c,dt){dt=Math.min(dt,1/30);
 /* (2026-12-23, night) owner: "the car is not going fast, its body should not sway so much". RUSH's springy lean is tuned for 300 km/h; here the body leans at most 1 degree, more with speed, and settles without swinging */
 const v=clamp(Math.abs(c.vfp||0)/45,0,1),tp=clamp(-c.ax*.0016,-.016,.014),tr=clamp(-c.ay*.0016,-.018,.018)*v,k=1-Math.exp(-6*dt);c.pitch+=(tp-c.pitch)*k;c.roll+=(tr-c.roll)*k;if(!isFinite(c.pitch+c.roll))c.pitch=c.roll=0;
 M.body.rotation.set(c.pitch,0,c.roll);M.body.position.y=0;
 M.wheels.forEach((w,i)=>{w.w.rotation.x+=(c.vfp||0)*dt/.36;if(i<2)w.pv.rotation.y=c.steer*.42});flameU.value=performance.now()/1000;
 for(const f of M.flames){f.visible=!!c.boosting;if(c.boosting)f.scale.set(.9+Math.random()*.2,1,.75+Math.random()*.45)}}
/* (2026-12-23, evening) owner: "since the car got the public game's physics it is hard to drive, nothing of the earlier smoothness". RUSH's two-axle tyre model is made for a 16 m wide
   coast road. In Rome's streets the car steers again as it did before (tested and liked there): the wheel follows the keys softly, sideways slip dies out quickly, braking in a bend does
   not throw the tail out, only the handbrake does. What stays of RUSH: the differences between the cars, nitro, drift points. */
function dynRoma(c,inp,dt){const S=c.st,fx=Math.sin(c.h),fz=Math.cos(c.h);let vf=c.vx*fx+c.vz*fz,vl=c.vx*fz-c.vz*fx;const v0=vf,sp=Math.abs(vf);
 const useN=!!inp.nitro&&c.nitro>.01&&vf>5;c.boosting=useN;c.top=62*(.55+.45*S.max/85);const top=c.top*(useN?1.22:1);if(useN)c.nitro=Math.max(0,c.nitro-dt*.3);let d=c.drift||0;
 if(inp.hb&&sp>11)d=Math.min(1,d+dt*(inp.steer?6:3));else if(d>0)d=Math.max(0,d-dt*(inp.steer&&Math.abs(vl)>2.5?1.2:2.8));c.drift=d;
 if(inp.gas&&vf<top)vf+=(vf<0?14:Math.max(1.4,11.5*(S.acc/28)*(1-vf/top)+(useN?9:0)))*dt;else if(vf>top)vf-=(vf-top)*.9*dt;if(inp.brake)vf-=(vf>.5?21*S.brk/84:6)*dt;
 vf-=Math.sign(vf)*(.35+.00042*vf*vf)*dt;if(!inp.gas&&!inp.brake&&Math.abs(vf)<.3)vf=0;vf=Math.max(vf,-12);
 const rate=Math.abs(inp.steer)>Math.abs(c.steer)?(sp>35?3.6:5.5):8;c.steer+=(inp.steer-c.steer)*Math.min(1,dt*rate);
 const lock=.6/(1+sp/30),amax=(17+10*d)*(.82+.18*S.grip/7.2);let yaw=vf*Math.tan(c.steer*lock)/2.65;const cap=amax/Math.max(6,sp);yaw=clamp(yaw,-cap,cap)*(1+.8*d);
 vl*=Math.exp(-(9-7.8*d)*dt);vf*=Math.exp(-(.05*d+(inp.hb?.08:0))*dt);c.vx=fx*vf+fz*vl;c.vz=fz*vf-fx*vl;c.h+=(yaw+c.rr)*dt;c.rr*=Math.exp(-7*dt);
 c.vl=vl;c.vfp=vf;c.acc=(vf-v0)/dt;c.ax+=(c.acc-c.ax)*Math.min(1,dt*6);c.ay+=(yaw*vf-c.ay)*Math.min(1,dt*6);c.drifting=d>.3&&Math.abs(vl)>1.5;
 if(c.drifting&&Math.abs(vl)>2.5&&sp>12){c.driftPts+=Math.abs(vl)*dt*12;c.nitro=Math.min(1,c.nitro+Math.abs(vl)*dt*.014)}
 else if(d<.15&&c.driftPts>0){if(c.driftPts>25){c.combo=c.comboT>0?Math.min(5,(c.combo||1)+1):1;const p=Math.round(c.driftPts*c.combo);pop('漂移 +'+p+(c.combo>1?'  ×'+c.combo:''),'#45c8ff');driftTotal+=p;c.nitro=Math.min(1,c.nitro+.04*c.combo);c.comboT=3}c.driftPts=0}
 if(c.comboT>0){c.comboT-=dt;if(c.comboT<=0)c.combo=0}if(sp>45)c.nitro=Math.min(1,c.nitro+dt*.012)}
/* what a wall does to the car: (ox,oz) points into the wall */
function wall(c,ox,oz){const vn=c.vx*ox+c.vz*oz;if(vn<=0)return 0;const tx=oz,tz=-ox,vt=c.vx*tx+c.vz*tz,k=1-Math.min(.35,vn*.025);c.vx=tx*vt*k-ox*vn*.25;c.vz=tz*vt*k-oz*vn*.25;
 const fo=Math.sin(c.h)*ox+Math.cos(c.h)*oz,ro=Math.cos(c.h)*ox-Math.sin(c.h)*oz;c.rr-=Math.sign(ro)*Math.sign(fo)*Math.min(.45,vn*.03)*Math.min(1,Math.abs(fo)*3);c.scrape=.15;
 if(vn>4&&c.driftPts>40){pop('撞墙 · 漂移失败','#ff5a5a');c.driftPts=0;c.combo=0;c.comboT=0}if(vn>3)shake=Math.max(shake,Math.min(.8,vn/25));if(vn>8)sfxHit(vn);return vn}
function fresh(c){Object.assign(c,{st:CARS[sel],isPlayer:true,vl:0,vfp:0,rr:0,ax:0,ay:0,acc:0,kick:0,steer:0,drift:0,drifting:false,boosting:false,nitro:.5,driftPts:0,combo:0,comboT:0,pitch:0,roll:0,sPv:0,sRv:0,scrape:0,rv:1,kind:'player',alive:true,y:0,wreck:0});player=c;if(!c.pos)Object.defineProperty(c,'pos',{value:{get x(){return c.x},set x(v){c.x=v},get z(){return c.z},set z(v){c.z=v},y:0}})}
/* --- screens --- */
const shown=()=>{const p=state==='run'||state==='count'||state==='done';$('hud').hidden=!(p||state==='pause');$('tc').hidden=!p||!isTouch;$('pause').hidden=state!=='pause'};
function setState(s){state=s;shown()}
function togglePause(){if(NET.inRace){const z=$('pause');z.hidden=!z.hidden;$('bRestart').hidden=true;$('tc').hidden=!z.hidden||!isTouch;return}$('bRestart').hidden=false;if(state==='pause'){state=prevState;if(AC)AC.resume()}else if(state==='run'||state==='count'||state==='done'){prevState=state;state='pause';for(const k in tch)tch[k]=0;for(const k in keys)keys[k]=false;if(AC)AC.suspend()}else return;env.paused(state==='pause');if(state!=='pause')env.state(state);shown()}
document.addEventListener('visibilitychange',()=>{if(!NET.inRace&&document.hidden&&(state==='run'||state==='count'))togglePause()});
document.body.classList.toggle('touch',isTouch);const ag=()=>document.body.classList.toggle('ag',isTouch&&autoGas);ag();
$('autoGas').checked=autoGas;$('autoGas').onchange=e=>{autoGas=e.target.checked;store.ag=autoGas;save();ag()};
const seg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v)});
seg('steerSeg',v=>setSteer(v,true));seg('gsSeg',v=>{GY.k=+v;store.gs=+v;save()});document.querySelectorAll('#gsSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.v===GY.k));
$('resume').onclick=togglePause;$('pauseBtn').onclick=togglePause;$('resetBtn').onclick=resetPlayer;$('camBtn').onclick=()=>{camMode=(camMode+1)%3};
const menu=()=>{if(NET.on){$('pause').hidden=true;mpLeave();env.toGate();return}location.href='../rush/?track=roma'};$('toMenu').onclick=menu;$('toMenu2').onclick=menu;
function begin(){initAudio();if(isTouch&&store.steer==='gyro'&&!GY.on)setSteer('gyro',true);if(isTouch&&document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});window.__gyroCenter()}
/* --- rooms: what differs from RUSH --- */
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let rdy=null;setInterval(()=>{if(!NET.on||NET.inRace)return;const r=env.ready();if(r===rdy)return;rdy=r;if(NET.host){NET.players[0].r=r;lobbyBroadcast()}else if(NET.conn&&NET.conn.open)NET.conn.send({t:'car',car:sel,r})},500);
function mpStart(){if(!NET.host)return;if(NET.players.some(q=>!q.r)){pop('还有玩家在载入，请稍等','#ffd24a');lobbyMsg('还有玩家在载入，请稍等几秒再点。');return}lobbyMsg('');const ros=[],hum=NET.players.slice().sort(()=>Math.random()-.5);hum.forEach((q,k)=>ros.push({id:'p'+q.id,kind:'human',car:q.car,slot:k,name:'玩家 '+q.id}));
 if(NET.opts.ai)for(let k=0;ros.length<6;k++)ros.push({id:'a'+k,kind:'ai',k,name:AINAME[k],slot:ros.length});if(NET.opts.traffic)for(let k=0;k<9;k++){const i=Math.floor(G0+130+k*(GF-G0-260)/9+rnd(-15,15));ros.push({id:'t'+k,kind:'traffic',i,lane:r2(trafficLane(i)),max:r2(rnd(11,16)),mk:(Math.random()*16)|0})}
 const m={t:'start',ros};mpSendAll(m);startOnline(m)}
const lobbyMsg=t=>{$('lbMsg').textContent=t};
function startOnline(d){NET.inRace=true;$('lobby').hidden=true;$('gate').hidden=true;mode='race';initAudio();window.__gyroCenter();env.start(()=>{reset0();
 for(const r of d.ros){const [i,l]=slot((r.slot||0)%6);let c;if(r.id==='p'+NET.myId){env.putPlayer(i,l);player.nid=r.id;player.name='你';continue}
  if(r.kind==='human'){const st=CARS[clamp(r.car|0,0,CARS.length-1)];c=newCar('human',st,st.color,st.model||'gt3r');c.remote=true;c.name=r.name;place(c,i,l)}
  else if(r.kind==='ai'){c=newCar('ai',aiSt(r.k),AICOL[r.k],'gt3r');c.name=r.name;place(c,i,l);c.laneHome=[-1.6,1.6,0,-2.6,2.6][r.k];c.nitro=.5;c.remote=!NET.host}
  else{c=newCar('traffic',{acc:9,max:r.max,grip:9,turn:2},0,'',r.mk);place(c,r.i,r.lane,r.max);c.remote=!NET.host}
  c.nid=r.id;cars.push(c)}
 $('lb').hidden=false;$('bustBox').hidden=true})}
$('mpHost').onclick=()=>{initAudio();mpHost()};$('mpJoin').onclick=()=>{initAudio();mpJoin($('mpCode').value)};$('mpCode').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('mpJoin').click()});
$('lbLeave').onclick=()=>{mpLeave();env.toGate()};$('lbStart').onclick=mpStart;$('lbAI').onchange=e=>{NET.opts.ai=e.target.checked;lobbyBroadcast()};$('lbTraffic').onchange=e=>{NET.opts.traffic=e.target.checked;lobbyBroadcast()};
$('lbCar').onclick=e=>{const b=e.target.closest('button');if(!b)return;pickCar(+b.dataset.v);if(NET.host){NET.players[0].car=sel;lobbyBroadcast()}else{if(NET.conn&&NET.conn.open)NET.conn.send({t:'car',car:sel,r:env.ready()});lobbyRender()}};
$('lbCopy').onclick=()=>{const u=location.origin+location.pathname+'?room='+NET.code;const ok=()=>{$('lbCopy').textContent='已复制';setTimeout(()=>$('lbCopy').textContent='复制邀请链接',1500)};if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok).catch(()=>lobbyMsg(u));else lobbyMsg(u)};
function pickCar(i){if(!CARS[i]||i===sel)return;sel=i;store.car=i;save();env.car()}
seg('gMode',v=>{mode=v;gateUI()});seg('gDiff',v=>{diff=+v;store.diff=diff;save()});seg('gCars',v=>{pickCar(+v);gateUI()});
{const q=new URLSearchParams(location.search);if(/^(race|cop|solo)$/.test(q.get('mode')))mode=q.get('mode');diff=+(q.get('diff')||store.diff||1)||1;$('gDiff').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===diff))}
function gateUI(){$('gMode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===mode));$('gDiff').hidden=$('gDiffH').hidden=mode==='solo';$('gCars').innerHTML=CARS.map((c,i)=>shut(c)?'':`<button data-v="${i}" class="${i===sel?'on':''}">${c.name}</button>`).join('');
 $('goBtn').textContent=mode==='race'?'开始比赛':mode==='cop'?'开始追捕':'出发';const b=mode==='race'?store['romaR'+sel]:mode==='solo'?store['roma'+sel]:0;$('bestLine').textContent=mode==='cop'?(store.romaC?'追捕最高分 '+store.romaC:''):b?CARS[sel].name+' 最佳 '+fmt3(b):''}
if(new URLSearchParams(location.search).get('host')){const t=setInterval(()=>{if(state!=='gate')return;clearInterval(t);history.replaceState(null,'',location.pathname+'?car='+sel);mpHost()},400)}

return {CARS,galTick,get ice(){return R8I},get sel(){return sel},get st(){return CARS[sel]},store,save,M,loadCar,pose,dyn:dynRoma,wall,fresh,hud,raceHud,pInput,pop,setState,begin,updAudio,initAudio,flameMat,isTouch,togglePause,route,init,setEnv,show,mirror,tick,setup,finish,gateUI,backToRoom:mpBackToRoom,mpTick,NET,cars,lows,
 get mode(){return mode},set mode(v){mode=v},get over(){return over},
 get state(){return state},get camMode(){return camMode},get shake(){return shake},set shake(v){shake=v},get driftTotal(){return driftTotal},set driftTotal(v){driftTotal=v},get ac(){return AC}}
});

