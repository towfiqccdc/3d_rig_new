// First shift. Only the current round owns changes to the site.
(()=>{
 const $=id=>document.getElementById(id),S=WK.S,cards=window.huntCards,ids=Object.keys(cards);
 const start=$('huntStart'),panel=$('huntBox'),hud=$('huntHud'),cv=renderer.domElement;
 const count=ids.length,limit=30*60;
 let models,round,view='',timer,previousInspection=false;
 const shuffle=list=>{
  const a=list.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
 };
 const button=(id,text,primary=false)=>'<button type="button" id="'+id+'" class="'+(primary?'primary':'')+'">'+text+'</button>';
 function show(kind,title,html,buttons){
  view=kind;panel.dataset.view=kind;
  panel.innerHTML='<header><small>MISSION 01 &nbsp; / &nbsp; FIRST SHIFT</small><h2>'+title+'</h2></header><article>'+html+'<footer>'+buttons+'</footer></article>';
  if(!panel.open)panel.showModal();
  if(document.pointerLockElement){S.keepWalk=true;document.exitPointerLock()}
  for(const k in WK.keys)WK.keys[k]=false;
  S.jx=S.jy=S.vx=S.vz=S.jumpT=0;
  panel.scrollTop=0
 }
 function close(){
  view='';panel.close();document.activeElement?.blur();
  if(WK.on&&!TOUCH&&!document.pointerLockElement)try{cv.requestPointerLock()?.catch(()=>{})}catch{}
 }
 function brief(){
  if(round||WK.on||H2S.on)return;
  show('brief','Your first site inspection',
   '<p>You’re the new HSE engineer. Your supervisor has asked you to find <b>all 30 unsafe conditions in 30 minutes</b>. No pipe transfer is in progress.</p><p>Walk the site. Aim at a hazard or the gap left by missing equipment from within 6 m. Press <b>H</b> to capture the view and file a report. Press <b>J</b> to finish early.</p><p>Each report earns up to 10 points. Identification earns 5, exposure 2 and correction 3. False reports cost 2 points. You can report each condition once.</p>',
   button('later','Cancel')+button('begin','Start inspection',true));
  $('later').onclick=close;$('begin').onclick=begin
 }
 function begin(){
  if(!round){
   previousInspection=$('bInspect').getAttribute('aria-pressed')==='true';
   if(previousInspection)$('bInspect').click();
   WK.enter();WK.build()
  }
  try{if(!models){
    const all={...window.buildHuntModels(),...window.huntYard(),...window.huntRig()};
    for(const id of ids)if(!all[id]?.box?.isBox3||!all[id].set)throw Error('Missing model '+id);
    models=all;
   }}
  catch(err){
   console.error(err);WK.leave();if(previousInspection)$('bInspect').click();
   show('error','Inspection unavailable','The equipment layout did not match this mission. Reload to try again.',button('back','Close'));
   $('back').onclick=close;return
  }
  const active=ids;
  try{
   for(const id of active)models[id].set(true);
  }catch(err){
   for(const id of active)models[id]?.set(false);
   console.error(err);WK.leave();if(previousInspection)$('bInspect').click();
   show('error','Unable to start','Reload the site and try again.',button('back','Close'));
   $('back').onclick=close;return
  }
  renderer.shadowMap.needsUpdate=true;
  round={active,reports:new Map(),penalties:0,until:performance.now()+limit*1000};
  document.body.classList.add('hunting');hud.hidden=false;
  hud.innerHTML='<strong>FIRST SHIFT</strong><time id="remaining"></time><span id="found"></span>'+button('snap','H · Report')+button('end','J · Finish');
  $('snap').onclick=capture;$('end').onclick=confirmEnd;
  close();clearInterval(timer);timer=setInterval(update,250);update()
 }
 function update(){
  if(!round)return;
  if(!WK.on){exit();return}
  const left=Math.max(0,Math.ceil((round.until-performance.now())/1000));
  $('remaining').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
  $('found').textContent=round.reports.size+' / '+count+' reported · '+(count-round.reports.size)+' left';
  if(!left)finish()
 }
 function busy(){return S.slide||S.zip||S.climb||S.scr||S.pop||S.inspecting||document.body.classList.contains('inPeace')}
 function clearHazards(){
  for(const id of round.active)models[id].set(false);
  renderer.shadowMap.needsUpdate=true
 }
 // Also handle exits from the existing Walk site controls before the next paint.
 new MutationObserver(()=>{if(round&&!WK.on)exit()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 function exit(){
  clearHazards();
  clearInterval(timer);round=null;view='';panel.close();hud.hidden=true;
  document.body.classList.remove('hunting');

  if(WK.on)WK.leave();
  if(previousInspection)$('bInspect').click()
 }
 function confirmEnd(){
  if(busy())return;
  show('end','Finish this inspection?','<p>You have reported '+round.reports.size+' of '+count+' conditions. Finish to see your score and any missed hazards.</p>',button('back','Keep looking')+button('review','Finish',true));
  $('back').onclick=close;$('review').onclick=finish
 }
 // Intersect the reticle with actual world bounds, including empty openings.
 function target(){
  camera.updateMatrixWorld();
  const ray=new THREE.Raycaster();ray.setFromCamera({x:0,y:0},camera);
  const origin=ray.ray.origin,hit=new THREE.Vector3();
  let best=6,id=null;
  for(const key of ids){
   const box=models[key].box.clone().expandByScalar(.075);
   if(!ray.ray.intersectBox(box,hit))continue;
   const d=box.containsPoint(origin)?0:hit.distanceTo(origin);
   if(d<best){best=d;id=key}
  }
  if(!id)return null;
  ray.far=Math.max(0,best-.06);
  const visible=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
  const obstacles=WK.gather(origin.x,origin.z,7).filter(it=>visible(it.m)&&!(it.m.material?.transparent&&it.m.material.depthWrite===false)&&ray.ray.intersectsBox(it.box)).map(it=>it.m);
  return ray.intersectObjects(obstacles,false).some(h=>h.distance>.1)?null:id
 }
 function photo(){
  try{
   const c=document.createElement('canvas');c.width=740;c.height=Math.round(740*cv.height/cv.width);
   renderer.render(scene,camera);const ctx=c.getContext('2d');ctx.drawImage(cv,0,0,c.width,c.height);
   ctx.beginPath();ctx.arc(c.width/2,c.height/2,5,0,Math.PI*2);ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
   return c.toDataURL('image/jpeg',.82)
  }catch{return ''}
 }
 function capture(){
  if(!round||busy()||view)return;
  if(performance.now()>=round.until){finish();return}
  const id=target(),image=photo();
  const questions=['What did you observe?','What is the primary exposure?','What action should follow?'];
  const choices=[id,...shuffle(ids.filter(k=>k!==id))].filter(Boolean).slice(0,5);
  const options=()=>shuffle(choices);
  const fields=questions.map((q,i)=>'<label>'+q+'<select id="ans'+i+'" required><option value="">Choose an answer</option>'+options().map(k=>'<option value="'+k+'">'+cards[k][i+1]+'</option>').join('')+'</select></label>').join('');
  show('report','Observation report', (image?'<img alt="Captured inspection view" src="'+image+'">':'')+'<form id="answers">'+fields+'</form>',button('back','Cancel')+'<button class="primary" form="answers">Submit report</button>');
  $('back').onclick=close;
  $('answers').onsubmit=e=>{
   e.preventDefault();
   if(performance.now()>=round.until){finish();return}
   const answers=questions.map((_,i)=>$('ans'+i).value);
   let msg;
   if(round.reports.has(id))msg='Already reported. No points changed.';
   else if(!round.active.includes(id)||answers[0]!==id){
    round.penalties+=2;msg='Observation did not match the selected area. −2 points.'
   }else{
    const score=5+2*(answers[1]===id)+3*(answers[2]===id);
    round.reports.set(id,{score,image,answers});msg=cards[id][0]+' · Report recorded.';
   }
   if(round.reports.size===count){finish();return}
   show('receipt','Inspection log','<p>'+msg+'</p>',button('back','Continue walking',true));$('back').onclick=close;update()
  }
 }
 // Reuse the current inspection workbook and its annotated photos. Only
 // directly related rows are linked. Keep the answer key out of live play.
 const references={
  wind:'001-003',fireMissing:'004-002',tag:'004-003',mixed:'004-005',
  grinder:'005-002',cable:'005-004',diesel:'028-003',drive:'014-002',
  gauge:'014-007',rail:'013-028',eye:'013-027',chain:'026-002',
  stairs:'012-062',rack:'027-001'
 };
 function reference(id){
  const code=references[id],data=window.rigChecklists;
  if(!code||!data)return '';
  const group=data.groups.find(g=>g.id==='HSE-'+code.slice(0,3));
  const row=group?.rows.find(r=>r.id===code);
  if(!row)return '';
  const detail=document.createElement('details'),summary=document.createElement('summary');
  summary.textContent='Inspection reference · '+code+' · '+group.title;
  const content=document.createElement('p');content.textContent=row.text;
  detail.append(summary,content);
  if(id==='chain'){
   const note=document.createElement('p');
   note.textContent='The review shows the three-chain arrangement in item 026-002. Normal Walk uses a simplified single chain.';
   detail.append(note)
  }
  for(const key of row.photos){
   if(!data.images[key])continue;
   const img=new Image();img.dataset.ref=key;img.alt=group.title+' · '+code;
   detail.append(img)
  }
  detail.className='reference';
  return detail.outerHTML
 }
 function finish(){
  clearHazards();
  clearInterval(timer);hud.hidden=true;
  const {reports,penalties,active}=round;
  const elapsed=Math.min(limit,Math.floor(limit+(performance.now()-round.until)/1000));
  const duration=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0');
  const total=Math.max(0,[...reports.values()].reduce((s,r)=>s+r.score,0)-penalties);
  const full=[...reports.values()].filter(r=>r.score===10).length;
  const rows=active.map((id,i)=>{
   const [area,issue,risk,action]=cards[id],r=reports.get(id);
   const answer=(index,label,expected)=>{
    const wrong=r&&r.answers[index]!==id;
    return '<p><strong>'+label+'</strong> '+expected+(wrong?'<span class="miss">Your answer · '+cards[r.answers[index]][index+1]+'</span>':'')+'</p>'
   };
   return '<section class="'+(r?.score===10?'ok':'')+'"><b>'+String(i+1).padStart(2,'0')+' · '+area.toUpperCase()+' · '+(r?r.score+'/10':'MISSED')+'</b><h3>'+issue+'</h3>'+
    answer(1,'Exposure',risk)+answer(2,'Action',action)+reference(id)+
    (r?.image?'<details><summary>Your photograph</summary><img alt="Captured observation" src="'+r.image+'"></details>':'')+
    '<details class="compare" data-key="'+id+'"><summary>Compare both views</summary><div></div></details></section>'
  }).join('');
  show('review','Inspection score · '+total+' / '+count*10,
   '<p>'+reports.size+' found · '+(count-reports.size)+' missed · '+full+' fully correct</p>'+
   '<p>'+duration+' elapsed · '+penalties/2+' false reports · '+penalties+' points deducted</p>'+
   '<nav>'+button('focusHunt','Show missed & partial')+button('printHunt','Print / Save PDF')+'</nav>'+
   rows+'<small style="color:#546370">Training scenario · Follow your approved site procedures.</small>',
   button('exitHunt','Return to site')+button('again','New round',true));
  const filter=$('focusHunt');
  filter.disabled=full===count;
  filter.onclick=()=>{
   const hide=panel.querySelector('article').classList.toggle('focusHunt');
   filter.textContent=hide?'Show all findings':'Show missed & partial'
  };
  for(const info of panel.querySelectorAll('.reference')){
   info.ontoggle=()=>{
    if(info.open)for(const img of info.querySelectorAll('img:not([src])'))img.src=window.rigChecklists.images[img.dataset.ref]
   }
  }
  for(const detail of panel.querySelectorAll('.compare')){
   detail.ontoggle=()=>{
    if(!detail.open||!detail.isConnected||view!=='review')return;
    const host=detail.querySelector('div'),id=detail.dataset.key;
    if(!host.children.length)window.huntComparison(id,models[id],host)
   }
  }
  $('printHunt').onclick=()=>{
   const copy=document.createElement('main');copy.id='huntPrint';
   for(const item of panel.querySelectorAll('header,article > p,section')){
    const row=item.cloneNode(true);
    row.querySelectorAll('.compare,.reference img').forEach(o=>o.remove());
    row.querySelectorAll('details').forEach(o=>o.open=true);
    copy.append(row)
   }
   document.body.append(copy);
   try{window.print()}finally{copy.remove()}
  };
  $('exitHunt').onclick=exit;$('again').onclick=begin
 }
 panel.oncancel=e=>{e.preventDefault();if(view==='review')exit();else close()};
 start.onclick=brief;
 // Temporary cargo is absent from the permanent walking grid.
 const obstacles=['muster','eye','hidden','genAccess','openFuel','label'];
 const step=WK.step;
 WK.step=function(dt){
  if(!round)return step.call(this,dt);
  if(view)return;
  const x=S.x,z=S.z;
  step.call(this,dt);
  if(busy()||Math.hypot(x-S.x,z-S.z)>1)return;
  let blocked=false;
  for(const id of obstacles){
   const {min,max}=models[id].box;
   if(S.y>=max.y||S.y+1.72<=min.y)continue;
   const left=min.x-.22,right=max.x+.22,back=min.z-.22,front=max.z+.22;
   if(S.x<=left||S.x>=right||S.z<=back||S.z>=front)continue;
   if(x<=left||x>=right){S.x=x;S.vx=0;blocked=true}
   else if(z<=back||z>=front){S.z=z;S.vz=0;blocked=true}
  }
  if(blocked)step.call(this,0)
 };
 // The generator entrance marker intersects the obstruction during a hunt.
 const doors=window.DMK;
 if(doors){
  const tick=doors.tick;
  doors.tick=function(t){
   tick(t);
   if(round)for(const marker of doors.list){
    const p=marker.g.position,b=models.genAccess.box;
    if(p.x>b.min.x-1&&p.x<b.max.x+1&&p.z>b.min.z-1&&p.z<b.max.z+1)marker.g.visible=false
   }
  }
 }
 window.addEventListener('mousemove',e=>{if(view)e.stopImmediatePropagation()},true);
 window.addEventListener('keydown',e=>{
  if(view){e.stopImmediatePropagation();return}
  if(!round||busy())return;
  if(['KeyH','KeyJ','KeyE','KeyI','KeyQ','Escape'].includes(e.code)){
   e.stopImmediatePropagation();e.preventDefault();
   if(!e.repeat){if(e.code==='KeyH')capture();if(e.code==='KeyJ'||e.code==='Escape')confirmEnd()}
  }
 },true)
})();
