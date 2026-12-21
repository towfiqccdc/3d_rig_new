Triplex.fluid=k=>{
 const {T,site,part,group,mesh,box,cyl,ring,shell,lanes,motion}=k;
 const F=(id,title,loc,desc,offset)=>part(id,title,'Fluid end',loc,desc,offset);
 const skirt=F('wash','Liner wash guards','Between the power and fluid ends','Lift-off covers enclose the moving rod ends and liner spray area.',[.76,1.45,0]);
 const cover=shell(group(skirt),'fluid');
 box(cover,'dark',1.14,.866,0,1.19,.16,2.44);
 box(cover,'red',1.142,1.992,0,1.18,.115,2.44);
 for(const s of [-1,1]){
  box(cover,'red',1.14,1.445,s*1.19,1.16,1.02,.07);
  box(cover,'iron',1.14,1.54,s*1.24,.81,.51,.037);
  for(let i=0;i<6;i++)box(cover,'black',1.14,1.36+.066*i,s*1.262,.67,.024,.025);
 }
 motion.valves=[];motion.pistons=[];
 lanes.forEach((z,i)=>{
  const lane='Cylinder '+(i+1),suffix=' · '+(i+1),dz=z*.44;
  const block=F('block'+i,'Fluid block'+suffix,lane,'Cross-drilled passages join the liner, lower suction valve and upper discharge chamber.',[1.02,.14,dz]);
  const casting=shell(group(block),'fluid');
  box(casting,'red',2.025,1.918,z,.68,1.758,.77);
  box(casting,'red',2.756,1.418,z,.8,.866,.768);
  box(casting,'dark',2.79,.942,z,.576,.137,.55);
  cyl(casting,'red',2.78,.862,z,.236,.4);
  for(const [x,y] of [[2,2.83],[2.78,1.92]]){
   cyl(casting,'dark',x,y-.035,z,.363,.131);
   cyl(casting,'red',x,y+.073,z,.301,.14);
   cyl(casting,'iron',x,y+.158,z,.12,.053,'y',6);
   for(let j=0;j<8;j++)cyl(casting,'steel',x+.323*Math.cos(j*Math.PI/4),y+.067,z+.323*Math.sin(j*Math.PI/4),.033,.094,'y',6);
  }
  cyl(casting,'dark',3.19,1.42,z,.33,.11,'x');
  cyl(casting,'red',3.27,1.42,z,.241,.105,'x');
  for(const j of [-1,1])for(const s of [-1,1]){
   cyl(casting,'steel',3.21,1.42+j*.227,z+s*.223,.046,.14,'x',6);
   cyl(casting,'steel',2.411,2.183+j*.345,z+s*.267,.04,.122,'x',6);
  }
  if(site)return;
  // Sectioned passages retain a visible wall when the outer forging is lifted.
  const bore=shell(group(block),'section');
  for(const [x,y,length] of [[2.78,1.128,.61],[2,1.956,1.07]]){
   const wall=mesh(bore,new T.CylinderGeometry(.224,.224,length,22,1,true,Math.PI/2,Math.PI),'iron',x,y,z);
   wall.material=k.materials.iron.clone();wall.material.side=T.DoubleSide;
  }
  const liner=F('liner'+i,'Cylinder liner'+suffix,lane,'The replaceable bore surrounds the sliding piston seal. The section shows the liner wall and retaining collar.',[.67,-.3,dz]);
  const barrel=mesh(liner,new T.CylinderGeometry(.246,.246,1.0,30,1,true,Math.PI/2,Math.PI),'steel',1.35,1.42,z);
  barrel.material=k.materials.steel.clone();barrel.material.side=T.DoubleSide;barrel.rotation.z=Math.PI/2;
  for(const x of [.85,1.838])ring(liner,'iron',x,1.42,z,.254,.033,'x');
  ring(liner,'gold',.916,1.42,z,.255,.03,'x');
  const piston=F('piston'+i,'Piston & seal'+suffix,lane,'The elastomer cup moves with the piston. Only the face toward the fluid block displaces mud.',[.54,.25,dz]);
  const ram=group(piston,0,1.42,z);
  cyl(ram,'steel',-.335,0,0,.072,.65,'x');
  cyl(ram,'steel',0,0,0,.214,.135,'x');cyl(ram,'black',.032,0,0,.239,.1,'x');
  cyl(ram,'gold',.087,0,0,.174,.018,'x');
  const fill=mesh(block,new T.CylinderGeometry(.202,.202,1,24),new T.MeshStandardMaterial({color:0x97532e,roughness:.37,transparent:true,opacity:.72}),0,1.42,z);
  fill.rotation.z=Math.PI/2;
  motion.pistons.push({ram,fill});
  for(const [type,x,y] of [['Suction',2.78,1.105],['Discharge',2,1.85]]){
   const up=type==='Discharge';
   const v=F(type+i,type+' check'+suffix,lane,up?'The piston advances. The upper poppet lifts toward the outlet and the inlet seats.':'The piston retracts. The lower poppet lifts to admit mud while the outlet stays seated.',[1.03,up?1.12:.63,dz]);
   cyl(v,'iron',x,y-.042,z,.225,.084);ring(v,'gold',x,y,z,.19,.019,'y');
   const plug=group(v,x,y,z);cyl(plug,'black',0,.036,0,.185,.072);
   cyl(plug,'gold',0,.085,0,.198,.03);cyl(plug,'steel',0,.306,0,.039,.564);
   cyl(v,'steel',x,y+.494,z,.161,.078);cyl(v,'iron',x,y+.54,z,.118,.05);
   const helix=Array.from({length:65},(_,j)=>k.V(.11*Math.cos(j*Math.PI/6),.354*j/64,.11*Math.sin(j*Math.PI/6)));
   const spring=mesh(v,new T.TubeGeometry(new T.CatmullRomCurve3(helix),80,.016,6,false),'iron',x,y+.1,z);
   motion.valves.push({i,up,y,plug,spring});
  }
 });
};
