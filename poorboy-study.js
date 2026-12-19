(()=>{
 const T=THREE,$=id=>document.getElementById(id),canvas=$('model'),stage=$('stage');
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=T.sRGBEncoding;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.05,100);
 const unit=makePoorBoy(T,true),root=unit.root;scene.add(root);
 root.traverse(o=>{if(o.isMesh)o.material=o.material.clone()});
 const corrected=new Set();
 function finish(m){if(!corrected.has(m)){m.color.convertSRGBToLinear();corrected.add(m)}}
 root.traverse(o=>{if(o.isMesh)finish(o.material)});
 scene.add(new T.HemisphereLight(0xf7fbff,0xdeebff,.79));
 for(const [x,y,z,k] of [[5,9,6,1],[-5,5,-3,1.17],[-5,2,6,.46]]){
   const light=new T.DirectionalLight(0xffffff,k);light.position.set(x,y,z);scene.add(light)
 }
 const V=(x,y,z=0)=>new T.Vector3(x,y,z);
 const info={
 body:['Vessel shell','Gas-cut mud enters this vertical vessel from the choke manifold. The chamber provides space for free gas to separate above the liquid.'],
 inlet:['Gas-cut mud inlet','The upper side connection carries mud and free gas from the choke manifold. The stream meets the first inclined plate.'],
 baffles:['Baffle plates','The staggered plates spread the mud into thin sheets. Free gas bubbles can break out as the mud falls from plate to plate.'],
 vent:['Yellow gas outlet','Separated gas collects at the top and leaves through the yellow overhead bend. On this rig the pipe continues to the flare pit.'],
 return:['Mud outlet and liquid seal','Mud collects in the lower chamber and rises through the return leg toward the shaker header. The liquid seal helps keep gas out of the mud return.'],
 head:['Top cover and flange','The domed head forms the upper gas space. The bolted flange connects the cover to the shell.'],
 ports:['Gauge and access ports','The pressure gauge, sight port and lower inspection cover are shown on the front of the vessel. The gauge is illustrative.'],
 frame:['Support skid','The braced frame supports the vessel above the bottom discharge piping.']
 };
 const sequence=[
 ['Gas-cut mud enters','Follow the brown stream from the choke manifold. The light bubbles represent free gas carried in the mud.'],
 ['Mud spreads over baffles','Mud flows down successive plates. Free gas separates from the thin layers and rises. Gas still dissolved in the liquid is not shown as removed.'],
 ['Gas vents overhead','The released gas rises through the gas space and exits through the yellow pipe toward the flare system.'],
 ['Mud returns through the seal','Mud collects below the baffles. Follow the submerged outlet and the rising return leg toward the shakers. Both outlets now flow together.']
 ];
 const flow=new T.Group();scene.add(flow);
 const pool=new T.Mesh(new T.LatheGeometry([[0,.88],[.19,.88],[.64,1.18],[.78,1.44],[.79,3.66],[0,3.66]].map(p=>new T.Vector2(...p)),48),new T.MeshStandardMaterial({color:0x864219,roughness:.3,side:T.DoubleSide,transparent:true,opacity:.68,depthWrite:false}));
 finish(pool.material);flow.add(pool);
 const streams=[],sphere=new T.SphereGeometry(1,10,8);
 function trail(points,delay,duration,count,r,color,kind){
   const path=Array.isArray(points)?new T.CatmullRomCurve3(points.map(p=>V(...p)),false,'catmullrom',.22):points;
   const mat=new T.MeshBasicMaterial({color});finish(mat);
   const dots=new T.InstancedMesh(sphere,mat,count);dots.frustumCulled=false;dots.renderOrder=4;
   flow.add(dots);streams.push({dots,path,delay,duration,count,r,kind})
 }
 const mud=0xad5824,bubble=0x86f6ff;
 trail(unit.feed,0,1.55,25,.083,mud,'mud');
 trail(unit.feed,.1,1.55,7,.035,bubble,'mix');
 const fall=[[-.65,5.95,0],[-.54,5.71,0]];
 unit.levels.forEach((h,i)=>{
   const d=i%2?-1:1;
   fall.push([d*.4,h-.008,0],[d*.53,h-.064,0],[d*.56,h-.298,0]);
 });
 fall.push([-.52,3.62,0]);
 for(const z of [-.135,0,.135])trail(fall.map(([x,y])=>[x,y,z]),1.55,4.45,110,.059,mud,'mud');
 trail(fall.map(([x,y])=>[x,y,.19]),1.6,4.45,23,.036,bubble,'mix');
 for(let i=0;i<4;i++){
   const x=i%2?-.49:.49,h=unit.levels[i];
   trail([[x,h,.18],[x*.84,h+.21,.42],[x*.55,h+.65,.5],[x*.67,6.23,.38],[x*.32,6.62,.13],[0,6.83,0]],2.32+i*1.09,2.85+i*.58,9+i*2,.041,bubble,'gas')
 }
 trail(unit.gas,5.17,2.07,19,.054,bubble,'vent');
 trail([[-.52,3.62,.07],[-.14,3.18,.32],[.19,2.52,.34],[-.09,1.52,.2],[0,.88,0]],6,3.6,19,.063,0xe59c53,'mud');
 trail(unit.drain,9.6,3.7,52,.071,0xcb7a37,'mud');
 const particle=new T.Object3D(),pos=V(0,0);
 function animateFlow(time){
   for(const {dots,path,delay,duration,count,r,kind} of streams){
     const t=(time-delay)/duration;
     dots.count=0;
     if(t<0)continue;
     for(let i=0;i<count;i++){
       let u=t-i/count;if(u<0)continue;u%=1;
       path.getPointAt(u,pos);
       if(kind==='gas')pos.x+=.038*Math.sin(i*4+time*4)*Math.sin(u*Math.PI);
       if(kind==='mix')pos.z+=.084;
       particle.position.copy(pos);particle.scale.setScalar(r*(kind==='gas'?.66+.56*u:1));
       particle.updateMatrix();dots.setMatrixAt(dots.count++,particle.matrix)
     }
     dots.instanceMatrix.needsUpdate=true
   }
 }
 let mode='outside',selected='',yaw=.27,pitch=.095,zoom=1,spread=0,goal=0,time=0,speed=1,playing=false,step=-1;
 const buttons={},stepButtons=[];
 function toggle(id,on){$(id).setAttribute('aria-pressed',String(on))}
 function describe(data){$('name').textContent=data[0];$('explain').textContent=data[1]}
 function select(key){
   selected=key;
   for(const [id,part] of Object.entries(unit.parts)){
     togglePart(buttons[id],id===key);
     part.traverse(o=>{if(o.isMesh)o.material.emissive.setHex(id===key?0x104040:0)})
   }
   if(key){describe(info[key]);$('tag').textContent=info[key][0]}
 }
 function togglePart(button,on){button.setAttribute('aria-pressed',String(on))}
 function identify(key){
   if(mode==='flow'||(key==='ports'&&mode!=='outside'))setMode('outside');
   if(key==='baffles'&&mode==='outside')setMode('inside');
   if(key==='ports'||key==='baffles'){yaw=.06;pitch=.08}
   select(key)
 }
 function update(){
   $('progress').value=time;
   $('time').textContent=time.toFixed(1)+' / 16 s';
   $('pause').textContent=playing?'Pause':'Play';
   const n=time<1.55?0:time<5.17?1:time<9.6?2:3;
   if(step!==n){
     step=n;describe(sequence[n]);$('tag').textContent='0'+(n+1)+' / '+sequence[n][0];
     stepButtons.forEach((b,i)=>b.classList.toggle('active',i===n))
   }
   animateFlow(time)
 }
 const modes=['outside','inside','explode','flow'];
 function setMode(next){
   mode=next;select('');step=-1;
   modes.forEach(id=>toggle(id,id===mode));
   playing=flow.visible=mode==='flow';
   $('playback').hidden=!playing;$('split').hidden=mode!=='explode';
   goal=mode==='explode'?1:0;$('spread').value=100;
   yaw=mode==='outside'?.27:mode==='explode'?.32:0;pitch=mode==='flow'?0:.09;zoom=1;
   if(mode!=='explode')spread=0;
   unit.pose(mode!=='outside',spread);
   $('legend').innerHTML=playing?'<span><i style="background:#ae5824"></i>Drilling mud</span><span><i style="background:#86f6ff;border:1px solid #188596"></i>Free gas</span><span><i style="background:#ffc300"></i>Vent</span>':'<span>Drag to rotate · Scroll or pinch to zoom</span>';
   if(playing){time=0;update()}
   else{
     $('tag').textContent=$(mode).textContent;
     describe(mode==='outside'?['From choke to separator','Select a part on the vessel or play the separation sequence to follow the gas and mud outlets.']:mode==='inside'?info.baffles:['Assembly breakdown','Move the slider to separate the cover, inlet, baffles, outlet and support skid. Select a part to identify it.'])
   }
 }
 for(const id of modes)$(id).onclick=()=>setMode(id);
 for(const [id,data] of Object.entries(info)){
   const b=document.createElement('button');b.textContent=data[0];b.onclick=()=>identify(id);buttons[id]=b;$('parts').appendChild(b)
 }
 sequence.forEach(([name],i)=>{
   const b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b>'+name;
   b.onclick=()=>{time=[.82,3.94,7,13.94][i];playing=false;update()};stepButtons.push(b);$('steps').appendChild(b)
 });
 $('pause').onclick=()=>{if(time>=16)time=0;playing=!playing;update()};
 $('replay').onclick=()=>{time=0;playing=true;update()};
 $('progress').oninput=()=>{time=Number($('progress').value);playing=false;update()};
 $('speed').onclick=()=>{speed=speed===1?.5:speed===.5?2:1;$('speed').textContent=speed+'× speed'};
 $('spread').oninput=()=>{goal=Number($('spread').value)/100};
 const scale=f=>{zoom=Math.min(4.2,Math.max(.55,zoom*f))};
 $('minus').onclick=()=>scale(.83);$('plus').onclick=()=>scale(1.2);
 $('reset').onclick=()=>{yaw=mode==='outside'?.27:0;pitch=mode==='flow'?0:.09;zoom=1};
 $('back').onclick=e=>{if(history.length===1){e.preventDefault();window.close();setTimeout(()=>{location.href='index.html'},170)}};
 const pointers=new Map(),ray=new T.Raycaster();
 let tapped=null;
 function gap(){const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   tapped=pointers.size===1?[e.clientX,e.clientY]:null
 };
 canvas.onpointermove=e=>{
   const p=pointers.get(e.pointerId);if(!p)return;
   const old=pointers.size===2?gap():0,dx=e.clientX-p.x,dy=e.clientY-p.y;
   p.x=e.clientX;p.y=e.clientY;
   if(tapped&&Math.hypot(p.x-tapped[0],p.y-tapped[1])>5)tapped=null;
   if(old)scale(gap()/old);else{yaw-=dx*.008;pitch=Math.max(-1.45,Math.min(1.45,pitch+dy*.008))}
 };
 canvas.onpointercancel=e=>{pointers.delete(e.pointerId);tapped=null};
 canvas.onpointerup=e=>{
   pointers.delete(e.pointerId);
   if(!tapped||mode==='flow')return;
   const b=canvas.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)*2/b.width-1,y:1-(e.clientY-b.top)*2/b.height},camera);
   const visible=[];root.traverseVisible(o=>{if(o.isMesh)visible.push(o)});
   let hit=ray.intersectObjects(visible,false)[0]?.object;
   while(hit&&!hit.userData.part)hit=hit.parent;
   if(hit)identify(hit.userData.part)
 };
 canvas.addEventListener('wheel',e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))},{passive:false});
 addEventListener('keydown',e=>{
   if(e.target?.tagName==='INPUT'||e.target?.tagName==='BUTTON')return;
   if(e.code==='Space'){e.preventDefault();if(mode==='flow')$('pause').onclick();else setMode('flow')}
   if(e.key==='Escape')setMode('outside')
 });
 let aspect=1;
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;aspect=w/h;renderer.setSize(w,h,false)}
 resize();addEventListener('resize',resize);setMode('outside');
 let last=performance.now();
 function draw(now){
   const dt=Math.max(0,Math.min(.08,(now-last)/1000));last=now;
   if(Math.abs(goal-spread)>.0001){spread+=(goal-spread)*(1-Math.exp(-dt*7));unit.pose(true,spread)}
   if(playing){time=Math.min(16,time+dt*speed);if(time>=16)playing=false;update()}
   const h=Math.max(9.05+spread*2.7,(5.46+spread*2.45)/aspect)/zoom,cy=3.72+spread*.33;
   camera.top=h/2;camera.bottom=-h/2;camera.left=-h*aspect/2;camera.right=-camera.left;
   camera.position.set(20*Math.sin(yaw)*Math.cos(pitch),cy+20*Math.sin(pitch),20*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,cy,0);camera.updateProjectionMatrix();
   renderer.render(scene,camera);requestAnimationFrame(draw)
 }
 draw(last)
})();
