(function(){
  'use strict';
  const T=THREE, $=id=>document.getElementById(id);
  const unit=new URLSearchParams(location.search).get('unit')==='2' ? 2 : 1;
  $('unit').textContent='Unit '+unit;
  document.title='Cameron CMP-1600 '+unit+' | Rig HSE';

  const canvas=$('model'), scene=new T.Scene(), camera=new T.PerspectiveCamera(35,1,.05,90);
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.outputEncoding=T.sRGBEncoding;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  scene.background=new T.Color(0xd7e2e8);
  scene.fog=new T.Fog(0xd7e2e8,18,42);
  const key=new T.DirectionalLight(0xfff8ec,1.15);
  key.position.set(4,10,5);
  key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:25});
  key.shadow.normalBias=.012;
  key.shadow.bias=-.0002;
  const rim=new T.DirectionalLight(0xe1f3ff,.92);
  rim.position.set(-6,5,-4);
  scene.add(key,rim,new T.HemisphereLight(0xf5fbff,0xa2b3bc,.83));

  // The bay markings and contact shading stay fixed under the vibrating skid.
  const floor=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshStandardMaterial({color:new T.Color(0x818f98).convertSRGBToLinear(),roughness:.97}));
  floor.rotation.x=-Math.PI/2;
  floor.position.y=-.03;
  floor.receiveShadow=true;
  scene.add(floor);
  const joints=new T.GridHelper(90,30,0x546c78,0x546c78);
  joints.material.transparent=true;
  joints.material.opacity=.3;
  joints.position.set(1.5,-.026,0);
  scene.add(joints);
  const shade=document.createElement('canvas');
  shade.width=512; shade.height=256;
  const ctx=shade.getContext('2d');
  ctx.filter='blur(19px)';
  ctx.fillStyle='rgba(12,31,44,.55)';
  ctx.fillRect(55,53,402,150);
  const shadow=new T.Mesh(new T.PlaneGeometry(10,5.2),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(shade),transparent:true,depthWrite:false
  }));
  shadow.rotation.x=-Math.PI/2;
  shadow.position.set(.1,-.018,0);
  scene.add(shadow);
  for(const z of [-2.65,2.65]){
    const stripe=new T.Mesh(new T.PlaneGeometry(42,.07),new T.MeshStandardMaterial({color:new T.Color(0xc59a39).convertSRGBToLinear(),roughness:.95}));
    stripe.rotation.x=-Math.PI/2;
    stripe.position.set(0,-.02,z);
    stripe.receiveShadow=true;
    scene.add(stripe);
  }

  // Fixed tank-bay perimeter, beyond the skid and the exploded assemblies.
  const railPaint=new T.MeshStandardMaterial({color:0xe5a624,roughness:.54});
  const steel=new T.MeshStandardMaterial({color:0x445465,roughness:.72});
  function beam(x,y,z,w,h,d,mat){
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);scene.add(o);
  }
  for(const z of [-7,7]){
    for(const x of [-12,-9,-6,-3,0,3,6,9,12])beam(x,.58,z,.064,1.16,.064,railPaint);
    for(const y of [.57,1.13])beam(0,y,z,24,.065,.065,railPaint);
    beam(0,.092,z,24,.18,.105,steel);
  }
  const pump=window.pumpStudy=Triplex.create(false);
  const exterior=Triplex.cmp1600();
  scene.add(pump.root,exterior.root);
  const outside=new Map(exterior.parts.map(p=>[p.id,p]));
  const wheel=outside.get('drive').group;
  const hub=new T.Vector3(-1.66,1.637,0);
  const tint=new Map();
  function selectExterior(id){
    for(const part of exterior.parts)part.group.traverse(o=>{
      if(!o.isMesh)return;
      if(!o.original)o.original=o.material;
      if(part.id!==id){o.material=o.original;return}
      if(!tint.has(o.original)){
        const mat=o.original.clone();mat.emissive.setRGB(.015,.22,.27);tint.set(o.original,mat);
      }
      o.material=tint.get(o.original);
    });
  }
  let yaw,pitch,zoom,mode;
  const center=new T.Vector3(.2,1.65,0);
  function pose(){
    const fit=Math.max(2.98,5.08/camera.aspect)/Math.tan(camera.fov*Math.PI/360);
    const r=fit*(mode==='exploded'?1.35:1)/zoom;
    scene.fog.near=r+7;
    scene.fog.far=r+31;
    camera.far=scene.fog.far+10;
    camera.updateProjectionMatrix();
    camera.position.setFromSphericalCoords(r,Math.PI/2-pitch,yaw).add(center);
    camera.lookAt(center);
  }
  function reset(){
    center.set(.2,1.65,0);
    yaw=Math.atan2(4.8,10);
    pitch=Math.atan2(3.35,Math.hypot(4.8,10));
    zoom=1;
    if(mode==='assembled'){yaw=.74;pitch=.267;zoom=.79;center.set(0,1.6,0)}
    pose();
  }
  function resize(){
    const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    pose();
  }
  reset();
  resize();
  new ResizeObserver(resize).observe($('stage'));
  function scale(factor){
    zoom=T.MathUtils.clamp(zoom*factor,.65,4);
    pose();
  }
  $('plus').onclick=()=>scale(1.2);
  $('minus').onclick=()=>scale(1/1.2);
  $('reset').onclick=reset;
  canvas.onwheel=e=>{
    e.preventDefault();
    scale(Math.exp(-T.MathUtils.clamp(e.deltaY*(e.deltaMode?16:1),-160,160)*.0015));
  };

  const groups=new Map(), list=$('parts');
  for(const part of pump.parts){
    if(!groups.has(part.section)){
      const group=document.createElement('optgroup');
      group.label=part.section;
      groups.set(part.section,group);
      list.append(group);
    }
    groups.get(part.section).append(new Option(part.title,part.id));
  }
  function inspect(id){
    const inside=pump.parts.find(p=>p.id===id);
    const shell=mode==='assembled'&&outside.get(id);
    const part=shell?{...inside,title:shell.title,location:shell.section}:inside;
    selectExterior(shell?part.id:null);
    if(shell&&id==='drive')part.description='The rotating wheel is visible through the protective grille.';
    if(shell&&id==='motor')part.location='Rear of the integrated skid';
    list.value=part?part.id:'';
    pump.select(part?part.id:null);
    $('title').textContent=part?part.title:'Single-acting triplex pump';
    $('location').textContent=part?part.location:'Power end to fluid end';
    $('description').textContent=part?part.description:
      'One crankshaft drives three pistons spaced 120° apart in the cycle. Each piston draws in mud on one stroke and delivers it to the shared discharge manifold on the next.';
  }
  list.onchange=()=>{
    const part=pump.parts.find(p=>p.id===list.value);
    if(!part){inspect(null);reset();return}
    if(mode!=='exploded'&&mode!=='transparent'){
      if(/^(rod|cross|pony|drive|gear|crank)/.test(part.id))changeView('power');
      else if(/^(liner|piston|Suction|Discharge)/.test(part.id))changeView('fluid');
      else if(part.id==='oil')changeView('cutaway');
      else changeView(outside.has(part.id)?'assembled':'cutaway');
    }
    inspect(part.id);
    pump.root.updateMatrixWorld(true);
    const bb=new T.Box3().setFromObject(part.group);
    bb.getCenter(center);
    const size=bb.getSize(new T.Vector3()).length();
    zoom=T.MathUtils.clamp(6.2/(size+1),.95,2.55);
    if(/^(rod|cross|pony|crank)/.test(part.id)){pitch=1.12;yaw=.05}
    if(/^(piston|liner|Suction|Discharge)/.test(part.id)){pitch=.77;yaw=.39}
    if(/^(suction|inlet|relief)/.test(part.id))yaw=2.93;
    pose();
  };
  const views=document.querySelectorAll('[data-mode]');
  function changeView(next){
    mode=next;
    exterior.root.visible=mode==='assembled';pump.root.visible=!exterior.root.visible;
    inspect(null);
    reset();
    if(mode==='power'){center.set(-1.47,1.38,0);zoom=1.51;pitch=.94;yaw=.16}
    if(mode==='fluid'){center.set(2.14,1.89,0);zoom=1.55;pitch=.51;yaw=.44}
    if(mode==='cutaway'){pitch=.59;yaw=.23}
    pump.setMode(mode);
    for(const button of views)button.setAttribute('aria-pressed',button.dataset.mode===mode);
    pose();
  }
  for(const button of views)button.onclick=()=>changeView(button.dataset.mode);
  changeView('assembled');
  inspect(null);

  const ray=new T.Raycaster();
  function pick(e){
    const bounds=canvas.getBoundingClientRect();
    ray.setFromCamera({x:2*(e.clientX-bounds.left)/bounds.width-1,y:1-2*(e.clientY-bounds.top)/bounds.height},camera);
    const candidates=[];
    (exterior.root.visible?exterior.root:pump.root).traverseVisible(o=>{
      if(o.isMesh && o.userData.part && o.material.visible && o.material.opacity>.03)candidates.push(o);
    });
    const hits=ray.intersectObjects(candidates,false);
    const hit=hits.find(h=>h.object.material.opacity>.5)||hits[0];
    inspect(hit?hit.object.userData.part:null);
    if(hit)$('inspect').scrollIntoView({block:'nearest'});
  }
  const pointers=new Map();
  let tap=null;
  function gap(){
    const [a,b]=pointers.values();
    return Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY));
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
    tap=pointers.size===1?e:null;
  };
  canvas.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);
    if(!prev)return;
    if(pointers.size>1){
      const before=gap();
      pointers.set(e.pointerId,e);
      scale(gap()/before);
      return;
    }
    if(tap && Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)<5)return;
    tap=null;
    yaw-=(e.clientX-prev.clientX)*.008;
    pitch=T.MathUtils.clamp(pitch+(e.clientY-prev.clientY)*.008,.02,1.54);
    pointers.set(e.pointerId,e);
    pose();
  };
  canvas.onpointerup=e=>{
    if(tap && e.pointerId===tap.pointerId)pick(e);
    pointers.delete(e.pointerId);
    tap=null;
  };
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{
    pointers.delete(e.pointerId);
    tap=null;
  };

  let running=true, angle=0, previous=performance.now();
  const rpm=$('rpm'), speed=$('speed'), vibration=$('vibration'), start=$('start');
  function controls(){
    $('rpmValue').value=rpm.value;
    $('speedValue').value=Number(speed.value).toFixed(1)+'×';
    start.textContent=running?'Stop pump':'Start pump';
    start.classList.toggle('running',running);
    $('state').textContent=running?'Running':'Stopped';
    $('state').classList.toggle('paused',!running);
  }
  rpm.oninput=speed.oninput=controls;
  start.onclick=()=>{running=!running;controls()};
  controls();
  const labels=document.querySelectorAll('#cylinders b');
  function render(now){
    const dt=Math.min(.1,Math.max(0,(now-previous)/1000));
    previous=now;
    if(running)angle+=dt*rpm.valueAsNumber*speed.valueAsNumber*Math.PI/30;
    pump.update(angle,vibration.checked,running);
    if(exterior.root.visible){
      exterior.frame.position.y=pump.frame.position.y;
      wheel.rotation.z=angle;
      wheel.position.copy(hub).applyQuaternion(wheel.quaternion).negate().add(hub);
    }
    labels.forEach((label,i)=>{
      const phase=pump.strokes[i];
      if(label.dataset.phase!==phase)label.textContent=label.dataset.phase=phase;
    });
    renderer.render(scene,camera);
    requestAnimationFrame(render);
  }
  render(previous);
})();

