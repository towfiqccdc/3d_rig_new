const assert=require('node:assert/strict');
const {run,env}=require('../tools/headless.cjs')();
const T=env.THREE;
const exterior=run("BO.getObjectByName('Surface BOP • component assembly')","BOP");
assert(exterior);
const study=run("buildSurfaceStack(new THREE.Group(),{section:true,study:true})","BOP cutaway");
assert.equal(study.layers.length,5);
function collect(root,name){
  const result=[];
  root.traverse(o=>{if(o.name===name)result.push(o)});
  return result;
}
assert.equal(collect(exterior,'Common double ram body').length,1);
assert.equal(collect(exterior,'Bonnet').length,6);
assert.equal(collect(study.root,'Front packer').length,4);
assert.equal(collect(study.root,'Operating piston').length,6);
assert.equal(collect(study.root,'Steel reinforcement').length,13);
for(const i of [0,1,2,3,4]){
  for(const fraction of [0,.5,1]){
    study.pose(i,fraction,.6);
    assert.equal(study.string.visible,i!==3);
    assert(Math.abs(study.layers[2].g.position.y-study.layers[1].g.position.y-1.4)<1e-8);
    for(let j=1;j<=3;j++){
      const pair=collect(study.layers[j].g,'Ram, rod and piston');
      assert.equal(pair.length,2);
      for(const part of pair)assert(Math.abs(part.position.x-(j===3?.47:.30)*(j===i?1-fraction:1))<1e-7);
    }
    const ring=collect(study.root,'Packing unit').find(o=>o.isMesh);
    const p=ring.geometry.attributes.position;
    let min=Infinity;
    for(let j=0;j<p.count;j++)min=Math.min(min,Math.hypot(p.getX(j),p.getZ(j)));
    assert(Math.abs(min-(.255-.075*(i===4?fraction:0)))<1e-5);
    study.root.traverse(o=>{
      if(!o.isMesh)return;
      for(const key of ['position','normal']){
        const a=o.geometry.attributes[key].array;
        for(let j=0;j<a.length;j++)assert(Number.isFinite(a[j]));
      }
    });
  }
}
study.jaws(1);
assert(!study.layers[2].g.visible);
assert(collect(study.layers[1].g,'Front packer').every(o=>o.visible));
assert(!collect(study.layers[1].g,'Cut housing')[0].visible);
study.jaws(null);
assert(study.layers.every(x=>x.g.visible));
run("sel('bop',true);toggleStudy('isolate');renderField();restoreAll();sel(null);WK.enter();WK.leave()","BOP interactions");
const bounds=new T.Box3().setFromObject(exterior);
assert(Math.abs(bounds.min.y-1.71)<.001 && Math.abs(bounds.max.y-8.73)<.001);
console.log('BOP checks passed. Envelope',bounds.min.toArray(),bounds.max.toArray());
