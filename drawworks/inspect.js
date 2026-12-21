Drawworks.inspector=(m,cam,canvas,change)=>{
 const $=id=>document.getElementById(id),T=THREE;
 $('info').innerHTML='<small>COMPONENT GUIDE</small><select id="parts" aria-label="Select component"><option value="">Explore components</option></select><div id="card"></div>';
 m.hazards={
  saver:'A missed trip can allow a crown collision. The line must engage the toggle. Never rely on this animation for adjustment.' ,
   guards:'Entanglement and crush points. Keep the guards in place. The front mesh is hidden for training.',
   motor:'Electrical energy. Follow the site isolation procedure before access.',
   wire:'Line under tension. Keep clear of the winding point and check the visible wraps.',
   clamps:'Pinch hazard and stored hydraulic pressure. Inspect only under approved isolation.',
   cool:'Hot equipment. Check the cooling connections from a safe position.',
   controls:'A stop command does not isolate electrical, hydraulic or gravitational energy.',
   wheels:'Nip point at the crown. Inspect grooves and retaining hardware under the site procedure.',
   rolling:'Moving load and pinch points. Stay outside the suspended-load area.',
   anchor:'Tensioned line termination. Inspect the anchor and retaining hardware from a safe position.'
 };
 const list=$('parts'),groups=new Map(),parts=new Map(),surfaces=[],styles=new Map();
 for(const p of m.parts){
  parts.set(p.id,p);
  if(!groups.has(p.section)){
   const opt=document.createElement('optgroup');opt.label=p.section;list.add(opt);groups.set(p.section,opt);
  }
  groups.get(p.section).append(new Option(p.title,p.id));
  p.group.traverse(o=>{
   if(!o.isMesh)return;
   surfaces.push({p,o,base:o.material});
   o.userData.part=p.id;o.name=p.title;
  });
 }
 for(const g of m.skins)g.traverse(o=>o.userData.shell=true);
 let mode,selected='',previous='';
 const descriptions={
  assembly:'Select a part or start the drum. The block position refers to the shortened drilling-line study.',
  drive:'Twin DC motors share a common drive in this illustration. The rear coupling covers are hidden.',
  gears:'Generic two-stage spur reduction · illustrative only. Follow the input pinion, intermediate shaft and drum gear.',
  brakes:'Covers removed virtually. Watch the pads close on Stop and the eddy-current brake engage during lowering.',
  drum:'Press Hoist to watch the second layer touch the red-tipped crown saver. Cycle travel reverses before the trip.',
  line:'Follow the fast line up, the twelve supporting parts between blocks and the deadline down to its anchor.',
  explode:'Separated for identification. Drive commands are disabled in this view.',
  clear:'Translucent guards and housings expose the drive, drum and brake rotor.',
  hse:'Highlighted parts mark inspection points. Select one to read the hazard. The simulation is paused for inspection.'
 };
 function style(base,key){
  if(!key)return base;
  const id=base.uuid+key;
  if(!styles.has(id)){
   const mat=base.clone();
   if(key==='ghost'){mat.transparent=true;mat.opacity=.14;mat.depthWrite=false}
   else if(mat.emissive)mat.emissive.setHex({pick:0x007665,brake:0x692300,danger:0x941900}[key]);
   styles.set(id,mat)
  }
  return styles.get(id)
 }
 function paint(force=false){
  const sim=m.sim,status=String(sim.main)+sim.aux;
  if(!force&&previous===status)return;
  previous=status;
  for(const {p,o,base} of surfaces){
   const ghost=(mode==='clear'||mode==='explode'&&o.userData.shell)&&(o.userData.shell||['motor','guards','drum','bearings'].includes(p.id));
   const active=(sim.main&&p.id==='clamps')||(sim.aux&&['aux','field'].includes(p.id));
   const hazard=mode==='hse'&&m.hazards[p.id];
   o.material=style(base,p.id===selected?'pick':hazard?'danger':ghost?'ghost':active?'brake':'');
  }
  sim.changed=true;
 }
 const sectionView={'Rope path':'line',Transmission:'gears',Brakes:'brakes',Drive:'drive',Drum:'drum'};
 function select(id){
  const p=parts.get(id);
  if(p&&(!p.group.visible||p.section==='Transmission'&&!['explode','clear','gears'].includes(mode)||['rotor','field'].includes(id)&&!['brakes','explode','clear'].includes(mode)))change(sectionView[p.section]||'assembly');
  selected=id;list.value=id;
  $('card').innerHTML=p?'<h2>'+p.title+'</h2><small>'+p.location+'</small><p>'+p.description+'</p><p id="notice">'+(mode==='hse'&&m.hazards[id]||p.check)+'</p>':'<p>'+descriptions[mode]+'</p>';
  paint(true);
 }
 list.onchange=()=>select(list.value);
 function pick(e){
  const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster(),candidates=[];
  ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},cam);
  m.root.traverseVisible(o=>{if(o.isMesh&&o.userData.part)candidates.push(o)});
  const hits=ray.intersectObjects(candidates,false),hit=hits.find(h=>h.object.material.opacity>.5)||hits[0];
  select(hit?.object.userData.part||'');
  if(hit)$('info').scrollIntoView({block:'nearest'});
 }
 return {pick,paint,select,view(next){mode=next;select('');$('hint').textContent=mode==='gears'?'Generic two-stage spur reduction · illustrative only':'Drag to rotate · Scroll to zoom · Select a component'}};
};
