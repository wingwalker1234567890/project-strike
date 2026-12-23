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
 const o={m,X,Y,patch,map(x0,y0=Y0){X0=x0;Y0=y0},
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
/* ---- Via della Conciliazione, 1936-50 (the owner's two pictures of 2026-12-23, 1248 x 832): travertine all over, or thin brick with travertine frames. Built bay by bay, so that a
   front of any length keeps the picture's scale: walls and frames from the picture, windows sunk, a real walk behind the pillars. cut: one storey left out, for a lower house ---- */
const F30={stone:{tex:'pic_stone30',M:139.6,E:24,G:808,top:22,wall:72,cs:[136,275.5,415.5,555.5,694.5,834,973.5,1112],hw:22,rows:[[113,172],[241,301],[371,433],[501,564]],fr:[35,13],cut:[205,335],
  cor:[[22,39,.55],[39,52,.95],[52,72,.4]],bands:[[176,184,.16],[566,577,.26]],op:628,pil:[603,644],back:[[101,181],[372,461],[516,602],[645,741],[785,877],[926,1012]],end:[1182,1205],span:[60,1150],side:[.80,.75,.64]},
 brick:{tex:'pic_brick30',M:122.1,E:32,G:799,top:40,wall:88,cs:[135,257.2,379.4,501.6,623.8,745.6,867.4,989.6,1111.8],hw:20,rows:[[132,184],[250,311],[373,435],[497,558]],fr:[29.5,11.5],cut:[226,349.3],
  cor:[[40,54,.5],[54,72,.95],[72,88,.42]],bands:[[211,223,.13],[587,601,.24]],op:627,pil:[547,575],back:[[222,302],[341,424],[460,546],[580,668],[701,788],[823,905]],end:[1173,1205],span:[80,1165],side:[.52,.31,.21]}};
function front30(f,W,D,brick){const C=F30[brick?'brick':'stone'],low=rnd()<.38,cd=low?C.cut[1]-C.cut[0]:0,S=rr(.0268,.0286),n=Math.max(2,Math.round((W/S-2*C.E)/C.M)),tot=n*C.M+2*C.E,SX=W/tot,P=Pic(C.tex,1248,832,0,C.G,S,SX),{flat,block,hole,patch,X,Y}=P,v0=vN(),nn=f.az,tg=V3(-nn.z,0,nn.x),q3=K.q3,UP=V3(0,1,0);
 const tint=[[1,1,1],[1,.96,.90],[.95,.95,.94],[1,.98,.95]][rnd()*4|0],up=C.G-cd,Yg=y=>low&&y<C.cut[0]+.5?up:C.G,at=y=>P.map(0,Yg(y)),s0=rnd()*C.cs.length|0,dx=j=>-tot/2+C.E+C.M*(j+.5);
 const segs=low?[[C.wall,C.cut[0]],[C.cut[1],C.op]]:[[C.wall,C.op]],rows=C.rows.filter(r=>!low||r[1]<C.cut[0]||r[0]>C.cut[1]);
 for(let j=0;j<n;j++){const c=C.cs[(s0+j)%C.cs.length],h=C.M/2;for(const [a,b] of segs){P.map(c-dx(j),a===C.wall?(low?up:C.G):C.G);let y=a;for(const r of rows){if(r[0]<a||r[1]>b)continue;flat(c-h,c+h,y,r[0],0,null,tint);flat(c-h,c-C.hw,r[0],r[1],0,null,tint);flat(c+C.hw,c+h,r[0],r[1],0,null,tint);y=r[1];
    hole(c-C.hw,c+C.hw,r[0],r[1],0,.40,tint);const q=C.fr[0],e=C.fr[1];block(c-q,c-C.hw,r[0]-e,r[1]+3,0,.09,{col:tint});block(c+C.hw,c+q,r[0]-e,r[1]+3,0,.09,{col:tint});block(c-C.hw,c+C.hw,r[0]-e,r[0],0,.09,{col:tint});block(c-q,c+q,r[1],r[1]+7,0,.14,{col:tint});
    if(rnd()<.2)glass(f,X(c-C.hw),X(c+C.hw),Y(r[1]),Y(r[0]),-.36,true)}
   flat(c-h,c+h,y,b,0,null,tint)}}
 /* the ends of the front, the picture's right end and its mirror image */
 for(const [a,b] of segs){P.map(0,a===C.wall?(low?up:C.G):C.G);flat(tot/2-C.E,tot/2,a,b,0,[C.end[0],C.end[1],a,b],tint);flat(-tot/2,-tot/2+C.E,a,b,0,[C.end[1],C.end[0],a,b],tint)}
 for(const [a,b,z] of C.cor){at(a);const o=z*.8/SX;block(-tot/2-o,tot/2+o,a,b,-.5,z,{src:[C.span[0],C.span[1],a,b],col:tint})}for(const [a,b,z] of C.bands){at(a);block(-tot/2-2,tot/2+2,a,b,0,z,{src:[C.span[0],C.span[1],a,b],col:tint})}
 /* the arcade: square pillars, 3.2 m of covered walk, shops at the back */
 P.map(0,C.G);const pw=(C.pil[1]-C.pil[0])/2,T=Y(C.op),zb=-3.2;for(let j=0;j<=n;j++){const c=-tot/2+C.E+C.M*j,a=j?c-pw:-tot/2,b=j<n?c+pw:tot/2;block(a,b,C.op,C.G,-1.05,0,{src:[C.pil[0],C.pil[1],C.op,C.G],col:tint,notop:1,nobot:1});block(a-1.5,b+1.5,C.G-16,C.G,0,.05,{src:[C.pil[0],C.pil[1],C.G-16,C.G],col:tint});if(j%2===1&&j<n)f.bx(X(c)-.12,X(c)+.12,3.0,3.5,zb+.02,zb+.18,[1.6,1.1,.6],5)}
 for(let j=0;j<n;j++){const c=-tot/2+C.E+C.M*j,g=C.back[(s0+j)%C.back.length];flat(c,c+C.M,C.op,C.G,zb,[g[0],g[1],C.op,C.G],[1.25,1.22,1.15]);if(rnd()<.55){const z=zb+.08,w=1.25,x=X(c+C.M/2),q=f.w(x,0,z),k=1+(rnd()*900|0),lit=rnd()<.75;quad(CITY,f.w(x-w,.2,z),f.w(x+w,.2,z),f.w(x+w,3.3,z),f.w(x-w,3.3,z),nn,[0,0,0],[6,k,1,q.x*tg.x+q.z*tg.z],[lit?2:0,w,lit?rnd()*5|0:k%8,3.3])}}
 const px=(C.pil[0]+C.pil[1])/2,x0=-W/2,x1=W/2;patch([x0,T,zb,C.pil[0],700],[x1,T,zb,C.pil[1],700],[x1,T,0,C.pil[1],760],[x0,T,0,C.pil[0],760],[0,-1,0],[.55,.53,.5]);patch([x0,.17,0,C.pil[0],700],[x1,.17,0,C.pil[1],700],[x1,.17,zb,C.pil[1],760],[x0,.17,zb,C.pil[0],760],[0,1,0],[.45,.43,.4]);
 for(const e of[-1,1]){const x=e*W/2,a=[x,0,-1.05],b=[x,0,zb];const u=e<0?[b,a]:[a,b];patch([...u[0],C.pil[0],C.G],[...u[1],C.pil[1]+20,C.G],[x,T,u[1][2],C.pil[1]+20,C.op],[x,T,u[0][2],C.pil[0],C.op],[-e,0,0],[.7,.68,.65]);patch([...u[0],C.pil[0],C.G],[...u[1],C.pil[1]+20,C.G],[x,T,u[1][2],C.pil[1]+20,C.op],[x,T,u[0][2],C.pil[0],C.op],[e,0,0],tint)}
 at(C.top);const HH=Y(C.top)-.1,wall=C.side.map((c,i)=>c*tint[i]),st=[.84,.79,.69];for(const e of[-1,1]){q3(f.w(e*W/2,T,0),f.w(e*W/2,T,-D),f.w(e*W/2,HH,-D),f.w(e*W/2,HH,0),f.ax.clone().multiplyScalar(e),wall,1);q3(f.w(e*W/2,0,zb),f.w(e*W/2,0,-D),f.w(e*W/2,T,-D),f.w(e*W/2,T,zb),f.ax.clone().multiplyScalar(e),st,1);const c=f.w(e*W/2,0,-D/2),g=frame(c.x,c.z,f.ry+e*PI/2);for(let k=0;k<(low?3:4);k++)for(const x of[-4.4,0,4.4])if(Math.abs(x)<D/2-1.4){const y=6.7+k*3.55;glass(g,x-.6,x+.6,y,y+1.75,.02,rnd()<.2);for(const [p,q,r,t] of[[x-.8,x-.6,y-.2,y+1.95],[x+.6,x+.8,y-.2,y+1.95],[x-.6,x+.6,y+1.75,y+1.95],[x-.6,x+.6,y-.2,y]])g.bx(p,q,r,t,0,.12,st,1)}}
 q3(f.w(-W/2,HH,0),f.w(W/2,HH,0),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),UP,[.22,.20,.18],2);q3(f.w(-W/2,0,-D),f.w(W/2,0,-D),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),nn.clone().negate(),wall,1);for(let k=0;k<3;k++)f.bx(rr(-W/2+1,W/2-3),rr(-W/2+3,W/2),HH,HH+rr(1,2.6),-D+2,-D+5,wall.map(c=>c*.8),1);
 const L=[];for(let x=-W/2+3;x<W/2;x+=7)L.push([...f.w(x,.5,3.2).toArray(),1.5,.03,900]);bake(v0,L,false,.62,.035);P.map(0,C.G);P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,false,.62,.04,{cell:200});const e0=f.w(-W/2,0,.2),e1=f.w(W/2,0,.2);aoLine(e0.x,e0.z,e1.x,e1.z,1.6,.5)}
/* ---- a grey house of the embankments, 1880s-90s (the owner's picture of 2026-12-23, 1248 x 832). Narrow plots take the three middle bays ---- */
function argine(f,W,D){const three=W<25.5,a0=three?299:88,a1=three?948:1161,SX=W/(a1-a0),SY=rr(.0285,.0315),P=Pic('pic_grey',1248,832,(a0+a1)/2,811,SY,SX),{flat,block,hole,patch,X,Y}=P,tint=[[1,1,1],[1,.94,.84],[.93,.96,1],[1,.90,.80]][rnd()*4|0],v0=vN(),n=f.az,tg=V3(-n.z,0,n.x),q3=K.q3,UP=V3(0,1,0);
 const blk=(a,b,c,d,z1,z0=0)=>{a=Math.max(a,a0);b=Math.min(b,a1);if(b>a)block(a,b,c,d,z0,z1,{col:tint})},ends=[213,1036],bays=[213,438.5,624,808,1035].filter(c=>c>a0&&c<a1),ops=[];
 for(const c of bays){const e=c<300||c>950,m=c===624;ops.push([c-18.5,c+18.5,125,173,1],[c-21.5,c+21.5,232,m||e?306:291,0],e?[c-21.5,c+21.5,357,409,0]:[c-18.5,c+18.5,360,409,1],[c-21.5,c+21.5,469,m||e?525:530,0],[c-18.5,c+18.5,598,645,1]);if(e)ops.push([c<300?174:995,c<300?253:1076,702,809,2])}
 const ys=[...new Set([78,811,...ops.flatMap(q=>[q[2],q[3]])])].sort((p,q)=>p-q);for(let j=0;j<ys.length-1;j++){const m=(ys[j]+ys[j+1])/2,cut=ops.filter(q=>m>q[2]&&m<q[3]).sort((p,q)=>p[0]-q[0]);let x=a0;for(const q of cut){if(q[0]>x)flat(x,q[0],ys[j],ys[j+1],0,null,tint);x=q[1]}flat(x,a1,ys[j],ys[j+1],0,null,tint)}
 for(const [p,q,r,s,k] of ops){hole(p,q,r,s,0,k===2?.5:.32,tint);if(k===1&&rnd()<.34)glass(f,X(p),X(q),Y(s),Y(r),-.29,true);if(k===2&&rnd()<.6){const z=-.47,c=f.w((X(p)+X(q))/2,0,z),t=Y(r)-.05;quad(CITY,f.w(X(p),.12,z),f.w(X(q),.12,z),f.w(X(q),t,z),f.w(X(p),t,z),n,[0,0,0],[6,1+(rnd()*900|0),1,c.x*tg.x+c.z*tg.z],[2,(X(q)-X(p))/2,rnd()*5|0,t])}}
 /* cornice, string courses, pilasters */
 const cor=(y0,y1,z,o)=>block(a0-o/SX,a1+o/SX,y0,y1,-.4,z,{src:[three?299:95,three?948:1155,y0,y1],col:tint});cor(18,30,.15,0);cor(30,40,1.15,.8);cor(40,52,1.0,.7);cor(52,68,.75,.5);cor(68,78,.35,.2);for(let x=X(a0)+.3;x<X(a1)-.2;x+=.62)f.bx(x-.12,x+.12,Y(66),Y(52),0,.95,[.60*tint[0],.55*tint[1],.47*tint[2]],1);
 for(const [y0,y1,z] of[[95,101,.12],[174,184,.18],[292,301,.12],[316,327,.34],[532,540,.12],[557,569,.36]])blk(a0,a1,y0,y1,z);
 for(const [p,q] of[[90,125],[299,336],[911,948],[1124,1160]]){blk(p,q,101,174,.10);blk(p,q,184,292,.12);blk(p,q,336,532,.13);blk(p,q,582,811,.2)}blk(a0,a1,786,811,.10);
 for(const c of bays){const e=c<300||c>950,m=c===624;for(const g of[-1,1]){blk(c+g*28.5-9.5,c+g*28.5+9.5,121,173,.09);blk(c+g*28.5-9.5,c+g*28.5+9.5,597,646,.09);if(!e)blk(c+g*28.5-9.5,c+g*28.5+9.5,357,409,.09)}blk(c-39,c+39,202,213,.38);blk(c-32,c+32,644,655,.16);
  {const yb=447,H_=m||e?20:22,k=8;for(let i=0;i<k;i++){const x=c-46+92*i/k,x2=c-46+92*(i+1)/k,yy=q=>m||e?yb-H_*Math.sqrt(Math.max(0,1-((q-c)/46)**2)):yb-H_*(1-Math.abs(q-c)/46);patch([X(x),Y(yb),.45,x,yb],[X(x2),Y(yb),.45,x2,yb],[X(x2),Y(yy(x2)),.45,x2,yy(x2)+1],[X(x),Y(yy(x)),.45,x,yy(x)+1],[0,0,1],tint);patch([X(x),Y(yy(x)),.45,x,yy(x)+1],[X(x2),Y(yy(x2)),.45,x2,yy(x2)+1],[X(x2),Y(yy(x2)),0,x2,yy(x2)+4],[X(x),Y(yy(x)),0,x,yy(x)+4],[0,1,0],tint)}patch([X(c-46),Y(yb),0,c-40,yb-2],[X(c+46),Y(yb),0,c+40,yb-2],[X(c+46),Y(yb),.45,c+40,yb-4],[X(c-46),Y(yb),.45,c-40,yb-4],[0,-1,0],[.5,.5,.5]);for(const g of[-1,1])blk(c+g*39-4,c+g*39+4,447,474,.28)}
  if(m||e){const a=c<300?208:c>950?1040:624,w1=c<300?60:c>950?60:56.5;blk(a-w1,a+w1,306,314,1.0);for(const g of[-1,1])blk(a+g*(w1-8)-5,a+g*(w1-8)+5,314,336,.7);
   /* iron rail: bars, as real pieces */{const x0=X(a-w1)+.04,x1=X(a+w1)-.04,y=Y(306),t=Y(279),I=[.05,.05,.055];f.bx(x0,x1,t-.05,t,.93,.98,I,3);f.bx(x0,x1,y+.06,y+.10,.93,.98,I,3);for(let x=x0;x<=x1;x+=.16)f.bx(x-.012,x+.012,y,t,.945,.97,I,3);for(const g of[x0,x1-.03]){f.bx(g,g+.03,t-.05,t,0,.96,I,3);for(let z=.1;z<.95;z+=.17)f.bx(g,g+.03,y,t,z,z+.024,I,3)}}
   const b=c<300?207.5:c>950?1042.5:624,w2=c<300?72:c>950?74:66;blk(b-w2,b+w2,526,553,1.0,.86);for(const g of[-1,1])blk(b+g*(w2-4)-4,b+g*(w2-4)+4,526,553,1.0);blk(b-w2-2,b+w2+2,553,560,1.12);for(const g of[-1,1])blk(b+g*(w2-13)-10,b+g*(w2-13)+10,560,582,.8)}}
 blk(552,696,662,676,.6);blk(562,574,676,714,.4);blk(675,687,676,714,.4);
 const L=[];for(let x=-W/2+3;x<W/2;x+=8)L.push([...f.w(x,3,5.5).toArray(),1.05,.03,900]);
 const wall=[.70*tint[0],.64*tint[1],.55*tint[2]],HH=Y(24);for(const e of[-1,1]){q3(f.w(e*W/2,0,0),f.w(e*W/2,0,-D),f.w(e*W/2,HH,-D),f.w(e*W/2,HH,0),f.ax.clone().multiplyScalar(e),wall,0,1,[0,0,0,HH]);const c=f.w(e*W/2,0,-D/2),g=frame(c.x,c.z,f.ry+e*PI/2);for(let k=1;k<6;k++)for(const x of[-4.6,0,4.6])if(Math.abs(x)<D/2-1.2){const y=k*3.75+1;if(y+2>HH-1)continue;glass(g,x-.6,x+.6,y,y+1.9,.02,rnd()<.2);g.bx(x-.78,x+.78,y-.2,y,0,.16,TRAV,1);for(const s of[-1,1])g.bx(x+s*.92-.3,x+s*.92+.3,y,y+1.9,0,.05,[.10,.09,.09],12)}}
 q3(f.w(-W/2,HH,0),f.w(W/2,HH,0),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),UP,[.22,.20,.18],2);q3(f.w(-W/2,0,-D),f.w(W/2,0,-D),f.w(W/2,HH,-D),f.w(-W/2,HH,-D),n.clone().negate(),wall,0,1,[0,0,0,HH]);for(let k=0;k<3;k++)f.bx(rr(-W/2+1,W/2-3),rr(-W/2+3,W/2),HH,HH+rr(1,2.6),-D+2,-D+5,wall.map(c=>c*.8),1);
 bake(v0,L,true,.5,.035);P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,true,.5,.035,{cell:200});const e0=f.w(-W/2,0,.2),e1=f.w(W/2,0,.2);aoLine(e0.x,e0.z,e1.x,e1.z,1.6,.5)}
/* ---- the enclosure of the Ara Pacis, 11.6 x 10.6 m, 6.3 m high with its plinth (measures: AJA 2009, Strazzulla); pictures: tools/roma/pics/pacis.py ---- */
function pacis(f,cx,cz,y0,L){const A=11.63/2,B=10.63/2,S=10.2/2048,P=Pic('pic_pacis',2048,1024,0,0,S),{patch}=P,o=1.55/330;
 const side=(k,hw,dist,door)=>{const s=[0,1,0,-1][k],c=[1,0,-1,0][k],pt=(u,y,px,py,d=0)=>[cx+s*(dist+d)+c*u,y0+y,cz+c*(dist+d)-s*u,px,py],nr=[s,0,c],F=(u0,u1,y,Y1,x0,x1,p0,p1,d=0,col)=>patch(pt(u0,y,x0,p1,d),pt(u1,y,x1,p1,d),pt(u1,Y1,x1,p0,d),pt(u0,Y1,x0,p0,d),nr,col),
  led=(u0,u1,y,Y1,d)=>{F(u0,u1,y,Y1,1040,2030,810,850,d);patch(pt(u0,Y1,1040,860,d),pt(u1,Y1,2030,860,d),pt(u1,Y1,2030,900),pt(u0,Y1,1040,900),[0,1,0]);patch(pt(u0,y,1040,860),pt(u1,y,2030,860),pt(u1,y,2030,900,d),pt(u0,y,1040,900,d),[0,-1,0],[.5,.5,.5])};
  F(-hw,hw,0,.45,1040,2030,810,1010,.12);const e=hw-.62,Z=door?[[-e,-1.8],[1.8,e]]:[[-e,e]];
  for(const [a,b] of Z){const w=b-a,m=door?(a<0?300:1748):1024,h=door?w/S/2*.72:1010;F(a,b,.45,2.38,m-h,m+h,4,398);led(a,b,2.38,2.44,.07);F(a,b,2.44,2.78,0,2048*w/10.2,402,468,.02);led(a,b,2.78,2.84,.07);const q=door?(a<0?300:1500):0,l=w/o;F(a,b,2.84,4.40,door?q:10,door?q+l:Math.min(2040,10+l),472,798)}
  for(const g of[-1,1]){const u0=g<0?-hw:e,u1=g<0?-e:hw,p=(u,y,px,py)=>pt(u,y,px,py,.07);patch(p(u0,.45,1000,1016),p(u1,.45,1000,808),p(u1,4.4,10,808),p(u0,4.4,10,1016),nr);const ui=g<0?u1:u0;patch(pt(ui,.45,1300,900),pt(ui,.45,1310,900,.07),pt(ui,4.4,1310,1000,.07),pt(ui,4.4,1300,1000),[-g*c,0,g*s],[.7,.7,.7])}
  led(-hw-.12,hw+.12,4.4,4.75,.12);F(-hw,hw,4.75,5.75,1040,2030,830,1000,.02);led(-hw-.3,hw+.3,5.75,6.0,.30);
  /* inside of the wall and its top */const it=.5;F(-hw+it,hw-it,.45,6,1040,2030,810,1000,-it);patch(pt(-hw,6,1040,820),pt(hw,6,2030,820),pt(hw-it,6,2000,900,-it),pt(-hw+it,6,1060,900,-it),[0,1,0]);
  if(door)for(const g of[-1.8,1.8])patch(pt(g,.45,1100,1000),pt(g,.45,1200,1000,-it),pt(g,6,1200,820,-it),pt(g,6,1100,820),[g<0?c:-c,0,g<0?-s:s],[.8,.8,.8]);if(door)F(-1.8,1.8,4.4,6,1100,1500,820,1000)};
 side(0,A,B,false);side(1,B,A,true);side(2,A,B,false);side(3,B,A,true);
 P.put(f.w(0,0,0).x,f.w(0,0,0).z,f.ry,L,false,1,.10,{cell:200})}
return {church,gate,umberto,front30,argine,pacis}};
