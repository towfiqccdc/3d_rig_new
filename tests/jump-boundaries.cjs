const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
const assert=require('node:assert/strict');
setImmediate(()=>{
const samples=run(`(()=>{
scene.updateMatrixWorld(true);WK.enter();WK.build();const s=WK.S;
function test(x,y,z,yaw,go=true){
 Object.assign(s,{x,y,z,yaw,locked:true,grounded:true,vx:0,vy:0,vz:0,jumpT:.15,peak:y,tread:false});
 WK.keys.KeyW=go; WK.keys.ShiftLeft=true;
 let top=y,max=0;
 for(let i=0;i<60;i++){WK.step(.02);top=Math.max(top,s.y);max=Math.max(max,Math.hypot(s.x-x,s.z-z))}
 return [s.x,s.y,s.z,top,max].map(n=>+n.toFixed(3))
}
return {
 rack:test(-4.1,2.15,53.4,Math.PI),
 back:test(-17,.24,51.63,Math.PI),
 corner:test(-21.85,.24,51.63,0,false),
 meeting:test(17,.5,51.5,Math.PI),
 window:test(21,.5,51.5,Math.PI),
 fireExit:test(-17.1,.24,47.4,0),
 meetingExit:test(10.5,.5,47.4,0)
};
})()`);
assert.ok(samples.rack[2]<=54.01 && samples.rack[3]>3,'Rack jump crossed the wire or jump disabled');
for(const k of ['back','corner','meeting','window']){
 const [x,y,z,peak,travel]=samples[k];
 assert.ok(peak>y+.5 && travel<.6 && z<52,k+' '+samples[k]);
}
for(const k of ['fireExit','meetingExit'])assert.ok(samples[k][2]<46,k+' blocked');
console.log('Jump, fence, corner, window and doorway checks passed.');
});
