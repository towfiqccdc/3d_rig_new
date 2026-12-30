function selectable(o){
 if(removedParts.some(group=>withinPart(o,group)))return false; let hit=false;while(o){if(!o.visible)return false;if(o.userData.id||o.userData.sign)hit=true;o=o.parent}return hit
}
function focusRig(id,box,grp){
 if(WK.on&&WK.S.inspecting&&!WK.S.orbit){
  WK.S.orbit=true;
  camera.fov=50;camera.updateProjectionMatrix();
  th=WK.S.yaw;
  tg.copy(camera.position).add(camera.getWorldDirection(new THREE.Vector3()));
  di=1;
 }
 trackPart=true; const size=box.getSize(new THREE.Vector3());box.getCenter(tg2);
 const d=Math.max(size.y,size.x,size.z);
 di2=cl(d*(innerWidth<730?2.2:1.68),1.12,246);ph=1.15;
 if(id==='fireroom'){th=Math.PI+.18;ph=1.42;di2=innerWidth<730?26:15}
 if(id==='bop'){tg2.set(0,3.65,0);di2=16.9;th=.22;ph=1.48}
 if(id==='pumps'){tg2.set(14.7,1.4,-28.6+tankShiftZ);di2=9;th=-1.04}
 if(id==='pvt'){tg2.set(siteLayout.eastTankX+siteLayout.mudOffsetX+1.27,4.03,-24.9+tankShiftZ);di2=innerWidth<730?2.2:1.6;th=Math.PI/2;ph=1.53}
 if(id==='desander'||id==='desilter'){
  const sand=id==='desander';
  tg2.set(siteLayout.eastTankX+siteLayout.mudOffsetX+(sand?.65:.55),4.02,(sand?-8:-11.85)+tankShiftZ);
  di2=innerWidth<730?6.8:5.45;th=1.27;ph=1.32
 }
 if(id==='shaker'){tg2.set(24.4,3.32,3+tankShiftZ);di2=6.8;th=1.22;ph=.97}
 if(id==='topdrive'||id==='block'){th=.3;ph=1.39;di2=id==='topdrive'?12.8:7.7}
 if(id==="crew"&&!grp){tg2.set(8,1.08,13);th=-2.65;ph=1.47;di2=3.25}
 if(id==='fivesigns'){th=1.53;ph=1.39}
 if(id==='gasbuster'){tg2.set(siteLayout.mudOffsetX+24.2,3.76,8.5+tankShiftZ);di2=10.3;th=.46;ph=1.43}
 if(id==='slips'){th=.8;ph=.68}
 if(id==='rotary'){tg2.set(.12,FH+.19,0);di2=innerWidth<730?5.6:3.95;th=.42;ph=.65}
 if(id==='tugger'){tg2.set(reg.tugger[0].position.x,FH+.98,reg.tugger[0].position.z);di2=innerWidth<730?3.75:2.67;th=-.47;ph=1.2}
 if(id==='mudtree'){
  // Keep the camera in the aisle between the controls and the doghouse.
  th=1.43;ph=1.19;di2=3.55;
  if(innerWidth/innerHeight<1.5){th=.59;ph=1.04;di2=5.25}
 }
 if(id==='tongs'){th=.13;ph=1.26;tg2.set(0,FH+2.15,1.6);di2=innerWidth<730?18:10.5}
 if(id.startsWith('dc')){th=1.25;ph=1.4;di2=Math.min(di2,1.63)}
}
function siteRay(){const r=new THREE.Raycaster();r.layers.enable(2);return r}
function horizon(){
 const uniforms={horizonTint:{value:new THREE.Vector3(.76,.825,.86)},sun:{value:new THREE.Vector3()},clock:{value:0},dusk:{value:0},night:{value:0}};
 sky.material.dispose();
 sky.material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 varying vec3 dir;uniform vec3 sun,horizonTint;uniform float clock,dusk,night;
 float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(dir);float h=max(d.y,0.);float a=max(dot(d,sun),0.);
 // Elevated cameras see the skyline below horizontal. Continue the blue sky down to the terrain.
 float skyHeight=h+(1.-dusk)*(1.-night)*(.16+.55*min(d.y,0.)-.10*smoothstep(0.,.45,h));
 skyHeight=max(skyHeight,0.);
 vec3 low=mix(vec3(.62,.82,.96),vec3(1.,.65,.37),dusk);
 vec3 hi=mix(vec3(.30,.59,.86),vec3(.134,.22,.375),dusk);
 vec3 col=mix(low,hi,1.-exp(-4.5*skyHeight-3.6*h*dusk));
 vec2 p=d.xz/(skyHeight+.065)*1.85+vec2(.001*clock,0.);
 float n=0.;float k=.5;
 for(int i=0;i<6;i++){n+=k*noise(p);p=mat2(1.63,1.21,-1.21,1.63)*p;k*=.51;}
 float f=smoothstep(.53,.705,n)*smoothstep(.012,.205,skyHeight);
 col=mix(col,mix(vec3(.75,.79,.82),vec3(1.,.98,.927),smoothstep(.53,.82,n))*mix(vec3(1.),vec3(1.,.7,.55),dusk),f*mix(.66,.91,dusk));
 vec3 glare=vec3(1.,.95,.85)*(.11*pow(a,6.)+.31*pow(a,90.)+smoothstep(.99998,.999995,a));
 col+=mix(glare,vec3(1.,.72,.42)*(.23*pow(a,6.)+.42*pow(a,90.)+smoothstep(.99989,.99995,a)),dusk);
 // A fixed angular gradient keeps the daylight horizon independent of orbit zoom.
 float fade=1.-smoothstep(-.085,.075,d.y);
 col=mix(col,horizonTint,fade*(1.-dusk)*(1.-night));
 vec3 dark=mix(vec3(.17,.225,.29),vec3(.014,.031,.081),1.-exp(-4.*h))+f*.043;
 dark+=step(.9991,hash(floor(d.xz/(h+.25)*600.)))*.45*smoothstep(.1,.5,h);
 // Keep the horizon and terrain seam intact, soften the blue above it.
 float neutral=dot(col,vec3(.2126,.7152,.0722));
 col=mix(col,vec3(neutral),.115*(1.-fade)*(1.-dusk)*(1.-night));
 gl_FragColor=vec4(mix(col,dark,night),1.);
 }`});
 return uniforms
}
// A continuous belt of foothills and two broken ridgelines beyond the yard.
function desertHills(sun){
 const slices=MOB?384:768,rows=MOB?48:80;
 const geometry=new THREE.BufferGeometry(),xyz=new Float32Array(slices*(rows+1)*3),indices=[];
 for(let j=0;j<=rows;j++){
  const r=164+516*j/rows;
  for(let i=0;i<slices;i++){
   const a=i*2*Math.PI/slices,x=r*Math.cos(a),z=r*Math.sin(a);
   const u=.5+x/1600,v=.5+z/1600;
   const bend=vn(u,v,12,56)-.5;
   const detail=fbm(u,v,82,4,31);
   const ridge=(center,width)=>Math.max(0,1-Math.abs(r+92*bend-center)/width);
   const mass=sm(.18,.82,fbm(u,v,30,3,7));
   const relief=.2+.95*mass;
   const rock=1-Math.abs(detail*2-1);
   const height=13*ridge(258,82)+42*ridge(376,123)+72*ridge(534,144);
   const y=-4+height*relief*(.38+.74*rock)+6*(detail-.5);
   const n=j*slices+i,next=j*slices+(i+1)%slices;
   xyz[3*n]=x;xyz[3*n+1]=y;xyz[3*n+2]=z;
   if(j<rows)indices.push(n,next,n+slices,next,next+slices,n+slices)
  }
 }
 geometry.setAttribute('position',new THREE.BufferAttribute(xyz,3));
 geometry.setIndex(indices);geometry.computeVertexNormals();
 const material=new THREE.ShaderMaterial({
  uniforms:{sun,sandMap:{value:gm.material.map}},
  vertexShader:`
   varying vec3 land,faceNormal;
   void main(){
    land=position;faceNormal=normal;
    // Lock the far ridges to the viewing direction. The foothills join the
    // world-space desert beyond the fence without moving the walkable ground.
    float distant=smoothstep(165.,320.,length(position.xz));
    vec3 ridge=mix(position,cameraPosition+1.36*(position-vec3(0.,14.,0.)),distant);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(ridge,1.);
   }`,
  fragmentShader:`
   varying vec3 land,faceNormal;
   uniform vec3 sun; uniform sampler2D sandMap;
   void main(){
    vec3 n=normalize(faceNormal);
    float sunlit=smoothstep(-.22,.96,dot(n,sun));
    float r=length(land.xz);
    vec2 uv=land.xz*vec2(.1125,-.1125);
    float grain=.32*(texture2D(sandMap,uv).g-.66)+.42*(texture2D(sandMap,mat2(.61,.41,-.41,.61)*uv).g-.66);
    float layers=texture2D(sandMap,land.xz*.023+land.y*.006).r-.74;
    vec3 rock=mix(vec3(.41,.37,.35),vec3(.83,.665,.48),sunlit)+.48*layers;
    vec3 sand=vec3(.835,.745,.625)+.10*(sunlit-.6)+.88*grain;
    vec3 ground=mix(sand,rock,smoothstep(1.,14.,land.y)*.96);
    float air=.05+.68*smoothstep(225.,610.,r);
    gl_FragColor=vec4(mix(ground,vec3(.71,.79,.86),air),1.);
   }`
 });
 const hills=new THREE.Mesh(geometry,material);
 hills.name='Desert hills';hills.raycast=()=>{};gm.add(hills);
 return hills
}
// Grade lit surfaces in linear colour before the display conversion.
// The original light presets retain the standard Three.js ACES curve.
function desertDaylight(renderer,scene){
 const T=THREE,original=scene.environment,tone=renderer.toneMapping;
 const chunks=T.ShaderChunk;
 const custom='vec3 CustomToneMapping( vec3 color ) { return color; }';
 const grade=chunks?.tonemapping_pars_fragment?.includes(custom);
 if(grade)chunks.tonemapping_pars_fragment=chunks.tonemapping_pars_fragment.replace(custom,`
 vec3 CustomToneMapping(vec3 color){
   vec3 c=ACESFilmicToneMapping(max(color,vec3(0.0)));
   float l=dot(c,vec3(.2126,.7152,.0722));
   // Cool fill in the shade and a restrained warm shoulder in sunlight.
   float shade=1.0-smoothstep(.035,.32,l);
   float sunlit=smoothstep(.32,.82,l);
   c*=vec3(1.0)+shade*vec3(-.029,.003,.035)+sunlit*vec3(.009,.002,-.014);
   c=mix(vec3(l),c,.943);
   return clamp(c*(1.0-.048*smoothstep(.68,1.0,l)),0.0,1.0);
 }`);
 let probe=null,active;
 if(window.rigGoegap && T.PMREMGenerator && typeof renderer.getRenderTarget==='function'){
  let source,filter;
  const target=renderer.getRenderTarget();
  try{
   const raw=atob(window.rigGoegap);
   if(raw.length!==512*256*4)throw Error('Unexpected HDRI dimensions');
   const pixels=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)pixels[i]=raw.charCodeAt(i);
   source=new T.DataTexture(pixels,512,256,T.RGBAFormat,T.UnsignedByteType);
   source.encoding=T.RGBEEncoding;
   source.mapping=T.EquirectangularReflectionMapping;
   source.needsUpdate=true;
   filter=new T.PMREMGenerator(renderer);
   probe=filter.fromEquirectangular(source);
   probe.texture.name='Goegap daylight';
  }catch(e){console.warn('Using original environment lighting',e)}
  finally{
   renderer.setRenderTarget(target);
   filter?.dispose();source?.dispose()
  }
 }
 return noon=>{
  if(active===noon)return;
  active=noon;
  scene.environment=noon&&probe?probe.texture:original;
  renderer.toneMapping=noon&&grade?T.CustomToneMapping:tone;
  // r128 caches the environment mapping and tone curve per material.
  scene.traverse(o=>{
   if(!o.material)return;
   for(const m of [].concat(o.material))if(m&&(m.toneMapped||m.isMeshStandardMaterial))m.needsUpdate=true
  })
 }
}
function upgradeSite(){
 const applyDaylight=desertDaylight(renderer,scene);
 const clearSky=sky.material,u=horizon(),eveningSky=sky.material,hemi=scene.children.find(o=>o.isHemisphereLight);

 // Apply the matching fade to distant sand only. Preserve the existing texture shader.
 const sandShader=gm.material.onBeforeCompile;
 const hills=desertHills(u.sun);
 const blendSand={value:1};
 gm.material.onBeforeCompile=shader=>{
  sandShader(shader);
  shader.uniforms.blendSand=blendSand;
  shader.uniforms.horizonTint=u.horizonTint;
  shader.vertexShader='varying vec2 desertXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n desertXZ=position.xz;');
  shader.fragmentShader='uniform float blendSand; uniform vec3 horizonTint; varying vec2 desertXZ;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
   float extent=mix(length(desertXZ),max(abs(desertXZ.x),abs(desertXZ.y)),.55);
   float air=smoothstep(180.,405.,extent);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,horizonTint,blendSand*air*.47);`);
 };
 const fixtures=[],lamps=[],bulb=new THREE.MeshBasicMaterial({color:0xfff1d0}),glow=document.createElement('canvas');glow.width=glow.height=128;
 const q=glow.getContext('2d'),gr=q.createRadialGradient(64,64,0,64,64,64);
 for(const [d,c] of [[0,'#fff'],[.09,'#ffffffe0'],[.26,'#ffefd44a'],[1,'#ffdba800']])gr.addColorStop(d,c);
 q.fillStyle=gr;q.fillRect(0,0,128,128);
 const halo=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(glow),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 for(const [x,y,z] of [[-8.9,FH,9.4],[8.9,FH,9.4],[-8.9,FH,-9.4],[8.9,FH,-9.4],[2.8,38,2.8],[-2.8,38,2.8],[1.75,57.5,1.75],[-1.75,57.5,1.75]]){
 const p=G(null,x,y,z);p.userData.nocol=1;fixtures.push(p);
 C(p,.045,.05,2.8,0x71767a,0,1.39,0);
 B(p,.81,.39,.23,0x303841,0,2.72,0).rotation.x=.52;
 B(p,.74,.32,.035,bulb,0,2.66,.111).rotation.x=.52;
 const s=new THREE.Sprite(halo);s.scale.setScalar(5);s.position.set(0,2.68,.24);s.raycast=()=>{};p.add(s)
 }
 for(const [x,y,z] of [[0,20,3],[1,8,1],[21,10,-10],[-18,10,21],[-40,8,47]]){
 const lamp=new THREE.PointLight(0xffe9c6,0,32,1.55);lamp.position.set(x,y,z);scene.add(lamp);lamps.push(lamp)
 }
 function timeOfDay(k){
 const classic=Number(k)===3,i=classic?0:Number(k);sky.material=classic?clearSky:eveningSky;fixtures.forEach(p=>p.visible=i!==0);
 u.dusk.value=+(i===1);u.night.value=+(i===2);
 dl.position.set(...[[42,115,32],[105,35,-46],[-52,84,-40]][i]);
 if(!i&&!classic)dl.position.set(86,88,49);
 u.sun.value.copy(dl.position).normalize();
 dl.color.setHex([0xffe5c2,0xffba75,0x90b8ff][i]);dl.intensity=[2.0,2.22,.38][i];
 hemi.intensity=[.82,.47,.21][i];skyFill.intensity=[.42,.22,.12][i];groundBounce.intensity=[.18,.15,.034][i];
 scene.fog.color.setHex([0xd6ccb8,0xf9b582,0x293747][i]).convertLinearToSRGB();
 scene.fog.near=i===2?45:180;scene.fog.far=i===2?238:520;
 const noon=!i&&!classic;
 applyDaylight(noon);
 hills.visible=noon;
 blendSand.value=noon?1:0;
 hemi.color.setHex(noon?0xc6d9f3:0xe5efff);hemi.groundColor.setHex(noon?0xb5a089:0x8d7356);
 // Keep the daylight shadow attached to the feet of posts and equipment.
 dl.shadow.bias=noon ? -.000095 : -.00025;dl.shadow.normalBias=noon ? .022 : .035;
 if(noon){
 dl.color.setHex(0xfff6e9);dl.intensity=2.05;hemi.intensity=.93;skyFill.intensity=.12;groundBounce.intensity=.045;
 scene.fog.near=camera.far;scene.fog.far=camera.far+1;
 }
 gm.material.color.setHex(noon?0xf4f3ef:0xffffff);
 scene.traverse(o=>{if(GRAVT&&o.material?.map===GRAVT)o.material.color.setHex(noon?0xd6d6d5:0xffffff)});
 halo.opacity=[.02,.36,.84][i];lamps.forEach(l=>l.intensity=[0,.53,3.9][i]);
 renderer.toneMappingExposure=noon ? .90:[1,.91,.74][i];renderer.shadowMap.needsUpdate=true
 }
 timeOfDay(0);$('light').onchange=e=>timeOfDay(e.target.value);
 // Fixed-size light pool avoids running every room light on every pixel.
 scene.updateMatrixWorld(true);
 const sources=[];scene.traverse(o=>{if(o.isPointLight){sources.push({light:o,at:o.getWorldPosition(new THREE.Vector3())});o.visible=false}});
 const pool=Array.from({length:MOB?3:6},()=>{const l=new THREE.PointLight();scene.add(l);return l});
 function placeLighting(){
 const eye=WK.on?camera.position:tg;
 for(const a of sources)a.cost=a.light.intensity?eye.distanceToSquared(a.at)/(a.light.distance*a.light.distance):Infinity;
 sources.sort((a,b)=>a.cost-b.cost);
 pool.forEach((l,i)=>{const {at,light}=sources[i];l.position.copy(at);l.intensity=light.intensity;l.distance=light.distance;l.decay=light.decay;l.color.copy(light.color)})
 }
 renderer.shadowMap.autoUpdate=false;
 return (t,rt)=>{
 placeLighting();sky.position.copy(camera.position);u.clock.value=t;
 if(PF.n%(MOB?15:4)===1||PF.n===2)renderer.shadowMap.needsUpdate=true;
 baskets.forEach((p,i)=>{p.position.y=p.userData.rest.y+.009*Math.sin(rt*39+i);p.position.x=p.userData.rest.x+.008*Math.cos(rt*39+i)});
 window.crewModels.forEach((m,i)=>{m.rotation.y=.087*Math.sin(.72*t+i*3);m.getObjectByName('foreR').rotation.x=-.24-.12*Math.sin(t+i)});
 if(trackPart&&(sid==='topdrive'||sid==='block'))tg2.y=by+FH-(sid==='topdrive'?5.7:1.3);
 }
}
// Restore render-only changes before collision, animation or picking runs.
let study=null,trackPart=false;
const removedParts=[],ghostShell=new THREE.MeshBasicMaterial({color:0x8195a4,transparent:true,opacity:.16,depthWrite:true,side:THREE.FrontSide});
const ghostInstances=ghostShell.clone(),ghostColors=ghostShell.clone();
function withinPart(o,roots){for(;o;o=o.parent)if(roots.has(o))return true;return false}
function leaveStudy(){if(study){study=null;renderer.shadowMap.needsUpdate=true}}
function restoreAll(){removedParts.length=0;leaveStudy();renderer.shadowMap.needsUpdate=true;syncPart()}
function revealPart(id){
 for(let i=removedParts.length-1;i>=0;i--){
 const roots=removedParts[i];
 if(reg[id].some(o=>withinPart(o,roots))||[...roots].some(o=>withinPart(o,new Set(reg[id]))))removedParts.splice(i,1)
 }
 renderer.shadowMap.needsUpdate=true
}
function toggleStudy(mode){
 if(!sid||(WK.on&&!WK.S.inspecting))return;
 if(study?.mode===mode)leaveStudy();
 else study={mode,roots:new Set(sgs||reg[sid])};
 renderer.shadowMap.needsUpdate=true;syncPart()
}
function renderField(){
 if(!study&&!removedParts.length){renderer.render(scene,camera);return}
 const hidden=[],swaps=[];
 function mask(o){if(o.visible){hidden.push(o);o.visible=false}}
 for(const group of removedParts)for(const o of group)mask(o);
 try{
 if(study){mask(hl);
 scene.traverseVisible(o=>{
 if(!(o.isMesh||o.isLine||o.isSprite||o.isPoints)||o===sky||o===gm||o===hl||o.material?.map===GRAVT||withinPart(o,study.roots))return;
 if(study.mode==='isolate'||!o.isMesh||o.material?.transparent||o.isSkinnedMesh){mask(o);return}
 swaps.push([o,o.material,o.castShadow]);o.material=o.isInstancedMesh?(o.instanceColor?ghostColors:ghostInstances):ghostShell;o.castShadow=false
 });
 }
 renderer.render(scene,camera)
 }finally{
 for(const [o,m,c] of swaps){o.material=m;o.castShadow=c}
 for(const o of hidden)o.visible=true
 }
}
