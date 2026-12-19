const assert=require('node:assert/strict');
const {env}=require('../tools/headless.cjs')(undefined,'','ram.html');
const $=id=>env.document.getElementById(id);
const buttons=$('modes').children;
assert.equal(buttons.length,9);
let callback;
env.requestAnimationFrame=f=>{callback=f};
for(const b of buttons){
  b.onclick();
  for(const id of ['front','fit','plus','minus'])$(id).onclick();
  if(!$('play').hidden){
    $('travel').value=0;$('travel').oninput();$('play').onclick();
    for(let now=1080;now<8000;now+=80)callback(now);
    assert.equal($('travel').value,1000,b.textContent);
    $('play').onclick();callback(1080);
    assert.ok($('travel').value<1000);$('reverse').onclick();callback(1160);
    assert.equal($('travel').value,1000);
  }
}
for(const b of $('choices').children)b.onclick();
const m=env.createRamStudy(new env.THREE.Group()),s=m.sides[1];
assert.equal(m.sides.length,2);
m.pose('flow',0);const color=s.closeFluid.material;
assert.ok(s.closeFluid.visible&&s.slide.position.x>0);
m.pose('flow',1,0,-1);assert.equal(s.slide.position.x,0);assert.equal(color,s.openFluid.material);
m.pose('lock',1);assert.ok(s.screw.position.x<0&&s.screw.rotation.x<0);
m.pose('service',.3);assert.ok(!s.eye.visible);
m.pose('service',1);assert.ok(s.carrier.position.x>1&&s.eye.visible&&s.block.position.y>1);
m.pose('explode',1);assert.ok(s.types[0].crown.position.y>0&&s.types[0].pack.position.x<0);
for(const i of [0,1,2]){
  m.pose('faces',1,i);assert.equal(m.pipe.visible,i!==1);
  assert.equal(s.types.filter(x=>x.g.visible).length,1);assert.ok(s.types[i].g.visible);
}
m.pose('outside');assert.equal(s.carrier.position.x,0);assert.ok(s.cover.visible&&!s.inner.visible);
for(const geo of new Set(m.parts.map(o=>o.geometry)))assert.ok(geo.attributes.position.array.every(Number.isFinite));
console.log('U-type geometry and all nine viewer modes passed.',m.parts.length,'meshes including alternatives.');
