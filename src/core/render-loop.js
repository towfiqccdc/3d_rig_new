const world=upgradeSite();let runTime=0;
function loop(){const dt=Math.min(.1,clock.getDelta()),t=clock.elapsedTime;
if(op){runTime+=Math.min(dt,.1);pipe.rotation.y=QS.rotation.y=runTime*2.2}
by=updateDrawworks(runTime);
BG.position.y=by;
LN.forEach((l,j)=>{
 const z=SX[Math.floor(j/2)],right=j%2===1,sign=right?1:-1;
 const high=right&&j===1;
 const yt=high?47.814:crownY,zt=high?-.04:right?SX[(j-3)/2]:z;
 const delta=l.userData.span||(l.userData.span=new THREE.Vector3());
 delta.set(sign*(ropeR-.78),yt-by-.15,zt-z);
 l.scale.y=delta.length();l.quaternion.setFromUnitVectors(l.up,delta.normalize());
 l.position.set(sign*(.78+ropeR)/2,(yt+by+.15)/2,(zt+z)/2);
});
const pb=by-8.1;pipe.scale.y=pb+5;pipe.position.y=(pb-5)/2;
if(!hose.geometry.attributes.position||!MOB||PF.n%3===0||!op)followRotaryHose(by);
MS.tick(t);MS.drive(runTime);MEET.tick(t,dt);DMK.tick(t);HSEStops.tick(t);SDS.tick(t);CWT.tick(t,dt);
if(WK.on&&!WK.S.orbit){if(!WK.S.inspecting)WK.step(dt)}else{const f=1-Math.exp(-6*Math.min(.1,dt));tg.lerp(tg2,f);di+=(di2-di)*f;
camera.position.set(tg.x+di*Math.sin(ph)*Math.sin(th),tg.y+di*Math.cos(ph),tg.z+di*Math.sin(ph)*Math.cos(th));camera.lookAt(tg);camera.clearViewOffset();if(sid&&!$("side").classList.contains("closed")&&innerWidth>760)camera.setViewOffset(innerWidth,innerHeight,Math.min(178,innerWidth*.18),0,innerWidth,innerHeight)}
if(sid&&(!hl.visible||["topdrive","block","rotary","standpipe","derrick"].includes(sid)||PF.n%24===0)){bx.makeEmpty();(sgs||reg[sid]||[]).forEach(g=>bx.expandByObject(g));hl.box.copy(bx)}
if(MS.on)MS.upd(t);gateUpd(dt);perfAdapt(dt);H2S.freeze();H2S.step(dt);lbFit();world(t,runTime);
if(!WK.on&&$('view').value==='Floor layout'&&ph<.08&&di>7){
 const near=camera.near;camera.near=di-4.8;camera.updateProjectionMatrix();
 try{renderField()}finally{camera.near=near;camera.updateProjectionMatrix()}
}else renderField();requestAnimationFrame(loop)}loop();
