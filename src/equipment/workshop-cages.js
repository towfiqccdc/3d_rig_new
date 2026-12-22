// Workshop storage. Coordinates are metres from the middle of the cage pad.
function buildWorkshopCage(parent,gas,x,z){
  const g=G(null,x,0,z,parent),oxygen=gas==='oxygen';
  g.name=gas+' storage';
  const frame=0x364756,steel=0x97a5ad,trim=oxygen?0xf6c434:0xc8272d;
  const paint=oxygen?0x171b23:0x821f3c;
  const radius=oxygen?.115:.151,shoulder=oxygen?1.29:1.02;
  const deck=.14;
  // A single reusable label texture identifies each bottle as well as the cage.
  const card=document.createElement('canvas');
  card.width=768;card.height=256;
  const q=card.getContext('2d');
  q.fillStyle='#162534';q.fillRect(0,0,768,256);
  q.fillStyle='white';q.fillRect(8,8,752,240);
  q.fillStyle=oxygen?'#ffcf35':'#c8272d';q.fillRect(8,151,752,97);
  q.textAlign='center';q.fillStyle='#162534';q.font='900 116px Arial';
  q.fillText(gas.toUpperCase(),384,122,730);
  q.fillStyle=oxygen?'#162534':'white';q.font='bold 80px Arial';
  q.fillText(oxygen?'OXIDIZER':'FLAMMABLE',384,228,720);
  const labelMap=new THREE.CanvasTexture(card);
  labelMap.anisotropy=4;
  const labelMat=new THREE.MeshBasicMaterial({map:labelMap,toneMapped:false});
  function placard(width,px,py,pz,yaw){
    const panel=add(g,new THREE.PlaneGeometry(width,width/3),labelMat,px,py,pz);
    panel.rotation.y=yaw;panel.castShadow=false;
  }
  // Repeated wire texture keeps the tall mesh visible without modelling each wire.
  const tile=document.createElement('canvas');
  tile.width=tile.height=64;
  const c=tile.getContext('2d');
  c.fillStyle='#455969';c.fillRect(0,0,64,3);c.fillRect(0,0,3,64);
  const wire=new THREE.CanvasTexture(tile);
  wire.wrapS=wire.wrapT=THREE.RepeatWrapping;
  wire.anisotropy=4;
  const mesh=new THREE.MeshBasicMaterial({map:wire,side:THREE.DoubleSide,transparent:true,depthWrite:false});
  function grille(width,px,pz,yaw){
    const geo=new THREE.PlaneGeometry(width,1.82),uv=geo.attributes.uv;
    for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*Math.round(width/.085),uv.getY(k)*21);
    const panel=add(g,geo,mesh,px,1.07,pz);
    panel.rotation.y=yaw;panel.castShadow=false;
  }
  // Exact 2.20 x 1.40 m envelope, including the roof and its hems.
  B(g,2.2,deck,1.4,0x939897,0,deck/2,0);
  B(g,2.2,.065,1.4,steel,0,2.38,0,.5,.45);
  for(let i=-7;i<=7;i++)B(g,.035,.028,1.38,steel,.14*i,2.423,0,.55,.4);
  for(const s of [-1,1]){
    for(const t of [-1,1])B(g,.067,2.22,.067,frame,s*1.015,1.25,t*.60);
    for(const y of [.175,1.98,2.32]){
      B(g,2.04,.06,.05,frame,0,y,s*.60);
      B(g,.05,.06,1.19,frame,1.015*s,y,0);
    }
    grille(1.2,1.015*s,0,Math.PI/2);
    grille(.99,s*.5,.60,0);
    B(g,.035,1.8,.035,frame,s*.026,1.08,.618);
    for(const y of [.38,1.72])C(g,.025,.025,.13,steel,s*.98,y,.638,12,.6,.5);
    B(g,2.08,.30,.03,frame,0,2.15,s*.6);
    B(g,.03,.30,1.18,frame,s*1.015,2.15,0);
  }
  grille(2.03,0,-.6,0);
  B(g,.19,.065,.03,steel,0,.97,.648,.65,.38);
  B(g,.067,.08,.037,0xe5af37,.033,.934,.673);
  B(g,2.06,.05,.04,trim,0,.184,.628);
  placard(1.17,0,2.15,.62,0);
  placard(1.12,1.038,2.15,0,Math.PI/2);
  // Each cylinder is restrained individually to the two horizontal rack rails.
  const heights=[.34,shoulder*.70];
  for(const h of heights)B(g,2.01,.075,.065,steel,0,deck+h,-.22-radius-.035,.6,.38);
  for(const s of [-1,1])B(g,.058,1.12,.065,frame,s*.974,deck+.56,-.22-radius-.035);
  const lathe=profile=>new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),28);
  const R=radius,H=shoulder;
  const bottleGeo=lathe([[0,.012],[R*.76,.012],[R*.94,.037],[R,.075],[R,H],
    [R*.988,H+.028],[R*.94,H+.061],[R*.84,H+.089],[R*.69,H+.113],
    [.056,H+.138],[.049,H+.147],[.049,H+.18],[0,H+.18]]);
  const capGeo=lathe([[.064,0],[.064,.018],[.056,.022],[.056,.143],
    [.052,.164],[.042,.178],[.026,.188],[0,.192]]);
  const restraint=new THREE.CylinderGeometry(R+.009,R+.009,.035,24,1,true,-Math.PI/2,Math.PI);
  const bottleLabel=new THREE.CylinderGeometry(R+.001,R+.001,R*.72,24,1,true,-1.08,2.16);
  for(const offset of [-.735,-.245,.245,.735]){
    const p=G(null,offset,deck,-.22,g);
    p.name=gas+' cylinder';
    add(p,bottleGeo,paint,0,0,0,.32,.33);
    C(p,R+.004,R+.004,.051,frame,0,.028,0,24,.55,.4);
    C(p,.065,.065,.028,steel,0,H+.16,0,24,.66,.34);
    add(p,capGeo,paint,0,H+.174,0,.4,.34);
    C(p,.016,.016,.122,0x0e1215,0,H+.269,0,12).rotation.x=Math.PI/2;
    add(p,bottleLabel,labelMat,0,H-.118,0).castShadow=false;
    for(const h of heights){
      add(p,restraint,steel,0,h,0,.6,.42);
      for(const s of [-1,1])B(p,.015,.035,R+.012,steel,s*(R+.009),h,-R/2,.6,.42);
    }
  }
  return g;
}
