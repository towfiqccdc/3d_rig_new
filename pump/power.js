Triplex.power=k=>{
 const {T,site,part,group,mesh,box,cyl,ring,shell,lanes,motion}=k;
 const P=(id,title,loc,desc,offset)=>part(id,title,'Power end',loc,desc,offset);
 const base=P('skid','Skid frame','Below the entire pump','Longitudinal steel beams carry the pump frame and motor feet.',[0,-.65,0]);
 for(const z of [-1.13,1.13]){
  box(base,'iron',0,.16,z,7.7,.25,.09);
  for(const y of [.04,.29])box(base,'black',0,y,z,7.8,.067,.32);
  for(const x of [-3.5,-2.8,-1.3,0,1.6,2.8,3.5])box(base,'iron',x,.16,z,.044,.23,.28);
 }
 for(const x of [-3.45,-2.8,-1.6,.22,2.28,3.35])box(base,'iron',x,.205,0,.24,.2,2.75);
 const housing=P('case','Crankcase & access covers','Behind the liners','The fabricated housing encloses the crank, guides and oil sump. Removable covers give access during isolated maintenance.',[0,1.56,-.64]);
 const h=shell(group(housing),'power');
 const outline=new T.Shape();
 outline.moveTo(-2.7,.34);outline.lineTo(-2.7,1.73);outline.quadraticCurveTo(-2.53,2.54,-1.76,2.55);
 for(const [x,y] of [[-1.19,2.55],[-.36,2.07],[.67,2.07],[.67,.77],[-.73,.77],[-.97,.34]])outline.lineTo(x,y);
 outline.closePath();
 mesh(h,new T.ExtrudeGeometry(outline,{depth:2.44,bevelThickness:.035,bevelSize:.035,bevelSegments:2}),'red',0,0,-1.22);
 for(const s of [-1,1]){
  box(h,'dark',-1.78,.391,s*1.23,1.97,.12,.22);
  cyl(h,'dark',-1.7,1.42,s*1.268,.62,.08,'z');
  cyl(h,'red',-1.7,1.42,s*1.32,.52,.065,'z');
  box(h,'steel',-.32,1.4,s*1.276,1.08,.57,.052);
  if(!site)for(let i=0;i<12;i++){
   const a=i*Math.PI/6;cyl(h,'steel',-1.7+.554*Math.cos(a),1.42+.554*Math.sin(a),s*1.33,.043,.084,'z',6);
   box(h,'iron',-.32+(i%6-2.5)*.184,i<6?1.17:1.63,s*1.31,.043,.043,.023);
  }
 }
 box(h,'dark',-1.55,2.57,0,.81,.06,1.56);
 cyl(h,'black',-1.52,2.675,-.42,.093,.18);cyl(h,'steel',-1.52,2.77,-.42,.135,.045);
 for(const z of lanes){
  box(h,'iron',.05,2.086,z,.89,.052,.728);
  for(let j=-3;j<=3;j++)box(h,'black',j*.1,2.117,z,.026,.02,.6);
 }
 const motor=P('motor','Electric drive motor','Outboard drive on the skid','The motor drives the pinion through a guarded flexible coupling.',[-1.4,0,-.5]);
 for(const x of [-3.48,-2.89])box(motor,'iron',x,.64,0,.18,.64,1.65);
 cyl(motor,'blue',-3.15,1.42,-.17,.476,1.72,'z');
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10;box(motor,'blue',-3.15+.491*Math.cos(a),1.42+.491*Math.sin(a),-.17,.086,.045,1.44).rotation.z=a;
 }
 for(const z of [-1.05,.69])cyl(motor,'iron',-3.15,1.42,z,.51,.14,'z');
 box(motor,'blue',-3.16,1.98,-.23,.55,.28,.53);
 const stop=P('stop','Emergency stop','Drive-side control box','The mushroom button requests a stop. It does not isolate stored energy.',[-1.4,0,-.5]);
 box(stop,'gold',-3.16,1.98,.067,.24,.24,.07);cyl(stop,'red',-3.16,1.98,.15,.084,.103,'z');
 const guard=P('guard','Gear & coupling guards','Drive side','Covers the rotating shaft, gear teeth and coupling. Inspection modes remove these virtually.',[0,.45,1.72]);
 const gh=shell(group(guard),'power');
 cyl(gh,'gold',-3.15,1.42,1.04,.25,.59,'z');
 cyl(gh,'red',-1.7,1.42,1.57,1.125,.4,'z');
 cyl(gh,'red',-3.15,1.42,1.57,.551,.4,'z');box(gh,'red',-2.68,1.42,1.56,.95,.95,.4);
 ring(gh,'dark',-1.7,1.42,1.769,.98,.026);
 cyl(gh,'dark',-1.7,1.42,1.81,.36,.11,'z');
 for(let i=0;i<12;i++)cyl(gh,'steel',-1.7+.895*Math.cos(i*Math.PI/6),1.42+.895*Math.sin(i*Math.PI/6),1.79,.045,.06,'z',6);
 if(site)return;
 const gear=P('gear','Reduction gearbox','Between motor and crank','The 16-tooth pinion drives a 36-tooth gear in this illustration. The crank turns more slowly than the motor.',[0,0,.89]);
 for(const [x,n,key] of [[-1.7,36,'wheel'],[-3.15,16,'pinion']]){
  const g=motion[key]=group(gear,x,1.42,1.57),r=1.45*n/52;
  cyl(g,'iron',0,0,0,r-.055,.18,'z');ring(g,'steel',0,0,.082,r*.84,.047);
  for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n+(n===16?Math.PI/n:0);
   box(g,'steel',r*Math.cos(a),r*Math.sin(a),0,.125,.077,.18).rotation.z=a;
  }
  cyl(g,'gold',0,0,.09,.186,.16,'z');
  for(let i=0;i<6;i++)cyl(g,'black',r*.56*Math.cos(i*Math.PI/3),r*.56*Math.sin(i*Math.PI/3),.096,r*.122,.022,'z');
 }
 const shaft=P('drive','Drive shaft & coupling','Motor to gearbox','The two coupling hubs transmit motor rotation to the gearbox input.',[-.65,0,.36]);
 const hub=motion.drive=group(shaft,-3.15,1.42,1.13);
 cyl(hub,'steel',0,0,0,.096,.91,'z');for(const z of [-.07,.07])cyl(hub,'gold',0,0,z,.18,.12,'z');
 box(hub,'black',0,.152,0,.055,.045,.25);
 const crank=P('crank','Crankshaft','Across the crankcase','Three throws phased 120° apart drive one delivery stroke per piston each turn.',[-.5,.1,0]);
 const main=motion.crank=group(crank,-1.7,1.42,0);
 motion.trains=[];
 for(const z of [-1.23,-.41,.41,1.23]){
  cyl(main,'steel',0,0,z,.183,.37,'z');cyl(main,'gold',0,0,z,.246,.112,'z');
 }
 cyl(main,'steel',0,0,1.422,.153,.34,'z');
 lanes.forEach((z,i)=>{
  const web=group(main,0,0,z);web.rotation.z=i*2*Math.PI/3;
  for(const dz of [-.217,.217]){
   box(web,'iron',.1,0,dz,.74,.36,.13);cyl(web,'iron',-.209,0,dz,.27,.13,'z');
  }
  cyl(web,'steel',.32,0,0,.127,.37,'z');
  const suffix=' · '+(i+1),lane='Lane '+(i+1),dz=z*.44;
  const link=P('rod'+i,'Connecting rod'+suffix,lane,'The big end follows the crank pin. The small end pivots on the crosshead pin.',[0,.65,dz]);
  const rod=group(link,0,0,z);
  box(rod,'steel',.72,0,0,1.36,.22,.119);box(rod,'iron',.74,0,.059,.87,.116,.008);
  for(const [x,r] of [[0,.21],[1.43,.145]]){
   cyl(rod,'steel',x,0,0,r,.25,'z');cyl(rod,'gold',x,0,0,r*.74,.269,'z');cyl(rod,'iron',x,0,0,r*.55,.276,'z')
  }
  const cross=P('cross'+i,'Crosshead'+suffix,lane,'The guide shoes slide along the rails and keep the pony rod aligned.',[.15,.38,dz]);
  const shoe=group(cross,0,1.42,z);
  for(const s of [-1,1]){
   box(cross,'iron',-.22,1.42+s*.308,z,1.32,.084,.49);
   box(shoe,'gold',0,s*.225,0,.49,.07,.437);
   box(shoe,'steel',0,0,s*.18,.39,.39,.076);
  }
  cyl(shoe,'iron',0,0,0,.091,.49,'z');
  const pony=P('pony'+i,'Pony rod'+suffix,lane,'A packed extension transmits crosshead force to the removable piston rod.',[.36,0,dz]);
  const ext=group(pony,0,1.42,z);cyl(ext,'steel',.522,0,0,.083,.86,'x');
  cyl(ext,'gold',.85,0,0,.135,.107,'x');cyl(pony,'black',.44,1.42,z,.168,.145,'x');
  motion.trains.push({rod,shoe,ext});
 });
};
