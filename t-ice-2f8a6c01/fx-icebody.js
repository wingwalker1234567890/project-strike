/* PROJECT RUSH — a car body made of clear ice (owner 2026-12-27: "not a picture on the paint: the snow should feel inside the car").
   The paint becomes glass over a volume: for every pixel the line of sight is bent at the surface and followed into the car, through a small
   landscape of snow drifts, cloudy ice, crack planes and falling flakes that exist at real places inside the body, so they shift behind the
   surface as the car turns. Everything is computed here; no pictures. __makeIceBody(THREE,{steps}) → {paint(envMap),tick(dt),u} */
window.__makeIceBody=function(THREE,o){'use strict';o=o||{};const S=48,steps=o.steps||22;
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 function vol(){const n=S,d=new Uint8Array(n*n*n*4),lat=f=>{const a=new Float32Array(f*f*f);for(let i=0;i<a.length;i++)a[i]=rnd();return a},L=[4,8,16].map(f=>[f,lat(f)]);
  const vn=(f,a,x,y,z)=>{x*=f;y*=f;z*=f;const i=x|0,j=y|0,k=z|0;let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const I=(i+1)%f,J=(j+1)%f,K=(k+1)%f,g=(p,q,r)=>a[(r*f+q)*f+p],m=(p,q,t)=>p+(q-p)*t;
   return m(m(m(g(i,j,k),g(I,j,k),u),m(g(i,J,k),g(I,J,k),u),v),m(m(g(i,j,K),g(I,j,K),u),m(g(i,J,K),g(I,J,K),u),v),w)};
  const cells=f=>{const p=[];for(let i=0;i<f*f*f;i++)p.push(rnd(),rnd(),rnd());return p},C=[[3,cells(3)],[6,cells(6)]];
  const crack=(f,P,x,y,z)=>{x*=f;y*=f;z*=f;const i=x|0,j=y|0,k=z|0;let a=9,b=9;for(let r=-1;r<2;r++)for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const c=(((k+r+f)%f*f+(j+q+f)%f)*f+(i+p+f)%f)*3,dx=i+p+P[c]-x,dy=j+q+P[c+1]-y,dz=k+r+P[c+2]-z,e=Math.sqrt(dx*dx+dy*dy+dz*dz);if(e<a){b=a;a=e}else if(e<b)b=e}return b-a};
  let c=0;for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n,Y=y/n,Z=z/n,a=vn(L[0][0],L[0][1],X,Y,Z),b=vn(L[1][0],L[1][1],X,Y,Z),e=vn(L[2][0],L[2][1],X,Y,Z);
   d[c++]=255*(a*.55+b*.3+e*.15);d[c++]=255*Math.min(1,crack(3,C[0][1],X,Y,Z)*2.2);d[c++]=255*Math.min(1,crack(6,C[1][1],X,Y,Z)*2.2);d[c++]=255*(b*.6+e*.4)}
  const t=new THREE.DataTexture3D(d,n,n,n);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t}
 const u={uV:{value:vol()},uT:{value:0},uP:{value:0},uL:{value:new THREE.Vector3(.45,.8,.4).normalize()},uB:{value:o.bright||1}};
 const GL=`precision highp sampler3D;uniform sampler3D uV;uniform float uT,uP,uB;uniform vec3 uL;varying vec3 vIP,vIC,vIN;
 float ih(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
 float nr(vec3 p){return texture(uV,p).r;}
 float hill(vec2 q){vec2 k=q+(vec2(nr(vec3(q*.7,.11)),nr(vec3(q*.7+.4,.61)))-.5)*.22;float a=nr(vec3(k.x*.62+.13,.31,k.y*.62+.37)),b=nr(vec3(k.x*1.45+.6,.77,k.y*1.45)),d=texture(uV,vec3(k.x*3.3,.2,k.y*3.3)).a;
  float r=1.-min(1.,abs(a-.5)*4.2),r2=1.-min(1.,abs(b-.5)*5.);float wl=min(.95-abs(q.x),(2.12-abs(q.y))*.8),rise=smoothstep(.03,.62,wl);return .13+.05*smoothstep(0.,.3,wl)+rise*(.47*r*r*(.55+.45*r)+.13*r2*r2*(.25+r))+.045*d*(.4+rise);}
 float star(vec2 p,float s){float r=length(p)/s;if(r>1.)return 0.;float a=atan(p.y,p.x),k=abs(sin(a*3.));float arm=smoothstep(.34,.0,k*r*1.5+r*.10);float br=smoothstep(.12,.0,abs(fract(r*3.2)-.5)*.5)*smoothstep(.75,.1,k)*.7;return (max(arm,br*step(.2,r))+smoothstep(.22,.0,r))*smoothstep(1.,.75,r);}
 vec2 ax(vec3 p,vec3 n){n=abs(n);return n.x>n.y&&n.x>n.z?p.zy:n.y>n.z?p.xz:p.xy;}
 vec4 iceIn(vec3 P,vec3 V,vec3 N){vec3 D=normalize(refract(-V,N,1./1.31));float inw=max(.30,dot(D,-N));
  float j=ih(gl_FragCoord.xy)*.35;vec3 c=vec3(0.);float T=1.,hit=0.,t0=0.;const float FAR=1.15;
  for(int i=0;i<ICE_N;i++){if(T>.001){float s1=(float(i)+1.+j)/(float(ICE_N)+.35);float t=FAR*s1*(.35+.65*s1);vec3 p=P+D*t;
   /* the hills start behind a hand's breadth of clear ice, so there is always something in front of them */
   #define W(pp,tt) (hill((pp).xz)-(pp).y)
   if(W(p,t)>0.){float a=t0,b=t;for(int k=0;k<5;k++){float m=(a+b)*.5;if(W(P+D*m,m)>0.)b=m;else a=m;}t=b;p=P+D*t;
    vec2 e=vec2(.013,0.);float h0=hill(p.xz);vec3 n=normalize(vec3(h0-hill(p.xz+e.xy),e.x*.8,h0-hill(p.xz+e.yx)));float l=clamp(dot(n,uL),0.,1.),sk=n.y*.5+.5;float g=texture(uV,p*6.1).a;float rock=smoothstep(.70,.46,n.y+(g-.5)*.6);
    vec3 al=mix(vec3(.93,.98,1.),vec3(.035,.09,.19),rock*.92);vec3 s=al*(l*vec3(1.25,1.22,1.12)+sk*vec3(.05,.17,.42));s*=.82+.36*g;
    vec3 far=vec3(.012,.10,.30);s=mix(s,far,1.-exp(-t*.62));s*=exp(-t*vec3(1.5,.45,.10));c+=T*s;T=0.;hit=1.;}else{
   vec3 ab=exp(-t*vec3(5.5,1.7,.6));vec4 v=texture(uV,p*1.25+vec3(0.,-uT*.010,uT*.05*uP));vec4 v2=texture(uV,p*2.7+v.r*.10);
   float fog=smoothstep(.66,.9,v.r*.72+v2.r*.36)*.10;float lf=clamp(.5+(v.r-texture(uV,p*1.25+vec3(0.,-uT*.010,0.)+uL*.06).r)*6.,.08,1.4);
   float k1=smoothstep(.030,.004,v.g)*smoothstep(.40,.60,v2.a),k2=smoothstep(.035,.006,v2.b)*smoothstep(.52,.66,v.a);float cr=(k1*.75+k2*.5)*exp(-t*1.6);
   c+=T*ab*(fog*lf*vec3(.70,.88,1.)+cr*vec3(.40,.80,1.)*(.55+uP*2.2));T*=1.-min(.6,fog*.7+cr*.25);t0=t;}}}
  float up=clamp(P.y*.8,0.,1.);float au=nr(vec3(P.z*.35+uT*.01,.4,P.y*.5+D.y*.5));c+=T*(mix(vec3(.012,.16,.36),vec3(.001,.008,.035),smoothstep(.22,.78,P.y+D.y*.9))+vec3(.0,.10,.16)*smoothstep(.5,.75,au)*.7)*(1.+uP*2.);
  /* flakes hang at four depths; each is found where the bent line of sight crosses its layer */
  for(int k=0;k<4;k++){float fk=float(k),dep=.012+.055*fk+.02*fk*fk;vec3 p=P+D*(dep/max(.35,dot(D,-N)));vec2 q=ax(p,N)*(9.-1.35*fk)+vec2(uT*(.03+.4*uP)*(abs(N.x)>.6?1.:0.)+fk*3.7,uT*(.16+.05*fk)+fk*1.9);vec2 id=floor(q);vec2 r=vec2(ih(id+fk*7.),ih(id.yx+3.+fk*11.));if(ih(id*1.7+fk)>.60){vec2 f=fract(q)-.5-(r-.5)*.5;float an=uT*(r.x-.5)*1.6+r.y*6.;f+=1e-4;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float sz=.07+.17*r.y*r.y;float px=length(vIC-vIP)*.0016*(9.-1.35*fk);float vis=smoothstep(.5,2.2,sz/px);float st=star(f,sz);c+=st*vis*vec3(.80,.94,1.)*exp(-dep*vec3(6.,2.,.8))*(.85+.35*sin(uT*2.+r.x*40.))*(1.-fk*.14);}}
  c=clamp(c,0.,4.);if(!(c.x+c.y+c.z>=0.))c=vec3(.01,.05,.12);c=pow(c,vec3(1.7))*2.0;c=c/(1.+max(max(c.x,c.y),c.z)*.45);return vec4(c*uB,hit);}`;
 function paint(env,extra){const m=new THREE.MeshPhysicalMaterial(Object.assign({name:'PAINT',color:0x0a2038,metalness:0,roughness:.6,reflectivity:0,clearcoat:1,clearcoatRoughness:.03,envMap:env||null,envMapIntensity:o.env||1.0},extra||{}));
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vIP,vIC,vIN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvIP=position;vIN=normal;vIC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
   s.fragmentShader='#define ICE_N '+steps+'\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if(!(outgoingLight.x+outgoingLight.y+outgoingLight.z>=0.)||outgoingLight.x+outgoingLight.y+outgoingLight.z>90.)outgoingLight=ice.rgb;outgoingLight=clamp(outgoingLight,0.,12.);\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );').replace('#include <common>','#include <common>\n'+GL)
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nvec3 iV=normalize(vIC-vIP),iN=normalize(vIN);if(dot(iN,iV)<0.)iN=-iN;vec4 ice=iceIn(vIP,iV,iN);float iF=pow(1.-clamp(dot(iN,iV),0.,1.),3.);totalEmissiveRadiance+=ice.rgb*(1.-iF*.55)+iF*vec3(.04,.16,.32)*(.5+uP*3.);diffuseColor.rgb=ice.rgb*.10;')};
  m.customProgramCacheKey=()=>'icebody'+steps;return m}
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
 return {u,paint,mats8,car8,tick(dt,p){u.uT.value+=dt;if(p!==undefined)u.uP.value+=(p-u.uP.value)*Math.min(1,dt*5)}}};
