// Tank-local coordinates. Each station stores the skid centre and the adjacent discharge lane.
function triplexPorts(z,branch){
 const scale=.4/.638,point=(x,y,d)=>[siteLayout.pumpX+scale*x,.2+scale*y,z+scale*d];
 const inlet=point(3.297,.638,0),out=point(2.006,2.16,1.94),ret=point(2.006,2.16,-1.493);
 return {scale,inlet:[[22.02,.6,z],inlet],
  outlet:[out,[out[0],out[1],branch],[out[0],.9,branch],[16.2,.9,branch]],
  relief:[ret,[ret[0],ret[1],z-1.12],[22.65,ret[1],z-1.12]]};
}
function buildMudPumps({G, PC, ST, HR, pipe, valve, label}) {
 const prototype=Triplex.cmp1600(true).root;
 const bodies=siteLayout.pumpStations.map(([z,branch],i)=>{
  const g=G('pumps',siteLayout.pumpX,0,z),ports=triplexPorts(z,branch);
  g.userData.unit=i+1;
  const body=prototype.clone();body.position.y=.2;
  body.scale.setScalar(ports.scale);g.add(body);
  for(const side of [-1,1])B(g,5.05,.2,.32,ST,-.08,.1,side*1.14*ports.scale);
  const local=path=>path.map(([x,y,d])=>[x-siteLayout.pumpX,y,d-z]);
  pipe(g,local(ports.inlet),.112,PC);pipe(g,local(ports.outlet),.105,HR);
  pipe(g,local(ports.relief),.055,ST);
  const [, ,rz]=ports.relief[1],ry=ports.relief[1][1];
  C(g,.117,.117,.31,HR,1.58,ry,rz-z,16,.55).rotation.z=Math.PI/2;
  C(g,.084,.084,.17,rigColors.yellow,1.58,ry+.145,rz-z,12,.5);
  const x=21.64-siteLayout.pumpX;
  C(g,.17,.17,.075,ST,x,.6,0,16,.55).rotation.z=Math.PI/2;
  B(g,.038,.27,.038,rigColors.yellow,x,.873,0);
  B(g,.048,.044,.205,rigColors.charcoal,x,1.014,0);
  return body;
 });
 const sm=G('pumps'),[[first],[last]]=siteLayout.pumpStations;
 pipe(sm,[[22.48,.6,-27.05],[22.02,.6,-27.05]],.15,PC);
 pipe(sm,[[22.02,.6,first],[22.02,.6,last]],.17,PC);
 valve(sm,22.27,.6,-27.05);
 for(const [z] of siteLayout.pumpStations){
  C(sm,.217,.217,.047,ST,22.02,.6,z+Math.sign(last+first-2*z)*.23,16,.6).rotation.x=Math.PI/2;
  C(sm,.192,.192,.055,ST,21.43,.6,z,16,.6).rotation.z=Math.PI/2;
 }
 label('2 CAMERON CMP-1600 PUMPS + SUCTION MANIFOLD',19.2,5.2,-28.6,'#be123c');
 return (t,on)=>bodies.forEach((body,i)=>{body.position.y=.2+(on?.003*Math.sin(t*22+i):0)});
}
