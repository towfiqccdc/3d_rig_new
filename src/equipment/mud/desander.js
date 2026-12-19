function buildDesander({G, E, PC, MB, ST, DK, pipe, label, chute, PIT_X, flow}) {
  const ds=G('desander'), x=E+.65, z=-8;
  const green=0x047352, frame=0x04573e, red=0xda2424, silver=0xd3d9dd;
  const mud=0x8b5a2b, clean=0xc9a46a, solids=0x3b3835;
  const skid=new THREE.Group();
  skid.position.set(x,0,z);
  ds.add(skid);
  function flange(px,py,pz,r,axis){
    const joint=new THREE.Group();
    joint.position.set(px,py,pz);
    if(axis==='x')joint.rotation.z=-Math.PI/2;
    if(axis==='z')joint.rotation.x=Math.PI/2;
    skid.add(joint);
    C(joint,r*.94,r*.94,.014,DK,0,0,0,32);
    for(const s of [-1,1])C(joint,r,r,.036,green,0,s*.024,0,32,.3,.3);
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4;
      C(joint,.016,.016,.114,silver,r*.83*Math.cos(angle),0,r*.83*Math.sin(angle),6,.65,.25);
    }
  }

  for(const s of [-1,1]){
    B(skid,.12,.12,2.48,frame,s*.52,2.7,0);
    B(skid,1.04,.12,.11,frame,0,2.7,s*1.15);
    for(const side of [-1,1]){
      B(skid,.16,.045,.16,green,side*.52,2.78,s*1.15);
      B(skid,.09,2.35,.09,green,side*.52,3.935,s*1.15);
    }
    B(skid,1.13,.09,.09,green,0,5.07,s*1.15);
    B(skid,.075,1.94,.065,frame,0,3.96,s*1.15).rotation.z=-.56;
    B(skid,.075,.09,2.3,frame,s*.52,3.29,0);
    B(skid,.065,2.03,.065,frame,-.52,3.96,s*.575).rotation.x=s*.6;
  }
  B(skid,.09,.12,2.4,green,-.52,5.07,0);

  // Open rectangular pan with walls converging at the front discharge.
  const rim=[[-.47,3.19,-1.09],[.47,3.19,-1.09],[.47,3.19,1.09],[-.47,3.19,1.09]];
  const sump=[[.14,2.85,-.14],[.47,2.85,-.14],[.47,2.85,.14],[.14,2.85,.14]];
  const faces=[];
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    faces.push(...rim[i],...rim[j],...sump[i],...sump[i],...rim[j],...sump[j]);
  }
  const hopper=new THREE.BufferGeometry();
  hopper.setAttribute('position',new THREE.Float32BufferAttribute(faces,3));
  hopper.computeVertexNormals();
  const wall=new THREE.Mesh(hopper,new THREE.MeshStandardMaterial({color:green,side:THREE.DoubleSide,roughness:.35}));
  wall.castShadow=wall.receiveShadow=true;
  skid.add(wall);
  B(skid,.33,.04,.28,green,.305,2.85,0);
  for(const s of [-1,1]){
    B(skid,.035,.18,2.21,green,s*.47,3.28,0);
    B(skid,.94,.18,.035,green,0,3.28,s*1.09);
    B(skid,.065,.045,2.24,frame,s*.47,3.37,0);
    B(skid,.94,.045,.065,frame,0,3.37,s*1.09);
  }
  C(skid,.113,.113,.45,green,.685,2.975,0,32).rotation.z=Math.PI/2;
  flange(.74,2.975,0,.16,'x');
  chute(29.95,2.85,z,.6,30.1,2.05);
  chute(30.1,2.05,z,.6);
  flow([[x+.35,2.975,z],[29.95,2.975,z],[30.1,2.12,z],[PIT_X,1.05,z]],solids,1.5,1.2);

  // The external pump and return drop stay at the original tank connections.
  const dp=G('desander',25,0,-5.3);
  B(dp,1.6,.15,.8,DK,0,.08,0,.6);
  C(dp,.3,.3,.25,PC,.45,.5,0,24,.7).rotation.z=Math.PI/2;
  C(dp,.2,.2,.9,MB,-.25,.5,0,24,.5).rotation.z=Math.PI/2;
  B(dp,.62,.16,.3,DK,-.25,.23,0);
  B(dp,.2,.1,.26,DK,.45,.2,0);
  const inlet=[[27.4,.9,-5],[25.7,.9,-5],[25.7,.5,-5.3],[25.45,.5,-5.3],[25.2,.5,-5.3]];
  const feed=[[25.2,5.5,-5.3],[x-.73,5.5,-5.3],[x-.73,5.5,z+1.1],[x-.73,4.83,z+1.1]];
  const outlet=[[x,5.49,z-1.3],[E-.4,5.49,z-1.3],[E-.4,1.2,z-1.3]];
  pipe(ds,[...inlet,...feed],.1,PC);
  pipe(ds,[feed[3],[x-.73,4.83,z-1.07]],.127,green);
  pipe(ds,[[x,5.49,z+1.11],outlet[0]],.14,green);
  pipe(ds,outlet,.1,PC);
  flange(-.73,4.83,-1.07,.18,'z');
  flange(-.73,5.2,1.1,.15,'y');
  flange(0,5.49,1.11,.195,'z');
  flange(0,5.49,-1.13,.195,'z');
  flow([...inlet,...feed,[x-.73,4.83,z-.59]],mud,2.5);
  flow([[x,5.49,z+.78],...outlet],clean,2);

  for(const offset of [-.78,0,.78]){
    const cone=new THREE.Group();
    cone.name='Desander cone';
    cone.position.z=offset;
    skid.add(cone);
    const profile=[[.052,3.49],[.08,3.49],[.08,3.6],[.098,3.62],
      [.284,4.53],[.3,4.56],[.3,4.98],[.315,5],[.315,5.05],
      [.26,5.085],[.117,5.085],[.117,5.17],[.08,5.17]];
    add(cone,new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),40),red,0,0,0,.15,.23);
    B(cone,.265,.07,.13,green,-.39,5.035,0);
    for(const [height,r] of [[3.59,.095],[4.06,.201],[4.56,.316],[5,.324]]){
      C(cone,r,r,.043,silver,0,height,0,40,.65,.23);
      B(cone,.045,.058,.085,ST,r,height,0,.6,.28);
    }
    C(cone,.069,.069,.012,DK,0,3.485,0);
    C(cone,.098,.098,.36,green,0,5.31,0);
    flange(0,5.2,offset,.145,'y');
    // Tangential branch enters off-centre near the cylindrical head.
    const branch=[[x-.73,4.83,z+offset+.19],[x-.15,4.83,z+offset+.19]];
    pipe(ds,branch,.079,green);
    flange(-.41,4.83,offset+.19,.125,'x');
    flow(branch,mud,1.7);
    flow([[x,4.91,z+offset],[x,5.49,z+offset]],clean,1.5);
    flow([[x,4.6,z+offset],[x,3.23,z+offset],[x+.35,2.975,z]],solids,1.2,1);
  }
  label('5a  DESANDER (underflow to pit)',x,7.2,z,'#0369a1');
}

