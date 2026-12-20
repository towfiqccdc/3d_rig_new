// Solids-control area: mud tank the shaker stands on, grating over the receiving compartment, handrails, cuttings chute and bin, lamp, ground.
(()=>{
const T=THREE,SH=window.SH,m=SH.mat;
SH.buildSite=()=>{
 const g=new T.Group();g.name='site';const R={};
 // ground
 const gd=new T.Mesh(new T.PlaneGeometry(40,40),m.ground);gd.rotation.x=-Math.PI/2;gd.position.y=-1.9;gd.receiveShadow=true;g.add(gd);
 // ---- mud tank: x -4.2..4.2, z -2.6..2.3, top at y=0
 const tk=new T.Group();g.add(tk);
 const tx0=-4.2,tx1=4.2,tz0=-2.6,tz1=2.3,th=1.9;
 SH.bx(tk,tx1-tx0,.05,tz1-tz0,m.plate,0,-.025,(tz0+tz1)/2);
 SH.bx(tk,tx1-tx0,.07,.1,m.tank,0,-.06,tz1-.05);SH.bx(tk,tx1-tx0,.07,.1,m.tank,0,-.06,tz0+.05);
 const wall=(w,h,d,x,y,z)=>{const b=SH.bx(tk,w,h,d,m.tank,x,y,z);return b};
 wall(tx1-tx0,th,.06,0,-th/2,tz0);const fw=wall(tx1-tx0,th,.06,0,-th/2,tz1);wall(.06,th,tz1-tz0,tx0,-th/2,(tz0+tz1)/2);wall(.06,th,tz1-tz0,tx1,-th/2,(tz0+tz1)/2);
 SH.cut.push(fw);R.frontWall=fw;
 // vertical ribs and skids
 for(let i=0;i<=16;i++){const x=tx0+i*(tx1-tx0)/16;SH.bx(tk,.08,th,.1,m.tank,x,-th/2,tz0-.04);const r=SH.bx(tk,.08,th,.1,m.tank,x,-th/2,tz1+.04);SH.cut.push(r)}
 for(const x of[-3.9,0,3.9])SH.bx(tk,.3,.14,tz1-tz0+.3,m.steelDark,x,-th-.07,(tz0+tz1)/2);
 // receiving opening in the tank top, covered by grating; fluid is drawn inside by flow.js
 R.hole={x0:-.2,x1:.42,z0:1.32,z1:1.95,level:-.62};
 SH.part('tank',tk);
 const gr=new T.Group();g.add(gr);
 const h=R.hole;SH.mesh(gr,new T.PlaneGeometry(h.x1-h.x0,h.z1-h.z0),m.grate,(h.x0+h.x1)/2,.02,(h.z0+h.z1)/2).rotation.x=-Math.PI/2;
 for(const [x,z,w,d] of[[(h.x0+h.x1)/2,h.z0-.03,h.x1-h.x0+.12,.06],[(h.x0+h.x1)/2,h.z1+.03,h.x1-h.x0+.12,.06],[h.x0-.03,(h.z0+h.z1)/2,.06,h.z1-h.z0],[h.x1+.03,(h.z0+h.z1)/2,.06,h.z1-h.z0]])SH.bx(gr,w,.05,d,m.steelDark,x,.0,z);
 for(let i=0;i<5;i++)SH.bx(gr,.02,.03,h.z1-h.z0,m.steel,h.x0+.1+i*.12,.0,(h.z0+h.z1)/2);
 SH.part('tankgrate',gr);
 // ---- handrails around the walkway edge and the back
 const hr=new T.Group();g.add(hr);
 const post=(x,z)=>SH.cy(hr,.022,1.05,m.yellow,x,.52,z,'y',10);
 for(let x=-4.1;x<=4.1;x+=.9){post(x,tz1-.12)}
 SH.cy(hr,.02,tx1-tx0-.3,m.yellow,0,1.0,tz1-.12,'x',10);SH.cy(hr,.02,tx1-tx0-.3,m.yellow,0,.55,tz1-.12,'x',10);
 for(let x=-4.1;x<=4.1;x+=.9)SH.bx(hr,.12,.012,.12,m.steelDark,x,.006,tz1-.12);
 for(let z=tz0+.3;z<tz1-.3;z+=.9){post(tx0+.12,z);post(tx1-.12,z)}
 SH.cy(hr,.02,tz1-tz0-.8,m.yellow,tx0+.12,1.0,(tz0+tz1)/2,'z',10);
 SH.part('rails',hr);
 // ---- cuttings chute and bin at the discharge end
 const ch=new T.Group();g.add(ch);
 const P=SH.D.P,c=Math.cos(SH.D.theta),s=Math.sin(SH.D.theta);
 const lipX=P.x+2.42*c,lipY=P.y+2.42*s-.07;R.lip={x:lipX,y:lipY};
 const cx0=lipX+.02,cx1=lipX+.5,cy0=lipY-.05,cy1=.88;R.chute={x0:cx0,x1:cx1,y0:cy0,y1:cy1};
 const ang=Math.atan2(cy1-cy0,cx1-cx0),len=Math.hypot(cx1-cx0,cy1-cy0);
 const sl=new T.Group();sl.position.set(cx0,cy0,0);sl.rotation.z=ang;ch.add(sl);
 SH.bx(sl,len,.012,1.72,m.steel,len/2,0,0);for(const sz of[1,-1])SH.bx(sl,len,.14,.02,m.paint,len/2,.07,sz*.86);
 SH.bx(sl,.02,.1,1.72,m.rubber,len*.02,.04,0);
 for(const sz of[1,-1])for(const k of[.25,.75]){SH.bx(ch,.05,cy0-.0,.05,m.steelDark,cx0+(cx1-cx0)*k,(cy0+(cy1-cy0)*k)/2-.03,sz*.82)}
 SH.part('chute',ch);
 const bn=new T.Group();g.add(bn);
 const bx0=cx1-.08,bx1=bx0+1.35,bh=1.0;R.bin={x0:bx0,x1:bx1,hw:.85,h:bh};
 SH.bx(bn,bx1-bx0,.06,1.8,m.paintDark,(bx0+bx1)/2,.03,0);
 const wl=(w,hh,d,x,y,z)=>SH.bx(bn,w,hh,d,m.paint,x,y,z);
 wl(bx1-bx0,bh,.05,(bx0+bx1)/2,bh/2,.875);wl(bx1-bx0,bh,.05,(bx0+bx1)/2,bh/2,-.875);wl(.05,bh,1.8,bx1,bh/2,0);const bw=wl(.05,bh,1.8,bx0,bh/2,0);
 for(const z of[-.875,.875]){SH.bx(bn,bx1-bx0+.06,.06,.08,m.paintDark,(bx0+bx1)/2,bh,z)}SH.bx(bn,.08,.06,1.8,m.paintDark,bx1,bh,0);SH.bx(bn,.08,.06,1.8,m.paintDark,bx0,bh,0);
 for(let i=1;i<5;i++)for(const z of[-.9,.9])SH.bx(bn,.06,bh-.1,.03,m.paintDark,bx0+i*(bx1-bx0)/5,bh/2,z);
 for(const z of[-.45,.45])SH.bx(bn,.5,.12,.1,m.steelDark,(bx0+bx1)/2,-.0,z);
 SH.warn(bn,.5,.2,(bx0+bx1)/2,.5,.903,0,'CUTTINGS','HANDLE WITH PPE');
 SH.part('bin',bn);
 R.pile=new T.Mesh(new T.CylinderGeometry(.5,.62,1,10,1),new T.MeshStandardMaterial({color:SH.lin(0x58504a),roughness:1,flatShading:true}));R.pile.scale.set(1.4,.01,1.2);R.pile.position.set((bx0+bx1)/2+.05,.06,0);R.pile.receiveShadow=true;bn.add(R.pile);
 // ---- background: lamp mast, pipe rack, sign
 const lm=new T.Group();g.add(lm);SH.cy(lm,.04,3.4,m.steelDark,3.0,1.7,-2.3,'y',10);SH.bx(lm,.5,.1,.2,m.steelDark,3.0,3.45,-2.3);SH.bx(lm,.4,.04,.16,new T.MeshBasicMaterial({color:0xfff2c8}),3.0,3.38,-2.3);
 const pr=new T.Group();g.add(pr);for(let i=0;i<2;i++)SH.cy(pr,.07,6,m.paintDark,0,.18+i*.0,-2.95-i*.2,'x',16);for(const x of[-2,1,3])SH.bx(pr,.08,.5,.8,m.steelDark,x,.0-.2,-3.05);
 SH.decal(g,.7,.5,-3.9,1.2,tz1+.0,0,(c2,w,h)=>{c2.fillStyle='#1a5fb4';c2.fillRect(0,0,w,h);c2.fillStyle='#fff';c2.textAlign='center';c2.font='bold 28px Arial';c2.fillText('HEARING',w/2,44);c2.fillText('PROTECTION',w/2,80);c2.fillText('REQUIRED',w/2,116)},256,150).position.z=tz1-.1;
 R.group=g;return R};
})();
