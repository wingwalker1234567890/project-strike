/* (2026-12-23) Shapes that wear the owner's pictures: the twin churches and the gate of Piazza del Popolo, and a front of the 1880s.
   Each picture was made straight from the front, so it is thrown onto a model built to the picture's own measures (all px numbers below
   are pixels of the original picture); columns, cornices, balconies, drum and dome are real shapes, and what the picture shows behind a
   column is replaced by a clean strip of wall. Local axes: x to the viewer's right, y up, z out of the front, metres. */
window.ROMA_PICS=function(K){'use strict';
const {LMD,lmPut,CITY,V3,rnd,rr,glass,frame,sculpt,quad,box,bake,vN,aoLine,TRAV,MAR,THREE}=K,PI=Math.PI;let uid=0;
/* one picture: W,H its size, X0 the px column at x=0, Y0 the px row of the ground, S metres per px (SX across if different) */
function Pic(tex,W,H,X0,Y0,S,SX=S){const m={mat:'pic',tex,p:[],n:[],u:[],i:[]},X=px=>(px-X0)*SX,Y=py=>(Y0-py)*S,G=1.5;
 const vert=(x,y,z,n,px,py,c)=>{m.p.push(x,y,z);m.n.push(n[0],n[1],n[2]);m.u.push(px/W,py/H,c[0],c[1],c[2]);return m.p.length/3-1};
 /* a four-cornered patch, corners [x,y,z,px,py], cut into pieces of about 1.5 m so that the floodlight can fall off across it */
 const patch=(a,b,c,d,n,col=[1,1,1],g=G)=>{const L=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),nu=Math.max(1,Math.min(24,Math.ceil(Math.max(L(a,b),L(c,d))/g))),nv=Math.max(1,Math.min(24,Math.ceil(Math.max(L(a,d),L(b,c))/g))),I=[];
  if(!n){const u=[0,1,2].map(k=>b[k]-a[k]+c[k]-d[k]),v=[0,1,2].map(k=>d[k]-a[k]+c[k]-b[k]);n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l)}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,q=[0,1,2,3,4].map(k=>(a[k]*(1-s)+b[k]*s)*(1-t)+(d[k]*(1-s)+c[k]*s)*t);I.push(vert(q[0],q[1],q[2],n,q[3],q[4],col))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;m.i.push(I[k],I[k+1],I[k+nu+2],I[k],I[k+nu+2],I[k+nu+1])}};
 const o={m,X,Y,patch,
  /* flat piece of the front: px box, at depth z; src = other px box to take the picture from */
  flat(x0,x1,y0,y1,z,src,col){const s=src||[x0,x1,y0,y1];patch([X(x0),Y(y1),z,s[0],s[3]],[X(x1),Y(y1),z,s[1],s[3]],[X(x1),Y(y0),z,s[1],s[2]],[X(x0),Y(y0),z,s[0],s[2]],[0,0,1],col)},
  /* a block standing out of the front from z0 to z1; its sides and top continue the picture inwards */
  block(x0,x1,y0,y1,z0,z1,q={}){const s=q.src||[x0,x1,y0,y1],d=(z1-z0)/SX,e=Math.min(d,(s[1]-s[0])*.45),g=Math.min((z1-z0)/S,(s[3]-s[2])*.45),c=q.col||[1,1,1],k=f=>c.map(v=>v*f);o.flat(x0,x1,y0,y1,z1,s,c);
   patch([X(x0),Y(y1),z0,s[0]+e,s[3]],[X(x0),Y(y1),z1,s[0]+1,s[3]],[X(x0),Y(y0),z1,s[0]+1,s[2]],[X(x0),Y(y0),z0,s[0]+e,s[2]],[-1,0,0],k(.95));patch([X(x1),Y(y1),z1,s[1]-1,s[3]],[X(x1),Y(y1),z0,s[1]-e,s[3]],[X(x1),Y(y0),z0,s[1]-e,s[2]],[X(x1),Y(y0),z1,s[1]-1,s[2]],[1,0,0],k(.95));
   if(!q.notop)patch([X(x0),Y(y0),z1,s[0],s[2]+1],[X(x1),Y(y0),z1,s[1],s[2]+1],[X(x1),Y(y0),z0,s[1],s[2]+g],[X(x0),Y(y0),z0,s[0],s[2]+g],[0,1,0],k(.9));if(!q.nobot)patch([X(x0),Y(y1),z0,s[0],s[3]-g],[X(x1),Y(y1),z0,s[1],s[3]-g],[X(x1),Y(y1),z1,s[1],s[3]-1],[X(x0),Y(y1),z1,s[0],s[3]-1],[0,-1,0],k(.55))},
  /* an opening of the front: jambs, lintel, sill, and what the picture shows in it, dep behind */
  hole(x0,x1,y0,y1,z,dep,col=[1,1,1]){const b=z-dep,k=f=>col.map(v=>v*f);o.flat(x0,x1,y0,y1,b,null,col);patch([X(x0),Y(y1),z,x0-3,y1],[X(x0),Y(y1),b,x0-1,y1],[X(x0),Y(y0),b,x0-1,y0],[X(x0),Y(y0),z,x0-3,y0],[1,0,0],k(.8));patch([X(x1),Y(y1),b,x1+1,y1],[X(x1),Y(y1),z,x1+3,y1],[X(x1),Y(y0),z,x1+3,y0],[X(x1),Y(y0),b,x1+1,y0],[-1,0,0],k(.8));patch([X(x0),Y(y0),b,x0,y0-1],[X(x1),Y(y0),b,x1,y0-1],[X(x1),Y(y0),z,x1,y0-4],[X(x0),Y(y0),z,x0,y0-4],[0,-1,0],k(.5));patch([X(x0),Y(y1),z,x0,y1+4],[X(x1),Y(y1),z,x1,y1+4],[X(x1),Y(y1),b,x1,y1+1],[X(x0),Y(y1),b,x0,y1+1],[0,1,0],k(.95))},
  /* turned shape about a vertical axis: prof = [[py, radius in px], ...] from below upwards. fold: the picture's middle part (+-fold) repeats round it, mirrored */
  turn(cpx,z,prof,n,q={}){const cx=X(cpx),F=q.fold||PI/2,fo=a=>{const t=4*F;a=((a+F)%t+t)%t;return a<2*F?a-F:3*F-a},sp=q.spx||cpx,ks=q.ks||.97,a0=q.half?-PI*.55:0,a1=q.half?PI*.55:2*PI,off=q.off||0,I=[];
   const R=prof.map(p=>p[1]*SX),ys=prof.map(p=>Y(p[0]));for(let j=0;j<prof.length;j++){const j0=Math.max(0,j-1),j1=Math.min(prof.length-1,j+1),dr=R[j1]-R[j0],dy=ys[j1]-ys[j0],l=Math.hypot(dr,dy)||1;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n+off;I.push(vert(cx+Math.sin(a)*R[j],ys[j],z+Math.cos(a)*R[j],[Math.sin(a)*dy/l,-dr/l,Math.cos(a)*dy/l],sp+Math.sin(fo(a))*prof[j][1]*ks,(prof[j][2]||prof[j][0]),q.col||[1,1,1]))}}
   for(let j=0;j<prof.length-1;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;m.i.push(I[k],I[k+1],I[k+n+2],I[k],I[k+n+2],I[k+n+1])}},
  put(x,z,ry,L,amber,gain,amb,q){const nm='_pic'+(uid++);m.p=Float32Array.from(m.p);m.n=Float32Array.from(m.n);m.u=Float32Array.from(m.u);m.i=Uint32Array.from(m.i);LMD[nm]=[m];lmPut(nm,x,z,ry,[{L,amber,gain,amb}],q);delete LMD[nm]}};return o}
/* ---- the twin churches. 864 x 1152; 4 cm per px: 27 m wide, 43 m to the top of the lantern ---- */
function church(f,tex,sd,L,cz,W){const S=.04,P=Pic(tex,864,1152,432,1118,S),{flat,block,turn,patch,X,Y}=P,strip=[2,33,171,469];
 /* wall behind the portico; the picture's painted columns replaced by clean wall */
 const wz=-4,WY=[786,1100];for(const [a,b,c,d] of[[226,297,298,329],[297,330,297,330],[330,366,329,298],[497,534,566,535],[534,567,534,567],[567,638,566,535]])flat(a,b,WY[0],WY[1],wz,[c,d,WY[0],WY[1]]);P.hole(397,469,953,1100,wz,.5);
 flat(366,397,786,1100,wz);flat(469,497,786,1100,wz);flat(397,469,786,953,wz);block(366,497,880,918,wz,wz+.7);block(378,486,935,953,wz,wz+.3);
 patch([X(228),Y(786),-4,300,790],[X(635),Y(786),-4,565,790],[X(635),Y(786),1,565,800],[X(228),Y(786),1,300,800],[0,-1,0],[.5,.48,.44]);
 /* four columns in front, two half hidden behind the outer ones */
 const col=(px,z,r,b=1104,t=783)=>turn(px,z,[[b,r*1.5],[b-20,r*1.5],[b-21,r*1.32],[b-30,r*1.2],[b-36,r],[960,r*.985],[832,r*.88],[822,r*.98],[806,r*1.15],[797,r*1.3],[790,r*1.36],[t,r*1.36]],14,{fold:PI/2,ks:.94});
 for(const px of[272,348,515,590])col(px,.45,15);
 /* the outer pair behind: from a clean column of the picture */
 for(const [px,s] of[[238,272],[624,590]])turn(px,-2.7,[[1104,22],[1084,22],[1083,19],[1070,15],[960,15],[832,13],[806,17],[790,20],[783,20]],12,{spx:s,ks:.94});
 /* entablature with the inscription, pediment, and the roof running back to the drum */
 block(253,608,722,785,-4,1.1,{});block(232,636,703,722,-4,1.75);
 const A=[X(228),Y(704)],B=[X(636),Y(704)],T=[X(432),Y(597)],zf=1.7;{const n=10;for(const [p,q,p0,q0] of[[A,T,[228,704],[432,597]],[T,B,[432,597],[636,704]]])for(let k=0;k<n;k++){const e=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p0[0]+(q0[0]-p0[0])*t,p0[1]+(q0[1]-p0[1])*t],a=e(k/n),b=e((k+1)/n),rk=26*S,yb=Y(704);
   patch([a[0],yb,zf-.8,a[2],703],[b[0],yb,zf-.8,b[2],703],[b[0],b[1],zf-.8,b[2],b[3]+2],[a[0],a[1],zf-.8,a[2],a[3]+2],[0,0,1]);
   patch([a[0],Math.max(yb,a[1]-rk),zf,a[2],Math.min(703,a[3]+26)],[b[0],Math.max(yb,b[1]-rk),zf,b[2],Math.min(703,b[3]+26)],[b[0],b[1],zf,b[2],b[3]+2],[a[0],a[1],zf,a[2],a[3]+2],[0,0,1]);
   patch([a[0],Math.max(yb,a[1]-rk),zf-.8,a[2],Math.min(703,a[3]+20)],[b[0],Math.max(yb,b[1]-rk),zf-.8,b[2],Math.min(703,b[3]+20)],[b[0],Math.max(yb,b[1]-rk),zf,b[2],Math.min(703,b[3]+26)],[a[0],Math.max(yb,a[1]-rk),zf,a[2],Math.min(703,a[3]+26)],[0,-1,0],[.5,.5,.5]);
   patch([a[0],a[1],zf,a[2],a[3]+3],[b[0],b[1],zf,b[2],b[3]+3],[b[0],b[1],-9.5,b[2],b[3]+9],[a[0],a[1],-9.5,a[2],a[3]+9],[p===A?-.46:.46,.89,0],[.62,.48,.40])}}
 /* the two wings, set back, each with its side door, corner column and balustrade */
 for(const e of[0,1]){const M=(a,b)=>e?[a,b]:[a,b],w=e?[637,690]:[176,228],p=e?[690,772]:[95,176],c=e?724:142,zi=-3.2,zo=-2.3;
  /* wall, turned a little outwards */{const [a,b]=w,za=e?zi:zo-.9,zb=e?zo-.9:zi;patch([X(a),Y(1100),za,a,1100],[X(b),Y(1100),zb,b,1100],[X(b),Y(745),zb,b,745],[X(a),Y(745),za,a,745],[e?-.1:.1,0,.99])}
  block(p[0],p[1],745,1100,-6,zo,{});turn(c,zo+.25,[[1102,24],[1080,24],[1078,18],[1068,15.5],[960,15.2],[832,13.5],[822,17],[806,22],[802,22]],14,{ks:.95});block(c-24,c+24,745,802,zo,zo+.8);
  block(e?632:78,e?790:232,712,745,-7,zo+1.1,{src:[e?640:95,e?772:226,714,745]});block(e?637:92,e?775:228,680,712,-3.4,-2.6,{src:[e?640:98,e?765:226,681,712]});
  for(const [q,k] of e?[[588,0],[617,1],[717,0],[755,1]]:[[248,1],[273,0],[145,1],[105,0]]){const v=f.w(X(q),0,-2.6);sculpt(k?'woman':'man',v.x,Y(q>230&&q<640?662:680),v.z,f.ry,1.05,MAR,4,e>0)}}
 /* drum: eight equal sides from one cleaned side of the picture (kept in its top left corner), two pilasters, eaves */
 const cxp=432,n=8,Rd=262,ap=Rd*Math.cos(PI/n)*S,hw=Rd*Math.sin(PI/n)*S;for(let k=0;k<n;k++){const a=k/n*2*PI,s=Math.sin(a),c=Math.cos(a),q=(u,y,px,py,d=0)=>[s*(ap+d)+c*u,y,cz+c*(ap+d)-s*u,px,py];
  patch(q(-hw,Y(668),1,151),q(hw,Y(668),218,151),q(hw,Y(530),218,16),q(-hw,Y(530),1,16),[s,0,c]);
  for(const e of[-1,1]){const u0=e<0?-hw:hw-1.3,u1=u0+1.3,s0=e<0?1:186;patch(q(u0,Y(668),s0,151,.35),q(u1,Y(668),s0+30,151,.35),q(u1,Y(530),s0+30,30,.35),q(u0,Y(530),s0,30,.35),[s,0,c]);const ui=e<0?u1:u0;patch(q(ui,Y(668),s0+10,151,0),q(ui,Y(668),s0+16,151,.35),q(ui,Y(530),s0+16,30,.35),q(ui,Y(530),s0+10,30,0),[-e*c,0,e*s])}}
 turn(cxp,cz,[[532,262,522],[528,284,520],[520,288,516],[514,286,512],[510,262,508],[504,260,502]],n,{off:PI/n,fold:PI/n*.98,ks:.98});
 turn(cxp,cz,[[504,257],[480,254],[450,245],[420,232],[390,213],[365,190],[345,164],[328,136],[314,104],[304,74]],32,{fold:PI/4,ks:.98});
 turn(cxp,cz,[[304,72],[290,70],[284,66],[270,64],[268,52],[262,49],[202,47],[198,58],[186,60],[180,50],[174,38],[150,37],[146,38],[138,33],[125,20],[110,11],[98,7],[90,5],[86,9],[78,10],[70,8],[66,2],[30,1.2]],16,{fold:PI/4,ks:.93});
 {const v=f.w(0,0,cz),t=frame(v.x,v.z,f.ry);t.bx(-.5,.5,Y(42),Y(36),-.06,.06,MAR,3)}
 /* bell tower on the outer side: the picture shows its right half clear of the dome */
 {const c=724,Zc=-33,x0=sd*(W/2-3.3),side=(k,y0,y1,s0,s1,h,d)=>{const a=k*PI/2,s=Math.sin(a),q=Math.cos(a),pt=(u,y,px,py)=>[x0+s*d+q*u,y,Zc+q*d-s*u,px,py];patch(pt(-h,Y(y1),c+h/S,s1),pt(0,Y(y1),c,s1),pt(0,Y(y0),c,s0),pt(-h,Y(y0),c+h/S,s0),[s,0,q]);patch(pt(0,Y(y1),c,s1),pt(h,Y(y1),c+h/S,s1),pt(h,Y(y0),c+h/S,s0),pt(0,Y(y0),c,s0),[s,0,q])};
  for(let k=0;k<4;k++){side(k,600,745,562,596,67*S,67*S);side(k,452,600,452,597,66*S,66*S);side(k,418,452,418,452,76*S,77*S);side(k,594,606,596,606,72*S,72*S);side(k,392,418,396,418,60*S,60*S)}
  for(const [y,h] of[[418,77],[594,72],[392,60]])patch([x0-h*S,Y(y),Zc+h*S,700,y+3],[x0+h*S,Y(y),Zc+h*S,760,y+3],[x0+h*S,Y(y),Zc-h*S,760,y+6],[x0-h*S,Y(y),Zc-h*S,700,y+6],[0,1,0]);patch([x0-77*S,Y(452),Zc-77*S,700,450],[x0+77*S,Y(452),Zc-77*S,760,450],[x0+77*S,Y(452),Zc+77*S,760,446],[x0-77*S,Y(452),Zc+77*S,700,446],[0,-1,0],[.5,.5,.5]);
  const v0=P.m.p.length;turn(c,Zc,[[394,44],[372,42],[364,41],[354,38],[345,26],[320,17],[300,13],[290,8],[280,5],[276,8],[268,8],[260,5],[256,1.4],[224,1]],12,{fold:PI/4,ks:.9});for(let i=v0;i<P.m.p.length;i+=3)P.m.p[i]+=x0-X(c)}
 P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,false,.82,.05,{cell:200});return Y}
/* ---- Porta del Popolo, the inner face. 1344 x 756; 34 m across ---- */
function gate(f,L){const S=34/935,P=Pic('pic_porta',1344,756,672,735,S),{flat,block,turn,patch,X,Y}=P,z0=0;
 const arch=(c,r,sp,x0,x1,top,bk,dim)=>{const n=16,yy=x=>sp-Math.sqrt(Math.max(0,r*r-(x-c)*(x-c)));/* wall over and beside the opening */flat(x0,c-r,top,735,z0);flat(c+r,x1,top,735,z0);
  for(let k=0;k<n;k++){const a=c-r*Math.cos(k/n*PI),b=c-r*Math.cos((k+1)/n*PI);patch([X(a),Y(yy(a)),z0,a,yy(a)],[X(b),Y(yy(b)),z0,b,yy(b)],[X(b),Y(top),z0,b,top],[X(a),Y(top),z0,a,top],[0,0,1]);
   const m=(a+b)/2-c,l=Math.hypot(m,yy((a+b)/2)-sp)||1;patch([X(a),Y(yy(a)),z0,a,yy(a)-4],[X(b),Y(yy(b)),z0,b,yy(b)-4],[X(b),Y(yy(b)),-bk,b,yy(b)-12],[X(a),Y(yy(a)),-bk,a,yy(a)-12],[-m/l,-(sp-yy((a+b)/2))/l,0],[.6,.58,.55]);
   patch([X(a),0,-bk,a,734],[X(b),0,-bk,b,734],[X(b),Y(yy(b)),-bk,b,yy(b)],[X(a),Y(yy(a)),-bk,a,yy(a)],[0,0,1],dim)}
  for(const e of[-1,1]){const x=c+e*r;patch([X(x),0,-bk,x+e*8,734],[X(x),0,z0,x+e*2,734],[X(x),Y(sp),z0,x+e*2,sp],[X(x),Y(sp),-bk,x+e*8,sp],[-e,0,0],[.75,.73,.7])}};
 arch(403,42,597,340,465,408,1.6,[.55,.55,.55]);arch(672,84,522,560,782,408,2.6,[.55,.55,.55]);arch(941,42,597,880,1000,408,1.6,[.55,.55,.55]);for(const [a,b] of[[205,340],[465,560],[782,880],[1000,1140]])flat(a,b,408,735,z0);
 for(const c of[254,318,484,548,793,857,1025,1089]){turn(c,.75,[[664,19],[655,19],[650,15.5],[560,15],[425,13],[420,16],[412,19],[407,19]],12,{ks:.93});block(c-24,c+24,662,735,0,1.5)}
 for(const [a,b] of[[228,350],[458,590],[770,895],[995,1132]]){block(a+6,b-6,366,408,0,1.45);block(a,b,350,366,0,1.9)}for(const [a,b] of[[350,458],[590,770],[895,995]]){block(a,b,366,408,0,.35);block(a,b,350,366,0,.8)}
 flat(205,240,185,408,.05);flat(1105,1140,185,408,.05);block(240,1105,232,350,-5,.3);block(232,1112,230,238,0,.75);for(const [a,b] of[[338,462],[568,776],[882,1003]])block(a+2,b-2,256,318,.3,.42);
 block(205,472,184,232,-.2,.25);block(872,1140,184,232,-.2,.25);
 /* the crest: scrolls, arms and star, cut to its outline */
 {const o=[[472,152],[540,148],[560,140],[577,122],[590,103],[599,97],[624,96],[627,78],[633,50],[650,27],[672,18],[694,27],[711,50],[717,78],[720,96],[745,97],[754,103],[767,122],[784,140],[804,148],[872,152]];for(let k=0;k<o.length-1;k++){const [a,ya]=o[k],[b,yb]=o[k+1],F=(z,n,c)=>patch([X(a),Y(232),z,a,231],[X(b),Y(232),z,b,231],[X(b),Y(yb),z,b,yb+2],[X(a),Y(ya),z,a,ya+2],n,c);F(.45,[0,0,1]);F(-.9,[0,0,-1],[.7,.7,.7]);const l=Math.hypot(b-a,yb-ya);patch([X(a),Y(ya),.45,a,ya+2],[X(b),Y(yb),.45,b,yb+2],[X(b),Y(yb),-.9,b,yb+8],[X(a),Y(ya),-.9,a,ya+8],[(yb-ya)/l,(b-a)/l,0],[.8,.8,.8])}}
 for(const [k,c] of[254,318,398,945,1025,1087].entries()){const v=f.w(X(c),0,0);sculpt(k%2?'woman':'man',v.x,Y(184),v.z,f.ry,1.05,MAR,4,k>2)}
 patch([X(1140),0,-5,1130,735],[X(1140),0,0,1138,735],[X(1140),Y(184),0,1138,186],[X(1140),Y(184),-5,1130,186],[1,0,0]);patch([X(205),0,0,207,735],[X(205),0,-5,215,735],[X(205),Y(184),-5,215,186],[X(205),Y(184),0,207,186],[-1,0,0]);
 P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,true,1,.04,{cell:200})}
/* ---- a palazzo of the 1880s. 864 x 1152. W: width in metres; narrow plots take the three middle bays ---- */
function umberto(f,W,D){const three=W<17.5,a0=three?193:16,a1=three?674:846,H=rr(23.6,26.6),SY=H/958,SX=W/(a1-a0),P=Pic('pic_umb',864,1152,(a0+a1)/2,1110,SY,SX),{flat,block,hole,patch,X,Y}=P,tint=[[1,1,1],[1,.84,.70],[1,.92,.78],[.90,.93,.96],[1,.76,.66]][rnd()*5|0],v0=vN(),n=f.az,tg=V3(-n.z,0,n.x);
 const flat_=(a,b,c,d,z=0)=>flat(a,b,c,d,z,null,tint),blk=(a,b,c,d,z1,z0=0)=>{a=Math.max(a,a0);b=Math.min(b,a1);if(b>a)block(a,b,c,d,z0,z1,{col:tint})};
 const bays=[123,292,432,572,741].filter(c=>c>a0&&c<a1),ops=[];for(const c of bays){const e=c===123||c===741;ops.push([c-19,c+19,270,334,1],[c-21,c+21,402,e||c===432?468:476,0],e?[c-21,c+21,558,625,0]:[c-19,c+19,561,625,1],[c-21,c+21,700,e||c===432?772:776,0],[c-20,c+20,857,916,1]);if(e)ops.push([c===123?86:704,c===123?160:777,977,1108,2]);else if(c!==432)ops.push([c-19,c+19,988,1049,0]);else ops.push([399,466,1000,1109,3])}
 /* wall round the openings, in rows */
 const ys=[...new Set([240,1110,...ops.flatMap(q=>[q[2],q[3]])])].sort((p,q)=>p-q);for(let j=0;j<ys.length-1;j++){const m=(ys[j]+ys[j+1])/2,cut=ops.filter(q=>m>q[2]&&m<q[3]).sort((p,q)=>p[0]-q[0]);let x=a0;for(const q of cut){if(q[0]>x)flat_(x,q[0],ys[j],ys[j+1]);x=q[1]}flat_(x,a1,ys[j],ys[j+1])}
 for(const [p,q,r,s,k] of ops){const lit=rnd(),v=rnd()*5|0,s1=1+(rnd()*900|0);hole(p,q,r,s,0,k===2?.5:k===3?.5:.32,k?tint:tint);
  if(k===1&&lit<.34)glass(f,X(p),X(q),Y(s),Y(r),-.29,true);if(k===2){const z=-.47,a=f.w(X(p),0,z),b=f.w(X(q),0,z),c=f.w((X(p)+X(q))/2,0,z),u=c.x*tg.x+c.z*tg.z,t=Y(r)-.05;quad(CITY,f.w(X(p),.12,z),f.w(X(q),.12,z),f.w(X(q),t,z),f.w(X(p),t,z),n,[0,0,0],[6,s1,1,u],[lit<.6?2:0,(X(q)-X(p))/2,lit<.6?v:s1%8,t])}}
 blk(0,864,152,184,1.15,-.4);blk(8,856,184,202,.75);blk(16,848,202,244,.28);blk(20,843,137,152,.1,-.3);blk(0,864,510,522,.34);blk(0,864,522,535,.16);blk(0,864,336,346,.16);blk(0,864,777,784,.12);blk(0,864,810,824,.34);blk(0,864,824,834,.16);
 for(const [p,q] of[[22,54],[191,224],[641,674],[808,842]]){blk(p,q,250,336,.09);blk(p,q,347,510,.12);blk(p,q,536,777,.12);blk(p,q,835,1110,.16)}
 for(const c of bays){const e=c===123||c===741||c===432;blk(c-40,c+40,370,381,.32);if(e){blk(c-49,c+49,468,500,.85,.72);for(const s of[-1,1])blk(c+s*46-3,c+s*46+3,468,500,.85);blk(c-51,c+51,500,508,.98);for(const s of[-1,1])blk(c+s*38-8,c+s*38+8,508,535,.7);blk(c-62,c+62,771,803,.95,.82);for(const s of[-1,1])blk(c+s*59-3,c+s*59+3,771,803,.95);blk(c-64,c+64,803,812,1.08);for(const s of[-1,1])blk(c+s*52-9,c+s*52+9,812,842,.8)}
  blk(c-46,c+46,664,675,.45);{const top=646,yb=664,m=e?5:2;for(let k=0;k<m*2;k++){const x=c-46+92*k/(m*2),x2=c-46+92*(k+1)/(m*2),yy=q=>e?yb-18*Math.sqrt(Math.max(0,1-((q-c)/46)**2)):yb-20*(1-Math.abs(q-c)/46);if(x>=a0&&x2<=a1){patch([X(x),Y(yb),.4,x,yb],[X(x2),Y(yb),.4,x2,yb],[X(x2),Y(yy(x2)),.4,x2,yy(x2)],[X(x),Y(yy(x)),.4,x,yy(x)],[0,0,1],tint);patch([X(x),Y(yy(x)),.4,x,yy(x)+1],[X(x2),Y(yy(x2)),.4,x2,yy(x2)+1],[X(x2),Y(yy(x2)),0,x2,yy(x2)+4],[X(x),Y(yy(x)),0,x,yy(x)+4],[0,1,0],tint)}}}
  if(c!==123&&c!==741&&c!==432||rnd()<2){for(const [r,s,w] of[[267,334,37],[857,917,38]])for(const g of[-1,1])blk(c+g*29-9,c+g*29+9,r,s,.09)}}
 if(!three||true){blk(366,498,940,951,.55);blk(374,390,951,990,.35);blk(474,490,951,990,.35)}
 const L=[];for(let x=-W/2+3;x<W/2;x+=8)L.push([...f.w(x,3,5.5).toArray(),1.05,.03,900]);
 /* back, sides, flat roof: as on the other houses of that age */
 const wall=[.80*tint[0],.70*tint[1],.50*tint[2]],HH=Y(152),q3=K.q3,UP=V3(0,1,0);for(const e of[-1,1]){q3(f.w(e*W/2,0,0),f.w(e*W/2,0,-D),f.w(e*W/2,HH,-D),f.w(e*W/2,HH,0),f.ax.clone().multiplyScalar(e),wall,0,1,[0,0,0,HH]);const c=f.w(e*W/2,0,-D/2),g=frame(c.x,c.z,f.ry+e*PI/2);for(let k=1;k<6;k++)for(const x of[-4.6,0,4.6])if(Math.abs(x)<D/2-1.2){glass(g,x-.6,x+.6,k*4.1+.9,k*4.1+2.9,.02,rnd()<.2);g.bx(x-.78,x+.78,k*4.1+.7,k*4.1+.9,0,.16,TRAV,1)}}
 q3(f.w(-W/2,HH,0),f.w(W/2,HH,0),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),UP,[.22,.20,.18],2);q3(f.w(-W/2,0,-D),f.w(W/2,0,-D),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),n.clone().negate(),wall,0,1,[0,0,0,HH]);for(let k=0;k<3;k++)f.bx(rr(-W/2+1,W/2-3),rr(-W/2+3,W/2),HH,HH+rr(1,2.6),-D+2,-D+5,wall.map(c=>c*.8),1);
 bake(v0,L,true,.5,.035);P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,true,.5,.035,{cell:200});const e0=f.w(-W/2,0,.2),e1=f.w(W/2,0,.2);aoLine(e0.x,e0.z,e1.x,e1.z,1.6,.5)}
return {church,gate,umberto}};
