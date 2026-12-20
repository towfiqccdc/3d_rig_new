// Fluid and solids simulation: mud in the belly, pool on the deck, underflow drops, pan film, launder, tank, cuttings.
(()=>{
const T=THREE,SH=window.SH,D=SH.D;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
SH.buildFlow=(world,ctx)=>{
 const {feed,basket,site,skid}=ctx,ws=ctx.ws||world,R={Lp:1.7,flood:false,pileCount:0},rnd=SH.rnd(97);
 const mud=(rx,ry,op)=>SH.mudMat(rx,ry,op);
 const add=(mesh,parent=world)=>{mesh.userData.noShadow=true;mesh.castShadow=false;parent.add(mesh);return mesh};
 const flat=(w,d,mat,parent)=>{const p=new T.Mesh(new T.PlaneGeometry(w,d),mat);p.rotation.x=-Math.PI/2;return add(p,parent)};
 // texture scrolling helper: dir 'x' or 'y' on the uv
 const tex=[];const scroll=(mat,ux,uy)=>tex.push([mat.map,ux,uy]);
 // belly mud volume (seen through the window and with the lids off)
 const bm=mud(2,1,.9);R.belly=new T.Mesh(new T.BoxGeometry(.66,1,1.5),bm);R.belly.position.set(-1.23,.9,0);add(R.belly);scroll(bm,.15,0);
 // sheets from the three gate openings onto the tray
 R.sheets=[];[-.5,0,.5].forEach(z=>{const mt=mud(1,1,.92),s=flat(.3,.46,mt);s.rotation.z=0;s.position.set(-.76,1.003,z);scroll(mt,0,-.5);R.sheets.push(s)});
 // pool and damp zone on the deck (in basket space so they move with it)
 const pm=mud(3,2,.86);R.pool=new T.Mesh(new T.PlaneGeometry(1,1.5),pm);R.pool.rotation.x=-Math.PI/2;R.pool.position.y=.012;basket.vib.add(R.pool);R.pool.userData.noShadow=true;scroll(pm,-.35,0);
 const dm=new T.MeshStandardMaterial({color:SH.lin(0x4a3220),transparent:true,opacity:.4,roughness:.4,depthWrite:false});
 R.damp=new T.Mesh(new T.PlaneGeometry(1,1.5),dm);R.damp.rotation.x=-Math.PI/2;R.damp.position.y=.0105;basket.vib.add(R.damp);
 // mud lost over the end if the pool reaches the discharge lip
 const lm=mud(1,1,.9);R.loss=new T.Mesh(new T.PlaneGeometry(1.5,.28),lm);R.loss.position.set(2.43,-.08,0);R.loss.rotation.y=Math.PI/2;basket.vib.add(R.loss);scroll(lm,0,-.5);R.loss.visible=false;
 // pan film
 const fg=new T.Group();fg.position.set(.38,.3,0);fg.rotation.x=.08;skid.add(fg);
 const fm=mud(4,2,.8);R.film=flat(2.46,1.8,fm,fg);R.film.position.y=.014;scroll(fm,0,.7);
 // launder liquid
 const la=skid.children.find(o=>o.type==='Group'&&o.rotation.x===.25);
 const lq=mud(1,2,.9);R.lq=flat(.3,.6,lq,la);R.lq.position.set(0,-.1,.31);scroll(lq,0,.9);
 // tank interior fluid (shows through the grating, and through the front wall when cut away)
 const h=site.hole,tm=mud(8,3,.97);R.tank=new T.Mesh(new T.BoxGeometry(8.2,1.3,4.8),tm);R.tank.position.set(0,h.level-.65,-.15);add(R.tank);scroll(tm,.04,0);
 // underflow drops (world space) and launder-end stream
 const dg=new T.SphereGeometry(1,6,5),dmat=new T.MeshStandardMaterial({color:SH.lin(0x7a4d2a),roughness:.25,metalness:.1,transparent:true,opacity:.92});
 const ND=340;R.drops=new T.InstancedMesh(dg,dmat,ND);R.drops.frustumCulled=false;add(R.drops,ws);
 const dd=[];for(let i=0;i<ND;i++)dd.push({a:0,x:0,y:0,z:0,vy:0,t:0});
 const NS=70;R.stream=new T.InstancedMesh(dg,dmat,NS);R.stream.frustumCulled=false;add(R.stream,ws);const ss=[];for(let i=0;i<NS;i++)ss.push({y:-9,t:rnd()});
 // cuttings
 const NC=280,cg=new T.IcosahedronGeometry(1,0);R.cut=new T.InstancedMesh(cg,SH.mat.cutting,NC);R.cut.frustumCulled=false;R.cut.castShadow=true;R.cut.receiveShadow=true;R.cut.userData.part='cuttings';add(R.cut,ws);R.cut.castShadow=true;
 R.cut.setColorAt(0,new T.Color());
 const cc=[];for(let i=0;i<NC;i++)cc.push({st:0,xl:0,yl:0,zl:0,s:.02,k:rnd(),w:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,rx:0,ry:0,rz:0,dry:0});
 const wet=[0x2f261d,0x372c22,0x28231e],dry=[0x645d54,0x716859,0x544e47,0x7a6f5f];
 const col=new T.Color(),obj=new T.Object3D(),v3=new T.Vector3(),P=D.P;
 R.cutPick=R.cut;
 let acc=0,dacc=0,phase=0,ph2=0;
 const chute=site.chute,bin=site.bin,lip=site.lip;
 const slope=(chute.y1-chute.y0)/(chute.x1-chute.x0);
 const chuteY=x=>chute.y0+(x-chute.x0)*slope;
 const panY=z=>.308-.08*z;
 const spawnDrop=(d,S)=>{const xl=.16+(R.Lp-.16)*Math.pow(rnd(),1.5),zl=(rnd()-.5)*1.42;v3.set(xl,-.02,zl);basket.vib.localToWorld(v3);if(ws!==world)ws.worldToLocal(v3);d.x=v3.x;d.y=v3.y;d.z=v3.z;d.vy=-.05;d.a=1;d.t=0};
 const pickCol=(arr,k)=>{const h=arr[Math.floor(k*arr.length)%arr.length];return col.setRGB((h>>16&255)/255,(h>>8&255)/255,(h&255)/255).convertSRGBToLinear()};
 R.update=(dt,time,S)=>{
  dt=Math.min(dt,.05);const sp=S.speed,run=sp>.02;
  // pool length depends on feed, vibration intensity, deck angle, and whether the screens are moving the mud
  const ang=S.angle,tgt=clamp(1.72+.55*(S.feed-1)-.32*(S.intensity-1)-.05*(ang-3),.8,2.2)*0+(run?clamp(1.62+.55*(S.feed-1)-.5*(S.intensity*sp-1)-.05*(ang-3),.8,2.22):2.3);
  R.Lp=lerp(R.Lp,S.feed<.02?.4:tgt,Math.min(1,dt*(S.feed<.02?3:.9)));R.flood=R.Lp>2.2&&S.feed>.05;
  const Lp=R.Lp,x0=.15;
  R.pool.scale.set(Lp-x0,1,1);R.pool.position.x=x0+(Lp-x0)/2;R.pool.visible=S.feed>.02;
  const dl=Math.min(2.3,Lp+.28)-Lp;R.damp.scale.set(Math.max(dl,.001),1,1);R.damp.position.x=Lp+dl/2;R.damp.visible=dl>.02&&S.feed>.02;
  R.loss.visible=R.flood;R.loss.material.opacity=clamp((Lp-2.2)/.1,0,1)*.9;
  // belly, sheets, gates
  const open=clamp(.12+.14*(S.feed-.3)/1.2,.09,.26);
  feed.gates.forEach(g=>{g.g.position.y=lerp(g.g.position.y,open,Math.min(1,dt*2))});
  const lvl=.925+.075*clamp((S.feed-.3)/1.2,0,1);const bh=lvl-.845;R.belly.scale.y=bh;R.belly.position.y=.845+bh/2;R.belly.visible=S.feed>.02;
  R.sheets.forEach(s=>{s.visible=S.feed>.02;s.material.opacity=.9});
  const fl=S.feed;
  // underflow
  const rate=(run?240:80)*fl*(.4+.6*Math.min(1,Lp/1.7));dacc+=rate*dt;
  const dummy=obj;
  for(let i=0;i<ND;i++){const d=dd[i];
   if(!d.a){if(dacc>=1&&fl>.02){dacc-=1;spawnDrop(d,S)}else{dummy.position.set(0,-9,0);dummy.scale.setScalar(0);dummy.updateMatrix();R.drops.setMatrixAt(i,dummy.matrix);continue}}
   d.vy-=9.8*dt;d.y+=d.vy*dt;const py=panY(d.z);
   if(d.y<=py){d.t+=dt;d.y=py+.004;if(d.t>.05)d.a=0;dummy.scale.set(.02,.004,.02)}else dummy.scale.set(.009,clamp(Math.abs(d.vy)*.025,.01,.04),.009);
   dummy.position.set(d.x,d.y,d.z);dummy.rotation.set(0,0,0);dummy.updateMatrix();R.drops.setMatrixAt(i,dummy.matrix)}
  R.drops.instanceMatrix.needsUpdate=true;
  R.film.parent.visible=true;R.film.material.opacity=clamp(.1+.7*fl*(.5+.5*Math.min(1,Lp/1.7)),0,.85);
  R.lq.material.opacity=R.film.material.opacity;
  // stream from the launder end to the tank fluid
  const le=la.localToWorld(v3.set(0,-.1,.62)).clone();
  for(let i=0;i<NS;i++){const q=ss[i];q.t+=dt*1.9*(.4+.6*fl);if(q.t>1){q.t-=1}
   const fall=le.y-h.level,y=le.y-fall*q.t*q.t*.9-fall*q.t*.1;dummy.position.set(le.x+(rnd()-.5)*.008,y,le.z+.04*q.t+(rnd()-.5)*.008);dummy.rotation.set(0,0,0);dummy.scale.set(.012,.04,.012);dummy.updateMatrix();R.stream.setMatrixAt(i,dummy.matrix)}
  R.stream.instanceMatrix.needsUpdate=true;R.stream.visible=fl>.02;
  R.tank.position.y=h.level-.65+.012*Math.sin(time*1.3);
  // cuttings
  phase+=dt*SH.VIS_W*sp;ph2+=dt*(.5+3*sp);
  const cosT=Math.cos(D.theta),sinT=Math.sin(D.theta);
  const v0=.17*sp*(.35+.65*S.intensity)*(1-.07*(ang-3));
  acc+=(run||true?10*fl:0)*dt;
  basket.vib.updateWorldMatrix(true,false);
  for(let i=0;i<NC;i++){const c=cc[i];
   if(c.st===0){if(acc>=1&&fl>.02){acc-=1;c.st=1;c.xl=.04+rnd()*.07;c.zl=(rnd()-.5)*1.3;c.s=.006+Math.pow(rnd(),2.4)*.02;c.yl=.2;c.w=rnd();c.dry=0;
     pickCol(wet,rnd());R.cut.setColorAt(i,col);R.cut.instanceColor.needsUpdate=true;c.rx=rnd()*6;c.ry=rnd()*6;c.rz=rnd()*6}
    else{obj.position.set(0,-9,0);obj.scale.setScalar(0);obj.updateMatrix();R.cut.setMatrixAt(i,obj.matrix);continue}}
   if(c.st===1){
    const vs=v0*(.75+.5*c.w)*(c.xl<Lp?.85:1)*(.7+.3*Math.min(1,c.s/.03));
    c.xl+=vs*dt;c.zl+=Math.sin(time*.8+c.w*20)*.004*dt;c.zl=clamp(c.zl,-.7,.7);
    const hop=c.xl>Lp?.012*sp*S.intensity*Math.abs(Math.sin(ph2*3+c.w*30)):.003*sp*Math.abs(Math.sin(ph2*2+c.w*10));
    c.yl=Math.max(c.s*.75+hop,c.yl-dt*1.1);
    if(!c.dry&&c.xl>Lp){c.dry=1;pickCol(dry,c.w);R.cut.setColorAt(i,col);R.cut.instanceColor.needsUpdate=true}
    c.rx+=dt*(c.xl>Lp?1.2:.4)*sp;c.rz+=dt*.8*sp;
    v3.set(c.xl,c.yl,c.zl);basket.vib.localToWorld(v3);if(ws!==world)ws.worldToLocal(v3);c.x=v3.x;c.y=v3.y;c.z=v3.z;
    if(c.xl>2.34){c.st=2;c.vx=Math.max(.05,vs*cosT)+.05*sp;c.vy=.06*sp+.01;c.vz=0;c.t=0}}
   else if(c.st===2){
    c.vy-=9.8*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.rx+=dt*3;c.rz+=dt*2;
    const top=.06+R.cutPileTop;
    if(c.x>chute.x0&&c.x<chute.x1&&c.y<chuteY(c.x)+c.s*.6){c.y=chuteY(c.x)+c.s*.6;c.vy=0;c.vx=Math.min(c.vx+dt*1.2,.9)}
    else if(c.x>=chute.x1-.02&&c.y<top+c.s*.5+(c.x<bin.x1-.2?R.pileTopAt:0)){c.st=3;c.t=0;c.y=Math.max(c.y,.08)}
    if(c.x>bin.x0-.15&&c.y<.08+c.s*.5){c.st=3;c.t=0;c.y=.08+c.s*.5}}
   if(c.st===3){c.t+=dt;if(c.t>.35){c.st=0;R.pileCount++;continue}c.s*=1-dt*2.2}
   obj.position.set(c.x,c.y,c.z);obj.rotation.set(c.rx,c.ry,c.rz);obj.scale.set(c.s*1.3,c.s*.8,c.s);obj.updateMatrix();R.cut.setMatrixAt(i,obj.matrix)}
  R.cut.instanceMatrix.needsUpdate=true;
  // bin pile
  const sy=clamp(.01+R.pileCount*.0016,.01,.6);R.pile=site.pile;site.pile.scale.y=sy;site.pile.position.y=.06+sy/2;R.cutPileTop=sy;R.pileTopAt=0;
  // texture scrolling
  const f=.35+.65*fl;for(const [t,ux,uy] of tex){t.offset.x+=ux*dt*f;t.offset.y+=uy*dt*f}
  R.spool=feed.spool;feed.spool.material.map.offset.y+=dt*.9*fl;
 };
 R.cutPileTop=.01;R.pileTopAt=0;
 R.reset=()=>{R.pileCount=0;for(const c of cc)c.st=0;for(const d of dd)d.a=0};
 return R};
})();
