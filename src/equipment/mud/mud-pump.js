function buildMudPumps({G, PC, ST, HR, pipe, valve, label}) {
  // ---- 2 triplex mud pumps beside the active tank (tank 5), suction manifold on the tank wall, discharge manifold on the west ----
  // triplex mud pump = Meshy AI industrial blue pump (embedded GLB, 90k triangles, mirrored so the fluid end faces west), deep blue like the reference photo with a red pulsation dampener
  let PGEO=null;
  function mudPump(zp,zn){const g=G('pumps',siteLayout.pumpX,0,zp);
  if(!PGEO){
  const HD=meshSpecs["mud-pump"];
  const {geometry:gg,p,ix}=decodeRigMesh("mud-pump",HD);

  const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x072a52),cs=new THREE.Color(0xa8d4f4),[c1,c2]=tdCurv(p,ix,gg.attributes.normal.array,HD.n,2,9);
  for(let i=0;i<HD.n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];let h=0x2a82cc;
  if(y<-.38)h=0x1d6aae;
  if(Math.hypot(x-.44,z-.07)<.17&&y>-.03&&y<.35)h=0xcc231a;
  c.setHex(h);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.5))*.8).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.08);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
  gg.setAttribute('color',new THREE.BufferAttribute(cl,3));gg.computeBoundingBox();gg.computeBoundingSphere();PGEO=gg}
  const pm=new THREE.Mesh(PGEO,new THREE.MeshLambertMaterial({color:rigColors.white,vertexColors:true}));pm.scale.set(-2.42,2.42,2.42);pm.rotation.y=Math.PI;pm.position.set(0,.5254*2.42-.02,0);pm.castShadow=pm.receiveShadow=true;
  g.add(pm);
  pipe(g,[[1.4,.92,-.96],[1.4,.92,-1.25],[-3,.92,-1.25],[-3,.9,-1.1]],.14,HR);
  const wp=G('pumps');pipe(wp,[[22.02,.6,zn],[21.09,.6,zn],[21.09,.404,zn],[21.09,.404,zp+.88]],.15,PC);butter(wp,21.2,.6,zn);return g}
  function butter(g,x,y,z){C(g,.2,.2,.08,ST,x,y,z,14,.6).rotation.z=Math.PI/2;C(g,.17,.17,.12,rigColors.frameSteel,x,y,z,14,.6).rotation.z=Math.PI/2;B(g,.06,.5,.06,rigColors.yellow,x,y+.32,z);B(g,.18,.05,.05,rigColors.charcoal,x,y+.58,z)}
  siteLayout.pumpStations.forEach(point => mudPump(...point));
  const sm=G('pumps');pipe(sm,[[22.48,.6,-27.05],[22.02,.6,-27.05]],.15,PC);pipe(sm,[[22.02,.6,-25.45],[22.02,.6,-28.65]],.17,PC);valve(sm,22.02,.6,-27.05);
  for(const z of [-25.45,-27.05,-28.65]){
    for(const offset of [-.16,.16])C(sm,.217,.217,.047,ST,22.02,.6,z+offset,16,.6).rotation.x=Math.PI/2;
    C(sm,.192,.192,.055,ST,z===-27.05?22.28:21.68,.6,z,16,.6).rotation.z=Math.PI/2;
  }
  label('2 TRIPLEX MUD PUMPS + SUCTION MANIFOLD',19.2,5.2,-28.6,'#be123c');
}
