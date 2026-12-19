// Viewer for the isolated teaching model. Never mutates the rig scene.
(() => {
  const $=id=>document.getElementById(id), T=THREE, canvas=$('model'), stage=$('stage');
  let renderer;
  try {renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}
  catch(error){$('issue').hidden=false;return}
  renderer.outputEncoding=T.sRGBEncoding;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new T.Scene(), cam=new T.OrthographicCamera(-5,5,5,-5,.05,80);
  const color=n=>new T.Color(n).convertSRGBToLinear();
  const model=createRamStudy(scene);
  const mats=new Set(model.parts.map(o=>o.material));
  for(const m of mats)if(m.color)m.color.convertSRGBToLinear();
  scene.add(new T.HemisphereLight(color(0xf7fbff),color(0xb5a799),1.02));
  for(const [c,i,x,y,z] of [[0xfff3e6,1.62,-5,8,5],[0xd1e1ff,.87,6,2,4],[0xffffff,1.67,3,5,-5]]){
    const light=new T.DirectionalLight(color(c),i);light.position.set(x,y,z);scene.add(light);
  }
  const modes={
    outside:['Exterior','Single ram assembly','Follow the central bore between the two flanges. The red bonnets on either side carry the hydraulic operators. Rotate the model to examine the hoses, fasteners and lock screws.'],
    section:['Cutaway','Inside the ram cavity','The piston rods bring two opposing blocks toward the pipe. The front packers meet around the pipe and the top seals contact the body above the blocks.','Open','Closed'],
    flow:['Hydraulics','Piston travel','Watch the piston move as one chamber expands and the other contracts. Reverse the motion to swap supply and return. The colored paths are schematic.','Open','Closed'],
    lock:['Manual lock','Mechanical restraint','The ram stays closed while the wheel turns. Look for the threaded shaft approaching the back of the piston. Both locks are modeled, with the right side enlarged.','Retracted','Engaged'],
    service:['Maintenance','Bonnet and ram access','The bonnets slide outward on guides, exposing the ram blocks. The lifting eyes show how the blocks separate from the operators. Fasteners are omitted for clarity.','Together','Blocks lifted'],
    explode:['Exploded','Parts and fit','Trace the face packer, top seal, ram block, bonnet seal, piston and end cover. Spacing is exaggerated to reveal the interfaces.','Assembled','Separated'],
    faces:['Ram types','Compare sealing faces','Select a ram pair and compare the shape of its sealing face from above.','Apart','Together'],
    space:['Clearances','Side access','Compare the handwheel span with the bonnets together and extended. The line follows the equipment envelope. Additional tooling and personnel space are outside this illustration.','Together','Extended'],
    hse:['HSE inspection','Visual inspection exercise','Pick a component group to highlight it. These prompts are for hazard recognition. A visual check cannot establish pressure integrity or readiness.']
  };
  const types=[
    ['Pipe','A fixed semicircular recess fits a matching pipe outside diameter. The two halves leave a circular opening.'],
    ['Blind','Flat faces meet across an empty bore. The reference pipe is removed for this comparison.'],
    ['Variable','Segmented inserts support the flexible packer over a specified range of pipe diameters. This illustration shows one diameter.']
  ];
  const checks=[
    ['Hoses','Control hose','Trace each hose between its fittings. Where could abrasion, kinking or a leak be visible?'],
    ['Connections','Hose union','Locate the ends of each hose. What signs of leakage or damage could be visible around a fitting?'],
    ['Fasteners','Hex nut','Compare the fastener pattern around each flange. Can you identify a missing or damaged nut?'],
    ['Locks','Manual handwheel','Find both manual locks. What could obstruct access or damage the exposed screw? Wheel position alone cannot confirm a seal.'],
    ['Bonnet','Bonnet','Trace the bonnet joint. Where might leakage appear, and what could enter the travel path?'],
    ['Lugs','Lifting lug','Locate the lifting points. Their appearance alone cannot establish lifting capacity or fitness for use.']
  ];
  const buttons={}, highlighted=[], ray=new T.Raycaster();
  let mode,t,dir,kind,zoom,yaw,pitch,playing=false,last,frame,w,h;
  function button(parent,label,fn){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;$(parent).appendChild(b);return b;
  }
  function highlight(name){
    for(const [o,old] of highlighted){o.material.dispose();o.material=old}
    highlighted.length=0;
    if(name)model.root.traverseVisible(o=>{
      if(!o.isMesh||o.name!==name||!o.material.emissive)return;
      highlighted.push([o,o.material]);o.material=o.material.clone();
      o.material.emissive.copy(color(0xffad16));o.material.emissiveIntensity=.8;
    });
    $('pick').textContent=name||'Select a part to identify it';
  }
  function draw(){
    const space=mode==='space', face=mode==='faces', lock=mode==='lock';
    model.pose(space?'service':mode,space?t*.59:t,kind,dir);
    const width=face?2.55:lock?3.35:mode==='explode'?16.5:space||mode==='service'?10.85:8.65;
    const span=Math.max(width,(face?1.75:lock?2.1:mode==='service'?4.45:4.05)*w/h)/zoom;
    cam.left=-span/2;cam.right=span/2;cam.top=span*h/w/2;cam.bottom=-cam.top;
    const center=lock?2.65:0;
    cam.position.set(center+20*Math.sin(yaw)*Math.cos(pitch),20*Math.sin(pitch),20*Math.cos(yaw)*Math.cos(pitch));
    cam.lookAt(center,0,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    renderer.render(scene,cam);
    if(space){
      const size=(7.64+2.04*t)/span*100;
      $('measure').style.width=size+'%';$('measure').style.left=(100-size)/2+'%';
    }
    $('travel').value=Math.round(t*1000);
    $('reverse').hidden=!(t>0&&t<1);
    $('play').textContent=playing?'Pause':t>=1||dir<0&&t>0?'Reverse':'Play';
    if(mode==='flow')$('detail').textContent=dir>0?'Closing • Supply enters the outer chambers.':'Opening • Supply enters the rod-side chambers.';
  }
  function reset(front=false){
    zoom=1;yaw=0;pitch=0;
    if(!front){
      if(mode==='faces')pitch=1.569;
      else if(mode==='lock'){yaw=.36;pitch=.12}
      else if(mode==='section')pitch=.075;
      else if(!['space','flow'].includes(mode)){yaw=.36;pitch=.33}
    }
    draw();
  }
  function stop(){playing=false;cancelAnimationFrame(frame)}
  function tick(now){
    if(!playing)return;
    t=Math.max(0,Math.min(1,t+dir*Math.min(80,now-last)/(mode==='service'?6000:4200)));
    last=now;if(t===0&&dir<0||t===1&&dir>0)stop();
    draw();if(playing)frame=requestAnimationFrame(tick);
  }
  function select(key){
    stop();highlight();mode=key;dir=1;kind=0;
    t=key==='explode'?1:key==='service'?.59:key==='faces'?1:0;
    const [label,title,info,start,end]=modes[key];
    $('plus').hidden=$('minus').hidden=$('front').hidden=key==='space';
    for(const k in buttons)buttons[k].setAttribute('aria-pressed',k===key);
    $('title').textContent=title;$('info').textContent=info;$('detail').textContent='';
    $('counter').textContent='0'+(Object.keys(modes).indexOf(key)+1)+' / '+label;
    $('legend').hidden=key!=='flow';$('measure').hidden=key!=='space';
    $('play').hidden=$('range').hidden=!start;$('tips').hidden=!!start;
    $('start').textContent=start||'';$('end').textContent=end||'';
    $('choices').innerHTML='';
    const options=key==='faces'?types:key==='hse'?checks:[];
    const group=options.map(([name,target,desc],index)=>button('choices',name,()=>{
      group.forEach((b,i)=>b.setAttribute('aria-pressed',index===i));
      kind=index;highlight(desc?target:null);$('detail').textContent=desc||target;draw();
    }));
    reset();if(group.length)group[0].onclick();
  }
  for(const key in modes)buttons[key]=button('modes',modes[key][0],()=>select(key));
  $('play').onclick=()=>{
    if(playing)stop();
    else{
      dir=t===1?-1:t===0?1:dir;
      playing=true;last=performance.now();frame=requestAnimationFrame(tick);
    }
    draw();
  };
  $('reverse').onclick=()=>{dir*=-1;if(!playing)$('play').onclick();else draw()};
  $('travel').oninput=()=>{stop();const next=Number($('travel').value)/1000;dir=next<t?-1:1;t=next;draw()};
  $('front').onclick=()=>reset(true);$('fit').onclick=()=>reset();
  function scale(factor){zoom=Math.max(.55,Math.min(mode==='space'?1:6,zoom*factor));draw()}
  $('plus').onclick=()=>scale(1.22);$('minus').onclick=()=>scale(1/1.22);
  canvas.onwheel=e=>{if(mode==='space')return;e.preventDefault();scale(Math.exp(-e.deltaY*.0013))};
  const fingers=new Map(),distance=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)||1};
  let motion=0;
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});motion=fingers.size===1?0:10;
  };
  canvas.onpointermove=e=>{
    const p=fingers.get(e.pointerId);if(!p)return;
    const d=fingers.size===2?distance():0,dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;motion+=Math.abs(dx)+Math.abs(dy);
    if(d&&mode!=='space')scale(distance()/d);
    else if(mode!=='space'){yaw-=dx*.009;pitch=Math.max(-1.569,Math.min(1.569,pitch+dy*.009));draw()}
  };
  canvas.onpointercancel=e=>fingers.delete(e.pointerId);
  canvas.onpointerup=e=>{
    if(!fingers.delete(e.pointerId)||motion>5)return;
    const rect=canvas.getBoundingClientRect(),targets=[];
    model.root.traverseVisible(o=>{if(o.isMesh)targets.push(o)});
    ray.setFromCamera({x:2*(e.clientX-rect.left)/w-1,y:1-2*(e.clientY-rect.top)/h},cam);
    const hit=ray.intersectObjects(targets,false)[0];
    highlight(hit&&hit.object.name);draw();
  };
  function resize(){w=stage.clientWidth||1;h=stage.clientHeight||1;renderer.setSize(w,h,false);if(mode)draw()}
  window.addEventListener('resize',resize);
  if(window.ResizeObserver)new ResizeObserver(resize).observe(stage);
  resize();select('outside');
})();
