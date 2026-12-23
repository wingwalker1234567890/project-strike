/* Rome, rainy night: stages 2-4 (2026-12-22). Stage 1 (Corso to the Vittoriano) stays in index.html exactly as the owner approved it.
   Each stage is a page of its own (?s=2..4), so a phone only ever holds one stage in memory. x = east, z = south, metres. */
window.ROMA_CFG={
1:{name:'人民广场—科尔索大道',end:'祖国祭坛',join:[0,9],start:[0,-250],fin:[14,1080],cards:[[0,-246,'人民广场','Piazza del Popolo'],[2,300,'马可·奥勒留纪念柱','Colonna di Marco Aurelio'],[14,985,'祖国祭坛','Altare della Patria']]},
/* (2026-12-22) owner: no need to drive through the landmarks, but the road must face them. So every one stands at the end of a straight. */
/* 2: down the Fori straight at the Colosseum, a wide sweep round its tall side, head on through the Arch of Constantine, the Circus Maximus */
2:{name:'帝国大道',end:'马西莫竞技场',join:[1,31],
 cp:[[60,1508,10],[120,1510,11],[200,1515,12],[330,1528,12],[500,1562,12],[650,1595,11],[760,1619,10],[812,1622,9],[850,1598,8.5],[886,1571,9],[926,1553,9],[965,1548,9],[1028,1563,9],[1074,1604,9],[1091,1660,9],[1074,1716,9],[1028,1756,9],
  [970,1773,8],[915,1778,6],[872,1779,3.1],[848,1779,3.1],[812,1783,6],[780,1801,8],[757,1840,9],[748,1890,10],[733,1960,10],[700,2028,10],[640,2074,11],[560,2091,11],[400,2092,11],[250,2090,11],[180,2088,11]],
 start:[118,1510],fin:[250,2090],cards:[[150,1511,'图拉真纪念柱','Colonna Traiana'],[560,1575,'斗兽场','Colosseo'],[1010,1763,'君士坦丁凯旋门','Arco di Costantino'],[735,1955,'马西莫竞技场','Circo Massimo']],
 hero:[[965,1660,330,.82],[860,1779,120,.82]],open:[[965,1660,125]],openR:[[0,1380,870,1960],[60,1880,1120,2300],[800,1520,1130,1830]]},
/* 3: old town: a street that ends at the Trevi facade, another that ends at the porch of the Pantheon, Piazza Navona */
3:{name:'老城技巧段',end:'纳沃纳广场',
 cp:[[-170,1470,8],[-170,1420,8],[-185,1300,7],[-222,1200,7],[-258,1115,6.5],[-274,1040,6],[-275,960,6],[-275,908,6],[-276.5,889,7],[-284,870,8.5],[-296.5,851,8.5],[-306,834,7.5],[-309.5,816,6.5],[-310.5,798,6.5],[-314,780,6.5],[-324,765,7],[-341,756.5,7],[-364,755,6.5],[-396,763,6.5],[-430,779,6.5],[-468,794,6.5],[-505,800,6.5],[-560,800,6.5],[-580,799,8],[-598,791,8.5],[-609,774,7],[-614,755,7],[-625,736,7],[-647,725,7],
  [-687,721,8],[-745,728,8],[-795,731,7.5],[-829,741,7],[-846,760,6.5],[-856,790,7],[-855,816,7],[-841,841,7],[-825,862,6.5],[-821,885,6],[-826,910,6.5],[-842,930,7],[-855,950,7],[-855,972,7],[-845,995,6.5],[-840,1016,6.5],[-840,1045,8],[-862,1085,8]],
 pit:1,start:[-170,1430],fin:[-840,1035],cards:[[-24,1694,'马塞勒斯剧场','Teatro di Marcello'],[-270,1060,'许愿池','Fontana di Trevi'],[-455,814,'万神殿','Pantheon'],[-775,730,'纳沃纳广场','Piazza Navona']],
 /* squares, closed in by buildings: [x0,z0,x1,z1] */
 sq:[[-303,811,-247,888],[-629,772,-570,830],[-868,756,-812,1006]],
 open:[[-275,835,20]],openR:[[-303,790,-247,888],[-660,772,-570,830],[-868,756,-812,1006]],
 /* camera: [x, z, from, lens]: within 'from' metres and heading for it, the lens lengthens and the camera drops back and down */
 hero:[[-275,811,170,.82],[-631,800,150,.82],[-860,885,110,.84]]},
/* 4: along the Tiber, over Ponte Sant'Angelo straight at the castle, then the whole length of Via della Conciliazione facing St Peter's and into the square */
4:{name:'台伯河到圣彼得',end:'圣彼得广场',
 cp:[[-966,1560,8],[-962,1620,8],[-972,1750,8],[-968,1950,8],[-958,2150,8],[-952,2220,8],[-938,2272,8],[-929,2305,8],[-932,2332,7.4],[-948,2347,6.6],[-972,2350,5.4],[-1018,2350,4.8],[-1055,2350,4.8],[-1100,2350,4.8],[-1125,2354,6],[-1146,2371,7.5],[-1155,2400,8],[-1156,2440,8],[-1167,2480,8],[-1197,2509,8],[-1245,2520,9],
  [-1350,2520,10],[-1550,2520,10],[-1750,2520,10],[-1880,2520,9],[-1935,2518,8],[-1965,2508,8],[-2000,2503,8],[-2035,2509,8],[-2060,2517,8],[-2082,2519,8],[-2092,2520,8]],
 start:[-962,1600],fin:[-2064,2518],cards:[[-960,2130,"圣天使桥与城堡","Castel Sant'Angelo"],[-1290,2520,'圣彼得大教堂','Basilica di San Pietro'],[-1890,2520,'圣彼得广场','Piazza San Pietro']],
 sq:[[-980,2296,-906,2376],[-2116,2385,-1888,2655]],hero:[[-1236,2350,240,.82],[-2163,2520,560,.80]],open:[[-2000,2520,146]],openR:[[-1128,1400,-978,2750],[-1300,2262,-1100,2446],[-2420,2380,-2100,2660]],
 river:[-1108,-984]}
};
/* the roads between the stages (2026-12-22): [x, z, half width], with a tunnel from 'in' to 'out'. Real gaps, simplified: past the Vittoriano to the Fori;
   from the Circus by the Theatre of Marcellus into the old town; from Piazza Navona down to the river. The tunnels themselves are inventions. */
window.ROMA_JOIN={
1:{cp:[[17,1092,9],[34,1122,8.5],[52,1152,7.5],[57,1178,6.4],[63,1194,5.7],[76,1204,5.7],[95,1206.5,6],[122,1208,6.4],[145,1218,6.4],[156,1238,6.4],[158,1256,6.4],[155,1290,6.4],[130,1340,6.4],[95,1378,6.4],[64,1418,6.4],[54,1456,6.4],[62,1488,8],[86,1505,10]],in:[158,1256],out:[54,1456]},
2:{cp:[[152,2084,8],[135,2067,7],[127,2040,6.4],[126,2005,6.4],[119,1945,6.4],[90,1884,6.4],[42,1832,6.4],[8,1784,6.4],[-4,1738,6.4],[-22,1698,7],[-56,1652,7.5],[-92,1606,7.5],[-126,1558,7.5],[-154,1510,8]],in:[126,2005],out:[-4,1738]},
3:{cp:[[-883,1124,7],[-897,1162,6.4],[-906,1225,6.4],[-934,1282,6.4],[-950,1330,6.4],[-942,1382,6.4],[-945,1436,6.4],[-957,1492,7],[-965,1530,8]],in:[-897,1162],out:[-945,1436]}};
window.ROMA_BUILD=function(A){
const {basinMat,airMat,LMD,SG,C,V3,CITY,quad,tri,box,addGeo,putGeo,loft,sculpt,palazzo2,figure,LAMPS,P,T,NM,HW,N,STEP,SW,rnd,rr,aoLine,aoBlob,flush,M4,SPH,CYL,CONE,BOXG,clamp,THREE,slabMat,scene,lampPost,halo,frontage,HDR,inTun,TA,TB,I0,I1,lmSwap,lmPut,lmOn,bollard,treePine,treeCypress,treePlane,card,ff}=A;
const PI=Math.PI,TAU=PI*2,UP=V3(0,1,0);
const TRAV=[.76,.70,.58],MAR=[.86,.84,.80],BRICK=[.46,.29,.20],GRAN=[.44,.40,.38],IRON=[.06,.06,.065],BRONZE=[.30,.26,.17],DARK=[.05,.045,.04],TILE=[.36,.17,.10],LEAF=[.075,.12,.045],PINE=[.05,.095,.04],GRASS=[.085,.125,.05],LEAD=[.30,.33,.35];
/* ---------- floodlight worked out per corner while building (no cost per frame, so any number of floods) ----------
   sign of inf.w: + ivory light, - amber light */
const sh=(c,a,b)=>{const k=rr(a,b);return c.map(v=>v*k)};
const vN=()=>CITY.pos.length/3;
let REC=null;   // while a hand-built landmark is run only for its lights
function bake(v0,L,amber,gain=1,amb=.03,sel){if(REC){REC.push({L,amber,gain,amb,sel});return}const p=CITY.pos,n=CITY.nrm,F=CITY.inf,e=vN();
 for(let v=v0;v<e;v++){const k=Math.round(F[v*4]),z=F[v*4+2];if(!(k===1||k===2||k===9||k===15||k===0&&z<1.5||k===4&&z<3.5))continue;if(sel&&!sel(p[v*3],p[v*3+1],p[v*3+2]))continue;let f=0;
  for(const l of L){const dx=l[0]-p[v*3],dy=l[1]-p[v*3+1],dz=l[2]-p[v*3+2],d2=dx*dx+dy*dy+dz*dz+.01,r=l[4]||.02;if(d2>(l[5]||16000))continue;const nl=(dx*n[v*3]+dy*n[v*3+1]+dz*n[v*3+2])/Math.sqrt(d2);if(nl>0)f+=Math.min(l[3]/(1+d2*r),1.6)*nl}
  f=(f*gain+amb);f=f/(1+.4*f);F[v*4+3]=(amber?-1:1)*Math.min(1.45,f*.75)}}
function resize(v0,x,z,kx,ky=kx,kz=kx){const p=CITY.pos,F=CITY.inf,G=CITY.inf2,n=CITY.nrm,e=vN();for(let v=v0;v<e;v++){p[v*3]=x+(p[v*3]-x)*kx;p[v*3+1]*=ky;p[v*3+2]=z+(p[v*3+2]-z)*kz;
  if(Math.round(F[v*4])===4&&F[v*4+2]>3.5&&F[v*4+2]<9.5){const tx=-n[v*3+2],tz=n[v*3],c=x*tx+z*tz,k=Math.abs(tx)>.7?kx:kz;G[v*4]=c+(G[v*4]-c)*k;G[v*4+1]*=k;G[v*4+2]*=ky;G[v*4+3]*=ky}
  if(Math.round(F[v*4])===11){const tx=-n[v*3+2],tz=n[v*3],c=x*tx+z*tz,k=Math.abs(tx)>.7?kx:kz;F[v*4+2]=c+(F[v*4+2]-c)*k;F[v*4+3]*=ky;G[v*4]*=k;G[v*4+1]*=ky}}}
/* sizes of what was built, for the comparison with the real ones (tools/roma/sizes.cjs) */
const SIZE=window.__sizes={};const size=(name,v0)=>{const p=CITY.pos,b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=vN();for(let i=v0*3;i<e*3;i++){const q=i%3;if(p[i]<b[q])b[q]=p[i];if(p[i]>b[q+3])b[q+3]=p[i]}const o=SIZE[name];if(o)for(let q=0;q<3;q++){b[q]=Math.min(b[q],o[q]);b[q+3]=Math.max(b[q+3],o[q+3])}SIZE[name]=b};
/* quad with its normal turned towards ref */
function q3(a,b,c,d,ref,col,k,z=0,i2=[0,0,1,0]){const n=b.clone().sub(a).cross(d.clone().sub(a));if(n.lengthSq()<1e-9)n.copy(c).sub(a).cross(d.clone().sub(a));n.normalize();if(n.dot(ref)<0)n.negate();quad(CITY,a,b,c,d,n,col,[k,0,z,0],i2)}
/* local frame: lx along ax, lz along az (lz points out of the front of a building) */
function frame(ox,oz,ry){const c=Math.cos(ry),s=Math.sin(ry),ax=V3(c,0,-s),az=V3(s,0,c);
 const w=(x,y,z)=>V3(ox+ax.x*x+az.x*z,y,oz+ax.z*x+az.z*z);
 const f={ax,az,ry,w,
  bx(x0,x1,y0,y1,z0,z1,col=MAR,k=4,r=0,dy=0){const n=Math.max(1,dy?Math.ceil((y1-y0)/dy):1);for(let i=0;i<n;i++){const a=y0+(y1-y0)*i/n,b=y0+(y1-y0)*(i+1)/n;box(CITY,w((x0+x1)/2,0,(z0+z1)/2),ax,Math.abs(x1-x0)/2,Math.abs(z1-z0)/2,a,b,col,[k,0,r,0],[0,0,1,0],i<n-1?{top:1}:{})}
   if(y0>1.5)q3(w(x0,y0,z0),w(x1,y0,z0),w(x1,y0,z1),w(x0,y0,z1),V3(0,-1,0),col.map(c=>c*.7),k,r)},
  column(x,z,y0,h,r,col=MAR,o={}){const [X,,Z]=w(x,0,z).toArray(),n=o.n||12,b=r*.45;
   if(!o.nobase){box(CITY,V3(X,0,Z),ax,r*1.35,r*1.35,y0,y0+b,col,[4,0,0,0]);loft(X,Z,[[y0+b,r*1.28],[y0+b*1.8,r*1.28],[y0+b*2.2,r]],n,col)}
   const y1=y0+h,ch=o.cap===0?0:r*2.1;loft(X,Z,[[y0+(o.nobase?0:b*2.2),r],[y0+h*.4,r*.98],[y1-ch,r*.86]],o.fl?0:n,col,4,o.fl||0);
   if(ch){loft(X,Z,[[y1-ch,r*.86],[y1-ch*.9,r*1.02],[y1-ch*.8,r*.92],[y1-ch*.55,r*1.12],[y1-ch*.35,r*1.08],[y1-r*.3,r*1.38]],n,col.map((c,i)=>c*.9));box(CITY,V3(X,0,Z),ax,r*1.45,r*1.45,y1-r*.3,y1,col,[4,0,0,0])}},
  prism(x0,x1,y,h,z0,z1,col=MAR,k=4){const m=(x0+x1)/2,a0=w(x0,y,z1),b0=w(x1,y,z1),c0=w(m,y+h,z1),a1=w(x0,y,z0),b1=w(x1,y,z0),c1=w(m,y+h,z0);
   tri(CITY,a0,b0,c0,az,col,[k,0,0,0],[0,0,1,0]);tri(CITY,a1,b1,c1,az.clone().negate(),col,[k,0,0,0],[0,0,1,0]);q3(a0,c0,c1,a1,UP,TILE,2);q3(b0,c0,c1,b1,UP,TILE,2);
   for(const [p,q] of[[a0,c0],[c0,b0]]){const e=.5,o=az.clone().multiplyScalar(.45),d=V3(0,e,0);q3(p.clone().add(o),q.clone().add(o),q.clone().add(o).sub(d),p.clone().add(o).sub(d),az,col.map(c=>c*1.05),k);q3(p,q,q.clone().add(o),p.clone().add(o),UP,col,k);q3(p.clone().sub(d),q.clone().sub(d),q.clone().add(o).sub(d),p.clone().add(o).sub(d),V3(0,-1,0),col.map(c=>c*.7),k)}},
  map:(x0,wd)=>(s,d)=>w(x0+s*wd,0,d)};return f}
/* a wall of arches. map(s,d): s in bays, d metres out of the wall. o: open (share of the bay), top (crown of the arch), dep, sill, half columns, back wall */
function arcade(map,nB,y0,y1,o){const col=o.col||TRAV,k=o.k==null?1:o.k,dep=o.dep||2,wO=o.open||.62,r0=.5-wO/2,r1=.5+wO/2,nA=o.nA||8,at=(s,y,d)=>{const p=map(s,d);p.y=y;return p},r2=o.r==null?0:o.r;
 for(let b=0;b<nB;b++){if(o.skip&&o.skip(b))continue;const S=s=>b+s,bw=map(b,0).distanceTo(map(b+1,0)),rad=wO*bw/2,crown=o.top||y1-.8,sp=crown-rad*(o.flat||1),yb=y0+(o.sill||0);
  const N0=map(b+.5,1).sub(map(b+.5,0)),T0=map(b+1,0).sub(map(b,0)).normalize(),I2=[0,0,1,0];
  const Q=(a,b_,c,d,n,cl=col,kk=k,zz=r2)=>quad(CITY,a,b_,c,d,n,cl,[kk,0,zz,0],I2);
  const mid=(y0+y1)/2;
  for(const [s0,s1] of[[0,r0],[r1,1]]){Q(at(S(s0),y0,0),at(S(s1),y0,0),at(S(s1),mid,0),at(S(s0),mid,0),N0);Q(at(S(s0),mid,0),at(S(s1),mid,0),at(S(s1),y1,0),at(S(s0),y1,0),N0)}
  if(o.sill)Q(at(S(r0),y0,0),at(S(r1),y0,0),at(S(r1),yb,0),at(S(r0),yb,0),N0),Q(at(S(r0),yb,0),at(S(r1),yb,0),at(S(r1),yb,-dep),at(S(r0),yb,-dep),UP);
  Q(at(S(r0),yb,0),at(S(r0),yb,-dep),at(S(r0),sp,-dep),at(S(r0),sp,0),T0);Q(at(S(r1),yb,0),at(S(r1),yb,-dep),at(S(r1),sp,-dep),at(S(r1),sp,0),T0.clone().negate());
  let ps=r0,py=sp;for(let j=1;j<=nA;j++){const a=PI*(1-j/nA),cs=.5+Math.cos(a)*wO/2,cy=sp+Math.sin(a)*(crown-sp);
   Q(at(S(ps),py,0),at(S(cs),cy,0),at(S(cs),y1,0),at(S(ps),y1,0),N0);const am=PI*(1-(j-.5)/nA);Q(at(S(ps),py,0),at(S(cs),cy,0),at(S(cs),cy,-dep),at(S(ps),py,-dep),V3(-T0.x*Math.cos(am),-Math.sin(am),-T0.z*Math.cos(am)));
   if(o.ring){const q=1+o.ring/rad,os=.5+(ps-.5)*q,oy=sp+(py-sp)*q,ns=.5+(cs-.5)*q,ny=sp+(cy-sp)*q;Q(at(S(ps),py,.12),at(S(cs),cy,.12),at(S(ns),ny,.12),at(S(os),oy,.12),N0,col.map(c=>c*1.06))}ps=cs;py=cy}
  if(o.back!==0)Q(at(S(0),y0,-dep),at(S(1),y0,-dep),at(S(1),y1,-dep),at(S(0),y1,-dep),N0,(o.backCol||col).map(c=>c*(o.back||.7)));
  if(o.half){const h=o.half,c=map(b,0),u=[[-.5,0],[-.35,.8],[0,1],[.35,.8],[.5,0]];for(let j=0;j<4;j++){const p=(q,y)=>{const e=map(b+q[0]*h*2/bw,q[1]*h);e.y=y;return e};const n=N0.clone().multiplyScalar(u[j][1]+u[j+1][1]).addScaledVector(T0,(u[j][0]+u[j+1][0])*1.6).normalize();Q(p(u[j],y0+.4),p(u[j+1],y0+.4),p(u[j+1],y1-.2),p(u[j],y1-.2),n)}
   const e0=map(b-h*.7/bw,0),e1=map(b+h*.7/bw,0);box(CITY,e0.clone().lerp(e1,.5).addScaledVector(N0,h*.55),T0,h*.78,h*.62,y0,y0+.5,col,[k,0,r2,0]);box(CITY,e0.clone().lerp(e1,.5).addScaledVector(N0,h*.55),T0,h*.8,h*.64,y1-.75,y1,col,[k,0,r2,0])}}}
/* mouldings along a mapped wall */
function band(map,nB,y0,y1,d0,d1,col=TRAV,k=1,skip,r=0){for(let b=0;b<nB;b++){if(skip&&skip(b))continue;const at=(s,y,d)=>{const p=map(b+s,d);p.y=y;return p},N0=map(b+.5,1).sub(map(b+.5,0));
 q3(at(0,y0,d1),at(1,y0,d1),at(1,y1,d1),at(0,y1,d1),N0,col,k,r);q3(at(0,y1,d0),at(1,y1,d0),at(1,y1,d1),at(0,y1,d1),UP,col,k,r);q3(at(0,y0,d0),at(1,y0,d0),at(1,y0,d1),at(0,y0,d1),V3(0,-1,0),col.map(c=>c*.7),k,r)}}
/* the owner's relief pictures on a flat piece; i = picture */
function relief(f,x0,x1,y0,y1,z,i){const n=f.az,t=V3(-n.z,0,n.x),a=f.w(x0,0,z),b=f.w(x1,0,z),u=Math.min(a.x*t.x+a.z*t.z,b.x*t.x+b.z*t.z);quad(CITY,f.w(x0,y0,z),f.w(x1,y0,z),f.w(x1,y1,z),f.w(x0,y1,z),n,MAR,[4,0,4+i,0],[u,x1-x0,y0,y1-y0])}
function letters(f,x0,x1,y0,y1,z,lines,col='#2a2016'){const W=1024,H=Math.max(64,Math.round(W*(y1-y0)/(x1-x0))),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),lh=H/lines.length;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';
 lines.forEach((t,i)=>{let q=lh*.86;g.font='600 '+q+'px "Times New Roman",Times,serif';const w=g.measureText(t).width;if(w>W*.98){g.save();g.translate(W/2,lh*(i+.52));g.scale(W*.98/w,1);g.fillText(t,0,0);g.restore()}else g.fillText(t,W/2,lh*(i+.52))});
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,y1-y0),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));const q=f.w((x0+x1)/2,(y0+y1)/2,z);m.position.copy(q);m.rotation.y=f.ry;m.renderOrder=2;scene.add(m)}
/* light under the water: turquoise, moving */
function glowWater(x0,x1,z0,z1,y,k=1){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);g.globalCompositeOperation='lighter';
 for(let i=0;i<70;i++){const x=rnd()*256,y_=rnd()*256,r=rr(14,40);for(const a of[-256,0,256])for(const b of[-256,0,256]){g.strokeStyle='rgba(40,190,185,.16)';g.lineWidth=rr(1.5,4);g.beginPath();g.ellipse(x+a,y_+b,r,r*rr(.6,1),i,0,7);g.stroke()}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x1-x0)/9,(z1-z0)/9);for(const [q,o] of[[0,.22*k],[1,.34*k]]){const M=new THREE.MeshBasicMaterial({color:q?0xffffff:0x0b7f86,map:q?t:null,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),M);m.rotation.x=-PI/2;m.position.set((x0+x1)/2,y+q*.01,(z0+z1)/2);m.renderOrder=3;if(q)m.onBeforeRender=()=>{const T=performance.now()/1000;t.offset.set(Math.sin(T*.31)*.12+T*.012,Math.cos(T*.27)*.1)};scene.add(m)}}
/* passers-by in the rain, 1.65-1.8 m, most under umbrellas: they give the eye a measure */
const CROWD=window.__crowd||(window.__crowd=[]);
function person(x,z,yaw=rnd()*6){const h=rr(.95,1.04),c=[[.05,.06,.09],[.10,.05,.05],[.12,.10,.07],[.04,.07,.07],[.16,.15,.14]][rnd()*5|0],u=[[.45,.05,.05],[.05,.06,.08],[.07,.13,.30],[.42,.30,.05],[.10,.10,.11]][rnd()*5|0],s=Math.sin(yaw),k=Math.cos(yaw);
 if(lmOn()){ /* (2026-12-23) owner: the made-up people look fake: take the ones of the other scenes. One of twelve poses of the shooting game's street people; one mesh a stage (crowdPut) */
  CROWD.push([x,z,yaw,h,(x*7.31+z*3.17+1e4|0)%12]);if(rnd()<.8){const X=x+s*.10+k*.16,Z=z+k*.10-s*.16,r=.54,y0=1.98*h,pr=[];putGeo(CYL,X,y0-.42,Z,0,.011,.95,.011,IRON,3);for(let j=0;j<=5;j++){const a=j/5*1.12;pr.push([y0-.02+.30*(Math.cos(a)-Math.cos(1.12))/(1-Math.cos(1.12)),Math.max(.012,r*Math.sin(a)/Math.sin(1.12))])}loft(X,Z,pr.reverse(),8,u.map(v=>v*.8),3);putGeo(CYL,X,y0+.31,Z,0,.012,.09,.012,IRON,3)}aoBlob(x,z,.5,.6);return}
 for(const e of[-1,1])putGeo(CYL,x+k*e*.09,.42*h,z-s*e*.09,yaw,.075,.84*h,.075,[.04,.04,.05],3);loft(x,z,[[.62*h,.24],[1.0*h,.19],[1.38*h,.23],[1.48*h,.10],[1.52*h,.06]],8,c,3);putGeo(SPH,x,1.62*h,z,yaw,.10,.13,.11,[.42,.27,.20],3);
 if(rnd()<.8){const X=x+s*.12,Z=z+k*.12;putGeo(CYL,X,1.6,Z,0,.012,1.1,.012,IRON,3);loft(X,Z,[[1.93,.62],[2.04,.50],[2.13,.28],[2.17,.02]],10,u,3)}aoBlob(x,z,.5,.6)}
/* sheets of falling water [x, half width, z, top, spread] and the lit spray hanging over the pool */
function falls(list,x0,x1,z){const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');for(let i=0;i<150;i++){const x=rnd()*128,y=rnd()*256,h=rr(40,150);g.fillStyle=`rgba(225,245,250,${rr(.05,.3)})`;for(const o of[-256,0])g.fillRect(x,y+o,rr(1,4),h)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;const M=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.85,color:0xcfe8ea,depthWrite:false,side:2}),pos=[],uv=[],ix=[];
 for(const [x,w,zz,h,sp] of list){const b=pos.length/3;for(let i=0;i<=6;i++){const k=i/6;for(const e of[-1,1]){pos.push(x+e*w*(1+k*.12),h*(1-k*k)+.08,zz+sp*k*.8);uv.push(e*w*.35+x,-k*h*.3)}if(i)ix.push(b+i*2-2,b+i*2-1,b+i*2,b+i*2-1,b+i*2+1,b+i*2)}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);const m=new THREE.Mesh(G,M);m.renderOrder=4;m.onBeforeRender=()=>{t.offset.y=(performance.now()/1000*.9)%1};scene.add(m);
 const d=document.createElement('canvas');d.width=64;d.height=64;const q=d.getContext('2d'),im=q.createImageData(64,64);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const k=Math.pow(y/63,2.2)*Math.min(1,x/10,(63-x)/10);im.data.set([24*k,150*k,150*k,255],(y*64+x)*4)}q.putImageData(im,0,0);
 for(const [zz,hh,o] of[[z,7,.30],[z+6,3.4,.26]]){const s_=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,hh),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(d),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:o}));s_.position.set((x0+x1)/2,hh/2,zz);s_.renderOrder=5;scene.add(s_)}}
function glass(f,x0,x1,y0,y1,z,lit){const n=f.az,t=V3(-n.z,0,n.x),a=f.w(x0,0,z),b=f.w(x1,0,z),u=Math.min(a.x*t.x+a.z*t.z,b.x*t.x+b.z*t.z);quad(CITY,f.w(x0,y0,z),f.w(x1,y0,z),f.w(x1,y1,z),f.w(x0,y1,z),n,[0,0,0],[11,1+(rnd()*900|0),u,y0],[x1-x0,y1-y0,lit?1:0,0])}
function dome(x,z,y,r,h,col=LEAD,k=2,ribs=0,n=32){const pr=[];for(let j=0;j<=10;j++){const a=j/10*PI/2;pr.push([y+Math.sin(a)*h,Math.max(.15,Math.cos(a)*r)])}loft(x,z,pr,n,col,k);
 for(let j=0;j<ribs;j++){const a=j/ribs*TAU;for(let i=0;i<9;i++){const e=(q)=>V3(x+Math.sin(a)*pr[q][1]*1.01,pr[q][0],z+Math.cos(a)*pr[q][1]*1.01),p=e(i),q=e(i+1),d=q.clone().sub(p),l=d.length();d.normalize();const s=V3(Math.cos(a),0,-Math.sin(a));addGeo(CITY,BOXG,M4().makeBasis(d,s.clone().cross(d),s).scale(V3(l,.5,.7)).setPosition((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2),col.map(c=>c*1.35),[k,0,0,0])}}}
function obelisk(x,z,y,h,b,col=[.58,.36,.28]){box(CITY,V3(x,0,z),V3(1,0,0),b*1.7,b*1.7,y,y+b*.8,TRAV,[1,0,0,0]);box(CITY,V3(x,0,z),V3(1,0,0),b*1.15,b*1.15,y+b*.8,y+b*3.2,MAR,[4,0,0,0]);
 const y0=y+b*3.2,s2=Math.SQRT2;const R=(yy,r)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([a,c])=>V3(x+a*r,yy,z+c*r)),lv=[];for(let j=0;j<=5;j++)lv.push(R(y0+h*j/5,b*.78*(1-.32*j/5)));lv.push(R(y0+h+b*1.3,.02));
 for(let j=0;j<6;j++)for(let e=0;e<4;e++){const a=lv[j][e],c=lv[j][(e+1)%4],d=lv[j+1][(e+1)%4],g=lv[j+1][e],o=a.clone().add(c).multiplyScalar(.5).sub(V3(x,a.y,z));q3(a,c,d,g,o,col,1)}
 putGeo(SPH,x,y0+h+b*1.7,z,0,b*.28,b*.28,b*.28,BRONZE,3)}
/* ---------- trees ---------- */
const ROCK=new THREE.IcosahedronGeometry(1,0);
const ICO=new THREE.IcosahedronGeometry(1,1);
function blob(x,y,z,sx,sy,sz,col){putGeo(ICO,x,y,z,rnd()*6,sx,sy,sz,sh(col,.75,1.25),2,rr(-.2,.2),rr(-.2,.2))}
const TR=[.20,.13,.085];
function pine(x,z,h=rr(14,20)){treePine(x,z,h)}
function cypress(x,z,h=rr(11,17)){treeCypress(x,z,h)}
function plane(x,z){treePlane(x,z,rr(17,21))}
function lawn(x0,x1,z0,z1,y=.03,col=GRASS){const S=10,PR_=[];for(let x=x0;x<x1;x+=S)for(let z=z0;z<z1;z+=S){const X=Math.min(x1,x+S),Z=Math.min(z1,z+S);
 const sub=(a,b,c,d,n)=>{if(nearRoad((a+b)/2,(c+d)/2,SW+1+(b-a)*.72)){if(n){const m=(a+b)/2,k=(c+d)/2;sub(a,m,c,k,n-1);sub(m,b,c,k,n-1);sub(a,m,k,d,n-1);sub(m,b,k,d,n-1)}return}PR_.push(V3(a,y,c),V3(b,y,c),V3(b,y,d),V3(a,y,c),V3(b,y,d),V3(a,y,d))};sub(x,X,z,Z,2)}A.turf('_prato'+(prN++),PR_,[{L:[],amber:false,gain:1,amb:.16}])}let prN=0;
/* ---------- where the road is ---------- */
const GR=new Map();for(let i=0;i<N;i+=2){const k=Math.floor(P[i].x/40)+','+Math.floor(P[i].z/40);if(!GR.has(k))GR.set(k,[]);GR.get(k).push(i)}
function nearRoad(x,z,m){const cx=Math.floor(x/40),cz=Math.floor(z/40);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=GR.get((cx+a)+','+(cz+b));if(l)for(const i of l)if(Math.hypot(P[i].x-x,P[i].z-z)<HW[i]+m)return true}return false}
const isOpen=(x,z)=>C.open.some(([a,b,r])=>Math.hypot(x-a,z-b)<r)||C.openR.some(([x0,z0,x1,z1])=>x>x0&&x<x1&&z>z0&&z<z1);
/* rectangles already built on: [cx,cz,ax,az,half width,half depth] */
const RECT=[];
const hits=(a,b)=>{for(const r of[a,b]){for(const [x,z] of[[r[2],r[3]],[-r[3],r[2]]]){const e=q=>Math.abs((q[2]*x+q[3]*z)*q[4])+Math.abs((-q[3]*x+q[2]*z)*q[5]);if(Math.abs((a[0]-b[0])*x+(a[1]-b[1])*z)>e(a)+e(b)-.25)return false}}return true};
const free=r=>!RECT.some(q=>Math.hypot(q[0]-r[0],q[1]-r[1])<60&&hits(q,r));
const clear=(r,m)=>{for(const a of[-1,-.5,0,.5,1])for(const b of[-1,0,1]){const x=r[0]+r[2]*a*r[4]-r[3]*b*r[5],z=r[1]+r[3]*a*r[4]+r[2]*b*r[5];if(nearRoad(x,z,m))return false}return true};
let since=0;const tick=()=>{if(++since>=14||vN()>420000){since=0;flush()}};
/* modelled palazzi along both sides of the road */
/* an arc of water */
/* water in the air: an arc from a mouth to the basin; a rising plume; a veil falling all round from the lip of a bowl */
function air(g,len,wd){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*len,u.getY(i)*wd);const m=new THREE.Mesh(g,airMat);m.renderOrder=4;scene.add(m);return m}
function jet(x,y,z,X,Y,Z,r=.09){const c=new THREE.QuadraticBezierCurve3(V3(x,y,z),V3((x*2+X)/3,y+.5,(z*2+Z)/3),V3(X,Y,Z));air(new THREE.TubeGeometry(c,12,r,6),c.getLength(),.8)}
function turned(x,z,pr,n,wd){const g=new THREE.BufferGeometry(),p=[],N_=[],uv=[],ix=[];let l=0;pr.forEach(([r,y],j)=>{if(j)l+=Math.hypot(r-pr[j-1][0],y-pr[j-1][1]);for(let i=0;i<=n;i++){const a=i/n*TAU;p.push(x+Math.sin(a)*r,y,z+Math.cos(a)*r);N_.push(Math.sin(a),0,Math.cos(a));uv.push(l,i/n*wd)}});for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;ix.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);return air(g,1,1)}
const veil=(x,z,r,y0,y1)=>turned(x,z,[[r,y0],[r+.12,y0-.15],[r+.26,(y0+y1)/2],[r+.34,y1]],28,TAU*r);
const plume=(x,z,y0,y1,r)=>turned(x,z,[[r*.35,y0],[r*.45,y0+(y1-y0)*.7],[r*.8,y1],[r*1.7,y1-(y1-y0)*.12],[r*2.3,y0+(y1-y0)*.45],[r*2.7,y0]],12,3);
function streets(ok=()=>true,offF=()=>0,eraF=()=>''){for(const side of[1,-1]){let i=0,cnt=0;while(i<N-2){if(inTun(i)||inTun(Math.min(N-1,i+6))){i+=2;continue}const era=eraF(i,side),fr=era==='raz'?rr(28,42):era==='umb'?rr(20,31):era==='med'?rr(9,15):rr(14,28),di=Math.round(fr/STEP),i1=Math.min(N-1,i+di),im=(i+i1)>>1;if(i1-i<5)break;cnt++;
  const p=P[im],n=NM[im],t=T[im],of=offF(im),o=HW[im]+SW+of,D=16,cx=p.x+n.x*side*(o+D/2+.4),cz=p.z+n.z*side*(o+D/2+.4),r=[cx,cz,t.x,t.z,(i1-i)*STEP/2,D/2];
  if(!ok(im,side)||isOpen(p.x+n.x*side*(o+2),p.z+n.z*side*(o+2))||isOpen(cx,cz)||!clear(r,SW-.35)||!free(r)){i+=3;continue}
  if(cnt%(era==='med'?9:6)===0){i+=era==='raz'?5:3;continue}
  RECT.push([r[0],r[1],r[2],r[3],r[4],r[5]]);if(era==='umb'||era==='raz')modernAt(r,-n.x*side,-n.z*side,era,{brick:rnd()<.38,set:of>6});else{const v0=vN();palazzo2(i,i1,side,of,era);if(rnd()<.26){const L=[],a=rnd()<.6;for(let q=-r[4]+2;q<r[4];q+=5)L.push([p.x+n.x*side*(o-1.6)+t.x*q,.6,p.z+n.z*side*(o-1.6)+t.z*q,1.7,.02,420]);bake(v0,L,a,.8,.0)}ENDS.push([r,t])}tick();i=i1+1}}}
const ENDS=[];function gables(){for(const [r,t] of ENDS)for(const s of[1,-1]){const X=r[0]+t.x*s*(r[4]+.02),Z=r[1]+t.z*s*(r[4]+.02),ox=X+t.x*s*4,oz=Z+t.z*s*4;if(RECT.some(q=>q!==r&&Math.hypot(q[0]-ox,q[1]-oz)<9))continue;const f=frame(X,Z,Math.atan2(t.x*s,t.z*s));
 for(const u of[-4.6,0,4.6])for(const y of[4.6,8.4,12.2]){if(rnd()<.12)continue;const c=[[.05,.13,.08],[.14,.09,.05]][rnd()*2|0];glass(f,u-.55,u+.55,y,y+1.9,.05,rnd()<.25);f.bx(u-.72,u-.55,y-.1,y+2.05,0,.14,TRAV,1);f.bx(u+.55,u+.72,y-.1,y+2.05,0,.14,TRAV,1);f.bx(u-.85,u+.85,y+1.95,y+2.15,0,.2,TRAV,1);f.bx(u-.85,u+.85,y-.22,y-.06,0,.24,TRAV,1);if(rnd()<.7)for(const e of[-1,1])f.bx(u+e*1.05-.32,u+e*1.05+.32,y,y+1.9,.02,.1,c,1)}}flush()}
/* ---------- buildings of the new capital and of the twentieth century ----------
   (2026-12-22, owner: the districts between the sights are not all old town)
   'umb' = after 1870 (Prati, the embankments, Via del Tritone): five even storeys, rusticated base, pediments, heavy cornice, flat roof
   'raz' = 1930s-50s (Via della Conciliazione, 1936-50): travertine and thin brick, square pillars below, plain square windows, one height
   f: frame with its origin in the middle of the front, z out of the front. W, D: width, depth */
function modern(f,W,D,era,o={}){if(era==='umb'&&o.v==null&&!o.fl&&W>11.5){umbN++;if(umbN%5===1||umbN%5===3){PIC.umberto(f,W,D);return}if((umbN%5===0||umbN%5===2)&&W>16){PIC.argine(f,W,D);return}}if(era==='raz'&&o.v==null&&!o.fl&&W>14){PIC.front30(f,W,D,o.brick);return}const v0=vN(),raz=era==='raz',sd=1+(rnd()*900|0),n=f.az,tg=V3(-n.z,0,n.x),u=(x,z)=>{const q=f.w(x,0,z);return q.x*tg.x+q.z*tg.z};
 const vb=!raz&&(o.v===2||rnd()<.16),wall=vb?[.50,.27,.18]:raz?(o.brick?[.52,.31,.21]:[.80,.75,.64]):[[.80,.74,.60],[.82,.70,.48],[.76,.68,.56],[.80,.66,.50],[.72,.66,.58]][rnd()*5|0].map(c=>c*.96),st=raz?[.84,.79,.69]:[.78,.73,.62];
 const vr=o.v!=null?o.v:rnd()*5|0,fl=o.fl||(raz?(vr===3?[0,6.4,10.2,13.8,17.4]:[0,6.4,10.2,13.8,17.4,20.6]):[[0,5.2,9.9,14.1,18.1,21.6],[0,5.4,10.2,14.6,18.8,22.8,26.4],[0,5.2,10.2,14.8,18.6]][vr===2?1:vr===4?2:rnd()<.3?1:0]),H=fl[fl.length-1]+(raz?.9:.7),nA=Math.max(2,Math.round((W-(raz?1.6:2.4))/(raz?3.7:3.5))),ed=raz?.8:1.2,ax=(W-2*ed)/nA,ops=[],mid=nA>>1;
 for(let j=0;j<nA;j++){const c=-W/2+ed+ax*(j+.5);
  if(raz)ops.push({c,w:ax-1.15,y0:0,y1:5.5,t:'por',dp:2.6});else if(j===mid)ops.push({c,w:2.3,y0:0,y1:4.3,t:'door',dp:.6});else ops.push({c,w:2.3,y0:.25,y1:3.9,t:'shop',dp:.5});
  for(let k=1;k<fl.length-1;k++){const h=fl[k+1]-fl[k],ww=raz?1.55:1.25,wh=raz?Math.min(h-1.5,2.2):k===fl.length-2?1.7:k===1?2.7:2.35;ops.push({c,w:ww,y0:fl[k]+(raz?.95:.85),y1:fl[k]+(raz?.95:.85)+wh,t:'win',k,dp:raz?.55:.38,lit:rnd()<(raz?.16:.24)})}}
 const U=[...new Set([-W/2,W/2,...ops.flatMap(q=>[q.c-q.w/2,q.c+q.w/2])])].sort((a,b)=>a-b),Y=[...new Set([0,fl[1],H,...ops.flatMap(q=>[q.y0,q.y1])])].sort((a,b)=>a-b),Q=(x0,x1,y0,y1,z,c,inf,i2)=>quad(CITY,f.w(x0,y0,z),f.w(x1,y0,z),f.w(x1,y1,z),f.w(x0,y1,z),n,c,inf,i2);
 const lower=y=>y<fl[1];
 for(let b=0;b<Y.length-1;b++){let run=null;const y=(Y[b]+Y[b+1])/2,flush_=x1=>{if(run!==null)Q(run,x1,Y[b],Y[b+1],0,lower(y)?st:wall,[1,sd,0,0],lower(y)&&!raz?[1,0,1,0]:[0,0,1,0]);run=null};
  for(let a=0;a<U.length-1;a++){const x=(U[a]+U[a+1])/2,hit=ops.some(q=>Math.abs(x-q.c)<q.w/2&&y>q.y0&&y<q.y1);if(hit)flush_(U[a]);else if(run===null)run=U[a]}flush_(W/2)}
 for(const q of ops){const a=q.c-q.w/2,b=q.c+q.w/2,por=q.t==='por',B=por?-.95:-q.dp,c=lower(q.y0)?st:wall;q3(f.w(a,q.y0,0),f.w(a,q.y0,B),f.w(a,q.y1,B),f.w(a,q.y1,0),f.ax,c,1);q3(f.w(b,q.y0,0),f.w(b,q.y0,B),f.w(b,q.y1,B),f.w(b,q.y1,0),f.ax.clone().negate(),c,1);
  if(!por)q3(f.w(a,q.y1,0),f.w(b,q.y1,0),f.w(b,q.y1,B),f.w(a,q.y1,B),V3(0,-1,0),c.map(v=>v*.7),1);if(q.y0>.1)q3(f.w(a,q.y0,0),f.w(b,q.y0,0),f.w(b,q.y0,B),f.w(a,q.y0,B),UP,st,1);
  if(q.t==='win'){glass(f,a,b,q.y0,q.y1,B,q.lit);
   if(raz){f.bx(a-.16,a,q.y0-.16,q.y1+.16,0,.12,st,1);f.bx(b,b+.16,q.y0-.16,q.y1+.16,0,.12,st,1);f.bx(a,b,q.y1,q.y1+.16,0,.12,st,1);f.bx(a,b,q.y0-.16,q.y0,0,.16,st,1)}
   else{f.bx(a-.24,a,q.y0,q.y1+.2,0,.1,st,1);f.bx(b,b+.24,q.y0,q.y1+.2,0,.1,st,1);f.bx(a,b,q.y1,q.y1+.2,0,.1,st,1);f.bx(a-.34,b+.34,q.y0-.2,q.y0,0,.24,st,1);
    if(q.k===1){f.bx(a-.42,b+.42,q.y1+.3,q.y1+.48,0,.34,st,1);if((Math.round((q.c+W)/ax))%2)f.prism(a-.42,b+.42,q.y1+.48,.55,0,.3,st,1)}else if(q.k===2)f.bx(a-.36,b+.36,q.y1+.28,q.y1+.46,0,.28,st,1);
    const s=rnd();if(s<.62){const c2=[[.10,.15,.11],[.16,.12,.09],[.17,.19,.17]][sd%3];if(s<.3)f.bx(a,b,q.y0,q.y1,B+.06,B+.12,c2,12);else for(const e of[-1,1])f.bx(e<0?a-.62:b+.02,e<0?a-.02:b+.62,q.y0,q.y1,.11,.16,c2,12)}}}
  else if(q.t==='door'){Q(a,b,0,q.y1,B,[.22,.13,.08],[13,sd,Math.min(u(a,B),u(b,B)),0],[q.w,q.y1,1+(sd%2)*2,0]);f.bx(a-.5,a,0,q.y1+.3,0,.3,st,1);f.bx(b,b+.5,0,q.y1+.3,0,.3,st,1);f.bx(a-.7,b+.7,q.y1+.3,q.y1+.62,0,.5,st,1)}
  else{const z=raz?-3.4:B,lit=raz?rnd()<.62:rnd()<.5,v=rnd()*5|0,top=raz?3.9:q.y1;Q(a,b,q.y0,top,z,[0,0,0],[6,1+(rnd()*900|0),1,u(q.c,z)],[lit?2:raz?1:0,q.w/2,lit?v:rnd()*8|0,top]);if(raz){Q(a,b,top,q.y1,z,st.map(c=>c*.55),[1,sd,0,0],[0,0,1,0])}}}
 if(raz){ /* (2026-12-23) a real walk behind the pillars, 3.4 m deep, with the shops at the back: before, each bay was a blind box */
  const zz=-3.4,x0=-W/2,x1=W/2;q3(f.w(x0,5.5,0),f.w(x1,5.5,0),f.w(x1,5.5,zz),f.w(x0,5.5,zz),V3(0,-1,0),st.map(c=>c*.6),1);q3(f.w(x0,.17,0),f.w(x1,.17,0),f.w(x1,.17,zz),f.w(x0,.17,zz),UP,st.map(c=>c*.45),1);
  const pb=ops.filter(q=>q.t==='por');for(let j=0;j<=pb.length;j++){const a=j?pb[j-1].c+pb[j-1].w/2:x0,b=j<pb.length?pb[j].c-pb[j].w/2:x1;Q(a,b,0,5.5,zz,st.map(c=>c*.7),[1,sd,0,0],[0,0,1,0]);if(j%2===1&&j<pb.length)f.bx((a+b)/2-.12,(a+b)/2+.12,3.0,3.5,zz+.02,zz+.18,[1.6,1.1,.6],5)}
  for(const e of[-1,1])q3(f.w(e*W/2,0,0),f.w(e*W/2,0,zz),f.w(e*W/2,5.5,zz),f.w(e*W/2,5.5,0),f.ax.clone().multiplyScalar(-e),st.map(c=>c*.6),1)}
 /* bands, cornice, flat roof with parapet */
 f.bx(-W/2,W/2,0,.5,0,raz?.04:.12,st,1);if(raz)for(let j=0;j<=nA;j++){const c=-W/2+ed+ax*j;f.bx(Math.max(-W/2,c-.58),Math.min(W/2,c+.58),5.5,5.75,0,.1,st,1)}
 f.bx(-W/2,W/2,fl[1]-.18,fl[1]+.18,0,raz?.14:.3,st,1);if(!raz)for(let k=2;k<fl.length-1;k++)f.bx(-W/2,W/2,fl[k]-.02,fl[k]+.2,0,.14,st,1);
 if(raz){f.bx(-W/2,W/2,H-.55,H,0,.42,st,1);if(o.brick)f.bx(-W/2,W/2,fl[fl.length-2]-.12,fl[fl.length-2]+.12,0,.1,st,1);for(const e of[-1,1])f.bx(e<0?-W/2:W/2-.8,e<0?-W/2+.8:W/2,fl[1],H-.55,0,.07,st,1)}
 else{f.bx(-W/2,W/2,H-1,H-.6,0,.25,st,1);for(let x=-W/2+.35;x<W/2-.2;x+=.95)f.bx(x-.14,x+.14,H-.6,H-.22,0,.85,st,1);f.bx(-W/2-.1,W/2+.1,H-.22,H+.1,-.3,1.1,st,1);f.bx(-W/2,W/2,H+.1,H+1.1,-.4,-.1,wall,1);for(const e of[-1,1])for(let y=fl[1]+.3,k=0;y<H-1.2;y+=.6,k++)f.bx(e<0?-W/2:W/2-(k%2?.6:.95),e<0?-W/2+(k%2?.6:.95):W/2,y,y+.54,0,.08,st,1);
  for(const k of[1,2,3]){if(k>1&&rnd()<.4)continue;const c=ops.find(q=>q.t==='door').c,y=fl[k]+.6,hw=k===1?2.1:1.2;f.bx(c-hw,c+hw,y-.25,y,0,1,st,1);f.bx(c-hw,c+hw,y+.85,y+1,.82,1,st,1);for(let x=c-hw+.12;x<c+hw;x+=.34)f.bx(x-.07,x+.07,y,y+.85,.85,.97,st,1)}}
 for(const e of[-1,1]){q3(f.w(e*W/2,0,0),f.w(e*W/2,0,-D),f.w(e*W/2,H,-D),f.w(e*W/2,H,0),f.ax.clone().multiplyScalar(e),wall,1);const g=frame(f.w(e*W/2,0,-D/2).x,f.w(e*W/2,0,-D/2).z,f.ry+e*PI/2);for(let k=1;k<fl.length-1;k++)for(const x of[-4.6,0,4.6])if(Math.abs(x)<D/2-1.2){glass(g,x-.65,x+.65,fl[k]+.9,fl[k]+2.9,.02,rnd()<.2);g.bx(x-.8,x+.8,fl[k]+.72,fl[k]+.9,0,.16,st,1)}}
 q3(f.w(-W/2,H,0),f.w(W/2,H,0),f.w(W/2,H,-D),f.w(-W/2,H,-D),UP,[.22,.20,.18],2);q3(f.w(-W/2,0,-D),f.w(W/2,0,-D),f.w(W/2,H,-D),f.w(-W/2,H,-D),n.clone().negate(),wall,1);
 for(let k=0;k<3;k++)f.bx(rr(-W/2+1,W/2-3),rr(-W/2+3,W/2),H,H+rr(1,2.6),-D+2,-D+5,wall.map(c=>c*.8),1);
 /* what sets one front apart from the next: projecting bays, giant pilasters, an open loggia on top; in the 1930s street a deep porch or tall fins */
 const TR_=[1,sd,0,0];if(!raz&&vr===1)for(const j of nA>5?[1,nA-2]:[mid]){const c=-W/2+ed+ax*(j+.5),t=fl[fl.length-2]-.2,y=fl[1]+.3;f.bx(c-1.75,c+1.75,y,t,0,1.25,st,1);for(let k=1;k<fl.length-2;k++){glass(f,c-1.25,c+1.25,fl[k]+1.1,fl[k]+3.4,1.28,rnd()<.4);f.bx(c-1.9,c+1.9,fl[k]+.6,fl[k]+.85,1.2,1.5,st,1);f.bx(c-.08,c+.08,fl[k]+1.1,fl[k]+3.4,1.26,1.36,st,1)}f.bx(c-1.95,c+1.95,t,t+.3,0,1.6,st,1);f.bx(c-1.2,c+1.2,y-.5,y,0,.8,st,1)}
 if(!raz&&vr===2)for(let j=0;j<=nA;j+=1){const c=Math.max(-W/2+.45,Math.min(W/2-.45,-W/2+ed+ax*j));f.bx(c-.42,c+.42,fl[1]+.2,H-1,0,.34,st,1);f.bx(c-.58,c+.58,H-1.9,H-1,0,.5,st,1)}
 if(!raz&&vr===3){const a=fl[fl.length-2],n_=nA;arcade((q,d)=>f.w(-W/2+ed+q*ax,0,d+.45),n_,a+.2,H-.9,{col:st,k:1,dep:.4,open:.6,top:H-1.3,back:0,nA:6});f.bx(-W/2,W/2,a,a+.3,0,.9,st,1)}
 if(!raz&&vr===4){f.bx(-W*.2,W*.2,H,H+4.4,-9,-.6,wall,1);f.bx(-W*.2-.4,W*.2+.4,H+4.4,H+4.9,-9.4,0,st,1);for(const x of[-W*.12,0,W*.12]){glass(f,x-.7,x+.7,H+1.1,H+3.6,-.55,rnd()<.5);f.bx(x-.95,x+.95,H+3.6,H+3.9,-.6,-.2,st,1)}}
 if(raz&&o.set&&vr===1){const y=fl[3]-.3;for(let j=0;j<=nA;j+=1){const c=-W/2+ed+ax*j;f.bx(c-.5,c+.5,0,y,2.6,3.6,st,1)}f.bx(-W/2,W/2,y,y+1.5,0,3.9,st,1)}
 if(raz&&vr===2)for(let j=0;j<=nA;j++){const c=Math.max(-W/2+.3,Math.min(W/2-.3,-W/2+ed+ax*j));f.bx(c-.28,c+.28,fl[1]+.2,H-.55,0,.62,st,1)}
 /* street light on the front: soft from below, a little more under the 1930s fronts, which are floodlit */
 const L=[];for(let x=-W/2+3;x<W/2;x+=raz?7:9)L.push([...f.w(x,raz?.5:3,raz?3.2:5).toArray(),raz?1.5:1,.03,900]);bake(v0,L,!raz,raz?.62:.5,.035);const e0=f.w(-W/2,0,.2),e1=f.w(W/2,0,.2);aoLine(e0.x,e0.z,e1.x,e1.z,1.6,.5)}
/* a modern(): put down by a rectangle [cx,cz,tx,tz,hw,hd] whose front looks along (nx,nz) */
const modernAt=(r,nx,nz,era,o)=>modern(frame(r[0]+nx*r[5],r[1]+nz*r[5],Math.atan2(nx,nz)),r[4]*2-.1,r[5]*2,era,o);
/* plainer houses behind, so gaps and skylines are never empty; a few lit windows */
function house(x,z,ry,w,d,h,litP=.13,flat=0){const f=frame(x,z,ry),col=flat?[[.78,.70,.56],[.74,.68,.58],[.80,.68,.48]][rnd()*3|0]:[[.62,.44,.28],[.58,.34,.24],[.66,.55,.38],[.60,.50,.40]][rnd()*4|0],sd=1+(rnd()*900|0);box(CITY,V3(x,0,z),f.ax,w/2,d/2,0,h,col,[0,sd,1,0],[0,4,4,h]);
 f.bx(-w/2-.4,w/2+.4,h-.2,h+.3,-d/2-.4,d/2+.4,TRAV,1);if(flat)f.bx(-w/2,w/2,h+.3,h+1.2,-d/2,d/2,col,1);else for(const s of[-1,1])q3(f.w(-w/2-.4,h+.3,s*(d/2+.4)),f.w(w/2+.4,h+.3,s*(d/2+.4)),f.w(w/2+.4,h+2.6,0),f.w(-w/2-.4,h+2.6,0),UP,TILE,2,1);
 for(const g of[frame(x,z,ry),frame(x,z,ry+PI),frame(x,z,ry+PI/2),frame(x,z,ry-PI/2)]){const a=g.ry===ry||Math.abs(g.ry-ry-PI)<.01,W=a?w:d,Dp=(a?d:w)/2+.03,nc=Math.floor((W-1.5)/3.4);for(let c=0;c<nc;c++)for(let y=5.4;y<h-2.4;y+=3.8){const u=(c-(nc-1)/2)*3.4;if(rnd()<.62)glass(g,u-.55,u+.55,y,y+1.9,Dp,rnd()<litP)}}}
function backdrop(ok=()=>true,rows=2,flatF=()=>0){for(const side of[1,-1])for(let i=4;i<N;i+=10)for(let q=0;q<rows;q++){const p=P[i],n=NM[i],t=T[i],o=HW[i]+SW+28+q*26+rr(-3,3),x=p.x+n.x*side*o,z=p.z+n.z*side*o,w=rr(14,20),d=rr(12,18);const r=[x,z,t.x,t.z,w/2,d/2];
 if(!ok(i,side,x,z)||isOpen(x,z)||!clear(r,6)||!free(r))continue;RECT.push(r);{const fl=flatF(i,side,x,z);house(x,z,Math.atan2(-t.z,t.x),w,d,fl?rr(21,25):rr(13,21),.13,fl)}tick()}}
const roadLamps=(i0,i1,gap,sides=[1,-1])=>{for(let i=i0;i<i1;i+=Math.round(gap/STEP))for(const s of sides){if(inTun(i))continue;const o=HW[i]+1.3;lampPost(P[i].x+NM[i].x*s*o,P[i].z+NM[i].z*s*o)}};
const idx=(x,z)=>{let b=0,bd=1e9;for(let i=0;i<N;i++){const d=(P[i].x-x)**2+(P[i].z-z)**2;if(d<bd){bd=d;b=i}}return b};
/* standing and broken columns */
function ruinRow(x,z,ry,n,gap,h,r,col=MAR){const f=frame(x,z,ry);for(let j=0;j<n;j++){const hh=rnd()<.35?h*rr(.2,.7):h;f.column((j-(n-1)/2)*gap,0,.6,hh,r,col,{n:10,cap:hh<h?0:undefined})}f.bx(-n*gap/2,n*gap/2,0,.6,-r*2,r*2,TRAV,1)}
function rubble(x,z,R,n){for(let j=0;j<n;j++){const a=rnd()*6,r=Math.sqrt(rnd())*R,s=rr(.3,1.1),X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;if(!nearRoad(X,Z,4))putGeo(BOXG,X,s*.3,Z,rnd()*3,s*1.6,s*.8,s,sh(TRAV,.6,1),1,rr(-.2,.2),rr(-.2,.2))}}
function brickArches(f,x0,n,bw,y,h,dep,o={}){arcade((s,d)=>f.w(x0+s*bw,0,d),n,y,y+h,Object.assign({col:BRICK,k:1,dep,open:.64,back:.75},o))}

/* ==================================================== stage 2 ==================================================== */
function trajanColumn(x,z){const v0=vN();const f=frame(x,z,0);f.bx(-3.4,3.4,0,.8,-3.4,3.4,TRAV,1);for(const [a,b] of[[0,0]]){f.bx(-2.75,2.75,.8,6.2,-2.75,2.75,MAR,4,0,1.5)}f.bx(-3.1,3.1,6.2,6.8,-3.1,3.1,MAR,4);
 loft(x,z,[[6.8,2.3],[7.4,2.45],[7.9,2.1]],28,MAR);const g=new THREE.CylinderGeometry(1.75,1.9,28,36,10,true);addGeo(CITY,g,M4().makeTranslation(x,7.9+14,z),MAR,[4,0,10,0],[x,z,7.9,1.25]);
 loft(x,z,[[35.9,1.75],[36.4,1.95],[36.8,2.4]],24,MAR);f.bx(-2.5,2.5,36.8,37.3,-2.5,2.5,MAR,4);loft(x,z,[[37.3,1.2],[39.2,1.1],[39.5,1.3]],18,MAR);sculpt('man',x,39.5,z,PI*.5,2.3,BRONZE,9);
 bake(v0,[[x+7,.5,z+8,3],[x-7,.5,z+8,3],[x+6,20,z+14,3,.01]],false);A.FLOODS.push([x+5,1,z+10,4.4],[x-6,1,z+9,4.4],[x+8,14,z+9,4.4],[x+7,26,z+8,3.6]);aoBlob(x,z,6,.7)}
function trajanMarkets(cx,cz){ /* the brick hemicycle, opening south */const v0=vN(),R=30,nB=17,m=(s,d)=>{const a=PI*(1.06-1.12*s/nB);return V3(cx+Math.cos(a)*(R-d),0,cz-Math.sin(a)*(R-d))},L=[];
 arcade(m,nB,0,5.2,{col:BRICK,dep:4,open:.55,top:4.3,back:.6,ring:.35});band(m,nB,5.2,5.8,0,.5,TRAV);arcade(m,nB,5.8,12,{col:BRICK,dep:2,open:.42,top:10.2,sill:1.1,back:.5,half:.3,ring:.25});band(m,nB,12,12.7,0,.6,TRAV);
 const m2=(s,d)=>m(s,d-6);arcade(m2,nB,12.7,18,{col:BRICK,dep:2,open:.4,top:16.8,back:.5});band(m2,nB,18,18.6,0,.4,TRAV);for(let b=0;b<nB;b++){const a=m(b,0),e=m(b+1,0),c=m(b,-6),g=m(b+1,-6);for(const q of[a,e,c,g])q.y=12.7;q3(a,e,g,c,UP,TRAV,1)}
 /* (2026-12-23) owner: the upper storey hung in the air when seen from the ends. The hill behind the hemicycle is walled now: ends, back and top */
 {const at=(b,d,y)=>{const p=m(b,d);p.y=y;return p};for(const [b,sg] of[[0,-1],[nB,1]]){const T0=at(b,0,0).sub(at(b-sg*.01,0,0)).normalize();q3(at(b,.05,0),at(b,-13,0),at(b,-13,12.7),at(b,.05,12.7),T0,BRICK,1);q3(at(b,-5.95,12.7),at(b,-13,12.7),at(b,-13,18.6),at(b,-5.95,18.6),T0,BRICK,1);for(const y of[5.2,12]){q3(at(b,.5,y),at(b,-13,y),at(b,-13,y+.6),at(b,.5,y+.6),T0.clone(),TRAV,1)}}
  for(let b=0;b<nB;b++){const o=at(b+.5,-13,0).sub(at(b+.5,0,0));q3(at(b,-13,0),at(b+1,-13,0),at(b+1,-13,18.6),at(b,-13,18.6),o,BRICK.map(c=>c*.8),1);q3(at(b,-6,18.6),at(b+1,-6,18.6),at(b+1,-13,19.8),at(b,-13,19.8),UP,TILE,2)}}
 for(let b=0;b<nB;b+=1){const p=m(b+.5,-2);L.push([p.x,2.6,p.z,1.5,.12,400]);const q=m(b+.5,6);if(b%2===0)L.push([q.x,.4,q.z,2.2,.02,1500])}
 bake(v0,L,true);const v1=vN(),f=frame(cx+34,cz-52,0);f.bx(-6,6,0,36,-6,6,BRICK,1,0,6);f.bx(-4.8,4.8,36,46,-4.8,4.8,BRICK,1);for(let j=-3;j<=3;j+=2)f.bx(j-.6,j+.6,46,47.4,-4.8,4.8,BRICK,1);bake(v1,[[cx+30,20,cz-36,4,.004,9000],[cx+44,24,cz-40,3,.004,9000]],true)}
function forumAugustus(x,z){const v0=vN(),f=frame(x,z,0);f.bx(-34,34,0,30,-9,-6,GRAN,1,0,6);for(let y=4;y<30;y+=5)f.bx(-34,34,y,y+.35,-6,-5.8,TRAV,1);f.bx(-12,12,0,3.2,-6,11,MAR,4);for(let k=0;k<8;k++)f.bx(-12,12,0,3.2-k*.4,11+k*.45,11.45+k*.45,MAR,4);
 for(const xx of[-10.5,-6.3,-2.1])f.column(xx,2,3.2,16,.95,MAR,{fl:12});f.bx(-11.8,-.6,19.2,21.2,.8,3.2,MAR,4);for(const xx of[6,10])f.column(xx,8,3.2,rr(3,6),.95,MAR,{cap:0});ruinRow(x-24,z+6,PI/2,4,3.4,7,.45);ruinRow(x+22,z+8,PI/2,4,3.4,7,.45);rubble(x,z+22,20,26);
 bake(v0,[[x-16,1,z+14,4,.008],[x+4,1,z+18,4,.008],[x+20,1,z+12,3.5,.01],[x-6,3.6,z-3,2.4,.03],[x-28,1,z+8,3,.012],[x+6,3.6,z-3,2,.03]],false,1)}
function maxentius(x,z){ /* three great vaulted bays of the basilica, opening to the road (north) */const v0=vN(),f=frame(x,z,PI);
 arcade((s,d)=>f.w(-36+s*24,0,d),3,0,29,{col:BRICK,dep:18,open:.84,top:24.5,back:.62,nA:16});f.bx(-37,37,29,31,-19,.6,BRICK,1);
 for(let b=0;b<3;b++){for(let j=0;j<7;j++)for(let k=0;k<4;k++){const a=PI*(j+1)/8,r=10.1,X=-24+b*24+Math.cos(a)*r*.985,Y=14.4+Math.sin(a)*r*.985;const c=f.w(X,Y,-3-k*4);putGeo(BOXG,c.x,Y,c.z,0,1.7,1.7,2.6,BRICK.map(c=>c*.55),1,0,0)}
  arcade((s,d)=>f.w(-32+b*24+s*5.33,0,d-17.7),3,3,11,{col:BRICK,dep:.6,open:.6,top:9.6,back:.25,nA:6})}
 const L=[];for(let b=0;b<3;b++)L.push([...f.w(-24+b*24,.8,-6).toArray(),3.4,.008,1400],[...f.w(-24+b*24,1,12).toArray(),2.6,.006,2600]);size('马克森提乌斯会堂（残存三跨）',v0);bake(v0,L,true,1.1);rubble(x,z-10,34,30)}
function colosseum(cx,cz){ /* 188 x 156 x 48.5 m, 80 bays of 6.8 m, arches 4.2 m wide, 7.05 m high below and 6.45 m above; arena 86 x 54 m. */
 const RX=94,RZ=78,NB=80,AT=[];{let L=0,M=4000,q=[0];for(let i=1;i<=M;i++){const a=(i-1)/M*TAU,b=i/M*TAU;L+=Math.hypot(RX*(Math.cos(b)-Math.cos(a)),RZ*(Math.sin(b)-Math.sin(a)));q.push(L)}let k=0;for(let i=0;i<=NB*20;i++){const t=L*i/(NB*20);while(k<M-1&&q[k+1]<t)k++;AT.push((k+(t-q[k])/(q[k+1]-q[k]))/M*TAU)}}
 const ang=s=>{let u=(s-.5)*20,t=0;while(u<0){u+=NB*20;t-=TAU}while(u>=NB*20){u-=NB*20;t+=TAU}const k=Math.floor(u);return AT[k]+(AT[k+1]-AT[k])*(u-k)+t};
 const m=k=>(s,d)=>{const a=ang(s),rx=RX+k,rz=RZ+k,c=Math.cos(a),q=Math.sin(a),l=Math.hypot(c/rx,q/rz);return V3(cx+c*rx+c/rx/l*d,0,cz+q*rz+q/rz/l*d)},O=m(0),I=m(-13);
 const south=b=>b>=5&&b<=35;   /* the outer ring fell on the south side; the inner one, two storeys, stands there */
 const H=[0,10.5,22.4,34,48.5],TOP=[7.05,18.1,30];
 let v0=vN();const L=[],vS=v0;
 for(let t=0;t<3;t++){const o={col:TRAV,dep:4.6,open:.62,top:TOP[t],half:.5,ring:.4,sill:t?1.1:0,back:.72,nA:8};arcade(O,NB,H[t],H[t+1]-1.9,Object.assign({},o,{skip:south}));
  band(O,NB,H[t+1]-1.9,H[t+1]-.6,0,.55,TRAV,1,south);band(O,NB,H[t+1]-.6,H[t+1],0,1,TRAV,1,south)}
 /* attic: plain wall with pilasters, a small window in every other bay, corbels for the awning masts */
 for(let b=0;b<NB;b++){if(south(b))continue;const n=O(b+.5,1).sub(O(b+.5,0)),at=(s,y,d)=>{const p=O(b+s,d);p.y=y;return p};for(const [y0,y1] of[[H[3],41],[41,H[4]]])q3(at(0,y0,0),at(1,y0,0),at(1,y1,0),at(0,y1,0),n,TRAV,1);
  q3(at(0,H[3],-3),at(1,H[3],-3),at(1,H[4],-3),at(0,H[4],-3),n.clone().negate(),TRAV,1);if(b%2)q3(at(.36,38.4,.03),at(.64,38.4,.03),at(.64,40.8,.03),at(.36,40.8,.03),n,DARK,1);q3(at(-.07,H[3],.3),at(.07,H[3],.3),at(.07,H[4]-1,.3),at(-.07,H[4]-1,.3),n,TRAV.map(c=>c*1.05),1);
  for(const u of[.25,.5,.75])q3(at(u-.035,43.6,.5),at(u+.035,43.6,.5),at(u+.035,44.3,.5),at(u-.035,44.3,.5),n,TRAV,1)}
 band(O,NB,H[4]-1,H[4],-3,1,TRAV,1,south);
 /* the two storeys of the inner ring, on the fallen side */
 for(let t=0;t<2;t++){const h0=t*10.8;arcade(I,NB,h0,h0+9.6,{col:BRICK.map((c,i)=>(c+TRAV[i])/2),dep:4.6,open:.6,top:h0+(t?7.6:7),back:.62,skip:b=>!south(b),nA:7,sill:t?1:0});band(I,NB,h0+9.6,h0+10.8,-2,.5,TRAV,1,b=>!south(b))}
 /* the stepped brick buttresses where the outer ring breaks off (1807, 1820s) */
 for(const b of[5,36])for(let k=0;k<4;k++){const p=O(b+(b===5?1:-1)*(k*.55+.15),-2),q=O(b,1).sub(O(b,0));box(CITY,V3(p.x,0,p.z),V3(-q.z,0,q.x),1.9,2.6,0,46-k*11,BRICK,[1,0,0,0])}
 for(let b=0;b<NB;b++){if(!south(b))for(let t=0;t<3;t++){const p=O(b+.5,-2.6);if(b%2===t%2)L.push([p.x,H[t]+2.4,p.z,4.2,.10,130])}else for(let t=0;t<2;t++){const p=I(b+.5,-2.4);if(b%2===t%2)L.push([p.x,t*10.8+2.4,p.z,4,.10,130])}
  if(b%3===0){const p=O(b+.5,south(b)?-1:12);L.push([p.x,.5,p.z,.75,.004,2600])}}
 bake(v0,L,true,2.1,.07);size('斗兽场',vS);flush();
 /* the cavea, seen from the arena: slope of 37 degrees, broken tiers, dark stair mouths, radial walls; it runs on above the two corridors */
 v0=vN();const S=72,ro=8,AX=43,AZ=27;for(let s=0;s<S;s++){const a0=(s-.5)/S*TAU,a1=(s+.5)/S*TAU,am=s/S*TAU,E=(a,r,y)=>V3(cx+Math.cos(a)*(AX+r*37),y,cz+Math.sin(a)*(AZ+r*37)),over=false;
  const cut=.55+.45*Math.abs(Math.sin(s*1.7))*(Math.sin(am)<0?1:.75);for(let r=0;r<ro;r++){const r0=r/ro,r1=(r+1)/ro;if(r1>cut+.2)break;const y=r?3.6+r*3.5:0,y2=3.6+(r+1)*3.5,o=E(am,r0,0).sub(V3(cx,0,cz)).normalize().negate(),cl=TRAV.map((c,i)=>(c*.45+BRICK[i]*.55)*rr(.86,1));const yb=over&&r===0?0:y;
   if(!(over&&r===0))q3(E(a0,r0,r?y:0),E(a1,r0,r?y:0),E(a1,r0,y2),E(a0,r0,y2),o,cl,1);
   if(!(over&&r===0))q3(E(a0,r0,y2),E(a1,r0,y2),E(a1,r1,y2),E(a0,r1,y2),UP,sh(TRAV,.6,.9),1);
   if(r&&s%2===0){const u0=a0+(a1-a0)*.36,u1=a0+(a1-a0)*.64;q3(E(u0,r0-.004,y+.3),E(u1,r0-.004,y+.3),E(u1,r0-.004,y+2.4),E(u0,r0-.004,y+2.4),o,DARK,1)}}
  if(s%3===0&&!over){const e=E(a0,.25,0),g=E(a0,1,0),d=g.clone().sub(e),l=d.length();if(Math.abs(e.z-cz)>5&&Math.abs(g.z-cz)>5){d.normalize();box(CITY,e.clone().addScaledVector(d,l/2),d,l/2,.7,8,rr(18,27),BRICK,[1,0,0,0])}}}
 const M=[];for(let k=0;k<16;k++){const a=(k+.5)/16*TAU;M.push([cx+Math.cos(a)*36,1,cz+Math.sin(a)*21,1.3,.02,900]);M.push([cx+Math.cos(a)*62,12,cz+Math.sin(a)*46,1.7,.02,700])}bake(v0,M,true,.75,.02);
 flush()}
function constantine(x,z){const v0=vN(),W_=(a,y,d)=>[x+d,y,z+a];for(const [ry,zz] of[[PI/2,1],[-PI/2,-1]]){const f=frame(x,z,ry),D=5.5;
  /* front wall: three arches */
  arcade((s,d)=>f.w(-7.9+s*15.8,0,d+D),1,0,22,{col:MAR,k:4,dep:D,open:.634,top:17.6,back:0,nA:16,ring:.9});
  for(const e of[-1,1]){arcade((s,d)=>f.w((e<0?-19.5:7.9)+s*11.6,0,d+D),1,0,22,{col:MAR,k:4,dep:D,open:.452,top:11.4,back:0,nA:10,ring:.45});
   const xc=e*13.7;relief(f,xc-3.9,xc-.3,14.5,18.3,D+.06,1);relief(f,xc+.3,xc+3.9,14.5,18.3,D+.06,2);f.bx(xc-5,xc+5,13.6,14.1,D,D+.3,MAR,4);relief(f,xc-4.6,xc+4.6,12.2,13.6,D+.08,0)}
  for(const xx of[-18.4,-8.6,8.6,18.4]){f.bx(xx-1.15,xx+1.15,0,4.2,D,D+2.5,MAR,4);f.column(xx,D+1.35,4.2,14.6,.78,[.78,.66,.42],{fl:14});f.bx(xx-1.1,xx+1.1,18.8,21.6,D,D+2.3,MAR,4);f.bx(xx-.9,xx+.9,21.6,23.4,D,D+2.1,MAR,4);const q=f.w(xx,0,D+1.2);sculpt('man',q.x,23.4,q.z,ry,2.5,[.70,.66,.60],4)}
  f.bx(-19.7,19.7,18.9,20,D,D+.5,MAR,4);f.bx(-19.9,19.9,20,21.4,D-.2,D+.9,MAR,4);
  f.bx(-19.3,19.3,22,31,0,D-.4,MAR,4,0,3);f.bx(-19.9,19.9,31,32.3,0,D+.4,MAR,4);
  f.bx(-7,7,23.4,29.6,D-.4,D-.2,[.72,.70,.66],4);for(let r=0;r<6;r++)for(let c=0,xx=-6.2;xx<6;c++){const l=rr(.5,1.6);f.bx(xx,Math.min(6.2,xx+l),24+r*.92,24.45+r*.92,D-.2,D-.16,[.16,.13,.10],3);xx+=l+.4}   /* the inscription, as marks only */
  for(const e of[-1,1])for(const a of[9.6,14.4])relief(f,Math.min(e*a,e*(a+4)),Math.max(e*a,e*(a+4)),23.6,29.4,D-.34,a<10?1:2)}
 resize(v0,x,z,.65);size('君士坦丁凯旋门',v0);const L=[];for(const s of[-1,1])for(const e of[-11,-5.4,5.4,11])L.push([...W_(e,.6,s*9.5),3.2,.016,1400]);L.push([x,1,z,2,.05,300],[...W_(-8.9,1,0),1.6,.08,160],[...W_(8.9,1,0),1.6,.08,160]);bake(v0,L,false,.42,.03);for(const s of[-1,1]){A.FLOODS.push([...W_(-8.5,1,s*9),1.6],[...W_(8.5,1,s*9),1.6])}aoBlob(x,z-8.5,5,.5);aoBlob(x,z+8.5,5,.5);flush()}
function palatine(x0,x1,z){ /* the great brick arches of the imperial palaces over the Circus */const v0=vN(),f=frame((x0+x1)/2,z,0),W=x1-x0,L=[];let x=-W/2;
 while(x<W/2-20){const n=3+(rnd()*4|0),bw=rr(7,9.5),t=1+(rnd()*2.4|0);for(let k=0;k<=t;k++){const nn=Math.max(1,n-(rnd()<.5?k:0));brickArches(f,x,nn,bw,k*10.5,10.5,5-k*.8,{top:k*10.5+9,nA:9,ring:.4});for(let b=0;b<nn;b++)L.push([...f.w(x+(b+.5)*bw,k*10.5+1.2,-1.4).toArray(),1.7,.035,420])}
  f.bx(x-1,x+n*bw+1,0,t*7+6,-9,-5.6,BRICK,1,0,6);x+=n*bw+rr(3,12);L.push([...f.w(x-20,1,16).toArray(),2.6,.004,4200])}
 bake(v0,L,true,1.1,.03);for(let j=0;j<W/9;j++){const X=rr(x0,x1);(rnd()<.5?pine:cypress)(X,z-rr(16,34),rr(22,30))}flush()}
/* the FAO building (Cafiero and Ridolfi, designed 1938, finished 1952): a long white slab beside the Circus; size approximate */
function fao(x,z){const v0=vN(),f=frame(x,z,PI),W=112,H=31,c=[.84,.82,.76];f.bx(-W/2,W/2,5.5,H,-16,0,c,1,0,6);f.bx(-W/2+3,W/2-3,0,5.5,-14,-3,[.10,.10,.11],3);for(let k=0;k<=28;k++)f.bx(-W/2+.4+k*(W-.8)/28-.35,-W/2+.4+k*(W-.8)/28+.35,0,5.5,-1.2,-.3,c,1);
 for(let r=0;r<7;r++){const y=6.7+r*3.45;for(let k=0;k<28;k++){const a=-W/2+.8+k*(W-1.6)/28;glass(f,a+.35,a+3.6,y,y+2.1,.03,rnd()<.2);f.bx(a+3.6,a+4.3,y-.1,y+2.2,0,.35,c,1)}f.bx(-W/2,W/2,y+2.3,y+2.55,0,.55,c,1);f.bx(-W/2,W/2,y-.3,y-.05,0,.45,c,1)}f.bx(-W/2-.3,W/2+.3,H,H+.5,-16.3,.9,c,1);f.bx(-W/2+8,W/2-8,H+.5,H+3.6,-13,-4,c.map(v=>v*.85),1);
 for(let k=0;k<9;k++)f.column(-32+k*8,14,0,11,.10,[.6,.6,.6],{nobase:1,cap:0,n:5});const L=[];for(let k=0;k<13;k++)L.push([...f.w(-W/2+5+k*8.6,.6,9).toArray(),2.4,.008,2600]);bake(v0,L,false,.75,.05);flush()}
/* the owner's model instead of the hand-built one, lit by the same lamps */
function model(old,name,x,z,ry,o={}){lmSwap(()=>{REC=[];try{old()}finally{MR=REC;REC=null}},()=>{for(const n of [].concat(name))lmPut(n,x,z,ry,o.recs?o.recs.concat(o.only?[]:MR):MR,o)})}
let MR=[];
/* a row of iron posts: where a square opens on to something that is not part of the drive, one can see why the car stops */
function posts(l){for(let k=0;k<l.length-1;k++){const [a,b]=l[k],[c,d]=l[k+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/2));for(let i=0;i<=n;i++)bollard(a+(c-a)*i/n,b+(d-b)*i/n)}}
/* lamps in the ground round a building: W wide, front line at local z 0, D deep */
function ringL(x,z,ry,W,D,o={}){const f=frame(x,z,ry),L=[],k=o.k||2.5,r=o.r||.009;for(let a=-W/2;a<=W/2+.1;a+=W/Math.max(1,Math.round(W/8)))L.push([...f.w(a,.5,6).toArray(),k,r,2400]);for(const e of[-1,1])for(let d=4;d<D;d+=11)L.push([...f.w(e*(W/2+5),.5,-d).toArray(),k*.8,r,1500]);return [{L,amber:o.amber!==false,gain:o.gain||1,amb:.03}]}
const lone=(name,x,z,ry,W,D,o={})=>{if(lmOn()){lmPut(name,x,z,ry,ringL(x,z,ry,W,D,o),o);aoBlob(x,z-0,Math.max(W,D)*.6,.35)}};
function stage2(){
 lawn(100,870,1400,1488);lawn(100,850,1700,1960);lawn(60,1000,2125,2300);lawn(100,1010,1965,2010);lawn(60,680,2010,2062);
 for(const x of[240,320,410,500])lawn(x,x+60,1590,1690);
 trajanColumn(168,1470);size('图拉真纪念柱',0);trajanMarkets(268,1462);flush();forumAugustus(395,1470);flush();
 /* Forum valley, south of the road */
 if(!lmOn()){const v0=vN();const f=frame(300,1610,PI);for(const xx of[-4.4,0,4.4])f.column(xx,0,2.6,14.5,.85,MAR,{fl:14});f.bx(-6,6,17.1,19.3,-1.2,1.2,MAR,4);f.bx(-12,12,0,2.6,-9,6,TRAV,1);   /* three columns of Castor and Pollux */
  const g=frame(205,1605,PI*.92);for(let k=0;k<6;k++)g.column(-10+k*4,6,4,11.5,.75,GRAN);for(const e of[-10,10])g.column(e,2,4,11.5,.75,GRAN);g.bx(-11.4,11.4,15.5,17.8,4.8,7.2,MAR,4);g.bx(-13,13,0,4,-12,8,TRAV,1);g.prism(-11.4,-2,17.8,3,4.8,7.2);   /* Saturn, eight columns */
  bake(v0,[[300,1,1588,4,.006],[290,3,1604,2.4,.02],[308,3,1604,2.4,.02],[205,1,1583,4,.006],[192,1,1590,3,.01],[216,1,1590,3,.01]],false,1.05);aoBlob(300,1610,12,.4)}
 if(!lmOn()){ruinRow(430,1612,.1,9,4.6,8,.5,GRAN);ruinRow(470,1650,.05,8,4.6,7,.5);rubble(380,1625,60,60);rubble(560,1640,40,30);{const v0=vN();ruinRow(560,1622,.2,7,5,9,.6);bake(v0,[[550,.6,1606,3,.01],[572,.6,1610,3,.01]],false)}}else{rubble(400,1650,40,40);rubble(520,1650,30,24);ruinRow(640,1640,.1,7,4.6,8,.5,GRAN)}
 flush();const MO=lmOn();model(()=>maxentius(715,1662),'maxentius',715,1662,PI);flush();model(()=>colosseum(965,1660),'colosseum',965,1660,0);model(()=>constantine(860,1779),'arch',860,1779,PI/2,{gain:.85});
 /* the Forum, south of the road, with the owner's temples and arches (their places here are simplified) */
 if(MO){lone('severus',262,1578,PI,26,13,{gain:.9});lone('saturn',205,1580,PI*.95,31,23,{amber:false});lone('curia',345,1574,PI,21,26);lone('faustina',560,1604,PI,22,39);lone('castor',455,1600,PI*1.04,29,24,{amber:false});lone('titus',792,1700,PI*.5,10,15,{gain:.9})}flush();
 palatine(330,690,1962);
 {const v0=vN(),f=frame(420,1770,0);brickArches(f,-150,16,10,0,12,6);brickArches(f,-100,10,10,12,9,5);const L=[];for(let k=0;k<16;k++)L.push([...f.w(-145+k*10,2,-2).toArray(),1.6,.03,400]);bake(v0,L,true)}
 /* the Circus: the long bank of seats, remains of the spina, the medieval tower at the curve */
 {const v0=vN();for(let k=0;k<5;k++)box(CITY,V3(420,0,2132+k*5),V3(1,0,0),300-k*3,2.5,0,1+k*1.2,GRASS,[2,0,0,0]);for(let j=0;j<16;j++)box(CITY,V3(250+j*26,0,2118),V3(1,0,0),rr(5,10),1.6,0,rr(.6,1.7),BRICK,[1,0,0,0]);
  const f=frame(800,2115,.3);f.bx(-4,4,0,17,-4,4,BRICK,1,0,4);for(let j=-3;j<=3;j+=2)f.bx(j-.6,j+.6,17,18.4,-4,4,BRICK,1);bake(v0,[[790,1,2102,3.4,.008],[808,1,2104,3,.01]],true,1,.02)}
 for(let i=6;i<N-6;i+=9)for(const s of[1,-1]){if(inTun(i)||inTun(Math.min(N-1,i+8))||inTun(Math.max(0,i-8)))continue;const p=P[i],n=NM[i],o=HW[i]+SW+rr(3,7),x=p.x+n.x*s*o,z=p.z+n.z*s*o;if((x>800&&x<1130&&z<1830)||(x>640&&x<800&&z>1620&&z<1700)||Math.hypot(x-168,z-1470)<13||nearRoad(x,z,SW+1))continue;if(z<1720||rnd()<.45){const v0=vN();pine(x,z);if(i%27<9)bake(v0,[[x+2.2,.5,z+1.5,3,.012,600],[x-2,.5,z-2,2.4,.012,600]],true,.9,.02)}}
 flush();
 for(let j=0;j<34;j++){const x=rr(80,980),z=rr(2168,2230);(rnd()<.6?pine:cypress)(x,z)}
 roadLamps(TA[1]+8,idx(800,1623),30);roadLamps(idx(812,1622),idx(925,1777),30);roadLamps(idx(805,1787),TB[0]-6,32);
 for(let j=0;j<11;j++)modernAt([1152,1520+j*29,0,1,14,8],-1,0,'umb');for(let j=0;j<9;j++)modernAt([886+j*29,1486,1,0,14,8],0,1,'umb');for(let j=0;j<8;j++)(j%3?pine:cypress)(880+j*30+rr(-6,6),1836+rr(-8,14));
 for(let j=0;j<26;j++){const x=60+j*32+rr(-6,6);if(x<870&&!nearRoad(x,1392,24))house(x,1392+rr(-8,8),rr(-.15,.15),rr(16,24),rr(12,16),rr(15,24))}
 for(let j=0;j<16;j++){const x=90+j*56;house(x,2262+rr(-8,8),rr(-.1,.1),rr(18,26),rr(12,16),rr(12,18))}
 fao(770,2168);events2();
 {const v0=vN();dome(520,1404,30,9,10,LEAD,2,8);loft(520,1404,[[0,9.6],[28,9.6],[28.6,10.6],[30,10.4]],24,TRAV,1);bake(v0,[[520,22,1424,4,.006],[505,24,1418,3,.01]],false)}flush()}

/* ==================================================== stage 3 ==================================================== */
function water(x0,x1,z0,z1,y=.05,cir=0){const g=cir?new THREE.CircleGeometry(cir,40):new THREE.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-PI/2);g.translate((x0+x1)/2,y,(z0+z1)/2);g.setAttribute('lat',new THREE.Float32BufferAttribute(new Array(g.attributes.position.count).fill(1),1));const m=new THREE.Mesh(g,cir?basinMat:slabMat);scene.add(m);return m}
function trevi(){const f=frame(-275,811,0),v0=vN();   /* facade faces +z, down the street the road comes up */
 f.bx(-28,28,0,22,-14,0,TRAV.map((c,i)=>c*[.60,.52,.44][i]),1,0,2.5);
 /* side bays: giant pilasters, windows in two storeys */
 for(const e of[-1,1]){for(const a of[9.6,15.6,21.6,27.2])f.bx(e*a-.7,e*a+.7,3,18.6,0,.45,MAR,4,0,4);for(const a of[12.6,18.6,24.4]){for(const [y,h] of[[7.4,3.7],[13.6,3]]){glass(f,e*a-1.05,e*a+1.05,y,y+h,.04,rnd()<.5);f.bx(e*a-1.5,e*a-1.05,y-.2,y+h+.4,0,.3,MAR,4);f.bx(e*a+1.05,e*a+1.5,y-.2,y+h+.4,0,.3,MAR,4);f.bx(e*a-1.6,e*a+1.6,y-.6,y-.2,0,.55,MAR,4);if(y<9)f.prism(e*a-1.9,e*a+1.9,y+h+.4,.9,0,.6);else f.bx(e*a-1.8,e*a+1.8,y+h+.4,y+h+.8,0,.6,MAR,4)}}}
 f.bx(-28.4,28.4,0,3,0,1,TRAV,1);f.bx(-28.4,28.4,18.6,19.7,-.2,.7,MAR,4);f.bx(-28.8,28.8,19.7,20.8,-.2,1.5,MAR,4);f.bx(-28,28,20.8,23.6,-13,-.6,MAR,4);for(let k=0;k<20;k++)f.bx(-27.5+k*2.9,-26.9+k*2.9,23.6,24.6,-1.2,-.7,MAR,4);f.bx(-28,28,24.6,24.9,-1.4,-.5,MAR,4);
 /* the triumphal centre: niche, four free columns, attic with inscription tablet, statues and arms */
 arcade((s,d)=>f.w(-8.6+s*17.2,0,d+2.2),1,2.4,19,{col:MAR,k:4,dep:5.2,open:.42,top:17.2,back:.55,nA:16,ring:.7});for(const e of[-8.6,8.6])f.bx(e-.05,e+.05,2.4,19,0,2.2,MAR,4);
 for(const a of[-7.4,-4.6,4.6,7.4]){f.bx(a-1,a+1,2.4,3.6,2.2,4.4,MAR,4);f.column(a,3.4,3.6,14.6,.72,MAR,{fl:14});f.bx(a-.9,a+.9,18.2,20.4,2.2,4.4,MAR,4)}
 f.bx(-9,9,19,20,2,3.4,MAR,4);f.bx(-9.4,9.4,20,21,1.8,4.6,MAR,4);f.bx(-8.6,8.6,21,27,-1,2.8,MAR.map(c=>c*.86),4,0,2);f.bx(-9,9,27,27.8,-1.2,3.3,MAR,4);f.bx(-7.2,7.2,21.7,26.4,2.8,2.95,[.82,.79,.72],4);
 for(const [i,a] of[-7.4,-4.6,4.6,7.4].entries()){const q=f.w(a,0,3.5);sculpt(i%2?'woman':'woman2',q.x,21,q.z,0,2.1,MAR,4)}
 for(const e of[-1,1]){const q=f.w(e*3.2,0,1.6);sculpt('victory',q.x,27.8,q.z,0,1.35,MAR,4,e>0)}{const q=f.w(0,0,1.4);putGeo(SPH,q.x,29.2,q.z,0,1.35,1.5,.5,MAR,4);putGeo(CONE,q.x,30.8,q.z,0,.8,.9,.7,MAR,4)}
 for(const e of[-1,1]){relief(f,Math.min(e*4.05,e*7.95),Math.max(e*4.05,e*7.95),13.6,16.6,2.26,e>0?2:1);const q=f.w(e*6,0,2.9);sculpt('woman2',q.x,7.6,q.z,0,2.3,MAR,4,e>0);f.bx(e*6-1,e*6+1,6.8,7.6,2.2,3.6,MAR,4)}
 /* Oceanus on his shell, the sea horses and their tritons, the rocks */
 {const q=f.w(0,0,3.4);const vO=vN();sculpt('man',0,0,0,0,1,MAR,4);let hm=0;for(let v=vO;v<vN();v++)hm=Math.max(hm,CITY.pos[v*3+1]);for(const k of['pos','nrm','col'])CITY[k].length=vO*3;CITY.inf.length=vO*4;CITY.inf2.length=vO*4;const so=5.8/.843/hm;window.__oce=[hm,so];sculpt('man',q.x,8,q.z+1.4,0,so,MAR,4);putGeo(SPH,q.x,7.3,q.z+1.2,0,3.4,1,2.2,MAR,4);f.bx(-3.4,3.4,0,7,0,6,TRAV.map(c=>c*.75),1)}
 for(const e of[-1,1]){const q=f.w(e*7.4,0,10.2);sculpt('qhorse',q.x,3.4,q.z,e*.6,2.1,MAR,4,e>0);const t=f.w(e*3.9,0,10.6);sculpt('man',t.x,3.2,t.z,e*.45,1.9,MAR,4,e>0)}
 let sd=0;for(const [w,h,a,b] of[[27,5,.9,3],[25,3.7,3,6],[22,2.2,6,9]])f.bx(-w,w,0,h,a,b,TRAV.map(c=>c*.5),1);
 for(let k=0;k<640;k++){const x=rr(-27.5,27.5),z=rr(1.4,13.2-Math.abs(x)*.13),top=Math.max(.5,(7.1-Math.abs(x)*.055)-z*.5)*rr(.86,1.12);if(Math.abs(x)<3.2&&z<9)continue;const q=f.w(x,0,z);const b=k%3?1:.55,c=sh(TRAV,.45,.85),wt=clamp((z-8)/4,0,1)*.75;putGeo(k%4?ROCK:BOXG,q.x,Math.max(.2,top-rr(.5,1.6)),q.z,rnd()*6,rr(.9,2.1)*b,rr(.7,1.6)*b,rr(.8,1.6)*b,[c[0]*(1-wt*.55),c[1]*(1-wt*.05),c[2]*(1+wt*.35)],1,rr(-.6,.6),rr(-.6,.6))}
 for(let k=0;k<3;k++){const w=2.2+k*1.2,q=f.w(0,0,4.6+k*1.9);putGeo(BOXG,q.x,5.4-k*1.75,q.z+2.6+k*.8,0,w*2.2,.5,2.6,MAR,4)}
 resize(v0,-275,811,.865,.843,.865);size('许愿池',v0);letters(frame(-275,811,0),-6,6,18.5,22.1,2.63,['CLEMENS XII PONT MAX','AQVAM VIRGINEM','COPIA ET SALVBRITATE COMMENDATAM','CVLTV MAGNIFICO ORNAVIT']);
 /* light from below and close to the wall, so columns, cornices and figures throw the wall back; the niche glows from inside; the attic has lamps of its own */
 const L=[];for(const e of[-22.4,-18.8,-13.6,-8,8,13.6,18.8,22.4])L.push([-275+e,5,815,3.4,.035,900]);for(const e of[-5.2,0,5.2])L.push([-275+e,.6,828,3.8,.012,1700]);for(const e of[-7,-2.5,2.5,7])L.push([-275+e,17.4,816.6,2.6,.05,420]);L.push([-275,6,818,3.2,.06,260],[-275,13,812.6,2.4,.08,160]);for(const e of[-9,9])L.push([-275+e,.8,826,2.8,.025,700]);bake(v0,L,false,.8,.015);
 falls([[0,2.3,818.4,4.6,1.6],[0,3.6,820,3.1,1.6],[0,5,821.6,1.6,1.6],[-9.5,1.4,820.4,3,2],[10.4,1.5,820.4,3.1,2],[-14.6,1,819.6,2.8,1.8],[15,1.1,819.6,2.9,1.8],[-19.4,.8,819,2.4,1.6],[19.6,.8,819,2.4,1.6]].map(q=>[q[0]-275,...q.slice(1)]),-299,-251,824.4);
 /* basin: rim on the town side, steps */
 const B={x0:-297,x1:-253,z0:813,z1:838};water(B.x0,B.x1,B.z0,B.z1,.05);glowWater(B.x0+.3,B.x1-.3,B.z0+8,B.z1-.1,.07);{const g=frame(0,0,0);let X=B.x0;for(;X<B.x1;X+=3)if(!nearRoad(X+1.5,B.z1+.6,.6)){g.bx(X,Math.min(B.x1,X+3),0,.42,B.z1,B.z1+.8,MAR,4);g.bx(X,Math.min(B.x1,X+3),0,.2,B.z1+.8,B.z1+1.9,TRAV,1)}for(const x of[B.x0-1,B.x1])for(let z=B.z0;z<B.z1;z+=2)if(!nearRoad(x+.5,z+1,1))g.bx(x,x+1,0,.75,z,z+2,MAR,4)}
 for(const [x,z] of[])if(!nearRoad(x,z,.6))lampPost(x,z);flush()}
function pantheon(){const X=-680,Z=800,v0=vN(),f=frame(X,Z,PI/2);   /* front faces +x; local x runs north */
 loft(X,Z,[[0,27.8],[9.4,27.8],[9.5,28.3],[10.3,28.3],[10.4,27.7],[19.4,27.7],[19.5,28.2],[20.4,28.2],[20.5,27.6],[29,27.6],[29.1,28.5],[30.2,28.5]],56,BRICK,1);
 const pr=[];for(let k=0;k<7;k++)pr.push([30.2+k*1.05,27.6-k*1.35],[31.25+k*1.05,27.5-k*1.35]);for(let k=0;k<=7;k++){const a=.42+k/7*.98;pr.push([37.6+(Math.sin(a)-Math.sin(.42))*12.2,19*Math.cos(a)/Math.cos(.42)])}loft(X,Z,pr,56,LEAD,2);
 for(let k=0;k<14;k++){const a=k/14*TAU+.2;if(Math.cos(a-PI/2)>.8)continue;}
 /* the block between porch and drum, the porch: eight granite columns in front, the road runs inside between them and the wall */
 f.bx(-16.4,16.4,0,30.6,22,34.4,BRICK,1,0,6);f.bx(-16.6,16.6,0,17,34.4,35,[.56,.44,.32],1,0,2.5);
 for(let k=0;k<8;k++)f.column(-15.65+k*4.471,49.6,.2,14.15,.74,k%2?GRAN:[.50,.38,.35],{n:16});for(const k of[0,2,5,7])for(const zz of[45.1,40.6])f.column(-15.65+k*4.471,zz,.2,14.15,.74,[.50,.38,.35],{n:14});for(let k=0;k<3;k++)f.bx(-17.4-k*.5,17.4+k*.5,0,.45-k*.15,35,51.4+k*.6,TRAV,1);
 for(const e of[-1,1]){for(const zz of[35.9])f.bx(e*15.6-.8,e*15.6+.8,0,14.35,35,zz,MAR,4)}
 for(const e of[-1,1])f.bx(e*15.7-.8,e*15.7+.8,14.35,17.2,35,50.6,MAR,4);f.bx(-16.5,16.5,14.35,15.7,48.7,50.5,MAR,4);f.bx(-16.5,16.5,15.7,17.2,48.8,50.4,MAR,4);f.bx(-16.95,16.95,17.2,17.8,34.8,51.1,MAR,4);
 letters(f,-14.6,14.6,15.75,17.05,50.47,['M·AGRIPPA·L·F·COS·TERTIVM·FECIT']);   /* the real inscription */
 f.prism(-16.95,16.95,17.8,7.4,34.8,50.6,MAR,4);
 q3(f.w(-15.6,14.5,34.9),f.w(15.6,14.5,34.9),f.w(15.6,14.5,49),f.w(-15.6,14.5,49),V3(0,-1,0),[.30,.20,.12],1);for(let k=0;k<4;k++)f.bx(-15.4,15.4,13.9,14.5,37.4+k*3.1,37.9+k*3.1,[.30,.20,.12],1);
 f.bx(-3.9,3.9,0,12.7,35,35.5,MAR,4);f.bx(-2.95,2.95,.4,11.9,35.5,35.65,[.17,.12,.06],4);for(let k=0;k<9;k++)f.bx(-2.6+k*.65-.05,-2.6+k*.65+.05,8.3,11.6,35.65,35.74,[.30,.21,.10],4);for(const e of[-1,1])for(const y of[.9,3.5,6.4])f.bx(e*1.2-.85,e*1.2+.85,y*.84+.3,y*.84+2,35.65,35.72,[.24,.17,.085],4);f.bx(-.06,.06,.2,8.8,35.65,35.75,DARK,3);for(const y of[7.9])f.bx(-2.95,2.95,y,y+.2,35.65,35.75,[.30,.21,.10],4);
 for(const e of[-1,1]){arcade((s,d)=>f.w(e*10-2.6+s*5.2,0,35.05+d),1,1.2,12,{col:MAR,k:4,dep:1.6,open:.62,top:10.4,back:.8,nA:10});}
 size('万神殿',v0);/* the porch glows from within, so the columns stand dark against it; grazing light up their fronts and across the pediment; the drum only half seen */
 const lz=x=>x-X,inside=(x,y,z)=>lz(x)>34.3&&lz(x)<48.6&&y<14.7,L=[],K=[];for(const e of[-13.4,-6.7,0,6.7,13.4])K.push([...f.w(e,1,38.2).toArray(),2.1,.03,700],[...f.w(e,1,43).toArray(),1.0,.03,500]);
 for(let k=0;k<7;k++)L.push([...f.w(-13.4+k*4.471,.5,53.4).toArray(),2.7,.035,800]);for(let k=0;k<5;k++)L.push([...f.w(-13+k*6.5,18.4,54).toArray(),2.1,.03,500]);L.push([...f.w(0,1,72).toArray(),2.4,.004,4200]);
 for(let k=0;k<12;k++){const a=k/12*TAU;if(Math.cos(a)<.75)L.push([X+Math.cos(a)*36,1,Z+Math.sin(a)*36,2.6,.008,1500])}for(const e of[-14,14])L.push([...f.w(e,31.5,31).toArray(),2.6,.012,1500]);
 bake(v0,K,true,1.25,.03);bake(v0,L,false,.85,.015,(x,y,z)=>!inside(x,y,z));
 for(const e of[-11,-3.6,3.6,11]){const q=f.w(e,0,47.6);LAMPS.push(V3(q.x-4,9.5,q.z));box(CITY,V3(q.x-4,0,q.z),V3(1,0,0),.18,.18,9.2,9.8,[0,0,0],[5,0,0,0])}
 flush()}
function rotonda(){{const v1=vN();obelisk(-603,817,4.6,6.3,.75);loft(-603,817,[[0,5.6],[.4,5.6],[.4,5],[1.2,5.2],[1.4,5],[1.35,4.6],[.9,4.5]],24,MAR);box(CITY,V3(-603,0,817),V3(1,0,0),1.7,1.7,0,4.6,MAR,[4,0,0,0]);water(-603,-603,817,817,1.05,4.5);bake(v1,[[-599,1.3,814,2.4,.03],[-606,1.3,820,2.4,.03]],false)}flush()}
function fountain(x,z,R,fig,sc){const v0=vN();loft(x,z,[[0,R+.9],[.35,R+.9],[.35,R+.3],[.9,R+.4],[1.05,R+.4],[1.05,R-.1],[.5,R-.2]],32,MAR);water(x,x,z,z,.8,R-.15);for(let k=0;k<6;k++){const a=(k+.5)/6*TAU,q=[Math.sin(a),Math.cos(a)];jet(x+q[0]*(R-.4),1.25,z+q[1]*(R-.4),x+q[0]*(R*.42),.82,z+q[1]*(R*.42),.07)}
 for(let k=0;k<9;k++)putGeo(ICO,x+rr(-1.4,1.4),rr(.6,1.6),z+rr(-1.4,1.4),rnd()*6,rr(.6,1.4),rr(.5,1),rr(.6,1.3),TRAV,1);sculpt(fig,x,1.9,z,rnd()*6,sc,MAR,4);for(let k=0;k<6;k++){const a=k/6*TAU;sculpt(k%2?'river':'manL',x+Math.sin(a)*R*.62,.85,z+Math.cos(a)*R*.62,a,k%2?.8:.85,MAR,4)}bake(v0,[[x+R*.7,.9,z,2.2,.04],[x-R*.7,.9,z+1,2.2,.04],[x,.9,z-R*.7,2,.04]],false);aoBlob(x,z,R+1,.4)}
function fourRivers(x,z){const v0=vN(),R=11;loft(x,z,[[0,R+.9],[.35,R+.9],[.35,R+.3],[.8,R+.35],[.95,R+.35],[.95,R-.1],[.4,R-.2]],40,MAR);water(x,x,z,z,.75,R-.15);
 /* travertine rock pierced by arches, four river gods, obelisk */
 for(const [a,b] of[[1,1],[1,-1],[-1,1],[-1,-1]]){for(let k=0;k<13;k++){const y=k*.52;putGeo(ICO,x+a*(3.5-y*.27+rr(-.4,.4)),.5+y,z+b*(3.5-y*.27+rr(-.4,.4)),rnd()*6,rr(1.1,1.7),rr(.7,1.1),rr(1.1,1.7),sh(TRAV,.75,1),1,rr(-.4,.4),rr(-.4,.4))}sculpt('river',x+a*4.6,3.0,z+b*4.6,Math.atan2(a,b),2.1,MAR,4,a*b>0)}
 box(CITY,V3(x,0,z),V3(1,0,0),2.7,2.7,6.2,8,TRAV,[1,0,0,0]);sculpt('qhorse',x+3,1.1,z,PI/2,.85,MAR,4);sculpt('lion',x-3.4,1,z,-PI/2,1.3,MAR,4);obelisk(x,z,8,14.5,1.15);
 size('四河喷泉',v0);bake(v0,[[x+7,1,z+3,2.8,.02],[x-7,1,z-3,2.8,.02],[x+2,1,z-7,2.6,.02],[x-2,1,z+7,2.6,.02],[x+12,1,z+12,3,.006],[x-12,1,z-12,3,.006]],false,1.05,.05);A.FLOODS.push([x+8,1,z+4,3],[x-8,1,z-4,3]);aoBlob(x,z,12,.4)}
function agnese(){const f=frame(-869,885,PI/2),v0=vN();   /* Sant'Agnese in Agone, faces the piazza (+x) */
 const cv=x=>-Math.max(0,1-(x/11)**2)*2.4;for(let k=0;k<12;k++){const a=-11+k*22/12,b=a+22/12;q3(f.w(a,0,cv(a)),f.w(b,0,cv(b)),f.w(b,11,cv(b)),f.w(a,11,cv(a)),f.az,TRAV,1);q3(f.w(a,11,cv(a)),f.w(b,11,cv(b)),f.w(b,21,cv(b)),f.w(a,21,cv(a)),f.az,TRAV,1);for(const [y0,y1,o] of[[17.2,18.6,.6],[21,22,.9],[1.2,2,.35]])q3(f.w(a,y0,cv(a)+o),f.w(b,y0,cv(b)+o),f.w(b,y1,cv(b)+o),f.w(a,y1,cv(a)+o),f.az,MAR,4),q3(f.w(a,y1,cv(a)),f.w(b,y1,cv(b)),f.w(b,y1,cv(b)+o),f.w(a,y1,cv(a)+o),UP,MAR,4)}
 for(const a of[-9.6,-5.6,-2.9,2.9,5.6,9.6])f.column(a,cv(a)+.9,2,15.2,.72,MAR,{n:14});f.prism(-4.4,4.4,18.6,2.4,-2.4,-.9);
 for(const [a,w,h] of[[0,1.7,7.6],[-7.6,1.1,5.2],[7.6,1.1,5.2]]){f.bx(a-w-.5,a+w+.5,2,h+1,cv(a)-.05,cv(a)+.25,MAR,4);f.bx(a-w,a+w,1.4,h,cv(a)+.25,cv(a)+.32,[.16,.09,.05],1);f.bx(a-w-.7,a+w+.7,h+1,h+1.5,cv(a),cv(a)+.7,MAR,4)}for(let k=0;k<6;k++)f.bx(-10,10,0,1.2-k*.2,k*.5-1,k*.5-.5,TRAV,1);
 f.bx(-11,11,0,22,-26,-2.6,TRAV,1);
 for(const e of[-1,1]){const x0=e*15.6;f.bx(x0-4.6,x0+4.6,0,22,-7,0,TRAV,1,0,5.5);for(const a of[-3.9,3.9])f.bx(x0+a-.55,x0+a+.55,1.4,17.2,0,.4,MAR,4);f.bx(x0-5,x0+5,17.2,18.6,-.2,.7,MAR,4);f.bx(x0-5,x0+5,21,22,-7.2,.9,MAR,4);for(const y of[4,11.4]){glass(f,x0-1.2,x0+1.2,y,y+4,.04,rnd()<.5);f.bx(x0-1.7,x0+1.7,y+4,y+4.5,0,.5,MAR,4)}
  const c=f.w(x0,0,-3.5);for(let q=0;q<8;q++){const a=q/8*TAU+.39;const u=x0+Math.sin(a)*3.4,w=-3.5+Math.cos(a)*3.4;f.column(u,w,22.4,8.4,.42,MAR,{n:8})}loft(c.x,c.z,[[22,4.2],[22.6,4.2]],16,MAR);loft(c.x,c.z,[[23,2],[30.6,2]],16,TRAV,1);loft(c.x,c.z,[[30.8,4],[31.8,4.3],[32,3.6],[34,3.3],[34.4,2.3],[37,1.5],[39,.5],[40.6,.35],[41,.02]],16,MAR)}
 const c=f.w(0,0,-14);loft(c.x,c.z,[[22,11.4],[24,11.4],[24,10],[34.6,10],[34.7,11.2],[36,11.2],[36.2,10.4]],32,TRAV,1);for(let q=0;q<16;q++){const a=q/16*TAU;const u=Math.sin(a)*10.6,w=-14+Math.cos(a)*10.6;f.column(u,w,24.4,10.2,.45,MAR,{n:8});if(q%2){const e=frame(c.x+Math.sin(a)*10.05,c.z+Math.cos(a)*10.05,a);glass(e,-1,1,26.4,32,.03,false)}}
 dome(c.x,c.z,36.2,10.4,12.5,LEAD,2,16);loft(c.x,c.z,[[48.4,2.4],[49,2.4],[49.1,1.7],[53,1.7],[53.4,2.3],[54,1.8],[56.6,.3],[59.5,.12]],12,MAR);
 size('圣阿涅塞教堂',v0);const L=[];for(const a of[-15,-7,0,7,15])L.push([...f.w(a,1,13).toArray(),3.2,.007,2800]);L.push([...f.w(-9,23,3).toArray(),2.4,.012,1500],[...f.w(9,23,3).toArray(),2.4,.012,1500],[...f.w(0,37,-1).toArray(),2.2,.02,1200],[...f.w(-15.6,23,-3.5).toArray(),1.4,.06,200],[...f.w(15.6,23,-3.5).toArray(),1.4,.06,200]);bake(v0,L,false,1.05,.05);flush()}
/* (2026-12-23) owner: the real Trevi lies below the square; shape after his aerial view: a wide basin with rounded corners, a strip of dark paving round it,
   then steps up to the square on three sides, with a parapet. The depth (1.9 m) and the widths are estimates */
const PITD=1.9;
function treviPit(){const cx=-275,cz=817,v0=vN(),n=60,pw=(v,e)=>Math.pow(Math.max(0,v),e),E=(k,a,b,y)=>{const t=-PI/2+PI*k/n,q=Math.sin(t);return V3(cx+Math.sign(q)*pw(Math.abs(q),.625)*a,y,cz+pw(Math.cos(t),.625)*b)},
  S=6,st=[.50,.47,.41],dk=[.20,.20,.21];
 const band=(k,a,b,y,a1,b1,y1,N,c)=>q3(E(k,a,b,y),E(k+1,a,b,y),E(k+1,a1,b1,y1),E(k,a1,b1,y1),N,c,1);
 for(let k=0;k<n;k++){const p0=E(k,1,1,0),p1=E(k+1,1,1,0),inn=V3(p1.z-p0.z,0,-(p1.x-p0.x)).normalize();if(inn.dot(V3(cx-p0.x,0,cz-p0.z))<0)inn.negate();const out=inn.clone().negate();
  for(let j=0;j<S;j++){const a=24.5-j*.55,b=20-j*.55,y=-j*PITD/S,y1=-(j+1)*PITD/S;band(k,a,b,y,a,b,y1,inn,st.map(c=>c*.75));band(k,a,b,y1,a-.55,b-.55,y1,UP,st)}
  band(k,21.2,16.7,-PITD,19,14.5,-PITD,UP,dk);                                   /* the sunken paving */
  band(k,19,14.5,-PITD,18.9,14.4,-1.42,out,TRAV);band(k,18.9,14.4,-1.42,18.4,13.9,-1.42,UP,TRAV);band(k,18.4,13.9,-1.42,18.4,13.9,-1.75,inn,TRAV);   /* the low rim */
  band(k,24.5,20,.42,24.5,20,0,inn,TRAV);band(k,24.9,20.4,.42,24.9,20.4,0,out,TRAV);band(k,24.5,20,.42,24.9,20.4,.42,UP,TRAV);   /* parapet and iron rail */
  const p=E(k,24.7,20.2,0),q=E(k+1,24.7,20.2,0),d=q.clone().sub(p),L=d.length();if(L<.02)continue;d.normalize();const c=p.clone().add(q).multiplyScalar(.5);box(CITY,c,d,L/2,.022,1.0,1.045,IRON,[3,0,0,0]);if(k%2)box(CITY,p,d,.03,.03,.4,1.06,IRON,[3,0,0,0])}
 for(const e of[-1,1])q3(V3(cx+e*18.4,0,cz),V3(cx+e*24.9,0,cz),V3(cx+e*24.9,-PITD,cz),V3(cx+e*18.4,-PITD,cz),V3(0,0,1),TRAV,1);
 {const p=[],ix=[];for(let k=0;k<=n;k++){const q=E(k,18.45,13.95,-1.55);p.push(q.x,q.y,q.z,q.x,q.y,cz-8)}for(let k=0;k<n;k++)ix.push(k*2,k*2+2,k*2+1,k*2+1,k*2+2,k*2+3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeBoundingSphere();const m=new THREE.Mesh(g,basinMat);basinMat.side=THREE.DoubleSide;scene.add(m)}
 const L=[];for(let k=0;k<9;k++){const p=E(4+k*(n-8)/8,20,15.5,-1.2);L.push([p.x,p.y,p.z,1.5,.05,200])}L.push([cx-9,4,843,1.4,.012,900],[cx+9,4,843,1.4,.012,900]);bake(v0,L,false,1,.07);flush()}
function stage3(){
 model(trevi,'trevi',-275,832,0,{y:-PITD,cut:(e,y,z)=>e.mat==='Travertino'&&y<1&&z>-19||e.mat==='Acqua'&&y<1});treviPit();model(pantheon,'pantheon',-627,800,PI/2);rotonda();
 for(const [x,z] of[[-289,841.6],[-287.8,841.9],[-281,841.5],[-270,841.7],[-268.9,841.4],[-262,842],[-257,843],[-251,832],[-250.6,826],[-301,834],[-300.6,829],[-256,860],[-255,861.4],[-294,884]])if(!nearRoad(x,z,2.2))person(x,z,Math.atan2(-275-x,815-z));
 for(const [x,z] of[[-627.5,787],[-626.6,788.2],[-627,797],[-626,806],[-627.2,807.2],[-634,794],[-635,803],[-641,799],[-641.4,801],[-625,813],[-613,814],[-592,824],[-580,820],[-578,781],[-637,787]])if(!nearRoad(x,z,.6))person(x,z);flush();
 RECT.push([-275,803,1,0,25,9],[-680,800,1,0,29,29],[-647,800,1,0,18,17],[-883,885,0,1,21.5,14]);
 const row=(...l)=>frontage(...l,q=>clear(q,SW-.35)&&free(q),(q,t)=>{RECT.push(q);ENDS.push([q,t]);tick()});
 /* Piazza di Trevi: small and tight; in from the south; (2026-12-23, owner) then right along the edge of the basin and out through the lane beside the palace */
 row(-247,811,-247,888,-275,850);row(-319,811,-319,888,-275,850);row(-319,888,-247,888,-275,850);
 /* Piazza della Rotonda: in from the east, out to the north, the porch closes the west side */
 row(-570,772,-570,830,-600,800);row(-645,830,-570,830,-600,800);row(-645,772,-570,772,-600,800);row(-633,818,-633,830,-600,800);row(-633,772,-633,782.5,-600,800);
 /* Piazza Navona: the long shape of Domitian's stadium; the road winds between the three fountains */
 row(-812,756,-812,1006,-840,880);row(-868,756,-868,1006,-840,880);row(-868,756,-812,756,-840,880);row(-868,1006,-812,1006,-840,880);
 model(agnese,'agnese',-868,885,PI/2);model(()=>fourRivers(-843,885),'fiumi',-843,885,0,{cell:200});if(lmOn()){water(-843,-843,885,885,1.13,8.75);for(const d of[32,58,132,158,213,247,312,338]){const a=d/180*PI,q=[Math.sin(a),Math.cos(a)];jet(-843+q[0]*6.3,3.2,885+q[1]*6.3,-843+q[0]*7.7,1.1,885+q[1]*7.7,.42)}}fountain(-841,960+1,5.4,'man',1.3);fountain(-840,806,5.4,'man',1.3);
 for(const z of[770,800,832,862,910,940,970,996])for(const x of[-864.5,-815.5])if(!nearRoad(x,z,.8)&&!(x<-860&&z>861&&z<911))lampPost(x,z);
 for(const [x,z] of[[-299,846],[-251,846],[-251,878],[-296,880],[-574,776],[-574,826],[-624,826],[-592,776]])if(!nearRoad(x,z,.6))lampPost(x,z);
 for(let k=0;k<22;k++){const x=rr(-865,-815),z=rr(765,1000);if(!nearRoad(x,z,1)&&Math.hypot(x+843,z-885)>13&&Math.hypot(x+841,z-961)>7&&Math.hypot(x+840,z-806)>7)person(x,z)}flush();
 /* from the south: the wide street of the new capital (after 1870); the Baroque town round the Trevi; the oldest lanes between the Pantheon and Navona and beyond it */
 events3();const era3=i=>P[i].z>1175&&P[i].x>-400?(P[i].z>1500?'':'umb'):P[i].x<-600?'med':'';
 streets((i,s)=>!(P[i].z>1572&&P[i].z<1722&&NM[i].x*s<0),()=>0,era3);roadLamps(TA[1]+10,idx(-222,1200),30);backdrop(()=>true,2,i=>era3(i)==='umb');gables();cablesOver();overhead3();flush()}
function cablesOver(){for(let i=20;i<N-20;i+=Math.round(rr(9,16))){if(P[i].z>1190||inTun(i))continue;const p=P[i],n=NM[i],w=HW[i]+SW;if([1,-1].some(s=>!RECT.some(q=>Math.hypot(q[0]-(p.x+n.x*s*(w+8)),q[1]-(p.z+n.z*s*(w+8)))<9)))continue;const y=rr(7.5,10),sag=rr(.5,1),K=12,a0=V3(p.x+n.x*w,y,p.z+n.z*w),b0=V3(p.x-n.x*w,y+rr(-.8,.8),p.z-n.z*w);
 for(let k=0;k<K;k++){const f0=k/K,f1=(k+1)/K,a=a0.clone().lerp(b0,f0),b=a0.clone().lerp(b0,f1);a.y-=sag*4*f0*(1-f0);b.y-=sag*4*f1*(1-f1);const d=b.clone().sub(a),l=d.length();d.normalize();const s=UP.clone().cross(d).normalize();addGeo(CITY,BOXG,M4().makeBasis(d,d.clone().cross(s),s).scale(V3(l,.025,.025)).setPosition((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2),[.03,.03,.03],[3,0,0,0])}}}

/* ==================================================== stage 4 ==================================================== */
function bridge(){const v0=vN(),z=2350,x0=-1108,x1=-984,hw=4.8+SW+.35,n=5,bw=(x1-x0)/n,L=[];
 for(const e of[-1,1]){const f=frame(0,z,e>0?0:PI),m=(s,d)=>V3(x0+(e>0?s:n-s)*bw,0,z+e*(hw+d));arcade(m,n,-9,.17,{col:TRAV,dep:hw,open:.80,top:-1.1,back:0,nA:12,ring:.7,flat:.62});band(m,n,.17,.45,-.8,.25,MAR,4);
  for(let k=0;k<n*4;k++){const a=x0+k*bw/4;if(k%2)continue;}
  const X=V3(1,0,0);box(CITY,V3((x0+x1)/2,0,z+e*hw),X,(x1-x0)/2,.28,.17,.45,MAR,[4,0,0,0]);box(CITY,V3((x0+x1)/2,0,z+e*hw),X,(x1-x0)/2,.3,1.15,1.35,MAR,[4,0,0,0]);for(let x=x0+.6;x<x1;x+=1.1)box(CITY,V3(x,0,z+e*hw),X,.13,.13,.45,1.15,MAR,[4,0,0,0]);
  /* Bernini's ten angels, five a side */
  for(let k=0;k<5;k++){const x=x0+bw*(k+.5)+0,zz=z+e*(hw+.35);if(!lmOn()||k%4){box(CITY,V3(x,0,zz),X,1.05,1.05,.17,3.1,MAR,[4,0,0,0]);box(CITY,V3(x,0,zz),X,1.25,1.25,3.1,3.4,MAR,[4,0,0,0])}const yaw=e>0?PI:0;if(lmOn()){const q=k%4===0?0:1+(k+(e>0?1:0))%3,R=[{L:[[x-2.2,3.2,z+e*(hw-3.6),2.4,.05,300],[x+2.2,3.6,z+e*(hw-3.4),1.9,.05,300],[x,9,z+e*(hw-3),1.4,.04,300]],amber:false,gain:1,amb:.05}];lmPut('angel'+q,x,zz,e*PI/2,R,{y:q?3.4:.17,s:q?1:1.12,cell:300})}else{putGeo(SPH,x,3.8,zz,0,1,.6,1,MAR,4);sculpt(k%2?'woman':'woman2',x,4.0,zz,yaw,1.95,MAR,4,k%2>0)}
   if(!lmOn())for(const s of[-1,1]){putGeo(SPH,x+s*.62,6.75,zz+e*.5,yaw,.36,1.15,.12,MAR,4,0,s*-.42*(e>0?-1:1));putGeo(SPH,x+s*.78,6.1,zz+e*.55,yaw,.26,.95,.1,MAR,4,0,s*-.2*(e>0?-1:1))}
   L.push([x-1.6,.8,z+e*(hw-2.6),1.9,.05,300],[x+1.8,.8,z+e*(hw-2.4),1.4,.05,300]);L.push([x,-7.4,z+e*(hw+5),2.4,.02,500])}
  for(let k=0;k<=5;k++)lampPost(x0+k*bw+(k===0?1:k===5?-1:0),z+e*(hw-1.1))}
 size('圣天使桥',v0);bake(v0,L,false,1.05,.05);flush()}
function castle(){const X=-1236,Z=2350,v0=vN(),R=32,g=4.2,L=[];
 /* square base, 88 m, with the gate cut straight through it and through the drum */
 for(const s of[-1,1]){const f=frame(X+s*44,Z,s>0?PI/2:-PI/2);arcade((q,d)=>f.w(-9+q*18,0,d),1,0,14,{col:TRAV,dep:6,open:.24,top:6.4,back:.12,nA:12,ring:.6});for(const e of[-1,1]){f.bx(e>0?9:-44,e>0?44:-9,0,13,-6,0,BRICK,1,0,4);f.bx(e>0?9:-44,e>0?44:-9,9.4,10,0,.4,TRAV,1);for(let k=0;k<13;k++)f.bx(e*(10.4+k*2.6)-.8,e*(10.4+k*2.6)+.8,13,14.6,-1,0,BRICK,1)}
  for(let k=0;k<5;k++)f.bx(-8+k*4-.8,-8+k*4+.8,14.6,16,-1,0,BRICK,1);f.bx(-9.4,9.4,13.9,14.6,-6,.7,TRAV,1);{const w=f.w(0,0,.5);putGeo(SPH,w.x,11.6,w.z,f.ry,1.1,1.4,.35,MAR,4)}
  /* bastions at the corners */
  for(const e of[-1,1]){const c=f.w(e*46,0,-2);loft(c.x,c.z,[[0,11],[11,10],[11.2,10.6],[12,10.6],[12.2,10],[14.2,10]],20,BRICK,1);loft(c.x,c.z,[[14.2,10],[14.21,.2]],20,TRAV,1);L.push([...f.w(e*46,1,18).toArray(),3,.008,1800],[...f.w(e*26,1,12).toArray(),3,.01,1500])}
  L.push([...f.w(-9,1,9).toArray(),2.6,.015,900],[...f.w(9,1,9).toArray(),2.6,.015,900])}
 for(const e of[-1,1]){const f=frame(X,Z+e*44,e>0?0:PI);f.bx(-38,38,0,13,-3,0,BRICK,1,0,4);f.bx(-38,38,9.4,10,0,.4,TRAV,1);for(let k=0;k<27;k++)f.bx(-36+k*2.75-.8,-36+k*2.75+.8,13,14.6,-1,0,BRICK,1);for(const a of[-28,-9,9,28])L.push([...f.w(a,1,14).toArray(),3,.008,1800])}
 /* the drum: brick core, loggias, crenellated top; the passage under it */
 const nR=56,skip=b=>false,m=(s,d)=>{const a=s/nR*TAU;return V3(X+Math.cos(a)*(R+d),0,Z+Math.sin(a)*(R+d))};
 for(let b=0;b<nR;b++){const p=m(b+.5,0),n=m(b+.5,1).sub(p),at=(s,y)=>{const q=m(b+s,0);q.y=y;return q};const inG=false;for(const [y0,y1] of[[inG?9.4:0,14],[14,21],[21,26]])q3(at(0,y0),at(1,y0),at(1,y1),at(0,y1),n,b%3===0?BRICK.map(c=>c*1.12):BRICK,1);if(b%4===1)q3(at(.38,17.5),at(.62,17.5),at(.62,19.4),at(.38,19.4),n.clone(),DARK,1)}
 band(m,nR,13.4,14,0,.5,TRAV);band(m,nR,25.4,26.4,0,1.4,TRAV);arcade((s,d)=>m(s*nR/64,d+1.2),64,26.4,28.9,{col:BRICK,dep:1.1,open:.5,top:28.3,back:.35,nA:5});band(m,nR,28.9,29.4,0,1.6,TRAV);for(let b=0;b<nR;b+=1){const p=m(b+.25,.9),n=m(b+.25,1).sub(m(b+.25,0));box(CITY,p,V3(-n.z,0,n.x),1,.5,29.4,30.9,BRICK,[1,0,0,0])}
 loft(X,Z,[[29.4,R],[29.41,.2]],40,TRAV,1);
 /* papal apartments and the bronze angel */
 {const f=frame(X,Z,PI/2);f.bx(-15,15,29.4,37.6,-12,12,BRICK,1,0,4);f.bx(-15.5,15.5,37.6,38.4,-12.5,12.5,TRAV,1);for(let k=0;k<9;k++)for(const s of[-1,1]){const e=frame(X,Z,PI/2+(s<0?PI:0));if(k%2===0)glass(e,-12.8+k*3.2-.7,-12.8+k*3.2+.7,32.4,35.6,12.04,k%4===0)}arcade((s,d)=>f.w(-6+s*2.4,0,12+d+1.1),5,30.4,35.8,{col:MAR,k:4,dep:1.1,open:.68,top:35,back:.5,nA:7});
  f.bx(-5,5,38.4,42.4,-5,5,BRICK,1);f.bx(-5.4,5.4,42.4,43,-5.4,5.4,TRAV,1);f.bx(-1.6,1.6,43,44.6,-1.6,1.6,MAR,4);const q=f.w(0,0,0);sculpt('victory',q.x,44.6,q.z,PI/2,1.75,BRONZE,9);for(const s of[-1,1])putGeo(SPH,q.x-.55,48,q.z+s*1.1,PI/2,.7,1.7,.14,BRONZE,9,0,s*.6)}
 for(let k=0;k<14;k++){const a=(k+.5)/14*TAU;L.push([X+Math.cos(a)*40,14.4,Z+Math.sin(a)*40,3,.008,1200])}for(const a of[0,1.57,3.14,4.71])L.push([X+Math.cos(a)*23,30.4,Z+Math.sin(a)*23,2.6,.01,900]);L.push([X+5,43.6,Z+4,1.8,.03,300],[X+5,43.6,Z-4,1.8,.03,300]);
 size('圣天使城堡',v0);bake(v0,L,true,1.05,.04);flush();
 aoBlob(X,Z,60,.25)}
function stPeter(){const cx=-2000,cz=2520;let v0=vN();const L=[];
 /* the north colonnade, four columns deep; the road runs down the middle aisle */
 const skipN=a=>{const x=cx+110*Math.cos(a),z=cz+110*Math.sin(a);return false};
 for(let j=0;j<=44;j++){const a=(200+j*140/44)*PI/180;for(const R of[97.5,101.8,118.2,122.5]){const x=cx+R*Math.cos(a),z=cz+R*Math.sin(a);if(nearRoad(x,z,1.9))continue;frame(x,z,-a).column(0,0,.3,12.6,.78,TRAV,{n:R===97.5||R===122.5?10:12});}
  if(j%2===0){L.push([cx+99.6*Math.cos(a),.6,cz+99.6*Math.sin(a),1.7,.035,420],[cx+120.4*Math.cos(a),.6,cz+120.4*Math.sin(a),1.7,.035,420]);L.push([cx+88*Math.cos(a),.6,cz+88*Math.sin(a),2.2,.012,900])}
  if(j%3===1){const q=[cx+108*Math.cos(a),0,cz+108*Math.sin(a)];LAMPS.push(V3(q[0],10.6,q[2]));box(CITY,V3(...q),V3(1,0,0),.25,.25,10.3,10.95,[0,0,0],[5,0,0,0]);box(CITY,V3(...q),V3(1,0,0),.03,.03,10.95,13,IRON,[3,0,0,0])}}
 const ring=(a0,a1,n,R0,R1)=>{const m=(s,d)=>{const a=(a0+(a1-a0)*s/n)*PI/180;return V3(cx+(R1+d)*Math.cos(a),0,cz+(R1+d)*Math.sin(a))},mi=(s,d)=>{const a=(a0+(a1-a0)*s/n)*PI/180;return V3(cx+(R0-d)*Math.cos(a),0,cz+(R0-d)*Math.sin(a))};
  for(const M of[m,mi]){band(M,n,12.9,14.6,-1.5,0,TRAV);band(M,n,14.6,15.3,-1,.9,TRAV);band(M,n,15.3,16.6,-.8,-.4,TRAV)}const e=(s,r,y)=>{const a=(a0+(a1-a0)*s/n)*PI/180;return V3(cx+r*Math.cos(a),y,cz+r*Math.sin(a))};
  for(let b=0;b<n;b++){q3(e(b,R0,12.9),e(b+1,R0,12.9),e(b+1,R1,12.9),e(b,R1,12.9),V3(0,-1,0),TRAV,1);q3(e(b,R0,15.3),e(b+1,R0,15.3),e(b+1,R1,15.3),e(b,R1,15.3),UP,TRAV.map(c=>c*.7),1);const am=(a0+(a1-a0)*(b+.5)/n)*PI/180;if(b%2===0){const q=e(b+.5,R0+.8,0);sculpt(['manL','womanL','woman2L'][b/2%3|0],q.x,16.6,q.z,PI/2-am+PI,1.75,TRAV,4)}}};
 ring(200,340,44,97,123);bake(v0,L,false,1.05,.05);flush();
 v0=vN();const M=[];for(let j=0;j<=44;j++){const a=(20+j*140/44)*PI/180;for(const R of[97.5,101.8,118.2,122.5]){if(R>110&&j%2)continue;const x=cx+R*Math.cos(a),z=cz+R*Math.sin(a);loft(x,z,[[.3,.98],[.8,.95],[1,.78],[6,.76],[11.6,.66],[11.9,.85],[12.3,.8],[12.9,1.1]],8,TRAV,1)}if(j%2===0)M.push([cx+88*Math.cos(a),.6,cz+88*Math.sin(a),2.6,.01,1100],[cx+99.6*Math.cos(a),.6,cz+99.6*Math.sin(a),1.6,.035,420])}ring(20,160,44,97,123);bake(v0,M,false,1.05,.05);flush();
 /* the two straight arms up to the facade */
 v0=vN();const B=[];for(const e of[-1,1]){const f=frame(cx-150,cz+e*66,e>0?PI:0);if(e<0){f.bx(-24,24,0,12.9,-9,-4,TRAV,1,0,4);}else f.bx(-52,40,0,12.9,-9,-4,TRAV,1,0,4);f.bx(e>0?-52:-24,e>0?40:24,12.9,15.3,-9.6,.4,TRAV,1);for(let k=0;k<(e>0?20:10);k++)f.bx((e>0?-51:-23)+k*4.8,(e>0?-49.4:-21.4)+k*4.8,.3,12.9,-4,-3.4,TRAV,1);for(let k=0;k<4;k++)B.push([...f.w(-30+k*20,1,10).toArray(),2.4,.012,900])}
 /* Maderno's facade, facing east (+x), 115 m wide */
 const vF=vN(),f=frame(-2163,cz,PI/2),W=57;f.bx(-W,W,0,34,-20,0,TRAV.map(c=>c*.58),1,0,5);
 const ax=[-52,-40.5,-29.5,-18,-9.6,9.6,18,29.5,40.5,52];for(const a of ax){if(Math.abs(a)<30)f.column(a,.9,4.4,25.2,1.35,TRAV,{n:16});else f.bx(a-1.5,a+1.5,4.4,29.6,0,.8,TRAV,1,0,6)}f.bx(-5.2,-3.2,4.4,29.6,0,.8,TRAV,1,0,6);f.bx(3.2,5.2,4.4,29.6,0,.8,TRAV,1,0,6);
 f.bx(-W-.6,W+.6,29.6,32,-1,1.9,TRAV,1);f.bx(-W-1.6,W+1.6,32,33.6,-1,3.2,TRAV,1);f.bx(-W,W,33.6,42.6,-19,-.4,TRAV.map(c=>c*.72),1,0,3);for(const a of ax)f.bx(a-1.2,a+1.2,33.6,42.6,-.4,.1,TRAV,1,0,3);f.bx(-W-.6,W+.6,42.6,43.8,-19.4,.5,TRAV,1);f.prism(-21,21,33.6,6.4,-.4,2.6,TRAV,1);
 for(let k=0,x=-44;x<44;k++){const l=[1.3,.9,1.6,1.1][k%4];f.bx(x,x+l*.7,30.2,31.4,1.9,1.96,[.16,.13,.10],3);x+=l}
 for(const a of[-46,-35,-24,-13.8,0,13.8,24,35,46]){const c=a===0||Math.abs(a)===13.8||Math.abs(a)===46,h=c?13.4:10;f.bx(a-2.5,a+2.5,4.4,4.4+h,0,.05,DARK,1);for(const e of[-1,1])f.bx(a+e*2.7-.4,a+e*2.7+.4,4.4,4.4+h,0,.45,TRAV,1);f.bx(a-3.5,a+3.5,4.4+h,5.6+h,0,.9,TRAV,1);
  glass(f,a-1.7,a+1.7,20.4,26,.06,a===0);for(const e of[-1,1])f.bx(a+e*2-.35,a+e*2+.35,20,26.4,0,.5,TRAV,1);f.prism(a-2.9,a+2.9,26.4,1.7,0,.9,TRAV,1);f.bx(a-2.6,a+2.6,19.2,20,0,1.4,TRAV,1);glass(f,a-1.3,a+1.3,36.4,40.4,-.36,false)}
 resize(vF,-2163,cz,1,1.04,1);size('圣彼得正立面（不含雕像）',vF);for(let k=0;k<13;k++){const q=f.w(-48+k*8,0,-.6);sculpt(k===6?'man':['manL','womanL','man'][k%3],q.x,45.5,q.z,PI/2,k===6?3.2:3,TRAV,4)}
 for(const e of[-1,1]){f.bx(e*51-4.6,e*51+4.6,45.5,51.5,-9,.2,TRAV,1);const q=f.w(e*51,0,.35);putGeo(CYL,q.x,48.6,q.z,PI/2,2,.4,2,MAR,4,PI/2)}
 for(let k=0;k<14;k++)f.bx(-46+k*.4,46-k*.4,0,.32*(k+1),24-k*1.6,25.6-k*1.6,TRAV,1);f.bx(-40,40,0,4.4,0,3,TRAV,1);for(const e of[-1,1]){const q=f.w(e*42,0,26);box(CITY,q,V3(1,0,0),1.7,1.7,0,5,TRAV,[1,0,0,0]);sculpt('man',q.x,5,q.z,PI/2,2.9,MAR,4)}
 for(const a of[-50,-36,-22,-8,8,22,36,50])B.push([...f.w(a,2.5,22).toArray(),4,.0045,4200],[...f.w(a,34.2,4).toArray(),1.7,.03,500]);
 bake(v0,B,false,1.25,.06);flush();
 /* nave, lesser domes, Michelangelo's dome */
 v0=vN();const D=[];f.bx(-32,32,0,44,-120,-20,TRAV,1,0,8);const dx=-2292,dz=cz;
 loft(dx,dz,[[40,28],[52,28],[52.2,25.6]],40,TRAV,1);loft(dx,dz,[[52,22.5],[72,22.5]],40,TRAV,1);for(let q=0;q<16;q++){const a=(q+.5)/16*TAU;for(const s of[-.045,.045])frame(dx+Math.sin(a+s)*25.4,dz+Math.cos(a+s)*25.4,a).column(0,0,54,15.2,.85,TRAV,{n:8});const e=frame(dx+Math.sin(a)*24.4,dz+Math.cos(a)*24.4,a);e.bx(-1.9,1.9,53,71.4,-2,1.2,TRAV,1);const w=frame(dx+Math.sin(a+TAU/32)*22.55,dz+Math.cos(a+TAU/32)*22.55,a+TAU/32);glass(w,-1.6,1.6,57,64.5,.05,false);w.prism(-2.3,2.3,65,1.6,0,.5,TRAV,1)}
 loft(dx,dz,[[69.4,26.6],[71.6,27.2],[71.8,24.4],[77.4,24.2],[77.8,24.9],[78.6,23.6]],48,TRAV,1);dome(dx,dz,78.6,23.4,29.5,LEAD,2,16,48);
 loft(dx,dz,[[107,5.4],[108.6,5.4],[108.8,3.4],[117,3.4],[117.4,4.8],[118.6,4.2],[121,1.6],[126.4,.4]],16,TRAV,1);for(let q=0;q<8;q++){const a=q/8*TAU;frame(dx+Math.sin(a)*4.3,dz+Math.cos(a)*4.3,a).column(0,0,109,8,.4,TRAV,{n:6})}putGeo(SPH,dx,127.6,dz,0,1.25,1.25,1.25,[.60,.41,.13],9);box(CITY,V3(dx,0,dz),V3(0,0,1),.18,.18,128.6,133,BRONZE,[3,0,0,0]);box(CITY,V3(dx,0,dz),V3(0,0,1),1.3,.18,131,131.4,BRONZE,[3,0,0,0]);
 resize(v0,dx,dz,1,1.027,1);size('圣彼得穹顶',v0);for(const e of[-1,1]){const x=-2232,z=cz+e*36;loft(x,z,[[44,9.4],[46,9.4],[46,7.4],[55,7.4],[55.4,8.6],[56.6,8.6],[56.8,7.6]],24,TRAV,1);dome(x,z,56.8,7.6,8.6,LEAD,2,8,24);loft(x,z,[[65,1.8],[69,1.6],[72,.1]],10,TRAV,1);D.push([x+12,46,z+5,2.6,.012,900],[x+12,46,z-5,2.6,.012,900])}
 for(let k=0;k<14;k++){const a=k/14*TAU;D.push([dx+Math.sin(a)*35,50,dz+Math.cos(a)*35,3.2,.006,1800],[dx+Math.sin(a)*30,76,dz+Math.cos(a)*30,2.7,.006,1900])}for(const a of[0,2,4])D.push([dx+Math.sin(a)*8,108,dz+Math.cos(a)*8,1.8,.03,320]);bake(v0,D,false,1.05,.05);flush();
 /* the obelisk and the twin fountains in the square */
 v0=vN();obelisk(cx,cz,1.2,25.5,1.9);box(CITY,V3(cx,0,cz),V3(1,0,0),5,5,0,1.2,TRAV,[1,0,0,0]);for(const [a,b] of[[1,1],[1,-1],[-1,1],[-1,-1]])sculpt('lion',cx+a*2.4,3,cz+b*2.4,Math.atan2(a,b),.7,BRONZE,9);
 for(const e of[-1,1]){const z=cz+e*48;loft(cx,z,[[0,8.6],[.6,8.6],[.6,8],[1.3,8.2],[1.35,7.7],[.7,7.6]],28,TRAV,1);water(cx,cx,z,z,1,7.6);loft(cx,z,[[.6,1.6],[2.6,.7],[4.6,.8],[5.2,3.8],[5.7,4.1],[5.7,3.7],[5.3,1]],24,GRAN);loft(cx,z,[[5.4,.7],[7.2,.5],[7.8,1.9],[8.2,1.9],[8.6,.2],[9.6,.12]],16,GRAN);veil(cx,z,4.12,5.72,1.02);veil(cx,z,1.92,8.22,5.6);plume(cx,z,9.4,13.2,.45)}
 bake(v0,[[cx+9,1,cz+7,3.6,.006],[cx-9,1,cz-7,3.6,.006],[cx+7,1,cz-9,3,.006],[cx,1.4,cz+43,2.4,.02,300],[cx,1.4,cz-43,2.4,.02,300],[cx+5,1.4,cz+51,2.2,.02,300],[cx+5,1.4,cz-51,2.2,.02,300]],false);A.FLOODS.push([cx+8,1,cz+7,4],[cx-8,1,cz-7,4]);
 for(let k=0;k<8;k++){const a=k/8*TAU+.4;lampPost(cx+Math.cos(a)*62,cz+Math.sin(a)*46)}flush()}
function river(){const [x0,x1]=C.river;const m=water(x0,x1,1380,2800,-7.6);const v0=vN(),f=frame(0,0,0);
 for(const [x,s] of[[x1,-1],[x0,1]])for(let z=1380;z<2800;z+=20){if(z===2340){for(const [a,b] of[[2340,2350]]){}}q3(V3(x+s*2.6,-8.4,z),V3(x+s*2.6,-8.4,z+20),V3(x,.1,z+20),V3(x,.1,z),V3(s,0,0),TRAV,1);q3(V3(x+s*7,-7,z),V3(x+s*7,-7,z+20),V3(x+s*2.4,-7,z+20),V3(x+s*2.4,-7,z),UP,TRAV.map(c=>c*.8),1);q3(V3(x+s*7,-7,z),V3(x+s*7,-7,z+20),V3(x+s*7,-8.6,z+20),V3(x+s*7,-8.6,z),V3(s,0,0),TRAV,1);
  if(Math.abs(z+10-2350)>18)f.bx(x-.35,x+.35,0,1.1,z,z+20,TRAV,1)}const L=[];for(let z=1500;z<2700;z+=60)L.push([x0+14,-6,z,1.6,.01,900]);bake(v0,L,true,.8,.02);
 for(let i=TA[1]+8;i<idx(-960,2262);i+=5){const n=NM[i],s=P[i].x+n.x*20<P[i].x?1:-1,x=P[i].x+n.x*s*(HW[i]+1.7),z=P[i].z+n.z*s*(HW[i]+1.7);if(i%15===0)lampPost(x,z);else if((i%10===0||i%15===5)&&!(z>1965&&z<2130))plane(x-.6,z)}
 for(let z=1480;z<2740;z+=11)if(Math.abs(z-2350)>95&&Math.abs(z-2080)>78)plane(x0-6+rr(-1,1),z+rr(-2,2));for(let z=1490;z<2740;z+=34)if(Math.abs(z-2350)>60)lampPost(x0-3,z);flush();
 for(let z=1490;z<2740;z+=rr(21,27)){if(Math.abs(z-2350)<108)continue;const r=[x0-24,z,0,1,rr(9,11),8];if(!free(r)||!clear(r,4))continue;RECT.push(r);modernAt(r,1,0,'umb');tick()}
 /* the next bridge upstream, seen from the riverside */
 {const v1=vN();for(const e of[-1,1]){const mm=(s,d)=>V3(x0+(e>0?s:3-s)*(x1-x0)/3,0,1985+e*(8+d));arcade(mm,3,-9,.4,{col:TRAV,dep:8,open:.84,top:-1.2,back:0,nA:12,ring:.6,flat:.5});band(mm,3,.4,1.5,-.5,.1,TRAV)}const l=[];for(let k=0;k<4;k++)for(const e of[-1,1])l.push([x0+k*(x1-x0)/3,-6.6,1985+e*16,3,.01,700]);bake(v1,l,true);
  quad(CITY,V3(x0,.4,1977),V3(x1,.4,1977),V3(x1,.4,1993),V3(x0,.4,1993),UP,TRAV,[1,0,0,0],[0,0,1,0]);for(let k=1;k<4;k++)for(const e of[-7,7])lampPost(x0+k*(x1-x0)/4,1985+e)}flush()}
function stage4(){RECT.push([-1236,2350,1,0,57,57]);events4();river();bridge();model(castle,'castle',-1236,2350,PI/2,{gain:2.1,ivory:1});if(lmOn()){ /* where the stub of the bridge was cut from the owner's model: steps down to the street between two piers */
  const v0=vN(),f=frame(-1236,2350,PI/2),st=[.70,.64,.54],cp=[.78,.73,.64];for(let k=0;k<9;k++)for(let q=0;q<8;q++)f.bx(-8.4+q*2.1,-6.3+q*2.1,k<8?1.35-k*.17:0,1.52-k*.17,43.2,44.4+k*.42,sh(st,.93,1.07),1);
  for(const e of[-1,1])for(const [g,h] of[[10.7,18.2],[32,36.8]])for(let q=0;q<4;q++){const a=g+(h-g)*q/4,b=g+(h-g)*(q+1)/4;f.bx(e<0?-b:a,e<0?-a:b,0,3.3,43.6,45.95,[.66,.60,.50],1,0,.8)}
  for(const e of[-1,1]){const a=e<0?-10.9:8.2,b=e<0?-8.2:10.9;f.bx(a,b,0,3.55,43.2,48.0,st,1,0,.6);f.bx(a-.14,b+.14,0,.4,43.2,48.14,cp,1);f.bx(a-.18,b+.18,3.55,3.86,43.1,48.2,cp,1);const m=(a+b)/2;loft(f.w(m,0,46.6).x,f.w(m,0,46.6).z,[[3.86,.62],[4.02,.62],[4.1,.45],[4.3,.62],[4.75,.78],[5.15,.62],[5.4,.2],[5.55,.02]],16,cp,1)}
  bake(v0,[[-34,56],[-14,56],[-5,58],[5,58],[14,56],[34,56]].map(([x,z])=>[...f.w(x,1,z).toArray(),2.0,.012,1500]),false,1,.05)}
 const a=idx(-966,1540),r1=idx(-940,2268),c0=idx(-1262,2520),c1=idx(-1855,2520);
 streets((i,s)=>{const n=NM[i];if(i<r1)return P[i].x+n.x*s*20>P[i].x;if(i>c1)return false;if(i<c0)return P[i].z>2425;return true},i=>i>=c0?11:0,(i,s)=>i<r1||i<c0?'umb':((i*7+s)%13===0?'':'raz'));
 /* Via della Conciliazione: the rows of obelisk lamps */
 for(let i=idx(-1275,2520);i<idx(-1850,2520);i+=9)for(const s of[1,-1]){const x=P[i].x+NM[i].x*s*(HW[i]+1.3),z=P[i].z+NM[i].z*s*(HW[i]+1.3);box(CITY,V3(x,0,z),V3(1,0,0),.65,.65,0,1.4,TRAV,[1,0,0,0]);loft(x,z,[[1.4,.5],[6.6,.3],[7.2,.02]],4,TRAV,1);box(CITY,V3(x,0,z),V3(1,0,0),.2,.2,5.2,5.8,[0,0,0],[5,0,0,0]);LAMPS.push(V3(x,5.5,z))}
 /* Piazza di Ponte Sant'Angelo */
 {const ok=q=>clear(q,SW-.35)&&free(q),dn=(q,t)=>{RECT.push(q);ENDS.push([q,t]);tick()};frontage(-908,2288,-908,2378,-940,2330,ok,dn);frontage(-982,2374,-908,2374,-940,2330,ok,dn);for(const [x,z] of[[-974,2368],[-950,2368],[-918,2318],[-918,2350],[-972,2330]])if(!nearRoad(x,z,.8))lampPost(x,z);for(let k=0;k<6;k++){const x=rr(-970,-915),z=rr(2355,2370);if(!nearRoad(x,z,1))person(x,z)}flush()}
 roadLamps(idx(-1125,2354),c0-4,20);roadLamps(idx(-957,2170),idx(-934,2285),24);
 gables();model(stPeter,['colonnade','peter'],-2000,2520,PI/2,{cell:90,recs:(()=>{const f=frame(-2000,2520,PI/2),L=[],D=[];for(let k=-5;k<=5;k++)L.push([...f.w(k*11,1,-100).toArray(),3.8,.0035,6500],[...f.w(k*11,33,-104).toArray(),2,.012,1500]);for(let k=0;k<14;k++){const a=k/14*TAU;D.push([...f.w(Math.sin(a)*40,46,-315+Math.cos(a)*40).toArray(),3.4,.005,3600],[...f.w(Math.sin(a)*36,78,-315+Math.cos(a)*36).toArray(),3,.006,3000])}for(let k=0;k<26;k++){const a=k/26*TAU;D.push([...f.w(Math.sin(a)*88,.6,Math.cos(a)*78).toArray(),2.4,.012,1300])}return [{L,amber:false,gain:1.35,amb:.05},{L:D,amber:false,gain:1.25,amb:.03}]})()});for(const e of[-1,1])posts([[-1926,2520+e*46],[-1902,2520+e*52],[-1884,2520+e*52]]);if(lmOn()){ /* the body of the church between front and dome, which the model leaves out */const v0=vN(),f=frame(-2000,2520,PI/2),c=[.60,.55,.46];f.bx(-46,46,0,45,-196,-150,c,1,0,6);f.bx(-31,31,0,46.5,-292,-196,c,1,0,6);f.bx(-68,68,0,45,-346,-286,c,1,0,6);for(const e of[-1,1])for(let k=0;k<9;k++)f.bx(e*46-.7,e*46+.7,0,42,-192+k*5,-190+k*5,MAR,4);f.bx(-69,69,44,46,-347,-285,MAR,4);f.bx(-47,47,44,46,-196,-150,MAR,4);const l=[];for(const e of[-1,1])for(let k=0;k<12;k++)l.push([...f.w(e*(k<4?56:k<8?42:78),1,-155-k*17).toArray(),2.6,.006,2600]);bake(v0,l,false,.7,.05)}backdrop((i,s,x,z)=>{if(i<r1)return x>-930;if(i<c0+2||i>c1-10)return false;return x>-1880&&!(x>-1300&&z<2450)},2,i=>i<r1);
 for(const [x,z,ry,w] of[[-1872,2572,PI/2,26],[-1866,2600,PI/2,24],[-1872,2468,PI/2,26],[-1866,2440,PI/2,24]]){const r=[x,z,0,1,w/2,7];if(clear(r,4)&&free(r)){RECT.push(r);modernAt([x,z,0,1,w/2,7],1,0,'raz',{brick:1})}}
 for(let k=0;k<22;k++){const x=-1300-rr(0,110),z=2350+(k%2?1:-1)*rr(0,80);if(!nearRoad(x,z,6)&&!RECT.some(q=>Math.hypot(q[0]-x,q[1]-z)<14))(rnd()<.7?pine:cypress)(x,z)}flush()}
/* ==================================================== rhythm ====================================================
   Every stage is planned as calm - build-up - climax - rest; the pieces are in events.js. at(): on the side of the road that looks 'dir'. */
const PIC=window.ROMA_PICS(Object.assign({},A,{glass,frame,bake,q3,vN,TRAV,MAR}));let umbN=0;
const E=window.ROMA_EVENTS(Object.assign({},A,{jet,water,house,obelisk,letters,nearRoad,bake,q3,frame,arcade,band,glass,dome,person,pine,cypress,plane,blob,vN,modern,fountain,PIC}));
const DIR={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]},LOG=window.__events=[];
function at(x,z,dir,W,D,fn,set=0){const i0=idx(x,z),d=DIR[dir];for(const k of[0,2,-2,4,-4,6,-6,8,-8,11,-11,14,-14]){const i=i0+k;if(i<3||i>N-4)continue;const n=NM[i],s=n.x*d[0]+n.z*d[1]>0?1:-1,o=HW[i]+SW+.35+set,h=(D+0)/2,p=P[i],r=[p.x+n.x*s*(o+h),p.z+n.z*s*(o+h),T[i].x,T[i].z,W/2,h];if(!clear(r,SW-.35)||!free(r))continue;RECT.push(r);const f=frame(p.x+n.x*s*o,p.z+n.z*s*o,Math.atan2(-n.x*s,-n.z*s));fn(f,i,r);flush();LOG.push([Math.round(p.x),Math.round(p.z),dir,W]);return f}LOG.push(['REFUSED',x,z,dir,W])}
const sqDone=(q,t)=>ENDS.push([q,t]);
/* both ends of a stage */
function mouths(a,b){if(TA){E.tunnel(TA[0],TA[1]);E.portal(TA[1],-1,{name:a})}if(TB){E.tunnel(TB[0],TB[1]);E.portal(TB[0],1,{name:b})}flush()}
function events2(){mouths('TRAFORO DEI FORI','TRAFORO DEL CIRCO'); /* the tower of Santa Francesca Romana between the Basilica and the Colosseum; the far end of the Circus: a church after Santa Maria in Cosmedin */
 {const v0=vN(),f=frame(806,1672,PI);const L=E.campanile(f,0,0,6,42,7);bake(v0,L.map(([x,y,z,k,r,d])=>[...f.w(x,y,z).toArray(),k,r,d]),true,1.1,.04);flush()}
 E.romanesque(frame(112,2088,PI/2),32,{h:34.2});flush()}
function events3(){mouths('TRAFORO DEL CIRCO','TRAFORO DEL TEVERE');
 /* the Theatre of Marcellus on the way from the Circus into the old town */
 {const i=idx(-90,1609),n=NM[i],s=n.x<0?1:-1,o=HW[i]+SW+9+65,x=P[i].x+n.x*s*o,z=P[i].z+n.z*s*o;E.marcellus(x,z,Math.atan2(-n.x*s,-n.z*s));for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const q=[x+T[i].x*a*21-T[i].z*b*21,z+T[i].z*a*21+T[i].x*b*21];if(Math.hypot(q[0]-x,q[1]-z)<68)RECT.push([q[0],q[1],T[i].x,T[i].z,10.6,10.6])}flush()}
 at(-172,1385,'W',26,16,f=>E.hotel(f,26,16,'HOTEL','#ff4436'));at(-190,1290,'E',34,18,f=>E.theatre(f,34,'STASERA · OPERA'));
 at(-222,1205,'W',34,24,f=>E.pocket(f,34,24,{done:sqDone,u:1}));at(-240,1165,'E',10,10,f=>E.tower(f,9,33));
 at(-272,1050,'W',25,28,f=>E.church(f,25,{h:27,pil:1}));at(-275,985,'E',24,20,f=>E.pocket(f,24,18,{done:sqDone,u:0}));
 at(-372,756,'N',9.6,10,f=>E.tower(f,9,38));at(-414,771,'S',24,14,f=>E.garden(f,24,14));at(-486,803,'N',50,18,f=>E.temple(f,46));
 at(-712,722,'S',28,22,f=>E.pocket(f,28,20,{done:sqDone,u:2}));at(-770,729,'N',23,28,f=>E.church(f,23,{h:25,amber:1}))}
function overhead3(){const j=(x,z)=>idx(x,z);E.arco(j(-250,1138),{room:1});E.festoon(j(-275,975),j(-275,905),9,8.6);E.arco(j(-440,783),{ivy:1,col:[.52,.33,.22]});E.festoon(j(-700,721),j(-735,726),8,8);E.arco(j(-808,734),{room:1,col:[.60,.36,.24]});flush()}
function events4(){mouths('TRAFORO DEL TEVERE');
 at(-963,1650,'E',28,16,f=>E.hotel(f,28,16,'HOTEL','#4fb4ff'));at(-972,1770,'E',78,30,f=>E.museum(f,76,26),3);at(-969,1900,'E',26,18,f=>E.garden(f,26,18));
 at(-966,1985,'E',26,28,f=>E.church(f,26,{twin:1}));at(-960,2170,'E',32,24,f=>E.pocket(f,32,24,{done:sqDone}));
 {const r=[-1108-15-20,2080,0,1,75,21];RECT.push(r);E.justice(frame(-1108-14,2080,PI/2),148);flush()}
 /* Santa Maria in Traspontina stands on the north side of Via della Conciliazione; place and size approximate */
 at(-1420,2520,'N',27,30,f=>E.church(f,26,{dome:8,D:34}),11);at(-1640,2520,'S',30,20,f=>E.loggiaChurch(f,24),11)}
if(SG>1)({2:stage2,3:stage3,4:stage4})[SG]();
/* ==================================================== the town behind ====================================================
   (2026-12-23, owner: "the far buildings are too much alike: dwellings, shops and offices, churches, tall and low"). One plot of the skyline, about 24 x 21 m. The height follows slow hills of
   its own, so that low and tall quarters alternate. Returns the floodlight of the piece (0: none, a house). */
const FARCH=[];function far(x,z,ang,w,d,bd,sd){const f=frame(x,z,ang),n1=Math.sin(x*.021+sd)*Math.cos(z*.017-sd*.7)+.5*Math.sin(x*.047-z*.039+sd),H=clamp(16+5.5*n1+rr(-4,5),8.5,30),t=rnd();
 const bxs=(...a)=>f.bx(...a),W2=w/2,D2=d/2,PL=[[.82,.72,.55],[.80,.62,.42],[.74,.50,.34],[.68,.42,.30],[.78,.74,.66],[.70,.66,.58],[.84,.78,.66],[.62,.46,.36]],wall=PL[rnd()*8|0],roof=(x0,x1,z0,z1,y,h,g=frame(x,z,ang))=>{const m=(z0+z1)/2;for(const [a,b] of[[z1+.4,m],[z0-.4,m]])q3(g.w(x0-.3,y,a),g.w(x1+.3,y,a),g.w(x1+.3,y+h,b),g.w(x0-.3,y+h,b),UP,TILE,2,1);for(const e of[x0,x1])tri(CITY,g.w(e,y,z0),g.w(e,y,z1),g.w(e,y+h,m),g.ax.clone().multiplyScalar(e===x0?-1:1),wall,[0,1,1,0],[0,4,4,y+h])};
 const church=(t<.105||t>.985)&&bd>62&&FARCH.every(q=>Math.hypot(q[0]-x,q[1]-z)>150);
 if(church){FARCH.push([x,z]);const st=[[.78,.73,.62],[.70,.52,.38],[.80,.70,.54]][rnd()*3|0],h=rr(17,23),nw=rr(5.5,6.8),v=rnd();
  bxs(-nw,nw,0,h,-D2,D2-1,st,1);f.prism(-nw-.3,nw+.3,h,nw*.62,-D2,D2-1,TILE,2);for(const e of[-1,1]){bxs(e<0?-W2+1:nw,e<0?-nw:W2-1,0,h*.58,-D2+2,D2-2.5,st,1);q3(f.w(e*(W2-.6),h*.58,-D2+2),f.w(e*(W2-.6),h*.58,D2-2.5),f.w(e*nw,h*.75,D2-2.5),f.w(e*nw,h*.75,-D2+2),UP,TILE,2,1);for(let k=0;k<4;k++)glass(frame(f.w(e*nw,0,-D2+4+k*4).x,f.w(e*nw,0,-D2+4+k*4).z,ang+e*PI/2),-.7,.7,h*.80,h*.94,.03,rnd()<.4)}
  /* front: pilasters, entablature, a taller screen or a pediment, a round window */
  bxs(-nw-.8,nw+.8,0,h+(v<.4?3.5:.6),D2-1,D2,st,1);for(const q of[-1,-.42,.42,1])bxs(q*nw-.45,q*nw+.45,0,h-1.4,D2,D2+.5,TRAV,1);bxs(-nw-1,nw+1,h-1.4,h,D2,D2+.8,TRAV,1);if(v>=.4)f.prism(-nw-1,nw+1,h+.6,nw*.5,D2-1,D2+.6,TRAV,1);{const c=f.w(0,h*.68,D2+.05);bxs(-1.1,1.1,h*.62,h*.74,D2,D2+.06,[.9,.62,.3],5)}bxs(-1.4,1.4,0,5,D2,D2+.12,[.10,.06,.04],3);
  if(rnd()<.62){const r=rr(4.6,6.2),c=f.w(0,0,-D2+7.5),y=h+nw*.35;loft(c.x,c.z,[[y-2,r+.5],[y,r+.5],[y,r],[y+5,r],[y+5,r+.6],[y+5.8,r+.6]],16,st,1);for(let k=0;k<8;k++){const a=k/8*TAU+.2,g=frame(c.x+Math.sin(a)*r,c.z+Math.cos(a)*r,a);glass(g,-.6,.6,y+1.2,y+4,.06,k%3===0)}dome(c.x,c.z,y+5.8,r+.1,r*1.12,LEAD,1,8,20);const q=y+5.8+r*1.10;loft(c.x,c.z,[[q-.4,1.3],[q+2.4,1.2],[q+2.5,1.6],[q+3.6,.5],[q+5,.06]],8,TRAV,1)}
  if(rnd()<.6){const e=rnd()<.5?-1:1,g=2.1,X0=e*(W2-2.6),Z0=-D2+3,ht=h+rr(8,17),b=rnd()<.5?BRICK:st;bxs(X0-g,X0+g,0,ht,Z0-g,Z0+g,b,1);for(let k=0;k<3;k++){const y=ht-3.6-k*4.2;for(const [a,c] of[[0,1],[PI/2,1],[PI,1],[-PI/2,1]]){const p=f.w(X0,0,Z0),s=frame(p.x+Math.sin(ang+a)*g,p.z+Math.cos(ang+a)*g,ang+a);for(const o of[-.72,.72])s.bx(o-.42,o+.42,y,y+2.2,0,.04,[.03,.03,.035],3)}bxs(X0-g-.25,X0+g+.25,y+2.9,y+3.2,Z0-g-.25,Z0+g+.25,TRAV,1)}const p=f.w(X0,0,Z0);if(rnd()<.6)loft(p.x,p.z,[[ht,g*1.5],[ht+rr(3,6.5),.05]],4,TILE,2);else dome(p.x,p.z,ht,g*.95,g*1.1,LEAD,1,0,12)}
  return rr(.30,.52)}
 if(t<.165){ /* a medieval tower among low houses */const h=rr(26,38),g=rr(2.8,3.8),b=rnd()<.6?BRICK:[.62,.55,.44];bxs(-g,g,0,h,-g,g,b,1);for(let k=-2;k<=2;k++)for(const s of[-1,1]){bxs(k*g*.45-.35,k*g*.45+.35,h,h+1.2,s*g-.3,s*g+.3,b,1);bxs(s*g-.3,s*g+.3,h,h+1.2,k*g*.45-.35,k*g*.45+.35,b,1)}for(let y=6;y<h-3;y+=5)glass(f,-.45,.45,y,y+1.6,g+.03,rnd()<.3);for(const e of[-1,1]){const c=f.w(e*(W2*.62),0,0);house(c.x,c.z,ang,W2*.70,d*.8,rr(9,14),.3,0)}return 0}
 if(t<.34){ /* offices and shops, 1920s-70s: flat, regular, lit ground floor, a sign or plant on the roof */const h=clamp(H+5,15,33),st=[[.80,.75,.64],[.72,.70,.66],[.62,.60,.56],[.52,.31,.21],[.78,.70,.58]][rnd()*5|0],fh=3.5,nF=Math.floor((h-5)/fh),strip=rnd()<.42;bxs(-W2,W2,0,h,-D2,D2,st,1);bxs(-W2-.3,W2+.3,h,h+.5,-D2-.3,D2+.3,TRAV,1);bxs(-W2*.4,W2*.3,h+.5,h+3.2,-D2*.5,D2*.4,st.map(c=>c*.8),1);
  for(const s of[0,1,2,3]){const sl=rnd()<.45?rr(.35,1):.02,g=frame(x,z,ang+s*PI/2),Q=s%2?W2:D2,L=s%2?D2:W2;g.bx(-L+.6,L-.6,.6,3.6,Q,Q+.05,[.17,.112,.055].map(c=>c*sl),5);g.bx(-L-.15,L+.15,4,4.5,Q,Q+.35,TRAV,1);for(let k=0;k<nF;k++){const y=5.6+k*fh;if(strip){const lit=rnd()<.22;for(let q=-L+1;q<L-3;q+=4.6)glass(g,q,q+4.2,y,y+1.9,Q+.03,lit||rnd()<.12);g.bx(-L,L,y-.35,y-.05,Q,Q+.18,TRAV,1)}else for(let q=-L+1.6;q<L-1;q+=2.9)glass(g,q-.6,q+.6,y,y+2,Q+.03,rnd()<.2)}}
  if(rnd()<.09){const c=[[.42,.06,.04],[.08,.17,.40],[.40,.28,.12],[.36,.33,.28]][rnd()*4|0];f.bx(-W2*.6,W2*.5,h+3.6,h+5,D2*.3,D2*.3+.12,c,5);for(const q of[-W2*.55,0,W2*.45])f.bx(q-.06,q+.06,h+.5,h+3.6,D2*.3,D2*.3+.1,IRON,3)}return 0}
 if(t<.50){ /* a palazzo: heavy cornice, hipped roof, an open roof loggia */const h=clamp(H+2,15,27);bxs(-W2,W2,0,h,-D2,D2,wall,0,1);{const c=W2+.9,e=D2+.9,y=h+.7,r=h+4.2;bxs(-c,c,h-.4,y,-e,e,TRAV,1);const k=[f.w(-W2*.35,r,0),f.w(W2*.35,r,0)],q=[f.w(-c,y,e),f.w(c,y,e),f.w(c,y,-e),f.w(-c,y,-e)];q3(q[0],q[1],k[1],k[0],UP,TILE,2,1);q3(q[2],q[3],k[0],k[1],UP,TILE,2,1);for(const [a,b,m] of[[q[1],q[2],k[1]],[q[3],q[0],k[0]]]){const n=b.clone().sub(a).cross(m.clone().sub(a)).normalize();if(n.y<0)n.negate();tri(CITY,a,b,m,n,TILE,[2,0,1,0],[0,0,1,0])}}
  for(const s of[0,1,2,3]){const g=frame(x,z,ang+s*PI/2),Q=s%2?W2:D2,L=s%2?D2:W2,m=Math.floor((L*2-2)/3.8);g.bx(-L-.2,L+.2,5.2,5.6,Q,Q+.3,TRAV,1);for(let k=0;k<m;k++)for(let j=0;j<3;j++){const q=(k-(m-1)/2)*3.8,y=6.6+j*(h-8)/3;glass(g,q-.65,q+.65,y,y+(j===2?1.4:2.5),Q+.03,rnd()<.22);if(j<2)g.bx(q-1,q+1,y+2.8,y+3.05,Q,Q+.3,TRAV,1)}}
  if(rnd()<.6){const g=rr(3,4.2),X0=rr(-W2*.4,W2*.4),y=h+2.2;for(const a of[-1,0,1])for(const b of[-1,1]){bxs(X0+a*g-.25,X0+a*g+.25,y,y+4,b*g*.8-.25,b*g*.8+.25,wall,0,1)}bxs(X0-g,X0+g,y,y+1.4,-g*.8,g*.8,wall,0,1);bxs(X0-g-.4,X0+g+.4,y+4,y+4.4,-g*.8-.4,g*.8+.4,TRAV,1);const p=f.w(X0,0,0);loft(p.x,p.z,[[y+4.4,g*1.3],[y+5.8,.05]],4,TILE,2)}return 0}
 if(t<.80){ /* two or three narrow houses side by side, none as high as the next */const k=rnd()<.45?3:2,cut=k===3?[-W2,-W2*rr(.25,.45),W2*rr(.2,.45),W2]:[-W2,W2*rr(-.25,.25),W2];for(let j=0;j<k;j++){const a=cut[j],b=cut[j+1],c=f.w((a+b)/2,0,rr(-1.5,1.5)),h=clamp(H+rr(-6,5),7.5,25);house(c.x,c.z,ang,b-a-.05,d-rr(0,3),h,.28,rnd()<.35?1:0);if(rnd()<.4){const g=frame(c.x,c.z,ang),q=rr(1.6,2.4);g.bx(-q,q,h,h+rr(3.4,5.2),-q,q,wall,0,1)}if(rnd()<.5)for(let i=0;i<2;i++){const g=frame(c.x,c.z,ang),u=rr(-2,2),v=rr(-4,4);g.bx(u-.3,u+.3,h,h+3.6,v-.25,v+.25,BRICK,1)}}return 0}
 if(t<.90){ /* set back, with a garden of pines or cypresses */const h=clamp(H-3,8,16),c=f.w(rr(-3,3),0,-3);house(c.x,c.z,ang,w*.62,d*.6,h,.35,0);for(let k=0;k<3;k++){const p=f.w(rr(-W2+2,W2-2),0,D2-rr(1.5,4));if(bd<190)(rnd()<.5?pine:cypress)(p.x,p.z)}return 0}
 house(x,z,ang,w,d,H,.3,rnd()<.4?1:0);if(rnd()<.6){const q=rr(2,3),u=rr(-5,5);bxs(u-q,u+q,H,H+rr(3.5,6),-q,q,wall,0,1)}return 0}
return {water,E,frame,posts,ENDS,gables,house,RECT,far}};
