// Stationary assembly: skid, base walls, catch pan, spring supports, underflow launder.
(()=>{
const T=THREE,SH=window.SH,m=SH.mat;
const D=SH.D={P:new T.Vector3(-0.8,0.98,0),theta:3*Math.PI/180,L:2.36,W:1.68,
 stations:[[.45,-1],[.45,1],[1.85,-1],[1.85,1]],lugY:-.12,springH:.30,coil:null};
SH.buildSkid=()=>{
 const g=new T.Group();g.name='skid';
 // ---- skid frame: rails and cross members
 const sk=new T.Group();g.add(sk);
 for(const z of[-.82,-.36,.36,.82]){SH.bx(sk,3.2,.14,.012,m.paintDark,0,.07,z-.05);SH.bx(sk,3.2,.14,.012,m.paintDark,0,.07,z+.05);SH.bx(sk,3.2,.012,.112,m.paintDark,0,.14,z);SH.bx(sk,3.2,.012,.112,m.paintDark,0,.006,z)}
 for(let i=0;i<8;i++){const x=-1.5+i*3/7;SH.bx(sk,.1,.12,1.8,m.paint,x,.07,0)}
 for(const x of[-1.6,1.6])SH.bx(sk,.06,.16,1.92,m.paint,x,.08,0);
 const feet=new SH.Bolts(.016,.014,m.steelDark);
 for(const x of[-1.45,-.5,.5,1.45])for(const z of[-.82,.82])feet.add(x,.15,z).add(x,.15,z+.05);feet.build(sk);
 // lifting eyes at top corners of the walls
 for(const sx of[-1,1])for(const sz of[-1,1]){const e=new T.Group();e.position.set(sx*1.5,.74,sz*.96);
  SH.plate(e,[[-.07,0],[.07,0],[.04,.11],[-.04,.11]],.03,m.paint,0,0,0,[[0,.07,.026]]);
  SH.mesh(e,new T.TorusGeometry(.04,.011,8,18),m.steel,0,.07,0).rotation.y=0;sk.add(e)}
 SH.part('skid',sk);
 // ---- base side walls with access covers
 const bw=new T.Group();g.add(bw);
 const wallPts=[[-1.6,.14],[1.6,.14],[1.6,.64],[1.5,.74],[-1.5,.74],[-1.6,.64]];
 SH.plate(bw,wallPts,.04,m.paint,0,0,.93,[[.1,.36,.115]]);SH.plate(bw,wallPts,.04,m.paint,0,0,-.93);
 for(const z of[.955,-.955]){SH.bx(bw,3.2,.045,.03,m.paintDark,0,.74,z);SH.bx(bw,3.2,.04,.03,m.paintDark,0,.14,z)}
 const cov=new SH.Bolts(.011,.012,m.steel);
 for(const sz of[1,-1])for(const x of[-.5,.62]){const w=.56,h=.3,y=.45,z=sz*.962;
  SH.bx(bw,w+.06,h+.06,.012,m.steelDark,x,y,z);SH.bx(bw,w,h,.02,m.rubber,x,y,z+sz*.01);
  for(let i=0;i<6;i++){cov.add(x-w/2+.03+i*(w-.06)/5,y+h/2-.025,z+sz*.02,'z').add(x-w/2+.03+i*(w-.06)/5,y-h/2+.025,z+sz*.02,'z')}
  SH.bx(bw,.14,.025,.025,m.zinc,x,y,z+sz*.045);SH.bx(bw,.025,.04,.04,m.zinc,x-.06,y,z+sz*.03);SH.bx(bw,.025,.04,.04,m.zinc,x+.06,y,z+sz*.03)}
 cov.build(bw);
 SH.warn(bw,.24,.17,1.18,.5,.962,0,'DANGER','MOVING PARTS');SH.warn(bw,.1,.3,-1.52,.4,.962,0,'LIFTING','POINT');SH.warn(bw,.1,.3,1.52,.4,.962,0,'LIFTING','POINT');
 SH.decal(bw,.34,.14,-1.05,.45,.962,0,(c,w,h)=>{c.fillStyle='#c7ccd1';c.fillRect(0,0,w,h);c.fillStyle='#222';c.textAlign='center';c.font='bold 30px Arial';c.fillText('SHALE SHAKER',w/2,42);c.font='20px Arial';c.fillText('LINEAR MOTION · LM-3',w/2,72);c.fillText('ILLUSTRATIVE MODEL',w/2,100)});
 g.userData.cutWall=[];SH.part('basewall',bw);
 // base-wall z+ wall is hidden in cutaway
 bw.children.forEach(o=>{if(o.position.z>.9||(o.isMesh&&o.geometry.type==='ExtrudeGeometry'&&o.position.z>0))SH.cut.push(o)});
 // ---- catch pan (underflow hopper)
 const pan=new T.Group();g.add(pan);
 const slope=.08;
 const fl=SH.bx(pan,2.5,.016,1.84,m.steelDark,.38,.3,0);fl.rotation.x=slope;
 SH.bx(pan,.03,.4,1.84,m.paintDark,-.86,.42,0);SH.bx(pan,.03,.42,1.84,m.paintDark,1.58,.43,0);
 for(const sz of[1,-1]){SH.bx(pan,2.5,.06,.04,m.paintDark,.38,.3-sz*.9*Math.sin(slope)+.04,sz*.9)}
 SH.cy(pan,.115,.16,m.steel,.1,.36,1.01,'z',28);SH.cy(pan,.17,.03,m.steel,.1,.36,1.095,'z',28);
 const fb=new SH.Bolts(.011,.014,m.steelDark);for(let i=0;i<8;i++){const a=i*Math.PI/4;fb.add(.1+.14*Math.cos(a),.36+.14*Math.sin(a),1.115,'z')}fb.build(pan);
 SH.part('pan',pan);
 // ---- underflow launder (open U-channel) from the pan outlet to the tank opening
 const la=new T.Group();la.position.set(.1,.36,1.11);la.rotation.x=.25;g.add(la);
 SH.bx(la,.34,.015,.62,m.steel,0,-.115,.31);
 for(const sx of[-1,1])SH.bx(la,.015,.13,.62,m.steel,sx*.1625,-.05,.31);
 SH.bx(la,.34,.1,.015,m.steel,0,-.05,0);
 for(const sx of[-1,1])SH.bx(la,.03,.03,.62,m.zinc,sx*.17,.02,.31);
 SH.part('launder',la);
 for(const sx of[-1,1]){const leg=new T.Group();SH.bx(leg,.04,.18,.04,m.steelDark,sx*.18+.1,.09,1.3);SH.bx(leg,.1,.015,.1,m.steelDark,sx*.18+.1,.008,1.3);g.add(leg);SH.part('launder',leg)}
 // ---- springs and seats. Bracket height follows the lug height at each station so every coil stands vertical.
 D.coil=SH.helix(.068,.047,6,.0125);
 const sp=new T.Group(),seat=new T.Group();g.add(sp);g.add(seat);D.springs=[];
 const c=Math.cos(D.theta),s=Math.sin(D.theta);
 for(const [xl,sz] of D.stations){
  const xw=D.P.x+xl*c,top=D.P.y+xl*s+D.lugY*c-.015,base=top-D.springH,zz=sz*1.045;
  const coil=SH.mesh(sp,D.coil,m.steelDark,xw,base+.012,zz);coil.userData.h0=D.springH-.024;coil.userData.base=base+.012;coil.scale.y=1;
  D.springs.push(coil);
  SH.bx(seat,.26,.03,.26,m.paint,xw,base-.015,zz);
  const gus=new T.Group();gus.position.set(xw,0,sz*.95);gus.rotation.y=-sz*Math.PI/2;
  SH.plate(gus,[[0,base-.03],[.16,base-.03],[0,base-.2]],.03,m.paint,0,0,-.0);seat.add(gus);
  const gus2=gus.clone();gus2.position.x=xw+.11;seat.add(gus2);const gus3=gus.clone();gus3.position.x=xw-.11;seat.add(gus3);
  SH.cy(seat,.085,.014,m.steel,xw,base+.007,zz,'y',24);SH.cy(seat,.085,.014,m.steel,xw,top-.007,zz,'y',24);
  SH.cy(seat,.011,D.springH+.07,m.zinc,xw,base+D.springH/2+.02,zz,'y',10);
  SH.cy(seat,.022,.022,m.zinc,xw,top+.026,zz,'y',6);
  new SH.Bolts(.012,.01,m.steel).add(xw-.1,base-.02,zz-.1).add(xw+.1,base-.02,zz-.1).add(xw-.1,base-.02,zz+.1).add(xw+.1,base-.02,zz+.1).build(seat)}
 SH.part('springs',sp);SH.part('springseat',seat);
 return g};
})();
