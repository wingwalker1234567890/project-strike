/* Rome, rainy night: the rhythm of the streets (2026-12-22).
   Owner: "after driving for a while it feels repetitive, without climaxes or ups and downs".
   So between the ordinary houses stand things of another size, shape, light or age, placed by hand per stage (see plan() at the end):
   church, campanile, medieval tower, arch over the street, small square, garden wall (a dark pause), theatre, neon hotel, strings of lamps, temple front.
   Buildings with a real model are named in the comments; all others are inventions typical of their time and carry no name.
   f = frame with its origin in the middle of the front line, z out to the street. */
window.ROMA_EVENTS=function(K){
const {SG,V3,CITY,quad,box,addGeo,putGeo,loft,sculpt,LAMPS,P,T,NM,HW,N,SW,STEP,rnd,rr,aoLine,aoBlob,M4,SPH,CYL,THREE,scene,halo,lampPost,frontage,
 bake,q3,frame,arcade,glass,dome,person,pine,cypress,plane,blob,vN,modern,HDR}=K;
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
function hang(q){loft(q.x,q.z,[[q.y-.32,.06],[q.y-.28,.17],[q.y+.1,.23],[q.y+.12,.02]],8,[0,0,0],5);loft(q.x,q.z,[[q.y+.1,.34],[q.y+.22,.24],[q.y+.36,.04]],8,IRON,3);LAMPS.push(V3(q.x,q.y,q.z))}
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
function campanile(f,x,z,w,h,n){const y0=h*.24,s=(h-y0)/n;f.bx(x-w/2,x+w/2,0,y0,z-w/2,z+w/2,BRICK,1,0,5);const c=f.w(x,0,z);for(let k=0;k<n;k++){const y=y0+k*s;for(let e=0;e<4;e++){const g=frame(c.x+Math.sin(f.ry+e*PI/2)*w/2,c.z+Math.cos(f.ry+e*PI/2)*w/2,f.ry+e*PI/2);arcade((q,d)=>g.w(-w/2+q*w/(k<2?2:3),0,d),k<2?2:3,y+.35,y+s,{col:BRICK,k:1,dep:.7,open:k<2?.42:.58,top:y+s*.80,back:.25,nA:6});g.bx(-w/2-.25,w/2+.25,y,y+.35,-.3,.25,TRAV,1)}}
 f.bx(x-w/2-.4,x+w/2+.4,h,h+.5,z-w/2-.4,z+w/2+.4,TRAV,1);loft(c.x,c.z,[[h+.5,w*.72],[h+w*.42,.05]],4,TILE,2);return [[x+w,y0*.3,z+w*1.3,3,.006,2600],[x-w,y0*.3,z+w*1.3,3,.006,2600],[x+w*1.6,h*.5,z+w*1.2,2.2,.01,1600]]}
/* a medieval basilica: low porch on columns, plain gable, bell tower. o.named: size after Santa Maria in Cosmedin (tower about 34 m) */
function romanesque(f,W,o={}){const v0=vN(),h=W*.62;f.bx(-W*.28,W*.28,0,h,-30,-6,BRICK,1);f.prism(-W*.28-.5,W*.28+.5,h,W*.12,-30,-5.8,BRICK,1);f.bx(-W/2,W/2,0,h*.62,-30,-6.4,BRICK,1);for(const x of[-W*.13,0,W*.13])glass(f,x-.7,x+.7,h*.68,h*.9,-5.95,1);
 const n=7;arcade((q,d)=>f.w(-W/2+q*W/n,0,d-0),n,0,6.4,{col:[.56,.36,.24],k:1,dep:1,open:.62,top:5,back:0,nA:8});f.bx(-W/2,W/2,0,6.4,-6.4,-5.6,TRAV,1);q3(f.w(-W/2-.4,6.4,.6),f.w(W/2+.4,6.4,.6),f.w(W/2+.4,8.2,-6),f.w(-W/2-.4,8.2,-6),UP,TILE,2);f.bx(-W/2-.2,W/2+.2,6.1,6.45,-.5,.3,TRAV,1);door(f,0,2.4,4,-5.6,0);
 {const g=-W*.02;f.bx(-2.6,2.6,6.4,9.8,-1.2,.35,BRICK,1);f.prism(-3,3,9.8,1.5,-1.2,.45,BRICK,1)}
 const L=campanile(f,W*.40,-10,5.2,o.h||34,7);L.push([-W*.3,.5,6,2.6,.01],[0,.5,6,2.6,.01],[W*.3,.5,6,2.6,.01],[-W*.25,1,-3,1.6,.05,120],[W*.25,1,-3,1.6,.05,120],[0,8.6,3,2,.02,500]);bake(v0,lights(f,L),true,1.1,.04)}
/* ---------- towers, arches, gardens ---------- */
function tower(f,w,h){const v0=vN();f.bx(-w/2,w/2,0,h,-w,0,BRICK,1,0,4);for(let y=6;y<h-4;y+=6.5)glass(f,-.45,.45,y,y+1.7,.03,rnd()<.4);f.bx(-w/2,w/2,0,3.2,0,.12,TRAV,1);f.bx(-1.1,1.1,0,2.9,.12,.2,WOOD,1);f.bx(-w/2-.6,w/2+.6,h-2.4,h,-w-.6,.6,BRICK,1);for(let k=0;k<5;k++)f.bx(-w/2+k*w/5-.1,-w/2+k*w/5+.45,h-3.2,h-2.4,0,.5,TRAV,1);for(let k=0;k<4;k++){const a=-w/2-.4+k*(w+.8)/3.35;for(const z of[[.1,.6],[-w-.6,-w-.1]])f.bx(a,a+w*.16,h,h+1.3,z[0],z[1],BRICK,1)}
 bake(v0,lights(f,[[-w*.8,.5,4,3.2,.006,2600],[w*.8,.5,4,3.2,.006,2600],[0,h*.45,6,1.6,.02,900]]),true,1.05,.03)}
/* a passage over the street from house to house (Rome keeps several, as the ivy-hung Arco Farnese in Via Giulia, 1603) */
function arco(i,o={}){const p=P[i],t=T[i],ry=Math.atan2(t.x,t.z),w=HW[i]+SW+.35,v0=vN(),y1=9.6,top=o.room?14.2:11.2,col=o.col||[.62,.44,.28],f0=frame(p.x,p.z,ry);
 for(const e of[1,-1]){const f=frame(p.x+t.x*e*2.2,p.z+t.z*e*2.2,ry+(e<0?PI:0));arcade((q,d)=>f.w(-w+q*2*w,0,d),1,0,y1,{col,k:1,dep:2.2,open:.84,top:8.6,back:0,nA:16,ring:.75,flat:.62});f.bx(-w,w,y1,y1+.4,-.3,.35,TRAV,1);if(o.room){f.bx(-w,w,y1+.4,top-.5,-.4,0,col,1);for(let k=0;k<4;k++){const x=-w*.72+k*w*.48;glass(f,x-.6,x+.6,y1+1,y1+3,.05,k===1||k===2);f.bx(x-.8,x+.8,y1+.8,y1+1,0,.25,TRAV,1);f.bx(x-.8,x+.8,y1+3,y1+3.2,0,.25,TRAV,1)}f.bx(-w,w,top-.5,top,-.4,.55,TRAV,1);q3(f.w(-w,top,.8),f.w(w,top,.8),f.w(w,top+1.3,-2.2),f.w(-w,top+1.3,-2.2),UP,TILE,2)}else f.bx(-w,w,y1+.4,top,-.4,0,col,1);
  if(o.ivy)for(let k=0;k<150;k++){const x=(rnd()+rnd()-1)*w*1.02+(k%3?0:(k%2?1:-1)*w*.7),X=Math.max(-w,Math.min(w,x)),d=Math.abs(X)/w,hang_=d>.84?rr(0,6):rr(-.2,2.2)*Math.abs(Math.sin(X*1.7)),y=top+.35-hang_;const q=f.w(X,0,.12+rnd()*.25);blob(q.x,y,q.z,rr(.22,.5),rr(.2,.42),rr(.14,.3),IVY.map(c=>c*.7))}}
 if(!o.room)f0.bx(-w,w,top,top+.35,-2.4,2.4,TRAV,1);const c=f0.w(0,0,0);hang(V3(c.x,7,c.z));f0.bx(-.02,.02,7.3,8.7,-.02,.02,IRON,3);
 bake(v0,lights(f0,[[-w*.7,.5,8,2.4,.012,700],[w*.7,.5,8,2.4,.012,700],[-w*.7,.5,-8,2.4,.012,700],[w*.7,.5,-8,2.4,.012,700],[0,2,0,2,.03,200]]),true,1,.03)}
/* the quiet bar: a garden wall with a gate, tall trees above, sky */
function garden(f,W,D){const v0=vN(),c=[.52,.34,.24],h=4.4;for(const e of[-1,1]){f.bx(e<0?-W/2:3,e<0?-3:W/2,0,h,-.6,0,c,1);f.bx(e<0?-W/2:3,e<0?-3:W/2,h,h+.3,-.8,.2,TRAV,1);f.bx(e*3.7-.7,e*3.7+.7,0,h+1.6,-.9,.4,TRAV,1);const q=f.w(e*3.7,0,-.25);loft(q.x,q.z,[[h+1.6,.8],[h+1.9,.8],[h+2,.3],[h+2.5,.55],[h+3,.4],[h+3.2,.04]],10,MAR)}
 for(let x=-2.8;x<=2.8;x+=.28)f.bx(x-.025,x+.025,.1,h-.4-Math.abs(x)*.25,-.3,-.25,IRON,3);f.bx(-3,3,1.6,1.7,-.32,-.23,IRON,3);
 bake(v0,lights(f,[[-4,.4,2.4,1.8,.04,120],[4,.4,2.4,1.8,.04,120]]),true,1,.02);const v1=vN(),L=[];for(let k=0;k<Math.max(3,W/7);k++){const x=-W/2+3+k*(W-6)/Math.max(2,W/7-1),q=f.w(x,0,-rr(4,D-3));(k%3===1?cypress:pine)(q.x,q.z);if(k%2)L.push([x+2,.5,-3,3,.012,700])}bake(v1,lights(f,L),true,.8,.02)}
/* ---------- the lively bars ---------- */
function umbrella(q,col){loft(q.x,q.z,[[0,.3],[.12,.3],[.14,.035],[2.5,.035]],6,IRON,3);loft(q.x,q.z,[[2.15,1.75],[2.32,1.7],[2.95,.08]],8,col,2);loft(q.x,q.z,[[.7,.42],[.74,.42]],10,MAR);box(CITY,V3(q.x+.75,0,q.z),V3(1,0,0),.2,.2,0,.45,WOOD,[3,0,0,0]);box(CITY,V3(q.x-.75,0,q.z),V3(1,0,0),.2,.2,0,.45,WOOD,[3,0,0,0]);box(CITY,V3(q.x,0,q.z),V3(1,0,0),.045,.045,.78,.95,[0,0,0],[5,0,0,0])}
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
/* a white museum of our own time: low, long, glass and travertine (after Meier's Ara Pacis museum, 2006; size approximate) */
function museum(f,W,D){const v0=vN(),w=[.92,.92,.90];f.bx(-W/2,W/2,0,.9,-D,1.6,TRAV,1);f.bx(-W/2,W/2,9.6,10.6,-D,1.2,w,1);for(const [a,b] of[[-W/2,-W*.32],[W*.30,W/2]]){f.bx(a,b,.9,9.6,-D,-.4,w,1);for(let y=2.8;y<9;y+=1.9)f.bx(a,b,y,y+.05,-.4,-.33,[.4,.4,.4],3)}
 f.bx(-W*.32,W*.30,.9,9.6,-D,-D+.5,w,1);f.bx(-W*.12,W*.12,.9,1.8,-D+3,-4,MAR,4);f.bx(-W*.10,W*.10,1.8,6.6,-D+4,-5,MAR,4);for(let k=0;k<6;k++)f.bx(-W*.10+k*W*.036,-W*.10+k*W*.036+.35,1.8,6.6,-5,-4.7,TRAV,1);f.bx(-W*.105,W*.105,6.6,7.3,-D+3.6,-4.5,MAR,4);
 for(let x=-W*.32;x<=W*.30;x+=W*.62/12)f.bx(x-.06,x+.06,.9,9.6,-.5,-.3,w,3);for(const y of[3.8,6.7])f.bx(-W*.32,W*.30,y-.04,y+.04,-.48,-.32,w,3);f.bx(-W/2,-W/2+.5,9.6,13,-14,.6,w,1);
 const L=[];for(let k=0;k<7;k++)L.push([-W*.30+k*W*.10,9,-D*.5,2.2,.02,400],[-W*.45+k*W*.15,.8,5,1.6,.02,700]);L.push([0,1.4,-2.5,2.2,.02,300]);bake(v0,lights(f,L),false,.8,.05);for(const x of[-W*.2,W*.05,W*.22])LAMPS.push(f.w(x,6,1))}
/* Palazzo di Giustizia (Calderini, 1889-1911), the river front, about 148 m long: arched ground floor, great portal, bronze four-horse chariot */
function justice(f,W){const v0=vN(),H=30,c=[.80,.76,.67],n=23,b=W/n,L=[];const m=(s,d)=>f.w(-W/2+s*b,0,d);f.bx(-W/2,W/2,0,H,-40,-1.6,c,1,0,6);const mid=k=>Math.abs(k-11)<2;
 arcade(m,n,0,10,{col:c,k:1,dep:1.4,open:.5,top:7.6,back:.35,nA:7,ring:.5,half:.6,skip:mid});arcade(m,n,11,21,{col:c,k:1,dep:1.2,open:.44,top:18.4,sill:1.6,back:.3,nA:7,ring:.4,half:.5,skip:mid});for(let k=0;k<n;k++)if(!mid(k)){const x=-W/2+(k+.5)*b;f.bx(x-b/2,x+b/2,22,H,-1.6,0,c,1);glass(f,x-.9,x+.9,23.4,26.6,.05,k%5===2)}
 for(const [y,d] of[[10,.9],[21,1],[H-1,1.6]])f.bx(-W/2-.5,W/2+.5,y,y+1,-1.6,d,MAR,4);for(const e of[-1,1]){const x=e*(W/2-9);f.bx(x-9,x+9,0,H+6,-14,1.8,c,1,0,6);f.bx(x-9.6,x+9.6,H+5,H+6.2,-14.6,2.6,MAR,4);for(const y of[3,13,23,30.4])for(const q of[-5,0,5]){glass(f,x+q-1,x+q+1,y,y+(y>30?2.4:4.4),1.86,0);f.bx(x+q-1.4,x+q+1.4,y+(y>30?2.5:4.6),y+(y>30?2.9:5),1.8,2.4,MAR,4)}}
 const Wm=b*2;f.bx(-Wm-1.5,Wm+1.5,0,H+9,-16,1,c,1,0,6);{const g=frame(f.w(0,0,3.4).x,f.w(0,0,3.4).z,f.ry);arcade((s,d)=>g.w(-Wm+s*2*Wm,0,d),1,0,20,{col:c,k:1,dep:2.4,open:.5,top:16.5,back:.4,nA:14,ring:1});for(const x of[-Wm+1,-Wm*.62,Wm*.62,Wm-1])g.column(x,.9,0,20,1,MAR,{n:14});g.bx(-Wm-1,Wm+1,20,22.6,-2.4,2,MAR,4);g.prism(-Wm-1,Wm+1,22.6,4,-2.4,1.6)}
 f.bx(-Wm-2.4,Wm+2.4,H+8,H+9.4,-16.6,2,MAR,4);{const g=f.w(0,0,-2);f.bx(-6,6,H+9.4,H+12,-6,.6,MAR,4);for(let k=0;k<4;k++){const q=f.w(-3.6+k*2.4,0,.2);try{sculpt('qhorse',q.x,H+12,q.z,f.ry,1.6,BRONZE,9)}catch(e){putGeo(SPH,q.x,H+13.6,q.z,f.ry,.55,.9,1.5,BRONZE,9);putGeo(SPH,q.x,H+15,q.z,f.ry,.3,1,.4,BRONZE,9)}}sculpt('woman',g.x,H+13,g.z,f.ry,2.4,BRONZE,9)}
 for(let k=0;k<n;k+=2)L.push([-W/2+(k+.5)*b,1,11,2.6,.007,2200]);for(let k=0;k<n;k+=3)L.push([-W/2+(k+.5)*b,11.4,2.6,1.7,.03,500]);L.push([-Wm,H+9.8,5,2,.03,400],[Wm,H+9.8,5,2,.03,400]);bake(v0,lights(f,L),true,1.9,.10)}
/* an 1880s-1920s hotel with a neon blade */
function hotel(f,W,D,name,col){modern(f,W,D,'umb',{v:1});neon(f,-W/2+1.2,7,18,.3,name,col,{vert:1,blade:1});for(const x of[-W*.25,W*.25]){const p=f.w(x,3.6,1.4);LAMPS.push(p)}f.bx(-2.4,2.4,4.3,4.6,0,3,[.30,.04,.04],2);for(let x=-2.3;x<2.4;x+=.38)glow(f,x-.05,x+.05,4.22,4.3,2.86,2.98,[1.1,.75,.42])}
const pharmacy=(f,x,y)=>{const c=[.12,1.1,.35];glow(f,x-.12,x+.12,y,y+1.3,.5,.62,c);glow(f,x-.62,x+.62,y+.53,y+.77,.5,.62,c);halo(f.w(x,y+.65,.8),3.2,0x30ff80,.22)};
return {neon,hang,string,festoon,church,loggiaChurch,campanile,romanesque,tower,arco,garden,pocket,theatre,temple,museum,justice,hotel,pharmacy}};
