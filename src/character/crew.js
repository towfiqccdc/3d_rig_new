// crew
function worker(x,y,z,angle){
 const g=G('crew',x,y,z);g.rotation.y=angle;
 const proxy=C(g,.225,.225,1.72,new THREE.MeshBasicMaterial({visible:false}),0,.86,0);
 window.__loadGLB('asset/hse_guide.glb').then(gl=>{
 const m=redHelmet(jointRig(gl.scene));m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.userData.nocol=1;o.material.userData.nowx=1}});
 g.add(m);m.getObjectByName('foreL').rotation.x=-.35;m.getObjectByName('foreR').rotation.x=-.2;
 window.crewModels.push(m)
 }) }
window.crewModels=[];
worker(1.36,FH,3.15,-2.73);worker(-1.36,FH,3.15,2.73);worker(8,.2,13,-2.55);worker(-10,.2,2,1.75);
