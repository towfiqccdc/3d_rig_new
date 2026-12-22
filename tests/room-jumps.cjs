const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
const assert=require('node:assert/strict');
setImmediate(()=>{
const result=run('('+checkRooms.toString()+')()');
console.log(JSON.stringify(result));
assert.equal(result.failures.length,0);
for(const count of Object.values(result.counts))assert.ok(count>0);
});

function checkRooms(){
 scene.updateMatrixWorld(true);
 WK.enter();WK.build();
 const s=WK.S,counts={},failures=[];
 // World X/Z centre, floor, half-widths and open doorway in world coordinates.
 const rooms=[
  ['fire',...siteLayout.fireRoom,.24,6.7,2.7,'-z',-17.1,.8],
  ['meeting',...siteLayout.meetingRoom,.5,8,2.7,'-z',10.5,.65],
  ['guard',-34.2,51.4,.2,1.1,1.3,'-z',-33.6,.5],
  ['driller',...siteLayout.cabin,FH+.08,1.2,1.9,'+z',siteLayout.cabin[0],.55],
  ['doghouseL',-10.9,-2.125,FH+.02,1.9,3.225,'+x',-1.5,.55],
  ['doghouseR',10.9,-2.125,FH+.02,1.9,3.225,'-x',-1.5,.55],
  ['workshopA',...siteLayout.workshopA,.38,2.5,4.5,'+x',siteLayout.workshopA[1]+3.4,.55],
  ['workshopB',...siteLayout.workshopB,.38,2.5,4.5,'+x',siteLayout.workshopB[1]-3.4,.55],
  ...window.__ROOMS().map(r=>{const swapped=Math.abs(Math.sin(r.g.rotation.y))>.5;return [r.id,r.g.position.x,r.g.position.z,.36,swapped?r.hz:r.hx,swapped?r.hx:r.hz]})
 ];
 for(const [name,cx,cz,y,w,d,door,mid,half] of rooms){
  counts[name]=0;
  function probe(x,z,dx,dz){
   Object.assign(s,{x:cx+x,y,z:cz+z,locked:true,tp:false,grounded:true,vx:0,vy:0,vz:0,jumpT:0,peak:y,tread:false,coy:0,yaw:Math.atan2(-dx,-dz),hudT:100});
   WK.keys.KeyW=false;
   for(let i=0;i<5;i++)WK.step(.02);
   // Furniture can displace the initial sample. Test only positions inside the room.
   if(Math.abs(s.x-cx)>=w || Math.abs(s.z-cz)>=d || !s.grounded)return;
   WK.keys.KeyW=WK.keys.ShiftLeft=true;s.jumpT=.15;
   counts[name]++;
   for(let i=0;i<47;i++){
    WK.step(.02);
    const edge=Math.abs(s.x-cx)>w?(s.x<cx?'-x':'+x'):Math.abs(s.z-cz)>d?(s.z<cz?'-z':'+z'):null;
    if(!edge)continue;
    if(edge!==door || Math.abs((edge.endsWith('x')?s.z:s.x)-mid)>half)
     failures.push([name,x,z,edge,+s.x.toFixed(2),+s.y.toFixed(2),+s.z.toFixed(2)]);
    break;
   }
  }
  for(const side of [-1,1]){
   for(const along of [-.6,0,.6]){
    probe(side*(w-.56),along*d,side,0);
    probe(along*w,side*(d-.56),0,side);
   }
   for(const end of [-1,1])probe(side*(w-.56),end*(d-.56),side,end);
  }
  if(name==='meeting'){
   for(const x of [-3,4])probe(x,d-.65,0,1);
   for(const x of [-3,.5,5.5])probe(x,.65-d,0,-1);
  }
  if(name.startsWith('doghouse'))probe(Math.sign(-cx)*(w-.6),-2.3,Math.sign(-cx),0);
  console.log(name,counts[name],failures.filter(f=>f[0]===name));
 }
 return {counts,failures};
}
