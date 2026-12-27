/* pad.js — touch buttons of PROJECT RUSH and the Rome night drive (2026-12-25).
   owner: "按钮最好也可以自由布局。另外玩家觉得方向有断触".
   Steering used to drop out: each button held on to its own finger, so sliding from ◀ to ▶ did nothing, and two fingers on one button let go together.
   Now every touch event looks at all fingers on the glass. A finger that starts on or near ◀ ▶ steers until it is lifted: the nearer arrow counts, also in the gap and beside the buttons.
   The six buttons can be moved and sized; the layout is kept on the device (localStorage "neonrush.pad"), separately for wide and tall screens. */
window.PAD=(()=>{
const KEYS=['left','right','nitro','drift','brake','gas'],NAME={left:'左转',right:'右转',nitro:'氮气',drift:'漂移',brake:'刹车',gas:'油门'};
let tch={},all={};try{all=JSON.parse(localStorage.getItem('neonrush.pad')||'{}')||{}}catch(e){}
const store=()=>{try{localStorage.setItem('neonrush.pad',JSON.stringify(all))}catch(e){}};
const mode=()=>innerWidth>=innerHeight?'wide':'tall',lay=()=>all[mode()]||{};
const btns=()=>[...document.querySelectorAll('#tc .tb')];
/* a saved place: distance of the centre from the nearer side and from the bottom, and the size, in pixels; always kept on the screen */
function put(b,p){const s=b.style;if(!p){s.left=s.right=s.top=s.bottom=s.width=s.height='';return}
 const w=p.w,h=w/2,x=Math.max(h+2,Math.min(innerWidth-h-2,p.e==='r'?innerWidth-p.x:p.x)),y=Math.max(h+2,Math.min(innerHeight-h-2,innerHeight-p.y));
 s.width=s.height=w+'px';s.left=x-h+'px';s.top=y-h+'px';s.right=s.bottom='auto'}
function apply(){const L=lay();for(const b of btns())put(b,L[b.dataset.k]);document.documentElement.style.setProperty('--pado',all.o||1);boxes=null}
let boxes=null;const F=new Map();/* finger id -> {g:'steer'|'act',k} */
function measure(){boxes=btns().map(b=>{const r=b.getBoundingClientRect();return {b,k:b.dataset.k,x:r.left+r.width/2,y:r.top+r.height/2,r:r.width/2}}).filter(o=>o.r>0)}
const isS=k=>k==='left'||k==='right',d=(o,t)=>Math.hypot(o.x-t.clientX,o.y-t.clientY);
function hit(t){let best=null,bd=1e9;for(const o of boxes){const q=d(o,t)-o.r;if(q<bd){bd=q;best=o}}
 if(best&&bd<=16)return best;
 const S=boxes.filter(o=>isS(o.k));if(S.length===2){const [a,c]=S,vx=c.x-a.x,vy=c.y-a.y,l=vx*vx+vy*vy||1,u=Math.max(0,Math.min(1,((t.clientX-a.x)*vx+(t.clientY-a.y)*vy)/l));
  /* between the two arrows and a thumb's width around them (only when they stand side by side) */
  if(Math.sqrt(l)<a.r+c.r+90&&Math.hypot(t.clientX-a.x-u*vx,t.clientY-a.y-u*vy)<Math.max(a.r,c.r)+34)return u<.5?a:c}
 return null}
function follow(f,t){if(f.g==='steer'){const S=boxes.filter(o=>isS(o.k)),me=S.find(o=>o.k===f.k);let k=f.k;for(const o of S)if(me&&o!==me&&d(o,t)-o.r<d(me,t)-me.r-6)k=o.k;if(k!==f.k){f.k=k;f.n=++seq}}
 else for(const o of boxes)if(!isS(o.k)&&o.k!==f.k&&d(o,t)<o.r){f.k=o.k;f.n=++seq}}
let seq=0;
function show(){const on={};let st=null;for(const f of F.values()){if(f.g==='steer'){if(!st||f.n>st.n)st=f}else on[f.k]=1}
 if(st)on[st.k]=1;for(const b of btns()){const k=b.dataset.k,v=on[k]?1:0;if(tch[k]!==v){tch[k]=v}b.classList.toggle('on',!!v)}}
/* ---- looking round the car (2026-12-27, owner: "赛车时，增加可以360旋转看的功能") ----
   A finger on the free part of the screen, or the mouse held down, turns the camera round the car; two fingers or the wheel come closer. While the car is moving
   the view goes back behind it a moment after letting go; standing still it stays. */
const E=new Map(),K={y:0,p:0,z:1,idle:99};let pinch=0;
function eye(id,x,y){E.set(id,{x,y,x0:x,y0:y,on:false});pinch=0}
function gaze(id,x,y){const f=E.get(id);if(!f)return;if(!f.on){if(Math.hypot(x-f.x0,y-f.y0)<10)return;f.on=true;f.x=x;f.y=y}
 if(E.size===1){K.y-=(x-f.x)*.0085;K.p=Math.max(-.6,Math.min(1.3,K.p+(y-f.y)*.0055))}f.x=x;f.y=y;K.idle=0;
 if(E.size===2){const [a,b]=[...E.values()],q=Math.hypot(a.x-b.x,a.y-b.y);if(pinch>0&&q>0)K.z=Math.max(.5,Math.min(2,K.z*pinch/q));pinch=q}else pinch=0}
/* call after the chase camera is placed and before it is aimed: moves cam round (x,y,z) and returns how much (0..1) it should now be aimed at the car.
   free(x,z): true where the camera may stand */
function look(cam,x,y,z,dt,sp,free){let held=false;for(const f of E.values())held=held||f.on;if(!held)K.idle+=dt;if(!held&&K.idle>1.4&&sp>4){const k=Math.exp(-dt*3.2);K.y=Math.atan2(Math.sin(K.y),Math.cos(K.y))*k;K.p*=k;K.z=1+(K.z-1)*k}
 const a=Math.abs(Math.atan2(Math.sin(K.y),Math.cos(K.y)))+Math.abs(K.p)+Math.abs(K.z-1);if(a<.004)return 0;
 const c=cam.position,vx=c.x-x,vy=c.y-y,vz=c.z-z,r=Math.hypot(vx,vy,vz)||1,h=Math.atan2(vx,vz)+K.y,e=Math.max(-.02,Math.min(1.42,Math.asin(vy/r)+K.p));let R=Math.max(3,r*K.z);const q=Math.cos(e);
 if(free)for(let t=1.6;t<=R+.3;t+=.2)if(!free(x+Math.sin(h)*q*t,z+Math.cos(h)*q*t)){R=Math.max(2.2,t-.5);break}
 c.set(x+Math.sin(h)*q*R,y+Math.sin(e)*R,z+Math.cos(h)*q*R);return Math.min(1,a*2.2)}
const unlook=()=>{K.y=K.p=0;K.z=1;K.idle=99;E.clear();S.on=S.was=S.rev=S.act=false;S.t=0;say('')};
/* ---- stopping (2026-12-27, owner: "有这么办法可以停车？我发现刹车会倒退") ----
   The brake now only brakes: held down, the car stops and stands still. Reverse needs a new press while the car stands. With automatic throttle the car also stays
   parked after letting go (once it stood for .4 s), until ◀ ▶, drift, nitro or the throttle is pressed. Changes c's speed and returns the input for the physics. */
const S={on:false,was:false,rev:false,act:false,t:0};let sayE=null,sayT='';
function say(t){if(t===sayT)return;sayT=t;if(!sayE){const h=document.getElementById('hud');if(!h)return;sayE=document.createElement('div');sayE.id='parkMsg';sayE.style.cssText='position:absolute;left:50%;top:25%;transform:translateX(-50%);padding:8px 16px;border-radius:18px;background:rgba(10,16,26,.72);color:#fff;font-size:15px;line-height:1.5;text-align:center;width:max-content;max-width:min(76vw,440px);pointer-events:none';h.appendChild(sayE)}sayE.textContent=t;sayE.hidden=!t}
function park(q,c,dt){const b=q.brake>0,vf=c.vx*Math.sin(c.h)+c.vz*Math.cos(c.h),v=Math.hypot(c.vx,c.vz),act=!!(q.hb||q.nitro||(!q.analog&&q.steer));
 if(b&&!S.was){S.rev=vf<1.5;S.on=false}S.was=b;const go=act&&!S.act;S.act=act;
 if(S.on&&!b&&(go||!q.auto))S.on=false;
 const stop=b&&!S.rev&&vf<1.2;S.t=stop?S.t+dt:0;if(stop&&S.t>.4&&q.auto)S.on=true;
 if(!stop&&!S.on){say('');return q}
 say(S.t>.4||S.on?(q.auto?'已停车 · 按 ◀ ▶ 或氮气出发 · 再按刹车倒车':'已停车 · 松开后再按一次刹车可倒车'):'');
 const k=v<1.5?0:Math.exp(-6*dt);c.vx*=k;c.vz*=k;if(!k)c.rr=0;
 return {...q,gas:0,brake:0,nitro:false,hb:false}}
function live(){const t=document.getElementById('tc');return t&&!t.hidden&&!ed}
function onT(e){if(!live()){for(const k of [...E.keys()])if(k!=='m')E.delete(k);if(F.size){F.clear();show()}return}
 if(e.type==='touchstart'){measure();for(const t of e.changedTouches){const el=t.target;if(el&&el.closest&&el.closest('button:not(.tb),a,input,select,label,.box:not([hidden])'))continue;
   const o=hit(t);if(o)F.set(t.identifier,{g:isS(o.k)?'steer':'act',k:o.k,n:++seq});else if(!boxes.some(q=>d(q,t)-q.r<40))eye(t.identifier,t.clientX,t.clientY)}}
 if(E.size){const now=new Map([...e.touches].map(t=>[t.identifier,t]));for(const id of [...E.keys()]){if(id==='m')continue;const t=now.get(id);if(!t)E.delete(id);else gaze(id,t.clientX,t.clientY)}if(E.size&&e.cancelable)e.preventDefault()}
 if(!F.size)return;boxes||measure();
 const now=new Map([...e.touches].map(t=>[t.identifier,t]));
 for(const [id,f] of F){const t=now.get(id);if(!t)F.delete(id);else follow(f,t)}
 if(e.cancelable&&[...e.changedTouches].some(t=>F.has(t.identifier)||(t.target.closest&&t.target.closest('.tb'))))e.preventDefault();
 show()}
function clear(){F.clear();E.clear();show()}
/* ---- layout editor ---- */
let ed=null;
const CSS=`.tb{opacity:var(--pado,1)}body.pading #tc{visibility:hidden}
#padEd{position:fixed;inset:0;z-index:200;background:rgba(8,12,20,.86);touch-action:none;-webkit-user-select:none;user-select:none;color:#fff}
#padEd .tb{pointer-events:auto;cursor:move;z-index:2}#padEd .tb.sel{border-color:#ffd24a;box-shadow:0 0 0 4px rgba(255,210,74,.35)}
#padEd .bar{position:absolute;z-index:3;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);width:min(560px,calc(100vw - 28px));box-sizing:border-box;padding:12px 16px;border-radius:14px;background:rgba(24,32,46,.96);border:1px solid rgba(255,255,255,.18);font-size:15px}
#padEd .bar p{margin:0 0 8px;font-size:15px}#padEd .bar label{display:flex;align-items:center;gap:10px;margin:6px 0}#padEd .bar label span{flex:0 0 96px}#padEd .bar input{flex:1;min-width:0;height:30px;accent-color:#ff6a2b;touch-action:auto}
#padEd .bar div{display:flex;gap:8px;margin-top:8px}#padEd .bar button{flex:1;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:15px}
#padEd .bar button.ok{background:#ff6a2b;border-color:#ff6a2b;font-weight:700}.padBtn{display:block;width:100%;margin-top:10px;min-height:48px;border-radius:12px;border:2px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:16px}body:not(.touch) .padBtn{display:none}
@media(max-height:480px){#padEd .bar{padding:8px 12px;width:min(440px,calc(100vw - 28px))}#padEd .bar p{font-size:13px;margin-bottom:2px}#padEd .bar label{margin:0}#padEd .bar button{min-height:36px}}`;
function edit(){if(ed)return;clear();ed=document.createElement('div');ed.id='padEd';
 ed.innerHTML=`<div class="bar"><p>拖动按钮到顺手的位置，点一下可以单独调大小</p><label><span id="peN">大小</span><input id="peS" type="range" min="54" max="170"></label><label><span>不透明度</span><input id="peO" type="range" min="30" max="100"></label><div><button id="peR">恢复默认</button><button id="peM">左右对调</button><button id="peK" class="ok">完成</button></div></div>`;
 document.body.appendChild(ed);document.body.classList.add('pading');const L={...lay()},C={};let sel=null,o=all.o||1;const $=q=>ed.querySelector(q);
 for(const b of btns()){const c=b.cloneNode(true);c.classList.remove('on');ed.appendChild(c);C[c.dataset.k]=c;put(c,L[c.dataset.k])}
 const place=c=>{const r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,e=x>innerWidth/2?'r':'l';return {e,x:Math.round(e==='r'?innerWidth-x:x),y:Math.round(innerHeight-y),w:Math.round(r.width)}};
 const pick=c=>{sel=c;for(const k in C)C[k].classList.toggle('sel',C[k]===c);$('#peN').textContent=NAME[c.dataset.k]+'大小';$('#peS').value=c.getBoundingClientRect().width};
 const op=()=>{for(const k in C)C[k].style.opacity=o};op();$('#peO').value=o*100;
 for(const k in C){const c=C[k];let g=null;
  c.addEventListener('pointerdown',e=>{e.preventDefault();pick(c);const p=place(c);g={id:e.pointerId,dx:e.clientX-(p.e==='r'?innerWidth-p.x:p.x),dy:e.clientY-(innerHeight-p.y),w:p.w};try{c.setPointerCapture(e.pointerId)}catch(_){}});
  c.addEventListener('pointermove',e=>{if(!g||g.id!==e.pointerId)return;put(c,{e:'l',x:e.clientX-g.dx,y:innerHeight-(e.clientY-g.dy),w:g.w});L[k]=place(c)});
  const up=()=>{g=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
 $('#peS').oninput=e=>{if(!sel)pick(C.left&&C.left.offsetWidth?C.left:Object.values(C).find(c=>c.offsetWidth));const p=place(sel);p.w=+e.target.value;put(sel,p);L[sel.dataset.k]=place(sel)};
 $('#peO').oninput=e=>{o=e.target.value/100;op()};
 $('#peR').onclick=()=>{for(const k in C){delete L[k];put(C[k],null)}o=1;op();$('#peO').value=100;sel&&pick(sel)};
 $('#peM').onclick=()=>{const P={};for(const k in C)if(C[k].offsetWidth){P[k]=place(C[k]);P[k].e=P[k].e==='r'?'l':'r'}
  if(P.left&&P.right){const t=P.left;P.left=P.right;P.right=t}/* ◀ stays left of ▶ */for(const k in P){L[k]=P[k];put(C[k],P[k])}};
 $('#peK').onclick=()=>{all[mode()]=L;all.o=o;store();ed.remove();ed=null;document.body.classList.remove('pading');apply()};
 const f=C.left&&C.left.offsetWidth?C.left:Object.values(C).find(c=>c.offsetWidth);f&&pick(f)}
function bind(t){tch=t;const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
 for(const n of ['touchstart','touchmove','touchend','touchcancel'])addEventListener(n,onT,{passive:false,capture:true});
 const HUD=()=>{const h=document.getElementById('hud'),p=document.getElementById('pause');return h&&!h.hidden&&!(p&&!p.hidden)&&!ed};
 addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0||!HUD()||e.target.closest('button,a,input,select,label,.box:not([hidden]),.ov:not([hidden])'))return;eye('m',e.clientX,e.clientY)});
 addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&E.has('m'))gaze('m',e.clientX,e.clientY)});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='touch')E.delete('m')});
 addEventListener('wheel',e=>{if(HUD()){K.z=Math.max(.5,Math.min(2,K.z*Math.exp(e.deltaY*.0012)));K.idle=0}},{passive:true});
 /* mouse and pen */
 for(const b of btns()){const k=b.dataset.k,on=e=>{if(e.pointerType==='touch')return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}tch[k]=1;b.classList.add('on')},off=e=>{if(e.pointerType==='touch')return;tch[k]=0;b.classList.remove('on')};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('contextmenu',e=>e.preventDefault())}
 addEventListener('blur',clear);addEventListener('resize',()=>{if(ed){ed.remove();ed=null;document.body.classList.remove('pading')}apply()});
 for(const n of ['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
 const mk=()=>{const b=document.createElement('button');b.className='padBtn';b.type='button';b.textContent='自由摆放按钮';b.onclick=e=>{e.preventDefault();edit()};return b};
 const g=document.getElementById('gsSeg');g&&g.after(mk());const p=document.querySelector('#pause .in');p&&!p.contains(g)&&p.appendChild(mk());apply()}
return {bind,edit,apply,clear,look,unlook,K,park,S}})();
