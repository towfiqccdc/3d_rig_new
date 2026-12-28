// A Moment of Peace. Coordinates relative to the middle chair, facing the desert.
(() => {
 const T=THREE,V=(...a)=>new T.Vector3(...a), X=-54,Z=59,S=WK.S;
 const zone=new T.Group();zone.name='Smoking zone';zone.position.set(X,.055,Z);scene.add(zone);
 const flat=color=>new T.MeshBasicMaterial({color});
 function mesh(p,g,m,x,y,z){
  const o=new T.Mesh(g,typeof m==='number'?new T.MeshStandardMaterial({color:m,roughness:.76}):m);
  p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial;return o;
 }
 const cube=new T.BoxGeometry(),steel=0x343e42,cloth=0x396263;
 function box(p,x,y,z,w,h,d,m){const o=mesh(p,cube,m,x,y,z);o.scale.set(w,h,d);return o}
 function rod(p,a,b,r,m,r2=r){
  const d=b.clone().sub(a),o=mesh(p,new T.CylinderGeometry(r2,r,d.length(),10),m,...a.clone().lerp(b,.5).toArray());
  o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
 }
 box(zone,0,-.04,.55,6.4,.08,5.1,0xb3aba0);
 const chair=new T.Group();zone.add(chair);
 for(const x of [-.33,.33]){
  for(const z of [-1,1])rod(chair,V(x,0,z*.32),V(x,.62,z*.24),.019,steel);
  box(chair,x,.63,0,.083,.044,.65,0x865738);
  rod(chair,V(x,.39,-.24),V(x,1.07,-.43),.019,steel);
 }
 box(chair,0,.356,0,.68,.055,.585,steel);
 box(chair,0,.42,.02,.62,.096,.56,cloth);
 box(chair,0,.75,-.306,.64,.65,.092,cloth).rotation.x=-.27;
 box(chair,0,1,-.352,.52,.135,.125,0x537674).rotation.x=-.27;
 for(const x of [-1.48,1.48]){const c=chair.clone();c.position.x=x;c.rotation.y=-x*.15;zone.add(c)}
 const tray=V(.46,.707,.28);
 rod(zone,V(.46,0,.28),V(.46,.68,.28),.026,steel);
 for(const [y,h,r,r2,c] of [[0,.04,.14,.105,steel],[.64,.065,.078,.124,0x9b9e96],[.705,.003,.105,.105,0x393636]])
  rod(zone,V(.46,y,.28),V(.46,y+h,.28),r,c,r2);
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=224;
 const q=canvas.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,768,224);q.fillStyle='#006256';q.fillRect(7,7,754,210);
 q.fillStyle='white';q.textAlign='center';q.font='bold 40px Arial';q.fillText('DESIGNATED',384,76);
 q.font='bold 76px Arial';q.fillText('SMOKING AREA',384,168);
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;
 const sign=new T.Group();zone.add(sign);sign.position.set(2.3,0,-1.1);sign.rotation.y=1.86;
 for(const x of [-.65,.65])box(sign,x,.94,0,.047,1.88,.047,steel);
 box(sign,0,1.74,0,1.8,.53,.064,steel);
 for(const side of [-1,1])mesh(sign,new T.PlaneGeometry(1.79,.52),new T.MeshBasicMaterial({map}),0,1.74,side*.034).rotation.y=side<0?Math.PI:0;
 const fx=new T.Group();zone.add(fx);fx.userData.nocol=1;
 const marker=new T.Group();fx.add(marker);marker.position.set(2.15,.017,1.65);
 const glow=new T.CanvasTexture((()=>{
  const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [r,a] of [[0,1],[.45,.47],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return c
 })());
 function mist(p,color){
  const o=new T.Sprite(new T.SpriteMaterial({map:glow,color,transparent:true,depthWrite:false}));p.add(o);return o
 }
 const ring=mesh(marker,new T.RingGeometry(.82,.864,64),flat(0x82fff0),0,0,0);ring.rotation.x=-Math.PI/2;
 const halo=mist(marker,0x48ffcf);halo.scale.set(2.15,1.55,1);halo.position.y=.18;
 // Wind-blown foliage in two batches.
 const leaves=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial(),480);
 const grass=new T.InstancedMesh(new T.ConeGeometry(.018,1,3),new T.MeshStandardMaterial(),320);
 fx.add(leaves,grass);leaves.castShadow=true;
 let seed=73;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const tmp=new T.Object3D();
 function plant(o,i,x,y,z,w,h,d,color){
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rnd()-.5,rnd()*6,rnd()-.5);tmp.updateMatrix();
  o.setMatrixAt(i,tmp.matrix);o.setColorAt(i,new T.Color(color).multiplyScalar(.6+.65*rnd()))
 }
 const tree=V(3.94,0,4.3),fork=V(3.76,1.65,4.4);
 rod(zone,tree,fork,.145,0x58402e,.09);
 for(let i=0;i<12;i++){
  const end=fork.clone().add(V(Math.cos(i*2.4)*(1+rnd()),.7+rnd()*1.35,Math.sin(i*2.4)*1.6));
  rod(fx,fork,end,.052,0x634c37,.012);
  for(let j=0;j<40;j++)plant(leaves,i*40+j,end.x+rnd()*1.5-.75,end.y+rnd()*.63,end.z+rnd()*1.6-.8,.21,.09,.17,0x71823c);
 }
 for(let i=0;i<320;i++){
  const k=i>>4,h=.14+rnd()*.31;
  plant(grass,i,Math.sin(k*9)*5+rnd()*.32,h*.42,3.32+rnd()*.26+(k%5)*.63,.8,h,1,0xb39a50)
 }
 const film=new T.Group();fx.add(film);film.visible=false;
 const smoke=Array.from({length:15},()=>mist(film,0xf2e9e4));
 const birds=new T.Group();film.add(birds);
 const wingGeo=new T.BufferGeometry();wingGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.25,.055,.1,.56,0,-.18,.2,0,-.08],3));wingGeo.setIndex([0,1,3,1,2,3]);
 const wingMat=flat(0x322639);wingMat.side=T.DoubleSide;
 for(let i=0;i<13;i++)for(const side of [-1,1])
  mesh(birds,wingGeo,wingMat,i*1.55,Math.sin(i*4)*.84,Math.abs(i-5)*2.6).scale.x=side;
 const butt=rod(film,V(),V(0,0,.087),.005,0xf7efda);
 const ember=mesh(film,new T.SphereGeometry(.007,8,6),flat(0xff5415),0,0,0);
 const flame=mesh(film,new T.SphereGeometry(.012,8,6),flat(0xffcc55),0,0,0);
 const lighter=box(film,0,0,0,.026,.07,.018,0xc49352);
 const radio=box(film,-.091,1.31,.115,.071,.114,.038,steel);
 radio.rotation.set(-.36,-.18,0);
 box(radio,-.018,.086,0,.008,.074,.008,steel);
 box(radio,.014,.032,.021,.009,.007,.003,flat(0x86ff83));
 const hud=document.createElement('div');document.body.appendChild(hud);
 hud.id='peace';hud.innerHTML='<style>body.inPeace > :not(#c):not(#peace){visibility:hidden!important}#peace{position:fixed;inset:0;pointer-events:none;z-index:99999;display:none;color:white;text-align:center;font:500 clamp(15px,2vw,25px)/1.4 system-ui;text-shadow:0 2px 6px black}#peace div{position:absolute;bottom:10%;width:100%}#peace span{display:inline-block;white-space:pre-line;max-width:90%;line-height:1.5;background:#091014c9;padding:.32em .8em;box-decoration-break:clone;border-radius:.3em}#peace span:empty{display:none}#peace button{position:absolute;right:2%;top:3%;background:#08152599;color:white;border:1px solid #fff5;border-radius:6px;padding:8px 14px;pointer-events:auto}</style><div><span></span></div><button>Skip · Enter</button>';
 const cap=hud.querySelector('span'),audio=new Audio();audio.preload='none';audio.src='peace.mp3';
 const captions=[
  [.35,3.45,'片刻宁静','A Moment of Peace'],
  [15,19.6,'山的那边……有人正悠闲地度假。','Somewhere beyond those hills… someone is enjoying their vacation.'],
  [20.7,24.9,'而我呢……还在等人来接班。','And here I am… still waiting for my replacement.'],
  [27.3,30.88,'钻井队长：你在哪儿？马上到钻台来！','Toolpusher · Where are you? Come to the rig floor immediately!'],
  [32,35,'连鸟儿都回家了……','Even the birds are going home…'],
  [37,40,'片刻宁静','A Moment of Peace']
 ];
 const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b),mix=T.MathUtils.lerp;
 const hills=scene.getObjectByName('Desert hills'),hemi=scene.children.find(o=>o.isHemisphereLight);
 let state,armed=true;
 // Add a temporary neck pivot without modifying the shared guide asset.
 function neck(model){
  let skin;model.traverse(o=>{if(o.isSkinnedMesh)skin=o});if(!skin)return;
  const old=skin.skeleton,geo=skin.geometry,bone=new T.Bone();bone.position.y=1.47;model.add(bone);
  const copy=skin.geometry=geo.clone(),{position,skinIndex,skinWeight}=copy.attributes;
  for(let i=0;i<position.count;i++)if(position.getY(i)>1.46){
   const w=ease(1.46,1.514,position.getY(i));skinIndex.setXYZW(i,old.bones.length,0,0,0);skinWeight.setXYZW(i,w,1-w,0,0)
  }
  skin.skeleton=new T.Skeleton([...old.bones,bone],[...old.boneInverses,new T.Matrix4().makeTranslation(0,-1.47,0)]);
  const lids=[];
  for(const side of [-1,1]){
   const lid=mesh(bone,new T.SphereGeometry(1,10,6),0x995e42,side*.037,.126,.098);
   lid.scale.set(.026,.011,.009);lid.rotation.y=side*.32;lid.visible=false;lids.push(lid)
  }
  const glasses=model.children.filter(o=>o.isMesh&&!o.isSkinnedMesh&&o.position.y>1.5);
  for(const o of glasses){bone.add(o);o.position.y-=1.47}
  return {bone,lids,restore(){for(const o of lids){o.geometry.dispose();o.material.dispose()}for(const o of glasses){model.add(o);o.position.y+=1.47}model.remove(bone);skin.skeleton.dispose();skin.skeleton=old;skin.geometry=geo;copy.dispose()}}
 }
 function start(){
  const actor=scene.children.find(o=>o.isGroup&&o.rotation.order==='YXZ'&&Math.hypot(o.position.x-S.x,o.position.z-S.z)<.1&&o.children.some(c=>c.isSprite));
  if(!actor)return;
  const model=actor.children.find(o=>o.getObjectByName('shinL')),joints={},poses=[];
  const fallback=actor.children.filter(o=>o.isGroup);
  for(const [i,side] of ['L','R'].entries())for(const name of ['leg','arm','shin','fore']){
   const b=model?model.getObjectByName(name+side):fallback[i*2+['leg','arm'].indexOf(name)] ;
   if(!model&&['fore','shin'].includes(name))continue;
   if(b){joints[name+side]=b;poses.push([b,b.quaternion.clone()])}
  }
  const originalSky=sky.material;
  // Keep this grade local to the film, including when the classic sky is selected.
  if(!originalSky.uniforms.sun && typeof horizon==='function'){
   sky.material=new T.ShaderMaterial();horizon();
  }else sky.material=originalSky.clone();
  sky.material.fragmentShader=sky.material.fragmentShader.replace('vec3(1.,.7,.55)','vec3(1.,.64,.73)');
  const u=sky.material.uniforms;
  state={originalSky,actor,model,joints,poses,head:model&&neck(model),time:performance.now(),pos:actor.position.clone(),rot:actor.rotation.clone(),visible:actor.visible,
   eye:camera.position.clone(),look:camera.quaternion.clone(),fov:camera.fov,near:camera.near,
   sun:u.sun?.value.clone(),dusk:u.dusk?.value,night:u.night?.value,hills:hills?.visible,
   color:dl.color.clone(),power:dl.intensity,fill:hemi?.color.clone(),locked:S.locked};
  if(hills)hills.visible=true;
  actor.visible=true;film.visible=true;marker.visible=false;armed=false;
  (model?.getObjectByName('pelvis')||actor).add(radio);radio.visible=true;camera.near=.055;
  S.vx=S.vz=S.jumpT=0;for(const k in WK.keys)WK.keys[k]=false;
  document.body.classList.add('inPeace');hud.style.display='block';
  audio.currentTime=0;audio.play().catch(()=>{});
 }
 function finish(){
  if(!state)return;
  const a=state;state=null;
  audio.pause();film.visible=false;film.add(radio);hud.style.display='none';document.body.classList.remove('inPeace');
  a.head?.restore();for(const [b,q] of a.poses)b.quaternion.copy(q);
  a.actor.position.copy(a.pos);a.actor.rotation.copy(a.rot);a.actor.visible=a.visible;
  camera.position.copy(a.eye);camera.quaternion.copy(a.look);camera.fov=a.fov;camera.near=a.near;camera.updateProjectionMatrix();
  sky.material.dispose();sky.material=a.originalSky;
  if(hills)hills.visible=a.hills;dl.color.copy(a.color);dl.intensity=a.power;if(hemi)hemi.color.copy(a.fill);
 }
 // Two-link arm reach. The elbow stays outboard while the hand moves between props.
 function reach(arm,fore,target,side,w){
  if(!fore||w<=0)return;
  const axis=target.clone().sub(arm.position),len=Math.min(.617,axis.length());axis.normalize();
  const elbow=V(side*.52,-1,-.28);elbow.addScaledVector(axis,-axis.dot(elbow)).normalize();
  const upper=axis.clone().multiplyScalar(len*.5).addScaledVector(elbow,Math.sqrt(.309**2-len*len*.25));
  const lower=axis.multiplyScalar(len).sub(upper).normalize(),down=V(0,-1,0);
  const q=new T.Quaternion().setFromUnitVectors(down,upper.normalize());
  arm.quaternion.slerp(q,w);fore.quaternion.slerp(q.invert().multiply(new T.Quaternion().setFromUnitVectors(down,lower)),w)
 }
 function run(t){
  if(t>=40){finish();return}
  const a=state,{actor,joints:b}=a,r=(i,j)=>ease(i,j,t),pulse=(i,j,k,l)=>r(i,j)-r(k,l);
  const sit=pulse(4.7,5.62,35.92,36.94),stretch=pulse(2.5,3.53,3.77,4.67),walk=1-r(1.8,2.6)+r(37.45,38.2);
  const slump=pulse(27.6,30.75,31.6,32.9),skyward=pulse(31.9,33,34.18,35);
  const stub=pulse(34.7,35.38,35.68,36.27),helmet=pulse(36.6,37.04,37.4,37.95);
  const puff=pulse(6.42,7.36,9.23,10.43),light=pulse(6.84,7.45,7.95,8.53);
  const relax=pulse(5.65,7.3,34.3,35.54),step=Math.sin(t*7.2)*walk;
  const tilt=-.16*stretch-.235*relax+.23*slump+.23*stub+.31*pulse(4.12,4.94,5,5.75)+.34*pulse(35.53,36.04,36.21,36.86);
  const turn=-2.03*(1-r(1.65,2.72))+1.51*r(37.36,38.05)+1.59*r(38.1,38.86);
  const hip=V(2.15*(1-r(0,2.25))+.88*r(37.52,38.75),.8-.245*sit+.035*Math.abs(step),1.65-.96*r(0,2.21)-.67*r(4.19,5.55)+.88*r(35.7,36.98)-1.88*r(38.44,40));
  actor.rotation.set(tilt,turn,.018*step,'YXZ');
  actor.position.copy(zone.position).add(hip).sub(V(0,.8,0).applyQuaternion(actor.quaternion));
  if(a.head)for(const o of a.head.lids)o.visible=t>28.12&&t<31.7;
  if(a.head)a.head.bone.rotation.set(.14-.13*relax+.34*slump-.28*skyward+.15*stub,.09*Math.sin(t*.36),.04*slump);
  for(const side of [-1,1]){
   const s=side<0?'L':'R',leg=b['leg'+s],shin=b['shin'+s],arm=b['arm'+s],fore=b['fore'+s];
   const swing=side*step;
   leg.rotation.set(-tilt-1.48*sit+.55*swing,-side*.17*relax,side*.085*sit,'YXZ');
   if(shin)shin.rotation.set(1.46*sit-(side>0?1.06:.84)*relax+walk*Math.max(0,-swing)*.62,-side*.13*relax,-side*.18*relax);
   arm.rotation.set(.42*-swing-.14*sit-2.7*stretch,0,side*(.09+.25*stretch));
   if(fore)fore.rotation.set(-.21-.88*sit-.6*stretch,0,0)
  }
  actor.updateMatrixWorld(true);
  const hand=V(.313,1.004,.32).lerp(V(.038,1.529,.165),puff);
  hand.lerp(actor.worldToLocal(tray.clone().add(zone.position).add(V(-.025,.079,-.028))),stub).lerp(V(.12,1.67,.11),helmet);
  reach(b.armR,b.foreR,hand,1,Math.max(sit,helmet));
  reach(b.armL,b.foreL,V(-.314,1.004,.32).lerp(V(-.014,1.479,.234),light),-1,sit);
  const prop=v=>actor.localToWorld(v).sub(zone.position);
  butt.visible=t>6.37&&t<35.64;ember.visible=butt.visible&&t>7.49;
  const dir=V(.28*(1-puff),-.36-.6*stub-.12*puff,.85-.57*stub).normalize();
  butt.position.copy(prop(hand)).addScaledVector(dir,.036);butt.quaternion.setFromUnitVectors(V(0,1,0),dir);
  ember.position.copy(butt.position).addScaledVector(dir,.044);
  flame.visible=t>7.42&&t<7.97;flame.scale.y=1.4+.36*Math.sin(45*t);
  lighter.visible=light>.5;lighter.position.copy(prop(V(-.314,1.004,.32).lerp(V(.038,1.44,.234),light)));
  flame.position.copy(lighter.position);flame.position.y+=.055;
  for(let i=0;i<smoke.length;i++){
   const o=smoke[i],age=t-9.6-i*.093,exhale=age>=0&&age<3.9,f=exhale?age/3.9:(t*.51+i/15)%1;
   o.visible=t>8&&t<35.6;
   o.position.copy(exhale?prop(V(0,1.53,.135)):ember.position);o.position.x+=f*(.43+.14*Math.sin(i));o.position.y+=f*.67;o.position.z+=f*(exhale?1.1:.1);
   o.scale.setScalar(.045+f*(exhale?.58:.19));o.material.opacity=(exhale?.225:.09)*(1-f)**2
  }
  birds.position.set(-57+3.59*t,8.7+1.1*Math.sin(t*.45),48);
  birds.children.forEach((o,i)=>o.rotation.z=.56*Math.sin(9*t+(i>>1)*3)*Math.sign(o.scale.x));
  const sunset=pulse(6,14,36.94,39.85),u=sky.material.uniforms;
  if(a.sun){u.sun.value.copy(a.sun).lerp(V(.096,.27-.227*r(12,27),1).normalize(),sunset);u.dusk.value=mix(a.dusk,1,sunset);u.night.value=a.night*(1-sunset)}
  dl.color.copy(a.color).lerp(new T.Color(0xff9956),sunset);dl.intensity=a.power*(1-.36*sunset);
  if(hemi)hemi.color.copy(a.fill).lerp(new T.Color(0xffc3b8),sunset);
  // Tracking shot, slow shoulder dolly, reaction close-up, return to walking.
  let eye,target,fov;
  if(t<12){
   eye=V(3.53,1.54,4.66).lerp(V(1.39,1.37,1.91),r(1,11));target=hip.clone().add(V(0,.265+.2*r(5,8),0));fov=44-9*r(5,10)
  }else if(t<27){
   const d=r(12,26);eye=V(.75,1.55,-2.71).lerp(V(.38,1.32,-1.37),d);target=V(.19,1.98,4.8).lerp(V(.12,1.76,5),d);fov=46-11*d
  }else if(t<34.8){
   eye=V(-1.06,1.49,1.55).lerp(V(-.65,1.21,1.15),r(27,34.8));target=V(0,1.222,-.042);fov=31
  }else{
   eye=V(1.19,1.4,1.58).lerp(V(2.56,1.8,3.9),r(35.46,38.9));target=hip.clone().add(V(.13,.245,0));fov=39
  }
  const back=r(38.65,40);
  camera.position.copy(eye.add(zone.position));camera.lookAt(target.add(zone.position));camera.position.lerp(a.eye,back);camera.quaternion.slerp(a.look,back);
  camera.fov=mix(fov+Math.max(0,1.23-camera.aspect)*31,a.fov,back);camera.updateProjectionMatrix();
  const line=captions.find(c=>t>=c[0]&&t<c[1]);const text=line?line[2]+'\n'+line[3]:'';
  if(cap.textContent!==text)cap.textContent=text;
  cap.style.opacity=line?pulse(line[0],line[0]+.2,line[1]-.35,line[1]):0;
  cap.style.fontSize=t>36?'70%':'100%';
  if(!audio.paused&&Math.abs(t-audio.currentTime)>.4)audio.currentTime=t;
 }
 hud.querySelector('button').onclick=finish;
 for(const type of ['keydown','mousemove','mousedown','wheel'])window.addEventListener(type,e=>{
  if(!state)return;e.stopImmediatePropagation();
  if(type==='keydown'&&['Escape','Enter','Space'].includes(e.code))finish()
 },true);
 document.addEventListener('pointerlockchange',()=>{if(state?.locked&&!document.pointerLockElement)finish()});
 // Prime the soundtrack on a user gesture so touch browsers can play it on entry.
 function unlock(){
  if(state||!audio.paused)return;
  audio.play().then(()=>{if(!state){audio.pause();audio.currentTime=0}window.removeEventListener('pointerdown',unlock,true);window.removeEventListener('keydown',unlock,true)}).catch(()=>{});
 }
 window.addEventListener('pointerdown',unlock,true);window.addEventListener('keydown',unlock,true);
 const step=WK.step;
 WK.step=function(dt){
  const now=performance.now()*.001;
  if(!state)step.call(this,dt);
  const d=Math.hypot(S.x-X-marker.position.x,S.z-Z-marker.position.z);
  if(d>1.4)armed=true;
  marker.visible=armed&&!state;halo.material.opacity=.49+.19*Math.sin(3*now);
  if(d<23||state){leaves.rotation.z=.012*Math.sin(now*1.7);grass.rotation.z=.008*Math.sin(now*3.3)}
  if(!state&&armed&&d<.86&&S.grounded&&!S.scr&&!S.pop&&!S.sd&&!S.slide&&!S.climb&&!S.zip)start();
  if(state)run((performance.now()-state.time)/1000)
 };
})();
