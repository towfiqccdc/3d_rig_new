// The tower uses floor-relative coordinates. Scale the package to the existing bay.
const dwScale=.76,DW=G('drawworks',siteLayout.drawworks[0],FH,siteLayout.drawworks[1]);
DW.scale.setScalar(dwScale);
const updateDrawworks=(()=>{
 const unit=Drawworks.build(true),v=(...xyz)=>new THREE.Vector3(...xyz);
 DW.add(unit.root);
 const winding=Drawworks.drumLine(unit.frame,unit.Y,true);
 const fastGroup=new THREE.Group();fastGroup.userData.nocol=1;D.add(fastGroup);
 const lead=Drawworks.span(fastGroup,.026,new THREE.MeshStandardMaterial({color:0x20252b}));
 const start=v(),end=v(ropeR,47.814,-1.5);
 strut(v(wAt(2.35/5)-.868,2.35,-wAt(2.35/5)+.49),v(ropeR,crownY,SX[SX.length-1]),.026,0x232831,D);
 let previous,level=20;
 return time=>{
  if(time===previous)return level;
  previous=time;
  const n=Drawworks.turns(180+96*Math.sin(time*.32)/dwScale),q=Drawworks.winding(n);
  level=20+(q.length-180)*dwScale/12;
  unit.spindle.rotation.x=n*Math.PI*2;winding(n);
  start.set(DW.position.x+dwScale*q.x,unit.Y*dwScale,DW.position.z+q.radius*dwScale);
  lead(start,end);
  return level;
 };
})();
