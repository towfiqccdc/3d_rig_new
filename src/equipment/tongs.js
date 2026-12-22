// Local XY wheel plane. The cheeks tie the axle to the supporting steel.
function rigLineBlock(parent,pos,r,start,arc,yaw=0){
 const {ring,rod,steel,gold,iron}=floorKit,b=G(null,...pos,parent);
 b.rotation.y=yaw;
 rod(b,[0,0,-.045],[0,0,.045],r-.014,iron,28);
 for(const t of [-1,1]){
  ring(b,0,0,t*.041,r,.012,steel,'z');
  B(b,.112,.39,.027,gold,0,.135,t*.076);
 }
 rod(b,[0,0,-.109],[0,0,.109],.039,steel);
 add(b,new THREE.TorusGeometry(r,.012,8,32,arc),0x20252b,0,0,0).rotation.z=start;
}
// The live floor always represents drilling. Only the isolated connection
// study engages the tongs, with no top drive turning the string.
function tong(s){
const {rod,ring,pad,steel,iron,gold,red,rubber}=floorKit;
const frame=G('tongs',0,FH,0),z=2.1-.715*Math.sin(.38);
frame.scale.x=s;
const bar=(a,b,r,c=iron)=>rod(frame,a,b,r,c);
const layout=tongStroke.layout,h=1.12;
const lever=TongKit.group(frame,2.56,h,1.91,'Parked tong');
lever.rotation.y=-.52;
const {pivot,latchPivot}=TongKit.lever(lever,1,.19,false);
latchPivot.rotation.y=1.3;
pivot.name='Open tong jaw';
pivot.rotation.y=-1.52;
const at=(u,v)=>TongKit.V(u,v,0).applyQuaternion(lever.quaternion).add(lever.position).toArray();
const eye=at(.41,.51),end=at(layout.arm,0);
const x=2.13,X=3.00,r=.155,y=14.51,seat=wAt(3);
// Short braced hanger on the 15 m side girt, clear of the pipe setback.
B(frame,seat-1.99,.22,.18,0xe7e9e6,(seat+1.99)/2,14.88,z);
B(frame,.21,.32,.43,steel,seat,14.88,z);
for(const t of [-1,1])bar([seat,14.88,z+t*.91],[2.23,14.88,z],.052,steel);
rigLineBlock(frame,[x+r,y,z],r,Math.PI/2,Math.PI/2);
rigLineBlock(frame,[X-r,y,z],r,0,Math.PI/2);
bar(eye,[x,y,z],.012).name='Tong suspension';
bar([x+r,y+r,z],[X-r,y+r,z],.012);
bar([X,y,z],[X,6.5,z],.012);
const toward=(a,b,t)=>a.map((u,i)=>u+(b[i]-u)*t);
bar(toward(eye,[x,y,z],.003),toward(eye,[x,y,z],.014),.025,steel);
// Guided basket carried on brackets from the 5 m and 10 m girts.
for(const h of [5,10]){
 const leg=wAt(h/5);
 // Fork the upper bracket around the counterweight rope.
 const sides=h===10?[-1,1]:[0];
 for(const t of sides){
  B(frame,leg-X+.18,.105,t?.18:.52,steel,(leg+X)/2,h-.11,z+t*.17);
  B(frame,.41,.095,t?.125:.36,gold,X,h-.17,z+t*.12);
 }
}
for(const t of [-1,1])B(frame,.05,5,.06,iron,X,7.36,z+t*.161);
bar([X,5.47,z],[X,6.39,z],.128,iron);
for(const h of [5.48,5.65,6.19,6.39])bar([X,h-.04,z],[X,h+.04,z],.14,gold);
bar([X,6.38,z],[X,6.52,z],.043,steel);
// A short hook-back on the front mast leg holds the hanger away from well centre.
const corner=wAt(1.56/5);
B(frame,.35,.16,.35,steel,corner,1.56,corner);
ring(frame,corner,1.56,corner-.205,.075,.016,gold,'x');
const tie=[corner,1.56,corner-.25];
bar(eye,tie,.014,rubber).name='Corner hook-back';
bar(toward(eye,tie,.89),toward(eye,tie,.96),.025,steel);
floorKit.line(frame,[toward(eye,tie,.96),[corner,1.51,corner-.24],
 [corner,1.54,corner-.17],[corner,1.59,corner-.2]],.014,gold);
// Three-dimensional unloaded leads. Place the ferrules on the same curves.
function slackLine(name,a,b,sag,r){
 const points=Array.from({length:9},(_,i)=>{
  const t=i/8,p=toward(a,b,t);
  p[1]-=4*sag*t*(1-t);
  return p
 });
 const rope=floorKit.line(frame,points,r,rubber);
 rope.name=name;
 return t=>rope.geometry.parameters.path.getPoint(t).toArray()
}
const [cx,cz]=siteLayout.drawworks;
const headX=layout.x+s*cx,postX=layout.postX+s*cx,postZ=cz+layout.postZ-layout.z;
const head=TongKit.cathead(frame,headX,cz,1.46);
head.base.name=s<0?'Make-up cathead':'Break-out cathead';
head.base.rotation.y=Math.atan2(end[0]-headX,end[2]-cz);
const cable=slackLine('Tong pull line',[headX,1.46,cz],end,.54,.014);
bar(cable(.285),cable(.315),.043,steel);
bar(cable(.293),cable(.307),.051,gold);
bar(cable(.974),cable(.993),.028,steel);
pad(frame,postX,0,postZ,.46,.48);
B(frame,.17,1.06,.17,iron,postX,.59,postZ);
B(frame,.2,.08,.2,gold,postX,1.15,postZ);
const anchor=[postX,1.06,postZ+.119];
ring(frame,...anchor,.059,.014,steel,'z');
slackLine('Backup restraint',anchor,at(layout.arm-.09,0),.47,.015);
}
// Single utility air tugger. The fall is parked beside the winch.
{
 const station=G('tugger',6.05,FH,5.23),{rod,ring,line,pad,iron,steel,gold,red,rubber}=floorKit;
 const deck=.55,size=.84,blue=0x314e5e;
 // Four feet and a braced cradle under the winch skid. Controls face the front lane.
 for(const side of [-1,1]){
   const x=.586*side;
   for(const z of [-.31,.31]){
     pad(station,x,0,z,.207,.192,.033);
     B(station,.086,.48,.086,blue,x,.274,z,.52);
   }
   B(station,.09,.09,.8,blue,x,.505,0);
   B(station,.075,.068,.7,blue,x,.116,0);
   rod(station,[x,.13,-.31],[x,.49,.31],.03,steel);
   B(station,1.36,.085,.084,blue,0,.507,side*.31);
   B(station,1.22,.06,.068,blue,0,.113,side*.31);
   rod(station,[x,.14,-.31],[0,.487,-.31],.031,steel);
 }
 const g=G(null,0,deck,0,station);g.scale.setScalar(size);
 const ax=(x,X,y,z,r,c)=>rod(g,[x,y,z],[X,y,z],r,c,32);
 pad(g,0,0,0,1.65,.98,.095);
 for(const s of [-1,1]){
   B(g,1.59,.105,.098,iron,0,.146,s*.34);
   const x=.425*s;
   B(g,.095,.52,.63,gold,x,.447,0,.4);
   ax(x-.058,x+.058,.63,0,.332,gold);
   ax(.32*s,.365*s,.63,0,.319,iron);
   ax(.48*s,.55*s,.63,0,.164,steel);
   for(let i=0;i<8;i++)ax(x+.055*s,x+.08*s,.63+.253*Math.cos(i*Math.PI/4),.253*Math.sin(i*Math.PI/4),.023,iron);
 }
 ax(-.32,.32,.63,0,.21,iron);
 for(let i=0;i<31;i++)ring(g,-.3+.02*i,.63,0,.218,.009,steel,'x');
 ax(-.78,-.5,.63,0,.206,0x24516b);
 for(let i=0;i<6;i++)ring(g,-.735+.032*i,.63,0,.208,.009,iron,'x');
 ax(.52,.738,.63,0,.207,red);
 ring(g,.71,.63,0,.21,.019,iron,'x');
 for(let i=0;i<=9;i++){
   const a=i*.21-.52;
   ax(-.426,.426,.63+.352*Math.cos(a),.352*Math.sin(a),.013,gold)
 }
 B(g,.23,.15,.23,iron,-.63,.82,.19);
 rod(g,[-.63,.84,.23],[-.63,.975,.49],.022,steel);
 add(g,new THREE.SphereGeometry(.054,16,10),red,-.63,.975,.49).name='Standing throttle';
 B(g,.14,.14,.13,gold,-.62,.696,.267);
 rod(g,[-.62,.696,.32],[-.62,.696,.395],.052,red);
 line(station,[[-.63,1.04,.045],[-.687,.89,.16],[-.66,.65,.18],[-.52,.54,.17],[-.52,.04,.17]],.023,rubber);
 for(const y of [.065,.22,.305])C(station,.04,.04,.05,0xc59743,-.52,y,.17);
 B(station,.09,.08,.09,steel,-.52,.26,.17);
 B(station,.16,.023,.04,red,-.47,.26,.232);
 // Auxiliary sheave below a braced extension of the right crown beam.
 const rig=G(null,-6.05,0,-5.23,station);
 const beam=(a,b,w)=>{
  const u=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(u);
  B(rig,w,d.length(),w,0xe6ecef,...u.addScaledVector(d,.5).toArray())
   .quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
 };
 const hub=[2.15,44.50,1.28],seat=[2.15,44.92,1.28];
 beam([1.1,45.08,1.1],seat,.2);
 beam([1.1,45.08,.08],seat,.11);
 beam([wAt(8.8),44,wAt(8.8)],seat,.105);
 B(rig,.34,.15,.31,steel,...seat);
 B(rig,.19,.12,.21,gold,2.15,44.81,1.28);
 rigLineBlock(rig,hub,Math.SQRT2*.16,0,Math.PI,-Math.PI/4);
 rod(rig,[6.05,deck+.63*size,5.23-.225*size],[2.31,44.5,1.44],.012,rubber).name='Tugger winding line';
 const x=5.05,z=2.95;
 rod(rig,[1.99,44.5,1.12],[x,1.64,z],.012,rubber).name='Tugger hook line';
 // Weighted swivel and latched hook, parked at a dedicated eye.
 const hook=G(null,x,0,z,rig);
 C(hook,.029,.029,.145,steel,0,1.58,0);
 C(hook,.063,.085,.18,iron,0,1.43,0);
 for(const h of [1.37,1.48])C(hook,.084,.084,.026,gold,0,h,0);
 C(hook,.04,.04,.08,steel,0,1.306,0);
 ring(hook,0,1.244,0,.047,.015,iron,'z');
 line(hook,[[0,1.21,0],[.035,1.12,0],[-.047,1.055,0],[-.09,1.09,0],[-.079,1.145,0]],.021,gold);
 rod(hook,[-.079,1.145,0],[.01,1.195,0],.008,steel);
 pad(hook,-.04,0,0,.31,.31);
 B(hook,.09,.91,.09,iron,-.04,.51,0);
 B(hook,.16,.04,.16,gold,-.04,.96,0);
 ring(hook,-.04,1.045,0,.072,.014,steel,'x');
}
