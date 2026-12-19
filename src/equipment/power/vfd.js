function buildVfdRoom({ST, V3, shell, louver, sign, ext, steps, SK2, CUc, LAMP, exitDoor, roomLight}) {
  // ---------------- VFD ROOM: drive cabinets, MCC/PLC, transformer, through-wall A/C, braking resistors on the roof, door with canopy, cable gland plates ----------------
  const g=G('vfd',siteLayout.vfd[0],0,siteLayout.vfd[1]),w=9,d=3.4,h=3.3,Y0=.36,hz=d/2,hx=w/2,RT=.3+h+.14;
  shell(g,w,d,h,0xe4e7ea);g.rotation.y=Math.PI/2;
  [-3.6,-2.2].forEach(x=>{B(g,1.2,.75,.4,0xe9ecef,x,2.5,hz+.28,.1,.6);[-.28,.28].forEach(u=>{C(g,.24,.24,.03,SK2,x+u,2.5,hz+.5,18,.5).rotation.x=Math.PI/2;add(g,new THREE.TorusGeometry(.26,.015,6,18),ST,x+u,2.5,hz+.51,.6,.4)});strut(V3(x+.5,2.15,hz+.1),V3(x+.5,1.3,hz+.1),.03,CUc,g);strut(V3(x+.56,2.15,hz+.1),V3(x+.56,1.3,hz+.1),.04,rigColors.ink,g);C(g,.02,.02,.5,rigColors.paleGrey,x-.4,1.3,hz+.12,6,.6)});
  B(g,.95,2.1,.06,0x7d8a8a,2.4,Y0+1.1,hz+.07,.3,.5);B(g,.7,.05,.06,SK2,2.4,1.25,hz+.12);B(g,.3,.4,.07,0x1b2833,2.4,2.0,hz+.1,.1,.3);B(g,.2,.05,.05,SK2,2.4,2.2,hz+.12);steps(g,2.4,hz+.35,1);
  B(g,1.5,.06,.9,0x55688a,2.4,2.6,hz+.5,.4,.5).rotation.x=-.1;[-1,1].forEach(s=>C(g,.04,.04,1.5,0x4b5563,2.4+s*.7,1.8,hz+.9,6,.6));
  sign(g,'HIGH VOLTAGE','Electricians only - arc flash',3.9,2.3,hz+.1,0,'#b91c1c');ext(g,3.5,hz+.35);
  [[-3.1,.6,3],[-1.5,.9,4],[.5,.9,4]].forEach(q=>{B(g,q[1],.5,.12,rigColors.frameSteel,q[0],.75,-hz-.1,.6,.5);for(let k=0;k<q[2];k++)C(g,.05,.05,.1,rigColors.ink,q[0]-(q[2]-1)*.1+k*.2,.75,-hz-.17,8,.9).rotation.x=Math.PI/2});
  B(g,.12,.5,2,rigColors.frameSteel,-hx-.1,.75,-.65,.6,.5);[-1.55,-.85,-.15].forEach(u=>C(g,.05,.05,.1,rigColors.ink,-hx-.17,.75,u,8,.9).rotation.z=Math.PI/2);B(g,.08,.06,.06,CUc,-hx-.17,.55,.2);
  louver(g,hx+.05,2.2,0,1.2,.9,'x');
  [-2.4,1.0].forEach(x=>{B(g,2.2,.1,1.3,rigColors.frameSteel,x,RT+.05,0,.6,.5);B(g,2,.6,1.1,rigColors.pipeGrey,x,RT+.45,0,.5,.5);for(let k=0;k<10;k++)B(g,.05,.02,1,SK2,x-.9+k*.2,RT+.77,0)});
  C(g,.3,.3,.2,ST,3.4,RT+.15,0,16,.6);C(g,.25,.25,.03,SK2,3.4,RT+.27,0,14,.5);
  C(g,.02,.02,1.4,rigColors.steel,4.2,RT+.7,-1.4,6,.7);strut(V3(4.2,RT+.05,-1.4),V3(4.6,RT,-1.8),.015,CUc,g);strut(V3(4.6,RT,-1.8),V3(4.6,.35,-1.8),.015,CUc,g);C(g,.12,.12,.1,rigColors.frameSteel,4.6,.05,-1.8,10,.6);
  // interior: 7 drive cabinets, 4 MCC/PLC cabinets, transformer, fire panel, ceiling lights
  for(let k=0;k<7;k++){const x=-3.3+k*1.1;B(g,.95,2.2,1,0xcfd5da,x,Y0+1.1,-1.1,.5,.4);B(g,.9,2,.02,rigColors.pipeGrey,x,Y0+1.1,-.6);B(g,.04,.3,.04,SK2,x+.35,Y0+1.1,-.57);B(g,.5,.12,.02,SK2,x,Y0+.35,-.6);
  C(g,.025,.025,.04,0x1f9d55,x-.25,Y0+1.8,-.58,8,.4).rotation.x=Math.PI/2;C(g,.025,.025,.04,rigColors.red,x-.15,Y0+1.8,-.58,8,.4).rotation.x=Math.PI/2;B(g,.2,.14,.02,0x0b0d10,x+.15,Y0+1.8,-.59);B(g,.95,.25,.6,ST,x,Y0+2.35,-1.25,.5,.5)}
  for(let i=0;i<4;i++){const x=-3.6+i*.9;B(g,.8,2.1,.8,0x2f3b4a,x,Y0+1.05,1.2,.5,.5);B(g,.74,1.9,.02,0x1d2a3a,x,Y0+1.05,.79);B(g,.04,.3,.04,SK2,x+.28,Y0+1.05,.77)}
  B(g,.9,1.4,1,0x2f3b4a,3.8,Y0+.7,1.0,.5,.5);for(let k=0;k<5;k++)B(g,.8,.03,.9,rigColors.pipeGrey,3.8,Y0+.2+k*.25,1.0);
  B(g,.4,.5,.15,rigColors.red,-4.3,1.7,1.5,.4,.5);[-3,0,3].forEach(x=>{B(g,1.2,.05,.2,rigColors.offWhite,x,3.5,0).material=LAMP;B(g,1.2,.05,.2,rigColors.offWhite,x,3.5,.9).material=LAMP});roomLight(g,[[-2.8,3.0,0],[.6,3.0,0],[3.4,3.0,0]],0xfff0d0,1.25,6.5);exitDoor(g,hz,Y0);roomLight(g,[[2.4,2.6,hz-.6]],0xbfffd8,.6,3);ext(g,-4.0,1.5);
}
