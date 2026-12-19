function hopperLines(x=0){
  return {
    mix:[[x+.17,1,-20.3],[x+.17,3.48,-20.3],[x-.67,3.48,-20.3],[x-.67,3.48,-21.7],[x-.67,3.48,-22.34],[x-.67,1.2,-22.34]],
    guns:[[x-.67,3.48,-20.3],[x-1.23,3.48,-20.3],[x-1.23,2.28,-20.3]]
  };
}

function buildHopper({G,W,PC,MB,ST,DK,YL,BL,pipe,label,valve}){
  const g=G('hopper',W),p=hopperLines();
  // Low grated work deck leaves the east approach open.
  for(const x of [-1.39,.08])B(g,.085,.09,2.76,DK,x,2.685,-22.24);
  for(let i=0;i<7;i++)B(g,1.56,.055,.06,DK,-.655,2.705,-20.9-i*.45);
  for(let i=0;i<23;i++)B(g,.039,.04,2.76,ST,-1.42+i*.07,2.75,-22.24);
  B(g,.045,.04,2.76,YL,.12,2.75,-22.24);
  for(const x of [-1.11,-.23])for(const z of [-22.12,-21.28]){
    B(g,.062,1.34,.062,DK,x,3.44,z);
    B(g,.14,.05,.14,ST,x,2.795,z);
  }
  for(const s of [-1,1]){
    B(g,.96,.075,.06,BL,-.67,4.07,-21.7+s*.42);
    B(g,.06,.075,.9,BL,-.67+s*.44,4.07,-21.7);
  }
  for(const s of [-1,1])B(g,.09,.065,.15,ST,-.67,4.07,-21.7+s*.362);
  // Open stainless funnel and sack-breaking grid over the mixing throat.
  const cone=add(g,new THREE.CylinderGeometry(.56,.115,.68,32,1,true),ST,-.67,4.09,-21.7,.6,.4);
  cone.material=cone.material.clone();cone.material.side=THREE.DoubleSide;
  add(g,new THREE.TorusGeometry(.56,.034,8,32),BL,-.67,4.43,-21.7,.5).rotation.x=Math.PI/2;
  for(const s of [-1,0,1])B(g,1.08,.034,.03,DK,-.67,4.405,-21.7+s*.18);
  B(g,.035,.04,1.07,DK,-.67,4.41,-21.7);
  C(g,.118,.118,.3,BL,-.67,3.63,-21.7);
  C(g,.16,.16,.6,BL,-.67,3.48,-21.7).rotation.x=Math.PI/2;
  for(const z of [-22,-21.4])C(g,.195,.195,.05,ST,-.67,3.48,z).rotation.x=Math.PI/2;
  // Powder sacks stacked on a low pallet beside the funnel.
  for(const x of [-1.28,-.92,-.56])B(g,.1,.085,.92,0x895734,x,2.81,-23.01);
  B(g,.89,.05,.92,0xba8757,-.92,2.875,-23.01);
  for(let i=0;i<3;i++)for(const s of [-1,1]){
    const z=-23.01+s*.212,y=2.98+i*.157,x=-.92+(i%2)*.03;
    add(g,new THREE.SphereGeometry(1,16,10),i===1?0xdfbe89:0xf1e2c4,x,y,z,.04,.9).scale.set(.443,.108,.215);
    B(g,.85,.028,.355,0xd8b885,x,y,z);
    B(g,.145,.016,.22,0x1a7776,x,y+.097,z);
  }
  // Keep walkers from stepping up the rounded sack edges.
  const sacks=new THREE.Mesh(new THREE.BoxGeometry(.90,.64,.92),new THREE.MeshBasicMaterial({visible:false}));
  sacks.position.set(-.91,3.09,-23.01);
  g.add(sacks);
  B(g,1.53,.13,.72,DK,.63,2.705,-20.3);
  B(g,1.12,.23,.36,BL,.67,2.885,-20.3);
  for(const [x,r,w,c] of [[.17,.31,.31,BL],[.46,.145,.3,YL],[.96,.225,.72,MB],[1.34,.21,.08,DK]])
    C(g,r,r,w,c,x,3.11,-20.3).rotation.z=Math.PI/2;
  for(let i=0;i<6;i++)C(g,.24,.24,.024,MB,.71+i*.1,3.11,-20.3).rotation.z=Math.PI/2;
  pipe(g,p.mix,.094,PC);pipe(g,p.guns,.07,PC);
  valve(g,-.95,3.48,-20.3);
  B(g,.38,.035,.035,ST,-.95,3.96,-20.3);
  label('MIXING HOPPER (tank 5)',W-.67,6.2,-21.7,'#15803d');
}
