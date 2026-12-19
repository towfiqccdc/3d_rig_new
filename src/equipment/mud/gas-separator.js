function buildGasSeparator({G, PC, DK, pipe, label, cy, CK, separatorReturn}) {
  const gb=G('gasbuster',24.2,0,8.5);
  gb.add(makePoorBoy(THREE).root);
  const gl=G('gasbuster');
  pipe(gl,[[22.7,cy,4.2],[22.9,cy,4.2],[22.9,cy,8.5],[22.9,5.95,8.5]],.12,CK);
  pipe(gl,separatorReturn,.117,DK);
  for(const z of [5,7])B(gl,.09,3.26,.09,DK,25.45,1.79,z);
  // Yellow overhead vent continues to the flare. The parallel blowdown is separate.
  pipe(gl,[[24.2,6.69,9.7],[24.2,.5,9.7],[90.5,.5,9.7]],.147,0xffc300);
  pipe(gl,[[22.2,cy,5.6],[22.2,.5,5.6],[22.2,.5,10.3],[90.5,.5,10.3]],.11,PC);
  for(let x=28;x<=88;x+=4)[9.7,10.3].forEach(z=>B(gl,.5,.3,.4,rigColors.frameSteel,x,.15,z));
  // vehicle crossing ramps over the two lines: flat steel deck over the pipes, anti-slip treads, ramps up on both sides, yellow edge angles
  [66,80].forEach(x=>{const H=.78,RL=3.2,TH=1.25,L=Math.hypot(RL,H),a=Math.atan2(H,RL),y0=.2,PL=rigColors.pipeGrey,YEl=rigColors.yellow;
  B(gl,3.4,.12,TH*2,PL,x,y0+H-.06,10,.6,.5);[-1,1].forEach(s=>{B(gl,.12,.1,TH*2,YEl,x+s*1.64,y0+H-.02,10);
  B(gl,3.4,.1,.1,YEl,x,y0+H-.02,10+s*(TH-.04));
  const m=B(gl,3.4,.12,L,PL,x,y0+H/2-.06*Math.cos(a),10+s*(TH+RL/2),.6,.5);m.rotation.x=s*a;
  [-1,1].forEach(q=>{const e2=B(gl,.12,.1,L,YEl,x+q*1.64,y0+H/2,10+s*(TH+RL/2));e2.rotation.x=s*a});
  for(let k=0;k<12;k++){const u=(k+.5)/12,t=B(gl,3.2,.035,.08,rigColors.charcoal,x,y0+H*(1-u)+.03,10+s*(TH+RL*u));t.rotation.x=s*a}});});
  label('POOR BOY  /  MUD-GAS SEPARATOR',24.2,8.2,8.5,'#7f1d1d');label('VENT + BLOWDOWN LINES ON THE GROUND > FLARE PIT',60,3,10,'#7f1d1d');
}
