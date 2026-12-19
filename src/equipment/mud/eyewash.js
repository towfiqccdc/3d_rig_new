function buildMudEyewash({G}) {
  // Outer walkway opposite the hopper. Sign post faces the rail, basin faces inward.
  {const me=G('mudeye',31.48,2.64,-21.7),SH=1.05;B(me,.52,.05,.74,rigColors.frameSteel,0,SH-.025,0,.5,.5);[-1,1].forEach(a=>[-1,1].forEach(b=>B(me,.05,SH-.05,.05,rigColors.frameSteel,a*.21,(SH-.05)/2,b*.32,.5,.5)));B(me,.44,.03,.66,0x3a3f45,0,.4,0,.5,.5);
  const pr=new THREE.Mesh(new THREE.BoxGeometry(.52,SH,.74),new THREE.MeshBasicMaterial({visible:false}));pr.position.set(0,SH/2,0);me.add(pr);
  C(me,.025,.025,2.1,rigColors.frameSteel,.3,1.05,0,6,.5);B(me,.02,.34,.5,0x16a34a,.27,1.9,0);B(me,.01,.3,.3,0xf5f5f5,.26,1.9,0);
  loadAsset('eyewash.glb',me,{x:0,y:SH,z:0,w:.56,ry:-Math.PI/2})}
}
