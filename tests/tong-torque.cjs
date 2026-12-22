const assert=require('node:assert/strict');
const stroke=require('../tong/stroke.js');
for(const side of [-1,1]){
 let peak=0,last=0;
 for(let i=0;i<=1000;i++){
  const q=stroke(i/1000,side);
  const dx=stroke.layout.x*side-q.x,dz=stroke.layout.z-q.z;
  const tensionMoment=(q.z*dx-q.x*dz)*q.force/Math.hypot(dx,dz);
  assert(Math.abs(tensionMoment-side*q.torque)<1e-8);
  assert(q.stroke>=last-1e-8&&q.stroke<.14);
  assert(!q.force||q.grip===1);
  peak=Math.max(peak,q.torque);
  last=q.stroke;
 }
 assert(peak>59&&peak<=60);
 assert.equal(stroke(1,side).torque,0);
 assert(Math.abs(stroke(.78,side).included-Math.PI/2)<1e-9);
}
console.log('Tong stroke checks passed');
