/* PROJECT RUSH — the ice car's paint and parts (owner 2026-12-27). __makeIceBody(THREE,{pano,bright,env,ani}) → {paint,mats8,car8,tick(dt,power),u} */
window.__makeIceBody=function(THREE,o){'use strict';o=o||{};
 /* 2026-12-27 (2), owner's second video: the paint is a black mirror that shows a whole polar night around the car — black sky with stars where a
    panel looks up, snow peaks where it looks at the horizon, bright ice where it looks down. So the ice wanders over the body, comes and goes
    as the car or the camera turns. The world is our own picture, computed by tools/rush/r8/pano.c. */
 const px=new THREE.DataTexture(new Uint8Array([2,8,24,255]),1,1,THREE.RGBAFormat);px.needsUpdate=true;
 const u={uPan:{value:px},uT:{value:0},uP:{value:0},uR:{value:0},uB:{value:o.bright||1},uS:{value:o.snow===undefined?1:o.snow}};
 if(o.pano)new THREE.TextureLoader().load(o.pano,t=>{t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=o.ani||4;u.uPan.value=t},undefined,e=>console.warn('pano',e));
 const GL=`uniform sampler2D uPan;uniform float uT,uP,uR,uB,uS;varying vec3 vIP,vIN,vIW,vIM;flat varying vec3 vM0,vM1,vM2;
 float ih(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
 vec3 world(vec3 d,vec3 dx,vec3 dy){float a=atan(d.x,d.z)*.15915494+.5+uR,b=asin(clamp(d.y,-1.,1.))*.31830989+.5;float q=max(1e-4,dot(d.xz,d.xz));
  vec2 gx=vec2((d.z*dx.x-d.x*dx.z)/q*.15915494,dx.y/sqrt(q)*.31830989),gy=vec2((d.z*dy.x-d.x*dy.z)/q*.15915494,dy.y/sqrt(q)*.31830989);
  vec3 c=textureGrad(uPan,vec2(a,b),gx,gy).rgb;c=c*c*(c*.305+.682)+c*.0125;float l=dot(c,vec3(.2,.6,.2));return c*(.16+.80*l)*mix(1.,.62,smoothstep(-.05,-.45,d.y))*vec3(.80,.96,1.18);}
 float star(vec2 p,float s){float r=length(p)/s;if(r>1.)return 0.;float k=abs(sin(atan(p.y,p.x+1e-5)*3.));return (smoothstep(.34,.0,k*r*1.5+r*.10)+smoothstep(.22,.0,r))*smoothstep(1.,.75,r);}
 /* snow falling inside the body: six sheets of flakes at growing depth behind the paint. On the sides they come down the panel; on bonnet and
    roof one looks down on them, so there they shrink as they fall away. d: the line of sight inside the car, in the car's own directions */
 vec3 snow(vec3 P,vec3 N,vec3 D,float far){vec3 c=vec3(0.);float tp=smoothstep(.60,.74,N.y),inw=max(.35,dot(D,-N));
  for(int k=0;k<6;k++){float fk=float(k),dep=.02+.055*fk+.014*fk*fk,sc=5.2+fk*1.5;vec3 p=P+D*(dep/inw);float lum=1./(1.+fk*.34);
   for(int m=0;m<2;m++){float w=m==0?1.-tp:tp;if(w<.02)continue;vec2 q=m==0?vec2(abs(N.x)>abs(N.z)?p.z:p.x,p.y):p.xz;q=q*sc+fk*vec2(3.71,1.93);
    if(m==0){float col=floor(q.x);q.y+=uT*sc*(.115+.05*ih(vec2(col,fk)))*(1.+uP*1.5)+ih(vec2(col,fk+9.))*7.;}
    vec2 id=floor(q);float a=ih(id+fk*17.3),b=ih(id.yx+fk*5.1+3.);if(a>.70)continue;float age=fract(uT*.22+b),sz=(.065+.10*b*b)*(m==0?1.:1.25-age),al=m==0?1.:sin(age*3.1416);
    vec2 f=fract(q)-.5-(vec2(a/.70,b)-.5)*.62;f.x+=sin(uT*(.7+b)+a*20.)*.10;float an=uT*(b-.5)*1.4+a*9.;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;
    float px=far*.0013*sc,big=smoothstep(1.4,3.2,sz/px)*step(.55,b),rr=length(f)/max(sz,px*.9);float dot_=smoothstep(1.,.15,rr)*min(1.,sz/px);c+=mix(dot_*1.1,star(f,sz*1.35),big)*w*al*lum;}}
  return c*vec3(.72,.88,1.);}`;
 function paint(env,extra){const m=new THREE.MeshPhysicalMaterial(Object.assign({name:'PAINT',color:0x020305,metalness:0,roughness:.36,reflectivity:.5,clearcoat:.55,clearcoatRoughness:.05,envMap:env||null,envMapIntensity:o.env||.7},extra||{}));
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vIP,vIN,vIW,vIM;flat varying vec3 vM0,vM1,vM2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvIP=position;vIM=normal;vM0=modelMatrix[0].xyz;vM1=modelMatrix[1].xyz;vM2=modelMatrix[2].xyz;vIN=mat3(modelMatrix)*normal;vIW=(modelMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader=s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if(!(outgoingLight.x+outgoingLight.y+outgoingLight.z>=0.))outgoingLight=vec3(0.);outgoingLight=clamp(outgoingLight,0.,12.);\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );').replace('#include <common>','#include <common>\n'+GL)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     vec3 iV=normalize(cameraPosition-vIW),iN=normalize(vIN);if(dot(iN,iV)<0.)iN=-iN;/* a calmer mirror than the real sheet metal: half the panel's own direction, half that of a smooth egg round the car, and a little of the
      place on the car — so whole peaks stay readable instead of being pulled into chrome streaks */
     vec3 iE=normalize(vIP*vec3(1.05,.95,.20)-vec3(0.,-.25,0.)-vec3(0.,.75,0.));iE=normalize(mat3(vM0,vM1,vM2)*iE);vec3 iS=normalize(mix(iN,iE,.58));vec3 iP=mat3(vM0,vM1,vM2)*(vIP-vec3(0.,.55,0.));
     vec3 iR=normalize(reflect(-iV,iS)+iP*vec3(.80,.60,.80)+vec3(0.,.20,0.));float iF=pow(1.-clamp(dot(iN,iV),0.,1.),4.);
     totalEmissiveRadiance+=(world(iR,dFdx(iR),dFdy(iR))*(.95+iF*.5+uP*.9)+snow(vIP,normalize(vIM),refract(-normalize(transpose(mat3(vM0,vM1,vM2))*iV),normalize(vIM),.72),length(cameraPosition-vIW))*(.75+uP)*uS+uP*uP*vec3(.02,.10,.22))*uB;`)};
  m.customProgramCacheKey=()=>'icemirror';return m}
 /* all materials of the owner's R8 (part names from tools/rush/r8_build.py) */
 function mats8(env){const M=(c,ro,me,e)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:ro,metalness:me},e||{}));
 const mats={PAINT:paint(env),TRIM:M(0x0b0c0e,.42,.2),DARK:M(0x15181c,.28,.6),CABIN:M(0x0c0d10,.8,0),M_d34:M(0xb9c2cc,.18,1),RIM:M(0x15181d,.3,.85),RIM2:M(0xaebdcc,.16,1),TYRE:M(0x0a0a0b,.86,0),M_cf9:M(0x6d747c,.35,.9),
  M_f48:new THREE.MeshPhysicalMaterial({color:0x9fc4e6,roughness:.03,metalness:0,transparent:true,opacity:.20,depthWrite:false,clearcoat:1}),GLASS:new THREE.MeshPhysicalMaterial({color:0x04070c,roughness:.02,metalness:.1,transparent:true,opacity:.80,depthWrite:false,clearcoat:1}),
  TAIL:M(0x5a0008,.2,.1,{emissive:0xd00010,emissiveIntensity:.55}),WING:M(0x101317,.25,.5),HEAD:M(0xffffff,.2,0,{emissive:0xcfe8ff,emissiveIntensity:2.4}),PLATE:M(0x0d1a2c,.4,.1),M_fb7:M(0xdfe8f0,.05,1),M_347:M(0x111111,.6,0)};
 mats.TRIM.side=mats.DARK.side=mats.CABIN.side=THREE.DoubleSide; return mats}
 /* a car for the game from the loaded file: body, four turning wheels */
 function car8(src,mats){const g=new THREE.Group(),body=new THREE.Group();g.rotation.order='YXZ';g.add(body);const r=src.clone(true);r.updateMatrixWorld(true);const wheels=[];
  r.traverse(o=>{if(o.isMesh){o.material=mats[o.material.name]||o.material;o.castShadow=!o.material.transparent;if(o.material.transparent)o.renderOrder=3}});
  for(let k=0;k<4;k++){const w=r.getObjectByName('W'+k),pv=new THREE.Group();pv.position.copy(w.position);w.position.set(0,0,0);pv.add(w);g.add(pv);wheels.push({pv,w})}body.add(r.getObjectByName('BODY'));
  return {g,body,wheels,flames:[],bar:[],len:4.43,wid:1.94,hgt:1.235,rim:.268,glow:.55}}
 return {u,paint,mats8,car8,tick(dt,p){u.uT.value+=dt;u.uR.value+=dt*.0016;if(p!==undefined)u.uP.value+=(p-u.uP.value)*Math.min(1,dt*5)}}};
