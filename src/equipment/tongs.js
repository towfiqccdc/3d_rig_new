// manual tong = Meshy AI hydraulic pipe clamp model (embedded GLB, 40k triangles, red): jaws toward the well, long handle outward, hanger eye on top where the cable from the sheave attaches
let TGEO=null;
function tong(s){const dx=s*Math.SQRT1_2,dz=Math.SQRT1_2,g=G('tongs',3*dx,FH+1,3*dz),rg=G('tongs');g.rotation.y=Math.atan2(-dz,dx);
if(!TGEO){
const HD=meshSpecs["tongs"];
const {geometry:gg,p,ix}=decodeRigMesh("tongs",HD);

const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x14080a),cs=new THREE.Color(0xe0b8b8),[c1,c2]=tdCurv(p,ix,gg.attributes.normal.array,HD.n,2,9);
for(let i=0;i<HD.n;i++){c.setHex(0xb01616);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.5))*.85).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.12);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
gg.setAttribute('color',new THREE.BufferAttribute(cl,3));gg.computeBoundingBox();gg.computeBoundingSphere();TGEO=gg}
const sc=1.2,tm=new THREE.Mesh(TGEO,new THREE.MeshStandardMaterial({color:rigColors.white,vertexColors:true,roughness:.5,metalness:.35}));tm.scale.setScalar(sc);tm.position.set(-1.2+.5*sc,.43*sc,0);tm.castShadow=tm.receiveShadow=true;
const bx=new THREE.Box3(),hv=new THREE.Vector3();tm.raycast=function(rc,hits){bx.copy(TGEO.boundingBox).applyMatrix4(this.matrixWorld);if(rc.ray.intersectBox(bx,hv))hits.push({distance:rc.ray.origin.distanceTo(hv),point:hv.clone(),object:this})};g.add(tm);
// Inboard hanger and outboard return sheave sit below the first mast girt.
const {rod,ring,pad,steel,iron,gold,red,rubber}=floorKit;
const frame=G(null,0,FH,0,rg),z=2.285*Math.SQRT1_2;
frame.scale.x=s;
const bar=(a,b,r,c=iron)=>rod(frame,a,b,r,c);
B(frame,2.77,.16,.19,0xe7e9e6,2.89,4.72,z,.46);
B(frame,.13,.49,.42,steel,4.12,4.83,z);
bar([4.12,4.9,z-.82],[2.63,4.72,z],.06,steel);
bar([4.12,4.9,z+.82],[2.63,4.72,z],.06,steel);
const r=.155,y=4.41,X=3.89;
for(const x of [z+r,X-r]){
 bar([x,y,z-.074],[x,y,z+.074],r,iron);
 for(const t of [-1,1]){
  ring(frame,x,y,z+t*.048,r,.014,steel,'z');
  B(frame,.125,.38,.035,gold,x,y+.12,z+t*.095,.45);
 }
 bar([x,y,z-.14],[x,y,z+.14],.045,steel)
}
bar([z,2.22,z],[z,y,z],.014);
bar([z+r,y+r,z],[X-r,y+r,z],.014);
bar([X,y,z],[X,3.57,z],.014);
ring(frame,z,2.21,z,.05,.013,steel,'z');
bar([z,2.27,z],[z,2.39,z],.028,steel);
// Captive counterbalance with guide rails and bottom stop.
for(const a of [-1,1]){
 B(frame,.042,2.44,.065,iron,X+a*.167,3.16,z);
 B(frame,.42,.07,.27,gold,X,3.16+a*1.19,z);
}
bar([X,2.74,z],[X,3.5,z],.134,iron);
for(const h of [2.82,3.43])bar([X,h-.045,z],[X,h+.045,z],.137,gold);
bar([X,3.48,z],[X,3.61,z],.044,steel);
// Separate reaction post and compact line puller. Lines stay inside the work area.
const end=[3.55*Math.SQRT1_2,1,3.55*Math.SQRT1_2];
pad(frame,4.08,0,2.82,.58,.52);
B(frame,.19,1.12,.19,iron,4.08,.61,2.82,.65);
B(frame,.22,.12,.22,gold,4.08,1.13,2.82);
bar([4.08,.65,2.82],[4.3,.07,2.82],.055);
bar(end,[4.02,.96,2.82],.02);
for(const x of [2.54,3.94])bar([x,.985,2.51+(x-2.51)*.205],[x+.1,.985,2.53+(x-2.51)*.205],.037,steel);
ring(frame,4,.96,2.82,.068,.018,steel,'z');
pad(frame,3.65,0,.12,.55,.68);
B(frame,.26,.93,.32,iron,3.65,.52,.12);
bar([3.8,1,-.18],[3.48,1,.52],.125,red);
bar([3.48,1,.52],[3.38,1,.72],.07,steel);
bar([3.38,1,.72],end,.015,rubber);
bar([3.38,1,.72],[3.34,1,.804],.034,steel);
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
   const a=i*.26-.94;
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
 // Lead block cantilevered from the front-right mast node and side girt.
 const h=4.36,lead=-.225*size,fall=lead+.4,mid=lead+.2;
 const root=[wAt(1)-station.position.x,4.89,wAt(1)-station.position.z];
 const end=[.12,4.72,mid];
 const beam=(a,b,width)=>{
   const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
   const m=B(station,width,v.length(),width,0xe6ecef,...new THREE.Vector3(...a).addScaledVector(v,.5).toArray());
   m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize())
 };
 beam(root,end,.17);
 beam([root[0],4.89,root[2]-.92],[-.15,4.74,mid-.15],.095);
 B(station,.36,.11,.24,steel,0,4.69,mid);
 const axle=(a,b,r,c)=>rod(station,[a,h,mid],[b,h,mid],r,c,28);
 axle(-.07,.07,.2,iron);
 for(const s of [-1,1]){
   B(station,.036,.46,.15,gold,s*.093,h+.13,mid);
   ring(station,s*.05,h,mid,.2,.016,steel,'x')
 }
 axle(-.14,.14,.05,iron);
 rod(station,[0,deck+size*.63,lead],[0,h,lead],.012,iron);
 rod(station,[0,h,fall],[0,1.94,fall],.012,iron);
 C(station,.046,.046,.16,steel,0,1.86,fall);
 ring(station,0,1.75,fall,.047,.015,iron,'z');
 line(station,[[0,1.72,fall],[.025,1.66,fall],[-.048,1.594,fall],[-.088,1.636,fall],[-.078,1.675,fall]],.022,gold);
 rod(station,[-.078,1.675,fall],[.01,1.709,fall],.008,steel)
}
