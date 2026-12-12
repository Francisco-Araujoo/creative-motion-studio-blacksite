import{A as e,D as t,E as n,O as r,S as i,_ as a,a as o,b as s,c,d as l,f as u,g as d,h as f,l as p,m,n as h,r as g,s as _,u as v,w as y,x as b,y as x}from"./three.module-DkTzWN2T.js";var S=`
varying vec3 localPosition;
varying vec3 viewNormal;
varying vec3 viewDirection;
void main(){
  localPosition=position;
  vec4 mv=modelViewMatrix*vec4(position,1.);
  viewNormal=normalize(normalMatrix*normal);
  viewDirection=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}`,C=`
varying vec3 localPosition;
varying vec3 viewNormal;
varying vec3 viewDirection;
uniform float elapsed;
void main(){
  float edge=abs(dot(normalize(viewNormal),normalize(viewDirection)));
  float falloff=pow(max(0.,1.-abs(localPosition.y)/2.4),2.);
  float bands=.75+.25*sin(localPosition.y*10.-elapsed*2.);
  gl_FragColor=vec4(.04,.40,1.,edge*falloff*bands*.31);
}`,ee=`
attribute vec3 drift;
attribute float seed;
uniform float elapsed;
uniform float burst;
uniform float pixelRatio;
varying float luminosity;
void main(){
  luminosity=.45+.55*sin(seed*45.+elapsed*1.5)*sin(seed*45.+elapsed*1.5);
  vec3 p=position+drift*burst*(.25+seed)+drift*sin(elapsed*.6+seed*20.)*.16;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp((2.+seed*20.)*pixelRatio/max(1.,-mv.z),1.,5.);
}`,te=`
varying float luminosity;
void main(){
  float radius=length(gl_PointCoord-.5)*2.;
  gl_FragColor=vec4(.13,.63,1.,pow(max(0.,1.-radius),1.45)*luminosity);
}`;function w(){let e=new Uint8Array(32768);for(let t=0;t<64;t++)for(let n=0;n<128;n++){let r=(t*128+n)*4,i=+(n>14&&n<39&&t>24&&t<56),a=+(n>72&&n<87&&t>8&&t<48);e.set([8+i*245+a*12,13+i*239+a*69,23+i*230+a*203,255],r)}let t=new c(e,128,64);return t.mapping=303,t.colorSpace=n,t.needsUpdate=!0,t}function T(n,c,T){let E;try{let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!t)return()=>{};E=new h({canvas:e,context:t,alpha:!0,antialias:!0})}catch{return()=>{}}E.domElement.setAttribute(`aria-hidden`,`true`),E.setClearColor(329483,0),E.toneMapping=4,E.toneMappingExposure=1.37,E.transmissionResolutionScale=.72,n.append(E.domElement);let D=new t,O=w();D.environment=O;let k=new i(34,1,.1,80),A=new l,j=new l;A.add(j),D.add(A);let M=new s({color:8953013,metalness:.87,roughness:.23,envMapIntensity:1.8}),N=new s({color:2109256,metalness:.8,roughness:.38}),P=new a({color:43263}),F=new a({color:8972543});function I(e,t,n=j){let r=new d(e,t);return n.add(r),r}let L=[];if(T===`orbital`){for(let t=0;t<3;t++){let n=new l,r=2.06-t*.43;j.add(n),L.push(n);for(let t of[-.115,.115]){let i=I(new e(r,.065,10,86),M,n);i.position.z=t;let a=I(new e(r-.072,.013,6,86),P,n);a.position.z=t*1.5}let i=36-t*6,a=new m(new g(.139,.092,.23),N,i),o=new f,s=new b;for(let e=0;e<i;e++){let t=e/i*Math.PI*2;s.position.set(Math.cos(t)*r,Math.sin(t)*r,0),s.rotation.z=t+Math.PI/2,s.updateMatrix(),o.copy(s.matrix),a.setMatrixAt(e,o)}n.add(a)}I(new _(.18,.2,1.75,24),F);for(let e of[-.93,-.65,.65,.93]){let t=I(new _(.47,.47,.115,36),M);t.position.y=e}let t=new x({color:9887743,roughness:.13,transmission:.89,thickness:.52,ior:1.42,envMapIntensity:1.2});I(new _(.32,.32,1.37,32,1,!0),t);let n=new r({vertexShader:S,fragmentShader:C,transparent:!0,side:2,depthWrite:!1,blending:2,uniforms:{elapsed:{value:0}}});I(new _(.63,.86,4.8,28,1,!0),n);let i=new p(0xd5e7ff,3.5);i.position.set(-3,4,5);let a=new p(1338111,4);a.position.set(3,-1,-3),D.add(i,a,new u(0xa9d8ff,1445685,.65))}let R=[],z=[],B=[],V=T===`orbital`?850:3600;for(let e=0;e<V;e++){let e=Math.random()*Math.PI*2,t=Math.random()*Math.PI*2,n=(T===`orbital`?2.1:1.38)+(T===`orbital`?1.9:.39)*Math.cos(t);R.push(n*Math.cos(e),n*Math.sin(e),Math.sin(t)*(T===`orbital`?2.1:.39)),z.push(Math.cos(e)*1.8,Math.sin(e)*1.8,Math.sin(t)*2.2),B.push(Math.random())}let H=new o;H.setAttribute(`position`,new v(R,3)),H.setAttribute(`drift`,new v(z,3)),H.setAttribute(`seed`,new v(B,1));let U=new r({vertexShader:ee,fragmentShader:te,uniforms:{elapsed:{value:0},burst:{value:0},pixelRatio:{value:1}},transparent:!0,depthWrite:!1,blending:2});A.add(new y(H,U));let W=0,G=!1,K=!1,ne=performance.now(),q=()=>{let e=Math.max(1,n.clientWidth),t=Math.max(1,n.clientHeight),r=Math.min(devicePixelRatio||1,1.4,1450/e);E.setPixelRatio(r),E.setSize(e,t),k.aspect=e/t,k.updateProjectionMatrix(),U.uniforms.pixelRatio.value=r},J=()=>{!W&&G&&!K&&!document.hidden&&(W=requestAnimationFrame(re))};function re(e){W=0;let{x:t,y:r,progress:i,burst:a}=c(),o=(e-ne)*.001;k.position.set(t*.72,r*.43,T===`orbital`?8.65+i*1.3:7.5),k.lookAt(0,0,0),A.rotation.x+=(-.16+r*.32-A.rotation.x)*.06,A.rotation.y+=(t*.38+i*.75-A.rotation.y)*.06,A.rotation.z=Math.sin(o*.42)*.11,L.forEach((e,t)=>{e.rotation.set(.28+t*.59+o*(.06+t*.024),-.39+t*.43,o*.08*(t+1))}),j.traverse(e=>{e.material?.uniforms?.elapsed&&(e.material.uniforms.elapsed.value=o)}),U.uniforms.elapsed.value=o,U.uniforms.burst.value+=(a-U.uniforms.burst.value)*.07,E.render(D,k),n.dataset.live=`true`,J()}function Y(){cancelAnimationFrame(W),W=0}let X=new IntersectionObserver(([e])=>{G=e.isIntersecting,G?J():Y()});X.observe(n);let Z=new ResizeObserver(()=>{q(),J()});Z.observe(n);let Q=()=>document.hidden?Y():J(),$=()=>{K=!0,Y(),delete n.dataset.live};return E.domElement.addEventListener(`webglcontextlost`,$),document.addEventListener(`visibilitychange`,Q),q(),()=>{Y(),X.disconnect(),Z.disconnect(),document.removeEventListener(`visibilitychange`,Q),E.domElement.removeEventListener(`webglcontextlost`,$);let e=new Set,t=new Set([M,N,P,F]);D.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose()}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),O.dispose(),E.dispose(),E.forceContextLoss(),E.domElement.remove(),delete n.dataset.live}}export{T as mountOrbital};