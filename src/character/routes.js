// ---------------- escape slide: chain gate, scripted slide, no control until the guide lands on the cushion ----------------
const SL={xs:-12.7,zs:5.2,th:40*Math.PI/180,L:(FH-.8)/Math.sin(40*Math.PI/180)};
function nearSlideGate(){
 return S.grounded && Math.abs(S.y-FH)<.4 && Math.abs(S.z-SL.zs)<.72 &&
        S.x>=-10.95 && S.x<-9.45;
}
function startSlide(){if(S.slide)return;slideChain.visible=false;S.slide={ph:0,t:0,s:0,v:.6,vx:0,sit:0,x0:S.x,z0:S.z,y0:S.y};S.vx=S.vz=S.vy=0;S.jumpT=0;for(const k in keys)keys[k]=false;toast('Chain released. Sliding down to the landing cushion.');updHud()}
function slideStep(dt){const q=S.slide,c=Math.cos(SL.th),sn=Math.sin(SL.th);q.t+=dt;
let dy=Math.PI/2-S.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));S.yaw+=dy*Math.min(1,dt*7);S.pitch+=(-.32-S.pitch)*Math.min(1,dt*5);
if(q.ph===0){const k=Math.min(1,q.t/.5),e=k*k*(3-2*k);S.x=q.x0+(SL.xs-q.x0)*e;S.z=q.z0+(SL.zs-q.z0)*e;S.y=q.y0+(FH-q.y0)*e;q.sit=e;if(k>=1){slideChain.visible=true;q.ph=1;q.t=0}}
else if(q.ph===1){q.v=Math.min(8,q.v+4.6*dt);q.s+=q.v*dt;S.x=SL.xs-q.s*c;S.y=FH-q.s*sn;S.z=SL.zs;if(q.s>=SL.L){q.ph=2;q.t=0;q.vx=-q.v*c;S.vy=-q.v*sn}}
else if(q.ph===2){S.vy-=GRAV*dt;S.x+=q.vx*dt;S.y+=S.vy*dt;if(S.y<=.55){S.y=.55;S.vy=0;q.vx*=.85;q.ph=3;q.t=0}}
else if(q.ph===3){q.vx*=Math.max(0,1-3.2*dt);S.x=Math.max(-27.3,S.x+q.vx*dt);if(q.t>1.1&&Math.abs(q.vx)<.4){q.ph=4;q.t=0}}
else{const k=Math.min(1,q.t/.6);q.sit=1-k*k*(3-2*k);if(k>=1){S.slide=null;S.vx=S.vz=S.vy=0;S.grounded=true;S.tread=false;S.peak=S.y;S.pitch=-.05;toast('Landed safely on the cushion. You have control again. Walk to the muster point.');updHud()}}}
// ---------------- enterable rooms: press F at the door of the VFD room or the power house ----------------
// rig floor was extended 2.5 m to the back: the power house, VFD room and cable trays behind it move back by the same amount
[...(reg.powerhouse||[]),...(reg.vfd||[]),...(reg.cables||[])].forEach(g=>{if(g.parent===scene)g.position.z-=2.5});
const ROOMS=[{id:'vfd',name:'VFD room',hx:4.5,hz:1.7,inZ:.7,info:'INSIDE THE VFD ROOM · Electricians only. Arc-flash PPE, no live work, keep the exit clear. Press F at the door to leave.'},
{id:'powerhouse',name:'power house',hx:7.8,hz:4.2,inZ:3.2,info:'INSIDE THE POWER HOUSE · Noise above 85 dB: ear defence. Hot exhaust and rotating parts: keep clear of the engines. Press F at the door to leave.'}],_rv=new THREE.Vector3();
window.__ROOMS=()=>{roomsInit();return ROOMS};
function roomsInit(){for(const r of ROOMS){if(r.g)continue;let g=null,n=-1;(reg[r.id]||[]).forEach(x=>{if(x.children.length>n){n=x.children.length;g=x}});r.g=g}}
function roomLocal(r){r.g.updateMatrixWorld();return r.g.worldToLocal(_rv.set(S.x,S.y,S.z))}
function roomIn(){roomsInit();for(const r of ROOMS){if(!r.g)continue;const p=roomLocal(r);if(Math.abs(p.x)<r.hx-.05&&Math.abs(p.z)<r.hz-.05&&p.y<4.6)return r}return null}
function roomNear(){roomsInit();for(const r of ROOMS){if(!r.g)continue;const p=roomLocal(r);
if(Math.abs(p.x)<r.hx-.05&&Math.abs(p.z)<r.hz-.05&&p.y<4.6){if(p.z>r.hz-2.4&&Math.abs(p.x-2.4)<2.2)return{r,dir:'out'}}
else if(p.z>r.hz-.1&&p.z<r.hz+2.5&&Math.abs(p.x-2.4)<1.7&&p.y<2)return{r,dir:'in'}}return null}
function doorAct(){if(S.slide)return;const n=roomNear();if(!n){toast('Press F at a door, at a ladder foot or top, or at the escape device on the monkey board.');return}
const r=n.r,th=r.g.rotation.y,into=n.dir==='in',lz=into?r.inZ:r.hz+1.7;_rv.set(2.4,.4,lz);r.g.localToWorld(_rv);
hFade.style.transition='none';hFade.style.opacity='1';void hFade.offsetWidth;hFade.style.transition='opacity .7s';hFade.style.opacity='0';
S.x=_rv.x;S.z=_rv.z;S.y=.45;S.vx=S.vz=S.vy=0;S.grounded=false;S.tread=false;S.peak=S.y;S.yaw=into?th:th+Math.PI;S.pitch=-.05;S.eyeY=S.y+EYE;
if(into)toast('You are inside the '+r.name+'. The exit door (green EXIT sign) is behind you. Aim at equipment and press I to inspect it.');S.hudT=0;updHud()}
// F at the left ladder foot or on its side landing.
const BYW=FH+MBY,exitZ=ladderZ(MBY)+.95;
function ladPos(t){const y=MBY*t;return[ladderX(y)-.34,FH+y,ladderZ(y)]}
function ladNear(){
 if(Math.abs(S.y-FH)<.7&&Math.hypot(S.x-ladderFoot,S.z-ladderZ(0))<1.7)return{dir:'up'};
 if(Math.abs(S.y-BYW)<.9&&Math.hypot(S.x-ladderExit,S.z-exitZ)<.85)return{dir:'down'};
 return null
}
function startClimb(t0){if(t0>.5)S.cw=true;S.climb={t:t0,ph:0,tt:0,x0:S.x,y0:S.y,z0:S.z};S.vx=S.vz=S.vy=0;S.grounded=false;S.jumpT=0;for(const k in keys)keys[k]=false;
S.pitch=Math.max(S.pitch,-.2);toast(t0<.5?'On the ladder: W to climb up, S to climb down.':'On the ladder: S to climb down.');updHud()}
function endClimb(top){S.climb=null;S.cw=false;S.vx=S.vz=S.vy=0;S.jumpT=0;S.grounded=false;S.tread=false;
if(top){S.x=ladderExit;S.z=exitZ;S.y=BYW+.03;S.yaw=Math.PI/2;toast('You are on the monkey board landing. Walk the gangway to the racks and the escape device on the front left.')}
else{S.x=ladderFoot;S.z=ladderZ(0);S.y=FH+.05;S.yaw=-Math.PI/2;toast('Back on the rig floor.')}S.pitch=-.05;S.peak=S.y;S.eyeY=S.y+EYE;updHud()}
function climbStep(dt,f){const c=S.climb;c.tt+=dt;if(c.ph===2){
 const k=Math.min(1,c.tt/.42),e=k*k*(3-2*k),p=ladPos(c.t);
 S.x=p[0]+((c.t?ladderExit:ladderFoot)-p[0])*e;
 S.y=p[1]+.07*Math.sin(k*Math.PI);S.z=p[2]+(c.t?.95:0)*e;
 if(k>=1)endClimb(c.t===1);return
}
const face=-Math.PI/2;let dy=face-S.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));S.yaw+=dy*Math.min(1,dt*8);
if(c.ph===0){const k=Math.min(1,c.tt/.4),e=k*k*(3-2*k),p=ladPos(c.t);S.x=c.x0+(p[0]-c.x0)*e;S.y=c.y0+(p[1]-c.y0)*e;S.z=c.z0+(p[2]-c.z0)*e;if(k>=1)c.ph=1;return}
const sp=(keys.ShiftLeft||keys.ShiftRight)?2.2:1.3;c.t+=f*sp*dt/MBY;
if(c.t>=1&&f>0||c.t<=0&&f<0){c.t=f>0?1:0;c.ph=2;c.tt=0}
const p=ladPos(c.t);S.x=p[0];S.y=p[1];S.z=p[2]}
// escape line: same end points as the line built on the monkey board
const ZP={A:new THREE.Vector3(-5.73,BYW+2.2,7.2),B:new THREE.Vector3(-67.34,2.4,10.4)};ZP.L=ZP.A.distanceTo(ZP.B);ZP.d=ZP.B.clone().sub(ZP.A).normalize();ZP.SAG=1.8;ZP.DZ=.6;ZP.at=(s,dz)=>{const u=Math.max(0,Math.min(1,s/ZP.L));return ZP.A.clone().lerp(ZP.B,u).add(new THREE.Vector3(0,-ZP.SAG*4*u*(1-u),dz||0))};
function escEG(){let r=null;(reg.escapeline||[]).forEach(g=>{if(g.userData.T)r=g});return r}
// two escape lines: the device at the top is the loaded one. While the rider goes down one line the other (empty) device is hauled up, ready for the next person.
const ESC={k:0};
function devAt(k,sv){const eg=escEG(),d=eg&&eg.userData.dev&&eg.userData.dev[k];if(!d)return;const sq=Math.max(.5,Math.min(sv,ZP.L-1.4)),dz=k*ZP.DZ,Pt=ZP.at(sq,dz),t1=ZP.at(sq-.3,dz).sub(ZP.at(sq+.3,dz));
d.T.position.set(Pt.x,Pt.y-BYW,Pt.z);d.T.rotation.set(0,Math.atan2(-t1.z,t1.x),Math.atan2(t1.y,Math.hypot(t1.x,t1.z)));d.H.position.copy(d.T.position).add(new THREE.Vector3(0,-.3,0).applyEuler(d.T.rotation))}
devAt(0,.5);devAt(1,ZP.L-1.4);
function escNear(){return Math.abs(S.y-BYW)<1.2&&Math.hypot(S.x+5.4,S.z-7.2)<1.9}
function startZip(){const eg=escEG();S.zip={s:.5,v:0,ph:0,tt:0,x0:S.x,y0:S.y,z0:S.z,eg,k:ESC.k};S.vx=S.vz=S.vy=0;S.grounded=false;S.jumpT=0;for(const k in keys)keys[k]=false;
S.yaw=Math.atan2(-ZP.d.x,-ZP.d.z);S.pitch=-.12;toast('You clip onto the trolley and step off. The line takes you down slowly. You can look around.');updHud()}
function zipStep(dt){const q=S.zip;q.tt+=dt;const dz=q.k*ZP.DZ,P=ZP.at(q.s,dz),fy=P.y-2.05;
if(q.ph===0){const k=Math.min(1,q.tt/.9),e=k*k*(3-2*k);S.x=q.x0+(P.x-q.x0)*e;S.z=q.z0+(P.z-q.z0)*e;S.y=q.y0+(fy-q.y0)*e;if(k>=1){q.ph=1;q.tt=0}}
else if(q.ph===1){const rem=ZP.L-q.s;let vt=4.8;if(rem<16)vt=Math.max(.8,Math.sqrt(2*.9*Math.max(0,rem-1.4)));q.v+=(vt-q.v)*Math.min(1,dt*(vt>q.v?.5:2));q.s=Math.min(ZP.L-1.4,q.s+q.v*dt);
const P2=ZP.at(q.s,dz);S.x=P2.x;S.z=P2.z;S.y=P2.y-2.05;if(ZP.L-q.s<=1.45){q.ph=2;q.tt=0;q.y1=S.y}}
else{const g=groundAt(gather(S.x,S.z,1.5),q.y1+.3,false).y,k=Math.min(1,q.tt/1.2),e=k*k*(3-2*k);S.y=q.y1+(Math.max(g,.2)-q.y1)*e;
if(k>=1){devAt(q.k,ZP.L-1.4);devAt(1-q.k,.5);ESC.k=1-q.k;S.zip=null;S.vx=S.vz=S.vy=0;S.grounded=true;S.tread=false;S.peak=S.y;S.pitch=-.05;toast('Landed safely at the end of the escape line. Walk to the muster point.');updHud();return}}
{const sq=Math.min(q.s,ZP.L-1.4);devAt(q.k,sq);devAt(1-q.k,.5+ZP.L-1.4-sq)}}
function promptF(){if(S.scr)return null;
if(!S.slide&&nearSlideGate())return 'Press F to release the chain and slide down';
if(S.slide||S.climb||S.zip)return S.climb?'W / S: climb up or down':null;const mp=MEET.prompt();if(mp)return mp;const l=ladNear();if(CWT.inCircle()&&!S.cw)return'Press F: clip on to the counterweight line and go onto the ladder';if(l)return l.dir==='up'?(S.cw?'Press F to climb the ladder to the monkey board':'Step into the yellow circle first (counterweight line)'):'Press F to climb down the ladder';
if(escNear())return'Press F to use the escape device and ride the line down';
const rn=roomNear();return rn?'Press F to '+(rn.dir==='in'?'enter the ':'leave the ')+rn.r.name:null}
function actF(){if(S.slide||S.zip||S.climb||S.scr)return;if(nearSlideGate()){startSlide();return}if(MEET.near()){MEET.open();return}const l=ladNear();if(l){if(l.dir==='up'&&!S.cw){if(!CWT.inCircle()){toast('Step into the yellow circle in front of the ladder first, then press F.');return}S.cw=true;toast('Harness clipped to the counterweight line. Climb with W (up) or S (down).')}startClimb(l.dir==='up'?0:1);return}if(escNear()){startZip();return}doorAct()}
