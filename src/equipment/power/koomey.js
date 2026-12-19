function buildKoomey({DK, ST, MB, shell, louver, sign, dial, ext, steps}) {
  // ---------------- BOP control room (Koomey unit): accumulator bottles, pumps, reservoir and control manifold inside ----------------
  const g=G('koomey',siteLayout.koomey[0],0,siteLayout.koomey[1]),w=4.2,d=5,h=2.8;shell(g,w,d,h,0xc62d24);[-1,1].forEach(s=>B(g,.03,.14,d,0xf1f5f9,s*(w/2+.07),.62,0));
  B(g,.9,2,.06,0x7d8a8a,1,1.4,d/2+.07,.3,.5);B(g,.4,.4,.07,0x1b2833,1,1.9,d/2+.09,.1,.3);B(g,.3,.05,.06,rigColors.charcoal,.6,1.35,d/2+.11);B(g,1.4,.06,.9,0x55688a,1,2.55,d/2+.5,.4,.5).rotation.x=-.1;[-.6,.6].forEach(s=>C(g,.03,.03,1.4,0x4b5563,1+s,1.8,d/2+.9,6,.6));steps(g,1,d/2+.35,1);
  louver(g,-w/2-.05,2,-1.2,1.2,.9,'x');louver(g,-w/2-.05,2,1.2,1.2,.9,'x');B(g,.9,.5,.9,ST,-1,3.5,-1,.6,.5);C(g,.5,.5,.1,rigColors.charcoal,-1,3.78,-1,16,.6);[0,1,2].forEach(k=>B(g,.9,.02,.04,ST,-1,3.8,-1).rotation.y=k*Math.PI/3);C(g,.06,.06,.7,ST,1.3,3.6,-1.5,8,.6);
  C(g,.04,.04,3,rigColors.darkSteel,1.9,1.85,d/2+.3,6,.6);B(g,.3,.2,.2,rigColors.yellow,1.9,3.35,d/2+.3);B(g,.4,.04,.04,rigColors.darkSteel,1.7,3.3,d/2+.3);
  B(g,.1,.9,1.3,rigColors.darkSteel,w/2+.09,1.2,0);[-.2,-.1,0,.1,.2].forEach(k=>C(g,.05,.05,.3,rigColors.ink,w/2+.2,1.2+k*2,k*3,8,.9).rotation.z=Math.PI/2);sign(g,'BOP CONTROL UNIT','Authorised persons only',-.9,1.7,d/2+.1,0,'#b91c1c');ext(g,-1.6,d/2+.3);
  // interior: two banks of 6 accumulator bottles with manifold, electric triplex pump + air pump, reservoir, control manifold panel with gauges and valves
  [0,1].forEach(r=>{const x=-1.65+r*.55;B(g,.45,.08,4.5,DK,x,.4,0,.6);for(let k=0;k<6;k++){const z=-2.05+k*.72;C(g,.17,.17,1.45,rigColors.red,x,1.15,z,14,.4);[.42,1.88].forEach(y=>add(g,new THREE.SphereGeometry(.17,10,6),rigColors.red,x,y,z,.3,.5));C(g,.025,.025,.2,ST,x,2.0,z,6,.7)}C(g,.04,.04,4.4,ST,x,2.1,0,6,.7).rotation.x=Math.PI/2});
  B(g,.8,.5,.55,rigColors.grey,.2,.7,-1.8,.6,.4);C(g,.2,.2,.6,MB,.8,.7,-1.8,14,.5).rotation.z=Math.PI/2;C(g,.15,.15,.5,0xd9a21b,.3,.7,-.7,10,.5);B(g,1,.65,.7,0x5f6a75,.3,.75,.9,.6,.4);C(g,.06,.06,.1,DK,.3,1.12,.9,8,.6);
  B(g,.12,1.3,1.8,0x2f3b4a,1.95,1.65,-.4);[-.55,0,.55].forEach(z=>dial(g,1.86,2.0,z-.4));for(let i=0;i<2;i++)for(let j=0;j<5;j++)C(g,.035,.035,.1,[rigColors.red,0x1f9d55,rigColors.yellow][(i+j)%3],1.86,1.55-i*.3,-1.1+j*.4,8,.5).rotation.z=Math.PI/2;
}
