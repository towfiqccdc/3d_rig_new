function degasserLines(x=0){
  return {
    feed:[[x,1,-2.05],[x,4.06,-2.05],[x,4.06,-3.2]],
    out:[[x,3.45,-3.2],[x,3.45,-4.35],[x,1,-4.35]],
    gas:[[x,4.55,-3.2],[x,5.24,-3.2],[x-.91,5.24,-3.2],[x-.91,3.11,-3.2],[x-.91,3.11,-3.63],[x-.91,5.62,-3.63]]
  };
}

function buildDegasser({G,E,PC,MB,DK,ST,RD,pipe,label,dial}) {
  const g=G('degasser',E), green=0x168454, trim=0x0b553c;
  B(g,1.84,.12,2.68,DK,-.385,2.7,-3.2);
  for(const s of [-1,1]){
    B(g,.11,.66,.78,trim,s*.37,3.09,-3.2);
    B(g,.23,.06,.94,ST,s*.37,2.79,-3.2);
  }
  C(g,.54,.54,1.54,green,0,4.05,-3.2,32,.32);
  for(const y of [3.28,4.82]){
    add(g,new THREE.SphereGeometry(.54,28,14),green,0,y,-3.2,.32).scale.y=.46;
    C(g,.58,.58,.074,trim,0,y,-3.2,32,.5);
    for(let i=0;i<12;i++)C(g,.021,.021,.105,ST,.556*Math.cos(i*Math.PI/6),y,-3.2+.556*Math.sin(i*Math.PI/6),6,.6);
  }
  // Hinged side cleanout facing the pit-side deck.
  for(const [x,r,c] of [[.51,.34,trim],[.59,.3,green],[.64,.21,trim]])
    C(g,r,r,.09,c,x,4,-3.2,24,.45).rotation.z=Math.PI/2;
  for(const s of [-1,1])B(g,.17,.09,.14,ST,.59,4+s*.17,-3.45);
  B(g,.14,.23,.045,ST,.67,4,-3.03);
  B(g,.51,.16,1.37,trim,-.91,2.84,-2.93);
  B(g,.28,.12,.84,trim,-.91,2.96,-2.92);
  C(g,.215,.215,.46,trim,-.91,3.11,-3.18).rotation.x=Math.PI/2;
  C(g,.2,.2,.64,MB,-.91,3.11,-2.64).rotation.x=Math.PI/2;
  for(let i=0;i<5;i++)C(g,.218,.218,.024,MB,-.91,3.11,-2.45-i*.095).rotation.x=Math.PI/2;
  const p=degasserLines();
  pipe(g,p.feed,.105,PC);pipe(g,p.out,.105,PC);pipe(g,p.gas,.058,RD);
  for(const z of [-2.05,-4.35])C(g,.165,.165,.065,ST,0,2.86,z);
  pipe(g,[[-.31,4.5,-2.81],[-.75,4.5,-2.81]],.035,ST);
  dial(g,-.75,4.5,-2.81);
  label('4  VACUUM DEGASSER',E,6.4,-3.2,'#6d28d9');
}
