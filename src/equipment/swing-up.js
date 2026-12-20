// Raised swing-up side assemblies for the walkthrough. Coordinates are scene metres.
function buildSwingUp(parent,floorHeight){
 const paint=new THREE.MeshPhysicalMaterial({color:0x095acb,roughness:.245,metalness:.23,clearcoat:.72,clearcoatRoughness:.16});
 const edge=mat(0x156ce0,.27,.24),web=mat(0x0949a4,.25,.32),steel=mat(0xb2bccc,.65,.3),seat=mat(0x123768,.38,.32);
 const top=floorHeight-.6,soffit=top-1.05;
 const bolts=[],ribs=[],t=new THREE.Object3D();
 function detail(list,x,y,z,w,h,d){
  t.position.set(x,y,z);t.scale.set(w,h,d);t.updateMatrix();list.push(t.matrix.clone());
 }
 // End elevation of a flared hinge lug. Extrude perpendicular to the side frame.
 const profile=new THREE.Shape();
 profile.moveTo(-.71,0);profile.lineTo(.71,0);profile.lineTo(.38,.66);
 profile.quadraticCurveTo(0,1.02,-.38,.66);profile.closePath();
 const cheek=new THREE.ExtrudeGeometry(profile,{depth:.11,bevelEnabled:true,bevelSize:.015,bevelThickness:.012,bevelSegments:2});
 cheek.translate(0,0,-.055);cheek.rotateY(Math.PI/2);
 for(const side of [-1,1]){
  const x=side*8.25,g=G(null,x,0,0,parent);
  g.name=side<0?'Swing-up west':'Swing-up east';
  function girder(a,b,lo,hi){
   const mid=(a+b)/2,len=b-a,h=hi-lo;
   B(g,.28,h-.14,len,web,0,(hi+lo)/2,mid);
   for(const y of [lo+.04,hi-.04])B(g,1,.08,len,edge,0,y,mid);
   const n=Math.ceil(len/1.55);
   for(let i=0;i<=n;i++){
    const z=a+.04+(len-.08)*i/n;
    detail(ribs,x,(hi+lo)/2,z,.92,h-.16,.054);
    for(const sign of [-1,1])for(const y of [lo+.16,hi-.16])
     detail(bolts,x+sign*.151,y,z+.11*(i===n?-1:1),.043,.052,.043);
   }
  }
  girder(-8.5,8.5,soffit,top);
  // Lower the east rail locally beneath the pump line, keeping the bottom flange continuous.
  if(side>0){
   girder(-8.5,-2.08,.2,1.16);girder(-2.08,-1.12,.2,.59);girder(-1.12,8.5,.2,1.16);
  }else girder(-8.5,8.5,.2,1.16);
  function member(z1,y1,z2,y2,width,depth){
   const length=Math.hypot(z2-z1,y2-y1);
   const beam=B(g,depth,length,width,paint,0,(y1+y2)/2,(z1+z2)/2);
   beam.rotation.x=Math.atan2(z2-z1,y2-y1);
   // Narrow projecting edges pick up highlights along the broad flat faces.
   if(width>.35)for(const sign of [-1,1]){
    const lip=B(g,depth+.06,length,.035,edge,0,0,0);
    lip.rotation.copy(beam.rotation);
    lip.position.set(0,0,sign*width/2).applyQuaternion(beam.quaternion).add(beam.position);
   }
  }
  function hinge(z,upper){
   const base=upper?soffit:1.16,dir=upper?-1:1,y=base+dir*.48;
   for(const face of [-1,1]){
    const lug=add(g,cheek,paint,face*.39,base,z);
    if(upper)lug.rotation.x=Math.PI;
    for(const [r,h,dx,m] of [[.26,.055,.47,seat],[.195,.075,.52,steel],[.095,.028,.57,edge]]){
     C(g,r,r,h,m,face*dx,y,z,24).rotation.z=Math.PI/2;
    }
    for(const dz of [-.48,.48])detail(bolts,x+face*.468,base+dir*.15,z+dz,.06,.07,.06);
   }
  }
  // Outer uprights, main inclined legs and triangulated secondary links flank the service bay.
  for(const end of [-1,1]){
   const y0=1.64,y1=soffit-.48;
   const outer=7.52*end,foot=5.93*end,head=2.64*end;
   member(outer,y0,outer,y1,.46,.62);
   member(foot,y0,head,y1,.67,.64);
   for(const z of [outer,foot])hinge(z,false);
   for(const z of [outer,head])hinge(z,true);
   const point=u=>foot+(head-foot)*u;
   const level=u=>y0+(y1-y0)*u;
   member(foot,y0,outer,level(.67),.31,.42);
   member(point(.26),level(.26),end*5.85,y1,.29,.41);
   member(point(.68),level(.68),end*5.51,level(.68),.25,.4);
   member(end*5.51,level(.68),head,y1,.24,.39);
   member(end*5.85,y1,outer,level(.67),.27,.39);
   B(g,.76,.48,.43,paint,0,top-.78,end*5.85);
  }
 }
 // Batch repeated hardware separately from the walkable load-bearing meshes.
 function batch(geo,material,transforms){
  const mesh=new THREE.InstancedMesh(geo,material,transforms.length);
  transforms.forEach((m,i)=>mesh.setMatrixAt(i,m));
  mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;parent.add(mesh);
 }
 const hex=new THREE.CylinderGeometry(1,1,1,6);hex.rotateZ(Math.PI/2);
 batch(hex,steel,bolts);batch(new THREE.BoxGeometry(1,1,1),edge,ribs);
}
