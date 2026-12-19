const world=upgradeSite();let runTime=0;
function loop(){const dt=Math.min(.1,clock.getDelta()),t=clock.elapsedTime;
if(op){runTime+=Math.min(dt,.1);by=20+8*Math.sin(runTime*.32);pipe.rotation.y=QS.rotation.y=runTime*2.2}
BG.position.y=by;{const yb=by+.15,yt=crownY;LN.forEach(l=>{
 const dx=Math.sign(l.position.x)*(ropeR-.78);
 l.scale.y=Math.hypot(yt-yb,dx);l.rotation.z=-Math.atan2(dx,yt-yb);l.position.y=(yt+yb)/2;
})}
const pb=by-8.1;pipe.scale.y=pb+5;pipe.position.y=(pb-5)/2;
if(!hose.geometry.attributes.position||!MOB||PF.n%3===0||!op)followRotaryHose(by);
MS.tick(t);MS.drive(runTime);MEET.tick(t,dt);DMK.tick(t);SDS.tick(t);CWT.tick(t,dt);
if(WK.on&&!WK.S.orbit){if(!WK.S.inspecting)WK.step(dt)}else{const f=1-Math.exp(-6*Math.min(.1,dt));tg.lerp(tg2,f);di+=(di2-di)*f;
camera.position.set(tg.x+di*Math.sin(ph)*Math.sin(th),tg.y+di*Math.cos(ph),tg.z+di*Math.sin(ph)*Math.cos(th));camera.lookAt(tg);camera.clearViewOffset();if(sid&&!$("side").classList.contains("closed")&&innerWidth>760)camera.setViewOffset(innerWidth,innerHeight,Math.min(178,innerWidth*.18),0,innerWidth,innerHeight)}
if(sid&&(!hl.visible||["topdrive","block","rotary","standpipe","derrick"].includes(sid)||PF.n%24===0)){bx.makeEmpty();(sgs||reg[sid]||[]).forEach(g=>bx.expandByObject(g));hl.box.copy(bx)}
if(MS.on)MS.upd(t);gateUpd(dt);perfAdapt(dt);H2S.freeze();H2S.step(dt);lbFit();world(t,runTime);
if(!WK.on&&$('view').value==='Floor layout'&&ph<.08&&di>7){
 const near=camera.near;camera.near=di-4.8;camera.updateProjectionMatrix();
 try{renderField()}finally{camera.near=near;camera.updateProjectionMatrix()}
}else renderField();requestAnimationFrame(loop)}loop();
