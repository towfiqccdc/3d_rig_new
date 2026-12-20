// Scene, camera, controls, selection, animation loop and UI for shaker.html
(()=>{
const T=THREE,SH=window.SH,$=id=>document.getElementById(id),D=SH.D;
const canvas=$('model'),stage=$('stage');
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=SH.lin(0xb9c6cf);scene.fog=new T.Fog(SH.lin(0xb9c6cf),20,48);
const camera=new T.PerspectiveCamera(38,1,.1,80);
// soft environment so the metal and paint reflect something
(()=>{const es=new T.Scene(),c=SH.canvas(256,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#e8f0f6');q.addColorStop(.5,'#c4d0d8');q.addColorStop(.52,'#6f685c');q.addColorStop(1,'#3d3a34');g.fillStyle=q;g.fillRect(0,0,w,h)});
 const t=SH.tex(c,1,1);const sp=new T.Mesh(new T.SphereGeometry(50,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide}));es.add(sp);
 for(const [x,y,z,w] of[[12,16,10,8],[-14,12,-6,5]]){const l=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({color:0xffffff}));l.position.set(x,y,z);l.lookAt(0,0,0);l.material.color.multiplyScalar(6);es.add(l)}
 const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(es,.03).texture;pm.dispose()})();
const sun=new T.DirectionalLight(0xfff3e0,2.4);sun.position.set(6,10,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:1,far:30});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;scene.add(sun);
scene.add(new T.HemisphereLight(0xdfeaf2,0x6d6a60,.55));const fill=new T.DirectionalLight(0xbcd0ff,.5);fill.position.set(-6,4,-5);scene.add(fill);
// ---- build the machine
const world=new T.Group();scene.add(world);
const skid=SH.buildSkid(),feed=SH.buildFeed(),basket=SH.buildBasket(),motors=SH.buildMotors(basket.vib),site=SH.buildSite(),layers=SH.buildLayers();
world.add(skid);world.add(feed.group);world.add(basket.tilt);world.add(site.group);world.add(layers);
world.updateMatrixWorld(true);
SH.buildCable(skid,motors.motors[1].box.localToWorld(motors.motors[1].box.userData.gland.clone()));
const flow=SH.buildFlow(world,{feed,basket,site,skid});SH.pick.push(flow.cut);
// cut-away set: far side plate and wedges, plus what the builders marked
basket.vib.children[0].children.forEach(o=>{if(o.position.z>.8)SH.cut.push(o)});
SH.parts.wedges.forEach(o=>{if(o.parent&&o.parent.position.z>0)SH.cut.push(o.parent)});
SH.parts.cuttings=[flow.cut];
layers.visible=false;
// ---- state
const S={run:false,speed:0,ramp:0,intensity:1,feed:1,angle:3,cut:false,covers:true};
SH.VIS_W=2*Math.PI*4.5;let phase=0,prevSpeed=0;
const dir=new T.Vector3(Math.cos(SH.THROW),Math.sin(SH.THROW),0),tmp=new T.Vector3();
// ---- selection and highlight
const ray=new T.Raycaster(),mouse=new T.Vector2(),hl={},orig=new Map();
const hlMat=(m,k)=>{const key=m.uuid+k;if(!hl[key]){const c=m.clone();c.emissive=new T.Color(k==='s'?0x2f7bff:0x1d4a99);c.emissiveIntensity=k==='s'?.75:.45;hl[key]=c}return hl[key]};
let hoverId='',selId='';
const paint=id=>{for(const o of SH.parts[id]||[]){if(!orig.has(o))orig.set(o,o.material);o.material=id===selId?hlMat(orig.get(o),'s'):id===hoverId?hlMat(orig.get(o),'h'):orig.get(o)}};
const setHover=id=>{if(id===hoverId)return;const p=hoverId;hoverId=id;paint(p);paint(id);tag()};
const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
const hit=ev=>{const r=canvas.getBoundingClientRect();mouse.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);
 for(const h of ray.intersectObjects(SH.pick,false)){const o=h.object;if(o.userData.part&&vis(o)&&!(o.userData.part==='cuttings'&&!flow.cut.visible))return h}return null};
const info=SH.info;
const tag=()=>{const id=hoverId||selId;$('tag').textContent=id?info[id][0]:'Click a part to inspect it'};
function select(id,sub){const p=selId;selId=id;paint(p);paint(id);tag();
 if(!id){$('name').textContent='Shale shaker';$('group').textContent='Overview';$('explain').textContent='A linear-motion shale shaker is the first stage of solids control. Mud and cuttings arrive from the well, the vibrating screens pass the liquid and keep the cuttings, and the cuttings are carried off the end. Press Start, then click any part.';$('check').textContent='';$('checkbox').hidden=true}
 else{const i=info[id];$('name').textContent=i[0]+(sub?' ('+sub+')':'');$('group').textContent=i[1];$('explain').textContent=i[2];$('check').textContent=i[3];$('checkbox').hidden=false}
 document.querySelectorAll('#parts button').forEach(b=>b.classList.toggle('active',b.dataset.id===id))}
// ---- camera: orbit about a target, smooth moves between views
const cam={t:new T.Vector3(.1,.8,.3),d:7.6,az:.7,el:.52},goal={t:cam.t.clone(),d:cam.d,az:cam.az,el:cam.el};
const views={overview:[.1,.8,.3,7.6,.7,.52],feed:[-1.7,1.2,0,3.6,-.9,.25],screens:[.5,.9,0,4.4,.3,1.0],motors:[1.3,1.1,0,3.2,.9,.3],discharge:[1.9,.9,0,4.2,1.2,.3],underflow:[.2,.2,1.2,4.2,.15,.55]};
const go=v=>{const a=views[v];goal.t.set(a[0],a[1],a[2]);goal.d=a[3];goal.az=a[4];goal.el=a[5]};
const place=()=>{const ce=Math.cos(cam.el);camera.position.set(cam.t.x+cam.d*Math.sin(cam.az)*ce,cam.t.y+cam.d*Math.sin(cam.el),cam.t.z+cam.d*Math.cos(cam.az)*ce);camera.lookAt(cam.t)};
const focus=id=>{const b=new T.Box3();let n=0;for(const o of SH.parts[id]||[]){if(!vis(o))continue;b.expandByObject(o);n++}if(!n||b.isEmpty())return;const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());goal.t.copy(c);goal.d=Math.min(9,Math.max(1.8,s.length()*1.6+1.2))};
const ptrs=new Map();let moved=0,lastPinch=0,lastMid=null;
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,sh:e.shiftKey});moved=0;if(ptrs.size===2){const [a,b]=[...ptrs.values()];lastPinch=Math.hypot(a.x-b.x,a.y-b.y);lastMid={x:(a.x+b.x)/2,y:(a.y+b.y)/2}}});
canvas.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);
 if(!p){if(e.pointerType==='mouse'){const h=hit(e);setHover(h?h.object.userData.part:'');canvas.style.cursor=h?'pointer':'grab'}return}
 const dx=e.clientX-p.x,dy=e.clientY-p.y;moved+=Math.abs(dx)+Math.abs(dy);
 if(ptrs.size===2){p.x=e.clientX;p.y=e.clientY;const [a,b]=[...ptrs.values()],dd=Math.hypot(a.x-b.x,a.y-b.y);goal.d=clamp(goal.d*lastPinch/dd,1.2,16);lastPinch=dd;const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};pan(mid.x-lastMid.x,mid.y-lastMid.y);lastMid=mid;return}
 p.x=e.clientX;p.y=e.clientY;
 if(p.b===2||p.sh||p.b===1)pan(dx,dy);else{goal.az-=dx*.0065;goal.el=clamp(goal.el+dy*.005,.03,1.5)}});
const up=e=>{const p=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);if(p&&moved<5&&ptrs.size===0&&p.b===0){const h=hit(e);select(h?h.object.userData.part:'',h?h.object.userData.sub:'')}};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',e=>ptrs.delete(e.pointerId));
canvas.addEventListener('dblclick',e=>{const h=hit(e);if(h){select(h.object.userData.part,h.object.userData.sub);focus(h.object.userData.part)}});
canvas.addEventListener('wheel',e=>{e.preventDefault();goal.d=clamp(goal.d*Math.exp(e.deltaY*.0012),1.2,16)},{passive:false});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function pan(dx,dy){const k=goal.d*.0016,r=new T.Vector3().setFromMatrixColumn(camera.matrix,0),u=new T.Vector3().setFromMatrixColumn(camera.matrix,1);goal.t.addScaledVector(r,-dx*k).addScaledVector(u,dy*k);goal.t.y=clamp(goal.t.y,-1.5,4);goal.t.x=clamp(goal.t.x,-5,5);goal.t.z=clamp(goal.t.z,-4,4)}
// ---- UI
const list=$('parts');
SH.groups.forEach(g=>{const ids=SH.parts_order.filter(id=>info[id][1]===g);if(!ids.length)return;const h=document.createElement('h3');h.textContent=g;list.appendChild(h);
 ids.forEach(id=>{const b=document.createElement('button');b.dataset.id=id;b.textContent=info[id][0];b.onclick=()=>{select(id);focus(id)};b.onmouseenter=()=>setHover(id);b.onmouseleave=()=>setHover('');list.appendChild(b)})});
const setRun=r=>{S.run=r;$('start').textContent=r?'Stop shaker':'Start shaker';$('start').classList.toggle('primary',!r);$('start').classList.toggle('stop',r)};
$('start').onclick=()=>setRun(!S.run);
const bind=(id,key,fmt)=>{const el=$(id),o=$(id+'v');const f=()=>{S[key]=+el.value;if(key==='angle'){D.theta=S.angle*Math.PI/180;basket.tilt.rotation.z=D.theta}o.textContent=fmt(S[key])};el.oninput=f;f()};
bind('inten','intensity',v=>(v*100).toFixed(0)+'%');bind('feedr','feed',v=>(v*100).toFixed(0)+'%');bind('angle','angle',v=>(v>0?'+':'')+v.toFixed(1)+'°');
$('cut').onclick=()=>{S.cut=!S.cut;$('cut').setAttribute('aria-pressed',S.cut);for(const o of SH.cut)o.visible=!S.cut;layers.visible=S.cut;flow.belly.material.opacity=S.cut?.78:.9};
$('covers').onclick=()=>{S.covers=!S.covers;$('covers').setAttribute('aria-pressed',!S.covers);motors.covers.forEach(c=>c.visible=S.covers)};
$('reset').onclick=()=>{go('overview');flow.reset();select('')};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='INPUT'){e.preventDefault();setRun(!S.run)}if(e.key==='Escape')select('')});
$('minus').onclick=()=>goal.d=clamp(goal.d*1.25,1.2,16);$('plus').onclick=()=>goal.d=clamp(goal.d/1.25,1.2,16);
select('');setRun(false);
// ---- animation
const dummy=new T.Vector3(),clock=new T.Clock();let acc=0;
function update(dt,time){
 // motor speed: spin up in about 1.5 s, coast down in about 4 s. The mud feed follows the Start button.
 const tgt=S.run?1:0,k=S.run?1.6:.7;S.speed+=(tgt-S.speed)*Math.min(1,dt*k);if(!S.run&&S.speed<.01)S.speed=0;
 S.ramp+=((S.run?1:0)-S.ramp)*Math.min(1,dt*1.2);if(!S.run&&S.ramp<.01)S.ramp=0;
 const sp=S.speed;phase+=dt*SH.VIS_W*sp;
 // basket moves back and forth along the throw line; amplitude passes a small resonance peak while the speed rises or falls
 const res=1+1.1*Math.exp(-Math.pow((sp-.32)/.09,2));
 const A=.0055*S.intensity*sp*sp*res,off=-A*Math.cos(phase);
 basket.vib.position.set(off*dir.x,off*dir.y,0);
 basket.vib.rotation.z=.0016*S.intensity*sp*res*Math.sin(phase*.5);
 for(const mo of motors.motors)for(const w of mo.w)w.g.rotation.z=mo.dir*phase+Math.PI/2;
 basket.tilt.updateMatrixWorld(true);
 for(let i=0;i<4;i++){basket.lugs[i].getWorldPosition(dummy);const c=D.springs[i],top=dummy.y-.015-.012;c.scale.y=clamp((top-c.userData.base)/c.userData.h0,.5,1.5)}
 flow.update(dt,time,Object.assign({},S,{feed:S.feed*S.ramp}));
 const st=$('status'),pool=Math.min(100,flow.Lp/2.3*100);
 st.textContent=sp<.02?'Stopped':sp<.95?(S.run?'Starting up':'Running down'):'Running';
 $('pool').textContent=S.ramp>.05?pool.toFixed(0)+'% of deck':'No flow';$('bin').textContent=flow.pileCount+' pieces';
 $('warn').hidden=!flow.flood;
}
let simT=0;
function frame(){
 const dt=Math.min(clock.getDelta(),.05);simT+=dt;update(dt,simT);
 const e=1-Math.pow(.001,dt);cam.t.lerp(goal.t,e);cam.d+=(goal.d-cam.d)*e;cam.az+=(goal.az-cam.az)*e;cam.el+=(goal.el-cam.el)*e;place();
 renderer.render(scene,camera);
}
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(size).observe(stage);size();
$('legend').innerHTML='<span><i style="background:#6a4426"></i>Drilling mud</span><span><i style="background:#8d857a"></i>Cuttings</span><span><i style="background:#2f7bff"></i>Selected part</span>';
renderer.setAnimationLoop(()=>{if(!document.hidden)frame()});
window.__shaker={sim:(sec,step=.033)=>{for(let t=0;t<sec;t+=step){simT+=step;update(step,simT)}},S,basket,flow,scene,camera,renderer,cam,goal,select,go,motors,SH};
})();
