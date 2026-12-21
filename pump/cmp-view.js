(()=>{
 const T=THREE,canvas=document.querySelector('canvas'),world=new T.Scene(),cam=new T.PerspectiveCamera(27,1,.08,120);
 const r=new T.WebGLRenderer({canvas,antialias:true});
 r.outputEncoding=T.sRGBEncoding;r.setPixelRatio(Math.min(devicePixelRatio,2));
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const studio=new T.Scene();studio.background=new T.Color(0x434b56);
 for(const [x,y,z,w,h,intensity] of [[0,8,1,11,4,2.4],[-8,4,-3,5,8,2],[6,3,-5,3,6,1.8],[2,4,7,9,2,1.3]]){
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(intensity,intensity,intensity)}));
  panel.position.set(x,y,z);panel.lookAt(0,0,0);studio.add(panel);
 }
 const pm=new T.PMREMGenerator(r);world.environment=pm.fromScene(studio,.04).texture;pm.dispose();
 world.background=new T.Color(0xdce5ed).convertSRGBToLinear();
 const sun=new T.DirectionalLight(0xfff6e8,.82);sun.position.set(4,9,4);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.2,far:19});
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.004;sun.shadow.bias=-.00016;
 const rim=new T.DirectionalLight(0xe0efff,.72);rim.position.set(-4,5,-6);
 world.add(sun,rim,new T.HemisphereLight(0xf5faff,0x8195a8,.35));
 const floor=new T.Mesh(new T.PlaneGeometry(150,150),new T.MeshStandardMaterial({color:0x697884,roughness:.94,envMapIntensity:.18}));
 floor.receiveShadow=true;floor.rotation.x=-Math.PI/2;world.add(floor);
 const shade=document.createElement('canvas');shade.width=512;shade.height=256;
 const ctx=shade.getContext('2d');ctx.filter='blur(16px)';ctx.fillStyle='rgba(12,22,41,.56)';ctx.fillRect(51,53,410,150);
 const contact=new T.Mesh(new T.PlaneGeometry(10,4.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));
 contact.rotation.x=-Math.PI/2;contact.position.y=.004;world.add(contact);
 const pump=window.pumpStudy=Triplex.cmp1600();world.add(pump.root);
 let yaw,pitch,zoom,drag,selected;
 function render(){
  const dist=Math.max(15.8,22.4/cam.aspect)/zoom;
  cam.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw);cam.position.y+=1.60;cam.lookAt(0,1.60,0);
  world.fog=new T.Fog(world.background,dist+4,dist+19);
  cam.far=dist+100;cam.updateProjectionMatrix();r.render(world,cam);
 }
 function resize(){cam.aspect=innerWidth/innerHeight;r.setSize(innerWidth,innerHeight,false);render()}
 const views={overview:[.74,.267,1],drive:[0,.075,.99],front:[Math.PI/2,.15,.98],rear:[-2.19,.34,1],top:[0,1.57,1]};
 const buttons=document.querySelectorAll('button');
 for(const b of buttons)b.onclick=()=>{
  [yaw,pitch,zoom]=views[b.dataset.view];buttons.forEach(q=>q.classList.toggle('active',b===q));render();
 };
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{
  if(!drag)return;
  yaw=drag[2]-(e.clientX-drag[0])*.008;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.007,.025,1.57);
  buttons.forEach(q=>q.classList.remove('active'));render();
 };
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  if(!drag)return;
  const click=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5;drag=null;if(!click)return;
  const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);
  const hit=ray.intersectObject(pump.root,true)[0];
  if(selected)selected.group.traverse(o=>{if(o.original){o.material.dispose();o.material=o.original;delete o.original}});
  selected=pump.parts.find(p=>p.id===hit?.object.userData.part);
  if(selected)selected.group.traverse(o=>{if(o.isMesh){o.original=o.material;o.material=o.material.clone();o.material.emissive.setRGB(.015,.22,.27)}});
  document.getElementById('name').textContent=selected?selected.section+' / '+selected.title:'Drag to rotate · Scroll to zoom · Select a part';render();
 };
 canvas.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.6,Math.max(2.48,2/cam.aspect));render()};
 window.onresize=resize;buttons[0].click();resize();
})();
