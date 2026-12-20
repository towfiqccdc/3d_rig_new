// Vibrating basket: side plates, screen bed, feed tray, screen panels, wedges, tension bolts, motor bridge, spring lugs, discharge lip.
(()=>{
const T=THREE,SH=window.SH,m=SH.mat,D=SH.D;
const seg=(g,x1,y1,x2,y2,w,d,mat,z)=>{const l=Math.hypot(x2-x1,y2-y1),b=SH.bx(g,l,w,d,mat,(x1+x2)/2,(y1+y2)/2,z);b.rotation.z=Math.atan2(y2-y1,x2-x1);return b};
SH.THROW=48*Math.PI/180;
SH.MOTOR=(()=>{const f=SH.THROW,d=[Math.cos(f),Math.sin(f)],e=[-Math.sin(f),Math.cos(f)],mc=[1.35,.62];return{d,e,mc,m1:[mc[0]-.17*e[0],mc[1]-.17*e[1]],m2:[mc[0]+.17*e[0],mc[1]+.17*e[1]],pc:[mc[0]-.19*d[0],mc[1]-.19*d[1]],ang:f+Math.PI/2}})();
SH.buildBasket=()=>{
 const tilt=new T.Group();tilt.position.copy(D.P);tilt.rotation.z=D.theta;tilt.name='tilt';
 const vib=new T.Group();vib.name='vib';tilt.add(vib);const R={tilt,vib,lugs:[]};
 // ---- side plates
 const sp=new T.Group();vib.add(sp);
 const prof=[[-.05,-.32],[2.45,-.32],[2.45,.14],[1.95,.14],[1.78,.78],[.92,.78],[.78,.14],[-.05,.14]];
 for(const sz of[1,-1]){SH.plate(sp,prof,.03,m.paint,0,0,sz*.855);const z=sz*.885;
  seg(sp,-.05,.14,.78,.14,.05,.045,m.paintDark,z);seg(sp,.78,.14,.92,.78,.05,.045,m.paintDark,z);seg(sp,.92,.78,1.78,.78,.05,.045,m.paintDark,z);seg(sp,1.78,.78,1.95,.14,.05,.045,m.paintDark,z);seg(sp,1.95,.14,2.45,.14,.05,.045,m.paintDark,z);seg(sp,-.05,-.32,2.45,-.32,.06,.05,m.paintDark,z);
  for(const x of[.15,.5,1.0,1.35,1.7,2.1,2.35])SH.bx(sp,.025,x>.9&&x<1.8?.55:.4,.05,m.paintDark,x,x>.9&&x<1.8?.2:-.06,z-sz*.0);
  seg(sp,.4,-.32,1.0,.5,.03,.045,m.paintDark,z);seg(sp,2.1,-.32,1.75,.5,.03,.045,m.paintDark,z)}
 // ---- screen bed: stringers with rubber caps, cross rails, cross tubes
 const bed=new T.Group();vib.add(bed);
 for(let i=0;i<9;i++){const z=-.7+i*.175;SH.bx(bed,2.2,.06,.03,m.steelDark,1.22,-.037,z);SH.bx(bed,2.2,.012,.045,m.rubber,1.22,-.004,z)}
 for(const x of[.14,.5,.86,1.22,1.58,1.94,2.3])SH.bx(bed,.05,.05,1.68,m.steelDark,x,-.095,0);
 for(const x of[.1,.9,1.6,2.28]){SH.cy(bed,.065,1.68,m.paintDark,x,-.22,0,'z',20);SH.cy(bed,.075,.03,m.paintDark,x,-.22,.84,'z',20);SH.cy(bed,.075,.03,m.paintDark,x,-.22,-.84,'z',20)}
 for(const x of[.1,.9,1.6,2.28])for(const sz of[1,-1])SH.cy(bed,.075,.02,m.steel,x,-.22,sz*.87,'z',20);
 SH.part('bed',bed);
 // ---- feed tray (weir plate) under the gate openings
 const tr=new T.Group();vib.add(tr);
 SH.bx(tr,.15,.014,1.68,m.steel,.07,-.006,0);for(const sz of[1,-1])SH.bx(tr,.15,.09,.02,m.steel,.07,.04,sz*.83);SH.bx(tr,.012,.04,1.68,m.steel,.003,.015,0);
 SH.part('tray',tr);
 // ---- screen panels
 const PX=[.15,.87,1.59],PL=.7,PW=1.5;
 PX.forEach((x0,i)=>{const p=new T.Group();p.position.set(x0+PL/2,0,0);
  SH.bx(p,PL,.006,PW,m.screen,0,.004,0);
  for(const sz of[1,-1]){SH.bx(p,PL,.024,.03,m.zinc,0,-.006,sz*(PW/2-.015));SH.bx(p,PL,.014,.026,m.rubber,0,.012,sz*(PW/2-.013))}
  for(const sx of[1,-1]){SH.bx(p,.03,.024,PW,m.zinc,sx*(PL/2-.015),-.006,0);SH.bx(p,.016,.012,PW,m.rubber,sx*(PL/2-.008),.011,0)}
  SH.bx(p,PL-.06,.016,.02,m.zinc,0,-.014,0);
  SH.part('screens',p,'Panel '+(i+1));vib.add(p)});
 for(let i=0;i<2;i++){const x=PX[i]+PL+.01;const s=SH.bx(vib,.02,.012,PW,m.rubber,x,.006,0);SH.part('screens',s,'Panel seal')}
 // ---- wedge blocks and tension bolts
 const wg=new T.Group(),tb=new T.Group();vib.add(wg);vib.add(tb);
 const tbP=new SH.Bolts(.017,.022,m.steel),tbN=new SH.Bolts(.017,.022,m.steel),nuP=new SH.Bolts(.014,.014,m.zinc),nuN=new SH.Bolts(.014,.014,m.zinc);
 for(let i=0;i<3;i++)for(const sz of[1,-1])for(const k of[.18,.52]){const x=PX[i]+k;
  const w=new T.Group();w.position.set(x,.02,sz*.795);SH.bx(w,.2,.05,.075,m.rubber,0,0,0);
  for(let t=0;t<6;t++)SH.bx(w,.016,.025,.06,m.rubber,-.085+t*.034,.036,0);
  SH.bx(w,.2,.01,.075,m.steelDark,0,-.03,0);wg.add(w);
  SH.cy(tb,.0085,.2,m.zinc,x,.025,sz*.79,'z',10);(sz>0?tbP:tbN).add(x,.025,sz*.895,'z');(sz>0?nuP:nuN).add(x,.025,sz*.72,'z');
  SH.bx(tb,.05,.05,.012,m.steelDark,x,.025,sz*.874)}
 SH.cut.push(tbP.build(tb),nuP.build(tb));tbN.build(tb);nuN.build(tb);tb.children.forEach(o=>{if(o.position.z>0)SH.cut.push(o)});SH.part('wedges',wg);SH.part('tension',tb);
 // ---- discharge lip, rubber flap and end bar
 const lp=new T.Group();vib.add(lp);
 SH.bx(lp,.06,.1,1.68,m.paintDark,2.38,-.05,0);const lp2=SH.bx(lp,.16,.012,1.68,m.steel,2.36,-.002,0);lp2.rotation.z=-.22;
 const fl=SH.bx(lp,.012,.1,1.62,m.rubber,2.455,-.1,0);fl.rotation.z=.06;
 const lb=new SH.Bolts(.011,.014,m.steelDark);for(let i=0;i<10;i++)lb.add(2.415,-.03,-.75+i*.167,'x');lb.build(lp);
 SH.part('lip',lp);
 // ---- motor mounting bridge (inclined plate, cross beams, gussets)
 const mp=new T.Group();vib.add(mp);const M=SH.MOTOR,d=M.d,e=M.e;
 const pl=SH.bx(mp,.78,.045,1.68,m.paint,M.pc[0],M.pc[1],0);pl.rotation.z=M.ang;
 for(const s of[-1,1]){const c=[M.pc[0]+s*.31*e[0]-.045*d[0],M.pc[1]+s*.31*e[1]-.045*d[1]];const b=SH.bx(mp,.07,.07,1.68,m.paintDark,c[0],c[1],0);b.rotation.z=M.ang}
 for(const sz of[1,-1])for(const x of[1.1,1.35,1.62]){seg(mp,x,.12,x+(x<1.35?.0:0)-.0,.12+.3,.03,.03,m.paintDark,sz*.8)}
 for(const sz of[1,-1]){SH.plate(mp,[[.95,.14],[1.8,.14],[1.62,.5],[1.0,.5]],.03,m.paintDark,0,0,sz*.8)}
 const mb=new SH.Bolts(.012,.014,m.steelDark);for(const s of[-.27,0,.27])for(const z of[-.7,.7])mb.add(M.pc[0]+s*e[0]+.03*d[0],M.pc[1]+s*e[1]+.03*d[1],z);mb.build(mp);
 SH.part('mountplate',mp);
 // ---- spring lugs
 const lg=new T.Group();vib.add(lg);
 for(const [xl,sz] of D.stations){const l=new T.Group();l.position.set(xl,D.lugY,sz*1.0);SH.bx(l,.26,.03,.3,m.paint,0,0,0);
  SH.bx(l,.03,.1,.3,m.paint,-.11,.065,0);SH.bx(l,.03,.1,.3,m.paint,.11,.065,0);
  new SH.Bolts(.012,.012,m.steel).add(-.09,.022,.08).add(.09,.022,.08).add(-.09,.022,-.08).add(.09,.022,-.08).build(l);
  lg.add(l);R.lugs.push(l)}
 SH.part('springseat',lg);
 return R};
// magnified screen cross-section: support frame, backing mesh, medium mesh, fine mesh, rubber binder
SH.buildLayers=()=>{
 const g=new T.Group();g.name='layers';
 const grid=(n,col,bg,lw)=>SH.tex(SH.canvas(256,256,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=col;c.lineWidth=lw;for(let i=0;i<=n;i++){const p=i*w/n;c.beginPath();c.moveTo(p,0);c.lineTo(p,h);c.moveTo(0,p);c.lineTo(w,p);c.stroke()}}),1,1);
 const L=(t,mat,y,s=1)=>{const b=SH.bx(g,.5*s,.012,.4*s,mat,0,y,0);b.userData.l=t;return b};
 const mk=(tx,o=0,r=.5)=>new T.MeshStandardMaterial({map:tx,roughness:r,metalness:.7,transparent:o>0,opacity:o||1});
 L('frame',mk(grid(8,'#1b2024','#7b838a',14)),0,1.1);L('backing',mk(grid(12,'#30363b','#a8b0b6',3)),.04,1.0);L('medium',mk(grid(24,'#3c444a','#b9c0c5',2)),.08,.92);L('fine',mk(grid(48,'#4a5258','#cfd6da',1.4)),.12,.84);
 SH.bx(g,.5*1.1,.03,.025,m.rubber,0,.0,.2*1.1+.012);SH.bx(g,.5*1.1,.03,.025,m.rubber,0,.0,-.2*1.1-.012);
 for(const z of[-.2,.2])SH.bx(g,.5*.84,.008,.02,m.zinc,0,.14,z*.84);
 g.position.set(-.1,1.85,1.35);g.rotation.set(.25,.4,0);g.scale.setScalar(1.15);
 SH.part('layers',g);return g};
})();
