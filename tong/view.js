(()=>{
 const T=THREE,{V,group,mesh,box,cyl,rod,fit,hose,eye,cathead,steel,iron,blue,red,gold,black}=TongKit;
 const $=id=>document.getElementById(id),canvas=$('model'),scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.03,100);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));renderer.outputEncoding=T.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const sun=new T.DirectionalLight(0xfff6e4,1.5);sun.position.set(4,8,4);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.004;
 scene.add(sun,new T.HemisphereLight(0xffffff,0xacb9c7,1.3));
 const layout=tongStroke.layout;
 const demo=group(scene),sample=group(scene);
 const open=TongKit.lever(sample,1);
 open.pivot.rotation.y=-1.58;
 open.latchPivot.rotation.y=1.28;
 sample.visible=false;
 const base=group(demo);
 box(base,0x637586,0,-.09,-3.86,9.2,.18,11.4);
 for(const x of [-4.36,4.36])box(base,gold,x,.004,-3.86,.063,.008,11.04);
 for(const z of [-9.38,1.66])box(base,gold,0,.004,z,8.75,.008,.063);
 for(let i=-3;i<=3;i++)box(base,iron,i*1.3,.002,-3.86,.009,.005,11.4);
 for(let i=-4;i<=0;i++)box(base,iron,0,.002,i*2,9.2,.005,.009);
 const works=Drawworks.build(true);
 works.root.name='Drawworks';
 works.root.position.set(0,0,layout.z);works.root.scale.setScalar(.76);
 Drawworks.drumLine(works.frame,works.Y,true)(36);
 demo.add(works.root);
 sun.shadow.camera.left=sun.shadow.camera.bottom=-10;
 sun.shadow.camera.top=sun.shadow.camera.right=10;
 sun.shadow.camera.updateProjectionMatrix();
 const rotary=group(base,0,0,0,'Rotary table');
 for(const [y,r,c] of [[.045,.91,iron],[.104,.78,steel],[.139,.61,black],[.168,.47,iron],[.191,.28,steel]])cyl(rotary,c,0,y,0,r,.05,'y',64);
 for(let i=0;i<20;i++)cyl(rotary,steel,.71*Math.sin(i*.31416),.14,.71*Math.cos(i*.31416),.024,.022,'y',6);
 const upper=group(demo,0,1.26,0,'Upper tool joint'),lower=group(demo,0,1.26,0,'Lower tool joint');
 for(const p of [upper,lower]){
  const s=p===upper?1:-1;
  cyl(p,iron,0,s*.238,0,.154,.468,'y',48);cyl(p,steel,0,s*.036,0,.155,.05,'y',48);
  cyl(p,0x576875,0,s*(s>0?1.75:.72),0,.106,s>0?2.65:.64);
  box(p,gold,0,s*.087,.155,.023,.153,.006);
  box(p,gold,.154,s*.087,0,.006,.153,.023);
 }
 const notes={
 'Jaw dies':'Five replaceable inserts grip the pipe in this large-jaw example. The short jaw carries two. The long, latch and lug jaws each carry one.',
 'Diamond teeth':'The raised steel teeth grip the tool joint. Zoom in to see the diamond pattern. Tooth spacing is illustrative.',
 'Die retainers':'Each insert has upper and lower retaining pins secured by cotters. Look for missing or damaged hardware.',
 'Green handholds':'The green grips on the lug jaw and hanger mark hand positions for handling. Release them and stand clear before the pull.',
 'Pinch points':'Black and yellow stripes flag moving interfaces. Keep fingers clear of the jaws, hinge gaps and latch.',
 'Lug jaw':'The swinging lug jaw carries the outer green grip and one die in this example.',
 'Short jaw':'Two inserts sit in separate slots along the inner face.',
 'Long jaw':'This jaw carries a single insert and links to the latch jaw.',
 'Latch jaw':'This hinged jaw brings the spring latch toward the lug.',
 'Spring latch':'The latch engages the lug. Keep hands away from the closing gap.',
 'Drawworks':'The two hydraulic catheads flank the drawworks. The main drum carries the drilling line. Each tong has a separate pull line.',
 'Active tong':'The red tong grips the upper tool joint. Pulling its lever turns the upper pipe. The yellow witness marks show the rotation.',
 'Backup tong':'The blue tong holds the lower joint. Its restraint transfers the opposing load to the anchored post.',
 'Hydraulic cathead':'The cylinder moves the lower sheave. Two rope spans lengthen inside the frame as the free end pulls the lever.',
 'Pull line':'Only the active pull line tightens. The other hangs slack. At 90° the entire line force acts perpendicular to the arm.',
 'Load cell':'The inline sensor measures tension. This study calculates torque from tension, lever length and angle.',
 'Backup post':'The lower tong loads its fixed restraint. This post is separate from the overhead support.',
 'Suspension':'The hanger supports the tong weight. The full rig shows the upper sheaves and counterweights.',
 'Tool joint':'The threaded connection is between the two sets of jaws. The lower pipe stays still throughout the stroke.',
 'Line of fire':'Orange highlights the pull and reaction paths and the swept sector. This overlay does not define a safe distance.'
 };
 const sampleParts=new Set();
 sample.traverse(o=>{if(notes[o.name])sampleParts.add(o.name)});
 for(const name in notes)$('parts').add(new Option(name,name));
 function describe(name){$('parts').value=name;$('guide').textContent=notes[name]}
 $('parts').onchange=()=>describe($('parts').value);
 function buildTong(side){
  const root=group(demo),head=cathead(demo,layout.x*side,layout.z);
  head.base.rotation.y=-side*layout.finish;
  const post=group(demo,layout.postX*side,0,layout.postZ,'Backup post');
  box(post,iron,0,.04,0,.44,.08,.48);box(post,iron,0,.59,0,.17,1.06,.17);
  box(post,gold,0,1.15,0,.2,.08,.2);eye(post,0,1.06,.119,.059);
  for(const a of [-1,1])for(const b of [-1,1])cyl(post,steel,a*.155,.09,b*.174,.026,.035,'y',6);
  const {pivot,latchPivot,painted}=TongKit.lever(root,side);
  const support=cyl(demo,black,0,0,0,.009,1);
  support.name='Suspension';
  const pull=group(demo,0,0,0,'Pull line'),cell=group(demo,0,0,0,'Load cell');
  const cable=cyl(pull,black,0,0,0,.014,1),rest=cyl(post,black,0,0,0,.017,1);
  for(const s of [-1,1])cyl(cell,steel,0,.103*s,0,.029,.088);
  cyl(cell,iron,0,0,0,.046,.153);cyl(cell,gold,0,0,0,.048,.069);
  const tail=cyl(pull,black,0,0,0,.014,1);
  const ferrule=cyl(pull,steel,0,0,0,.026,.11);
  const halo=mesh(demo,new T.CylinderGeometry(.054,.054,1,12),gold);
  halo.material=new T.MeshBasicMaterial({color:0xff6700,transparent:true,opacity:.52,depthWrite:false});
  const tint=new T.MeshStandardMaterial({color:new T.Color(red).convertSRGBToLinear(),roughness:.34,metalness:.24});
  painted.forEach(o=>o.material=tint);
  function update(active,q){
   const height=active?1.46:1.06;
   root.name=active?'Active tong':'Backup tong';
   tint.color.setHex(active?red:blue).convertSRGBToLinear();
   root.position.set(side*.46*(1-q.approach),height,0);
   root.rotation.y=-side*(active?q.angle:layout.finish);
   pivot.rotation.y=-1.67*(1-q.grip);
   latchPivot.rotation.y=1.45*(1-q.grip);
   root.position.applyQuaternion(root.quaternion);
   const point=(x,y,z)=>V(side*x,y,z).applyQuaternion(root.quaternion).add(root.position);
   fit(support,point(.41,.51,0),V(side*2.13,14.51,1.835));
   const end=point(layout.arm,0,0);
   const start=V(side*layout.x,1.46,layout.z);
   const anchor=V(side*layout.postX,1.06,layout.postZ+.119);
   const lug=end.clone().lerp(start,.102/end.distanceTo(start));
   head.stroke(active?q.stroke:0);head.needle.rotation.z=1.9-(active?q.force:0)*.095;
   // Keep the idle pull line connected with visible sag. Only the backup post reacts.
   const mid=start.clone().lerp(lug,.5);
   mid.y-=active?.18*(1-q.take+q.release):.47;
   fit(cable,start,mid);fit(tail,mid,lug);
   cell.position.copy(start).lerp(mid,.68);cell.quaternion.copy(cable.quaternion);
   ferrule.position.copy(lug).lerp(mid,.04);ferrule.quaternion.copy(tail.quaternion);
   rest.visible=!active;
   fit(rest,anchor.clone().sub(post.position),end.clone().sub(post.position));
   fit(halo,active?start:anchor,end);halo.visible=$('hazard').checked;
  }
  return {update,head}
 }
 const pair=[buildTong(-1),buildTong(1)];
 const sweep=new T.Mesh(new T.RingGeometry(.3,1.74,48,1,-.09,.41),new T.MeshBasicMaterial({color:0xff7400,transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false}));
 sweep.rotation.x=-Math.PI/2;sweep.position.y=.176;demo.add(sweep);
 let side=-1,time=0,running=false,view='rig',yaw,pitch,distance,target,drag;
 const cams={dies:[-1.48,.65,1.97,-.16,.045,-.065],rig:[.055,.79,15.9,0,1.04,-2.95],plan:[0,1.565,18.9,0,0,-3.95],pull:[.43,.4,3.55,layout.x,.93,layout.z],jaw:[.31,.46,2.67,0,1.35,0]};
 function render(){
  cam.position.setFromSphericalCoords(distance,Math.PI/2-pitch,yaw).add(target);cam.lookAt(target);renderer.render(scene,cam)
 }
 function camera(id){
  const dies=id==='dies';
  if(dies!==sample.visible){
   sample.visible=dies;demo.visible=!dies;
   $('connection').hidden=dies;
   $('dieGuide').hidden=!dies;
   $('colorKey').hidden=!dies;
   $('strokeKey').hidden=dies;
   running=false;
   for(const option of $('parts').options){
    option.hidden=option.disabled=dies&&!sampleParts.has(option.value)
   }
   describe(dies?'Jaw dies':'Active tong');
   show()
  }
  view=id;const [a,b,d,x,y,z]=cams[id];yaw=id==='pull'?a*side:a;pitch=b;distance=d*Math.max(1,1.34/cam.aspect);target=V(id==='dies'?x:x*side,y,z);
  for(const el of document.querySelectorAll('[data-view]'))el.classList.toggle('on',el.dataset.view===view);
  render()
 }
 function resize(){cam.aspect=canvas.clientWidth/canvas.clientHeight;renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);camera(view)}
 new ResizeObserver(resize).observe($('stage'));
 for(const el of document.querySelectorAll('[data-view]'))el.onclick=()=>camera(el.dataset.view);
 const captions=[['01 / Position','The upper tong approaches the joint. The blue tong lines up below the connection.'],['02 / Grip','The jaws close around opposite sides of the connection.'],['03 / Take up','The active line straightens. The anchored blue tong resists rotation.'],['04 / Make up','The upper joint turns clockwise viewed from above. Watch the yellow marks separate.'],['04 / Break out','Torque peaks as the connection breaks free, then drops as the upper joint turns.'],['05 / Unload','Line tension drops. The jaws remain engaged at the end of this short stroke.']];
 for(let i=0;i<=6;i++){
  const a=Math.PI*i/6;$('ticks').innerHTML+='<text text-anchor="middle" x="'+(150-90*Math.cos(a))+'" y="'+(119-90*Math.sin(a))+'">'+i*10+'</text>'
 }
 function show(){
  const q=tongStroke(time,side);
  pair[0].update(side<0,q);pair[1].update(side>0,q);
  upper.rotation.y=side*.18*q.progress;sweep.visible=$('hazard').checked;sweep.rotation.z=side<0?Math.PI+layout.finish:-.22-layout.finish;
  $('number').textContent=q.torque.toFixed(1);$('force').textContent=q.force.toFixed(1)+' kN';
  $('angle').textContent=time<.28?'—':(q.included*180/Math.PI).toFixed(1)+'°';
  $('meter').setAttribute('stroke-dasharray',q.torque/60*361.28+' 362');
  const stage=time<.16?0:time<.28?1:time<.41?2:time<.8?(side<0?3:4):5;
  [$('phase').textContent,$('caption').textContent]=captions[stage];
  $('time').value=Math.round(time*1000);$('play').textContent=running?'Ⅱ Pause':time>=1?'↻ Replay':'▶ Play stroke';
  render()
 }
 function reset(s){running=false;side=s;time=0;$('make').classList.toggle('on',side<0);$('breakout').classList.toggle('on',side>0);camera(view);show()}
 $('make').onclick=()=>reset(-1);$('breakout').onclick=()=>reset(1);$('reset').onclick=()=>reset(side);
 $('time').oninput=()=>{running=false;time=+$('time').value/1000;show()};
 $('hazard').onchange=()=>{describe($('hazard').checked?'Line of fire':'Active tong');show()};
 let last,frame;
 function tick(now){if(!running)return;time=Math.min(1,time+Math.min(200,now-last)/9000);last=now;if(time>=1)running=false;show();if(running)frame=requestAnimationFrame(tick)}
 $('play').onclick=()=>{cancelAnimationFrame(frame);if(time>=1)time=0;running=!running;last=performance.now();show();if(running)frame=requestAnimationFrame(tick)};
 canvas.onwheel=e=>{e.preventDefault();distance=T.MathUtils.clamp(distance*Math.exp(e.deltaY*.001),view==='dies'?.65:1.3,24);render()};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{if(drag){yaw=drag[2]-(e.clientX-drag[0])*.008;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.008,.02,1.565);render()}};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){
   const ray=new T.Raycaster(),b=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam);
   const hits=[];scene.traverseVisible(o=>{if(o.isMesh&&!o.material.transparent)hits.push(o)});
   for(let o=ray.intersectObjects(hits)[0]?.object;o;o=o.parent){
    if(o.name.includes('tool joint')){describe('Tool joint');break}
    if(notes[o.name]){describe(o.name);break}
   }
  }drag=null
 };
 describe('Active tong');resize();reset(-1);
})();
