// Shared hydraulic line puller. Local +Z points toward the tong handle.
window.TongKit=(()=>{
 const T=THREE,V=(...a)=>new T.Vector3(...a),steel=0xb7c5cf,iron=0x314052,blue=0x1163aa,red=0xc62d24,gold=0xffb321,black=0x202733;
 const paints=new Map();
 function group(p,x=0,y=0,z=0,name=''){const g=new T.Group();g.position.set(x,y,z);g.name=name;p.add(g);return g}
 function mesh(p,geo,c,x=0,y=0,z=0){
  if(!paints.has(c))paints.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),metalness:c===steel?.65:.28,roughness:c===steel?.24:.4}));
  const o=new T.Mesh(geo,paints.get(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o
 }
 const box=(p,c,x,y,z,a,b,d)=>mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z);
 function cyl(p,c,x,y,z,r,h,axis='y',n=24){
  const o=mesh(p,new T.CylinderGeometry(r,r,h,n),c,x,y,z);
  if(axis==='z')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.z=Math.PI/2;return o
 }
 const up=V(0,1,0);
 function fit(o,a,b){
  const d=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(up,d.normalize());return o
 }
 function rod(p,c,a,b,r){return fit(cyl(p,c,0,0,0,r,1,'y',12),V(...a),V(...b))}
 function hose(p,pts,r=.014,c=black){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),28,r,8,false),c)}
 function eye(p,x,y,z,r=.05){return mesh(p,new T.TorusGeometry(r,.014,8,24),steel,x,y,z)}
 // HT-style large-jaw study. Angular dimensions and tooth pitch are illustrative.
 function lever(root,side,bore=.159,detail=true){
  const arm=group(root);arm.scale.x=side;
  const painted=[],paint=o=>{painted.push(o);return o};
  const green=0x00af52,warning=0xffd014,dark=0x14191d,gun=0x556373;
  const R=bore+.094,pi=Math.PI;
  function forged(parent,points,depth,y=0,c=red,bevel=.006){
   const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
   shape.closePath();
   const o=mesh(parent,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2}),c,0,y-depth/2,0);
   o.rotation.x=-pi/2;return c===red?paint(o):o
  }
  function link(g,a,b,outer,inner,depth,y=0,c=red){
   const pts=[];
   for(let i=0;i<=20;i++){
    const t=a+(b-a)*i/20,r=outer+.013*Math.cos(i*pi/10);
    pts.push([r*Math.cos(t),-r*Math.sin(t)])
   }
   for(let i=20;i>=0;i--){
    const t=a+(b-a)*i/20;pts.push([inner*Math.cos(t),-inner*Math.sin(t)])
   }
   return forged(g,pts,depth,y,c,.003)
  }
  function stripes(parent,x,y,z,width,depth,face=false){
   const g=group(parent,x,y,z,'Pinch points');
   if(face)g.rotation.x=Math.sign(z)*pi/2;
   box(g,dark,0,0,0,width,.003,depth);
   const n=Math.max(3,Math.round(width/.033)),step=width/n;
   for(let i=0;i<n-1;i++){
    const a=-width/2+step*(i+.13),b=a+step*.56;
    forged(g,[[a,-depth/2],[b,-depth/2],[b+step*.84,depth/2],[a+step*.84,depth/2]],.001,.002,warning,.0001)
   }
  }
  function handle(parent,a,b,offset){
   const g=group(parent,0,0,0,'Green handholds');
   const A=V(...a),B=V(...b),d=V(...offset),u=A.clone().add(d),v=B.clone().add(d);
   const points=[A,A.clone().lerp(u,.82),u.clone().lerp(v,.13),u.clone().lerp(v,.87),B.clone().lerp(v,.82),B];
   hose(g,points.map(p=>p.toArray()),.015,green);
   const axis=v.clone().sub(u).normalize();
   fit(cyl(g,green,0,0,0,.021,1),u.clone().lerp(v,.15),u.clone().lerp(v,.85));
   if(detail)for(let i=0;i<12;i++){
    const p=u.clone().lerp(v,.18+i*.058);
    fit(cyl(g,0x007c39,0,0,0,.022,1),p,p.clone().addScaledVector(axis,.003))
   }
  }
  function pin(g,x,z,r){
   cyl(g,gun,x,0,z,r,.22);
   for(const s of [-1,1]){
    cyl(g,steel,x,s*.11,z,r*1.08,.012);
    cyl(g,iron,x,s*.122,z,r*.87,.019,'y',6);
   }
   cyl(g,steel,x,.136,z,r*.52,.015);
   if(detail)rod(g,steel,[x-r*.8,.135,z],[x+r*.8,.135,z],.004)
  }
  function die(g,t){
   const seat=group(g,0,0,0,'Jaw dies');seat.rotation.y=t;
   box(seat,dark,bore+.018,0,0,.026,.171,.062);
   box(seat,gun,bore+.004,0,0,.012,.15,.044);
   const teeth=[];
   // One indexed-size batch per insert. Each individual diamond has four facets.
   const n=detail?21:8,m=detail?6:3,dy=.144/n,dz=.042/m;
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const y=(i-(n-1)/2)*dy,z=(j-(m-1)/2)*dz,x=bore-.002;
    const edge=[[y+dy/2,z],[y,z+dz/2],[y-dy/2,z],[y,z-dz/2]];
    for(let k=0;k<4;k++)teeth.push(x-.003,y,z,x,...edge[(k+1)%4],x,...edge[k])
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(teeth,3));geo.computeVertexNormals();
   mesh(seat,geo,steel).name='Diamond teeth';
   for(const s of [-1,1]){
    const keeper=group(seat,bore+.016,s*.085,0,'Die retainers');
    cyl(keeper,steel,0,0,0,.007,.061,'z',12);
    cyl(keeper,iron,0,0,-.031,.01,.006,'z',10);
    if(detail){
     rod(keeper,steel,[-.014,0,.026],[.022,0,.026],.002);
     mesh(keeper,new T.TorusGeometry(.004,.0016,6,12),steel,-.014,0,.026);
     rod(keeper,steel,[0,0,.026],[.021,.007,.026],.0017)
    }
   }
  }
  // Four linked jaw bodies. The outboard lug swings on the short jaw.
  const pivot=group(arm,0,0,-R),lug=group(pivot,0,0,R,'Lug jaw');
  const latchPivot=group(arm,0,0,R),latchJaw=group(latchPivot,0,0,-R,'Latch jaw');
  const sections=[
   [group(arm,0,0,0,'Short jaw'),0,pi/2,[.39,1.12]],
   [lug,pi/2,pi,[2.32]],
   [latchJaw,pi,1.5*pi,[3.88]],
   [group(arm,0,0,0,'Long jaw'),-pi/2,0,[-.73]]
  ];
  for(const [g,a,b,faces] of sections){
   link(g,a+.01,b-.01,R+.065,bore+.021,.148);
   for(const s of [-1,1])link(g,a+.035,b-.035,R+.08,bore+.031,.028,s*.083);
   for(const t of faces){
    die(g,t);
    const slot=group(g);slot.rotation.y=t;
    box(slot,iron,bore+.047,.1,0,.038,.006,.052);
    cyl(slot,steel,bore+.048,.106,0,.011,.009,'y',6);
   }
   const band=group(g);band.rotation.y=(a+b)/2+pi/2;
   stripes(band,0,.103,R,.165,.056);
   for(const t of [a+.16,b-.16]){
    const l=group(g);l.rotation.y=t;
    paint(cyl(l,red,R,0,0,.047,.195));
   }
  }
  for(const [x,z] of [[R,0],[0,R],[0,-R]]){
   paint(cyl(arm,red,x,0,z,.062,.203));pin(arm,x,z,.039)
  }
  const latch=group(latchJaw,-R,0,0,'Spring latch');
  paint(box(latch,red,0,0,.061,.128,.182,.13));pin(latch,0,.067,.031);
  forged(latch,[[-.057,.139],[-.099,.128],[-.095,-.033],[-.034,-.067],[-.012,-.035],[-.052,.014]],.105,0,gun);
  stripes(latch,0,.102,.062,.125,.074);
  cyl(latch,iron,-.079,0,.146,.025,.125,'z');
  if(detail)for(let j=0;j<10;j++)cyl(latch,steel,-.079,0,.104+j*.01,.03,.004,'z');
  // Lifting handholds are distinct from the latch and closing faces.
  const grip=group(lug);grip.rotation.y=3*pi/4;
  handle(grip,[R+.032,0,-.097],[R+.032,0,.097],[.151,0,0]);
  forged(arm,[[.22,-.117],[.41,-.114],[.61,-.082],[1.41,-.049],[1.5,-.064],[1.55,0],[1.5,.064],[1.41,.049],[.61,.082],[.41,.114],[.22,.117]],.117);
  for(const s of [-1,1]){
   forged(arm,[[.32,-.087],[.59,-.055],[1.39,-.027],[1.4,.027],[.59,.055],[.32,.087]],.019,s*.07);
   rod(arm,0x8b201d,[.58,0,s*.086],[1.4,0,s*.05],.012);
   cyl(arm,steel,.4,s*.092,0,.034,.024,'y',6);
   box(arm,gun,1.05,s*.085,0,.154,.006,.052);
   for(const x of [.984,1.116])cyl(arm,steel,x,s*.09,0,.006,.006);
  }
  stripes(arm,.463,.085,0,.167,.081);
  paint(cyl(arm,red,1.5,0,0,.077,.143));
  pin(arm,1.5,0,.035);
  for(const s of [-1,1])box(arm,steel,1.5,s*.085,-.05,.064,.016,.14);
  cyl(arm,iron,1.5,0,-.11,.021,.19);
  const hanger=group(arm,0,0,0,'Suspension');
  for(const s of [-1,1]){
   const g=group(hanger,0,0,s*.1);g.rotation.x=-pi/2;
   forged(g,[[.531,-.034],[.616,-.029],[.616,.275],[.46,.45],[.392,.432],[.531,.242]],.035);
   cyl(hanger,steel,.573,0,s*.131,.043,.026,'z',6);
   stripes(hanger,.574,.13,s*.124,.071,.132,true);
  }
  cyl(hanger,iron,.573,0,0,.036,.265,'z');
  paint(cyl(hanger,red,.426,.431,0,.041,.24,'z'));
  eye(hanger,.41,.47,0);
  handle(hanger,[.59,.068,.105],[.59,.249,.105],[.116,0,.043]);
  return {pivot,latchPivot,painted}
 }
 function cathead(parent,x,z,h=1.46){
  const base=group(parent,x,0,z,'Hydraulic cathead'),r=.114,top=h-r,low=top-.405;
  const stand=group(base,0,0,0,'Anchored frame');
  box(stand,iron,0,.036,-.14,.56,.072,.76);
  for(const s of [-1,1]){
   box(stand,blue,s*.145,top/2,-.16,.066,top,.09);
   rod(stand,blue,[s*.145,.08,.17],[s*.145,.47,-.16],.033);
   for(const zz of [-.45,.16])cyl(stand,steel,s*.215,.09,zz,.033,.042,'y',6);
  }
  const ram=group(base,0,0,0,'Hydraulic cylinder');
  // Open clevis around the fixed wheel and its descending line.
  box(ram,blue,0,top,-.27,.36,.13,.19);
  for(const sign of [-1,1])box(ram,blue,sign*.107,top,-.116,.049,.12,.188);
  cyl(ram,blue,0,top-.116,-.303,.106,.42);
  for(const y of [top+.067,top-.302]){
   cyl(ram,iron,0,y,-.303,.12,.047);
   for(const s of [-1,1]){
    cyl(ram,steel,s*.121,y,-.303,.027,.065,'x',6);
    hose(ram,[[s*.15,y,-.303],[s*.224,y-.055,-.32],[s*.2,y*.48,-.39],[s*.135,.105,-.39],[s*.135,.082,-.32]]);
   }
  }
  const piston=cyl(ram,steel,0,0,0,.055,1);
  const slide=group(base,0,low,0,'Moving sheave');
  box(slide,blue,0,0,-.217,.163,.075,.24);
  function block(g){
   const wheel=group(g);
   cyl(wheel,iron,0,0,0,r-.012,.065,'x');
   for(const s of [-1,1]){
    cyl(wheel,steel,s*.034,0,0,r+.008,.012,'x');
    box(wheel,iron,s*.042,0,.072,.006,.012,.056);
    box(g,gold,s*.064,0,-.049,.032,.153,.235);
    cyl(g,iron,s*.085,0,0,.044,.037,'x');
    cyl(g,steel,s*.109,0,0,.029,.02,'x',6);
   }
   for(const t of [-1,1]){
    box(g,iron,t*.064,0,-.081,.037,.052,.18);
    cyl(g,steel,t*.086,0,-.114,.02,.027,'x',6);
   }
   return wheel
  }
  const fixed=group(base,0,top,0,'Fixed sheave'),f=block(fixed),m=block(slide);
  // Torus XY rotated about Y so its +X axis points toward +Z.
  for(const [g,angle] of [[fixed,Math.PI],[slide,2*Math.PI]]){
   const arc=mesh(g,new T.TorusGeometry(r,.012,8,32,angle===Math.PI?Math.PI/2:Math.PI),black);
   arc.rotation.y=-Math.PI/2;arc.rotateZ(angle===Math.PI?Math.PI/2:Math.PI)
  }
  const legs=[-r,r].map(z=>cyl(base,black,0,0,z,.012,1));
  // Fork around the rear rope span and terminate the front span.
  box(base,blue,0,top-.18,.058,.25,.055,.207);
  for(const side of [-1,1]){
   box(base,blue,side*.098,top-.18,-.105,.055,.055,.19);
   cyl(base,steel,side*.098,top-.142,.1,.019,.023,'y',6);
   for(const level of [.19,.32])box(base,steel,side*.145,level,-.11,.046,.026,.014);
   box(base,gold,side*.144,.13,-.16,.069,.042,.096);
   for(const y of [top+.06,top-.31])cyl(ram,steel,side*.078,y+.024,-.303,.023,.031,'y',6);
   rod(ram,steel,[side*.08,top-.31,-.382],[side*.08,top+.06,-.382],.012);
  }

  cyl(base,steel,0,top-.202,r,.032,.11,'y',6);
  const control=group(base,.213,top-.215,-.125,'Hydraulic controls');
  box(control,iron,0,0,0,.135,.235,.15);
  cyl(control,steel,0,.15,0,.014,.12);cyl(control,red,0,.216,0,.028,.06);
  cyl(control,black,0,.01,.09,.058,.051,'z');cyl(control,0xf4f3df,0,.01,.118,.05,.008,'z');
  for(let j=-3;j<=3;j++){
   const a=j*.59;
   box(control,black,.041*Math.sin(a),.01+.041*Math.cos(a),.124,.003,.008,.003).rotation.z=-a;
  }
  const needle=group(control,0,.01,.124);
  box(needle,red,0,.019,0,.004,.04,.004);
  // Stationary links are the guards. The silver rim and index rotate behind them.
  function stroke(d){
   slide.position.y=low-d;f.rotation.x=-2*d/r;m.rotation.x=d/r;
   fit(piston,V(0,low-d,-.303),V(0,top-.31,-.303));
   legs.forEach((o,i)=>fit(o,V(0,low-d,i?r:-r),V(0,i?top-.18:top,i?r:-r)))
  }
  stroke(0);return {base,stroke,needle}
 }
 return {V,group,mesh,box,cyl,rod,fit,hose,eye,cathead,lever,steel,iron,blue,red,gold,black}
})();
