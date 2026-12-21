function buildMudFlowPaths({E, W, flow, PIT_X, fixed, tankPoint, pumpFeed, chokeInlet, separatorReturn}) {
  // ---- flow animation ----
  const MUD=0x8b5a2b,CLN=0xc9a46a,SOL=0x3b3835,GAS=rigColors.paleGrey,CND=0xf2c94c;
  fixed.flow(fixed.returnLine,MUD,3);
  fixed.flow([...chokeInlet,...[[18.4,.9,3],[18.4,.9,4.2],[22.7,.9,4.2],[22.9,.9,4.2],[22.9,.9,8.5],[22.9,5.95,8.5],[24.2,5.95,8.5]].map(tankPoint)],CND,2,2.8);
  flow([[24.2,5.95,8.5],[24.65,5.48,8.5],[23.75,4.99,8.5],[24.65,4.5,8.5],[23.75,4.01,8.5],[24.2,3.62,8.5],[24.2,.48,8.5],[25.45,.48,8.5],...separatorReturn],MUD,2,1.4);
  flow([[24.2,5.95,8.5],[24.2,7.28,8.5],[24.2,7.28,9.7],[24.2,.5,9.7],[90.5,.5,9.7],[90.5,1.9,9.7]],GAS,4,3);
  flow([[22.2,.9,5.6],[22.2,.5,5.6],[22.2,.5,10.3],[90.5,.5,10.3],[90.5,1.9,10.3]],CND,3,5);
  [4.2,1.8].forEach(z=>{flow([[E-1,3.4,z],[E-.3,3.5,z],[E+1.2,3.6,z],[E+1.5,3.4,z],[PIT_X,1.1,z]],SOL,1.8,1.4);flow([[E+.3,3.2,z],[E+.3,1.8,z]],MUD,1.5,1.4)});flow([[E,1.2,5.5],[E,1.8,-.5],[E,1.8,-2]],MUD,1.2,1.6);flow([[E,1.6,2.5],[E,.5,2.5]],SOL,.8,.7);flow([[E+1.1,.6,3],[32.6,.55,3],[32.6,1.55,3],[PIT_X,1.55,3],[PIT_X,1.1,3]],SOL,1.6,1.3);
  const vacuum=degasserLines(E);
  flow([...vacuum.feed,...vacuum.out],MUD,2,1.8);
  flow(vacuum.gas,GAS,1.5,.7);
  const decanter=centrifugeLines(E);
  flow(decanter.feed,CLN,2);
  flow(decanter.liquid,CLN,1.5,1.2);
  flow([[E+.43,3.61,-15.52],[E+.43,3.61,-17.8],[E+.43,3.18,-17.8],[29.7,3.18,-17.8],[30.1,2.13,-17.8],[PIT_X,1.13,-17.8]],SOL,1.5,1.2);
  flow([[E,1,-18],[E,1,-19.8]],CLN,1.5,1);flow([[27.2,1,-22.5],[25.2,1,-22.5]],CLN,1.2,1);
  const mixing=hopperLines(W);
  flow(mixing.mix,CLN,2);flow(mixing.guns,CLN,1.5,1);
  flow([[W,1.6,-23],[W,1.6,-27]],CLN,1.2,1.6);
  siteLayout.pumpStations.forEach(([z,branch])=>{
    const ports=triplexPorts(z,branch);
    flow([[23,.6,-27.05],[22.02,.6,-27.05],...ports.inlet],CLN,2,1.6);
    flow([...ports.outlet,[14.5,.9,branch]],CLN,3,1.2);
  });
  flow(siteLayout.pumpStations.map(([,branch])=>[14.5,.9,branch]).reverse(),CLN,3.5,2);
  fixed.flow([tankPoint([14.5,.9,siteLayout.pumpStations[0][1]]),...pumpFeed,[mudFeedInlet[0],FH+mudTreeLayout.level,mudFeedInlet[2]],[mudFeedInlet[0],FH+mudTreeLayout.level,.5],[mudFeedInlet[0],40.5,.5],[9.72,40.83,.5],[9.34,40.85,.5],[9.12,40.32,.5]],CLN,3.5,3);
  flow([[W,1,-19.5],[W,1,-17.5]],CLN,.6,2);
}
