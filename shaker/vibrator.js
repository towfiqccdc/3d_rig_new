// Vibrator motors: finned stator, terminal box, hollow eccentric-weight housings, removable covers, rotating weights.
(()=>{
const T=THREE,SH=window.SH,m=SH.mat;
const sector=(r0,r1,a,depth,mat)=>{const s=new T.Shape();s.absarc(0,0,r1,-a/2,a/2,false);s.absarc(0,0,r0,a/2,-a/2,true);
 const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:24});g.translate(0,0,-depth/2);return new T.Mesh(g,mat)};
SH.buildMotors=vib=>{
 const M=SH.MOTOR,out={motors:[],covers:[]};
 const fin=new T.BoxGeometry(.012,.034,.44),finMat=m.motorFin;
 [[M.m1,1,'motor1'],[M.m2,-1,'motor2']].forEach(([p,dir,id])=>{
  const g=new T.Group();g.position.set(p[0],p[1],0);g.rotation.z=SH.THROW-Math.PI/2;vib.add(g);
  const body=new T.Group(),hous=new T.Group(),box=new T.Group();g.add(body);g.add(hous);g.add(box);
  SH.cy(body,.145,.46,m.motor,0,0,0,'z',40);
  const im=new T.InstancedMesh(fin,finMat,20),o=new T.Object3D();for(let i=0;i<20;i++){const a=i/20*Math.PI*2;o.position.set(Math.cos(a)*.155,Math.sin(a)*.155,0);o.rotation.set(0,0,a-Math.PI/2);o.updateMatrix();im.setMatrixAt(i,o.matrix)}body.add(im);
  for(const s of[1,-1]){SH.cy(body,.152,.03,m.cast,0,0,s*.245,'z',40);SH.cy(body,.085,.04,m.cast,0,0,s*.285,'z',28)}
  // feet bolted to the mounting plate
  for(const z of[-.15,.15]){SH.bx(body,.2,.03,.1,m.cast,0,-.155,z);SH.bx(body,.22,.012,.12,m.steelDark,0,-.175,z)}
  new SH.Bolts(.012,.014,m.steel).add(-.08,-.19,-.15).add(.08,-.19,-.15).add(-.08,-.19,.15).add(.08,-.19,.15).build(body);
  SH.part(id,body);
  // terminal box
  SH.bx(box,.17,.09,.2,m.cast,0,.19,0);SH.bx(box,.15,.02,.18,m.steelDark,0,.25,0);
  new SH.Bolts(.008,.01,m.steel).add(-.06,.262,-.07).add(.06,.262,-.07).add(-.06,.262,.07).add(.06,.262,.07).build(box);
  SH.cy(box,.022,.05,m.brass,.0,.265,0,'y',12);
  SH.warn(box,.14,.06,0,.19,.101,0,'EX d','');
  SH.part('junction',box);box.userData.gland=new T.Vector3(0,.29,0);out['gland'+(dir>0?1:2)]=box;
  // eccentric housings (hollow) with weights and covers
  const wts=[];
  for(const s of[1,-1]){
   const hh=new T.Mesh(new T.CylinderGeometry(.178,.178,.18,40,1,true).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:m.cast.color,roughness:.55,metalness:.7,side:T.DoubleSide}));hh.position.set(0,0,s*.345);hous.add(hh);
   SH.cy(hous,.195,.02,m.cast,0,0,s*.265,'z',40);SH.mesh(hous,new T.CylinderGeometry(.19,.19,.02,40,1,true).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:m.cast.color,roughness:.5,metalness:.7,side:T.DoubleSide}),0,0,s*.435);
   const bk=SH.cy(hous,.178,.012,m.steelDark,0,0,s*.258,'z',36);
   const w=new T.Group();w.position.set(0,0,s*.345);
   SH.cy(w,.03,.2,m.steel,0,0,0,'z',16);
   const a=sector(.04,.145,2.4,.085,m.weight);w.add(a);
   const b=sector(.05,.12,1.7,.03,m.zinc);b.position.z=.058;w.add(b);
   for(const k of[-.5,.5]){const bt=SH.cy(w,.011,.04,m.steelDark,.1*Math.cos(k),.1*Math.sin(k),.07,'z',6)}
   SH.cy(w,.045,.03,m.steelDark,0,0,.088,'z',12);
   hous.add(w);wts.push({g:w,sign:dir});
   // cover with bolts and yellow CAUTION HOT label
   const cv=new T.Group();cv.position.set(0,0,s*.445);SH.cy(cv,.172,.026,m.motor,0,0,0,'z',40);SH.cy(cv,.06,.02,m.cast,0,0,s*.02,'z',20);
   const cb=new SH.Bolts(.012,.014,m.steel);for(let i=0;i<8;i++){const q=i*Math.PI/4+.2;cb.add(.145*Math.cos(q),.145*Math.sin(q),s*.016,'z')}cb.build(cv);
   const lb=SH.warn(cv,.11,.22,0,0,s*.0135,s>0?0:Math.PI,'CAUTION','HOT');lb.rotation.z=Math.PI/2;
   g.add(cv);SH.part('covers',cv);out.covers.push(cv)}
  SH.part('eccentric',hous);
  out.motors.push({g,dir,w:wts,box})});
 return out};
// flexible cable from the motor terminal box to a junction box on the base wall (built in world space)
SH.buildCable=(skid,start)=>{
 const jb=new T.Group();SH.bx(jb,.22,.26,.14,m.cast,1.2,.66,1.03);SH.bx(jb,.2,.02,.12,m.steelDark,1.2,.8,1.03);SH.cy(jb,.025,.06,m.brass,1.2,.52,1.03,'y',12);SH.cy(jb,.025,.06,m.brass,1.2,.8+.05,1.03,'y',12);
 new SH.Bolts(.009,.012,m.steel).add(1.12,.72,1.105,'z').add(1.28,.72,1.105,'z').add(1.12,.6,1.105,'z').add(1.28,.6,1.105,'z').build(jb);
 SH.warn(jb,.15,.07,1.2,.66,1.105,0,'EX d','');SH.part('cable',jb);skid.add(jb);
 const pts=[start,start.clone().add(new T.Vector3(.04,.18,.04)),new T.Vector3(1.2,1.5,.7),new T.Vector3(1.2,1.4,1.03),new T.Vector3(1.2,.9,1.03)];
 const tube=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.017,8,false),m.rubber);skid.add(tube);SH.part('cable',tube);return tube};
})();
