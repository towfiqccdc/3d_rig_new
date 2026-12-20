// Feed end: flowline, clear spool, possum belly (feed box) with flow control gates, level window, bypass, lids.
(()=>{
const T=THREE,SH=window.SH,m=SH.mat;
SH.buildFeed=()=>{
 const g=new T.Group();g.name='feed';const R={gates:[]};
 // ---- flowline from the rig: pipe, flanges, supports
 const fl=new T.Group();g.add(fl);
 const flange=(grp,x,r=.26)=>{SH.cy(grp,r,.04,m.steel,x,1.3,0,'x',32);SH.cy(grp,.18,.07,m.steelDark,x,1.3,0,'x',24);const b=new SH.Bolts(.014,.025,m.steelDark);for(let i=0;i<12;i++){const a=i*Math.PI/6;b.add(x,1.3+.215*Math.cos(a),.215*Math.sin(a),'x')}b.build(grp)};
 SH.cy(fl,.15,1.3,m.paintDark,-3.05,1.3,0,'x',32);flange(fl,-2.38);flange(fl,-3.7);
 for(const x of[-2.95,-3.4]){SH.bx(fl,.1,1.1,.1,m.steelDark,x,.55,0);SH.bx(fl,.4,.03,.4,m.steelDark,x,.015,0);SH.bx(fl,.14,.03,.34,m.steelDark,x,1.12,0);SH.cy(fl,.17,.1,m.steelDark,x,1.14,0,'x',16)}
 for(let i=0;i<2;i++){const s=SH.cy(fl,.158,.05,m.yellow,-2.85-i*.12,1.3,0,'x',32)}
 SH.part('flowline',fl);
 // clear spool piece (see the mud moving)
 const sp=new T.Group();g.add(sp);
 SH.cy(sp,.155,.5,m.glass,-2.1,1.3,0,'x',32);flange(sp,-1.84);
 R.spool=SH.cy(sp,.14,.5,SH.mudMat(1.6,1,.92),-2.1,1.3,0,'x',28);R.spool.userData.noShadow=true;R.spool.material.map.repeat.set(2,1);
 SH.cy(sp,.17,.02,m.steel,-2.35,1.3,0,'x',30);
 SH.part('spool',sp);
 // ---- possum belly
 const bl=new T.Group();g.add(bl);
 const X0=-1.58,X1=-.88,Y0=.84,Y1=1.58;
 SH.plate(bl,[[X0,Y0-.02],[X1,Y0-.02],[X1,Y1],[X0,Y1]],.04,m.paint,0,0,.78,[[[-1.45,1.0],[-.95,1.0],[-.95,1.3],[-1.45,1.3]]]);SH.plate(bl,[[X0,Y0-.02],[X1,Y0-.02],[X1,Y1],[X0,Y1]],.04,m.paint,0,0,-.78,[[-1.23,1.18,.09]]);
 const bz=SH.bx(bl,.7,.03,1.56,m.steelDark,-1.23,Y0-.015,0);bz.rotation.z=-.05;
 SH.bx(bl,.04,Y1-Y0+.02,1.6,m.paint,X0,(Y0+Y1)/2-.01,0);
 // front wall with three gate openings
 SH.bx(bl,.04,.15,1.6,m.paint,X1,Y0+.075-.02+.02,0);SH.bx(bl,.04,.38,1.6,m.paint,X1,1.39,0);
 for(const z of[-.75,-.25,.25,.75])SH.bx(bl,.04,.21,.06,m.paintDark,X1,1.095,z);
 // top frame, lid hinge rail
 SH.bx(bl,.72,.04,.06,m.paintDark,-1.23,Y1+.01,.77);SH.bx(bl,.72,.04,.06,m.paintDark,-1.23,Y1+.01,-.77);SH.bx(bl,.06,.04,1.6,m.paintDark,X0+.03,Y1+.01,0);SH.bx(bl,.06,.04,1.6,m.paintDark,X1-.03,Y1+.01,0);
 for(const z of[-.26,.26])SH.bx(bl,.7,.03,.04,m.paintDark,-1.23,Y1+.01,z);
 // legs, braces and gussets down to the skid
 for(const x of[X0+.05,X1-.05])for(const z of[-.72,.72]){SH.bx(bl,.08,Y0-.14,.08,m.paintDark,x,(Y0+.14)/2,z)}
 for(const z of[-.72,.72]){SH.bx(bl,.7,.06,.04,m.paintDark,-1.23,.5,z);const b=SH.bx(bl,.016,.9,.04,m.paintDark,-1.23,.45,z);b.rotation.z=.75}
 SH.bx(bl,.7,.06,1.44,m.paintDark,-1.23,.18,0);
 SH.part('belly',bl);
 // inlet nozzle on the back wall
 const nz=new T.Group();g.add(nz);SH.cy(nz,.17,.18,m.steel,-1.67,1.3,0,'x',32);flange(nz,-1.76);SH.part('belly',nz);
 // ---- flow control gates (slide plates with stems and hand wheels)
 const gt=new T.Group();g.add(gt);
 [-.5,0,.5].forEach((z,i)=>{const u=new T.Group();u.position.set(X1+.03,0,z);
  SH.bx(u,.012,.34,.5,m.zinc,0,1.06,0);SH.cy(u,.014,.5,m.zinc,0,1.3,0,'y',10);SH.cy(u,.025,.03,m.steelDark,0,1.53,0,'y',12);
  const w=SH.mesh(u,new T.TorusGeometry(.07,.01,8,20),m.red,0,1.55,0);w.rotation.x=Math.PI/2;for(let k=0;k<3;k++){const sp=SH.bx(u,.14,.012,.012,m.red,0,1.55,0);sp.rotation.y=k*Math.PI/3}
  SH.bx(u,.07,.025,.5,m.paintDark,-.03,1.205,0);SH.bx(u,.06,.4,.04,m.paintDark,-.02,1.22,.27);SH.bx(u,.06,.4,.04,m.paintDark,-.02,1.22,-.27);
  u.position.y=.19;gt.add(u);R.gates.push({g:u,base:0})});
 SH.part('gates',gt);
 // rubber seal flap bridging the belly sill to the basket tray
 const fp=SH.bx(g,.1,.012,1.52,m.rubber,-.845,.992,0);fp.rotation.z=-.1;SH.part('seal',fp);
 // ---- lids (hide in cutaway) with handles and lifting lugs
 const ld=new T.Group();g.add(ld);
 [-.52,0,.52].forEach(z=>{const l=new T.Group();l.position.set(-1.23,Y1+.045,z);SH.bx(l,.7,.025,.5,m.paint,0,0,0);SH.bx(l,.6,.02,.4,m.paintDark,0,.02,0);
  SH.cy(l,.02,.2,m.zinc,.26,.055,0,'z',10).rotation.set(0,0,0);SH.cy(l,.012,.05,m.zinc,.26,.035,.09,'y',8);SH.cy(l,.012,.05,m.zinc,.26,.035,-.09,'y',8);
  SH.cy(l,.016,.04,m.steelDark,-.3,-.01,.2,'y',8);SH.cy(l,.016,.04,m.steelDark,-.3,-.01,-.2,'y',8);ld.add(l)});
 [-.52,0,.52].forEach(z=>{const e=new T.Group();e.position.set(-1.5,Y1+.05,z);SH.plate(e,[[-.05,0],[.05,0],[.03,.09],[-.03,.09]],.03,m.paint,0,0,0,[[0,.055,.02]]);const t=SH.mesh(e,new T.TorusGeometry(.036,.01,8,16),m.steel,0,.06,0);t.rotation.y=0;ld.add(e)});
 SH.part('lid',ld);ld.children.forEach(o=>SH.cut.push(o));
 // ---- level sight window with scale, access cover, bypass port
 const wn=new T.Group();g.add(wn);
 SH.bx(wn,.62,.4,.012,m.steelDark,-1.2,1.15,.808);const gl=SH.bx(wn,.5,.3,.01,m.glass,-1.2,1.15,.816);gl.userData.noShadow=true;
 const wb=new SH.Bolts(.01,.012,m.steel);for(let i=0;i<8;i++){wb.add(-1.46+i*.074,1.32,.818,'z');wb.add(-1.46+i*.074,.98,.818,'z')}wb.build(wn);
 SH.decal(wn,.06,.3,-.935+.01,1.15,.822,0,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 14px Arial';for(let i=0;i<5;i++){c.fillRect(0,i*24+6,28,3);c.fillText(String(i*25),34,i*24+14)}},64,128).position.x=-1.5;
 SH.bx(wn,.5,.3,.015,m.steelDark,-1.2,.62,.805);const ab=new SH.Bolts(.011,.012,m.steel);for(let i=0;i<7;i++){ab.add(-1.43+i*.077,.76,.815,'z');ab.add(-1.43+i*.077,.48,.815,'z')}ab.build(wn);
 SH.bx(wn,.13,.025,.025,m.zinc,-1.2,.62,.83);
 SH.part('level',wn);wn.children.forEach(o=>SH.cut.push(o));
 const bp=new T.Group();g.add(bp);SH.cy(bp,.09,.22,m.steel,-1.2,1.18,-.9,'z',24);SH.cy(bp,.14,.03,m.steel,-1.2,1.18,-1.02,'z',24);SH.cy(bp,.13,.02,m.paintDark,-1.2,1.18,-1.04,'z',24);
 const bb=new SH.Bolts(.01,.012,m.steelDark);for(let i=0;i<8;i++){const a=i*Math.PI/4;bb.add(-1.2+.11*Math.cos(a),1.18+.11*Math.sin(a),-1.06,'z')}bb.build(bp);
 SH.part('bypass',bp);
 // ---- fixings: bolts along the belly frame
 const fb=new SH.Bolts(.01,.012,m.steelDark);for(let i=0;i<9;i++){fb.add(-1.55+i*.08,.88,.8,'z');fb.add(-1.55+i*.08,.88,-.8,'z')}fb.build(bl);
 R.group=g;return R};
})();
