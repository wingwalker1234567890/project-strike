/* PROJECT RUSH — frost effects for the player's car (owner 2026-12-27): cold blue mist from the rear tyres, red light ribbons from the
   tail lamps, pale frost marks on the road, glowing wheel rings, an icy glow licking over the body, and drifting snowflakes.
   All drawn here in code: no pictures, nothing taken from another game. One object for any car; made(ctx) → {tick(dt,car,run),on} */
/* fire (owner 2026-12-29, the dragon car: "加速时，最好象冰雪宾利那样，身后是火焰"): the same effects burning: flames for mist, sparks for snow, red-hot marks on the road; nothing is laid over the body, the dragon must stay visible */
window.__makeIce=function(THREE,scene,camera,low,gain,fire){'use strict';/* gain: brightness for a scene that is stored in its own scale (Rome by night) */
 const HG=(gain||1).toFixed(3),SM=THREE.ShaderMaterial;THREE=Object.assign({},THREE,{ShaderMaterial:function(o){o.fragmentShader=o.fragmentShader.replace(/return;\}/g,'gl_FragColor.rgb*='+HG+';return;}').replace(/\}\s*$/,'gl_FragColor.rgb*='+HG+';}');return new SM(o)}});
 const R=(a,b)=>a+Math.random()*(b-a),G=new THREE.Group();G.name='ice-fx';scene.add(G);const T={value:0};
 const NOISE='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}';
 /* premultiplied: colour adds light, alpha hides what is behind — bright mist that is still seen against a bright sky */
 const PRE={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
 const add=(g,m,o)=>{const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=o;G.add(x);return x};

 /* 1 mist + 6 snow: one pool of points */
 const PN=low?240:460,p=[],pp=new Float32Array(PN*3).fill(-999),pa=new Float32Array(PN*4);/* age 0..1, size, seed, kind */
 for(let i=0;i<PN;i++)p.push({l:0,m:1,vx:0,vy:0,vz:0,s:1,k:0});let pi=0;
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3).setUsage(THREE.DynamicDrawUsage));pg.setAttribute('a',new THREE.BufferAttribute(pa,4).setUsage(THREE.DynamicDrawUsage));
 const ph={value:800};
 const pm=new THREE.ShaderMaterial(Object.assign({uniforms:{t:T,ph},vertexShader:'attribute vec4 a;uniform float ph;varying vec4 v;varying float nr;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);/* flames right before the eye must not cover the road */nr=smoothstep(1.2,4.,-q.z);/* drawn a little nearer than it is, so the road does not cut a puff off in a straight line */vec4 g=projectionMatrix*q,g2=projectionMatrix*vec4(q.xyz*(1.-min(.6,a.y*.62/max(.5,length(q.xyz)))),1.);gl_Position=vec4(g.xy,g2.z/g2.w*g.w,g.w);gl_PointSize=a.y<=0.?0.:min(ph*a.y/max(.1,-q.z),ph*.75);}',
  fragmentShader:NOISE+`uniform float t;varying vec4 v;varying float nr;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);if(r>1.)discard;
   ${fire?`if(v.w>.5){/* a spark, drawn out in its flight */float al=smoothstep(1.,0.,r)*smoothstep(1.,0.,r)*pow(1.-min(1.,v.x),.7)*(.7+.3*sin(t*40.+v.z*50.));gl_FragColor=vec4(mix(vec3(1.,.25,.02),vec3(1.,.85,.5),smoothstep(.5,0.,r))*al*1.6,0.);return;}
   {float k=v.x;float ca=cos(v.z*6.3)*.35,sa=sqrt(1.-ca*ca)*0.+ca*.4;vec2 q=u+vec2(sa*u.y,0.);/* tongues that lick upward and break off */
    float w1=fb(vec2(q.x*2.2+v.z*31.,q.y*1.0+k*2.6+t*1.4)),w2=fb(vec2(q.x*5.2+v.z*17.+w1*2.2,q.y*1.7+k*5.5+t*2.6));float d=w1*.45+w2*.65;
    float sh=1.-smoothstep(.0,1.,r+(.5-d)*.9);float heat=clamp(sh*(1.15-k*.95)+(d-.55)*1.7,0.,1.)*smoothstep(1.,.70,r);
    vec3 c=mix(vec3(.70,.035,.002),vec3(1.,.20,.010),smoothstep(.15,.45,heat));c=mix(c,vec3(1.,.52,.08),smoothstep(.45,.85,heat));
    float a=smoothstep(.12,.60,heat)*smoothstep(0.,.06,k)*pow(1.-k,.8)*nr;float smo=smoothstep(.4,.8,k)*(1.-k)*sh*.18*nr;gl_FragColor=vec4(c*a*.42,a*.30+smo);return;}`:''}
   if(v.w>.5){float an=atan(u.y,u.x)+v.z*6.+t*(v.z-.5)*3.;float arm=abs(sin(an*3.));float f=smoothstep(.5,0.,arm*r*1.6)*smoothstep(1.,.2,r)+smoothstep(.35,0.,r)*.8;
    float al=f*sin(3.1416*min(1.,v.x))*.95;gl_FragColor=vec4(vec3(.85,.96,1.)*al,al*.35);return;}
   float ca=cos(v.z*6.3+v.x*1.2),sa=sin(v.z*6.3+v.x*1.2);vec2 q=mat2(ca,-sa,sa,ca)*u;
   float d=fb(q*2.4+v.z*31.+vec2(0.,-v.x*1.4)),d2=fb(q*2.4+v.z*31.+vec2(.22,-v.x*1.4-.3));float e=smoothstep(.95,.3,r+(d-.5)*1.7);float li=clamp(.74+(d-d2)*3.2+(.5-q.y*.12-.44),.28,1.12);
   float k=v.x,al=e*smoothstep(0.,.07,k)*pow(1.-k,1.35);
   vec3 c=mix(vec3(.86,.96,1.),mix(vec3(.30,.72,1.),vec3(.05,.33,.92),smoothstep(.35,.9,k)),smoothstep(.0,.36,k+(.5-d)*.8));
   c*=li;gl_FragColor=vec4(c*al*.64,al*.44);}`},PRE));
 const pts=new THREE.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=6;G.add(pts);
 const spawn=(x,y,z,vx,vy,vz,s,l,k)=>{const i=pi++%PN,q=p[i];q.l=q.m=l;q.vx=vx;q.vy=vy;q.vz=vz;q.s=s;q.k=k;const o=i*3;pp[o]=x;pp[o+1]=y;pp[o+2]=z;pa[i*4+2]=Math.random();pa[i*4+3]=k};

 /* 2 tail ribbons: the path of each lamp over the last moments, always turned to the camera */
 const RN=34,rib=[0,1].map(()=>{const g=new THREE.BufferGeometry(),P=new Float32Array(RN*6),U=new Float32Array(RN*4),ix=[];for(let i=0;i<RN;i++){U.set([i/(RN-1),0,i/(RN-1),1],i*4);if(i<RN-1){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}}
  g.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(ix);
  const k={value:0},m=add(g,new THREE.ShaderMaterial({uniforms:{k},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float k;varying vec2 u;void main(){float y=abs(u.y-.5)*2.,c=smoothstep(1.,0.,y),f=pow(1.-u.x,1.3)*smoothstep(0.,.05,u.x)*k;gl_FragColor=vec4('+(fire?'(vec3(1.,.16,.01)*c+vec3(1.,.65,.25)*pow(c,6.))':'(vec3(1.,.05,.16)*c+vec3(.9,.35,.45)*pow(c,8.))')+'*f*1.05,1.);}'}),7);return {g,P,k,m,h:[]}});

 /* 2b the fire's tail: broad sheets of flame laid along the path of the rear, turned to the camera, 9 m long at any speed */
 const FL=30,FS=.32,tails=!fire?[]:[-.36,0,.36].map((sx,n0)=>{const g=new THREE.BufferGeometry(),P=new Float32Array(FL*6),U=new Float32Array(FL*4),ix=[];for(let i=0;i<FL;i++){U.set([i*FS,-1,i*FS,1],i*4);if(i<FL-1){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}}
  g.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(ix);const k={value:0};
  const m=add(g,new THREE.ShaderMaterial(Object.assign({uniforms:{k,t:T,o:{value:n0*7.3}},side:THREE.DoubleSide,vertexShader:'varying vec2 u;varying float nr;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);nr=smoothstep(.8,3.4,-q.z);vec4 g=projectionMatrix*q,g2=projectionMatrix*vec4(q.xyz*(1.-min(.4,.9/max(.5,length(q.xyz)))),1.);gl_Position=vec4(g.xy,g2.z/g2.w*g.w,g.w);}',
   fragmentShader:NOISE+`uniform float k,t,o;varying vec2 u;varying float nr;void main(){float s=u.x,y=u.y,L=s/${(FS*(FL-1)).toFixed(2)};float w0=fb(vec2(s*.55-t*5.+o,y*1.3+o)),w=y+(w0-.5)*1.1*(.25+L*1.6);
    float a=fb(vec2(s*.80-t*8.5+o*2.,w*2.6)),b=fb(vec2(s*1.9-t*15.,w*6.5+a*2.));float d=a*.55+b*.50;float wid=mix(.55,1.,smoothstep(0.,.22,L));float e=1.-smoothstep(.0,1.,abs(w)/wid);
    float heat=clamp(e*1.15*(1.-L*.95)+(d-.54)*2.1,0.,1.)*smoothstep(1.,.75,abs(y))*smoothstep(1.,.55,L);heat*=smoothstep(0.,.10,L+.05);
    vec3 c=mix(vec3(.65,.03,.002),vec3(1.,.19,.010),smoothstep(.10,.42,heat));c=mix(c,vec3(1.,.56,.09),smoothstep(.42,.78,heat));c=mix(c,vec3(1.,.90,.55),smoothstep(.80,1.,heat)*.8);
    float al=smoothstep(.08,.55,heat)*k*nr;gl_FragColor=vec4(c*al*.80,al*.45);}`},PRE)),6);return {g,P,k,m,sx,h:[]}});

 /* 3 frost marks: ring buffer of strips, each with the time it was laid */
 const SN=low?700:1500,sp=new Float32Array(SN*12),sb=new Float32Array(SN*8),sg=new THREE.BufferGeometry();{const ix=[];for(let i=0;i<SN;i++){const a=i*4;ix.push(a,a+1,a+2,a+2,a+1,a+3)}sg.setIndex(ix)}
 sg.setAttribute('position',new THREE.BufferAttribute(sp,3).setUsage(THREE.DynamicDrawUsage));sg.setAttribute('b',new THREE.BufferAttribute(sb.fill(-99),2).setUsage(THREE.DynamicDrawUsage));
 add(sg,new THREE.ShaderMaterial(Object.assign({uniforms:{t:T},polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:'attribute vec2 b;varying vec2 v;varying vec3 w;void main(){v=b;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+'uniform float t;varying vec2 v;varying vec3 w;void main(){float a=t-v.x;if(a>14.)discard;float e=1.-pow(abs(v.y),3.),g=.55+.45*n(w.xz*9.);float al=e*g*smoothstep(14.,5.,a)*.85;'+(fire?'float g2=n(w.xz*5.)*.6+n(w.xz*14.)*.4,ho=exp(-a*.6)*smoothstep(.38,.72,g2+.10*exp(-a*3.))*(.5+.5*e);vec3 c=vec3(.006)+mix(vec3(.85,.05,.002),vec3(1.,.42,.06),ho*ho)*ho*.95;gl_FragColor=vec4(c*al,al*.75);':'vec3 c=mix(vec3(.45,.85,1.)*1.15,vec3(.80,.92,.98),smoothstep(0.,1.6,a));gl_FragColor=vec4(c*al,al*.9);')+'}'},PRE)),2);
 let si=0,last=null;

 /* 4 wheel rings and 5 the glow over the body belong to one car model */
 const ringG=new THREE.TorusGeometry(.33,.028,8,40);ringG.rotateY(Math.PI/2);
 const uk={value:0},ringM=new THREE.ShaderMaterial({uniforms:{k:uk},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;void main(){gl_FragColor=vec4(vec3(.55,.9,1.)*k*1.5,1.);}'});
 const gk={value:0},ck={value:0},glowM=new THREE.ShaderMaterial({uniforms:{t:T,k:gk,cut:ck},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 N,V,W,L;void main(){L=position;vec4 w=modelMatrix*vec4(position,1.);vec4 q=viewMatrix*w;N=normalize(normalMatrix*normal);q.xyz+=N*.022;V=normalize(-q.xyz);W=w.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:NOISE+'uniform float t,k,cut;varying vec3 N,V,W,L;void main(){if(cut>.5&&L.z<.15&&L.z>-1.9&&L.y>1.-min(0.,L.z+.8)*.13)discard;/* a car whose roof is cut away */float f=pow(1.-clamp(dot(normalize(N),normalize(V)),0.,1.),2.2);float d=fb(vec2(W.x+W.z,W.y*1.6)*1.7+vec2(t*1.9,-t*1.3));float s=smoothstep(.5,.78,d);gl_FragColor=vec4(mix(vec3(.10,.42,1.),vec3(.75,.95,1.),s)*(f*.75+s*.32+f*s)*k,1.);}'});
 /* wisps: streaming flames along the flanks and over the bonnet */
 const wispM=new THREE.ShaderMaterial({uniforms:{t:T,k:gk},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 u;uniform float t;void main(){u=uv;vec3 q=position;q.x+=sin(uv.x*7.-t*13.)*.07*uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',
  fragmentShader:NOISE+'uniform float t,k;varying vec2 u;void main(){float d=fb(vec2(u.x*3.2-t*4.2,u.y*7.+u.x*1.2));float e=smoothstep(0.,.14,u.x)*smoothstep(1.,.35,u.x)*smoothstep(0.,.25,u.y)*smoothstep(1.,.3,u.y);float s=smoothstep(.46,.8,d+e*.06)*e;gl_FragColor=vec4(mix(vec3(.12,.45,1.),vec3(.9,.98,1.),smoothstep(.45,1.,s))*s*k*.95,1.);}'});
 let own=null,bits=[];
 function fit(c){if(own===c.m)return;for(const b of bits)b.parent&&b.parent.remove(b);bits=[];own=c.m;const L=c.m.len||4.6,W=c.m.wid||2,H=c.m.hgt||1.3;const put=(o,to,r)=>{o.renderOrder=r;o.frustumCulled=false;to.add(o);bits.push(o)};
  if(fire)return;/* wheels and body burn by themselves */if(!c.m.solid)c.m.wheels.forEach(w=>{const r=new THREE.Mesh(ringG,ringM);r.position.x=Math.sign(w.pv.position.x)*.13;if(c.m.rim)r.scale.set(.5,c.m.rim/.33,c.m.rim/.33);put(r,w.pv,5)});
  const ms=[];c.m.body.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&!o.material.transparent&&o.material.blending===THREE.NormalBlending&&o.geometry.attributes.normal&&!c.m.flames.includes(o))ms.push(o)});
  for(const o of ms){const x=new THREE.Mesh(o.geometry,glowM);x.raycast=()=>{};put(x,o,4)}
  for(const s of[-1,1]){const g=new THREE.PlaneGeometry(L*1.12,H*.95,12,1);g.rotateY(Math.PI/2);const m=new THREE.Mesh(g,wispM);m.position.set(s*(W/2+.1),H*.52,-L*.12);m.rotation.y=-s*.05;put(m,c.m.g,6)}
 }
 let pw=0,snow=0,acc=0;const v=new THREE.Vector3(),cam=new THREE.Vector3(),d=new THREE.Vector3(),sd=new THREE.Vector3();
 const api={clear(){last=null;sb.fill(-99);sg.attributes.b.needsUpdate=true;for(const q of p)q.l=0;for(const q of tails)q.h.length=0;for(const q of rib)q.h.length=0},on:true,power:()=>pw,force:null,tick(dt,c,run){
  T.value+=dt;if(!c||!c.m)return;const on=api.on;G.visible=on;if(on)fit(c);for(const b of bits)b.visible=on;ck.value=c.m.cut||0;if(!on){last=null;return}
  const spd=Math.hypot(c.vx,c.vz),slip=Math.abs(c.vl||0),air=c.air>0,dr=run&&(c.drifting&&slip>1.6||slip>3.8)&&spd>6;
  const want=api.force!==null?api.force:!run?(c.m.glow<1?.1:.32):c.boosting?1:dr?Math.min(1,.55+slip*.05):spd>45?.22:.1;pw+=(want-pw)*Math.min(1,dt*(want>pw?9:2.6));
  uk.value=Math.max(0,pw*1.15-.08);gk.value=(pw*pw*.9+pw*.12)*(c.m.glow||1);
  const L=c.m.len||4.6,W=c.m.wid||2,H=c.m.hgt||1.3,fx=Math.sin(c.h),fz=Math.cos(c.h),rx=fz,rz=-fx,y=c.y;
  /* mist: more of it the harder the car slides; left almost standing in the air behind the car */
  if(fire){if(run&&(dr||c.boosting)&&!air){/* a wall of fire from the whole width of the tail and off the rear tyres */acc+=dt*(low?60:120)*(dr?1:.8);while(acc>1){acc--;const ty=Math.random()<.45,s=ty?(Math.random()<.5?-1:1)*R(.36,.46):R(-.40,.40),b=ty?L*.34:L*.47,j=Math.random()*dt,f=ty?.30:.62,m=ty?R(.55,1.05):R(.35,.75);
    spawn(c.pos.x-fx*b+rx*s*W-c.vx*j,y+(ty?R(.30,.50):R(.40,.75)),c.pos.z-fz*b+rz*s*W-c.vz*j,c.vx*f-fx*1.5+R(-.8,.8),R(.5,1.9),c.vz*f-fz*1.5+R(-.8,.8),ty?R(.5,.9):R(.55,1.),m,0)}}}
  else if(run&&(dr||c.boosting)&&!air){acc+=dt*(low?46:92)*((gain||1)<1?.55:1)*(dr?Math.min(1,.5+slip*.06):.55);while(acc>1){acc--;const s=Math.random()<.5?-1:1,b=L*.33,j=Math.random()*dt;
    spawn(c.pos.x-fx*b+rx*s*W*.42-c.vx*j+R(-.15,.15),y+R(.12,.4),c.pos.z-fz*b+rz*s*W*.42-c.vz*j+R(-.15,.15),c.vx*.16-fx*1.2+R(-1,1),R(.35,1.5),c.vz*.16-fz*1.2+R(-1,1),R(.8,1.5),R(.7,1.45),0)}}
  if(fire){snow+=dt*(run?(dr||c.boosting?70:10):7);while(snow>1){snow--;const hot=run&&(dr||c.boosting),q=R(-.5,.5);if(hot)spawn(c.pos.x-fx*L*R(.35,.55)+rx*q*W,y+R(.08,.6),c.pos.z-fz*L*R(.35,.55)+rz*q*W,c.vx*R(.2,.7)+R(-2.5,2.5),R(.8,4.2),c.vz*R(.2,.7)+R(-2.5,2.5),R(.035,.09),R(.5,1.5),1);else{const a=Math.random()*6.283;spawn(c.pos.x+rx*Math.cos(a)*W*.7+fx*Math.sin(a)*L*.55,y+R(.05,.6),c.pos.z+rz*Math.cos(a)*W*.7+fz*Math.sin(a)*L*.55,c.vx*.85+R(-.2,.2),R(.3,.9),c.vz*.85+R(-.2,.2),R(.02,.045),R(1.,2.2),1)}}}
  snow+=fire?0:dt*(run?7+pw*26:12);while(!fire&&snow>1){snow--;const a=Math.random()*6.283,q=R(.6,1);spawn(c.pos.x+(rx*Math.cos(a)*W*.75+fx*Math.sin(a)*L*.62)*q,y+R(.15,H*1.25),c.pos.z+(rz*Math.cos(a)*W*.75+fz*Math.sin(a)*L*.62)*q,c.vx*.82+R(-.6,.6),R(.1,.8),c.vz*.82+R(-.6,.6),R(.07,.17),R(.7,1.5),1)}
  const e0=Math.exp(-2.1*dt),e1=Math.exp(-1.2*dt);for(let i=0;i<PN;i++){const q=p[i],o=i*4;if(q.l<=0){pa[o+1]=0;continue}q.l-=dt;const e=q.k?e1:e0;q.vx*=e;q.vz*=e;q.vy=q.vy*e+(fire?q.k?-1.2:2.6:q.k?-.25:.2)*dt;pp[i*3]+=q.vx*dt;pp[i*3+1]+=q.vy*dt;pp[i*3+2]+=q.vz*dt;const k=1-Math.max(0,q.l)/q.m;pa[o]=k;pa[o+1]=q.l<=0?0:q.k?q.s:q.s*(1+(fire?1.1:2.7)*Math.sqrt(k))}
  pg.attributes.position.needsUpdate=pg.attributes.a.needsUpdate=true;
  /* ribbons */
  cam.setFromMatrixPosition(camera.matrixWorld);const rk=run&&(c.boosting||dr)?1:run&&spd>45?.35:0;
  rib.forEach((r,i)=>{const s=i?1:-1;v.set(c.pos.x-fx*L*.485+rx*s*W*.36,y+H*.56,c.pos.z-fz*L*.485+rz*s*W*.36);
   if(r.h.length&&r.h[0].distanceToSquared(v)>400)r.h.length=0;/* put back on the road: no line across the map */
   if(!r.h.length)for(let j=0;j<RN;j++)r.h.push(v.clone());r.t=(r.t||0)+dt;if(r.t>.016){r.t=0;const o=r.h.pop();o.copy(v);r.h.unshift(o)}else r.h[0].copy(v);
   r.k.value+=(rk-r.k.value)*Math.min(1,dt*6);r.m.visible=r.k.value>.02;if(!r.m.visible)return;
   for(let j=0;j<RN;j++){const a=r.h[Math.max(0,j-1)],b=r.h[Math.min(RN-1,j+1)],q=r.h[j];d.subVectors(a,b);sd.subVectors(cam,q).cross(d);const l=sd.length();l>1e-5?sd.multiplyScalar(Math.min(.062,.011*cam.distanceTo(q))*(1-.55*j/RN)/l):sd.set(0,0,0);r.P.set([q.x-sd.x,q.y-sd.y,q.z-sd.z,q.x+sd.x,q.y+sd.y,q.z+sd.z],j*6)}
   r.g.attributes.position.needsUpdate=true});
  tails.forEach(q=>{const on2=run&&!air&&(dr||c.boosting)?1:run&&spd>45?.30:0;q.k.value+=(on2-q.k.value)*Math.min(1,dt*(on2>q.k.value?7:3));v.set(c.pos.x-fx*L*.45+rx*q.sx*W,y+.42,c.pos.z-fz*L*.45+rz*q.sx*W);
   if(q.h.length&&q.h[0].distanceToSquared(v)>900)q.h.length=0;if(!q.h.length)for(let j=0;j<FL;j++)q.h.push(v.clone());let gd=0;while(q.h[1].distanceTo(v)>FS&&gd++<FL){const o=q.h.pop();const p1=q.h[0+1]||q.h[0];o.copy(q.h[1]).lerp(v,Math.min(1,FS/q.h[1].distanceTo(v)));q.h.splice(1,0,o)}q.h[0].copy(v);
   q.m.visible=q.k.value>.02;if(!q.m.visible)return;for(let j=0;j<FL;j++){const a=q.h[Math.max(0,j-1)],b=q.h[Math.min(FL-1,j+1)],e=q.h[j],l0=j/(FL-1);d.subVectors(a,b);sd.subVectors(cam,e).cross(d);const l=sd.length();l>1e-5?sd.multiplyScalar((.34+.42*Math.sqrt(l0))/l):sd.set(0,0,0);const up=.55*l0;q.P.set([e.x-sd.x,Math.max(y+.03,e.y+up-sd.y),e.z-sd.z,e.x+sd.x,Math.max(y+.03,e.y+up+sd.y),e.z+sd.z],j*6)}q.g.attributes.position.needsUpdate=true});
  /* frost marks */
  if(!dr||air){last=null}else{const bk=L*.3,hw=W*.39,yy=y-(c.slp||0)*bk+.055,w=[-1,1].map(s=>[c.pos.x-fx*bk+rx*s*hw,c.pos.z-fz*bk+rz*s*hw,yy]);
   if(!last)last=w;else if(Math.hypot(w[0][0]-last[0][0],w[0][1]-last[0][1])>.3){if(Math.hypot(w[0][0]-last[0][0],w[0][1]-last[0][1])<8)for(let k=0;k<2;k++){const a=last[k],b=w[k],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*.17,nz=dx/l*.17,i=si++%SN;
     sp.set([a[0]-nx,a[2],a[1]-nz,a[0]+nx,a[2],a[1]+nz,b[0]-nx,b[2],b[1]-nz,b[0]+nx,b[2],b[1]+nz],i*12);sb.set([T.value,-1,T.value,1,T.value,-1,T.value,1],i*8)}
    last=w;sg.attributes.position.needsUpdate=sg.attributes.b.needsUpdate=true}}
 },size(h,fov){ph.value=h/(2*Math.tan(fov*Math.PI/360))}};
 return api};
