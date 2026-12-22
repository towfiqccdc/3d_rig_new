// Positive side = right tong. A negative Y rotation makes up a right-hand thread.
function tongStroke(t,side){
 const ease=(a,b)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*(3-2*k)};
 const approach=ease(0,.16),grip=ease(.16,.28),take=ease(.28,.41);
 const progress=ease(.41,.78),release=ease(.8,1);
 const {arm,x:offset,z:rear,finish}=tongStroke.layout;
 const angle=finish+.18*(1-progress),x=side*arm*Math.cos(angle),z=arm*Math.sin(angle);
 const length=Math.hypot(offset*side-x,rear-z);
 const cosine=(x*(offset*side-x)+z*(rear-z))/(arm*length);
 const included=Math.acos(cosine),force=(1-release)*(4*take+36*(side<0?progress:ease(.41,.53)*(1-.82*ease(.53,.69))));
 return {approach,grip,take,progress,release,angle,x,z,force,included,torque:force*arm*Math.sin(included),
  stroke:(Math.hypot(offset-arm*Math.cos(finish+.18),rear-arm*Math.sin(finish+.18))-length)/2};
}
// Final radial arm is perpendicular to the taut line from the outboard cathead.
tongStroke.layout=Object.freeze({
 arm:1.5,x:3.04,z:-7.68,postX:3.76,postZ:-7.32,
 get finish(){return Math.acos(this.arm/Math.hypot(this.x,this.z))-Math.atan2(-this.z,this.x)}
});
if(typeof module!=='undefined')module.exports=tongStroke;
