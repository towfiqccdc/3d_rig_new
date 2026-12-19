// ---------------- collision world: every solid mesh in a 4 m grid, with its own oriented bounds ----------------
const items=[],big=[],grid=new Map();let built=false,stamp=0;
const gk=(i,j)=>(i+512)*1024+(j+512);
function build(){if(built)return;built=true;scene.updateMatrixWorld(true);
const dyn=new Set();[BG,QS,wp].forEach(r=>r&&r.traverse(o=>dyn.add(o)));dyn.add(pipe);dyn.add(hose);
const sc=new THREE.Vector3();
scene.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||dyn.has(o)||Object.prototype.hasOwnProperty.call(o,'raycast'))return;for(let q=o;q;q=q.parent)if(q.userData&&q.userData.nocol)return;
const g=o.geometry,t=g&&g.type;if(!g||t==='TorusGeometry'||t==='RingGeometry'||t==='TubeGeometry'||t==='CircleGeometry'||t==='ShapeGeometry'||(t==='PlaneGeometry'&&g.parameters.width>300))return;
const mt=o.material;if(mt&&!Array.isArray(mt)&&mt.transparent&&mt.opacity<.35&&!(window.RMATS&&window.RMATS.includes(mt))&&mt!==MS.shM)return;
if(!g.boundingBox)g.computeBoundingBox();let bb=g.boundingBox;if(!bb||bb.isEmpty&&bb.isEmpty())return;
// Cover the wire above each panel and the jump arc from the raised racks.
 // Only extend collision bounds. Raycasts still use the visible panel and the gate gap stays open.
 if(o.userData.perimeter){
  bb=bb.clone();
  bb.max.y=Math.max(bb.max.y,5-o.position.y);
 }
const mw=o.matrixWorld;sc.setFromMatrixScale(mw);
const d=[(bb.max.x-bb.min.x)*sc.x,(bb.max.y-bb.min.y)*sc.y,(bb.max.z-bb.min.z)*sc.z].sort((a,b)=>a-b);if(d[1]<.05||d[2]<.12)return;
const box=bb.clone().applyMatrix4(mw).expandByScalar(.02);
const it={m:o,bb,box,nostand:o.userData.nostand||o.parent.userData.chute||!o.userData.tread&&Math.min(box.max.x-box.min.x,box.max.z-box.min.z)<.3&&(box.max.y-box.min.y)>.8,inv:mw.clone().invert(),cyl:t==='CylinderGeometry'?g.parameters:null,tread:!!o.userData.tread,st:0,stands:(()=>{for(let q=o;q;q=q.parent)if(q.userData&&q.userData.id==='stands')return true;return false})()};
items.push(it);const i0=Math.floor(box.min.x/CELL),i1=Math.floor(box.max.x/CELL),j0=Math.floor(box.min.z/CELL),j1=Math.floor(box.max.z/CELL);
if((i1-i0+1)*(j1-j0+1)>1500){big.push(it);return}
for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=gk(i,j);let a=grid.get(k);if(!a)grid.set(k,a=[]);a.push(it)}})}
function gather(x,z,r){const out=[];stamp++;for(const it of big){it.st=stamp;out.push(it)}
const i0=Math.floor((x-r)/CELL),i1=Math.floor((x+r)/CELL),j0=Math.floor((z-r)/CELL),j1=Math.floor((z+r)/CELL);
for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const a=grid.get(gk(i,j));if(a)for(const it of a)if(it.st!==stamp){it.st=stamp;out.push(it)}}return out}
const RC=siteRay(),H=[],Pl=new THREE.Vector3(),Ql=new THREE.Vector3(),Wd=new THREE.Vector3();
const SAMP=[[0,0]];for(let k=0;k<8;k++)SAMP.push([Math.cos(k*Math.PI/4)*(RAD+.02),Math.sin(k*Math.PI/4)*(RAD+.02)]);
// highest surface under the feet that can be stepped onto (stairs treads allow a taller step)
function groundAt(cand,feet,onTread){
 for(const [x,z,dir] of accessFlights){
 const d=(S.z-z)*dir;
 if(Math.abs(S.x-x)>railHalf-.01||d<0||d>12.1)continue;
 const y=FH-((FH-.2)/44)*(d<5.25?22*d/5.25:d<6.85?22:22+22*(d-6.85)/5.25);
 if(feet>y-.39&&feet<y+.75)return {y,tread:true}
 }let by=-1e9,bt=false,clearance;const y0=feet+STEP_ST;
for(const s of SAMP){const x=S.x+s[0],z=S.z+s[1];RC.ray.origin.set(x,y0,z);RC.ray.direction.set(0,-1,0);RC.near=0;RC.far=300;H.length=0;
for(const it of cand){const b=it.box;if(it.nostand||x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z||b.min.y>y0)continue;it.m.raycast(RC,H)}
H.sort((a,b)=>a.distance-b.distance);
for(const h of H){const rel=h.point.y-feet;if(rel<=STEP+.001||(rel<=STEP_ST&&(onTread||h.object.userData.tread))){// A nearby sill must not lift the player into the roof on landing.
 if(rel>.0001){
  if(clearance===undefined)clearance=limitRise(cand,feet,y0);
  if(h.point.y>clearance+.00001)continue;
 }
 if(h.point.y>by){by=h.point.y;bt=!!h.object.userData.tread}break}}}
if(by<-1e8)by=0;return{y:by,tread:bt}}
function nearestCyl(c,P,Q){const hh=c.height/2,y=Math.max(-hh,Math.min(hh,P.y)),rr=c.radiusBottom+(c.radiusTop-c.radiusBottom)*((y+hh)/c.height),r=Math.hypot(P.x,P.z);
if(r<=rr&&P.y>=-hh&&P.y<=hh){const dr=rr-r,dc=Math.min(hh-P.y,P.y+hh);if(dr<dc){const k=r>1e-6?rr/r:0;Q.set(r>1e-6?P.x*k:rr,P.y,P.z*k)}else Q.set(P.x,P.y>0?hh:-hh,P.z);return true}
const k=r>rr&&r>1e-6?rr/r:1;Q.set(P.x*k,y,P.z*k);return false}
// A head hitting the underside of a roof or lintel must stop rising before
// the horizontal solver runs. Otherwise a centred contact has no slide normal.
function limitRise(cand,previousY,targetY){
 const head=SH[SH.length-1];
 for(const it of cand){
  const b=it.box;
  if(b.min.y>targetY+head+RAD || b.min.y<previousY+head ||
     S.x<b.min.x-RAD || S.x>b.max.x+RAD || S.z<b.min.z-RAD || S.z>b.max.z+RAD)continue;
  const mw=it.m.matrixWorld;
  // Upright boxes may be rotated in plan. Test the actual footprint, not the world AABB.
  if(it.cyl || Math.abs(mw.elements[1])+Math.abs(mw.elements[9])>1e-6)continue;
  const bb=it.bb;
  Pl.set(S.x,previousY+head,S.z).applyMatrix4(it.inv);
  Ql.copy(Pl).clamp(bb.min,bb.max).applyMatrix4(mw);
  const dx=S.x-Ql.x,dz=S.z-Ql.z;
  const rise=RAD*RAD-dx*dx-dz*dz;
  if(rise<=0)continue;
  const limit=Ql.y-head-Math.sqrt(rise);
  if(limit>=previousY-.0001 && targetY>limit)targetY=Math.max(previousY,limit-.00001);
 }
 return targetY;
}
// push the body out of anything it overlaps (sliding along walls); thin rails are caught because the spheres overlap vertically
function resolve(cand){for(let pass=0;pass<3;pass++){let any=false;
for(const it of cand){const b=it.box;
 // The continuous stair surface already supports the feet. Do not let the shin probe snag the next nosing.
 if((it.m.userData.flight||it.m.userData.deck)&&b.max.y<S.y+.69&&accessFlights.some(([x,z,d])=>Math.abs(S.x-x)<railHalf+.04&&(S.z-z)*d>-.3&&(S.z-z)*d<12.6))continue;
 if(it.stands&&S.y>FH+12)continue;if(S.x<b.min.x-RAD||S.x>b.max.x+RAD||S.z<b.min.z-RAD||S.z>b.max.z+RAD)continue;
if(b.max.y<S.y+SH[0]-RAD||b.min.y>S.y+SH[SH.length-1]+RAD)continue;
for(const h of SH){const py=S.y+h;if(py<b.min.y-RAD||py>b.max.y+RAD)continue;
Pl.set(S.x,py,S.z).applyMatrix4(it.inv);let inside;
if(it.cyl)inside=nearestCyl(it.cyl,Pl,Ql);else{const bb=it.bb;Ql.set(Math.min(Math.max(Pl.x,bb.min.x),bb.max.x),Math.min(Math.max(Pl.y,bb.min.y),bb.max.y),Math.min(Math.max(Pl.z,bb.min.z),bb.max.z));
inside=Pl.x>bb.min.x&&Pl.x<bb.max.x&&Pl.y>bb.min.y&&Pl.y<bb.max.y&&Pl.z>bb.min.z&&Pl.z<bb.max.z}
if(inside){const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,ex=(b.max.x-b.min.x)/2+RAD,ez=(b.max.z-b.min.z)/2+RAD,ax=Math.abs(S.x-cx)/ex,az=Math.abs(S.z-cz)/ez;
if(ax>az)S.x=cx+(S.x>=cx?ex:-ex);else S.z=cz+(S.z>=cz?ez:-ez);any=true;continue}
Wd.copy(Ql).applyMatrix4(it.m.matrixWorld);const dx=S.x-Wd.x,dz=S.z-Wd.z,dy=py-Wd.y,dh=Math.hypot(dx,dz),rh=Math.sqrt(Math.max(RAD*RAD-dy*dy,0));
if(rh<=0||dh>=rh)continue;let nx,nz;if(dh<1e-4){nx=S.x-(b.min.x+b.max.x)/2;nz=S.z-(b.min.z+b.max.z)/2;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l}else{nx=dx/dh;nz=dz/dh}
S.x+=nx*(rh-dh);S.z+=nz*(rh-dh);any=true}}
if(!any)break}}

const pushRay=new THREE.Ray();
function crossesSolid(cand,x,z){
 for(const it of cand){
  const b=it.box;
  if(it.cyl || Math.max(x,S.x)<b.min.x || Math.min(x,S.x)>b.max.x ||
     Math.max(z,S.z)<b.min.z || Math.min(z,S.z)>b.max.z)continue;
  for(const h of SH){
   const y=S.y+h;
   if(y<b.min.y || y>b.max.y)continue;
   Pl.set(x,y,z).applyMatrix4(it.inv);
   if(it.bb.containsPoint(Pl))continue; // Allow exit from the original overlap.
   Ql.set(S.x,y,S.z).applyMatrix4(it.inv);
   pushRay.origin.copy(Pl);
   pushRay.direction.subVectors(Ql,Pl).normalize();
   if(pushRay.intersectBox(it.bb,Wd) && Pl.distanceToSquared(Wd)<=Pl.distanceToSquared(Ql))return true;
  }
 }
 return false;
}
