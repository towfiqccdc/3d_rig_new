// Mission-only props are built once. All target boxes use world coordinates.
window.huntRig=function(){
 const T=THREE,V=(...a)=>new T.Vector3(...a),out={},steel=0x88939b,dark=0x262d35;
 scene.updateMatrixWorld(true);
 const world=(o,...p)=>o.localToWorld(V(...p));
 const zone=(p,...s)=>new T.Box3().setFromCenterAndSize(p,V(...s));
 const bounds=g=>new T.Box3().setFromObject(g);
 function group(p){const g=new T.Group();g.position.copy(p);return g}
 const mats=new Map();
 function mesh(g,geo,c,x=0,y=0,z=0){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===steel?.36:.63,metalness:c===steel?.55:.08}));
  const m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m
 }
 const block=(g,c,w,h,d,...p)=>mesh(g,new T.BoxGeometry(w,h,d),c,...p);
 const disc=(g,c,r,h,...p)=>mesh(g,new T.CylinderGeometry(r,r,h,32),c,...p);
 function line(g,c,r,a,b){
  const u=V(...a),v=V(...b),m=disc(g,c,r,u.distanceTo(v));
  m.position.lerpVectors(u,v,.5);m.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize())
 }
 function add(id,g,parts=[],box=bounds(g),parent=scene){
  let visible=null;
  out[id]={box,set(on){
   if(on===!!visible)return;
   if(on)visible=parts.map(o=>o.visible);
   parts.forEach((o,i)=>o.visible=visible[i]&&!on);
   if(!on)visible=null;
   if(g){if(on)parent.add(g);else parent.remove(g)}
  }}
 }
 // Reuse the actual drive geometry before the site mesh is batched.
 const body=i=>reg.pumps.find(g=>g.userData.unit===i).children[0];
 const pump=body(1),bake=Triplex.bakeExterior;
 let bare;
 try{
  Triplex.bakeExterior=k=>{
   const guard=k.frame.children.find(o=>o.userData.part==='guard');
   if(!guard)throw Error('Pump guard unavailable');
   k.frame.remove(guard);bake(k)
  };
  bare=Triplex.cmp1600(true).root
 }finally{Triplex.bakeExterior=bake}
 bare.position.copy(pump.position);bare.scale.copy(pump.scale);
 add('drive',bare,[pump],zone(world(pump,-1.66,1.637,1.59),1.72,1.72,.53),pump.parent);
 const dial=group(world(body(2),.148,1.634,1.585));
 disc(dial,0xefe9cf,.084,.004).rotation.x=Math.PI/2;
 for(let j=-5;j<=5;j++){
  const a=j*.44;block(dial,dark,.004,.012,.002,.071*Math.sin(a),.071*Math.cos(a),.003).rotation.z=-a
 }
 line(dial,0xbd2518,.004,[0,0,.005],[.046,.03,.005]);
 const cracks=group(V());dial.add(cracks);
 for(let j=0;j<6;j++){
  const a=j*1.047+.15,p=[.035*Math.cos(a),.035*Math.sin(a),.007];
  line(cracks,dark,.0025,[-.02,.012,.007],p);
  line(cracks,dark,.002,p,[.082*Math.cos(a+.28),.082*Math.sin(a+.28),.007])
 }
 add('gauge',dial,[],zone(dial.position,.28,.28,.15));
 out.gauge.corrected=on=>{cracks.visible=!on};
 function crate(p){
  const g=group(p);
  block(g,0x745038,.74,1.14,.64,0,.57,0);
  for(let i=0;i<7;i++)block(g,i%2?0xc78c51:0xb97e41,.74,.155,.65,0,.09+.16*i,0);
  for(const s of [-1,1]){
   block(g,dark,.037,1.15,.67,s*.25,.575,0);
   for(const y of [.1,1.04])block(g,0xe3ae6d,.78,.11,.035,0,y,s*.345)
  }
  return g
 }
 add('eye',crate(world(reg.mudeye[0],-.74,0,0)));
 add('hidden',crate(world(reg.dhsafety[0],-.8,.02,-2.41)));
 const covers=[];
 for(const g of reg.shaker)g.traverse(o=>{
  if(o.isGroup&&Math.abs(Math.abs(o.position.z)-.445)<.0001&&o.children.some(m=>Math.abs(m.geometry?.parameters?.radiusTop-.172)<.001))covers.push(o)
 });
 const cover=covers.sort((a,b)=>{
  const u=world(a,0,0,0),v=world(b,0,0,0);
  return v.z-u.z||v.y-u.y
 })[0];
 add('shaker',null,[cover],bounds(cover).expandByScalar(.1));
 const oil=group(V(-1.47,FH+.004,-.3));
 const slick=new T.Shape();
 slick.moveTo(-.84,.08);
 slick.bezierCurveTo(-.91,-.29,-.44,-.12,-.3,-.36);
 slick.bezierCurveTo(-.19,-.55,.04,-.23,.38,-.34);
 slick.bezierCurveTo(.8,-.48,.55,-.1,.82,.02);
 slick.bezierCurveTo(1,.19,.55,.16,.43,.35);
 slick.bezierCurveTo(.29,.59,.02,.21,-.24,.39);
 slick.bezierCurveTo(-.59,.62,-.39,.11,-.7,.18);
 slick.quadraticCurveTo(-.82,.2,-.84,.08);
 const sheen=mesh(oil,new T.ShapeGeometry(slick),0x342918);
 sheen.rotation.x=-Math.PI/2;sheen.material.roughness=.09;sheen.castShadow=false;
 add('oil',oil,[],bounds(oil).expandByScalar(.055));
 function fray(g,y){
  for(let i=0;i<11;i++){
   const a=i*2.4,r=.026+.03*(i%4)/3,h=.065+.023*(i%5);
   const point=(radius,t,da)=>V(radius*Math.cos(a+da),y+t,radius*Math.sin(a+da));
   const base=(i%3)*.018;
   const strand=new T.CatmullRomCurve3([point(.007,base,0),point(.014,base+.032,.18),
    point(.73*r,h*.76+.014,.37),point(r,h,.46+.24*Math.sin(i))]);
   mesh(g,new T.TubeGeometry(strand,10,.0024,6,false),i%3?steel:dark)
  }
 }
 const rope=scene.getObjectByName('Tong suspension');
 rope.geometry.computeBoundingBox();
 const ends=['min','max'].map(k=>world(rope,0,rope.geometry.boundingBox[k].y,0)).sort((a,b)=>a.y-b.y);
 const wire=group(ends[0].clone().lerp(ends[1],.025));
 wire.quaternion.setFromUnitVectors(V(0,1,0),ends[1].sub(ends[0]).normalize());
 disc(wire,dark,.019,.12,0,.045,0);fray(wire,0);add('wire',wire,[],bounds(wire).expandByScalar(.1));
 const [x,z,dir]=siteLayout.stairs[0],center=V(x+.7,(FH+.2)/2+1.04,z+dir*6.05);
 const rail=F.children.find(o=>o.position.distanceTo(center)<.001);
 const bent=group(F.localToWorld(center));
 for(const s of [-1,1]){
  const end=[.12,-.21+s*.08,s*.16];
  line(bent,0xf4bf16,.032,[0,0,s*.8],end);
  line(bent,steel,.031,end,[.13,end[1]-.02,s*.12])
 }
 add('stairs',bent,[rail]);
 const reel=group(world(reg.monkey[0],0,1.23,7.65));
 block(reel,steel,.15,.13,.17,0,0,.1);
 disc(reel,0xc8321c,.155,.13).rotation.x=Math.PI/2;
 disc(reel,dark,.112,.02,0,0,-.07).rotation.x=Math.PI/2;
 disc(reel,steel,.045,.024,0,0,-.08).rotation.x=Math.PI/2;
 disc(reel,dark,.04,.086,0,-.176,0);disc(reel,steel,.009,.55,0,-.49,0);
 const broken=group(V());reel.add(broken);fray(broken,-.59);
 mesh(reel,new T.TorusGeometry(.048,.009,8,22),steel,0,-.825,0).scale.y=1.4;
 add('srl',reel);
 out.srl.corrected=on=>{broken.visible=!on};
 const [rx,rz]=siteLayout.pipeStacks[3],rack=reg.rack.find(o=>o.position.x===rx&&o.position.z===rz);
 const stops=rack.children.filter(o=>Math.abs(o.position.x-2.4)<.001&&Math.abs(Math.abs(o.position.z)-4.2)<.001);
 if(stops.length!==4)throw Error('Pipe stops unavailable');
 add('rack',null,stops,zone(world(rack,2.33,1.31,0),.52,1.74,8.85));
 const crane=reg.crane[0],web=group(world(crane,-3.6,0,4.35));
 const path=new T.Shape();
 path.moveTo(-.55,-.065);
 for(const p of [[.55,-.065],[.55,.065],[.08,.065],[0,-.032],[-.055,.065],[-.55,.065]])path.lineTo(...p);
 const strap=new T.ExtrudeGeometry(path,{depth:.013,bevelEnabled:false});strap.rotateX(-Math.PI/2);
 mesh(web,strap,0xe48216);
 for(const s of [-1,1]){
  const loop=mesh(web,new T.TorusGeometry(.09,.023,10,28),0xdf7c13,.7*s,.023,0);
  loop.rotation.x=Math.PI/2;loop.scale.x=1.8;
  block(web,dark,.145,.022,.128,.49*s,.011,0);
  for(let i=0;i<5;i++)block(web,0xe6c279,.006,.002,.095,s*(.44+.024*i),.023,0)
 }
 // Interrupted stitched edges and loose yarns rooted in both sides of the tear.
 for(const side of [-1,1]){
  for(let i=0;i<17;i++){
   const x=side*(.096+i*.019);
   for(const z of [-.052,.052])block(web,0xffcd72,.013,.0018,.003,x,.013,z)
  }
  for(let i=0;i<13;i++){
   const t=i/13,z=-.064+.09*t,x=side*((side>0?.08:.055)*(1-t)+.007);
   const color=i%3?0xf5bd67:0xffebad;
   const bend=[x-side*.016,.015+.008*Math.sin(i*2),z-.013];
   line(web,color,.0025,[x,.008,z],bend);
   line(web,color,.002,bend,[x-side*(.023+.016*Math.sin(i*3)),.004,z-.039+.014*Math.cos(i)])
  }
 }
 web.rotation.y=.48;add('cut',web,[],bounds(web).expandByScalar(.06));
 // Pads can arrive after the player starts, when the crane mesh finishes loading.
 const foot=group(world(crane,-2.5305,0,3.0345));
 disc(foot,dark,.2795,.145,0,.0725,0);
 let mat,poll,wasVisible;
 out.pad={box:zone(foot.position,1.2,.5,1.2),set(on){
  clearInterval(poll);
  if(!on){if(mat)mat.visible=wasVisible;mat=null;scene.remove(foot);return}
  function attach(){
   mat=crane.children.find(o=>o.name==='Outrigger pad'&&o.position.x<0&&o.position.z>0);
   if(mat){clearInterval(poll);wasVisible=mat.visible;mat.visible=false;scene.add(foot);renderer.shadowMap.needsUpdate=true}
  }
  attach();if(!mat)poll=setInterval(attach,200)
 }};
 return out
};
