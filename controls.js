for(const key in views)$('view').add(new Option(key,key));
$('view').onchange=e=>{
 const [x,y,z,d,h,v]=views[e.target.value];sel(null);closePanel();tg2.set(x,y,z);di2=d;th=h;ph=v;e.target.blur()
};
function panel(open){
 $('side').classList.toggle('closed',!open);$('tg').setAttribute('aria-expanded',open);
 $('tg').textContent=open?'Close  ×':'Equipment  ·  '+DATA.length
}
function closePanel(){panel(false)}
$('tg').onclick=()=>panel($('side').classList.contains('closed'));
new MutationObserver(()=>{syncPart()}).observe(info,{childList:true});
const equipmentSearch = new Map(DATA.map(([id, name]) => [id, [id, name, inspectionViews[id].viewId, inspectionViews[id].category].join(' ').toLowerCase()]));
$('filter').oninput=e=>{
 const term=e.target.value.trim().toLowerCase();let hits=0;
 for(const b of list.children){b.hidden=!equipmentSearch.get(b.dataset.id).includes(term);if(!b.hidden)hits++}
 $('none').hidden=!!hits;info.hidden=!!term;$('side').scrollTop=0
};
list.addEventListener('click',()=>{info.hidden=false;$('side').scrollTop=0});
$('bR').addEventListener('click',()=>{restoreAll();$('view').selectedIndex=0;$('filter').value='';$('filter').dispatchEvent(new Event('input'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!WK.on)closePanel()});
if(TOUCH)$('hint').textContent='Drag to orbit  ·  Pinch to zoom  ·  Tap to inspect';
if(location.href && /[?&]bop=(parts|original)(?:&|$)/.test(location.search))sel('bop',true);
closePanel();$('boot').remove();window.onerror=null;
function syncPart(){
 $('partTools').hidden=!sid;
 $('partName').textContent=DATA.find(x=>x[0]===sid)?.[1]||'';
 $('restoreTools').hidden=!removedParts.length&&!study;
 $('undoPart').hidden=!removedParts.length;
 $('returnSite').textContent='Show all'+(removedParts.length?' · '+removedParts.length+' hidden':'');
 $('isolate').setAttribute('aria-pressed',study?.mode==='isolate');
 $('fadeRest').setAttribute('aria-pressed',study?.mode==='fade');
 document.body.classList.toggle('study',!!study);
}
$('bopStudy').onclick=()=>window.open(sid==='tongs'?'tongs.html':sid==='drawworks'?'drawworks.html':sid==='pumps'?'pump.html?unit='+(sgs?.[0]?.userData.unit||1):sid==='gasbuster'?'poorboy.html':sid==='shaker'?'shaker.html':'bop.html','_blank','noopener');
$('centerPart').onclick=()=>focusRig(sid,hl.box,sgs?.[0]);
$('isolate').onclick=()=>toggleStudy('isolate');
$('fadeRest').onclick=()=>toggleStudy('fade');
$('hidePart').onclick=()=>{
 if(!sid)return;
 removedParts.push(new Set(sgs||reg[sid]));sel(null);closePanel();renderer.shadowMap.needsUpdate=true;syncPart()
};
$('details').onclick=()=>{info.hidden=false;panel($('side').classList.contains('closed'))};
$('clearPart').onclick=()=>{if(WK.S.inspecting)WK.resumeWalk();else{sel(null);closePanel()}};
$('resumeWalk').onclick=()=>WK.resumeWalk();
for(const [id,key] of Object.entries({centerPart:'1',isolate:'2',fadeRest:'3',hidePart:'4',details:'5',bopStudy:'6',undoPart:'U',returnSite:'0',clearPart:'Esc'})){
 $(id).dataset.walkKey=key;
}
$('undoPart').onclick=()=>{removedParts.pop();renderer.shadowMap.needsUpdate=true;syncPart()};
$('returnSite').onclick=restoreAll;
new ResizeObserver(()=>document.body.style.setProperty('--dock',($('bar').offsetHeight+23)+'px')).observe($('bar'));
syncPart()
