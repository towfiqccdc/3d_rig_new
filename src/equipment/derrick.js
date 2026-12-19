// JJ450/45-K visual interpretation. Coordinates are relative to the existing floor.
const FH=siteLayout.floorHeight,D=G('derrick',0,FH,0),dm=mat(0xf7f8f6,.18,.48),bm=mat(0xe8edf0,.19,.55);
const wAt=i=>4.5-3.4*i/9,P=(sx,sz,i)=>new THREE.Vector3(sx*wAt(i),i*5,sz*wAt(i)),cn=[[1,1],[-1,1],[-1,-1],[1,-1]];
{
 const steel=mat(0xcad3da,.32,.51),dark=mat(0x29343f,.7,.4),up=new THREE.Vector3(0,1,0);
 const bolts=[],bolt=(x,y,z,side)=>{const t=new THREE.Object3D();t.position.set(x,y,z);if(side)t.rotation.z=Math.PI/2;else t.rotation.x=Math.PI/2;t.updateMatrix();bolts.push(t.matrix)};
 function member(a,b,w,d,m){
   const v=b.clone().sub(a),o=B(D,w,v.length(),d,m);
   o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(up,v.normalize());
 }
 for(const [sx,sz] of cn){
   const foot=P(sx,sz,0);foot.y=.55;
   const top=P(sx,sz,9);
   // Wide flange chords. Keep the web and both flanges parallel to the batter.
   member(foot,top,.09,.37,bm);
   for(const s of [-1,1]){
     const offset=new THREE.Vector3(0,0,s*.207);
     member(foot.clone().add(offset),top.clone().add(offset),.416,.054,dm);
   }
   B(D,.41,.54,.42,steel,foot.x,.68,foot.z);
   for(let i=1;i<9;i++){
     const {x,y,z}=P(sx,sz,i);
     B(D,.38,.54,.39,steel,x,y,z);
     B(D,.45,.63,.055,bm,x,y,z+sz*.255);
     B(D,.055,.63,.45,bm,x+sx*.215,y,z);
     for(const a of [-.145,.145])for(const b of [-.216,0,.216]){
       bolt(x+a,y+b,z+sz*.30,false);bolt(x+sx*.26,y+b,z+a,true);
     }
   }
   B(D,.47,.1,.47,steel,top.x,44.95,top.z);
 }
 const fasteners=new THREE.InstancedMesh(new THREE.CylinderGeometry(.035,.035,.05,6),dark,bolts.length);
 bolts.forEach((m,i)=>fasteners.setMatrixAt(i,m));D.add(fasteners);
 // Keep the broad face of each side strap parallel to the battered side plane.
 function strap(a,b,sx){
   const along=b.clone().sub(a).normalize();
   const normal=new THREE.Vector3(sx,3.4/45,0).normalize();
   const rotation=new THREE.Matrix4().makeBasis(normal,along,normal.clone().cross(along));
   const part=(t,depth,length,width,offset)=>{
     const o=B(D,depth,length,width,dm);
     o.position.lerpVectors(a,b,t).addScaledVector(normal,offset);
     o.quaternion.setFromRotationMatrix(rotation);
   };
   part(.5,.076,a.distanceTo(b),.165,0);
   for(const t of [.32/a.distanceTo(b),1-.32/a.distanceTo(b)])part(t,.045,.64,.285,.058);
 }
 for(let k=1;k<4;k++){
   const [sx,sz]=cn[k],[nx,nz]=cn[(k+1)%4];
   for(let i=0;i<9;i++){
     const a=P(sx,sz,i),b=P(nx,nz,i),c=P(sx,sz,i+1),d=P(nx,nz,i+1);
     if(k===2){
       if(!i)a.y=b.y=.86;
       const mid=a.clone().lerp(d,wAt(i)/(wAt(i)+wAt(i+1)));
       member(a,d,.117,.117,bm);
       for(const end of [b,c])member(mid,end,.117,.117,bm);
       B(D,.36,.29,.18,steel,mid.x,mid.y,mid.z);
     }else if(i>0){
       const forward=(i%2===1)===(sz>0);
       strap(forward?a:b,forward?d:c,sx);
     }
     B(D,k===2?2*wAt(i+1):.14,.22,k===2?.14:2*wAt(i+1),dm,(c.x+d.x)/2,c.y-.11,(c.z+d.z)/2);
   }
 }
}

// First-section deadline anchor on the right rear chord. The line is drawn
// separately from the animated falls, in floor coordinates.
{
 const y=2.35,w=wAt(y/5),x=w-.51,z=-w+.49,ink=0x232831;
 B(D,.76,.92,.16,bm,w-.27,y,-w+.22);
 for(const a of [-.32,.32])B(D,.81,.1,.47,dm,w-.3,y+a,-w+.18);
 C(D,.34,.34,.26,rigColors.red,x,y,z,32).rotation.x=Math.PI/2;
 for(const a of [-.124,.124])C(D,.404,.404,.046,rigColors.red,x,y,z+a,32).rotation.x=Math.PI/2;
 C(D,.137,.137,.13,rigColors.steel,x,y,z+.17,16).rotation.x=Math.PI/2;
 for(const a of [-.06,0,.06])add(D,new THREE.TorusGeometry(.358,.026,6,36),ink,x,y,z+a);
 B(D,.25,.14,.22,rigColors.yellow,x+.28,y-.29,z);
}
