// Two linear-motion shale shakers fed from one header box. The detailed machine (frame, basket, screens, springs,
// motors, gates, flow animation) lives in shaker/*.js, shared with shaker.html. This file only places it in the rig.
function buildShaleShakers({G, E, PC, DK, pipe, valve, label, pit, chute, PIT_X, MR}) {
  const T=THREE,SH=window.SH,hb=G('shaker',E-1,2.6,3);
  B(hb,.7,.9,5,PC,0,.8,0,.4);[-2,0,2].forEach(z=>B(hb,.5,.35,.2,DK,0,.18,z));
  const dir=new T.Vector3(Math.cos(SH.THROW),Math.sin(SH.THROW),0),dummy=new T.Vector3(),units=[];
  [4.2,1.8].forEach((zc,k)=>{
    // build in a detached group so the cable and spring positions are computed in the machine's own frame
    const w=new T.Group(),skid=SH.buildSkid(),springs=SH.D.springs.slice(),feed=SH.buildFeed(),basket=SH.buildBasket(),motors=SH.buildMotors(basket.vib);
    feed.group.remove(feed.group.children[0]); // the flowline is replaced by the short pipe from the header box
    w.add(skid);w.add(feed.group);w.add(basket.tilt);w.updateMatrixWorld(true);
    SH.buildCable(skid,motors.motors[1].box.localToWorld(motors.motors[1].box.userData.gland.clone()));
    // scaled to the tank top: inlet nozzle touches the header box (E-.65), discharge lip lands on the old chute start (E+1.95)
    const nozzle=new T.Box3().setFromObject(feed.group).min.x,SC=.65,gx=E-.65-SC*nozzle,g=G('shaker',gx,2.6,zc);g.scale.set(SC,SC,SC);
    if(k===1)g.scale.z=-SC; // mirrored so the two underflow launders point away from each other
    g.add(w);
    // chute under the discharge lip, in the same frame as the particles (MR)
    const lipX=gx+SC*(-.8+2.42*Math.cos(.0524)),lipY=2.6+SC*(.98+2.42*Math.sin(.0524)-.07);
    const site={hole:{level:-.5},chute:{x0:lipX-.1,x1:lipX+.25,y0:3.12,y1:3.1},bin:{x0:1e9,x1:1e9},lip:{x:lipX,y:lipY},pile:new T.Object3D()};
    const flow=SH.buildFlow(w,{feed,basket,site,skid,ws:MR});flow.tank.visible=false;
    // field.js jitters every entry of `baskets` and the tests count them; the real motion comes from driveShakers, so register an unattached marker
    const mark=new T.Object3D();mark.userData.rest=mark.position.clone();baskets.push(mark);
    units.push({basket,motors,springs,flow,phase:k*1.7,speed:0,ramp:0,idle:true});
    chute(E+1.95,3.1,zc,2,30.05,2.05);chute(30.05,2.05,zc,2)});
  label('2  SHALE SHAKERS (2)',E+.6,6,3,'#1d4ed8');
  pipe(pit,[[E+1.6,.55,3],[32.6,.55,3],[32.6,1.55,3],[PIT_X,1.55,3],[PIT_X,1.1,3]],.12,PC);valve(pit,31,.55,3);label('3  SAND TRAP (tank 1, compartment 1) - dump line to pit',E,4.6,-.5,'#b45309');
  // called every frame with the mud-flow switch: motors spin up, baskets vibrate, mud and cuttings move
  let last=performance.now(),simT=0;
  return function driveShakers(run){
    const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;simT+=dt;
    for(const u of units){
      if(!run&&u.idle)continue;
      const tgt=run?1:0;u.speed+=(tgt-u.speed)*Math.min(1,dt*(run?1.6:.7));u.ramp+=(tgt-u.ramp)*Math.min(1,dt*1.2);
      if(!run&&u.speed<.01){u.speed=0;u.ramp=0}
      u.idle=!run&&u.speed===0;
      const sp=u.speed;u.phase+=dt*2*Math.PI*4.5*sp;
      const res=1+1.1*Math.exp(-Math.pow((sp-.32)/.09,2)),A=.0055*sp*sp*res,off=-A*Math.cos(u.phase);
      u.basket.vib.position.set(off*dir.x,off*dir.y,0);u.basket.vib.rotation.z=.0016*sp*res*Math.sin(u.phase*.5);
      for(const mo of u.motors.motors)for(const q of mo.w)q.g.rotation.z=mo.dir*u.phase+Math.PI/2;
      u.basket.tilt.updateMatrixWorld(true);
      for(let i=0;i<4;i++){u.basket.lugs[i].getWorldPosition(dummy);const c=u.springs[i];c.scale.y=Math.min(1.5,Math.max(.5,(dummy.y-.027-c.userData.base)/c.userData.h0))}
      u.flow.update(dt,simT,{speed:sp,angle:3,intensity:1,feed:u.ramp});
    }
  };
}
