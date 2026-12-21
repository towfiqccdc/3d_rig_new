const BG=G('block',0,20,0,D); // traveling block: teardrop side plates with hazard stripes, 6 sheaves on one axle between the plates, ribbed top guard, clevis pin, becket lugs, swivel and hook
const stc=document.createElement('canvas');stc.width=stc.height=128;const sx2=stc.getContext&&stc.getContext('2d');let stx=null;
if(sx2){sx2.fillStyle='#f5c518';sx2.fillRect(0,0,128,128);sx2.strokeStyle='#16181b';sx2.lineWidth=40;[-128,0,128].forEach(o=>{sx2.beginPath();sx2.moveTo(-20+o,-20);sx2.lineTo(148+o,148);sx2.stroke()});stx=new THREE.CanvasTexture(stc);stx.wrapS=stx.wrapT=THREE.RepeatWrapping;stx.repeat.set(1.25,1.25)}
const bsm=new THREE.MeshStandardMaterial(stx?{map:stx,roughness:.5,metalness:.1}:{color:0xf5c518,roughness:.5});
const bp=new THREE.Shape();bp.moveTo(-.2,-1.35);bp.lineTo(.2,-1.35);bp.bezierCurveTo(.5,-.7,.95,-.4,.95,.15);bp.absarc(0,.15,.95,0,Math.PI,false);bp.bezierCurveTo(-.95,-.4,-.5,-.7,-.2,-1.35);
const bpg=new THREE.ExtrudeGeometry(bp,{depth:.1,bevelEnabled:false});bpg.translate(0,0,-.05);
[-.85,.85].forEach(z=>{const m=new THREE.Mesh(bpg,bsm);m.position.z=z;m.castShadow=true;BG.add(m);C(BG,.26,.26,.1,0x1f2328,0,.15,z*1.08,14,.5).rotation.x=Math.PI/2;
[[-.62,.4],[.62,.55],[-.12,-.95],[.25,-.55]].forEach(q=>C(BG,.05,.05,.04,0x1f2328,q[0],q[1],z*1.07,8,.5).rotation.x=Math.PI/2)});
SX.forEach(z=>{const wrap=add(BG,new THREE.TorusGeometry(.78,.026,6,32,Math.PI),0x20252b,0,.15,z);wrap.rotation.z=Math.PI;C(BG,.755,.755,.22,rigColors.grey,0,.15,z,28,.7).rotation.x=Math.PI/2;C(BG,.2,.2,.26,0x1f2328,0,.15,z,12,.5).rotation.x=Math.PI/2});
C(BG,.12,.12,1.9,0x374151,0,.15,0,10,.5).rotation.x=Math.PI/2;
const cvg=new THREE.CylinderGeometry(.9,.9,1.6,24,1,true,0,Math.PI);cvg.rotateX(Math.PI/2);cvg.rotateZ(Math.PI/2);const cvm=new THREE.Mesh(cvg,new THREE.MeshStandardMaterial({color:0xf5c518,roughness:.5,side:THREE.DoubleSide}));cvm.position.set(0,.15,0);cvm.castShadow=true;BG.add(cvm);
[-.6,-.3,0,.3,.6].forEach(z=>add(BG,new THREE.TorusGeometry(.93,.035,6,24,Math.PI),0xe2b50f,0,.15,z,.5,.5));
C(BG,.1,.1,1.1,0x1f2328,0,-1.15,0,12,.5).rotation.x=Math.PI/2;[-.2,.2].forEach(z=>B(BG,.34,.5,.12,0xf5c518,0,-1.5,z,.4,.5));
C(BG,.3,.24,.4,0xf5c518,0,-1.95,0,14,.5);
