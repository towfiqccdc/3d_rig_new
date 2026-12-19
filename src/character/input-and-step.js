// ---------------- input ----------------
const lock=()=>{if(TOUCH)return;try{const p=cv.requestPointerLock&&cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}};
// Escape may prevent native recapture. Allow canvas look until lock succeeds.
let captureOnEscapeUp=false;
function clearResumeLook(){
 captureOnEscapeUp=false;
 cv.classList.remove('resumeLook');
}
const resetKeepWalkOnLock=()=>{if(S.locked){S.keepWalk=false;clearResumeLook()}};
document.addEventListener('pointerlockchange',()=>{S.locked=document.pointerLockElement===cv;resetKeepWalkOnLock()});
addEventListener('keydown',e=>{if(S.on&&!S.inspecting&&!S.locked&&!TOUCH&&!S.scr&&!S.pop&&!e.repeat&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.code)>=0)lock()});
document.addEventListener('mousemove',e=>{if(!S.on||S.inspecting||S.slide||S.scr||S.pop)return;if(S.climb){const dy=e.movementY||0;if(Math.abs(dy)<250)S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-dy*.0022));return}if(!S.locked&&(e.target!==cv||(!(e.buttons&1)&&!cv.classList.contains('resumeLook'))))return;const dx=e.movementX||0,dy=e.movementY||0;if(Math.abs(dx)>250||Math.abs(dy)>250)return;
S.yaw-=dx*.0022;S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-dy*.0022))});
cv.addEventListener('click',()=>{if(S.on&&!S.inspecting&&!S.locked&&!S.scr&&!S.pop)lock()});
// Hold the walk pose while using the shared equipment tools.
function inspectPart(){
 if(S.slide||S.zip||S.climb||S.sd){toast('Finish the current action before inspecting.');return}
 const result=pickPart(0,0,true);
 if(!result){toast('Aim the crosshair at equipment and press I.');return}
 if(result==='sign')return;
 clearResumeLook();
 S.inspecting=true;
 S.orbit=false;
 for(const key in keys)keys[key]=false;
 S.jx=S.jy=S.jumpT=0;
 runOn=false;$('tbr').classList.remove('on');
 document.body.classList.add('walkInspect');
 $('resumeWalk').hidden=false;
 closePanel();syncPart();
 if(document.pointerLockElement)document.exitPointerLock();
}
function resumeWalk(capture=true,fromEscape=false){
 if(!S.inspecting)return;
 S.inspecting=S.orbit=false;
 document.body.classList.remove('walkInspect');
 $('resumeWalk').hidden=true;
 ptr.clear();sel(null);closePanel();syncPart();
 camera.clearViewOffset();camera.fov=FOV;camera.updateProjectionMatrix();
 S.hudT=0;
 S.keepWalk=capture;
 if(capture)S.scrEnd=performance.now();
 S.locked=document.pointerLockElement===cv;
 resetKeepWalkOnLock();
 if(fromEscape&&!TOUCH&&!S.locked){
  cv.classList.add('resumeLook');
  captureOnEscapeUp=true;
 }else if(capture)lock();
}
const inspectionKeys={Digit1:'centerPart',Digit2:'isolate',Digit3:'fadeRest',Digit4:'hidePart',Digit5:'details',Digit6:'bopStudy',KeyU:'undoPart',Digit0:'returnSite'};
function inspectionKey(e){
 if(e.altKey||e.metaKey||e.ctrlKey)return false;
 const key=e.code.replace('Numpad','Digit');
 const action=inspectionKeys[key];
 if(key==='KeyI'||(S.inspecting&&key==='Escape')){
  if(!e.repeat){if(S.inspecting)resumeWalk(true,key==='Escape');else inspectPart()}
 }else if(action&&(S.inspecting||removedParts.length&&(key==='KeyU'||key==='Digit0'))){
  if(!e.repeat&&!$(action).hidden&&(sid||key==='KeyU'||key==='Digit0'))$(action).onclick();
 }else return S.inspecting&&KEYS.includes(key);
 return true;
}
const KEYS=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','Space','KeyE','KeyQ','KeyV','KeyR','KeyF'];
addEventListener('keydown',e=>{if(e.target.tagName==="INPUT"||!S.on)return;if(S.pop){if(['KeyE','Escape','Enter','Space','KeyF'].indexOf(e.code)>=0){POP.close();e.preventDefault();e.stopPropagation()}return}if(S.scr){if(MEET.key(e)){e.preventDefault();e.stopPropagation()}return}if(inspectionKey(e)){e.preventDefault();e.stopPropagation();return}if(S.inspecting)return;if(e.code==='Escape'){if(!S.locked){if(e.repeat||(S.keepWalk&&performance.now()-S.scrEnd<2500))return;leave()}return}if(!KEYS.includes(e.code))return;e.preventDefault();if(e.repeat||S.slide)return;keys[e.code]=true;if((S.zip||S.climb)&&(e.code==='Space'||e.code==='KeyR'))return;
if(e.code==='Space')S.jumpT=.15;else if(e.code==='KeyE')inspect();else if(e.code==='KeyF')actF();else if(e.code==='KeyQ')inspect();else if(e.code==='KeyV'){S.tp=!S.tp;gm.visible=S.tp;if(lab)lab.visible=false}else if(e.code==='KeyR')respawn('Back at the start.')},true);
addEventListener('keyup',e=>{if(KEYS.includes(e.code)){if(S.on)e.preventDefault();keys[e.code]=false}},true);
addEventListener('keyup',e=>{
 if(e.code!=='Escape'||!captureOnEscapeUp)return;
 captureOnEscapeUp=false;
 if(S.on&&!S.inspecting&&!S.locked&&!S.scr&&!S.pop)lock();
},true);
addEventListener('blur',()=>{clearResumeLook();for(const k in keys)keys[k]=false});
function place(){gm.position.set(S.x,S.y+(S.slide?.12:0),S.z);gm.rotation.y=S.yaw+Math.PI;gm.rotation.x=S.slide?-.87:0}
function enter(){if(S.on)return;document.activeElement.blur();camera.clearViewOffset();restoreAll();closePanel();document.body.classList.add("walking");touchOn();build();ptr.clear();S.on=true;S.tp=false;S.eyeY=S.y+EYE;camera.fov=FOV;camera.near=.08;camera.updateProjectionMatrix();camera.rotation.order='YXZ';
bW.textContent='Exit walk';hud.style.display='block';bW.setAttribute('aria-pressed','true');bW.blur();gm.visible=false;if(lab)lab.visible=false;resetKeepWalkOnLock();lock();S.hudT=0;updHud();touchChk()}
function leave(){if(!S.on)return;clearResumeLook();if(S.inspecting)resumeWalk(false);if(H2S.on)H2S.stop();if(S.scr){MEET.fin()}if(S.pop)POP.close();SDS.stop();document.body.classList.remove("walking");S.on=false;touchOff();try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
for(const k in keys)keys[k]=false;camera.fov=50;camera.near=.085;camera.updateProjectionMatrix();bW.textContent='Walk site';hud.style.display='none';bW.setAttribute('aria-pressed','false');bW.blur();
gm.visible=true;if(lab)lab.visible=true;place();tg2.set(S.x,S.y+1.2,S.z);di2=34;th=S.yaw;ph=1.2}
bW.onclick=()=>S.on?leave():enter();
// ---------------- per frame ----------------
function step(dt){dt=Math.min(dt,.1);
const f=Math.max(-1,Math.min(1,((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0)+(S.jy||0))),r=Math.max(-1,Math.min(1,((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0)+(S.jx||0))),sp=(keys.ShiftLeft||keys.ShiftRight)?RUN:WALK;
const fx=-Math.sin(S.yaw),fz=-Math.cos(S.yaw),rx=Math.cos(S.yaw),rz=-Math.sin(S.yaw);let tx=fx*f+rx*r,tz=fz*f+rz*r;const tl=Math.hypot(tx,tz);if(tl>0){const mg=Math.min(1,tl);tx=tx/tl*sp*mg;tz=tz/tl*sp*mg}
// Gently track the centre only while walking straight along a flight.
if(S.tread && !r && f && Math.abs(fx)<.12){
 for(const [cx,z,dir] of accessFlights){
 const d=(S.z-z)*dir;
 if(d>=0&&d<=12.1&&Math.abs(S.x-cx)<railHalf)tx=cl((cx-S.x)*7,-1.1,1.1)
 }
}
if(S.slide)slideStep(dt);else if(S.zip)zipStep(dt);else if(S.climb)climbStep(dt,f);else if(S.scr||S.pop||S.sd){S.vx=S.vz=S.vy=0}else{const cand=gather(S.x,S.z,1.5),n=Math.max(1,Math.ceil(dt*60)),h=dt/n;for(let i=0;i<n;i++)sub(h,tx,tz,cand);}
SDS.step(dt);CWT.step(dt);CRZ.step(dt);S.spd=Math.hypot(S.vx,S.vz);S.phase+=S.spd*dt*(S.tread?2.75:2.4);const wk=S.grounded?Math.min(1,S.spd/(S.tread?1.35:2.5)):0,sw=Math.sin(S.phase)*.75*wk;
const oldPose=arms.map(a=>[a.rotation.x,a.rotation.z]);for(const arm of arms)arm.rotation.y=0;if(!(S.grounded&&S.tread))S._st=0;legs[0].rotation.x=sw;legs[1].rotation.x=-sw;arms[0].rotation.x=-sw*.8;arms[1].rotation.x=sw*.8;arms[0].rotation.z=arms[1].rotation.z=0;if(S.zip){arms[0].rotation.x=arms[1].rotation.x=-2.8;legs[0].rotation.x=legs[1].rotation.x=.15}else if(S.grounded&&S.tread&&!S.climb){arms.forEach((a,i)=>{a.rotation.x=-.17+(i?1:-1)*sw*.22;a.rotation.z=Math.sign(a.position.x)*.075});
legs[0].rotation.x=-.12+sw*.77;legs[1].rotation.x=-.12-sw*.77;const now=performance.now();if(!S._st)S._st=now;else if(now-S._st>350&&now-(S._sl||0)>10000){S._sl=now;toast('Use 3-point contact on stairs: hold the handrail. Carrying tools? Use a tool bag.')}}else if(S.climb){const q=Math.sin(S.climb.t*MBY*3.4)*.5;legs[0].rotation.x=q;legs[1].rotation.x=-q;arms[0].rotation.x=-2.5+q*.4;arms[1].rotation.x=-2.5-q*.4}arms.forEach((a,i)=>{for(const [j,k] of [[0,"x"],[1,"z"]])a.rotation[k]+=(oldPose[i][j]-a.rotation[k])*Math.exp(-dt*15)});stride(gm,S,wk);place();
const bob=S.grounded?Math.sin(S.phase*2)*.022*Math.min(1,S.spd/3):0,te=S.y+EYE-(S.slide?S.slide.sit*.72:0)+bob;S.eyeY+=(te-S.eyeY)*Math.min(1,dt*18);if(Math.abs(te-S.eyeY)>1.5)S.eyeY=te;
const cp=Math.cos(S.pitch),dx=-Math.sin(S.yaw)*cp,dy=Math.sin(S.pitch),dz=-Math.cos(S.yaw)*cp;
if(!S.tp)camera.position.set(S.x,S.eyeY,S.z);else{let dist=3.4;const ox=S.x,oy=S.eyeY,oz=S.z,bx=-dx,by=-dy+.12,bz=-dz,bl=Math.hypot(bx,by,bz);
RC.ray.origin.set(ox,oy,oz);RC.ray.direction.set(bx/bl,by/bl,bz/bl);RC.near=0;RC.far=dist;H.length=0;
for(const it of gather(ox+bx/bl*dist/2,oz+bz/bl*dist/2,dist/2+1)){if(it.box.distanceToPoint(RC.ray.origin)>dist||!RC.ray.intersectsBox(it.box))continue;it.m.raycast(RC,H)}
for(const q of H)if(q.distance<dist)dist=Math.max(.5,q.distance-.25);camera.position.set(ox+bx/bl*dist,oy+by/bl*dist,oz+bz/bl*dist)}
camera.rotation.set(S.pitch,S.yaw,0);if(S.scr)MEET.cam(dt);
S.hudT-=dt;if(S.hudT<=0){S.hudT=.25;updHud()}if(toastT>0){toastT-=dt;if(toastT<=0)hToast.style.display='none'}}
respawn();S.yaw=Math.atan2(SPAWN[0],SPAWN[1]);place();
return{get on(){return S.on},step,S,build,enter,leave,resumeWalk,inspectionKey,gather,groundAt,keys}})();
