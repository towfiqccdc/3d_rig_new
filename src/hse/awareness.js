// ---------------- HSE awareness: zones, nearby equipment, inspect ----------------
const ZN=[[flareX,flareZ,16,'RED','Flare pit exclusion zone: no ignition sources, no entry'],[-17.5,21,9.8,'RED','Crane danger zone (training boundary): keep clear of the boom, the load and the swing radius'],[-29,48.5,6,'GREEN','Muster point: report here for the headcount'],[0,0,13,'RED','Well exclusion zone: authorised crew only, H2S monitor, full PPE'],[0,0,30,'AMBER','Authorised access: hard hat, safety shoes, coverall, glasses']];
function zoneOf(){for(const z of ZN)if(Math.hypot(S.x-z[0],S.z-z[1])<z[2])return z;return null}
const boxes=[];let boxesBuilt=false;
function buildBoxes(){if(boxesBuilt)return;boxesBuilt=true;DATA.forEach(d=>{(reg[d[0]]||[]).forEach(g=>{const b=new THREE.Box3().setFromObject(g);if(!b.isEmpty())boxes.push({id:d[0],name:d[1].split(' (')[0],b,v:Math.cbrt(Math.max(1e-3,(b.max.x-b.min.x)*(b.max.y-b.min.y)*(b.max.z-b.min.z)))})})})}
function nearest(){buildBoxes();let best=null,bs=1e9;const p=new THREE.Vector3(S.x,S.y+1,S.z),cp=Math.cos(S.pitch),lx=-Math.sin(S.yaw)*cp,ly=Math.sin(S.pitch),lz=-Math.cos(S.yaw)*cp,c=new THREE.Vector3();
for(const o of boxes){const d=o.b.distanceToPoint(p);if(d>5)continue;o.b.getCenter(c).sub(p);const l=c.length()||1,fr=(c.x*lx+c.y*ly+c.z*lz)/l;const sc=d+.12*o.v+(fr>.3||d<.3?0:3);if(sc<bs){bs=sc;best={id:o.id,name:o.name,d}}}return best}
window.SIGNHIT=o=>{while(o){if(o.userData&&o.userData.sign)return o.userData.sign;o=o.parent}return null};
function inspect(){ray.setFromCamera(new THREE.Vector2(0,0),camera);const far=ray.far;ray.far=30;const hit=ray.intersectObjects(scene.children,true).find(x=>x.object!==hl&&selectable(x.object));ray.far=far;
let id=null,gp=null;{const hs=hit?ray.intersectObjects(scene.children,true).filter(x=>x.object!==hl&&selectable(x.object)&&x.distance<=hit.distance+.6):[];let sgn=null;for(const q of hs){sgn=window.SIGNHIT(q.object);if(sgn)break}if(sgn){POP.openImage(sgn);return}}if(hit){let o=hit.object;while(o&&!id){id=o.userData.id;if(id)gp=o;o=o.parent}}
if(id){sel(id,false,gp);if(S.on)POP.open(id)}else toast('Aim at equipment and press E for quick info.')}
function updHud(){const z=zoneOf();let t=z?z[3]+' ZONE · '+z[4]:'SITE · Hard hat, safety shoes, coverall and glasses at all times';if(S.y>3)t+=' · WORKING AT HEIGHT: fall arrest required';
const rn=roomNear(),rin=roomIn();if(rin)t=rin.info;{const mw=MEET.where();if(mw)t=mw}if(S.scr)t='INDUCTION SCREEN · Click a programme and the slide buttons, or use the arrow keys. Esc leaves the screen.';if(S.slide)t='ESCAPE SLIDE · Sliding to the muster cushion. No control until you land.';
const pr=promptF();if(pr){hDoor.style.display='block';hDoor.textContent=pr}else hDoor.style.display='none';
if(S.zip)t='ESCAPE LINE · Riding the derrickman escape device down the line. Look around; you stop gently at the landing.';else if(S.climb)t='CAUGHT ON THE LADDER · W / S to climb up or down, Shift to climb faster. Three points of contact, fall arrest clipped on.';
hZone.textContent=t;hZone.style.color=z?(z[3]==='RED'?'var(--bad)':z[3]==='GREEN'?'var(--ok)':'var(--ac)'):'var(--fg)';
const n=nearest();if(n){hNear.style.display='block';hNear.textContent='Near: '+n.name+' ('+n.d.toFixed(1)+' m). Aim at it and press I to inspect'}else hNear.style.display='none'}
