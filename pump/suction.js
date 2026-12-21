Triplex.suction=k=>{
 const {site,part,cyl,box,line,flange,gauge,ring,shell,flow}=k;
 const inlet=part('suction','Suction manifold','Mud circuit','Below the three inlet checks','Mud from active Tank 5 enters the large low-pressure header and divides between the three suction ports.',[1,-.47,0]);
 const pipe=shell(k.group(inlet),'pipe');
 const route=[[-3.75,.58,-1.78],[2.78,.58,-1.78],[2.78,.58,1.12]];
 line(pipe,'blue',route,.186);
 for(const z of k.lanes){
  cyl(pipe,'blue',2.78,.828,z,.148,.52);flange(pipe,2.78,.873,z,.218,'y','blue');
 }
 for(const x of [-3.63,-2.29,1.92])flange(pipe,x,.58,-1.78,.255,'x','blue');
 flange(pipe,2.78,.58,1.13,.25,'z','blue');
 for(const x of [-3.2,-.34,2.42])box(inlet,'iron',x,.2,-1.78,.19,.4,.32);
 if(!site){
  const iso=part('inletValve','Suction isolation','Mud circuit','Tank 5 inlet','The inlet shutoff separates the suction supply. A service strainer upstream intercepts coarse debris.',[0,-.15,-.8]);
  cyl(iso,'iron',-2.9,.58,-1.78,.27,.24,'x');cyl(iso,'gold',-2.9,1.04,-1.78,.035,.48);
  box(iso,'gold',-2.71,1.286,-1.78,.49,.05,.073);
  cyl(iso,'blue',-1.78,.58,-1.78,.248,.6,'x');cyl(iso,'iron',-1.78,.87,-1.78,.161,.285);
  flange(iso,-1.78,1,-1.78,.195,'y','blue');
  const dial=part('inletDial','Suction gauge','Mud circuit','Ahead of the pump','Indicates inlet pressure. This dial is illustrative and carries no operating setpoint.',[0,.24,-.6]);
  cyl(dial,'steel',1.52,.918,-1.78,.028,.31);gauge(dial,1.52,1.201,-1.78);
  flow(inlet,route.slice(0,2),'teal',.067);
  k.lanes.forEach((z,i)=>flow(inlet,[[2.78,.58,-1.78],[2.78,.58,z],[2.78,1.42,z],[1.78,1.42,z]],'teal',.047,i,'Suction'));
 }
};
