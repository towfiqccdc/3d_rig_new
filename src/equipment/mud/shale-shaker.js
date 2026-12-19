function buildShaleShakers({G, E, PC, DK, pipe, valve, label, pit, chute, PIT_X}) {
  // ---- 2 shale shakers (2) + header box on tank 1, discharge troughs straight to the mud disposal pit ----
  const hb=G('shaker',E-1,2.6,3);B(hb,.7,.9,5,PC,0,.8,0,.4);[-2,0,2].forEach(z=>B(hb,.5,.35,.2,DK,0,.18,z));
  var SCR=0;
  function shakerScreen(SCX,SCY,L,Wd){const gp=new THREE.PlaneGeometry(L,Wd,36,64);gp.rotateX(-Math.PI/2);const p=gp.attributes.position;
  for(let i=0;i<p.count;i++){const z=p.getZ(i);p.setY(i,.014*Math.abs(Math.sin(z*Math.PI/.05)))}gp.computeVertexNormals();
  const g=new THREE.Group(),m=new THREE.Mesh(gp,new THREE.MeshStandardMaterial({color:0x8d98a3,roughness:.55,metalness:.45,side:THREE.DoubleSide}));g.add(m);
  const gm=new THREE.MeshLambertMaterial({color:0x1f7a3a}),fb=(w,h,d,x,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gm);b.position.set(x,.005,z);g.add(b)};
  fb(L+.08,.03,.04,0,Wd/2+.02);fb(L+.08,.03,.04,0,-Wd/2-.02);fb(.04,.03,Wd,L/2+.02,0);fb(.04,.03,Wd,-L/2-.02,0);
  g.position.set(SCX,SCY,0);g.rotation.z=SCR;return g}
  let SHGEO=null;
  function shakerGeo(){if(SHGEO)return SHGEO;
  const HD=meshSpecs["shale-shaker"];
  const {geometry:gg,p,ix}=decodeRigMesh("shale-shaker",HD);

  const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x020a1c),cs=new THREE.Color(0x8fb4ee),[c1,c2]=tdCurv(p,ix,gg.attributes.normal.array,HD.n,2,9);
  // colours from the reference photo: blue frame and skid, red vibrator motor and screen clamps, grey galvanised posts and screen mesh (same on the back side as the front)
  for(let i=0;i<HD.n;i++){const x=p[i*3],y=p[i*3+1],z=Math.abs(p[i*3+2]);let h=0x1f5fb8;
  if(y>-.05&&Math.abs(x)<.28&&z<.3&&y<.45)h=0xd2301a;
  else if(y>-.30&&y<-.05&&x>.05&&z<.46)h=rigColors.steel;
  else if(z>.5&&y>.1&&y<.5&&x>-.1&&x<.1)h=rigColors.steel;
  c.setHex(h);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.5))*.75).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.1);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
  gg.setAttribute('color',new THREE.BufferAttribute(cl,3));gg.computeBoundingBox();gg.computeBoundingSphere();return SHGEO=gg}
  [4.2,1.8].forEach(zc=>{const g=G('shaker',E+.6,2.6,zc);
  const sm=new THREE.Mesh(shakerGeo(),new THREE.MeshLambertMaterial({color:rigColors.white,vertexColors:true}));sm.scale.setScalar(1.35);sm.position.set(0,.6365*1.35,0);sm.castShadow=sm.receiveShadow=true;g.add(sm);baskets.push(sm);sm.userData.rest=sm.position.clone();sm.add(shakerScreen(-.17,-.12,.9,.8));sm.add(shakerScreen(.37,-.283,1.0,.84));
  pipe(g,[[-1.7,.9,0],[-1.2,.9,0]],.1,PC);
  chute(E+1.95,3.1,zc,2,30.05,2.05);chute(30.05,2.05,zc,2)});label('2  SHALE SHAKERS (2)',E+.6,6,3,'#1d4ed8');
  pipe(pit,[[E+1.6,.55,3],[32.6,.55,3],[32.6,1.55,3],[PIT_X,1.55,3],[PIT_X,1.1,3]],.12,PC);valve(pit,31,.55,3);label('3  SAND TRAP (tank 1, compartment 1) - dump line to pit',E,4.6,-.5,'#b45309');
}
