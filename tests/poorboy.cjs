const assert=require('node:assert/strict');
const load=require('../tools/headless.cjs');
const study=load(undefined,'','poorboy.html'),el=study.env.document.getElementById;
const click=id=>el(id).onclick();
assert.equal(el('parts').children.length,8);
click('inside');assert.match(el('name').textContent,/Baffle/);
click('explode');assert.equal(el('split').hidden,false);
el('spread').value=35;el('spread').oninput();
click('flow');assert.equal(el('playback').hidden,false);
for(const [time,name] of [[.7,/enters/],[3,/baffles/],[7,/vents/],[14,/seal/]]){
  el('progress').value=time;el('progress').oninput();
  assert.match(el('name').textContent,name);
}
click('replay');assert.equal(el('progress').value,0);
click('pause');assert.equal(el('pause').textContent,'Play');
click('outside');assert.equal(el('playback').hidden,true);
const rig=load(undefined,'?bop=parts');
const opened=[];rig.env.open=path=>opened.push(path);
rig.run("sel('gasbuster',true);$('bopStudy').onclick();WK.S.inspecting=true;WK.inspectionKey({code:'Digit6'});WK.S.inspecting=false");
assert.equal(rig.env.document.getElementById('bopStudy').textContent,'Inspect Poor Boy');
rig.run("sel('bop');$('bopStudy').onclick();sel('degasser')");
assert.deepEqual(opened,['poorboy.html','poorboy.html','bop.html']);
assert.equal(rig.env.document.getElementById('bopStudy').hidden,true);
const check=rig.run(`(()=>{
 const vessel=reg.gasbuster[0].children[0],yellow=mat(0xffc300).color;
 let spans=0;reg.gasbuster[1].traverse(m=>{if(m.isMesh&&m.material.color.equals(yellow)&&m.geometry.type==='CylinderGeometry')spans++});
 return [spans,vessel.getObjectByName('vent').children[0].material.color.equals(yellow)]
})()`);
assert.ok(check[0]>=2&&check[1]);
console.log('Poor Boy inspection, shortcut, vent, replay, stage controls and BOP routing passed.');
