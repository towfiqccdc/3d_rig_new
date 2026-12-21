const assert=require('node:assert/strict');
global.window=global;global.THREE=require('../three.min.js');
for(const n of ['core','power','fluid','suction','discharge','lubrication','animation'])require('../pump/'+n+'.js');
const p=Triplex.create(),site=Triplex.create(true);
assert.equal(new Set(p.parts.map(a=>a.id)).size,p.parts.length);
assert(site.frame.children.length<15);
for(const mode of ['assembled','power','fluid','exploded','cutaway','transparent']){
 p.setMode(mode);p.update(2,true,true);
 for(const {id} of p.parts)p.select(id);
 p.select(null);
}
p.setMode('cutaway');
p.update(.6,false,true);
const positions=p.paths.map(path=>path.dots[0].position.clone());
p.update(.7,false,true);
p.paths.forEach(({dots,curve},i)=>{
 if(!dots[0].visible)return;
 assert(dots[0].position.distanceTo(positions[i])>0);
 for(const dot of dots)assert(curve.curves.some(({v1,v2})=>
  Math.abs(v1.distanceTo(dot.position)+v2.distanceTo(dot.position)-v1.distanceTo(v2))<1e-6));
});
const counts=[0,0,0];
for(let t=0;t<360;t++){
 p.update(t*Math.PI/180,false,true);
 p.motion.trains.forEach(({rod,shoe,ext},i)=>{
  const {ram,fill}=p.motion.pistons[i];
  assert(Math.abs(rod.position.x+1.43*Math.cos(rod.rotation.z)-shoe.position.x)<1e-8);
  assert(Math.abs(rod.position.y+1.43*Math.sin(rod.rotation.z)-1.42)<1e-8);
  assert(shoe.position.x===ext.position.x&&ram.position.x>.99&&ram.position.x<1.65&&fill.scale.y>0);
  const open=p.motion.valves.filter(v=>v.i===i&&v.plug.position.y>v.y);
  const phi=(t+i*120)%360;
  assert.equal(open.length,phi%180?1:0);
  if(open.length){assert.equal(open[0].up,phi>180);counts[i]+=Number(open[0].up)}
  for(const path of p.paths.filter(q=>q.lane===i))assert.equal(path.dots[0].visible,p.strokes[i]===path.stroke);
 });
}
assert.deepEqual(counts,[179,179,179]);
console.log('Full cycle, 6 views, '+p.parts.length+' part selections, '+site.frame.children.length+' site batches passed');
