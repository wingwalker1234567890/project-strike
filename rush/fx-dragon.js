/* PROJECT RUSH — the fire dragon paint (owner 2026-12-29: "把这辆车的车身，贴视频的动态龙，贴图要像之前那样有空间纵深感，加速时火龙怒吼").
   The owner's dragon film (Kling AI) runs inside the clear coat. Two clips, packed as colour (848x480) over matte | relief (424x240 each): calm loop, and the roar.
   __makeDragon(THREE,{dir,ani,low}) → {u, paint(o,u), roar(on), tick(dt), poke()}: poke() starts the films from a tap (phones allow no film before that). */
window.__makeDragon=function(THREE,o){'use strict';
 const film=(f,loop)=>{const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=loop;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';/* fetched whole: looping and jumping back then never wait for the network */fetch(o.dir+f).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.blob()}).then(b=>{v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));if(v===vid[0]||want)play(v)}).catch(e=>console.warn('dragon',e));return v};
 const vid=[film('dragon_calm.mp4'+(o.q||''),true),film('dragon_roar.mp4'+(o.q||''),true)],tex=vid.map(v=>{const t=new THREE.VideoTexture(v);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.format=THREE.RGBFormat;return t});
 /* a still picture until the film runs */
 const still=new THREE.TextureLoader().load(o.dir+'dragon.webp'+(o.q||''));still.minFilter=THREE.LinearFilter;still.generateMipmaps=false;
 const du={dA:{value:still},dB:{value:still},dR:{value:0}};let want=0,hold=0;
 const play=v=>{const p=v.play();p&&p.catch&&p.catch(()=>{})};
 const DR=`#define NS ${o.low?14:26}
uniform sampler2D dA,dB;uniform float dR,uT,uP,uB;varying vec3 gP,gN,gM,gW;flat varying vec3 gA,gB,gC;
 float dh(vec2 p){p=fract(p*vec2(.1031,.1030)+.017);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
 float dn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh(i),dh(i+vec2(1,0)),f.x),mix(dh(i+vec2(0,1)),dh(i+vec2(1,1)),f.x),f.y);}
 float df(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*dn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.52;}return v;}
 vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
 /* the film's colour, and (matte, relief) from its lower part. q: 0..1, y up */
 vec3 fc(vec2 q){q=clamp(q,.003,.997);vec2 t=vec2(q.x,1./3.+q.y*2./3.);vec3 a=texture2D(dA,t).rgb;if(dR>.003)a=mix(a,texture2D(dB,t).rgb,dR);return lin(a);}
 vec2 fm(vec2 q){q=clamp(q,.006,.994);vec2 a=vec2(q.x*.5,q.y/3.),b=a+vec2(.5,0.);vec2 r=vec2(texture2D(dA,a).g,texture2D(dA,b).g);if(dR>.003)r=mix(r,vec2(texture2D(dB,a).g,texture2D(dB,b).g),dR);return r;}
 float edge(vec2 q){vec2 e=smoothstep(vec2(0.),vec2(.09,.08),q)*smoothstep(vec2(0.),vec2(.035,.05),1.-q);float lo=smoothstep(.0,.05,max(abs(q.x-.90)-.10,abs(q.y-.05)-.055)),hi=smoothstep(0.,.05,max(abs(q.x-.06)-.06,abs(q.y-.925)-.045));return e.x*e.y*lo*hi;}
 /* The dragon is a body INSIDE the car (owner 2026-12-29: "立体的一条龙在车的空间纵深里"), not a picture on the panels: it lies in the car's own space, 0.3-0.6 m behind the shell, and the line of sight
    is followed through the shell until it meets it. Volume 0 stands upright behind the flanks, 1 lies under roof and tail, 2 under the bonnet. film(): place in the car -> place in the film */
 vec2 film(vec3 p,int k){if(k==0)return vec2((p.z+2.02)/3.25,(p.y+.50)/1.62);if(k==1)return vec2((p.z+2.60)/2.95,.70+p.x/1.60);return vec2((p.z-.20)/2.45,.72+p.x/1.40);}
 float rl(vec2 q){vec2 b=clamp(q,.006,.994)*vec2(.5,1./3.)+vec2(.5,0.);float r=dR<.997?texture2D(dA,b).g:0.;if(dR>.003)r=mix(r,texture2D(dB,b).g,dR);return r*edge(q);}
 /* how far the dragon's back stands out from its middle plane: round body, head and claws nearer than the tail, and a slow swimming motion */
 float bulge(vec2 q,float r){return r*(.15+.06*smoothstep(.25,.85,q.x))+(.13*smoothstep(.15,.90,q.x)+.03*sin(q.x*7.-uT*1.3))*smoothstep(.0,.45,r);}
 vec3 embers(vec2 g,vec2 gd,float far){vec3 c=vec3(0.);for(int k=0;k<4;k++){float f=float(k),sc=7.+f*6.;vec2 q=(g+gd*(.02+.10*f))*sc+vec2(-uT*(1.1+.5*f+uP*3.),uT*(.5+.2*f));q.y+=.35*sin(q.x*.7+f*2.);vec2 id=floor(q);float a=dh(id+f*19.),b=dh(id.yx+f*7.+3.);if(a<.66)continue;vec2 e=fract(q)-.5-(vec2(b,dh(id+41.))-.5)*.6;
   float px=far*.0011*sc,sz=mix(.022,.065,b*b*b),R=max(sz,px*.8),d=length(e*vec2(.7,1.))/R,tw=.5+.5*sin(uT*(3.+b*6.)+a*40.);c+=mix(vec3(1.,.28,.04),vec3(1.,.78,.35),b)*(smoothstep(1.,.05,d)+.35*smoothstep(3.2,0.,d)*step(.6,b)*smoothstep(.5,.3,max(abs(fract(q.x)-.5),abs(fract(q.y)-.5))))*min(1.,sz/px)*tw/(1.+f*.5)*1.7;}return c;}
 vec3 glit(vec2 g,vec3 N,vec3 V,float far){vec3 c=vec3(0.);for(int k=0;k<2;k++){float sc=k==0?210.:95.;vec2 q=g*sc,id=floor(q);vec3 r=vec3(dh(id+.3),dh(id+7.7),dh(id+13.1))-.5;float px=far*.0011*sc,vis=clamp(1.6-px*.8,0.,1.);if(vis<=0.)continue;vec3 n=normalize(N+r*.9),h=normalize(V+normalize(vec3(.3,.9,.35)));c+=pow(max(0.,dot(n,h)),180.)*vis*smoothstep(.5,.1,length(fract(q)-.5))*(.25+1.5*dh(id+3.3))*(k==0?1.:2.1)*vec3(1.,.72,.38);}return c;}
 /* one line of sight. h: height above the volume's middle plane at the shell, D scaled so that it sinks 1 m per unit */
 vec3 look(vec3 P,vec3 D,int k,float far){
   float base=k==0?.26:(k==1?.36:.18),h0=max((k==0?abs(P.x):P.y)-base,.12);vec3 E=D/max(.42,k==0?abs(D.x):-D.y);
   {float L=k==0?length(E.yz):length(E.xz);float m=1.25*tanh(L/1.25)/max(L,1e-3);E*=vec3(k==0?1.:m,k==0?m:1.,m);}
   float top=min(h0-.03,.37);/* narrow places (nose, wing): the dragon sinks deeper rather than touching the shell */float sq=top/.37;
   vec2 qa=film(P,k),qd=film(P+E,k)-qa,g=k==0?P.zy:P.zx,gd=k==0?E.zy:E.zx;
   vec2 wob=dR*.005*vec2(dn(g*9.+uT*7.)-.5,dn(g*9.-uT*8.)-.5);
   /* far wall, more than a metre away: black, with embers of a great fire in it */
   vec2 a=g+gd*(h0+.75);float n1=df(vec2(a.x*1.3+uT*(.08+uP*.3),a.y*2.)+df(a*1.6+uT*.10)*1.5);vec3 c=vec3(.003,.0008,.0008)+vec3(.20,.014,.002)*smoothstep(.48,.86,n1)+vec3(1.,.20,.02)*pow(smoothstep(.55,.92,n1),2.)*.30;
   c+=embers(a*.8+3.,gd*.2,far*1.5)*.22;
   /* the film's own flames, behind the dragon */
   vec2 qb=qa+qd*(h0+.24);float eb=edge(qb);vec3 fl=fc(qb+wob);c+=fl*smoothstep(.15,.70,fl.r)*.13*eb*(1.-smoothstep(.05,.5,fm(qb).x));
   /* its shadow on that depth */
   float sh=0.;for(int i=0;i<2;i++)sh+=rl(qa+qd*(h0+.10)+vec2(-.03,.035)*(float(i)*.8+.4));c*=1.-.6*clamp(sh,0.,1.);
   /* flames between far wall and dragon */
   vec2 r=g+gd*(h0+.05);float rf=df(vec2(r.x*2.3-uT*(.8+uP*2.),r.y*3.1)+df(r*2.1-uT*.45)*1.2);c+=mix(vec3(.55,.05,.004),vec3(1.,.45,.07),smoothstep(.62,.88,rf))*smoothstep(.60,.90,rf)*.26;
   /* the dragon: walk down until below its back */
   float t0=h0-top,dt=top/float(NS),pt=t0,pe=0.,th=-1.;
   for(int i=0;i<=NS;i++){float t=t0+dt*float(i);vec2 q=qa+qd*t;float rr=rl(q);float e=rr>.05?bulge(q,rr)*sq-(h0-t):-.03;if(e>=0.){float w=i==0?1.:clamp(-pe/max(1e-4,e-pe),0.,1.);th=mix(pt,t,w);if(i>0){float lo=pt,hi=t;for(int j=0;j<4;j++){float m=.5*(lo+hi);vec2 z=qa+qd*m;float y=rl(z);if(y>.05&&bulge(z,y)*sq>h0-m)hi=m;else lo=m;}th=hi;}break;}pt=t;pe=e;}
   if(th<0.&&rl(qa+qd*h0)>.05)th=h0;
   if(th>=0.){vec2 qh=qa+qd*th;float al=smoothstep(.08,.40,rl(qh));vec3 dc=fc(qh+wob);
     vec2 ex=vec2(.007,0.),ey=vec2(0.,.012);float gx=(rl(qh+ex)-rl(qh-ex)),gy=(rl(qh+ey)-rl(qh-ey));vec3 n=normalize(vec3(-gx*2.4,-gy*2.4,.55));
     float up=dot(n,normalize(vec3(.25,.80,.55))),face=n.z,dp=th/max(.2,h0);
     dc=mix(vec3(dot(dc,vec3(.35,.5,.15))),dc,1.15);dc=max(dc,0.);dc*=.80*(.45+.75*smoothstep(.02,.50,dot(dc,vec3(.4,.5,.1))));/* dark scales, bright edges */dc*=mix(.16,1.32,smoothstep(-.15,.95,up))*mix(.35,1.,smoothstep(.15,.75,face));
     dc*=mix(1.12,.62,smoothstep(.15,.75,th));/* farther parts sink into the dark */
     dc+=vec3(1.,.30,.04)*pow(1.-face,2.5)*.20;
     c=mix(c,dc,al);}
   /* thin smoke and flame tongues in FRONT of the dragon, close under the shell */
   float nh=th>=0.?min(th*.45,.16):.16;vec2 v=g+gd*nh;float vf=df(vec2(v.x*1.9-uT*(.35+uP*1.6),v.y*2.6)+df(v*1.7+uT*.2)*1.3);c*=1.-.55*smoothstep(.50,.80,vf);c+=vec3(1.,.26,.03)*smoothstep(.70,.95,vf)*.35;
   c+=embers(g,gd*1.6,far)*(.75+dR*.7);return c;}`;
 function paint(PO,u){const m=new THREE.MeshPhysicalMaterial({name:'PAINT',color:0xffffff,metalness:0,roughness:.5,reflectivity:.12,clearcoat:1,clearcoatRoughness:.03,envMap:PO.env||null,envMapIntensity:PO.envI||.55});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,du);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 gP,gN,gM,gW;flat varying vec3 gA,gB,gC;').replace('#include <begin_vertex>','#include <begin_vertex>\ngP=position;gM=normal;gN=mat3(modelMatrix)*normal;gW=(modelMatrix*vec4(position,1.)).xyz;gA=modelMatrix[0].xyz;gB=modelMatrix[1].xyz;gC=modelMatrix[2].xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvec3 gCol;\n'+DR)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 gVw=cameraPosition-gW;float gF=length(gVw);vec3 gV=normalize(transpose(mat3(gA,gB,gC))*gVw),gNn=normalize(gM);if(dot(gNn,gV)<0.)gNn=-gNn;
     /* the sight line bends on a calm egg-shaped shell more than on every crease, so the dragon stays one whole body behind all panels */
     vec3 gE=normalize(gP*vec3(1.1,1.3,.16)-vec3(0.,.62,0.)),gS=normalize(mix(gNn,gE,.55));if(dot(gS,gV)<.05)gS=normalize(gS+gV*(.06-dot(gS,gV)));vec3 gD=refract(-gV,gS,.74);
     float sd=gP.x<0.?-1.:1.;gD.x=-sd*max(.02,-sd*gD.x);gD.y=min(gD.y,gNn.y>.3?-.02:1.);int kt=gP.z>.62?2:1;
     float wt=smoothstep(-.07,.07,-gD.y-abs(gD.x)*.95+(gNn.y-.55)*.55+(dn(gP.zx*6.)-.5)*.10);
     if(wt<.01)gCol=look(gP,gD,0,gF);else if(wt>.99)gCol=look(gP,gD,kt,gF);else gCol=mix(look(gP,gD,0,gF),look(gP,gD,kt,gF),wt);
     diffuseColor.rgb=vec3(.002,.0008,.0006);`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     float dw=mix(.62,1.,smoothstep(-.5,.3,normalize(gN).y));totalEmissiveRadiance+=(gCol*dw*(.90+uP*.06+dR*.04)+glit(wt>.5?gP.zx:abs(gNn.z)>.75?gP.xy:gP.zy,gNn,gV,gF)*.40)*uB;`)};
  m.customProgramCacheKey=()=>'dragon3'+(o.low?'l':'');return m}
 let on=[0,0],R=0;const ready=v=>v.readyState>=2&&!v.paused;
 const api={u:du,paint,vid,poke(){play(vid[0]);if(want||R>.01)play(vid[1])},
  /* start: true when a new roar begins */
  roar(w){const st=w&&!want;want=w?1:0;if(st&&R<.15){try{vid[1].currentTime=0}catch(_){}}if(st)play(vid[1]);return st},
  tick(dt){for(let i=0;i<2;i++)if(!on[i]&&ready(vid[i])){on[i]=1;(i?du.dB:du.dA).value=tex[i]}
   const goal=want&&on[1]?1:0;R+=(goal-R)*Math.min(1,dt*(goal?5:1.8));if(R<.002&&!want){R=0;if(!vid[1].paused)vid[1].pause()}du.dR.value=R;if(vid[0].paused&&!document.hidden&&(hold+=dt)>1.5){hold=0;play(vid[0])}},
  /* in the games: the dragon roars when nitro starts, at a launch from standstill and when the engine is started on the stage. s: {boost,v (m/s),run (on the road),start (stage)} */
  game(dt,s,AC,dest){use=1;let ev=0;if(s.boost&&!was)ev=1;was=!!s.boost;if(s.start&&!wasS)ev=1;wasS=!!s.start;if(!s.run)rest=1;else if(s.v<1.5)rest=1;else if(rest&&s.v>5){rest=0;ev=1}cool-=dt;
   if(AC&&!snd){snd=1;fetch(o.dir+'roar.mp3'+(o.q||'')).then(r=>{if(!r.ok)throw Error('roar '+r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).then(b=>{buf=b}).catch(e=>console.warn(e))}
   if(ev){T=3.6;if(cool<=0){cool=5;api.roars++;if(AC&&buf&&dest){const q=AC.createBufferSource(),g=AC.createGain();g.gain.value=1.5;q.buffer=buf;q.connect(g);g.connect(dest);q.start()}}}if(s.boost)T=Math.max(T,.8);T-=dt;api.roar(T>0);api.tick(dt)},
  /* another car is driven: no film runs */
  rest(){if(!use)return;use=0;want=0;R=0;du.dR.value=0;for(const v of vid)v.pause()},roars:0,
  get r(){return R}};let use=0,was=false,wasS=false,rest=1,cool=0,T=0,snd=0,buf=null;
 for(const n of['touchend','click','keydown'])addEventListener(n,()=>{if(use&&vid[0].paused)api.poke()},{capture:true,passive:true});
 return api};
