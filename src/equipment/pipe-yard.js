// pipe rack and catwalk
// ===== PIPE YARD (as the reference photo): V-door ramp + long catwalk with a dark centre slot; two ground stacks of drill pipe next to the rig, two raised steel racks beyond them =====
const PY=(()=>{
const YL=rigColors.yellow,a1=Math.atan2(FH-.9,9.9),L1=Math.hypot(9.9,FH-.9),rg=G('rack',0,(FH+.9)/2,14.45);rg.rotation.x=a1;
B(rg,2.6,.2,L1,0x7b838c,0,0,0,.6,.5);B(rg,.35,.02,L1-.4,0x2b2f33,0,.11,0);[-1.25,1.25].forEach(x=>B(rg,.12,.3,L1,0x6b737b,x,.2,0));for(let k=-6;k<=6;k++)B(rg,2.2,.05,.1,rigColors.frameSteel,0,.13,k*1.0);
[-1.1,1.1].forEach(x=>B(rg,.14,.14,L1,rigColors.darkSteel,x,-.17,0));
const f=G('rack');
B(f,2.6,.2,12.4,0x7b838c,0,.8,25.6,.6,.5);B(f,.35,.02,12.2,0x2b2f33,0,.91,25.6);[-1.25,1.25].forEach(x=>B(f,.12,.25,12.4,0x6b737b,x,1,25.6));[-1,1].forEach(s=>B(f,.6,.6,.1,rigColors.darkSteel,s*1,1.2,31.75));/* end stops at both sides, centre gap so the crew can walk up the catwalk to the V-door ramp */[20,24,28,31.6].forEach(z=>{[-1.1,1.1].forEach(x=>C(f,.07,.07,.7,rigColors.darkSteel,x,.35,z,8,.6));B(f,2.6,.1,.14,rigColors.darkSteel,0,.62,z)});
for(let z=20.2;z<31.6;z+=1.2)B(f,2.3,.04,.08,rigColors.frameSteel,0,.92,z);
const gB=new THREE.CylinderGeometry(.0635,.0635,8.6,10),gJ=new THREE.CylinderGeometry(.085,.085,.45,10),gP=new THREE.CylinderGeometry(.092,.092,.07,10);[gB,gJ,gP].forEach(q=>q.rotateX(Math.PI/2));
const mB=new THREE.MeshStandardMaterial({color:rigColors.blackSteel,roughness:.6,metalness:.4}),mJ=new THREE.MeshStandardMaterial({color:0xaeb6bf,roughness:.4,metalness:.8}),mP=new THREE.MeshStandardMaterial({color:rigColors.white,roughness:.7}),cols=[rigColors.red,0x1f9d55,rigColors.yellow,rigColors.blue,rigColors.offWhite];
// pipe-rack trestle (supplied Meshy "green steel support frame", stretched to carry a 28-pipe row, lowered): two A-frame ends joined by a top beam, apex posts act as pipe stops
const RKH=meshSpecs["pipe-rack"],RKS=[1,1.14,1];let RKG=null;
const RKM=new THREE.MeshStandardMaterial({color:0x2f8a3e,roughness:.55,metalness:.3});
function rackGeo(){if(RKG)return RKG;
const {geometry:g,p,ix}=decodeRigMesh("pipe-rack",RKH);

return RKG=g}
function stack(cx,cz,layers,per,y0,raised){const g=G('rack',cx,0,cz),w=per*.15,N=layers*per,d=new THREE.Object3D(),cc=new THREE.Color(),bi=new THREE.InstancedMesh(gB,mB,N),ji=new THREE.InstancedMesh(gJ,mJ,2*N),pi=new THREE.InstancedMesh(gP,mP,2*N);let k=0;
for(let l=0;l<layers;l++)for(let i=0;i<per;i++){const x=(i-(per-1)/2)*.15,y=y0+l*.15+.0635;d.position.set(x,y,0);d.updateMatrix();bi.setMatrixAt(k,d.matrix);[-1,1].forEach((s,q)=>{d.position.set(x,y,s*4.525);d.updateMatrix();ji.setMatrixAt(2*k+q,d.matrix);d.position.set(x,y,s*4.785);d.updateMatrix();pi.setMatrixAt(2*k+q,d.matrix);pi.setColorAt(2*k+q,cc.setHex(cols[(l+i+q*2)%5]))});k++}
[bi,ji,pi].forEach(m=>{m.castShadow=m.receiveShadow=true;g.add(m)});
const top=y0+layers*.15;const px=new THREE.Mesh(new THREE.BoxGeometry(w+.6,top+.4,9.8),new THREE.MeshBasicMaterial({visible:false}));px.position.set(0,(top+.4)/2,0);g.add(px);
if(!raised){const out=cx<0?-1:1;[-3.7,3.7].forEach(z=>{const m=new THREE.Mesh(rackGeo(),RKM);m.scale.set(RKS[0]*(cx<0?1:-1),RKS[1],RKS[2]);m.position.set(0,.468*RKS[1],z-.1*RKS[2]);m.castShadow=m.receiveShadow=true;g.add(m);B(g,.06,top-y0+.3,.06,0x2f8a3e,out*2.3,y0+(top-y0+.3)/2-.02,z,.4,.6)});[-1.7,1.7].forEach(z=>{B(g,w+.06,.025,.05,0xe0a31b,0,top+.01,z);B(g,w+.06,.025,.05,0xe0a31b,0,y0-.01,z);[-1,1].forEach(s=>B(g,.025,top-y0,.05,0xe0a31b,s*(w/2+.03),(top+y0)/2,z))})}
else{[-3.6,0,3.6].forEach(z=>{B(g,w+.6,.14,.22,rigColors.blackSteel,0,y0-.07,z,.6,.5);[-1,1].forEach(s=>{C(g,.07,.07,y0,rigColors.blackSteel,s*(w/2+.25),y0/2,z,8,.6);strut(new THREE.Vector3(s*(w/2+.25),.05,z+.0),new THREE.Vector3(s*(w/2-.1),y0-.1,z),.025,rigColors.blackSteel,g)})});
[-4.2,4.2].forEach(z=>[-1,1].forEach(s=>{C(g,.06,.06,top+.45,rigColors.blackSteel,s*(w/2+.3),(top+.45)/2,z,8,.6);B(g,.16,.06,.16,YL,s*(w/2+.3),top+.48,z)}));B(g,.1,.1,8.8,rigColors.blackSteel,-(w/2+.25),y0-.2,0);B(g,.1,.1,8.8,rigColors.blackSteel,w/2+.25,y0-.2,0)}return g}
stack(...siteLayout.pipeStacks[0],2,28,.84,false);stack(...siteLayout.pipeStacks[1],2,28,.84,false);stack(...siteLayout.pipeStacks[2],4,28,1.15,true);stack(...siteLayout.pipeStacks[3],4,28,1.15,true);
[[-7.2,22.5],[7.4,23.5],[-7.3,46],[7.6,53]].forEach(q=>{const p=G('rack',q[0],0,q[1]);B(p,1.2,.1,1,0x9a7b4f,0,.05,0,.9,.8);B(p,1.2,.1,1,0x8a6b3f,0,.18,.0,.9,.8).rotation.y=.4;[-.5,0,.5].forEach(x=>B(p,.1,.1,1,0x8a6b3f,x,.1,0))});
return 1})();
