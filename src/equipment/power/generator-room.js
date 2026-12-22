function buildGeneratorRoom({YL, ST, MB, V3, shell, louver, sign, dial, ext, steps, SK2, CUc, LAMP, exitDoor, roomLight, pp, bv}) {
  // ---------------- POWER HOUSE: ONE building for the 2 diesel generator sets AND the air compressor plant (red-box area, behind the rig) ----------------
  const g=G('powerhouse',siteLayout.powerhouse[0],0,siteLayout.powerhouse[1]),w=15.6,d=8.4,h=4.4,Y0=.36,RT=4.85,hz=d/2,hx=w/2,TR=rigColors.alloy;
  shell(g,w,d,h,0xd9d3c4);g.rotation.y=0;
  // ---- one diesel generator set: skid + fuel base tank, in-line 6 engine with turbo, alternator, radiator + fan, control panel, roof exhaust, monorail hoist ----
  function gen(cx,cz,trayZ){
  B(g,6.5,.18,2.3,SK2,cx,Y0+.09,cz,.6,.5);[-.95,.95].forEach(s=>B(g,6.5,.12,.16,0x1b1e22,cx,Y0+.24,cz+s,.6,.5));
  B(g,5.7,.42,1.95,rigColors.blackSteel,cx-.1,.75,cz,.6,.5);B(g,.08,.4,.05,rigColors.offWhite,cx+1.7,.7,cz-1.0);B(g,.3,.1,.3,SK2,cx-1.0,1.01,cz+.6,.6,.5);
  B(g,2.5,.28,1.15,0x1b1e22,cx-.55,1.1,cz,.6,.5);B(g,2.8,1,1.35,YL,cx-.55,1.74,cz,.4,.5);
  for(let i=0;i<6;i++){const x=cx-1.5+i*.41;B(g,.32,.2,1.05,SK2,x,2.34,cz,.6,.5);[-1,1].forEach(s=>C(g,.02,.02,.1,ST,x+s*.1,2.47,cz,6,.8))}
  [-1,1].forEach(s=>{B(g,2.2,.7,.03,0x1d1f22,cx-.55,1.74,cz+s*.69,.4,.6);for(let i=0;i<6;i++)C(g,.015,.015,.03,ST,cx-1.5+i*.38,1.45,cz+s*.7,6,.8).rotation.x=Math.PI/2});
  B(g,2.3,.2,.35,ST,cx-.55,2.0,cz-.82,.7,.4);
  C(g,.28,.28,.75,rigColors.grey,cx-1.1,2.35,cz-1.12,16,.6).rotation.z=Math.PI/2;C(g,.2,.2,.04,SK2,cx-1.5,2.35,cz-1.12,12,.6).rotation.z=Math.PI/2;
  C(g,.12,.12,.4,rigColors.blue,cx-1.5,1.55,cz-.85,10,.5);C(g,.1,.1,.35,rigColors.paleGrey,cx-1.1,1.5,cz-.82,10,.5);
  // turbocharger, lagged exhaust manifold, bellows, exhaust through the roof
  C(g,.26,.26,.4,rigColors.grey,cx-1.75,2.55,cz+.5,14,.6).rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(.27,.1,8,18),rigColors.alloy,cx-1.55,2.55,cz+.5,.7,.4).rotation.y=Math.PI/2;
  C(g,.1,.1,2.4,0x4a4f55,cx-.45,2.55,cz+.62,10,.6).rotation.z=Math.PI/2;C(g,.135,.135,2.3,0xc9b98a,cx-.45,2.55,cz+.62,10,.9).rotation.z=Math.PI/2;
  const ex=cx-1.75,ez=cz+.5;C(g,.14,.14,2.0,0x4a4f55,ex,3.8,ez,12,.7);[3.15,3.28,3.41].forEach(y=>add(g,new THREE.TorusGeometry(.15,.025,6,14),rigColors.alloy,ex,y,ez,.7,.4).rotation.x=Math.PI/2);
  B(g,.5,.05,.5,rigColors.frameSteel,ex,RT+.02,ez,.6,.5);C(g,.14,.14,.9,0x4a4f55,ex,RT+.45,ez,12,.7);
  C(g,.36,.36,2.4,rigColors.grey,ex+1.2,RT+.9,ez,18,.6).rotation.z=Math.PI/2;[0,2.4].forEach(u=>{add(g,new THREE.SphereGeometry(.36,14,8),rigColors.grey,ex+u,RT+.9,ez,.6,.6).scale.x=.4});
  [.4,1.2,2.0].forEach(u=>add(g,new THREE.TorusGeometry(.365,.02,6,22),rigColors.frameSteel,ex+u,RT+.9,ez,.6,.5).rotation.y=Math.PI/2);
  [.5,1.9].forEach(u=>B(g,.08,.45,.5,rigColors.frameSteel,ex+u,RT+.25,ez,.6,.5));
  C(g,.13,.13,2.3,0x4a4f55,ex+2.1,7.26,ez,12,.7);C(g,.3,.3,.8,rigColors.frameSteel,ex+2.1,7.5,ez,16,.6);C(g,.2,.2,.03,SK2,ex+2.1,8.45,ez,14,.6);B(g,.04,.04,.2,SK2,ex+2.1,8.38,ez);
  // flywheel housing, alternator with terminal box and output cables, end cap
  C(g,.72,.72,.4,YL,cx+1.05,1.75,cz,24,.5).rotation.z=Math.PI/2;
  C(g,.64,.64,1.7,MB,cx+2.1,1.75,cz,26,.4).rotation.z=Math.PI/2;[1.5,1.8,2.1,2.4,2.7].forEach(u=>add(g,new THREE.TorusGeometry(.645,.02,6,24),0x1c4fa0,cx+u,1.75,cz,.5,.5).rotation.y=Math.PI/2);
  C(g,.5,.5,.12,0x1b1e22,cx+3.0,1.75,cz,20,.6).rotation.z=Math.PI/2;
  B(g,.75,.5,.85,SK2,cx+2.1,2.57,cz,.5,.5);B(g,.77,.04,.87,rigColors.frameSteel,cx+2.1,2.84,cz,.5,.5);
  [-.2,0,.2].forEach(u=>{C(g,.05,.05,.12,rigColors.ink,cx+2.1+u,2.5,cz+.47,8,.8).rotation.x=Math.PI/2;strut(V3(cx+2.1+u,2.5,cz+.53),V3(cx+2.1+u,.45,cz+1.45),.04,rigColors.ink,g)});
  // Keep the trench and gland plate aligned with the VFD trays on the east wall.
  const hx0=cx+2.1,tz=cz+1.55;
  B(g,.5,.03,Math.abs(trayZ-tz)+.5,TR,hx0,Y0+.016,(tz+trayZ)/2,.6,.5);
  B(g,hx-hx0,.03,.5,TR,(hx+hx0)/2,Y0+.016,trayZ,.6,.5);
  // radiator with fan, top tank, hoses and duct to the west wall louvres
  const rx=cx-3.0;B(g,.4,1.9,2.05,rigColors.blackSteel,rx,1.4,cz,.6,.5);B(g,.05,1.7,1.9,SK2,rx-.2,1.4,cz,.5,.5);for(let k=0;k<10;k++)B(g,.06,.02,1.9,ST,rx-.2,.62+k*.17,cz,.7,.4);
  B(g,.45,.18,2.05,ST,rx,2.45,cz,.7,.4);C(g,.1,.1,.1,rigColors.red,rx,2.6,cz+.6,10,.5);
  add(g,new THREE.TorusGeometry(.85,.06,8,28),0x1b1e22,rx+.4,1.4,cz,.5,.5).rotation.y=Math.PI/2;C(g,.12,.12,.12,SK2,rx+.4,1.4,cz,10,.6).rotation.z=Math.PI/2;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;strut(V3(rx+.4,1.4,cz),V3(rx+.4,1.4+Math.cos(a)*.8,cz+Math.sin(a)*.8),.05,rigColors.paleGrey,g)}
  strut(V3(rx+.2,2.45,cz-.5),V3(cx-1.8,2.1,cz-.5),.08,rigColors.ink,g);strut(V3(rx+.2,.7,cz-.5),V3(cx-1.8,1.3,cz-.5),.08,rigColors.ink,g);
  B(g,.91,2.05,2.3,0x30363d,-7.285,1.4,cz,.3,.8);
  // control panel (display, lamps, emergency stop) at the alternator end
  B(g,.55,1.9,.85,0x2f3b4a,cx+3.45,Y0+.95,cz,.5,.5);B(g,.4,.3,.03,0x0b0d10,cx+3.45,1.75,cz+.44);
  [rigColors.red,0xf59e0b,0x1f9d55].forEach((c,i)=>C(g,.03,.03,.03,c,cx+3.3+i*.12,1.35,cz+.44,8,.4).rotation.x=Math.PI/2);
  B(g,.12,.12,.03,YL,cx+3.6,1.1,cz+.44);C(g,.04,.04,.04,rigColors.red,cx+3.6,1.1,cz+.47,10,.4).rotation.x=Math.PI/2;
  // monorail beam with chain hoist for engine parts (I-beam on hangers)
  B(g,7.2,.06,.2,rigColors.frameSteel,cx-.2,4.45,cz,.5,.5);B(g,7.2,.06,.2,rigColors.frameSteel,cx-.2,4.15,cz,.5,.5);B(g,7.2,.3,.05,rigColors.frameSteel,cx-.2,4.3,cz,.5,.5);[-3,0,3].forEach(u=>B(g,.06,.25,.06,rigColors.frameSteel,cx-.2+u,4.58,cz));
  B(g,.5,.3,.4,YL,cx-.8,3.95,cz,.4,.5);C(g,.015,.015,.8,SK2,cx-.8,3.4,cz,6,.6);add(g,new THREE.TorusGeometry(.07,.02,6,12,Math.PI*1.5),rigColors.steel,cx-.8,2.95,cz,.7,.4)}
  gen(-3.6,-2.25,-.5);gen(-3.6,1.45,1.5);
  // ---- air compressor bay (east end): two screw compressors, refrigerated dryer, two receivers outside the south wall ----
  const zc=-2.7;
  [2.9,5.5].forEach(x=>{B(g,2.3,.16,1.4,SK2,x,Y0+.08,zc,.6,.5);C(g,.36,.36,.9,MB,x-.55,Y0+.7,zc,18,.5).rotation.z=Math.PI/2;[-.8,-.65,-.5,-.35,-.2].forEach(u=>add(g,new THREE.TorusGeometry(.365,.015,6,18),0x1c4fa0,x+u,Y0+.7,zc,.5,.5).rotation.y=Math.PI/2);
  B(g,.7,.7,.75,rigColors.blue,x+.2,Y0+.6,zc,.4,.5);C(g,.3,.3,1.4,0x2a4f90,x+.8,Y0+.86,zc+.35,16,.5);add(g,new THREE.SphereGeometry(.3,12,8),0x2a4f90,x+.8,Y0+1.56,zc+.35,.5,.5).scale.y=.6;
  B(g,1,.12,.9,ST,x-.1,Y0+1.5,zc-.1,.7,.4);C(g,.3,.3,.04,SK2,x-.1,Y0+1.58,zc-.1,16,.5);add(g,new THREE.TorusGeometry(.32,.02,6,18),ST,x-.1,Y0+1.6,zc-.1,.6,.4).rotation.x=Math.PI/2;
  C(g,.14,.14,.4,rigColors.paleGrey,x-.3,Y0+1.2,zc+.4,12,.5);B(g,.5,.5,.06,0x2f3b4a,x-.4,Y0+1.0,zc+.73,.5,.5);B(g,.3,.2,.02,0x0b0d10,x-.4,Y0+1.1,zc+.77);
  pp(g,[[x+.8,Y0+1.6,zc+.35],[x+.8,Y0+2,zc+.35]],.06,rigColors.frameSteel)});
  pp(g,[[3.7,Y0+2,zc+.35],[3.7,Y0+2,-hz-.5]],.07,rigColors.frameSteel);pp(g,[[6.3,Y0+2,zc+.35],[6.3,Y0+2,-3.6],[3.7,Y0+2,-3.6]],.07,rigColors.frameSteel);
  B(g,1,1.4,.8,0xe9ecef,4.6,Y0+.7,-.9,.1,.6);B(g,.3,.2,.02,0x0b0d10,4.3,Y0+1.0,-.49);C(g,.28,.28,.04,SK2,4.6,Y0+1.42,-.9,16,.5);bv(g,5.15,Y0+.3,-.9,'x');
  pp(g,[[4.25,2.6,-5.15],[4.9,2.6,-5.15],[4.9,2.6,-1.3],[4.9,Y0+1.4,-1.3]],.06,rigColors.frameSteel);
  pp(g,[[5.1,Y0+1.1,-.9],[5.5,Y0+1.1,-.9],[5.5,2.9,-.9],[5.5,2.9,-5.15],[5.5,3.3,-5.15]],.06,rigColors.frameSteel);
  [[3.7,0],[5.5,1]].forEach(q=>{const x=q[0],z=-5.15;C(g,.55,.55,2.2,0x0f766e,x,1.7,z,20,.5);[.6,2.8].forEach(y=>add(g,new THREE.SphereGeometry(.55,16,8),0x0f766e,x,y,z,.5,.5).scale.y=.55);
  [0,2.1,4.2].forEach(a=>C(g,.05,.05,.6,SK2,x+.45*Math.cos(a),.3,z+.45*Math.sin(a),6,.6));B(g,.2,.14,.02,rigColors.paleGrey,x,1.8,z+.56);dial(g,x+.57,2.4,z);
  C(g,.06,.06,.3,rigColors.red,x+.25,3.15,z,8,.5);C(g,.1,.1,.06,SK2,x+.25,3.32,z,8,.5);bv(g,x,.25,z+.7,'z');C(g,.025,.025,.4,ST,x,.4,z+.5,6,.7).rotation.x=Math.PI/2});
  pp(g,[[3.7,2.36,-4.1],[3.7,3.3,-4.1],[3.7,3.3,-5.15]],.06,rigColors.frameSteel);pp(g,[[6.05,1.2,-5.15],[6.9,1.2,-5.15]],.07,rigColors.frameSteel);bv(g,6.5,1.2,-5.15,'x');
  // compressor MCC, lube oil drums on a spill pallet, ceiling detectors and lights
  B(g,1.2,2.1,.5,0x2f3b4a,6.0,Y0+1.05,hz-.35,.5,.5);B(g,.02,1.9,.45,rigColors.pipeGrey,6.0,Y0+1.05,hz-.6);C(g,.025,.025,.1,0x1f9d55,6.35,2.0,hz-.62,8,.4).rotation.x=Math.PI/2;
  B(g,1.4,.2,1.4,rigColors.blue,4.3,Y0+.1,3.3,.4,.6);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(q=>{C(g,.27,.27,.85,0x2563eb,4.3+q[0],Y0+.62,3.3+q[1],14,.4);C(g,.275,.275,.04,SK2,4.3+q[0],Y0+.8,3.3+q[1],14,.5)});
  [-6,-2,2,6].forEach(x=>[-2.5,2.5].forEach(z=>C(g,.08,.08,.04,rigColors.offWhite,x,4.66,z,12,.3)));[-5,0,5].forEach(x=>[-2.6,0,2.6].forEach(z=>B(g,1.2,.06,.15,rigColors.offWhite,x,4.62,z).material=LAMP));roomLight(g,[[-5,3.9,0],[0,3.9,0],[5,3.9,0]],0xfff0d0,1.5,10);exitDoor(g,hz,Y0);
  // roof: ridge vent, exhaust fans, lightning rod with earth strap
  B(g,5,.4,1,ST,-2,RT+.2,0,.5,.5);for(let k=0;k<6;k++)B(g,4.8,.025,.04,SK2,-2,RT+.1+k*.06,.52);
  [[3.5,-1.5],[5.3,-1.5]].forEach(q=>{C(g,.5,.5,.4,ST,q[0],RT+.2,q[1],16,.6);add(g,new THREE.TorusGeometry(.4,.025,6,18),SK2,q[0],RT+.42,q[1],.5,.5).rotation.x=Math.PI/2;C(g,.45,.45,.03,SK2,q[0],RT+.38,q[1],16,.5)});
  C(g,.02,.02,1.8,rigColors.steel,6.9,RT+.9,3.4,6,.7);strut(V3(6.9,RT+.05,3.4),V3(7.9,RT,4.25),.015,CUc,g);strut(V3(7.9,RT,4.25),V3(7.9,.35,4.25),.015,CUc,g);C(g,.12,.12,.1,rigColors.frameSteel,7.9,.05,4.25,10,.6);
  // walls: louvres, doors, glands, fill points, signs, fire and gas safety
  louver(g,-1.2,2.4,-hz-.05,2.4,2.2,'z');louver(g,-4.3,2.4,hz+.05,3,2.2,'z');louver(g,-hx-.05,1.6,-2.25,2.4,2.2,'x');louver(g,-hx-.05,1.6,1.45,2.4,2.2,'x');louver(g,hx+.05,2.3,-1.0,2.8,2,'x');
  [-4.9,-3.7].forEach((x,i)=>{B(g,1.2,2.4,.06,0x7d8a8a,x,Y0+1.3,-hz-.07,.3,.5);B(g,.04,.5,.05,SK2,x+(i?-.5:.5),1.4,-hz-.12);[.6,1.8].forEach(y=>B(g,.05,.2,.08,SK2,x+(i?.58:-.58),y,-hz-.1))});B(g,.03,2.3,.04,SK2,-4.3,Y0+1.3,-hz-.11);
  B(g,.95,2.1,.06,0x7d8a8a,2.4,Y0+1.1,hz+.07,.3,.5);B(g,.7,.05,.06,SK2,2.4,1.25,hz+.12);B(g,.3,.4,.07,0x1b2833,2.4,2.0,hz+.1,.1,.3);steps(g,2.4,hz+.35,1);
  B(g,1.4,.06,.9,0x55688a,2.4,2.55,hz+.5,.4,.5).rotation.x=-.1;[-1,1].forEach(s=>C(g,.04,.04,1.5,0x4b5563,2.4+s*.65,1.8,hz+.9,6,.6));
  C(g,.08,.08,.12,0xf97316,2.4,3.2,hz+.15,10,.4);B(g,.2,.14,.06,rigColors.frameSteel,2.4,3.1,hz+.1);
  B(g,.2,.3,.1,YL,3.4,1.4,hz+.1);C(g,.05,.05,.04,rigColors.red,3.4,1.4,hz+.17,10,.4).rotation.x=Math.PI/2;
  const glands=G(null,hx,0,0,g);glands.rotation.y=Math.PI/2;
  [[-1.5,.9,4],[.5,.9,4],[-3.1,.6,3]].forEach(q=>{B(glands,q[1],.5,.12,rigColors.frameSteel,q[0],.75,.1,.6,.5);for(let k=0;k<q[2];k++)C(glands,.05,.05,.1,rigColors.ink,q[0]-(q[2]-1)*.1+k*.2,.75,.17,8,.9).rotation.x=Math.PI/2;B(glands,.06,.08,.06,CUc,q[0]+q[1]/2-.07,.55,.17)});
  [[-1,-1],[1,1]].forEach(q=>{const s=q[1],gz=s*(hz+.2),cz2=s<0?-2.25:1.45;pp(g,[[-6.0,.8,cz2+s*.98],[-6.0,.8,s*hz]],.04,rigColors.blackSteel);B(g,.5,.55,.2,SK2,-6.0,.95,gz,.5,.5);C(g,.05,.05,.12,0xaab2ba,-6.0,.95,gz+s*.12,10,.6).rotation.x=Math.PI/2;C(g,.07,.07,.03,rigColors.red,-6.0,.95,gz+s*.19,10,.5).rotation.x=Math.PI/2;B(g,.05,.05,.05,CUc,-5.8,.8,gz+s*.11)});
  sign(g,'DIESEL FILL POINT','Engine off - earth the tanker',-6.0,2.2,-hz-.1,Math.PI,'#b91c1c');sign(g,'POWER HOUSE','Noise - exhaust - hot surfaces',-.4,2.4,hz+.1,0,'#b91c1c');
  B(g,.14,.22,.1,0xf59e0b,-1.2,3.5,-hz-.12);B(g,.14,.22,.1,0xf59e0b,-4.3,3.5,hz+.12);
  ext(g,3.9,hz+.35);ext(g,-6.6,-hz-.35);ext(g,.9,3.7);ext(g,-7.3,3.7);ext(g,-7.3,-3.7);ext(g,7.2,-3.2);
}
