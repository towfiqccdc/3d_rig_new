// Exercise the assembled virtual rig, including the actual deck and its outriggers.
const assert = require('node:assert/strict');
const {run} = require('../tools/headless.cjs')(undefined,'?bop=parts');
function probeFrame(){
 scene.updateMatrixWorld(true);
 const ray=new THREE.Raycaster();
 function clear(a,b,r){
  const start=V(...a),axis=V(...b).sub(start);
  ray.far=axis.length();
  axis.normalize();
  const up=V(0,1,0),across=V(0,0,1);
  up.addScaledVector(axis,-axis.dot(up)).normalize();
  for(let i=0;i<=12;i++){
   const angle=2*Math.PI*i/12,rr=i===12?0:r;
   ray.set(start.clone().addScaledVector(up,rr*Math.cos(angle)).addScaledVector(across,rr*Math.sin(angle)),axis);
   const hit=ray.intersectObject(F,true)[0];
   if(hit)return hit.point.toArray();
  }
  return true;
 }
 const paths={
  pump:clear([5.4,.9,-1.6],[10,.9,-1.6],.2),
  choke:clear([3.5,2.1,1.6],[9,2.1,1.6],.11),
  kill:clear([-3.5,2.1,-1.6],[-9.6,2.1,-1.6],.13),
  flowline:clear([1.12,9.3,0],[siteLayout.eastTankX-1+siteLayout.mudOffsetX,3.4,0],.17),
  cellar:clear([2.7,1.25,3.8],[2.7,1.25,9.8],.32)
 };
 const sides=[];
 for(const x of [-8.25,8.25]){
  ray.far=12;
  ray.set(V(x,0,5),V(0,1,0));
  const hits=ray.intersectObject(F,true);
  sides.push(hits.map(hit=>hit.point.y));
 }
 return {paths,sides};
}
setImmediate(()=>{
 const result=run('('+probeFrame.toString()+')()');
 console.log(result);
 for(const [name,value] of Object.entries(result.paths))assert.equal(value,true,name+' blocked at '+value);
 for(const heights of result.sides){
  assert(heights.some(y=>y<1.6),'missing skid');
  assert(heights.some(y=>y>8.5&&y<9.8),'missing upper girder');
 }
});
