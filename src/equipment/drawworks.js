// drawworks behind the rotary table: skid, housing, drum, flanges, two AC motors; fast line runs up to the crown

const dwScale=.8;
const DW=G('drawworks',siteLayout.drawworks[0],FH,siteLayout.drawworks[1]);
DW.scale.setScalar(dwScale);
{
const HD=meshSpecs["drawworks"];
const {geometry:gg,p,ix}=decodeRigMesh("drawworks",HD);

const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x030a1c),cs=new THREE.Color(0x7fa6e8),[c1,c2]=tdCurv(p,ix,gg.attributes.normal.array,HD.n,2,9);
for(let i=0;i<HD.n;i++){const x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2];let h=0x2459b8;
if(y<-.46)h=rigColors.darkSteel;else if(x<.205&&Math.hypot(y+.08,z)<.19)h=0x8a8f98;
c.setHex(h);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.5))*.8).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.1);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
gg.setAttribute('color',new THREE.BufferAttribute(cl,3));gg.computeBoundingBox();gg.computeBoundingSphere();
const dm=new THREE.Mesh(gg,new THREE.MeshLambertMaterial({color:rigColors.white,vertexColors:true}));dm.scale.setScalar(3.4);dm.position.set(0,-HD.mn[1]*3.4,0);dm.castShadow=dm.receiveShadow=true;DW.add(dm)}
// wire rope wound on the drum in two layers
{const WG=new THREE.Group();WG.scale.setScalar(.81);DW.add(WG);const DY=2.0,DR=.95,wm=new THREE.MeshStandardMaterial({color:0x3b4048,roughness:.45,metalness:.7});
for(let k=0;k<17;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(DR,.05,6,28),wm);t.rotation.y=Math.PI/2;t.position.set(-.8+k*.1,DY,0);t.castShadow=true;t.userData.nocol=1;WG.add(t)}
for(let k=0;k<15;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(DR+.085,.045,6,28),wm);t.rotation.y=Math.PI/2;t.position.set(-.75+k*.1,DY,0);t.castShadow=true;t.userData.nocol=1;WG.add(t)}}
strut(new THREE.Vector3(siteLayout.drawworks[0]+.54*dwScale,1.62*dwScale,siteLayout.drawworks[1]+.84*dwScale),new THREE.Vector3(ropeR,47.814,-1.5),.026,0x20252b,D);

strut(new THREE.Vector3(wAt(2.35/5)-.868,2.35,-wAt(2.35/5)+.49),new THREE.Vector3(ropeR,crownY,SX[0]),.026,0x232831,D);
