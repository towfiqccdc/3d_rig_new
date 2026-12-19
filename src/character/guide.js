// ===================== HSE GUIDE: first-person walk-through (WASD + mouse look + Space to jump) =====================
// A guide figure stands on the site. "Walk as HSE guide" puts the camera at his eyes. Collision uses the real scene meshes:
// ground and stairs by ray-casting down, walls by a stack of body spheres against each mesh's own (rotated) bounding box or cylinder.
const WK=(()=>{
const EYE=1.66,RAD=.3,STEP=.36,STEP_ST=.66,SNAP=.42,SNAP_ST=.7,GRAV=13,JUMP=5.0,WALK=3.4,RUN=6.2,ARENA=103,CELL=4,SH=[.62,.92,1.22,1.5,1.72],SPAWN=[10,31],FOV=72;
const S={on:false,tp:false,locked:false,x:0,y:.2,z:0,vx:0,vz:0,vy:0,yaw:0,pitch:-.05,grounded:true,tread:false,slide:null,climb:null,zip:null,phase:0,eyeY:0,spd:0,peak:0,jumpT:0,coy:0,hudT:0};
const keys={};
// ---------------- the guide figure ----------------
const gm=new THREE.Group(),legs=[],arms=[];gm.rotation.order='YXZ';scene.add(gm);
{const M=(c,m=.1,r=.8)=>{const q=new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});q.userData.nowx=1;return q};
const mk=(geo,mt,x,y,z,p)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);o.castShadow=true;o.raycast=()=>{};(p||gm).add(o);return o};
const navy=M(0x1f3a5f,.05,.85),vest=M(0xff7a00,0,.6),silver=M(0xdfe6ea,.3,.4),skin=M(0xb9825a,0,.8),boot=M(0x1a1a1a,.1,.7),hat=M(0xf2c200,.1,.4),glass=M(0x101418,.4,.2);
[-1,1].forEach(s=>{const lg=new THREE.Group();lg.position.set(s*.1,.9,0);gm.add(lg);mk(new THREE.BoxGeometry(.16,.82,.18),navy,0,-.41,0,lg);mk(new THREE.BoxGeometry(.17,.1,.3),boot,0,-.86,.05,lg);mk(new THREE.BoxGeometry(.165,.04,.185),silver,0,-.55,0,lg);legs.push(lg);
const ar=new THREE.Group();ar.position.set(s*.27,1.4,0);gm.add(ar);mk(new THREE.BoxGeometry(.11,.58,.12),navy,0,-.29,0,ar);mk(new THREE.BoxGeometry(.115,.04,.125),silver,0,-.3,0,ar);mk(new THREE.SphereGeometry(.055,10,8),skin,0,-.62,0,ar);arms.push(ar)});
mk(new THREE.BoxGeometry(.4,.5,.22),navy,0,1.17,0);mk(new THREE.BoxGeometry(.43,.46,.245),vest,0,1.2,0);
[1.1,1.3].forEach(y=>mk(new THREE.BoxGeometry(.44,.045,.25),silver,0,y,0));[-.11,.11].forEach(x=>mk(new THREE.BoxGeometry(.045,.46,.25),silver,x,1.2,0));
mk(new THREE.CylinderGeometry(.05,.055,.1,10),skin,0,1.46,0);const hd=mk(new THREE.SphereGeometry(.105,16,12),skin,0,1.57,0);hd.scale.set(.95,1.12,1);
const dome=mk(new THREE.SphereGeometry(.125,18,10,0,Math.PI*2,0,Math.PI/2),hat,0,1.6,0);mk(new THREE.CylinderGeometry(.165,.165,.014,20),hat,0,1.607,.02);mk(new THREE.BoxGeometry(.05,.025,.26),hat,0,1.735,0);
mk(new THREE.BoxGeometry(.2,.04,.03),glass,0,1.585,.1);
{const c=document.createElement('canvas');c.width=128;c.height=64;const q=c.getContext&&c.getContext('2d');if(q){q.fillStyle='#ff7a00';q.fillRect(0,0,128,64);q.fillStyle='#10161c';q.font='bold 40px sans-serif';q.textAlign='center';q.fillText('HSE',64,46);
const p=new THREE.Mesh(new THREE.PlaneGeometry(.3,.15),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));p.position.set(0,1.26,-.13);p.rotation.y=Math.PI;p.raycast=()=>{};gm.add(p)}}}
// real-person guide (textured Meshy safety engineer): skinned model asset/hse_guide.glb (bones legL legR armL armR drive the same walk, climb and zip poses). The blocky figure stays as the fallback if the file is missing.
{const kids=gm.children.slice();
window.__loadGLB('asset/hse_guide.glb').then(gl=>{const m=jointRig(gl.scene),L=m.getObjectByName('legL'),R=m.getObjectByName('legR'),AL=m.getObjectByName('armL'),AR=m.getObjectByName('armR');if(!(L&&R&&AL&&AR))return;
m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.raycast=()=>{};o.material.userData.nowx=1}});
kids.forEach(k=>{k.visible=false});gm.add(m);legs[0]=L;legs[1]=R;arms[0]=AL;arms[1]=AR;
}).catch(()=>{})}
let lab=null;
{const c=document.createElement('canvas');c.width=320;c.height=72;const q=c.getContext&&c.getContext('2d');if(q){q.fillStyle='rgba(20,26,33,.86)';q.fillRect(0,0,320,72);q.fillStyle='#fbbf24';q.font='bold 27px sans-serif';q.textAlign='center';q.fillText('HSE GUIDE',160,32);q.fillStyle='#fff';q.font='20px sans-serif';q.fillText('Choose Walk site',160,58);
lab=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));lab.scale.set(3.6,.81,1);lab.position.set(0,3,0);lab.raycast=()=>{};lab.renderOrder=30;gm.add(lab)}}
