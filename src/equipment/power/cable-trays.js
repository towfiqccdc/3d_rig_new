function buildCableTrays({YL, V3, SK2, CUc, pp}) {
  // ---------------- GROUND CABLE TRAYS: steel trough on the ground, bolted lids, bonded joints, ramps at crossings, covered riser to the rig floor ----------------
  const CTG=G('cables'),TRC=0xaab2ba,LID=rigColors.yellow,RDB=rigColors.red,BLB=rigColors.blue;
  function gt(ax,f,a,b,wd,kind,e){const lo=Math.min(a,b),hi=Math.max(a,b),L=hi-lo,mid=(lo+hi)/2,band=kind=='sig'?BLB:RDB;
  const bx=(l,hh,wv,col,u,y,off,m,r)=>B(CTG,ax=='x'?l:wv,hh,ax=='x'?wv:l,col,ax=='x'?u:f+off,y,ax=='x'?f+off:u,m,r);
  for(let u=lo+.3;u<hi;u+=1.5)bx(.26,.08,wd+.36,0x8a8d8f,u,.04,0,.1,.9);
  bx(L,.03,wd,TRC,mid,.095,0,.8,.4);[-1,1].forEach(s=>bx(L,.2,.03,TRC,mid,.2,s*wd/2,.8,.4));
  const n=Math.max(1,Math.round(L/1.2)),sg=L/n;
  for(let i=0;i<n;i++){const u=lo+sg*(i+.5);bx(sg-.05,.035,wd+.08,LID,u,.3,0,.3,.6);[-1,1].forEach(s=>{bx(sg-.05,.07,.025,LID,u,.265,s*(wd/2+.055),.3,.6);bx(.1,.035,.06,SK2,u,.32,s*(wd/2-.06),.6,.5)});if(i%2==0)bx(.14,.038,wd+.085,band,u-sg*.3,.3,0,.3,.6)}
  for(let u=lo+3.6;u<hi-.2;u+=3.6){bx(.3,.03,wd+.16,rigColors.alloy,u,.333,0,.7,.4);bx(.5,.02,.035,CUc,u,.2,wd/2+.1,.6,.4)}
  const cn=kind=='sig'?3:4;[['a',lo-.12],['b',hi+.12]].forEach(q=>{if((e||'').indexOf(q[0])<0)return;for(let k=0;k<cn;k++){const off=(k-(cn-1)/2)*(wd/(cn+.4)),o=C(CTG,.035,.035,.34,rigColors.ink,ax=='x'?q[1]:f+off,.17,ax=='x'?f+off:q[1],8,.9);if(ax=='x')o.rotation.z=Math.PI/2;else o.rotation.x=Math.PI/2}})}
  function ramp(cx,cz,ax,wid){const m=0x1f2328,S=(l,hh,wl,c,dv,y)=>B(CTG,ax=='x'?l:wl,hh,ax=='x'?wl:l,c,ax=='x'?cx:cx+dv,y,ax=='x'?cz+dv:cz,.2,.8);
  S(.9,.07,wid-.8,m,0,.36);[-1,1].forEach(s=>{const o=S(.9,.05,.5,m,s*(wid/2-.2),.17);o.rotation[ax=='x'?'x':'z']=(ax=='x'?s:-s)*.65;S(.9,.075,.07,YL,s*(wid/2-.55),.37)})}
  // generators -> VFD (power A, power B, signal): the two buildings stand side by side, 1.4 m of tray between them
  gt('x',-19.8,-.95,.45,.6,'pow','ab');gt('x',-21.8,-.95,.45,.6,'pow','ab');gt('x',-18.2,-.95,.45,.4,'sig','ab');
  // VFD -> rig: two trays north from the VFD end wall, then two covered vertical risers up the back of the substructure to a junction box on the floor
  const RM=4.7;[RM-.35,RM+.35].forEach(x=>{gt('z',x-2.8,-16.55,-13.9+(x-RM),.5,'pow','a');gt('x',-13.9+(x-RM),x-2.8,x,.5,'pow');gt('z',x,-13.9+(x-RM),-8.18,.5,'pow');B(CTG,.54,.5,.46,TRC,x,.33,-7.95,.8,.4);B(CTG,.5,FH-.5,.4,TRC,x,(FH+.6)/2,-7.95,.8,.4);
  for(let y=.7;y<FH;y+=1.2){B(CTG,.54,1.12,.03,LID,x,y+.56,-8.165,.3,.6);[-1,1].forEach(s=>B(CTG,.03,1.12,.06,LID,x+s*.265,y+.56,-8.15,.3,.6));if(((y-.7)/1.2|0)%2==0)B(CTG,.545,.14,.035,RDB,x,y+.9,-8.165,.3,.6)}
  B(CTG,.5,.5,.4,TRC,x,FH+.2,-7.95,.8,.4);B(CTG,.5,.3,1.6,TRC,x,FH+.2,-7.35,.8,.4);B(CTG,.54,.03,1.62,LID,x,FH+.37,-7.35,.3,.6)});
  B(CTG,1.9,1.1,.5,rigColors.frameSteel,RM,FH+.55,-6.35,.6,.5);[-.45,.45].forEach(u=>{B(CTG,.85,.95,.02,rigColors.darkFrame,RM+u,FH+.55,-6.09);B(CTG,.04,.25,.03,SK2,RM+u*.2,FH+.55,-6.07)});B(CTG,1.9,.1,.02,YL,RM,FH+1.0,-6.09);B(CTG,.06,.08,.06,CUc,RM+.8,FH+.2,-6.09);
  [RM-1.05,RM+1.05].forEach(x=>{C(CTG,.05,.05,FH+.1,rigColors.darkSteel,x,(FH+.1)/2,-8.45,8,.6);B(CTG,.3,.04,.3,rigColors.darkSteel,x,.02,-8.45,.6,.5);strut(V3(x,FH-.1,-8.45),V3(x,FH-.6,-7.55),.04,rigColors.darkSteel,CTG)});[2.2,4.6,7,8.9,FH-.1].forEach(y=>B(CTG,2.3,.06,.06,rigColors.darkSteel,RM,y,-8.3,.6,.5));
  [RM-1.2,RM+1.2].forEach(x=>{C(CTG,.1,.1,1,rigColors.frameSteel,x,.5,-11.1,12,.6);C(CTG,.105,.105,.22,YL,x,.82,-11.1,12,.6)});
  // VFD -> BOP control room (Koomey) feeder: north from the VFD end wall, west past the power house, then up to the Koomey wall
  gt('z',.85,-16.55,-12.3,.4,'pow','a');gt('x',-12.3,-16.7,1.05,.4,'pow');gt('z',-16.5,-12.5,-11.75,.4,'pow','b');
  const kg=G('koomey');B(kg,.6,.5,.12,rigColors.frameSteel,-16.5,.75,-11.6,.6,.5);[-.15,0,.15].forEach(u=>C(kg,.05,.05,.1,rigColors.ink,-16.5+u,.75,-11.67,8,.9).rotation.x=Math.PI/2);
  ramp(-10.5,-12.3,'x',2.4);ramp(1.7,-14.6,'z',2.8);
  [[-16.9,-13.2],[-9.5,-11.3],[-3.5,-11.3]].forEach(q=>{C(CTG,.04,.04,.9,YL,q[0],.45,q[1],8,.6);C(CTG,.045,.045,.15,rigColors.ink,q[0],.8,q[1],8,.6)});
  const kh=G('koomey'),X0=-4.8,tg=originalBop?[[-1.85,3.66,-.42],[-1.85,4.76,-.42],[-1.85,6.02,-.42],[-.6,7.4,-.75],[-.6,7.85,-.75]]:[[-.87,3.54,-.639],[-.87,4.94,-.639],[-.87,6.34,-.639],[-1.135,7.404,0],[-1.135,7.817,0]];
  [[-.2,rigColors.red],[-.1,rigColors.ink],[0,rigColors.blue],[.1,rigColors.ink],[.2,0x1f9d55]].forEach((q,k)=>{const o=q[0],hp=[[-14.3,1.2,-9+o],[-13.6,.6,-9+o],[X0+o,.6,-9+o],[X0+o,.6,-1+o],[X0+o,4.3,-1+o],tg[k]];hp.forEach((pp,i)=>{if(i)strut(V3(...hp[i-1]),V3(...pp),.04,q[1],kh)})});[-12,-8,-4].forEach(x=>{B(kh,.4,.5,.9,rigColors.pipeGrey,x,.3,-9);});
}
