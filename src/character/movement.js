// ---------------- movement ----------------
function respawn(msg){S.x=SPAWN[0];S.z=SPAWN[1];S.y=.2;S.vx=S.vz=S.vy=0;S.grounded=true;S.tread=false;S.peak=S.y;S.eyeY=S.y+EYE;if(msg)toast(msg)}
function sub(h,tx,tz,cand){const k=Math.min(1,h*(S.grounded?14:3));S.vx+=(tx-S.vx)*k;S.vz+=(tz-S.vz)*k;
if(S.jumpT>0)S.jumpT-=h;if(S.coy>0)S.coy-=h;
if(S.jumpT>0&&(S.grounded||S.coy>0)){S.vy=JUMP;S.grounded=false;S.coy=0;S.jumpT=0}
const ox=S.x,oy=S.y,oz=S.z;S.x+=S.vx*h;S.z+=S.vz*h;const r=Math.hypot(S.x,S.z);if(r>ARENA){S.x*=ARENA/r;S.z*=ARENA/r}
// The landing end is an exit only. Leave the space beneath the high span open.
const foot=SL.xs-SL.L*Math.cos(SL.th);
const underside=FH+(S.x-SL.xs)*Math.tan(SL.th);
if(S.x>ox && S.x>foot-RAD && S.x<SL.xs && Math.abs(S.z-SL.zs)<.75+RAD &&
   S.y+SH[SH.length-1]+RAD>=underside-.06){
 S.x=ox;S.vx=0;
}
const g=groundAt(cand,oy,S.tread);
if(S.grounded){if(g.y>=oy-(S.tread?SNAP_ST:SNAP)){S.y=g.y;S.vy=0;S.tread=g.tread}else{S.grounded=false;S.coy=.12}}
if(!S.grounded){S.vy-=GRAV*h;const ny=S.y+S.vy*h;
if(S.vy<=0&&ny<=g.y){S.y=g.y;const drop=S.peak-g.y;S.vy=0;S.grounded=true;S.tread=g.tread;if(drop>3.5){respawn('Fall from height. This is why rig-floor edges have rails, stairs have handrails, and fall arrest is required. Back to the start.');return}}
else {
 S.y=S.vy>0?limitRise(cand,oy,ny):ny;
 if(S.y<ny)S.vy=0;
}
if(S.y>S.peak)S.peak=S.y}else S.peak=S.y;
resolve(cand);
// A furniture or ceiling correction can push the player farther than a
// movement step. Don't accept a correction that tunnels through a solid.
if(Math.hypot(S.x-ox,S.z-oz)>RAD && crossesSolid(cand,ox,oz)){
 S.x=ox;S.z=oz;S.vx=S.vz=0;
}
if(S.y<-5)respawn()}
