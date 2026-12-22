const hl=new THREE.Box3Helper(new THREE.Box3(),0x22d3ee);hl.visible=false;scene.add(hl);
let th=.49,ph=1.295,di=innerWidth<560?112:91,di2=di;const tg=new THREE.Vector3(0,26,0),tg2=tg.clone(),bx=new THREE.Box3();
let sgs=null;
function sel(id,focus,grp){leaveStudy();trackPart=false;sid=id;info.hidden=false;$('side').scrollTop=0;sgs=grp?[grp]:null;[...list.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
$('bopStudy').hidden=id!=='tongs'&&id!=='bop'&&id!=='gasbuster'&&id!=='shaker'&&id!=='pumps'&&id!=='drawworks';
$('bopStudy').textContent=id==='tongs'?'Inspect Tongs':id==='drawworks'?'Inspect Drawworks':id==='pumps'?'Inspect Mud Pump':id==='gasbuster'?'Inspect Poor Boy':id==='shaker'?'Inspect Shale Shaker':'Inspect BOP';
if(!id){hl.visible=false;info.innerHTML='<h2>Pick any equipment</h2><p style="color:var(--mut)">Tap a component on the rig site to see what it does, its hazards and the controls that apply.</p>';return}
const d=DATA.find(x=>x[0]===id);
const card=inspectionViews[id];
const escapeInfo=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
info.innerHTML='<small>'+escapeInfo(card.viewId+' · '+card.category)+'</small><h2>'+escapeInfo(d[1])+'</h2>'+
 '<div class="cue"><b>Inspection focus</b>'+escapeInfo(card.focus)+'</div><p>'+escapeInfo(d[2])+'</p>'+
 '<b>Hazards</b><p class="h">'+escapeInfo(d[3])+'</p><b>Controls</b><p class="c">'+escapeInfo(d[4])+'</p>'+
 '<small>Training example · Confirm the equipment and controls against the approved site procedure.</small>';
if(id==='pvt')info.innerHTML+=MS.pvt;
if(id==='tongs')info.innerHTML+='<p><a style="color:inherit" href="tongs.html" target="_blank" rel="noopener">Trace the hydraulic pull and tong torque</a></p>';
if(id==='drawworks')info.innerHTML+='<p><a style="color:inherit" href="drawworks.html" target="_blank" rel="noopener">Inspect JC70D and trace the drilling line</a></p>';
if(id==='pumps'){
 const unit=grp?.userData.unit||1;
 info.innerHTML+='<p><a style="color:inherit" href="pump.html?unit='+unit+'" target="_blank" rel="noopener">Inspect mud pump '+unit+' and trace the triplex cycle</a></p>';
}
if(id==='shaker')info.innerHTML+='<p><a style="color:inherit;text-decoration:underline" href="shaker.html" target="_blank" rel="noopener">Inspect Shale Shaker and play the mud separation animation</a></p>';
if(id==='gasbuster')info.innerHTML+='<p><a style="color:inherit;text-decoration:underline" href="poorboy.html" target="_blank" rel="noopener">Inspect Poor Boy and play the separation animation</a></p>';
if(id==='bop'){
 info.innerHTML+='<p><a style="color:inherit;text-decoration:underline" href="bop.html" target="_blank" rel="noopener">Inspect BOP stack and components</a></p><p><a id="bopSwitch" style="color:inherit;text-decoration:underline">Switch to '+(originalBop?'component model':'original Meshy model')+'</a></p>';
 if(location.href){const url=new URL(location.href);url.searchParams.set('bop',originalBop?'parts':'original');$('bopSwitch').href=url.href}
}
bx.makeEmpty();(sgs||reg[id]||[]).forEach(g=>bx.expandByObject(g));hl.box.copy(bx);hl.visible=!bx.isEmpty();if(!hl.visible)return;
if(focus){focusRig(id,bx,grp)}}
DATA.forEach(d=>{const b=document.createElement('button');b.textContent=d[1].replace(' and ',' & ');b.dataset.id=d[0];b.setAttribute('aria-pressed','false');b.onclick=()=>{revealPart(d[0]);sel(d[0],true)};list.appendChild(b)});sel(null);
$('bOp').onclick=e=>{op=!op;e.target.setAttribute('aria-pressed',op)};
$('bZ').onclick=e=>{Z.visible=!Z.visible;e.target.setAttribute('aria-pressed',Z.visible);$('key').style.display=Z.visible?'block':'none'};
const bM=$('bM'),bC=$('bC');bM.onclick=()=>{MS.on=!MS.on;MS.FL.visible=MS.on;bM.setAttribute('aria-pressed',MS.on);$('flowKey').hidden=!MS.on};
if(bC)bC.onclick=()=>{const on=bC.getAttribute('aria-pressed')!=='true';bC.setAttribute('aria-pressed',on);MS.cutaway(on);MS.shM.transparent=on;MS.shM.opacity=on?.15:1;MS.shM.depthWrite=!on;MS.shM.needsUpdate=true;(window.RMATS||[]).forEach(m=>{m.transparent=on;m.opacity=on?.15:1;m.depthWrite=!on;m.needsUpdate=true})};
$('bR').onclick=()=>{th=.49;ph=1.295;di2=innerWidth<560?112:91;tg2.set(0,26,0);sel(null);closePanel()};
// orbit + pick
const cv=$('c'),ptr=new Map(),ray=siteRay();let moved=0;
cv.onpointerdown=e=>{if(WK.on&&!WK.S.inspecting)return;cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];
if(WK.on&&!WK.S.orbit){moved+=Math.abs(dx)+Math.abs(dy)}
else if(ptr.size==1){th-=dx*.006;ph=cl(ph-dy*.006,.15,1.5);moved+=Math.abs(dx)+Math.abs(dy)}
else{const o=[...ptr.entries()].find(([k])=>k!=e.pointerId)[1];di2=di=cl(di*Math.hypot(p[0]-o[0],p[1]-o[1])/Math.hypot(e.clientX-o[0],e.clientY-o[1]),.75,280);moved+=99}
ptr.set(e.pointerId,[e.clientX,e.clientY])};
function pickPart(x,y,walking=false){
 ray.setFromCamera(new THREE.Vector2(x,y),camera);
 const floor=!WK.on&&$('view').value==='Floor layout'&&ph<.08&&di>7;
 const hit=ray.intersectObjects(scene.children,true).find(h=>h.object!==hl&&selectable(h.object)
   &&(!floor||h.point.clone().applyMatrix4(camera.matrixWorldInverse).z<=4.8-di)
   &&(!study||withinPart(h.object,study.roots)));
 let root=hit?.object;
 const sign=root&&window.SIGNHIT(root);
 if(sign){POP.openImage(sign);return 'sign'}
 while(root&&!root.userData.id)root=root.parent;
 if(root){sel(root.userData.id,false,root);return 'part'}
 if(!walking)sel(null);
 return null;
}
cv.onpointerup=e=>{
 if(ptr.size===1&&ptr.has(e.pointerId)&&moved<6&&(!WK.on||WK.S.inspecting)){
  pickPart(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,WK.on);
 }
 ptr.delete(e.pointerId)
};
cv.onpointercancel=e=>ptr.delete(e.pointerId);
cv.onwheel=e=>{e.preventDefault();if(WK.on&&!WK.S.orbit)return;di2=cl(di2*(1+e.deltaY*.001),.75,280)};
function rs(){const target=Math.min(devicePixelRatio,MOB?1:2);if(PR!==target){PR=target;renderer.setPixelRatio(PR)}renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',rs);rs();
