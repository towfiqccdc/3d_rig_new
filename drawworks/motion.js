// All motion is driven by signed turns. Brake ramps are illustrative, never ratings.
Drawworks.motion=m=>{
 const lo=17,hi=54,trip=Drawworks.tripTurns;
 let n=36,v=0,command=0,locked=false,clock=0,application=1;
 const state={rate:1,flow:true,cycle:false};
 function order(action){
  if(action==='reset'){if(v!==0)return;locked=false;command=0;state.cycle=false;return}
  if(action==='emergency'){locked=true;state.cycle=false;command=0;return}
  if(locked||state.contact&&(action==='hoist'||action==='cycle'))return;
  state.cycle=action==='cycle';
  command=action==='lower'?-1:action==='hoist'||state.cycle?1:0;
 }
 function step(seconds){
  const dt=Math.min(.1,seconds)*state.rate;
  const upper=state.cycle?trip-1:hi;
  const limit=command>0?upper-n:n-lo;
  const target=command*Math.min(1.42,Math.sqrt(Math.max(0,2*1.66*limit)));
  const accel=locked?6:command===0?2.03:1.66;
  const old=v;
  v+=Math.max(-dt*accel,Math.min(dt*accel,target-v));
  n+=(old+v)*dt*.5;
  // At the top of the barrel the newest wrap trails the takeoff by 3/4 turn.
  if(n>=trip&&!state.tripped){
   locked=true;state.tripped=true;command=0;state.cycle=false;
  }
  if(n>=upper||n<=lo){
   n=Math.min(upper,Math.max(lo,n));v=0;
   if(command===(n===upper?1:-1))command=state.cycle?-command:0;
  }
  state.contact=n>=trip;
  if(!state.contact)state.tripped=false;
  m.toggle.rotation.z=state.contact?-.15:0;
  const stopping=command===0||target!==command*1.42&&Math.abs(v)>.001;
  const main=stopping||locked;
  application+=Math.min(1,dt*12)*((main?1:0)-application);
  const aux=v<-.001&&!locked;
  for(const {g,rate} of m.moving)g.rotation.x=n*2*Math.PI*rate;
  for(const {pad,side} of m.pads)pad.position.x=side*(.078-.022*application);
  const height=m.positionLine(n);
  clock+=dt;
  for(const {path,markers} of m.routes)markers.forEach((marker,i)=>{
   marker.visible=state.flow;
   if(state.flow)marker.position.copy(path.getPoint((clock*.69/path.getLength()+i/markers.length)%1));
  });
  Object.assign(state,{n,v,locked,main,aux,application,height,command,layer:Drawworks.winding(n).layer+1});
 }
 function hold(){v=0;application=1;step(0)}
 step(0);return Object.assign(state,{order,step,hold});
};
