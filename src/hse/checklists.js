// One walk-in point per numbered group. Position is at the player's feet.
window.HSEStops=(()=>{
 const S=WK.S,button=document.getElementById('bInspect');
 const {groups,images}=window.rigChecklists;
 const locations={
  'HSE-001':[-41,0.2,59], // Gate
  'HSE-002':[-37,0.2,51.4], // Duty room
  'HSE-003':[-58,0.2,-19.9], // Material room
  'HSE-004':[-17.1,0.2,45], // Fire equipment room
  'HSE-005':[-58,0.2,-2.6], // Repair shop
  'HSE-006':[-15.5,0.2,-5], // BOP remote unit
  'HSE-007':[-8,0.2,49.4], // Pipe rack
  'HSE-008':[-12,0.2,-2.8], // Kill manifold
  'HSE-009':[0,0.2,6], // Wellhead BOP
  'HSE-010':[15.9,0.2,4.3], // Choke manifold
  'HSE-011':[19.7,0.2,9.1], // Mud gas separator
  'HSE-012':[7.2,10.5,8.2], // Rig floor
  'HSE-013':[24.9,0.2,8], // Circulating tanks
  'HSE-014':[14.7,0.2,-36], // Mud pumps
  'HSE-015':[16.5,0.2,-23.3], // Weighting house
  'HSE-016':[-50,0.2,-34], // Mud material house
  'HSE-017':[14.6,0.2,-15.6], // Reserve tanks
  'HSE-018':[siteLayout.powerhouse[0]+2.4,0.2,-17.6], // Generator house
  'HSE-019':[5.8,0.2,-26.2], // R/RCC/MCC
  'HSE-020':[siteLayout.powerhouse[0]+4.6,0.2,-30.6], // Air supply
  'HSE-021':[-9,0.2,-34], // Oil basket house
  'HSE-022':[8,0.2,49.4], // Sub basket house
  'HSE-023':[-11,0.2,45], // Fire sand
  'HSE-024':[-5,37.74,7.2], // Monkey board escape device
  'HSE-025':[-10.2,10.5,5.2], // Rig floor slide
  'HSE-026':[0,0.2,33], // V-door catwalk
  'HSE-027':[8,0.2,25.8], // Drill pipe rack
  'HSE-028':[4,0.2,-34], // Fuel and water
  'HSE-029':[27,0.2,5], // Clean production
  'HSE-030':[-56,0.2,36.75], // Camp
 };
 const proxies={2:'Guard cabin',3:'Workshop B',8:'Kill line connection',15:'Mixing hopper',16:'Chemical store',19:'VFD and MCC room',21:'Oil storage',22:'East rack',23:'Fire room frontage',28:'Diesel yard',29:'Disposal pit'};
 const panel=document.createElement('dialog');
 panel.id='groupInspection';
 panel.setAttribute('aria-labelledby','hseGroupName');
 panel.innerHTML=`<header><div><small></small><h2 id="hseGroupName"></h2></div><button class="dismiss" aria-label="Close inspection">×</button></header>
 <div class="rows" tabindex="0"></div><footer><span></span><button>Continue walking</button></footer>
 <button hidden class="zoom" aria-label="Close enlarged photo"><img alt=""><span>×</span></button>`;
 document.body.append(panel);
 const q=s=>panel.querySelector(s),rows=q('.rows'),zoom=q('.zoom');
 const make=(parent,tag,cls,content)=>{
  const el=document.createElement(tag);el.className=cls;
  if(content)el.textContent=content;
  parent.append(el);return el
 };
 let selected;
 function closePhoto(){
  zoom.hidden=true;zoom.firstChild.removeAttribute('src');
  if(selected)selected.focus({preventScroll:true});
  selected=null
 }
 zoom.onclick=closePhoto;
 q('.dismiss').onclick=q('footer button').onclick=()=>POP.close();
 panel.oncancel=e=>{e.preventDefault();if(!zoom.hidden)closePhoto();else POP.close()};
 panel.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.key==='Escape'){e.preventDefault();if(!zoom.hidden)closePhoto();else POP.close()}
 });
 function open(group){
  const n=Number(group.id.slice(-3));
  q('small').textContent='HSE INSPECTION   /   '+group.id;
  q('h2').textContent=group.title;
  q('footer span').textContent=group.rows.length+' inspection '+(group.rows.length===1?'row':'rows')+(proxies[n]?' · Nearby marker at '+proxies[n]:'');
  rows.replaceChildren();
  const cols=make(rows,'div','hseCols');
  for(const name of ['Photo','Inspection content','Hazard classification'])make(cols,'span','',name);
  for(const item of group.rows){
   const row=make(rows,'article',''),photos=make(row,'div','photos');
   for(const id of item.photos){
    const btn=make(photos,'button','thumb'),img=make(btn,'img','');
    img.alt='Reference photo for '+item.id;img.loading='lazy';img.src=images[id];
    btn.onclick=()=>{
     selected=btn;zoom.firstChild.src=img.src;zoom.firstChild.alt=img.alt;
     zoom.hidden=false;zoom.focus()
    }
   }
   if(!item.photos.length)make(photos,'span','','—');
   const body=make(row,'div','');
   make(body,'strong','',item.id+(item.part&&item.part!==group.title?' · '+item.part:''));
   make(body,'div','',item.text||'Inspection text missing in the source document.');
   const tone={'Hazard factor':'factor','General hidden hazard':'general','Major hidden hazard':'major','Serious management violation':'major','General management violation':'violation','General operational violation':'violation'};
   make(row,'span','badge '+(tone[item.hazard]||''),item.hazard)
  }
  for(const key in WK.keys)WK.keys[key]=false;
  S.pop=S.popUnlock=true;S.jumpT=0;S.jx=S.jy=0;
  if(document.pointerLockElement)document.exitPointerLock();
  document.body.classList.add('pop');
  panel.showModal();rows.scrollTop=0;rows.focus()
 }
 function dismiss(){
  if(!panel.open)return;
  closePhoto();panel.close();rows.replaceChildren()
 }
 const layer=new THREE.Group();
 layer.name='HSE inspection points';layer.visible=false;
 const markers=[];
 function build(){
  const mat=(color,opacity,map=null)=>new THREE.MeshBasicMaterial({color,map,opacity,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  const cv=document.createElement('canvas');cv.width=8;cv.height=128;
  const ctx=cv.getContext('2d'),fade=ctx.createLinearGradient(0,0,0,128);
  fade.addColorStop(0,'rgba(255,255,255,0)');fade.addColorStop(1,'white');ctx.fillStyle=fade;ctx.fillRect(0,0,8,128);
  const ring=new THREE.RingGeometry(.85,.92,48),disc=new THREE.CircleGeometry(.84,48);
  const beam=new THREE.CylinderGeometry(.85,.85,1.85,48,1,true);
  const light=mat(0xff72db,.46,new THREE.CanvasTexture(cv)),rim=mat(0xffb8f1,.96),pool=mat(0xff42bb,.33);
  const glow=document.createElement('canvas');glow.width=glow.height=128;
  const brush=glow.getContext('2d'),halo=brush.createRadialGradient(64,64,0,64,64,64);
  halo.addColorStop(0,'#fff');halo.addColorStop(.35,'#ffd5f6b0');halo.addColorStop(1,'#ff44bb00');
  brush.fillStyle=halo;brush.fillRect(0,0,128,128);
  const aura=mat(0xffabed,.72,new THREE.CanvasTexture(glow));
  aura.blending=THREE.AdditiveBlending;
  const plane=new THREE.PlaneGeometry(1.8,1.8);
  const shape=new THREE.Shape([[-.15,.55],[.15,.55],[.15,.018],[.4,.018],[0,-.48],[-.4,.018],[-.15,.018]].map(([x,y])=>new THREE.Vector2(x,y)));
  const arrow=new THREE.ExtrudeGeometry(shape,{depth:.11,bevelThickness:.032,bevelSize:.032,bevelSegments:2});
  const pink=new THREE.MeshBasicMaterial({color:0xff56be}),edge=new THREE.MeshBasicMaterial({color:0xb31978});
  for(const group of groups){
   const root=new THREE.Group();root.name=group.id;root.position.set(...locations[group.id]);layer.add(root);
   function add(geo,m,y,flat=false){
    const o=new THREE.Mesh(geo,m);o.raycast=()=>{};o.position.y=y;if(flat)o.rotation.x=-Math.PI/2;root.add(o);return o
   }
   add(ring,rim,.038,true);add(disc,pool,.033,true);add(beam,light,.95);
   const pointer=add(arrow,[pink,edge],1.72);
   pointer.scale.setScalar(.86);
   const bloom=add(plane,aura,1.72);
   markers.push({group,root,arrow:pointer,bloom})
  }
  scene.add(layer)
 }
 let enabled=false,inside=null;
 button.onclick=()=>{
  enabled=!enabled;
  if(enabled&&!markers.length)build();
  layer.visible=enabled;inside=null;button.setAttribute('aria-pressed',String(enabled))
 };
 function tick(t){
  if(!enabled)return;
  layer.visible=!(S.scr||S.inspecting||S.pop);
  if(!layer.visible)return;
  if(!S.on)inside=null;
  for(const m of markers){
   const p=m.root.position;
   m.arrow.position.y=1.75+.12*Math.sin(2.7*t);
   m.arrow.quaternion.copy(camera.quaternion);
   m.bloom.position.y=m.arrow.position.y;
   m.bloom.quaternion.copy(camera.quaternion);
   const d=Math.hypot(p.x-S.x,p.z-S.z),dy=Math.abs(p.y-S.y);
   if(inside===m&&(d>1.2||dy>1.1))inside=null;
   if(S.on&&!inside&&S.grounded&&!S.slide&&!S.climb&&!S.zip&&!S.sd&&d<=.9&&dy<.55){
    inside=m;layer.visible=false;open(m.group);break
   }
  }
 }
 return {tick,dismiss}
})();
