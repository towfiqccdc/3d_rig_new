// Exterior study. X runs toward the fluid end, Z along the crank.
// Relative dimensions are estimates from the CMP-1600 photograph (20-DRL-700737).
Triplex.cmp1600 = function(site=false){
 const k=Triplex.kit(site),{T,V,frame,part,group,mesh,box,cyl,ring,line,materials:M}=k;
 const pi=Math.PI, tau=2*pi, sides=[-1,1], lanes=k.lanes;
 for(const [name,color,roughness,metalness] of [
  ['paint',0x3873a5,.26,.36],['base',0x204c78,.32,.41],['cover',0x5889b4,.27,.37],
  ['edge',0x749ab9,.26,.52],['black',0x101a25,.54,.32],['mesh',0x111b26,.42,.68],
  ['bolt',0x9baab8,.29,.78],['machined',0xb4c3ce,.21,.87],['seal',0x070e19,.8,.03],
  ['brass',0xc39449,.31,.66],['filter',0xa8b4b7,.3,.36],['vessel',0xd51e22,.3,.36]]){
  M[name]=new T.MeshStandardMaterial({color:new T.Color(color).convertSRGBToLinear(),roughness,metalness});
 }
 // The outdoor scene has no studio reflections. Keep the enamel legible in shade.
 if(site){
  for(const key of ['paint','base','cover']){
   M[key].metalness=.18;
   M[key].emissive.copy(M[key].color).multiplyScalar(.38);
  }
 }
 const data=new Map();
 const section=(id,title,area,offset=[0,0,0])=>part(id,title,area,area,'',offset);
 function profile(p,m,pts,z,depth,b=.012){
  const key=JSON.stringify([pts,depth,b]);
  if(!data.has(key)){
   const shape=new T.Shape();
   for(const a of pts)if(a.length===4)shape.quadraticCurveTo(...a);else if(a===pts[0])shape.moveTo(...a);else shape.lineTo(...a);
   shape.closePath();
   data.set(key,new T.ExtrudeGeometry(shape,{depth:depth-2*b,bevelThickness:b,bevelSize:b,bevelSegments:site?1:3,curveSegments:site?10:32}));
  }
  return mesh(p,data.get(key),m,0,0,z-depth/2+b);
 }
 function plate(p,m,x,y,z,w,h,d,b=.018){
  const a=w/2-b,c=h/2-b;
  const o=profile(p,m,[[-a,-c],[a,-c],[a,c],[-a,c]],z,d,b);o.position.set(x,y,o.position.z);return o
 }
 function turn(p,m,x,y,z,points,axis='y'){
  const key='lathe'+JSON.stringify(points);
  if(!data.has(key))data.set(key,new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),site?24:64));
  const o=mesh(p,data.get(key),m,x,y,z);
  if(axis==='x')o.rotation.z=-pi/2;if(axis==='z')o.rotation.x=pi/2;return o
 }
 function bolt(p,x,y,z,r=.035,a='z',s=1){
  const g=group(p,x,y,z);if(a==='z')g.rotation.x=pi/2;if(a==='x')g.rotation.z=-pi/2;
  if(!site)cyl(g,'black',0,0,0,r*1.26,r*.32,'y',16);
  cyl(g,'bolt',0,s*r*.53,0,r,r,'y',6);
  if(!site)cyl(g,'machined',0,s*r*1.1,0,r*.54,r*.28,'y',12);
 }
 function circle(p,x,y,z,R,n,r,a='z',s=1){
  for(let j=0;j<n;j++){
   const t=tau*(j+.5)/n,u=R*Math.cos(t),v=R*Math.sin(t);
   bolt(p,x+(a==='x'?0:u),y+(a==='y'?0:a==='x'?u:v),z+(a==='z'?0:v),r,a,s);
  }
 }
 function flange(p,x,y,z,R,a='z',s=1,open=false,m='paint'){
  const g=group(p,x,y,z);
  if(a==='z')g.rotation.x=pi/2;if(a==='x')g.rotation.z=-pi/2;
  if(s<0)g.rotateX(pi);
  const b=R*.52;
  turn(g,m,0,0,0,[[b,-.11],[R*.7,-.11],[R*.76,-.064],[R-.014,-.064],[R,-.053],[R,.036],[R-.012,.048],[b,.048],[b,-.11]]);
  if(open){
   turn(g,'black',0,0,0,[[b-.002,.049],[b-.002,-.052]]);
   cyl(g,'seal',0,-.051,0,b,.008);
  }else cyl(g,m,0,.04,0,b+.001,.018);
  ring(g,'machined',0,.049,0,b+.012,.009,'y');
  circle(g,0,.05,0,R*.814,10,.033,'y');
 }
 function tube(p,m,pts,r){
  const path=new T.CurvePath(),q=pts.map(a=>V(...a));let cur=q[0];
  for(let i=1;i<q.length-1;i++){
   const v=q[i],b=Math.min(r*3,v.distanceTo(q[i-1])*.45,v.distanceTo(q[i+1])*.45);
   const u=v.clone().lerp(q[i-1],b/v.distanceTo(q[i-1])),w=v.clone().lerp(q[i+1],b/v.distanceTo(q[i+1]));
   path.add(new T.LineCurve3(cur,u));path.add(new T.QuadraticBezierCurve3(u,v,w));cur=w;
  }
  path.add(new T.LineCurve3(cur,q[q.length-1]));
  mesh(p,new T.TubeGeometry(path,pts.length*(site?5:12),r,site?6:12,false),m,0,0,0);
 }
 const skid=section('skid','Integrated steel skid','Structural frame',[0,-.7,0]);
 for(const s of sides){
  const z=s*1.14;
  profile(skid,'base',[[-4.1,.22],[-3.92,.05],[3.64,.05],[3.84,.22],[3.84,.36],[2.2,.36],[1.82,.51],[-2.67,.51],[-3.03,.36],[-4.1,.36]],z,.19);
  for(const y of [.04,.37])plate(skid,'paint',-.13,y,z,7.54,.072,.34,.01);
  for(const x of [-3.65,-3.05,-2.57,-1.6,-.43,.58,1.57,2.25,3.21]){
   box(skid,'paint',x,.205,z+s*.094,.04,.29,.13);
   bolt(skid,x+.11,.22,z+s*.105,.044,'z',s);
  }
  for(const x of [-3.69,3.41]){
   plate(skid,'base',x,.253,z+s*.17,.36,.32,.096,.028);
   cyl(skid,'seal',x,.26,z+s*.22,.081,.012,'z');ring(skid,'edge',x,.26,z+s*.231,.087,.016);
  }
 }
 for(const x of [-4.085,3.83]){
  cyl(skid,'base',x,.23,0,.136,2.88,'z',48);
  for(const s of sides)cyl(skid,'paint',x,.23,s*1.44,.155,.052,'z');
 }
 for(const x of [-3.44,-2.2,-.1,1.45,2.76,3.52])plate(skid,'base',x,.22,0,.19,.24,2.31);
 const h=section('case','Power frame and bearing housings','Power end',[0,1.5,-.5]);
 const body=[[-2.83,.46],[-2.83,1.65],[-2.8,2.48,-2.07,2.67],[-1.38,2.8,-.89,2.55],[-.08,2.12],[.54,2.12],[.54,.66],[-.1,.46]];
 profile(h,'paint',body,0,2.37,.041);
 for(const s of sides){
  const z=s*1.22;
  plate(h,'base',-1.19,.513,z,3.43,.147,.27);
  cyl(h,'base',-1.7,1.42,z,.713,.17,'z',64);
  cyl(h,'paint',-1.7,1.42,s*1.326,.59,.114,'z',64);
  circle(h,-1.7,1.42,s*1.31,.647,18,.041,'z',s);
  plate(h,'base',-.336,1.39,z,.998,.772,.085,.036);
  plate(h,'paint',-.336,1.39,s*1.27,.947,.709,.05);
  for(const x of [-.73,-.46,-.2,.06])for(const y of [1.1,1.68])bolt(h,x,y,s*1.3,.029,'z',s);
  for(const x of [-2.6,-.93,.24])profile(h,'base',[[x-.135,.59],[x+.14,.59],[x+.04,.88],[x-.04,.88]],s*1.277,.12);
 }
 plate(h,'base',-1.66,2.706,0,.98,.12,2.32);
 plate(h,'cover',-1.66,2.777,0,.913,.044,2.24);
 for(const z of [-.99,-.66,-.33,0,.33,.66,.99])for(const x of [-2.03,-1.29])bolt(h,x,2.802,z,.031,'y');
 for(const z of [-.79,.79]){
  ring(h,'base',-1.67,2.829,z,.089,.034);box(h,'base',-1.67,2.815,z,.25,.063,.09);
 }
 for(const z of lanes){
  const panel=group(h,-.538,2.397,z);panel.rotation.z=-.48;
  plate(panel,'base',0,0,0,1.1,.076,.8,.012);plate(panel,'cover',0,.054,0,1.05,.046,.758,.011);
  for(const s of sides)for(const x of [-.45,0,.45])bolt(panel,x,.081,s*.315,.027,'y');
 }
 // Breather, filler and level glass on the power frame.
 turn(h,'base',-1.69,2.8,0,[[0,0],[.115,0],[.115,.035],[.069,.035],[.069,.118],[.131,.118],[.131,.176],[.112,.19],[0,.19]]);
 flange(h,-1.7,1.42,-1.424,.354,'z',-1);
 ring(h,'brass',-.6,.873,-1.223,.087,.02);
 cyl(h,'black',-.6,.873,-1.221,.08,.023,'z');
 const motor=section('motor','Rear-mounted electric motor','Drive',[-1.3,0,0]);
 for(const z of [-.81,.81]){
  plate(motor,'base',-3.44,.55,z,.95,.28,.26);
  for(const x of [-3.81,-3.04])bolt(motor,x,.7,z,.048,'y');
 }
 turn(motor,'base',-3.44,1.285,0,[[0,-1.38],[.46,-1.38],[.566,-1.29],[.606,-1.19],[.606,-.921],[.569,-.91],[.569,.91],[.612,.94],[.612,1.09],[.471,1.19],[.24,1.24],[0,1.24]],'z');
 for(let j=0;j<42;j++){
  const t=tau*j/42;
  box(motor,'paint',-3.44+.581*Math.cos(t),1.285+.581*Math.sin(t),0,.061,.022,1.76).rotation.z=t;
 }
 for(const z of [-.945,.945])circle(motor,-3.44,1.285,z,.566,12,.029,'z',Math.sign(z));
 for(let j=-7;j<=7;j++)box(motor,'black',-3.44,1.285+.054*j,-1.389,2*Math.sqrt(.187-(.054*j)**2),.029,.02);
 plate(motor,'paint',-3.43,1.927,-.29,.625,.27,.652,.035);
 plate(motor,'base',-3.43,2.074,-.29,.66,.045,.69,.012);
 cyl(motor,'machined',-3.44,1.285,1.39,.116,.47,'z');

 // The irregular rear skirt and round grille are separate from the driven wheel.
 const guard=section('guard','Perforated drive enclosure','Drive',[0,0,1.14]);
 const gx=-1.66,gy=1.637;
 const drive=section('drive','Guarded drive wheel','Drive',[0,0,.48]);
 cyl(drive,'black',gx,gy,1.491,1.249,.178,'z',80);
 for(let j=0;j<24;j++){
  const a=tau*j/24;
  box(drive,'iron',gx+.92*Math.cos(a),gy+.92*Math.sin(a),1.589,.2,.024,.028).rotation.z=a;
 }
 for(const R of [.37,.986,1.06])ring(drive,'iron',gx,gy,1.588,R,.035);
 for(let j=0;j<8;j++){
  const a=tau*j/8;box(drive,'iron',gx+.63*Math.cos(a),gy+.63*Math.sin(a),1.599,.737,.067,.039).rotation.z=a;
 }
 profile(guard,'base',[[-3.91,.986],[-3.98,1.597,-3.55,1.762],[-2.68,2.41],[-2.85,1.77],[-2.76,1.04],[-2.54,.655],[-3.57,.839]],1.48,.41);
 for(const y of [1.034,1.145,1.256,1.367,1.478])box(guard,'black',-3.432,y,1.69,.612,.046,.015);
 turn(guard,'paint',gx,gy,0,[[1.223,1.28],[1.285,1.28],[1.321,1.318],[1.321,1.677],[1.304,1.716],[1.236,1.716],[1.223,1.28]],'z');
 const mask=new Uint8Array(16*16*4);
 for(let i=0;i<256;i++){
  const a=i%16-7.5,b=Math.floor(i/16)-7.5;
  mask.fill(a*a+b*b<40?0:255,i*4,i*4+4);
 }
 const tex=new T.DataTexture(mask,16,16,T.RGBAFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(68,68);tex.anisotropy=4;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
 const grid=M.mesh.clone();grid.alphaMap=tex;grid.transparent=true;grid.depthWrite=false;grid.alphaTest=.05;grid.side=T.DoubleSide;
 const grille=mesh(guard,new T.CircleGeometry(1.256,96),grid,gx,gy,1.712);
 // Pick through the same repeating perforations seen on the guard.
 grille.raycast=function(ray,hits){
  const candidates=[];
  T.Mesh.prototype.raycast.call(this,ray,candidates);
  for(const hit of candidates){
   const u=Math.floor(hit.uv.x*tex.repeat.x*16)%16;
   const v=Math.floor(hit.uv.y*tex.repeat.y*16)%16;
   if(mask[4*(v*16+u)+1])hits.push(hit);
  }
 };
 for(const r of [1.262,.212])ring(guard,'base',gx,gy,1.728,r,.041);
 for(let i=0;i<4;i++)plate(guard,'base',gx,gy,1.744,2.512,.044,.052,.007).rotation.z=i*pi/4;
 cyl(guard,'base',gx,gy,1.778,.203,.078,'z',48);
 circle(guard,gx,gy,1.815,.15,6,.022);
 circle(guard,gx,gy,1.742,1.275,24,.026);
 for(const x of [-2.52,-.81])plate(guard,'base',x,.549,1.433,.1,.36,.27);
 // Rear housing tie bands and motor conduit.
 for(const z of [-.9,.9]){
  const arch=[];
  for(let j=0;j<=20;j++){const a=j/20;arch.push([-2.852+.04*a+.711*a*a,1.65+1.66*a-.632*a*a,z]);}
  line(h,'base',arch,.028);
 }
 tube(motor,'black',[[-3.45,1.914,-.61],[-3.45,1.914,-1.47],[-3.45,.51,-1.47],[-2.11,.51,-1.47],[-2.11,.46,-1.22]],.042);
 const wash=section('wash','Piston and liner chamber covers','Fluid end',[0,1.17,0]);
 profile(wash,'paint',[[.43,.825],[.43,2.12],[1.56,2.12],[1.73,1.934],[1.73,.825]],0,2.36);
 for(const z of lanes){
  plate(wash,'base',1.003,2.145,z,1.117,.046,.799,.009);
  plate(wash,'cover',1.003,2.18,z,1.074,.049,.758,.012);
  tube(wash,'bolt',[[.89,2.19,z],[.89,2.28,z],[1.18,2.28,z],[1.18,2.19,z]],.019);
 }
 for(const s of sides){
  const z=s*1.219;
  plate(wash,'base',1.065,1.446,z,1.086,.923,.09,.04);
  plate(wash,'paint',1.065,1.446,s*1.274,1.002,.837,.055,.027);
  for(const x of [.652,1.47])for(const y of [1.12,1.45,1.77])bolt(wash,x,y,s*1.309,.031,'z',s);
  for(let j=0;j<8;j++)box(wash,'base',1.055,1.285+j*.048,s*1.31,.573,.026,.04).rotation.x=.39;
  profile(skid,'base',[[.18,.38],[.56,.854],[2.184,.854],[2.5,.38],[2.17,.38],[1.948,.684],[.748,.684],[.546,.38]],s*1.061,.249);
 }
 for(const [i,z] of lanes.entries()){
  const b=section('block'+i,'Fluid-end module '+(i+1),'Fluid end',[1,.43,z*.46]);
  const shape=[[1.67,.966],[1.67,2.431],[1.76,2.529],[2.294,2.529],[2.366,2.447],[2.366,1.065],[2.263,.966]];
  profile(b,'paint',shape,z,.762,.027);
  plate(b,'base',2.401,1.43,z,.078,.829,.735,.014);
  profile(b,'paint',[[2.452,.984],[2.452,1.825],[2.505,1.88],[3.061,1.88],[3.148,1.786],[3.148,1.043],[3.089,.984]],z,.731,.021);
  for(const [x,y] of [[2.011,2.544],[2.792,1.899]]){
   turn(b,'base',x,y,z,[[0,0],[.347,0],[.366,.027],[.366,.166],[.321,.21],[0,.21]]);
   cyl(b,'paint',x,y+.212,z,.218,.089,'y',48);
   cyl(b,'base',x,y+.27,z,.117,.086,'y',6);
   circle(b,x,y+.199,z,.289,10,.046,'y');
   ring(b,'edge',x,y+.123,z,.365,.008,'y');
  }
  plate(b,'base',3.168,1.425,z,.06,.806,.719,.012);
  flange(b,3.247,1.432,z,.261,'x');
  for(const y of [1.139,1.43,1.716])for(const a of sides)bolt(b,3.208,y,z+a*.289,.047,'x');
  cyl(b,'base',2.78,.883,z,.218,.285);flange(b,2.78,.929,z,.276,'y');
  for(const y of [1.207,1.64])for(const a of sides)cyl(b,'bolt',2.387,y,z+a*.258,.036,.26,'x');
 }
 const suction=section('suction','Low suction manifold','Mud circuit',[.84,-.35,0]);
 cyl(suction,'paint',2.78,.638,0,.192,2.956,'z',48);
 for(const s of sides)flange(suction,2.78,.638,s*1.506,.289,'z',s);
 cyl(suction,'paint',2.999,.638,0,.189,.34,'x',48);
 flange(suction,3.249,.638,0,.295,'x',1,true);
 const discharge=section('discharge','Discharge manifold and outlet','Mud circuit',[0,.53,-.73]);
 for(const z of [-1.307,-.41,.41,1.307]){
  cyl(discharge,'base',2.006,2.165,z,.215,.336,'z');
  ring(discharge,'machined',2.006,2.165,z,.212,.018);
 }
 plate(discharge,'paint',2.006,2.16,1.583,.67,.651,.481,.042);
 flange(discharge,2.006,2.16,1.892,.306,'z',1,true);
 flange(discharge,2.374,2.16,1.578,.224,'x');
 flange(discharge,2.006,2.16,-1.445,.291,'z',-1);
 const vessel=section('dampener','Discharge pulsation dampener','Mud circuit',[0,1.28,0]);
 const dx=2.006,dz=-1.415;
 cyl(vessel,'base',dx,2.469,dz,.156,.669);
 flange(vessel,dx,2.708,dz,.257,'y');
 turn(vessel,'vessel',dx,2.802,dz,[[0,0],[.183,0],[.196,.041],[.273,.069],[.377,.14],[.458,.239],[.505,.361],[.519,.51],[.517,.702],[.489,.809],[.408,.925],[.309,.998],[.26,1.023],[0,1.023]]);
 ring(vessel,'iron',dx,3.36,dz,.519,.014,'y');
 cyl(vessel,'vessel',dx,3.848,dz,.282,.07,'y',48);
 circle(vessel,dx,3.884,dz,.226,8,.033,'y');
 cyl(vessel,'base',dx,3.923,dz,.098,.095,'y',8);
 cyl(vessel,'black',dx,3.996,dz,.055,.066);
 // Collar joins the neck to the flanged pedestal.
 turn(vessel,'vessel',dx,2.748,dz,[[.109,0],[.172,0],[.172,.036],[.208,.055],[.208,.079],[.109,.079]]);
 const oil=section('oil','Pressure lubrication and filter pair','Lubrication',[0,0,.6]);
 for(const x of [.03,.259]){
  cyl(oil,'filter',x,1.069,1.556,.094,.454);cyl(oil,'base',x,1.313,1.556,.111,.062);
  cyl(oil,'bolt',x,.821,1.556,.048,.048,'y',6);
 }
 plate(oil,'base',.148,1.368,1.428,.505,.104,.396);
 k.gauge(oil,.148,1.634,1.496);cyl(oil,'brass',.148,1.447,1.496,.036,.15);
 for(const s of sides){
  for(const j of [0,1]){
   const z=s*(1.398+j*.077);
   tube(oil,j?'black':'machined',[[.265,1.37,z],[.469,1.37,z],[.469,.687+j*.1,z],[1.704,.687+j*.1,z],[1.704,1.544+j*.215,z],[1.704,1.544+j*.215,s*1.142]],.027);
   for(const x of [.684,1.355])box(oil,'base',x,.687+j*.1,z,.068,.094,.102);
  }
 }
 // External service lines and clamps on the far bearing cover.
 for(const i of [0,1]){
  const z=-1.493-i*.078;
  tube(oil,i?'black':'machined',[[-1.7,1.42,-1.47],[-1.7,1.42,z-.14],[-1.7,.626+i*.106,z-.14],[-.105,.626+i*.106,z-.14],[-.105,1.227,z-.14],[-.105,1.227,-1.257]],.029);
  for(const x of [-1.45,-.5])box(oil,'bolt',x,.626+i*.106,z-.14,.044,.084,.084);
 }
 for(const [index,z] of lanes.entries()){
  for(const y of [1.17,1.685])for(const sign of sides)
   bolt(k.parts.find(p=>p.id==='block'+index).group,2.394,y,z+sign*.291,.043,'x');
 }
 if(site){Triplex.bakeExterior(k);return k}
 // Batch identical fittings inside their own selectable assembly.
 for(const {group:g} of k.parts){
  g.updateMatrixWorld(true);const sets=new Map();
  g.traverse(o=>{
   if(!o.isMesh)return;
   const id=o.geometry.uuid+o.material.uuid;
   if(!sets.has(id))sets.set(id,[]);
   sets.get(id).push(o);
  });
  for(const list of sets.values())if(list.length>2){
   const first=list[0],batch=new T.InstancedMesh(first.geometry,first.material,list.length);
   list.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.parent.remove(o)});
   batch.name=g.name;batch.userData.part=g.userData.part;batch.castShadow=batch.receiveShadow=true;g.add(batch);
  }
 }
 return k;
};
