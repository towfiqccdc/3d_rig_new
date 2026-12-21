const assert=require('node:assert/strict');
global.window=global;global.document={};global.THREE=require('../three.min.js');
require('../pump/core.js');require('../pump/animation.js');
for(const f of ['machine','details','line','motion'])require('../drawworks/'+f+'.js');
const m=Drawworks.build(),s=Drawworks.motion(m),site=Drawworks.build(true);
assert(site.spindle.children.length);
assert.equal(new Set(m.parts.map(p=>p.id)).size,31);
assert.equal(m.pads.length,16);
for(const n of [17,39.99,40,40.1,54,79.8,80,110,145]){
 const q=Drawworks.winding(n);
 assert(Math.abs(Drawworks.turns(q.length)-n)<.0001);
 assert(Math.abs(q.x)<=.742);
}
const run=n=>{while(n--)s.step(.1)};
const start=s.height,initial=Drawworks.winding(s.n).length;
s.order('hoist');run(65);
assert(s.layer===2&&s.height>start);
assert(Math.abs(12*(s.height-start)-(Drawworks.winding(s.n).length-initial))<1e-8);
s.order('lower');run(30);assert(s.aux&&s.v<0);
s.order('emergency');s.order('reset');run(10);assert(s.locked&&s.main&&!s.v);
s.order('hoist');run(4);assert(!s.v);
s.order('reset');s.order('cycle');run(155);assert(s.command<0);
s.order('stop');run(12);assert(s.main&&!s.v);
s.order('hoist');run(400);
assert(s.tripped&&s.locked&&s.main&&!s.v&&!s.command&&m.toggle.rotation.z<0);
assert(s.n>Drawworks.tripTurns&&s.n<54);
s.order('reset');s.order('hoist');run(4);assert(!s.v);
s.order('lower');run(12);assert(!s.contact&&!s.tripped&&s.v<0&&m.toggle.rotation.z===0);
console.log('Drawworks checks passed');
