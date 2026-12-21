(()=>{
 const T=THREE,$=id=>document.getElementById(id),canvas=$('model'),r=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.05,130);
 r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.outputEncoding=T.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const m=window.dwStudy=Drawworks.build();scene.add(m.root);
 scene.background=new T.Color(0xdbe8ef).convertSRGBToLinear();
 const main=new T.DirectionalLight(0xfff6ec,1.27),rim=new T.DirectionalLight(0xe1eeff,.83);
 main.position.set(5,10,6);rim.position.set(-5,5,-4);main.castShadow=true;main.shadow.mapSize.set(2048,2048);
 Object.assign(main.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24});main.shadow.normalBias=.005;
 scene.add(main,rim,new T.HemisphereLight(0xfafcff,0x89999d,.77));
 const floor=new T.Mesh(new T.PlaneGeometry(180,180),new T.MeshStandardMaterial({color:0x566573,roughness:.88}));
 floor.rotation.x=-Math.PI/2;floor.position.y=-.01;floor.receiveShadow=true;scene.add(floor);
 const grid=new T.GridHelper(90,60,0x384c5f,0x384c5f);grid.material.opacity=.16;grid.material.transparent=true;scene.add(grid);
 const shade=document.createElement('canvas');shade.width=512;shade.height=256;
 const ctx=shade.getContext('2d');ctx.filter='blur(18px)';ctx.fillStyle='rgba(9,26,47,.58)';ctx.fillRect(57,49,399,152);
 const ao=new T.Mesh(new T.PlaneGeometry(8,4.96),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));
 ao.rotation.x=-Math.PI/2;ao.position.set(0,.006,-.518);scene.add(ao);
 for(const z of [-2.49,1.62]){
  const stripe=new T.Mesh(new T.BoxGeometry(15,.01,.048),new T.MeshStandardMaterial({color:0xe8aa18}));stripe.position.z=z;scene.add(stripe)
 }
 const presets={assembly:[.53,.39,0,1.14,-.48,2.57,4.1],drive:[-2.48,.56,0,1.17,-1,2.58,4.15],drum:[.21,.32,0,1.25,0,1.53,2.26],brakes:[.56,.52,1.08,1.27,0,2.15,3.48],gears:[-1.18,.39,-1.98,1.26,-.81,1.67,2.1],line:[.73,.23,.1,7.42,2.2,11.02,7.5],clear:[-.58,.48,0,1,-.45,2.57,4.22],explode:[.56,.51,0,1.39,0,4.04,5.38],hse:[.48,.48,0,1.16,-.41,2.72,4.1]};
 let yaw,pitch,zoom,mode,selected,drag;
 const sim=m.sim=Drawworks.motion(m);
 const cells=['Motion','Drum','Block height','DC motors','Disc brake','Eddy brake','Cooling'].map(name=>{
  const cell=document.createElement('div');cell.className='status';cell.innerHTML='<span>'+name+'</span><b></b>';
  $('readings').append(cell);return cell.lastChild;
 });
 for(const id of ['hoist','lower','stop','cycle'])$(id).onclick=()=>sim.order(id);
 $('estop').onclick=()=>sim.order(sim.locked?'reset':'emergency');
 $('rate').oninput=()=>{sim.rate=+$('rate').value;$('speed').textContent=sim.rate+'×'};
 $('flow').onchange=()=>{sim.flow=$('flow').checked;sim.changed=true};
 let last=0;
 function tick(now){
  sim.step((now-last)/1000);last=now;
  const dir=sim.v>0?'Hoisting':sim.v<0?'Lowering':'Stopped';
  const data=[sim.tripped?(sim.locked?'Crown trip':'Lower to clear'):sim.locked?'E-stop latched':dir,Math.round(Math.abs(sim.v)*60)+' rpm · layer '+sim.layer,sim.height.toFixed(2)+' m',sim.command>0?'Driving':sim.command<0?'Lowering':'Off',sim.main?(sim.v?'Applying':'Holding'):'Released',sim.aux?'Retarding':'Idle','Circulating'];
  cells.forEach((c,i)=>{if(c.textContent!==data[i])c.textContent=data[i]});
  for(const id of ['hoist','lower','cycle'])$(id).disabled=sim.locked||sim.contact&&id!=='lower'||mode==='explode'||mode==='hse';
  $('cycle').classList.toggle('active',sim.cycle);
  $('estop').disabled=sim.locked&&Math.abs(sim.v)>.0001;
  $('estop').textContent=sim.locked?(sim.tripped?'Reset trip':'Reset E-stop'):'Emergency stop';
  guide.paint();
  if(sim.v||sim.flow||sim.application>.001&&sim.application<.999||sim.changed)r.render(scene,cam);
  sim.changed=false;
  requestAnimationFrame(tick);
 }
 const target=new T.Vector3();
 function pose(){
  const a=presets[mode],rad=Math.max(a[5],a[6]/cam.aspect)/Math.tan(cam.fov*Math.PI/360)/zoom;
  cam.position.setFromSphericalCoords(rad,Math.PI/2-pitch,yaw).add(target);cam.lookAt(target);
  scene.fog=new T.Fog(scene.background,rad+4,rad+17);r.render(scene,cam)
 }
 function reset(){
  const a=presets[mode];yaw=a[0];pitch=a[1];zoom=1;target.set(...a.slice(2,5));pose()
 }
 function change(next){
  mode=next;
  if(mode==='explode'||mode==='hse'){sim.order('stop');sim.hold()}
  for(const p of m.parts){
   p.group.visible=p.section!=='Rope path'||mode==='line'||p.id==='wire'||p.id==='fast'&&['assembly','drum','clear'].includes(mode);
   if(mode==='gears')p.group.visible=['input','intermediate','output','gearbearing','drivegear','drivengear','coupling'].includes(p.id);
   if(mode==='brakes')p.group.visible=['discs','clamps','rotor','field','aux','cool','bearings','shaft'].includes(p.id);
   if(mode==='drum')p.group.visible=['drum','shaft','bearings','wire','fast','discs','saver'].includes(p.id);
   if(mode==='drive'&&p.id==='guards')p.group.visible=false;
   if(mode==='hse'&&p.section==='Rope path')p.group.visible=['wire','fast'].includes(p.id);
   if(p.id!=='rolling')p.group.position.fromArray(p.offset).multiplyScalar(mode==='explode'?1:0);
  }
  for(const g of m.skins)g.visible=mode!=='gears'&&mode!=='brakes';
  for(const b of document.querySelectorAll('[data-view]'))b.classList.toggle('active',b.dataset.view===mode);
  guide.view(mode);reset()
 }
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>change(b.dataset.view));
 function resize(){cam.aspect=canvas.clientWidth/canvas.clientHeight;r.setSize(canvas.clientWidth,canvas.clientHeight,false);cam.updateProjectionMatrix();pose()}
 const guide=Drawworks.inspector(m,cam,canvas,change);
 change('assembly');resize();requestAnimationFrame(tick);new ResizeObserver(resize).observe($('stage'));
 function scale(f){zoom=T.MathUtils.clamp(zoom*f,.58,4.5);pose()}
 $('plus').onclick=()=>scale(1.22);$('minus').onclick=()=>scale(.82);$('reset').onclick=reset;
 canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{if(drag){yaw=drag[2]-(e.clientX-drag[0])*.007;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.007,.024,1.562);pose()}};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<5)guide.pick(e);drag=null};
})();
