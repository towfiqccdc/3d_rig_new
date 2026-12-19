// ===== TOP DRIVE (AC top drive, 500-ton class, as the reference pictures): lifting bail + counterbalance cylinders, gooseneck (S-pipe) + wash pipe packing, 2 AC motors with blowers and disc brakes, gearbox, link adapter, pipe handler with link tilt, remote + manual IBOP, saver sub, backup tong (torque wrench), red links + elevator, guide dolly on the rails =====
const TD=G('topdrive',0,-.9,0,BG),QS=new THREE.Group();TD.add(QS);

{const YC=rigColors.yellow,DKC=rigColors.blackSteel,SC=rigColors.steel,RDL=rigColors.red;
// Top drive = Meshy AI model (embedded GLB geometry, decimated to ~60k triangles, 16-bit quantised). Scaled to a 7.4 m tall unit (about 1.9 m wide), hung from the hook; guide dolly added behind it.
{
const HD=meshSpecs["top-drive"];
const {geometry:g,p,ix}=decodeRigMesh("top-drive",HD);

{const cl=new Float32Array(HD.n*3),c=new THREE.Color(),Y0=HD.mx[1],Hh=HD.mx[1]-HD.mn[1],nm=g.attributes.normal.array,[c1,c2]=tdCurv(p,ix,nm,HD.n,2,9),cd=new THREE.Color(0x14161a),cs=new THREE.Color(0xc4cad2);
for(let i=0;i<HD.n;i++){const x=Math.abs(p[i*3]),t=(Y0-p[i*3+1])/Hh;let h;
if(t<.075)h=DKC;else if(t<.37)h=YC;else if(t<.415)h=DKC;else if(t<.5)h=x>.1?RDL:YC;else if(t<.93)h=x>.085?RDL:(t<.58?SC:(t<.62?YC:(t<.8?DKC:SC)));else h=RDL;
c.setHex(h);const cv=c1[i]/.0016+c2[i]/.012;const dk=Math.max(0,Math.min(1,cv*.5)),lt=Math.max(0,Math.min(1,-cv*.3));c.lerp(cd,dk*.85).lerp(cs,lt*.28);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
g.setAttribute('color',new THREE.BufferAttribute(cl,3))}
g.computeBoundingBox();g.computeBoundingSphere();
const tm=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:rigColors.white,vertexColors:true,roughness:.5,metalness:.4}));
tm.scale.setScalar(3.9);tm.position.set(0,-2.1-HD.mx[1]*3.9,-.25);tm.castShadow=true;tm.receiveShadow=true;tm.userData.nocol=1;
const bx=new THREE.Box3(),hv=new THREE.Vector3();tm.raycast=function(rc,hits){bx.copy(g.boundingBox).applyMatrix4(this.matrixWorld);if(rc.ray.intersectBox(bx,hv))hits.push({distance:rc.ray.origin.distanceTo(hv),point:hv.clone(),object:this})};
TD.add(tm)}
// guide dolly (carriage) with standoffs, rollers, side guide shoes and back guards, riding on the two rails
B(TD,1.9,3.2,.22,0x3a4148,0,-4.3,-1.2,.4,.5);[-3.3,-4.3,-5.3].forEach(y=>[-.6,.6].forEach(x=>B(TD,.3,.3,.2,YC,x,y,-1.03,.4,.5)));
[-.6,.6].forEach(x=>[-3.2,-5.4].forEach(y=>{C(TD,.11,.11,.2,DKC,x,y,-1.43,12,.5).rotation.z=Math.PI/2;[-1,1].forEach(s=>B(TD,.1,.34,.28,DKC,x+s*.15,y,-1.62,.5,.5));B(TD,.14,.22,.7,YC,x+(x>0?.4:-.4),y,-1.5,.4,.5)}));[-3.2,-5.4].forEach(y=>[-1,1].forEach(s=>B(TD,.31,.2,.1,YC,s*.93,y,-1.84,.4,.5)))}

// Travelling-block hook body (lower part) = Meshy AI model (Yellow Crane Hook GLB, lower latch assembly cut off the block, decimated, 16-bit quantised); hangs under the neck and holds the top-drive bail
{
const HD=meshSpecs["hook"];
const {geometry:g,p,ix}=decodeRigMesh("hook",HD);

const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x14161a),cs=new THREE.Color(0xc4cad2),[c1,c2]=tdCurv(p,ix,g.attributes.normal.array,HD.n,2,9);for(let i=0;i<HD.n;i++){const t=-p[i*3+1]/(HD.mx[1]-HD.mn[1]);c.setHex(t<.62?0xf5c518:rigColors.charcoal);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.5))*.8).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.28);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
g.setAttribute('color',new THREE.BufferAttribute(cl,3));g.computeBoundingBox();g.computeBoundingSphere();
const hm=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:rigColors.white,vertexColors:true,roughness:.5,metalness:.4}));
hm.scale.setScalar(2.2);hm.position.set(0,-2.15,0);hm.castShadow=true;hm.receiveShadow=true;hm.userData.nocol=1;
const bx=new THREE.Box3(),hv=new THREE.Vector3();hm.raycast=function(rc,hits){bx.copy(g.boundingBox).applyMatrix4(this.matrixWorld);if(rc.ray.intersectBox(bx,hv))hits.push({distance:rc.ray.origin.distanceTo(hv),point:hv.clone(),object:this})};
BG.add(hm)}
// Guide travel is bounded by the block animation (+12 to +28 m).
for(const x of [-.6,.6]){
 B(D,.14,25.1,.14,rigColors.steel,x,17.5,-1.62,.6);
 for(let y=5;y<=30;y+=5){
   const w=wAt(y/5);
   B(D,.105,.12,w-1.68,bm,x,y-.05,-(w+1.68)/2);
   strut(new THREE.Vector3(Math.sign(x)*w,y,-w),new THREE.Vector3(x,y,-1.97),.052,bm,D);
 }
}
const LN=[];SX.forEach(z=>[-1,1].forEach(s=>LN.push(C(D,.026,.026,1,0x20252b,s*(.78+ropeR)/2,0,z,6)))); // 12 drilling-line strands, block sheaves to crown sheaves
