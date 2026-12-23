/* drive.js — the car, the keys and buttons, the dials and the engine sound of the public PROJECT RUSH, for the Rome night drive (2026-12-23).
   owner: "汽车的物体属性、按键分布等都沿用公网上的赛车模式". Assembled by tools/roma/mkdrive.py from rush/index.html: cars, playerDyn, tilt steering, gauge, engine are that code
   unchanged; what is new is only the glue (positions are x,z here; the road is flat; walls are Rome's own grids). */
window.RUSH=(env=>{
const $=id=>document.getElementById(id),clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
const isTouch=matchMedia('(pointer:coarse)').matches||('ontouchstart' in window);
let store={};try{store=JSON.parse(localStorage.getItem('neonrush.v1')||'{}')||{}}catch(e){store={}}
const save=()=>{try{localStorage.setItem('neonrush.v1',JSON.stringify(store))}catch(e){}};
let state='load',prevState='',autoGas=store.ag!==false,muted=false,camMode=0,shake=0,driftTotal=0;
const NET={inRace:false},mode='race',onKerb=false,cars=[];let player=null;
const CARS=[
 {name:'疾风 GT',desc:'均衡 · 新手首选',brk:86,color:0x2a62c9,acc:24,max:74,grip:7.6,turn:2.1},
 {name:'Smart 8888',desc:'小巧 · 起步快、转弯灵，极速较低',brk:90,color:0xf0b81a,acc:26,max:64,grip:9,turn:2.6,model:'smart'},
 {name:'Countach',desc:'超跑 · 极速最高、加速最猛，弯道要早刹车',brk:84,color:0xe8eaee,acc:28,max:85,grip:7.2,turn:2.0,model:'countach'},
 {name:'LM Vision',desc:'耐力赛原型车 · 抓地力强，高速过弯稳',brk:90,color:0xf0f0f0,acc:26,max:82,grip:8.6,turn:2.2,model:'mazda'},
 {name:'F175 方程式',desc:'方程式赛车 · 加速、刹车、过弯都最强，最难驾驭',brk:96,color:0xd40000,acc:30,max:86,grip:9.2,turn:2.4,model:'ferrari'}];
const PAINTS=[0xd40000,0xff6a1a,0xffc400,0x2bb34a,0x1fb5c9,0x1f4fd6,0x7a2fd0,0xff4fa3,0xf2f2f2,0x8a9099,0x2a2d33,0x0a0a0c];
const PAINTMAT={countach:/^Material\.012$/,mazda:/^carpaint$/,ferrari:/^CAR_CHASSIS$/};/* smart: one texture for the whole car — cannot be repainted */
const carCol=i=>{const v=store['paint'+i];return v===undefined||v===null?null:v};
const q0=new URLSearchParams(location.search).get('car');const sel=q0!==null&&CARS[+q0]?+q0:CARS[store.car|0]?store.car??2:2;
const keys={},tch={};
addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();
 if(e.repeat)return;if(state==='gate'&&(e.code==='Enter'||e.code==='Space')){env.go();return}
 if(e.code==='KeyP'||e.code==='Escape')togglePause();
 if(e.code==='KeyC')camMode=(camMode+1)%3;
 if(e.code==='KeyR')resetPlayer();
 if(e.code==='KeyM')setMute(!muted)});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(state==='run'||state==='count')togglePause()});
document.querySelectorAll('.tb').forEach(b=>{const k=b.dataset.k;
 const on=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}tch[k]=1;b.classList.add('on')};
 const off=()=>{tch[k]=0;b.classList.remove('on')};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off);b.addEventListener('contextmenu',e=>e.preventDefault())});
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
 const gas=keys.ArrowUp||keys.KeyW||tch.gas||(isTouch&&autoGas&&!br);
 const gs=(L||R)?null:gyroSteer();
 return {gas:gas?1:0,brake:br?1:0,steer:gs!==null?gs:(L?1:0)-(R?1:0),analog:gs!==null,hb:!!(keys.Space||tch.drift),nitro:!!(keys.ShiftLeft||keys.ShiftRight||keys.KeyN||tch.nitro)}}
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
function hud(){const c=player,sp=Math.hypot(c.vx,c.vz),vf=Math.max(0,c.vfp||0),gs=c.st.max/6;
 const gear=c.vfp<-1?'R':Math.min(6,Math.floor(vf/gs)+1),w=typeof gear==='number'?(vf-(gear-1)*gs)/gs:.2;const rpm=gear===1?.12+w*.88:.38+w*.62;c.rv=(c.rv||1)+((1+rpm*8.5+(c.boosting?.4:0))-(c.rv||1))*.3;
 drawGauge(sp,c.rv,gear);
 const hn=$('hN');hn.style.width=(c.nitro*100).toFixed(1)+'%';hn.classList.toggle('full',c.nitro>.98);
 drawSL(sp/c.st.max,c.boosting);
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
function updAudio(){if(!au)return;const t=AC.currentTime,c=player,sp=Math.max(0,c.vfp||0),gs=c.st.max/5;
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
 let cd=1e9;if(false)for(const o of cars)if(o.kind==='police'&&o.alive&&o.wreck<=0)cd=Math.min(cd,Math.hypot(o.pos.x-c.pos.x,o.pos.z-c.pos.z));
 au.sg.gain.setTargetAtTime(run&&cd<200?.07*(1-cd/200):0,t,.1);au.so.frequency.setTargetAtTime(Math.sin(t*5)>0?720:960,t,.02)}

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
/* the chosen car: same file, size and paint as in RUSH. root: the group that moves; body: what leans */
const FILES={smart:['smart',3.49,0],countach:['countach',4.87,Math.PI],mazda:['mazda',4.75,0],ferrari:['ferrari',5.6,0]};
const M={root:new THREE.Group(),body:new THREE.Group(),wheels:[],flames:[],len:4.87,wid:2,solid:true};M.root.add(M.body);
function loadCar(done){const st=CARS[sel],f=st.model?FILES[st.model]:['gt3r',0,0];
 new THREE.GLTFLoader().load('../rush/car/'+f[0]+'.glb',r=>{const o=r.scene,w=new THREE.Group(),col=carCol(sel);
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
function pose(c,dt){dt=Math.min(dt,1/30);const tp=clamp(-c.ax*.0058+(c.boosting?-.025:0),-.1,.085),tr=clamp(-c.ay*.0062,-.075,.075);
 c.sPv+=((tp-c.pitch)*70-c.sPv*7)*dt;c.pitch+=c.sPv*dt;c.sRv+=((tr-c.roll)*55-c.sRv*5.5)*dt;c.roll+=c.sRv*dt;if(!isFinite(c.pitch+c.roll))c.pitch=c.roll=c.sPv=c.sRv=0;c.pitch=clamp(c.pitch,-.1,.1);c.roll=clamp(c.roll,-.095,.095);
 const sol=M.solid?.5:1;M.body.rotation.set(c.pitch*sol,0,c.roll*sol);M.body.position.y=M.solid?0:Math.abs(Math.sin(c.roll))*M.wid*.42+Math.abs(Math.sin(c.pitch))*M.len*.3;
 M.wheels.forEach((w,i)=>{w.w.rotation.x+=(c.vfp||0)*dt/.36;if(i<2)w.pv.rotation.y=c.steer*.42});flameU.value=performance.now()/1000;
 for(const f of M.flames){f.visible=c.boosting;if(c.boosting)f.scale.set(.9+Math.random()*.2,1,.75+Math.random()*.45)}}
/* what a wall does to the car, as in RUSH's track(): (ox,oz) points into the wall */
function wall(c,ox,oz){const vn=c.vx*ox+c.vz*oz;if(vn<=0)return 0;const tx=oz,tz=-ox,vt=c.vx*tx+c.vz*tz,k=1-Math.min(.5,vn*.03);c.vx=tx*vt*k-ox*vn*.3;c.vz=tz*vt*k-oz*vn*.3;
 const fo=Math.sin(c.h)*ox+Math.cos(c.h)*oz,ro=Math.cos(c.h)*ox-Math.sin(c.h)*oz;c.rr-=Math.sign(ro)*Math.sign(fo)*Math.min(.45,vn*.03)*Math.min(1,Math.abs(fo)*3);c.scrape=.15;
 if(vn>4&&c.driftPts>40){pop('撞墙 · 漂移失败','#ff5a5a');c.driftPts=0;c.combo=0;c.comboT=0}if(vn>3)shake=Math.max(shake,Math.min(.8,vn/25));if(vn>8)sfxHit(vn);return vn}
function fresh(c){Object.assign(c,{st:CARS[sel],isPlayer:true,vl:0,vfp:0,rr:0,ax:0,ay:0,acc:0,kick:0,steer:0,drifting:false,boosting:false,nitro:.5,driftPts:0,combo:0,comboT:0,pitch:0,roll:0,sPv:0,sRv:0,scrape:0,rv:1});player=c}
/* --- screens --- */
const shown=()=>{const p=state==='run'||state==='count'||state==='done';$('hud').hidden=!(p||state==='pause');$('tc').hidden=!p||!isTouch;$('pause').hidden=state!=='pause'};
function setState(s){state=s;shown()}
function togglePause(){if(state==='pause'){state=prevState;if(AC)AC.resume()}else if(state==='run'||state==='count'||state==='done'){prevState=state;state='pause';for(const k in tch)tch[k]=0;for(const k in keys)keys[k]=false;if(AC)AC.suspend()}else return;env.paused(state==='pause');if(state!=='pause')env.state(state);shown()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(state==='run'||state==='count'))togglePause()});
document.body.classList.toggle('touch',isTouch);const ag=()=>document.body.classList.toggle('ag',isTouch&&autoGas);ag();
$('autoGas').checked=autoGas;$('autoGas').onchange=e=>{autoGas=e.target.checked;store.ag=autoGas;save();ag()};
const seg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v)});
seg('steerSeg',v=>setSteer(v,true));seg('gsSeg',v=>{GY.k=+v;store.gs=+v;save()});document.querySelectorAll('#gsSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.v===GY.k));
$('resume').onclick=togglePause;$('pauseBtn').onclick=togglePause;$('resetBtn').onclick=resetPlayer;$('camBtn').onclick=()=>{camMode=(camMode+1)%3};
const menu=()=>location.href='../rush/?track=roma';$('toMenu').onclick=menu;$('toMenu2').onclick=menu;
function begin(){initAudio();if(isTouch&&store.steer==='gyro'&&!GY.on)setSteer('gyro',true);if(isTouch&&document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});window.__gyroCenter()}
return {CARS,sel,st:CARS[sel],store,save,M,loadCar,pose,dyn,wall,fresh,hud,pInput,pop,setState,begin,updAudio,initAudio,flameMat,isTouch,togglePause,
 get state(){return state},get camMode(){return camMode},get shake(){return shake},set shake(v){shake=v},get driftTotal(){return driftTotal},set driftTotal(v){driftTotal=v},get ac(){return AC}}
});

