function centrifugeLines(x=0){
  return {
    feed:[[x-.98,1,-13],[x-.98,3.61,-13],[x-.98,3.61,-14.16],[x+.43,3.61,-14.16],[x+.43,3.61,-15.52]],
    liquid:[[x+.43,3.61,-15.52],[x+.43,1.2,-15.52]]
  };
}

function buildCentrifuge({G,E,YL,PC,BL,MB,ST,DK,pipe,label,chute}){
  const g=G('centrifuge',E),p=centrifugeLines();
  const drum=(x,y,z,r,len,c,r2=r)=>{
    C(g,r,r2,len,c,x,y,z,28,.54).rotation.x=Math.PI/2;
  };
  // Split housing, tapered solids end, bearing blocks and differential.
  B(g,1.86,.15,3.96,DK,.43,2.715,-16.4);
  B(g,.78,.42,2.52,BL,.43,3,-16.22);
  drum(.43,3.61,-16,.445,1.98,ST);
  drum(.43,3.61,-17.38,.445,.78,ST,.24);
  B(g,.96,.06,2.02,BL,.43,3.61,-16);
  for(const z of [-15.02,-16.98,-17.79]){
    const r=z===-17.79?.255:.46;
    drum(.43,3.61,z,r,.075,BL);
  }
  for(const z of [-14.82,-18]){
    B(g,.52,.83,.31,BL,.43,3.205,z);
    drum(.43,3.61,z,.245,.44,DK);
  }
  drum(.43,3.61,-18.24,.19,.23,BL);
  for(const s of [-1,1]){
    const x=.43+s*.68,z=s>0?-15.26:-17.43;
    B(g,.38,.27,.87,BL,x,2.925,z);
    drum(x,3.26,z,.208,.94,MB);
    for(let i=-2;i<=2;i++)drum(x,3.26,z+i*.12,.226,.037,MB);
    B(g,.88,.65,.18,YL,.43+s*.34,3.44,s>0?-14.77:-17.96);
  }
  // Centrifugal feed pump and coupling guard.
  B(g,.62,.12,1.51,DK,-.98,2.7,-12.68);
  B(g,.36,.21,1.18,BL,-.98,2.865,-12.6);
  drum(-.98,3.08,-13,.27,.29,BL);
  drum(-.98,3.08,-12.73,.135,.26,YL);
  drum(-.98,3.08,-12.27,.19,.66,MB);
  for(const z of [-12.45,-12.3,-12.15])drum(-.98,3.08,z,.204,.04,MB);
  pipe(g,p.feed,.074,PC);pipe(g,p.liquid,.12,PC);
  C(g,.13,.13,.045,ST,-.98,3.4,-13);
  B(g,.53,.53,.54,PC,.43,3.14,-17.72);
  B(g,.92,.065,.54,PC,.84,3.1,-17.8);
  for(const s of [-1,1])B(g,.93,.15,.04,PC,.84,3.18,-17.8+s*.27);
  chute(29.7,3.1,-17.8,.54,30.1,2.05);chute(30.1,2.05,-17.8,.54);
  label('6  DECANTER CENTRIFUGE',E+.43,6.2,-16.2,'#be123c');
}
