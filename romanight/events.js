/* Rome, rainy night: the rhythm of the streets (2026-12-22).
   Owner: "after driving for a while it feels repetitive, without climaxes or ups and downs".
   So between the ordinary houses stand things of another size, shape, light or age, placed by hand per stage (see plan() at the end):
   church, campanile, medieval tower, arch over the street, small square, garden wall (a dark pause), theatre, neon hotel, strings of lamps, temple front.
   Buildings with a real model are named in the comments; all others are inventions typical of their time and carry no name.
   f = frame with its origin in the middle of the front line, z out to the street. */
window.ROMA_EVENTS=function(K){
const {lantern,limb,card,scroll,ff,SG,V3,CITY,quad,box,addGeo,putGeo,loft,sculpt,LAMPS,P,T,NM,HW,N,SW,STEP,rnd,rr,aoLine,aoBlob,M4,SPH,CYL,THREE,scene,halo,lampPost,frontage,
 bake,q3,frame,arcade,glass,dome,person,pine,cypress,plane,blob,vN,modern,HDR,PIC}=K;
const PI=Math.PI,TAU=PI*2,UP=V3(0,1,0),TRAV=[.76,.70,.58],MAR=[.86,.84,.80],BRICK=[.46,.29,.20],LEAD=[.30,.33,.35],TILE=[.36,.17,.10],IRON=[.06,.06,.065],WOOD=[.16,.09,.05],IVY=[.06,.11,.04],BRONZE=[.30,.26,.17];
const lights=(f,l)=>l.map(([x,y,z,k,r,d])=>[...f.w(x,y,z).toArray(),k,r||.01,d||1800]);
const slab=(f,x0,x1,z0,z1,y,col,k=2)=>q3(f.w(x0,y,z0),f.w(x1,y,z0),f.w(x1,y,z1),f.w(x0,y,z1),UP,col,k);
/* a lit thing: colour > 1 blooms */
const glow=(f,x0,x1,y0,y1,z0,z1,c)=>f.bx(x0,x1,y0,y1,z0,z1,c,5);
/* tube lettering on a dark board. blade: stands out from the front so it is read from down the street */
function neon(f,x,y0,y1,z,text,col,o={}){const n=text.length,v=o.vert,W=v?96:96*n*.72+40,H=v?104*n+30:128,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#050506';g.fillRect(0,0,W,H);g.strokeStyle=col;g.lineWidth=5;g.strokeRect(6,6,W-12,H-12);
 g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=16;g.font='700 86px "Helvetica Neue",Arial,sans-serif';for(let i=0;i<n;i++)g.fillText(text[i],v?W/2:20+96*.72*(i+.5),v?15+104*(i+.52):H*.53);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;const h=y1-y0,w=h*W/H,mat=new THREE.MeshBasicMaterial({map:t});mat.color.setScalar((o.k||2.1)*HDR);const p=f.w(x,(y0+y1)/2,o.blade?z+w/2+.25:z);
 for(const e of o.blade?[1,-1]:[0]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.copy(p);if(e)m.position.addScaledVector(f.ax,e*.09);m.rotation.y=f.ry+e*PI/2;scene.add(m)}
 if(o.blade){f.bx(x-.08,x+.08,y0-.05,y1+.05,z+.22,z+w+.28,IRON,3);for(const y of[y0+.4,y1-.4])f.bx(x-.04,x+.04,y,y+.08,z,z+.3,IRON,3)}
 const C=new THREE.Color(col);halo(p,o.blade?h*1.1:w*.9,C.getHex(),.16)}
/* a hanging street lamp */
function hang(q){lantern(q.x,q.y,q.z,1.15);limb(V3(q.x,q.y+.9,q.z),V3(q.x,q.y+.55,q.z),.012,.012,IRON,4,3);LAMPS.push(V3(q.x,q.y,q.z))}
/* bulbs on a slack line from a to b */
function string(a,b,sag,gap=.62,col=[0,0,0]){const L=a.distanceTo(b),n=Math.max(6,Math.round(L/gap)),d=V3(b.x-a.x,0,b.z-a.z).normalize();let q=null;for(let k=0;k<=n;k++){const s=k/n,p=a.clone().lerp(b,s);p.y-=sag*4*s*(1-s);if(q){const e=p.clone().sub(q),l=e.length();e.normalize();const u=UP.clone().cross(e).normalize();addGeo(CITY,K.BOXG,M4().makeBasis(e,e.clone().cross(u),u).scale(V3(l,.02,.02)).setPosition((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2),IRON,[3,0,0,0])}
  if(k&&k<n)box(CITY,V3(p.x,0,p.z),d,.055,.055,p.y-.16,p.y-.04,col,[5,0,0,0]);q=p}}
/* strings of lamps over the street from i0 to i1; every second one carries a lantern */
function festoon(i0,i1,gap=9,y=8.6){let c=0;for(let i=i0;i<i1;i+=Math.round(gap/STEP),c++){const p=P[i],n=NM[i],w=HW[i]+SW-.1,a=V3(p.x+n.x*w,y,p.z+n.z*w),b=V3(p.x-n.x*w,y,p.z-n.z*w);string(a,b,1.1,.55);if(c%2){const o=(c%4===1?1:-1)*3.4;hang(V3(p.x+n.x*o,y-1.1,p.z+n.z*o))}}}

/* windows in the long side walls that show when the neighbour is lower or set back */
function sides(f,W,D,rows){for(const e of[-1,1]){const c=f.w(e*W/2,0,-D/2),g=frame(c.x,c.z,f.ry+e*PI/2);for(const y of rows)for(let x=-D/2+3;x<D/2-1.5;x+=3.7){glass(g,x-.6,x+.6,y,y+2,.03,rnd()<.22);g.bx(x-.8,x+.8,y-.2,y,0,.18,TRAV,1);g.bx(x-.8,x+.8,y+2,y+2.2,0,.18,TRAV,1)}}}
/* ---------- churches ---------- */
function volute(f,x0,x1,y0,y1,z){ /* x0 outer, x1 inner (at the upper order): the sweeping shoulder of a Roman front */const n=9;let px=x0,py=y0+.8;for(let k=1;k<=n;k++){const a=k/n*PI/2,x=x0+(x1-x0)*Math.sin(a),y=y0+.8+(y1-y0-.8)*(1-Math.cos(a));q3(f.w(px,y0,z),f.w(x,y0,z),f.w(x,y,z),f.w(px,py,z),f.az,[.62,.52,.38],1);q3(f.w(px,py,z+.35),f.w(x,y,z+.35),f.w(x,y,z-.5),f.w(px,py,z-.5),UP,MAR,4);q3(f.w(px,py-.45,z+.35),f.w(x,y-.45,z+.35),f.w(x,y,z+.35),f.w(px,py,z+.35),f.az,MAR,4);px=x;py=y}
 const q=f.w(x0+(x1>x0?.9:-.9),0,z+.1);putGeo(CYL,q.x,y0+1.1,q.z,f.ry,1,.5,1,MAR,4,PI/2)}
function door(f,x,w,h,z,ped){f.bx(x-w/2-.45,x+w/2+.45,0,h+.5,z-.3,z+.18,MAR,4);f.bx(x-w/2,x+w/2,.4,h,z+.18,z+.24,WOOD,1);for(let k=0;k<3;k++)for(const e of[-1,1])f.bx(x+e*w/4-w/6,x+e*w/4+w/6,.8+k*(h-1)/3,.6+(k+1)*(h-1)/3,z+.24,z+.31,WOOD.map(c=>c*1.5),1);f.bx(x-w/2-.8,x+w/2+.8,h+.5,h+.9,z-.2,z+.7,MAR,4);if(ped)f.prism(x-w/2-.8,x+w/2+.8,h+.9,w*.28,z-.2,z+.4)}
function niche(f,x,y,h,z,who){f.bx(x-.95,x+.95,y-.3,y,z,z+.7,MAR,4);f.bx(x-.8,x+.8,y,y+h,z-.1,z+.05,[.30,.27,.22],1);f.bx(x-1,x+1,y+h,y+h+.3,z,z+.5,MAR,4);const q=f.w(x,0,z+.3);sculpt(who,q.x,y,q.z,f.ry,h*.36,MAR,4,rnd()<.5)}
function church(f,W,o={}){const v0=vN(),H=o.h||W*1.12,h1=H*.53,h2=H*.86,U=W*.29,D=o.D||28,conc=o.conc||0,L=[];
 f.bx(-W/2+.3,W/2-.3,0,h1-1.5,-D,-.6,BRICK,1);f.bx(-U,U,h1-1.5,h2-1,-D,-.6,BRICK,1);f.prism(-U+.5,U-.5,h2-2.6,U*.36,-D,-1.6,BRICK,1);
 for(let k=0;k<4;k++)f.bx(-W*.42+k*.4,W*.42-k*.4,0,.72-k*.18,k===0?-.5:0,(k+1)*.42,TRAV,1);
 const wl=o.wall||[[.60,.49,.34],[.58,.50,.40],[.62,.46,.32]][rnd()*3|0];f.bx(-W/2,W/2,0,h1-2.2,-.8,0,wl,1,0,5);f.bx(-U,U,h1,h2-1.6,-.8,0,wl,1,0,5);
 /* lower order */
 const cl=[-.47,-.33,-.20,.20,.33,.47];cl.forEach((c,k)=>{const x=c*W,r=W*.022;if(o.pil&&(k%5===0))f.bx(x-r*1.1,x+r*1.1,.72,h1-2.2,0,.35,MAR,4);else f.column(x,.55+r*.6,.72,h1-2.92,r,MAR,{n:12})});
 f.bx(-W/2-.2,W/2+.2,h1-2.2,h1-1.5,-.8,1.1,MAR,4);f.bx(-W/2,W/2,h1-1.5,h1-.55,-.8,.9,TRAV,1);f.bx(-W/2-.6,W/2+.6,h1-.55,h1,-.8,1.7,MAR,4);
 door(f,0,W*.13,h1*.50,0,1);for(const e of[-1,1]){if(W>21)door(f,e*W*.40,W*.065,h1*.30,0,0);niche(f,e*W*.265,h1*.24,h1*.26,0,e>0?'man':'woman')}
 /* upper order */
 for(const c of[-.94,-.62,.62,.94]){const x=c*U,r=W*.018;f.column(x,.45+r*.4,h1,h2-h1-1.6,r,MAR,{n:12})}
 f.bx(-U-.2,U+.2,h2-1.6,h2-.5,-.8,.9,TRAV,1);f.bx(-U-.7,U+.7,h2-.5,h2,-.8,1.5,MAR,4);f.prism(-U-.7,U+.7,h2,H-h2,-.8,.9);
 {const w=U*.36,y=h1+(h2-h1)*.24,h=(h2-h1)*.44;f.bx(-w-.4,w+.4,y-.4,y+h+.4,0,.2,MAR,4);glass(f,-w,w,y,y+h,.24,1);f.prism(-w-.8,w+.8,y+h+.5,w*.55,0,.5)}
 for(const e of[-1,1]){volute(f,e*W*.485,e*U,h1,h1+(h2-h1)*.62,-.1);const q=f.w(e*W*.46,0,.3);sculpt(e>0?'woman':'man',q.x,h1+.9,q.z,f.ry,1.15,MAR,4,e>0)}
 {const q=f.w(0,0,.2);f.bx(-.12,.12,H+.3,H+3,-.1,.14,BRONZE,3);f.bx(-.8,.8,H+1.9,H+2.14,-.1,.14,BRONZE,3)}
 if(o.twin)for(const e of[-1,1]){const x=e*(W/2-2.3);f.bx(x-2.3,x+2.3,h1,h1+3,-5,-.2,TRAV,1);const q=f.w(x,0,-2.6);for(let k=0;k<4;k++){const a=k/4*TAU+PI/4,g=[x+Math.sin(a)*2.6,-2.6+Math.cos(a)*2.6];f.bx(g[0]-.55,g[0]+.55,h1+3,h1+9,g[1]-.55,g[1]+.55,TRAV,1);f.column(g[0]+Math.sin(a)*.8,g[1]+Math.cos(a)*.8,h1+3,6,.28,MAR,{n:8})}f.bx(x-2.7,x+2.7,h1+9,h1+10,-5.3,.1,MAR,4);loft(q.x,q.z,[[h1+10,2.3],[h1+12,2.1],[h1+13.4,1.1],[h1+14,.5],[h1+16,.4],[h1+18,.04]],14,LEAD,2);L.push([x,h1+3.4,-2.6,1.7,.05,140])}
 if(o.dome){const r=o.dome,y=H*.80,q=f.w(0,0,-D+r+1),e=frame(q.x,q.z,f.ry);loft(q.x,q.z,[[h1-2,r+1],[y,r+1],[y+.1,r],[y+r*.95,r],[y+r*.96,r+.9],[y+r*1.06,r+.9],[y+r*1.07,r*.97]],24,TRAV,1);for(let k=0;k<12;k++){const a=(k+.5)/12*TAU;const g=frame(q.x+Math.sin(a)*(r+.05),q.z+Math.cos(a)*(r+.05),f.ry*0+a);glass(g,-.75,.75,y+r*.2,y+r*.75,.05,0);e.column(Math.sin(k/12*TAU)*(r+.5),Math.cos(k/12*TAU)*(r+.5),y+.3,r*.68,.42,MAR,{n:6,nobase:1})}
  dome(q.x,q.z,y+r*1.07,r*.98,r*1.18,LEAD,2,12,24);loft(q.x,q.z,[[y+r*2.2,1.7],[y+r*2.25,1.2],[y+r*2.65,1.2],[y+r*2.7,1.8],[y+r*2.85,1.1],[y+r*3.1,.2],[y+r*3.35,.05]],10,MAR);for(const a of[-.9,0,.9])L.push([Math.sin(a)*(r+7),y+1,-D+r+1+Math.cos(a)*(r+7),2.8,.012,1500])}
 for(const c of[-.42,-.2,0,.2,.42])L.push([c*W,.6,7,2.6,.010,1600]);L.push([-U*.6,h1+.6,2.2,1.6,.03,500],[U*.6,h1+.6,2.2,1.6,.03,500]);
 bake(v0,lights(f,L),!!o.amber,o.gain||(SG===1?.7:.8),.04);const a=f.w(-W/2,0,.3),b=f.w(W/2,0,.3);aoLine(a.x,a.z,b.x,b.z,1.8,.5)}
/* two tiers of columns, open behind (as Santa Maria in Via Lata, 1658-62) */
function loggiaChurch(f,W){const v0=vN(),h1=10.5,h2=20;f.bx(-W/2,W/2,0,h2+1,-24,-4.5,BRICK,1);for(const [y,h] of[[.6,h1-.6],[h1,h2-h1]]){f.bx(-W/2,W/2,y,y+h,-4.6,-4.3,[.62,.50,.36],1);for(let k=0;k<6;k++)f.column(-W/2+1+k*(W-2)/5,0,y,h-1.5,.52,MAR,{n:14});f.bx(-W/2-.3,W/2+.3,y+h-1.5,y+h-.6,-4.6,.8,MAR,4);f.bx(-W/2-.7,W/2+.7,y+h-.6,y+h,-4.6,1.4,MAR,4)}
 for(let k=0;k<4;k++)f.bx(-W/2,W/2,0,.6-k*.15,-4.6,.6+k*.4,TRAV,1);f.prism(-W/2-.7,W/2+.7,h2,W*.17,-1,.8);f.bx(-1.3,1.3,.6,6.6,-4.3,-4.15,WOOD,1);glass(f,-1.2,1.2,h1+1,h1+6,-4.2,1);
 bake(v0,lights(f,[[-W*.35,.8,-2,2,.03,300],[0,.8,-2,2,.03,300],[W*.35,.8,-2,2,.03,300],[-W*.3,h1+.4,-2,2,.03,300],[W*.3,h1+.4,-2,2,.03,300],[-W*.3,.6,7,2,.01],[W*.3,.6,7,2,.01]]),false,1.05,.05)}
/* the brick bell tower of a medieval church, open arches storey over storey */
/* rows of bricks set on edge under a cornice, stepping out */
function saw(f,x0,x1,y,z,col=BRICK){const n=Math.max(2,Math.round((x1-x0)/.42)),s=(x1-x0)/n;for(let k=0;k<n;k++)f.bx(x0+(k+.12)*s,x0+(k+.62)*s,y,y+.2,z-.1,z+.16,TRAV,1);f.bx(x0-.12,x1+.12,y+.2,y+.32,z-.1,z+.24,col,1);f.bx(x0-.2,x1+.2,y+.32,y+.44,z-.1,z+.34,TRAV,1)}
function campanile(f,x,z,w,h,n){const y0=h*.24,s=(h-y0)/n,DK=[.02,.02,.025];f.bx(x-w/2,x+w/2,0,y0,z-w/2,z+w/2,BRICK,1,0,2.5);const c=f.w(x,0,z);for(let k=0;k<n;k++){const y=y0+k*s;for(let e=0;e<4;e++){const g=frame(c.x+Math.sin(f.ry+e*PI/2)*w/2,c.z+Math.cos(f.ry+e*PI/2)*w/2,f.ry+e*PI/2),m=k<2?2:3,pw=w*(k<2?.17:.12),W0=w-pw*2,b=W0/m;
  /* corner piers, then arches on little white marble columns, dark inside */
  for(const q of[-1,1])g.bx(q<0?-w/2:w/2-pw,q<0?-w/2+pw:w/2,y+.44,y+s,-.8,0,BRICK,1);arcade((q,d)=>g.w(-W0/2+q*b,0,d-.12),m,y+.44,y+s,{col:BRICK,k:1,dep:.75,open:.74,top:y+s*.80,back:0,nA:8,ring:.16});q3(g.w(-W0/2,y+.44,-.9),g.w(W0/2,y+.44,-.9),g.w(W0/2,y+s,-.9),g.w(-W0/2,y+s,-.9),g.az,DK,3);
  if(e!==2)for(let q=1;q<m;q++){const cx=-W0/2+q*b,yt=y+s*.80-b*.37;g.column(cx,-.32,y+.44,yt-y-.44,.13,MAR,{n:7});g.bx(cx-.2,cx+.2,yt,yt+.16,-.75,.02,MAR,4)}
  if(k>1&&e!==2)for(const q of[-1,1])g.bx(q*(w/2-pw/2)-.17,q*(w/2-pw/2)+.17,y+s*.5,y+s*.5+.34,-.05,.05,k%2?[.10,.26,.22]:[.34,.10,.09],4);saw(g,-w/2,w/2,y,0)}}
 f.bx(x-w/2-.4,x+w/2+.4,h,h+.5,z-w/2-.4,z+w/2+.4,TRAV,1);loft(c.x,c.z,[[h+.5,w*.72],[h+w*.42,.05]],4,TILE,2);return [[x+w,y0*.3,z+w*1.3,3,.006,2600],[x-w,y0*.3,z+w*1.3,3,.006,2600],[x+w*1.6,h*.5,z+w*1.2,2.2,.01,1600]]}
/* a medieval basilica: low porch on columns, plain gable, bell tower. o.named: size after Santa Maria in Cosmedin (tower about 34 m) */
function romanesque(f,W,o={}){const v0=vN(),h=W*.60,G=W*.28,DK=[.02,.02,.025],PB=[.50,.32,.215];
 /* nave with its gable, and the lower aisles */
 f.bx(-G,G,0,h,-30,-6,BRICK,1,0,2.5);f.bx(-W/2,W/2,0,h*.60,-30,-6.6,BRICK,1,0,2.5);f.prism(-G-.5,G+.5,h,W*.13,-30,-5.9,BRICK,1);saw(f,-G,G,h-.5,-5.95);
 for(const e of[-1,1]){const n=16;for(let k=0;k<n;k++){const a=k/n,x=e*(G+.4)*(1-a),y=h+W*.13*a*(G+.4)/(G+.5);f.bx(x-(e>0?.42:0),x+(e>0?0:.42),y-.42,y-.16,-5.9,-5.45,TRAV,1)}q3(f.w(e*G,h*.60,-6.6),f.w(e*W/2,h*.60,-6.6),f.w(e*W/2,h*.60,-30),f.w(e*G,h*.60+2.6,-30),UP,TILE,2);q3(f.w(e*(W/2+.4),h*.60,-6.2),f.w(e*(W/2+.4),h*.60,-30),f.w(e*G,h*.60+2.7,-30),f.w(e*G,h*.60+2.7,-6.2),UP,TILE,2);saw(f,e<0?-W/2:G,e<0?-G:W/2,h*.60-.44,-6.55)}
 /* three tall arched windows: brick arches in two rings, pierced marble slabs */
 {const b=W*.15,y=h*.60;arcade((q,d)=>f.w(-b*1.5+q*b,0,d-5.98),3,y,h*.93,{col:BRICK,k:1,dep:.02,open:.36,top:h*.90,back:0,nA:12,ring:.42});for(let k=-1;k<2;k++){const x=k*b,r=b*.18;f.bx(x-r,x+r,y+.4,h*.90-r*.3,-6.05,-5.93,[.62,.57,.47],1);for(let j=0;j<5;j++)for(const q of[-1,1]){const yy=y+.9+j*.72;if(yy+.5<h*.90-r*.4)f.bx(x+q*r*.45-.2,x+q*r*.45+.2,yy,yy+.46,-5.94,-5.92,DK,3)}f.bx(x-r-.3,x+r+.3,y+.12,y+.38,-6,-5.65,MAR,4)}}
 f.bx(-.62,.62,h+W*.05,h+W*.05+1.24,-5.9,-5.72,MAR,4);f.bx(-.42,.42,h+W*.05+.2,h+W*.05+1.04,-5.73,-5.68,DK,3);
 /* the porch: seven deep arches, a closed storey with a string course above, tiled roof */
 const n=7,b=W/n;arcade((q,d)=>f.w(-W/2+q*b,0,d),n,0,6,{col:PB,k:1,dep:1,open:.64,top:4.9,back:0,nA:12,ring:.34});for(let k=0;k<=n;k++){const x=Math.max(-W/2+.45,Math.min(W/2-.45,-W/2+k*b));f.bx(x-.62,x+.62,2.55,2.8,-1.02,.14,MAR,4);f.bx(x-.66,x+.66,0,.55,-1.05,.12,TRAV,1)}
 f.bx(-W/2,W/2,6,7.6,-6,0,PB,1);for(let k=0;k<n;k++){const x=-W/2+(k+.5)*b;if(k!==3){f.bx(x-.45,x+.45,6.35,7.1,-.02,.02,DK,3);f.bx(x-.6,x+.6,6.2,6.35,0,.16,MAR,4)}}f.bx(-W/2-.1,W/2+.1,5.85,6.05,-.4,.2,TRAV,1);saw(f,-W/2,W/2,7.35,0);
 q3(f.w(-W/2-.5,7.75,.7),f.w(W/2+.5,7.75,.7),f.w(W/2+.5,9.7,-6.3),f.w(-W/2-.5,9.7,-6.3),UP,TILE,2);f.bx(-W/2-.5,W/2+.5,7.62,7.78,.3,.72,[.30,.17,.11],1);
 /* inside: a plastered wall with old marble slabs, three doors, wooden beams; iron railings close the side arches */
 f.bx(-W/2,W/2,0,6,-6.4,-5.6,[.52,.45,.34],1);f.bx(-W/2,W/2,0,1.2,-5.6,-5.52,[.44,.40,.33],1);for(let k=0;k<n;k++){const x=-W/2+(k+.5)*b;if(k%2===0&&k!==3){f.bx(x-.9,x+.9,1.6,3.5,-5.6,-5.5,MAR,4);f.bx(x-.7,x+.7,1.8,3.3,-5.51,-5.47,[.60,.55,.46],1)}f.bx(-W/2+k*b+.2,-W/2+k*b+.45,5.4,5.8,-5.6,-1,WOOD,1);
  if(k!==3){const hw=b*.32;for(let j=0;j<=12;j++){const q=x-hw+j*hw/6;f.bx(q-.018,q+.018,0,2.3,-.52,-.48,IRON,3)}for(const y of[.25,2.05])f.bx(x-hw,x+hw,y,y+.05,-.53,-.47,IRON,3)}}
 f.bx(-1.75,-1.3,0,4.4,-5.6,-5.2,MAR,4);f.bx(1.3,1.75,0,4.4,-5.6,-5.2,MAR,4);f.bx(-1.95,1.95,4.4,4.9,-5.6,-5.1,MAR,4);door(f,0,2.6,4.4,-5.5,0);for(const e of[-1,1]){const x=e*b*2;f.bx(x-1.1,x+1.1,0,3.2,-5.6,-5.4,MAR,4);door(f,x,1.6,2.9,-5.38,0)}
 /* the projecting canopy: two old columns, an arch, a small gable */
 for(const e of[-1,1]){f.column(e*2.15,2.3,0,4,.27,[.62,.60,.58],{n:14});f.bx(e*2.15-.42,e*2.15+.42,4,4.4,0,2.75,MAR,4)}arcade((q,d)=>f.w(-2.6+q*5.2,0,d+2.6),1,4.4,8.2,{col:PB,k:1,dep:2.6,open:.68,top:6.75,back:0,nA:16,ring:.4});for(const e of[-1,1])q3(f.w(e*2.6,4.4,2.6),f.w(e*2.6,4.4,0),f.w(e*2.6,8.2,0),f.w(e*2.6,8.2,2.6),f.ax.clone().multiplyScalar(e),PB,1);saw(f,-2.6,2.6,7.8,2.6);f.prism(-3.1,3.1,8.25,1.5,-1.4,2.75,PB,1);
 const L=campanile(f,W*.40,-10,5.4,o.h||34,7);for(let k=0;k<n;k++)if(k!==3)L.push([-W/2+(k+.5)*b,3.4,-3.2,1.1,.09,60]);L.push([0,4,-3,1.3,.09,60],[-W*.36,.5,7,1.9,.012],[0,.5,9,1.7,.012],[W*.30,.5,7,1.9,.012],[-W*.25,10,-1.5,1.5,.03,300],[W*.12,10,-1.5,1.5,.03,300],[-W*.05,h*.9,2,1,.02,500]);bake(v0,lights(f,L),true,.95,.035)}
/* ---------- towers, arches, gardens ---------- */
function tower(f,w,h){const v0=vN();f.bx(-w/2,w/2,0,h,-w,0,BRICK,1,0,4);for(let y=6;y<h-4;y+=6.5)glass(f,-.45,.45,y,y+1.7,.03,rnd()<.4);f.bx(-w/2,w/2,0,3.2,0,.12,TRAV,1);f.bx(-1.1,1.1,0,2.9,.12,.2,WOOD,1);f.bx(-w/2-.6,w/2+.6,h-2.4,h,-w-.6,.6,BRICK,1);for(let k=0;k<5;k++)f.bx(-w/2+k*w/5-.1,-w/2+k*w/5+.45,h-3.2,h-2.4,0,.5,TRAV,1);for(let k=0;k<4;k++){const a=-w/2-.4+k*(w+.8)/3.35;for(const z of[[.1,.6],[-w-.6,-w-.1]])f.bx(a,a+w*.16,h,h+1.3,z[0],z[1],BRICK,1)}
 bake(v0,lights(f,[[-w*.8,.5,4,3.2,.006,2600],[w*.8,.5,4,3.2,.006,2600],[0,h*.45,6,1.6,.02,900]]),true,1.05,.03)}
/* a passage over the street from house to house (Rome keeps several, as the ivy-hung Arco Farnese in Via Giulia, 1603) */
function arco(i,o={}){const p=P[i],t=T[i],ry=Math.atan2(t.x,t.z),w=HW[i]+SW+.35,v0=vN(),y1=9.6,top=o.room?14.2:11.2,col=o.col||[.62,.44,.28],f0=frame(p.x,p.z,ry);
 for(const e of[1,-1]){const f=frame(p.x+t.x*e*2.2,p.z+t.z*e*2.2,ry+(e<0?PI:0));arcade((q,d)=>f.w(-w+q*2*w,0,d),1,0,y1,{col,k:1,dep:2.2,open:.84,top:8.6,back:0,nA:16,ring:.75,flat:.62});f.bx(-w,w,y1,y1+.4,-.3,.35,TRAV,1);if(o.room){f.bx(-w,w,y1+.4,top-.5,-.4,0,col,1);for(let k=0;k<4;k++){const x=-w*.72+k*w*.48;glass(f,x-.6,x+.6,y1+1,y1+3,.05,k===1||k===2);f.bx(x-.8,x+.8,y1+.8,y1+1,0,.25,TRAV,1);f.bx(x-.8,x+.8,y1+3,y1+3.2,0,.25,TRAV,1)}f.bx(-w,w,top-.5,top,-.4,.55,TRAV,1);q3(f.w(-w,top,.8),f.w(w,top,.8),f.w(w,top+1.3,-2.2),f.w(-w,top+1.3,-2.2),UP,TILE,2)}else f.bx(-w,w,y1+.4,top,-.4,0,col,1);
  if(o.ivy)for(let k=0;k<150;k++){const X=ff(-w,w),d=Math.abs(X)/w,y=top+.4-(d>.82?ff(0,6.5):ff(0,2.6)*Math.pow(Math.abs(Math.sin(X*1.3)),.7)),q=f.w(X,0,.12+ff(0,1)*.4),a=ff(-.5,.5),s=ff(.45,.8),A=f.ax.clone().multiplyScalar(s*Math.cos(a)),B=V3(0,s,0).addScaledVector(f.ax,s*Math.sin(a)),n=f.az.clone().addScaledVector(f.ax,ff(-.5,.5)).add(V3(0,ff(-.1,.6),0)).normalize(),v=ff(.5,1.3);card(V3(q.x,y,q.z),A,B,n,[.10*v,.17*v,.06*v],3,.03)}}
 if(!o.room)f0.bx(-w,w,top,top+.35,-2.4,2.4,TRAV,1);const c=f0.w(0,0,0);hang(V3(c.x,7,c.z));f0.bx(-.02,.02,7.3,8.7,-.02,.02,IRON,3);
 bake(v0,lights(f0,[[-w*.7,.5,8,2.4,.012,700],[w*.7,.5,8,2.4,.012,700],[-w*.7,.5,-8,2.4,.012,700],[w*.7,.5,-8,2.4,.012,700],[0,2,0,2,.03,200]]),true,1,.03)}
/* the quiet bar: a garden wall with a gate, tall trees above, sky */
const GRASS_=[.045,.085,.03];
function garden(f,W,D){const v0=vN(),c=[.52,.34,.24],h=4.4;for(const e of[-1,1]){f.bx(e<0?-W/2:3,e<0?-3:W/2,0,h,-.6,0,c,1);f.bx(e<0?-W/2:3,e<0?-3:W/2,h,h+.3,-.8,.2,TRAV,1);f.bx(e*3.7-.7,e*3.7+.7,0,h+1.6,-.9,.4,TRAV,1);const q=f.w(e*3.7,0,-.25);loft(q.x,q.z,[[h+1.6,.8],[h+1.9,.8],[h+2,.3],[h+2.5,.55],[h+3,.4],[h+3.2,.04]],10,MAR)}
 /* (2026-12-23) owner: "a wall round one half?" The garden is walled on all four sides now, and has a lawn */
 for(const e of[-1,1]){f.bx(e<0?-W/2:W/2-.6,e<0?-W/2+.6:W/2,0,h,-D,-.6,c,1);f.bx(e<0?-W/2-.15:W/2-.75,e<0?-W/2+.75:W/2+.15,h,h+.3,-D,-.8,TRAV,1)}f.bx(-W/2,W/2,0,h,-D-.6,-D,c,1);f.bx(-W/2-.15,W/2+.15,h,h+.3,-D-.75,-D+.15,TRAV,1);f.bx(-W/2+.6,W/2-.6,0,.19,-D,-.6,GRASS_,2);
 for(let x=-2.8;x<=2.8;x+=.28)f.bx(x-.025,x+.025,.1,h-.4-Math.abs(x)*.25,-.3,-.25,IRON,3);f.bx(-3,3,1.6,1.7,-.32,-.23,IRON,3);
 bake(v0,lights(f,[[-4,.4,2.4,1.8,.04,120],[4,.4,2.4,1.8,.04,120]]),true,1,.02);const v1=vN(),L=[];for(let k=0;k<Math.max(3,W/7);k++){const x=-W/2+3+k*(W-6)/Math.max(2,W/7-1),q=f.w(x,0,-rr(4,D-3));(k%3===1?cypress:pine)(q.x,q.z);if(k%2)L.push([x+2,.5,-3,3,.012,700])}bake(v1,lights(f,L),true,.8,.02)}
/* ---------- the lively bars ---------- */
function umbrella(q,col){const {x,z}=q;loft(x,z,[[0,.30],[.10,.30],[.13,.06],[.5,.03],[2.95,.028]],8,IRON,3);const n=8,R=1.7;for(let k=0;k<n;k++){const a=k/n*TAU,b=(k+1)/n*TAU,m=(a+b)/2,p=(t,r,y)=>V3(x+Math.cos(t)*r,y,z+Math.sin(t)*r),c=k%2?col:col.map(v=>Math.min(1,v*.62+.25));for(const [r0,y0,r1,y1] of[[R,2.24,R*.55,2.62],[R*.55,2.62,.08,2.92]])quad(CITY,p(a,r0,y0),p(b,r0,y0),p(b,r1,y1),p(a,r1,y1),V3(Math.cos(m)*.4,.9,Math.sin(m)*.4).normalize(),c,[2,0,0,0],[0,0,1,0]);quad(CITY,p(a,R,2.08),p(b,R,2.08),p(b,R,2.24),p(a,R,2.24),V3(Math.cos(m),0,Math.sin(m)),c,[2,0,0,0],[0,0,1,0]);limb(p(a,R,2.23),p(a,.05,2.9),.012,.012,WOOD,3,3);limb(p(a,R*.55,2.58),p(a,.05,2.15),.01,.01,WOOD,3,3)}
 const tx=x+.95,T=(X,Z)=>{loft(X,Z,[[0,.22],[.03,.22],[.05,.03],[.70,.03],[.71,.36],[.74,.36]],12,[.10,.10,.10],3);loft(X,Z,[[.745,.37],[.76,.37]],12,MAR);loft(X,Z,[[.76,.035],[.84,.045],[.86,.02]],6,[.9,.52,.22],5);for(let k=0;k<3;k++){const a=k/3*TAU+.5,cx=X+Math.cos(a)*.62,cz=Z+Math.sin(a)*.62,d=V3(-Math.sin(a),0,Math.cos(a));box(CITY,V3(cx,0,cz),d,.2,.19,.43,.46,[.30,.17,.08],[3,0,0,0]);for(const e of[-1,1])for(const g of[-1,1]){const p=V3(cx+d.x*e*.17+Math.cos(a)*g*.16,0,cz+d.z*e*.17+Math.sin(a)*g*.16);limb(p,p.clone().setY(g>0?.88:.44),.013,.013,IRON,4,3)}const b=V3(cx+Math.cos(a)*.17,0,cz+Math.sin(a)*.17);box(CITY,b,d,.19,.012,.66,.86,[.30,.17,.08],[3,0,0,0])}};T(tx,z);T(x-.95,z+.2)}
/* a small square off the street: houses round it on three sides, a fountain, tables */
function pocket(f,W,D,o={}){const back=[f.w(-W/2,0,-D),f.w(W/2,0,-D)],q=f.w(0,0,-D/2);frontage(back[0].x,back[0].z,back[1].x,back[1].z,q.x,q.z,()=>true,o.done);
 const c=f.w(0,0,-D*.46);K.fountain(c.x,c.z,2.6,o.fig||'woman',.8);const u=[[.42,.05,.04],[.72,.66,.52],[.07,.16,.12]][o.u||0];for(let k=0;k<6;k++){const e=k<3?-1:1,p=f.w(e*(W/2-3.2),0,-D*.18-(k%3)*(D*.28));umbrella(p,u);if(k%2)person(p.x+1.2,p.z+.9)}
 for(const e of[-1,1]){const p=f.w(e*W*.22,0,-D+3);plane(p.x,p.z);const l=f.w(e*W*.30,0,-1.6);lampPost(l.x,l.z)}
 for(let k=0;k<4;k++){const z=-2-k*(D-4)/3.2;string(f.w(-W/2+.2,7.5,z),f.w(W/2-.2,7.5,z+1),1.4)}hang(f.w(-W*.2,6,-D*.35));hang(f.w(W*.2,6,-D*.7))}
/* a theatre front: lit canopy, rows of bulbs, posters */
function theatre(f,W,name,col='#ff5a3c'){const v0=vN(),H=21,c=[.74,.62,.46];f.bx(-W/2,W/2,6.2,H,-18,0,c,1,0,5);f.bx(-W/2,W/2,0,6.2,-18,-4.2,c,1);f.bx(-W/2+1,W/2-1,0,6.2,-4.2,-4,[.34,.10,.08],1);sides(f,W,18,[8,12.4]);for(const x of[-.5,-.25,.25,.5])f.bx(x*W-(x>0?1:0)*1.1+(Math.abs(x)<.4?(x>0?.55:-.55):0),x*W+(x<0?1:0)*1.1+(Math.abs(x)<.4?(x>0?.55:-.55):0),0,6.2,-1.1,.1,TRAV,1);
 for(let k=0;k<5;k++){const x=(k-2)*W*.17;glass(f,x-W*.055,x+W*.055,.3,3.6,-3.95,1);f.bx(x-W*.062,x+W*.062,3.6,3.8,-4,-3.7,BRONZE,3)}
 for(let k=0;k<6;k++)f.column((k-2.5)*W*.155,.6,7,H-10,.62,MAR,{n:12});for(let k=0;k<5;k++){const x=(k-2)*W*.155;glass(f,x-.9,x+.9,8,12.2,.05,1);f.bx(x-1.2,x+1.2,12.4,12.8,0,.5,MAR,4);glass(f,x-.7,x+.7,14,16.2,.05,k%2)}
 f.bx(-W/2-.3,W/2+.3,H-3,H-1.8,-.4,1.3,MAR,4);f.bx(-W/2-.6,W/2+.6,H-.6,H,-.5,1.9,MAR,4);f.prism(-W*.42,W*.42,H,W*.13,-1,1.3);
 bake(v0,lights(f,[[-W*.35,6.8,3,2.2,.02,600],[0,6.8,3,2.2,.02,600],[W*.35,6.8,3,2.2,.02,600],[0,3,-2,1.8,.06,90],[-W*.3,3,-2,1.6,.06,90],[W*.3,3,-2,1.6,.06,90]]),true,1.15,.04);
 f.bx(-W*.40,W*.40,4.9,6.1,0,3,[.10,.02,.02],3);for(let x=-W*.40+.2;x<W*.40;x+=.42)for(const y of[4.86,6.12])glow(f,x-.07,x+.07,y-.07,y+.07,3,3.12,[1.2,.72,.34]);for(let x=-W*.38;x<W*.38;x+=.9)for(let z=.5;z<2.9;z+=.8)glow(f,x-.07,x+.07,4.82,4.9,z,z+.14,[1.2,.8,.45]);
 neon(f,0,5.02,5.98,3.03,name,'#ffd9a0',{k:1.5});neon(f,-W*.44,8,17,.4,'TEATRO',col,{vert:1,blade:1});for(const x of[-W*.42,W*.42]){const p=f.w(x*.8,0,1.6);person(p.x,p.z)}const p=f.w(1,0,2.2);person(p.x,p.z);LAMPS.push(f.w(-W*.2,4.6,2.2),f.w(W*.2,4.6,2.2))}
/* eleven tall columns of an ancient temple built into a later wall (after the Temple of Hadrian, Piazza di Pietra: columns 15 m) */
function temple(f,W){const v0=vN(),n=11,g=(W-3)/(n-1),r=.72,H=15;f.bx(-W/2,W/2,0,H+6,-16,-1.6,[.58,.47,.34],1,0,5);f.bx(-W/2,W/2,0,1.1,-1.6,1.4,TRAV,1);for(let k=0;k<n;k++)f.column(-W/2+1.5+k*g,0,1.1,H-1.1,r,[.80,.77,.71],{fl:14});f.bx(-W/2,W/2,H,H+1.1,-1.8,.9,MAR,4);f.bx(-W/2,W/2,H+1.1,H+2.4,-1.8,.7,MAR,4);f.bx(-W/2-.5,W/2+.5,H+2.4,H+3.2,-1.8,1.7,MAR,4);
 for(let k=0;k<n-1;k++){const x=-W/2+1.5+(k+.5)*g;glass(f,x-.7,x+.7,4,6.6,-1.55,0);glass(f,x-.7,x+.7,9.4,12,-1.55,k%4===1)}sides(f,W-.04,16,[4,9.4,16]);const L=[];for(let k=0;k<n;k++)L.push([-W/2+1.5+k*g+g*.5,.5,3,2.3,.018,420]);for(let k=0;k<n;k+=2)L.push([-W/2+1.5+k*g+g*.5,1.4,-.9,1.5,.05,260]);bake(v0,lights(f,L),false,1.1,.04);const a=f.w(-W/2,0,1.5),b=f.w(W/2,0,1.5);aoLine(a.x,a.z,b.x,b.z,2,.5)}
/* Museo dell'Ara Pacis (Richard Meier, 2006), the long side on the Lungotevere. (2026-12-23, owner: keep it, but make it real.) Known: glass wall about 46 m long and 12 m high, panes 5 m
   long, the lowest 3 m high, those above 1.5 m; four round columns and skylights over the altar; white plaster, split-faced travertine at the entrance; the enclosure 11.6 x 10.6 x 6.3 m.
   Everything else is an estimate from descriptions. The reliefs are stand-ins. */
function museum(f,W,D){const v0=vN(),w=[.93,.93,.91],al=[.80,.81,.82],y0=.75,gx0=-26,gx1=20,H=12.75,zb=-D+.4,L=[],G0=-.55;
 f.bx(-W/2,W/2,0,.45,-D,1.4,TRAV,1);f.bx(gx0-1,gx1+1,.45,y0,-D,.9,TRAV,1);
 /* north block: closed, white panels over a travertine base, one long window */
 f.bx(-W/2,gx0-.3,.45,10.2,-D,-1.2,w,1);f.bx(-W/2,gx0-.3,.45,3.45,-1.2,-.75,TRAV,1);for(let x=-W/2+2.9;x<gx0-1;x+=2.9)f.bx(x-.012,x+.012,3.5,10.2,-1.2,-1.185,[.35,.35,.36],3);for(const y of[5.7,7.95])f.bx(-W/2,gx0-.3,y-.012,y+.012,-1.2,-1.185,[.35,.35,.36],3);glow(f,-W/2+1.6,gx0-2,3.62,3.74,-1.19,-1.12,[.9,.68,.40]);f.bx(-W/2-.2,gx0-.3,10.2,10.6,-D,-.9,w,1);
 /* the hall: floor, back wall of glass onto the dark square, columns, roof slab with its skylights, blades against the sun */
 f.bx(gx0,gx1,y0,y0+.02,zb,G0,[.66,.60,.50],1);f.bx(gx0-.6,gx1+3.5,H,H+.95,-D-.6,.75,w,1);f.bx(gx0+4,gx1-3,H+.95,H+3.1,-D+4,-5,w,1);
 for(const [a,b] of[[gx0,gx0+7],[gx1-8,gx1]])f.bx(a,b,y0,H,zb,zb+.4,w,1);for(let x=gx0+7;x<=gx1-8;x+=5)f.bx(x-.07,x+.07,y0,H,zb+.1,zb+.3,al,3);for(const y of[3.75,6.75,9.75])f.bx(gx0+7,gx1-8,y-.04,y+.04,zb+.12,zb+.28,al,3);
 const cx=-3,cz=-D/2-.3;for(const a of[-1,1])for(const b of[-1,1]){const p=f.w(cx+a*9.6,0,cz+b*8.2);K.loft(p.x,p.z,[[y0,.52],[H,.52]],22,w,1)}
 for(let a=0;a<6;a++)for(let b=0;b<4;b++){const x=cx-9.2+a*3.1,z=cz-5.6+b*3.05;glow(f,x,x+2.5,H-.06,H-.01,z,z+2.45,[.62,.56,.46]);for(const [p,q,r,s] of[[x-.3,x,z-.3,z+2.75],[x+2.5,x+2.8,z-.3,z+2.75],[x,x+2.5,z-.3,z],[x,x+2.5,z+2.45,z+2.75]])f.bx(p,q,H-.55,H,r,s,w,1)}
 /* the glass wall itself */
 for(let k=0,x=gx0;x<=gx1+.01;x+=(gx1-gx0)/9,k++){f.bx(x-.05,x+.05,y0,H,G0-.22,G0,al,3)}for(const y of[y0+.05,y0+3,y0+4.5,y0+6,y0+7.5,y0+9,y0+10.5])f.bx(gx0,gx1,y-.028,y+.028,G0-.12,G0,al,3);
 for(let k=0;k<9;k++){const y=y0+7.6+k*.52;f.bx(gx0,gx1,y,y+.05,G0+.12,G0+.50,w,3)}for(let x=gx0+2.55;x<gx1;x+=(gx1-gx0)/9)f.bx(x-.03,x+.03,y0+7.4,H,G0+.05,G0+.5,al,3);
 /* the great wall of split travertine that divides the entrance from the road, then the low entrance hall behind it with its thin columns, steps, basin */
 {const xs=gx1+1.2,xe=W/2-1;let y=.45,r=0;while(y<9.4){const h=[.62,.42,.52][r%3];let x=xs-(r%2)*.7;while(x<xe){const l=rr(1.3,2.5),a=Math.max(xs,x),b=Math.min(xe,x+l-.02),q=rr(-.05,.05),c=rr(.86,1.06);if(b>a+.05)f.bx(a,b,y,y+h-.015,-1.3,.35+q,TRAV.map(v=>v*c),1);x+=l}y+=h;r++}f.bx(xs+.1,xe-.1,.45,9.35,-1.2,.2,[.30,.27,.22],1)}
 f.bx(gx1+1,W/2,7.0,7.6,-D,-1.4,w,1);for(let k=0;k<7;k++){const p=f.w(gx1+3+k*2.1,0,-4);K.loft(p.x,p.z,[[.45,.16],[7,.16]],10,w,1)}for(let k=0;k<3;k++)f.bx(gx1-2,W/2,.0,.45-k*.15,1.4+k*.4,1.8+k*.4,TRAV,1);
 /* steps and altar */
 f.bx(cx-7.4,cx+7.4,y0,y0+.16,cz-6.9,cz+6.9,MAR,4);f.bx(cx-7.0,cx+7.0,y0+.16,y0+.32,cz-6.5,cz+6.5,MAR,4);for(let k=0;k<5;k++)f.bx(cx+5.8,cx+7.0+k*.36,y0+.0,y0+.75-k*.15,cz-1.8,cz+1.8,MAR,4);f.bx(cx-1.8,cx+1.8,y0+.32,y0+3,cz-1.3,cz+1.3,MAR,4);
 L.push([cx-7,8.5,cz+10.5,2.1,.014,420],[cx,9,cz+10.8,2.1,.014,420],[cx+7,8.5,cz+10.5,2.1,.014,420],[cx+13,8.5,cz,2.0,.014,420],[cx-13,8.5,cz,2.0,.014,420]);const Lh=[...L];for(let k=0;k<6;k++)Lh.push([gx0+4+k*7.6,7,-D*.5,1.0,.02,420]);for(let x=-W/2+3;x<W/2;x+=8)Lh.push([x,.6,3.2,.95,.03,300]);
 bake(v0,lights(f,Lh),false,.62,.045);PIC.pacis(f,cx,cz,y0+.32,lights(f,L.map(q=>[q[0],q[1],q[2],q[3]*1.05,q[4],q[5]])));for(const x of[cx-10,cx,cx+10])LAMPS.push(f.w(x,6,2.5));
 for(const x of[-30,24,31]){const p=f.w(x,0,2.6);if(x>0)person(p.x,p.z)}}
/* Palazzo di Giustizia (Calderini, 1889-1911), the river front, about 148 m long: arched ground floor, great portal, bronze four-horse chariot */
function justice(f,W){const v0=vN(),H=30,c=[.80,.76,.67],n=23,b=W/n,L=[];const m=(s,d)=>f.w(-W/2+s*b,0,d);f.bx(-W/2,W/2,0,H,-40,-1.6,c,1,0,6);const mid=k=>Math.abs(k-11)<2;
 arcade(m,n,0,10,{col:c,k:1,dep:1.4,open:.5,top:7.6,back:.35,nA:7,ring:.5,half:.6,skip:mid});arcade(m,n,11,21,{col:c,k:1,dep:1.2,open:.44,top:18.4,sill:1.6,back:.3,nA:7,ring:.4,half:.5,skip:mid});for(let k=0;k<n;k++)if(!mid(k)){const x=-W/2+(k+.5)*b;f.bx(x-b/2,x+b/2,22,H,-1.6,0,c,1);glass(f,x-.9,x+.9,23.4,26.6,.05,k%5===2)}
 for(const [y,d] of[[10,.9],[21,1],[H-1,1.6]])f.bx(-W/2-.5,W/2+.5,y,y+1,-1.6,d,MAR,4);for(const e of[-1,1]){const x=e*(W/2-9);f.bx(x-9,x+9,0,H+6,-14,1.8,c,1,0,6);f.bx(x-9.6,x+9.6,H+5,H+6.2,-14.6,2.6,MAR,4);for(const y of[3,13,23,30.4])for(const q of[-5,0,5]){glass(f,x+q-1,x+q+1,y,y+(y>30?2.4:4.4),1.86,0);f.bx(x+q-1.4,x+q+1.4,y+(y>30?2.5:4.6),y+(y>30?2.9:5),1.8,2.4,MAR,4)}}
 const Wm=b*2;f.bx(-Wm-1.5,Wm+1.5,0,H+9,-16,1,c,1,0,6);{const g=frame(f.w(0,0,3.4).x,f.w(0,0,3.4).z,f.ry);arcade((s,d)=>g.w(-Wm+s*2*Wm,0,d),1,0,20,{col:c,k:1,dep:2.4,open:.5,top:16.5,back:.4,nA:14,ring:1});for(const x of[-Wm+1,-Wm*.62,Wm*.62,Wm-1])g.column(x,.9,0,20,1,MAR,{n:14});g.bx(-Wm-1,Wm+1,20,22.6,-2.4,2,MAR,4);g.prism(-Wm-1,Wm+1,22.6,4,-2.4,1.6)}
 f.bx(-Wm-2.4,Wm+2.4,H+8,H+9.4,-16.6,2,MAR,4);{const g=f.w(0,0,-2);f.bx(-6,6,H+9.4,H+12,-6,.6,MAR,4);for(let k=0;k<4;k++){const q=f.w(-3.6+k*2.4,0,.2);try{sculpt('qhorse',q.x,H+12,q.z,f.ry,1.6,BRONZE,9)}catch(e){putGeo(SPH,q.x,H+13.6,q.z,f.ry,.55,.9,1.5,BRONZE,9);putGeo(SPH,q.x,H+15,q.z,f.ry,.3,1,.4,BRONZE,9)}}sculpt('woman',g.x,H+13,g.z,f.ry,2.4,BRONZE,9)}
 for(let k=0;k<n;k+=2)L.push([-W/2+(k+.5)*b,1,11,2.6,.007,2200]);for(let k=0;k<n;k+=3)L.push([-W/2+(k+.5)*b,11.4,2.6,1.7,.03,500]);L.push([-Wm,H+9.8,5,2,.03,400],[Wm,H+9.8,5,2,.03,400]);bake(v0,lights(f,L),true,1.0,.07)}
/* an 1880s-1920s hotel with a neon blade */
function hotel(f,W,D,name,col){modern(f,W,D,'umb',{v:1});neon(f,-W/2+1.2,7,18,.3,name,col,{vert:1,blade:1});for(const x of[-W*.25,W*.25]){const p=f.w(x,3.6,1.4);LAMPS.push(p)}f.bx(-2.4,2.4,4.3,4.6,0,3,[.30,.04,.04],2);for(let x=-2.3;x<2.4;x+=.38)glow(f,x-.05,x+.05,4.22,4.3,2.86,2.98,[1.1,.75,.42])}
const pharmacy=(f,x,y)=>{const c=[.12,1.1,.35];glow(f,x-.12,x+.12,y,y+1.3,.5,.62,c);glow(f,x-.62,x+.62,y+.53,y+.77,.5,.62,c);halo(f.w(x,y+.65,.8),3.2,0x30ff80,.22)};
/* ==================================================== the joined route (2026-12-22) ==================================================== */
/* a road tunnel along the route from i0 to i1 (tiled walls, a flattened vault, lamps on both sides). The stages on either side both build it from the
   same centre line, so the change from one to the other happens inside, unseen. Outside it is a grassy bank. */
function tunnel(i0,i1){const v0=vN(),TW=[.66,.61,.50],TV=[.44,.40,.33],L=[],ring=i=>{const p=P[i],n=NM[i],w=HW[i]+SW+.2,at=(o,y)=>V3(p.x+n.x*o,y,p.z+n.z*o),r=[[w,0],[w,1.1],[w,3.4]];for(let k=1;k<=19;k++){const a=k/20*PI;r.push([Math.cos(a)*w,3.4+Math.sin(a)*4.2])}r.push([-w,3.4],[-w,1.1],[-w,0]);let l=0;const ar=r.map((q,k)=>l+=k?Math.hypot(q[0]-r[k-1][0],q[1]-r[k-1][1]):0),nn=r.map(([o,y])=>{const e=Math.max(0,y-3.4)/(4.2*4.2),x=o/(w*w),h=Math.hypot(e,x);return V3(-n.x*x/h,-e/h,-n.z*x/h)});return {ar:ar.map(v=>Math.min(v,l-v)),nn,q:r.map(([o,y])=>at(o,y)),c:at(0,3),o:[[w+1.6,0],[w+1.3,8.6],[-w-1.3,8.6],[-w-1.6,0]].map(([o,y])=>at(o,y))}};
 /* corner by corner: the normal of the curve and the place on it, so that neither light nor stone breaks at the facets (owner, 2026-12-23) */
 let a=ring(i0);for(let i=i0;i<i1;i+=2){const i2=Math.min(i1,i+2),b=ring(i2),m=a.q.length;for(let k=0;k<m-1;k++){const c=k===0||k===m-2?[.20,.19,.18]:k===1||k===m-3?TW:TV,A=[a.q[k],a.nn[k],i*2,a.ar[k]],B=[b.q[k],b.nn[k],i2*2,b.ar[k]],C=[b.q[k+1],b.nn[k+1],i2*2,b.ar[k+1]],D=[a.q[k+1],a.nn[k+1],i*2,a.ar[k+1]];for(const [p,n,s,r] of[A,B,C,A,C,D]){if(K.LIGHT())continue;CITY.pos.push(p.x,p.y,p.z);CITY.nrm.push(n.x,n.y,n.z);CITY.col.push(...c);CITY.inf.push(1,0,5,0);CITY.inf2.push(s,r,1,0)}}a=b}
 for(let i=i0+3;i<i1-1;i+=5){const p=P[i],n=NM[i],t=T[i],w=HW[i]+SW;for(const s of[1,-1]){const x=p.x+n.x*s*(w-.05),z=p.z+n.z*s*(w-.05);box(CITY,V3(x,0,z),t,.95,.12,4.02,4.2,[0,0,0],[5,0,0,0]);box(CITY,V3(x,0,z),t,1.05,.2,4.2,4.28,IRON,[3,0,0,0]);L.push([p.x+n.x*s*(w-1.1),4.1,p.z+n.z*s*(w-1.1),1.25,.05,170])}if((i-i0)%10===3){const e=(i-i0)%20===3?1:-1,o=(w-1.6)*e;LAMPS.push(V3(p.x+n.x*o,5,p.z+n.z*o))}}
 bake(v0,L,true,1.05,.05);
 a=ring(i0);for(let i=i0;i<i1;i+=6){const b=ring(Math.min(i1,i+6));for(let k=0;k<3;k++){const m=a.o[k].clone().add(b.o[k+1]).multiplyScalar(.5);q3(a.o[k],b.o[k],b.o[k+1],a.o[k+1],m.sub(a.c),[.05,.07,.035],2)}a=b}}
/* the mouth: a travertine front with one arch. dir +1: seen by someone driving in (index rising into the tunnel) */
function portal(i,dir,o={}){const p=P[i],t=T[i],f=frame(p.x,p.z,Math.atan2(-t.x*dir,-t.z*dir)),w=HW[i]+SW+.2,Wd=w+9,v0=vN(),H=11.4;arcade((q,d)=>f.w(-w-.02+q*2*(w+.02),0,d+.5),1,0,H,{col:TRAV,k:1,dep:1.2,open:.995,top:7.6,back:0,nA:14,ring:.9,flat:.44});
 for(const e of[-1,1]){f.bx(e<0?-Wd:w,e<0?-w:Wd,0,H,-1.6,.5,TRAV,1,0,3.8);f.bx(e*(w+2.6)-1.1,e*(w+2.6)+1.1,0,H,.5,1,MAR,4);f.bx(e<0?-Wd-16:Wd,e<0?-Wd:Wd+16,0,5.4,-1,0,[.50,.36,.25],1);f.bx(e<0?-Wd-16:Wd,e<0?-Wd:Wd+16,5.4,5.8,-1.2,.2,TRAV,1)}
 f.bx(-Wd-.4,Wd+.4,H,H+.9,-1.8,1.3,MAR,4);f.bx(-Wd,Wd,H+.9,H+2.6,-1.4,.7,TRAV,1);f.bx(-w*.62,w*.62,8.7,10.6,.5,.75,MAR,4);f.prism(-w*.7,w*.7,H+2.6,2,-1.2,.9);if(o.name)K.letters(f,-w*.55,w*.55,8.95,10.4,.78,[o.name]);
 bake(v0,lights(f,[[-Wd+2,.6,6,2.4,.012,900],[Wd-2,.6,6,2.4,.012,900],[-w,.6,5,2,.012,900],[w,.6,5,2,.012,900]]),true,1,.04);
 for(const e of[-1,1])for(let k=0;k<4;k++){const q=f.w(e*(w+5+k*6),0,-5-(k%2)*5);(k%2?pine:cypress)(q.x,q.z,k%2?rr(14,18):rr(13,17))}
 const c=f.w(-w-3,0,3),d=f.w(w+3,0,3);if(!o.nolamp){lampPost(c.x,c.z);lampPost(d.x,d.z)}}

/* ---------- Piazza del Popolo ---------- (owner's choice of start, 2026-12-22, from a satellite view)
   Obelisk 24 m, 36 m with its base and cross; Valadier's four lions (1823) and the two curved walls with Neptune (west) and the goddess Roma (east);
   the twin churches by Rainaldi, Bernini and Fontana (1662-81): Montesanto on the left with a twelve-sided drum, Miracoli on the right with an
   eight-sided one; Porta del Popolo behind the start, Santa Maria del Popolo beside it. Distances and the churches' sizes are estimates. */
function twin(x,z,sd,n){const v0=vN(),f=frame(x,z,PI),W=27,h=15.2,L=[],c=[.70,.62,.48],r=10.4,cz=-19;   /* (2026-12-23) front, drum, dome and bell tower from the owner's pictures: pics.js */
 f.bx(-W/2+.2,W/2-.2,0,h,-40,-5.8,c,0,1);
 for(const e of[-1,1]){const c=f.w(e*W/2,0,-20),g=frame(c.x,c.z,f.ry+e*PI/2);for(let k=0;k<6;k++)g.bx(-18+k*6-.55,-18+k*6+.55,.9,h-2,0,.35,MAR,4);g.bx(-20,14,0,.9,0,.5,TRAV,1);g.bx(-20,14,h-1.6,h,-.4,.7,MAR,4);for(let k=0;k<5;k++){const x=-15+k*6;glass(g,x-.8,x+.8,7,10,.03,k%2);g.bx(x-1.15,x+1.15,10,10.4,0,.5,MAR,4);g.bx(x-1.1,x+1.1,6.6,7,0,.35,MAR,4);g.bx(x-1.2,x+1.2,2,5,0,.12,TRAV,1)}for(let k=0;k<4;k++)L.push([e*(W/2+2.2),.6,-6-k*9,1.5,.03,260])}
 for(let k=0;k<4;k++)f.bx(-9.6-k*.35,9.6+k*.35,0,.72-k*.18,-4,1.4+k*.42,TRAV,1);
 for(const a of[-11,-5,0,5,11])L.push([a,.7,7,2.3,.012,1500]);L.push([-5,1.4,-1.6,1.4,.05,140],[5,1.4,-1.6,1.4,.05,140]);for(let k=0;k<6;k++){const a=k/6*TAU+.5;L.push([Math.sin(a)*(r+6),h+1.5,cz+Math.cos(a)*(r+6),2.1,.016,900])}L.push([0,h+17,cz+4,1.4,.06,120],[sd*10.5,h+2,-29,1.2,.04,200]);
 PIC.church(f,n===12?'pic_mon':'pic_mir',sd,lights(f,L),cz,W);
 bake(v0,lights(f,L),false,.82,.05);const a=f.w(-W/2,0,-.5),b=f.w(W/2,0,-.5);aoLine(a.x,a.z,b.x,b.z,2,.5)}
/* Valadier's plain palaces that frame the churches */
function valadier(f,W,D=16){const v0=vN(),c=[.72,.56,.38],H=17.6,n=Math.round(W/4.3),b=W/n;arcade((s,d)=>f.w(-W/2+s*b,0,d),n,0,6.6,{col:TRAV,k:1,dep:.7,open:.56,top:5.3,back:.25,nA:7,ring:.35});f.bx(-W/2,W/2,6.6,H,-D,-.02,c,1,0,4);f.bx(-W/2,W/2,0,6.6,-D,-.75,c,1);f.bx(-W/2,W/2,6.4,6.9,-.2,.35,TRAV,1);f.bx(-W/2-.4,W/2+.4,H-.7,H,-D-.4,.9,TRAV,1);
 for(let k=0;k<n;k++){const x=-W/2+(k+.5)*b;for(const [y,h] of[[8,2.7],[13,2.1]]){glass(f,x-.65,x+.65,y,y+h,.02,rnd()<.25);f.bx(x-.9,x-.65,y-.2,y+h+.2,0,.14,TRAV,1);f.bx(x+.65,x+.9,y-.2,y+h+.2,0,.14,TRAV,1);f.bx(x-1.1,x+1.1,y+h+.15,y+h+.5,0,.4,TRAV,1);f.bx(x-1,x+1,y-.4,y-.2,0,.28,TRAV,1)}}
 q3(f.w(-W/2-.4,H,.9),f.w(W/2+.4,H,.9),f.w(W/2-4,H+3.2,-D/2),f.w(-W/2+4,H+3.2,-D/2),UP,TILE,2);for(const e of[-1,1])q3(f.w(e*(W/2+.4),H,.9),f.w(e*(W/2+.4),H,-D),f.w(e*(W/2-4),H+3.2,-D/2),f.w(e*(W/2-4),H+3.2,-D/2),UP,TILE,2);sides(f,W,D,[8,13]);
 const L=[];for(let k=0;k<n;k+=2)L.push([-W/2+(k+.5)*b,.6,5,1.7,.02,600]);bake(v0,lights(f,L),true,.85,.04)}
function popolo(){const OZ=-205;let v0=vN();
 for(const [k,n,sd] of[[1,12,1],[-1,8,-1]])twin(k*22.8,-112,sd,n);
 for(const e of[-1,1]){valadier(frame(e*70,-116,PI),44);for(let k=0;k<4;k++)K.house(e*(52+k*3),-88+k*24,0,14,20,rr(14,20));for(let k=0;k<4;k++)K.house(e*(84+k*4),-80+k*26,0,20,20,rr(14,19))}
 for(const e of[-1,1])lampPost(e*41,-108);
 /* the obelisk on its stepped base, with four lions spouting into round basins */
 v0=vN();for(let k=0;k<5;k++)box(CITY,V3(0,0,OZ),V3(1,0,0),8.6-k*1,8.6-k*1,k*.42,(k+1)*.42,TRAV,[1,0,0,0]);box(CITY,V3(0,0,OZ),V3(1,0,0),3.3,3.3,2.1,4.4,TRAV,[1,0,0,0]);box(CITY,V3(0,0,OZ),V3(1,0,0),3.6,3.6,4.4,4.8,MAR,[4,0,0,0]);
 K.obelisk(0,OZ,4.8,22.6,1.55);box(CITY,V3(0,0,OZ),V3(1,0,0),.09,.09,34,36.4,BRONZE,[3,0,0,0]);box(CITY,V3(0,0,OZ),V3(1,0,0),.6,.09,35.3,35.5,BRONZE,[3,0,0,0]);
 const L=[];for(const a of[-1,1])for(const b of[-1,1]){const x=a*8.6,z=OZ+b*8.6,yw=Math.atan2(a,b);for(let k=0;k<4;k++)box(CITY,V3(x,0,z),V3(Math.cos(yw),0,-Math.sin(yw)),2-k*.3,2-k*.3,k*.45,(k+1)*.45,MAR,[4,0,0,0]);sculpt('lion',x,1.8,z,yw,1.05,MAR,4);
  const X=x+a*2.5,Z=z+b*2.5;loft(X,Z,[[0,2.5],[.5,2.5],[.62,2.75],[.78,2.75],[.8,2.35],[.4,2.2]],20,MAR);K.water(X,X,Z,Z,.62,2.3);K.jet(x+a*.95,2.75,z+b*.95,X,.64,Z,.17);for(const s of[-.45,.45])K.jet(x+a*.95,2.7,z+b*.95,X+a*.2+b*s*2,.64,Z+b*.2-a*s*2,.09);L.push([X,1,Z,1.6,.04,160],[x+a*6.5,.5,z+b*6.5,2.6,.01,1800])}
 for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]])L.push([a*7,2.4,OZ+b*7,2.6,.008,2200]);bake(v0,L,false,.42,.04);aoBlob(0,OZ,16,.45);
 /* the two curved walls */
 for(const e of[-1,1]){v0=vN();const cx=e*36,R=46,n=26,at=(k,r,y)=>{const a=-1.35+2.7*k/n;return V3(cx+e*Math.cos(a)*r,y,OZ+Math.sin(a)*r)},l=[];for(let k=0;k<n;k++){const m=at(k+.5,R,1),inn=V3(cx-m.x,0,OZ-m.z);q3(at(k,R,0),at(k+1,R,0),at(k+1,R,3.8),at(k,R,3.8),inn,[.62,.50,.36],1);q3(at(k,R+1.2,0),at(k+1,R+1.2,0),at(k+1,R+1.2,3.8),at(k,R+1.2,3.8),inn.clone().negate(),[.62,.50,.36],1);q3(at(k,R-.25,3.8),at(k+1,R-.25,3.8),at(k+1,R-.25,4.25),at(k,R-.25,4.25),inn,MAR,4);q3(at(k,R-.25,4.25),at(k+1,R-.25,4.25),at(k+1,R+1.4,4.25),at(k,R+1.4,4.25),UP,MAR,4);q3(at(k,R-.4,0),at(k+1,R-.4,0),at(k+1,R-.4,.6),at(k,R-.4,.6),inn,TRAV,1);if(k%3===1){const p=at(k,R-2.2,.4);l.push([p.x,.5,p.z,1.7,.03,300])}
   if(k%5===0||k===n-1){const p=at(k===0?.2:k,R+.5,0);box(CITY,V3(p.x,0,p.z),V3(1,0,0),.9,.9,0,5.2,TRAV,[1,0,0,0]);sculpt(k%2?'woman':'lion',p.x,5.2,p.z,Math.atan2(cx-p.x,OZ-p.z),k%2?1.05:.7,MAR,4)}}
  const p=at(n/2,R-3.4,0),q=at(n/2,R+.2,0),yw=e>0?-PI/2:PI/2;loft(p.x,p.z,[[0,5.2],[.5,5.2],[.65,5.5],[.85,5.5],[.86,5],[.4,4.8]],28,MAR);K.water(p.x,p.x,p.z,p.z,.66,5);for(const s of[-1.5,-.5,.5,1.5])K.jet(q.x-e*1.3,3.1,q.z+s*.9,p.x+e*.6,.68,p.z+s*1.3,.13);box(CITY,V3(q.x,0,q.z),V3(0,0,1),5,1.3,0,4.6,TRAV,[1,0,0,0]);box(CITY,V3(q.x,0,q.z),V3(0,0,1),2.2,1.6,4.6,5.6,MAR,[4,0,0,0]);sculpt(e>0?'roma':'king',q.x-e*.4,5.6,q.z,yw,e>0?1:1.5,MAR,4);for(const s of[-1,1])sculpt(e>0?'river':'man',q.x-e*1.2,2.2,q.z+s*3.6,yw,e>0?.8:1.2,MAR,4,s>0);l.push([p.x-e*3,1,p.z-3,2.4,.012,900],[p.x-e*3,1,p.z+3,2.4,.012,900],[p.x,1,p.z,1.6,.03,200]);bake(v0,l,false,1,.04);
  for(let k=0;k<13;k++){const a=-1.3+k*.216,r=R+rr(6,20);const X=cx+e*Math.cos(a)*r,Z=OZ+Math.sin(a)*r,v1=vN();(rnd()<.45?pine:cypress)(X,Z,rr(13,19));const ix=cx-X,iz=OZ-Z,il=Math.hypot(ix,iz);bake(v1,[[X+ix/il*4,1,Z+iz/il*4,3,.014,700],[X+ix/il*2+iz/il*3,1,Z+iz/il*2-ix/il*3,2,.02,500]],true,.8,.02)}}
 /* the terraces of the Pincio, to the east */
 {v0=vN();const f=frame(134,OZ,-PI/2),l=[];for(const [y,h,n,z] of[[0,9,9,0],[9,9,7,-7],[18,9,5,-14]]){arcade((s,d)=>f.w(-n*3.4+s*6.8,0,d+z),n,y,y+h,{col:TRAV,k:1,dep:2.4,open:.6,top:y+7.2,back:.35,nA:8,ring:.5});f.bx(-n*3.4-.6,n*3.4+.6,y+h,y+h+.5,z-9,z+.6,MAR,4);for(let k=0;k<n;k++)l.push([-n*3.4+(k+.5)*6.8,y+.6,z+4,1.8,.02,500])}bake(v0,lights(f,l),true,1,.04);for(let k=0;k<12;k++){const s=k%2?1:-1,q=f.w(s*rr(20,60),0,-rr(0,30));(rnd()<.6?pine:cypress)(q.x,q.z,rr(17,24))}}
 /* the city gate behind the start: the inner face by Bernini (1655) */
 {v0=vN();const f=frame(0,-296,0);PIC.gate(f,lights(f,[[-12,.6,7,2.4,.01],[-4,.6,8,2.2,.01],[4,.6,8,2.2,.01],[12,.6,7,2.4,.01],[0,16,6,1.2,.02]]));
  for(const e of[-1,1]){f.bx(e<0?-90:17,e<0?-17:90,0,8,-4,-1,[.46,.33,.24],1);}bake(v0,lights(f,[[-12,.6,7,2.4,.01],[-4,.6,8,2.2,.01],[4,.6,8,2.2,.01],[12,.6,7,2.4,.01]]),true,1,.04)}
 church(frame(33,-284,0),20,{h:21,pil:1,D:30,gain:.7});{const f=frame(-40,-284,0);valadier(f,40,20)}valadier(frame(66,-284,0),40,20);
 for(const [x,z] of[[-14,-272],[14,-272],[-34,-240],[34,-240],[-34,-170],[38,-170],[-26,-136],[26,-136],[-12.5,-244],[29,-222],[33,-196],[-15,-222],[-16,-186],[27,-160],[-12,-150],[-60,-140],[60,-140]])lampPost(x,z);for(let k=0;k<20;k++){const x=rr(-60,60),z=rr(-262,-125);if(Math.abs(x)>11&&Math.hypot(x,z-OZ)>15&&!K.nearRoad(x,z,1.5))person(x,z)}}
/* the Theatre of Marcellus (13-11 BC): 130 m across, 41 arches to the half circle in two storeys, flats built on top since the Middle Ages. Heights approximate */
function marcellus(cx,cz,yaw){const v0=vN(),R=65,n=30,a0=yaw-n/41*PI/2,m=(s,d)=>{const a=a0+s/41*PI;return V3(cx+Math.sin(a)*(R+d),0,cz+Math.cos(a)*(R+d))},c=[.66,.57,.43];arcade(m,n,0,10.4,{col:c,k:1,dep:4,open:.60,top:7.6,back:.10,nA:8,half:.55,ring:.4});arcade(m,n,11.2,20.6,{col:c,k:1,dep:4,open:.58,top:18.2,sill:.9,back:.10,nA:8,half:.5,ring:.4});
 K.band(m,n,10.4,11.2,-.5,1.1,c,1);K.band(m,n,20.6,21.5,-.5,1.1,c,1);for(let b=0;b<n;b++){const at=(s,y)=>{const p=m(b+s,-1.2);p.y=y;return p},N0=m(b+.5,1).sub(m(b+.5,0)),top=b%7<4?31:27.5;q3(at(0,21.5),at(1,21.5),at(1,top),at(0,top),N0,[.58,.42,.29],1);const q=m(b+.5,-1.2),g=frame(q.x,q.z,Math.atan2(N0.x,N0.z));for(const y of[22.8,26.8])if(y+2.4<top){glass(g,-.6,.6,y,y+2,.05,rnd()<.4);g.bx(-.85,.85,y+2,y+2.25,0,.25,TRAV,1)}g.bx(-2.6,2.6,top,top+.5,-7,.7,TRAV,1)}
 const L=[];for(let b=0;b<n;b++){const p=m(b+.5,7),q=m(b+.5,-1.6),r=m(b+.5,1.6);L.push([p.x,.6,p.z,2.2,.014,1100],[q.x,1,q.z,1.7,.05,160],[q.x,12.2,q.z,1.7,.05,160]);if(b%2)L.push([r.x,21.8,r.z,1.5,.03,250])}bake(v0,L,true,.62,.03);
 /* three columns of the temple of Apollo Sosianus beside it */
 {const v1=vN(),q=m(n+2.5,10),f=frame(q.x,q.z,yaw+.9);f.bx(-7,7,0,3,-5,3,BRICK,1);for(const a of[-4,0,4])f.column(a,1,3,14,.74,MAR,{fl:14});f.bx(-5.2,5.2,17,19.4,0,2,MAR,4);bake(v1,lights(f,[[-5,.6,8,2.6,.01],[5,.6,8,2.6,.01],[0,3.4,-1,1.5,.05,160]]),false,1.1,.05)}}
return {tunnel,portal,popolo,marcellus,neon,hang,string,festoon,church,loggiaChurch,campanile,romanesque,tower,arco,garden,pocket,theatre,temple,museum,justice,hotel,pharmacy}};
