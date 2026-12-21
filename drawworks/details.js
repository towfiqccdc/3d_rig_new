Drawworks.details=k=>{
 const {T,make,shaft,rot,cyl,box,ring,mesh,bolts,group,pipes,sign,gauge,site,Y}=k;
 const pi=Math.PI,tau=2*pi;
 k.routes=[];
 function circuit(p,points,c,r){
  pipes(p,c,points,r);
  if(site)return;
  const path=new T.CurvePath();
  points.slice(1).forEach((q,i)=>path.add(new T.LineCurve3(k.V(...points[i]),k.V(...q))));
  const markers=[],geo=new T.SphereGeometry(r*1.15,8,6);
  const paint=new T.MeshBasicMaterial({color:c==='oil'?0xffb623:0x0ee3f7});
  for(let i=0;i<Math.ceil(path.getLength()/.24);i++)markers.push(mesh(p,geo,paint,0,0,0));
  k.routes.push({path,markers});
 }
 const cool=make('cool','Brake cooling loop','Services','Behind the eddy-current brake','Pump, radiator, isolation valves and temperature point serve the auxiliary brake. Cyan dots show circulation.','Check the supply, return and temperature indication.',[1,0,-.55]);
 box(cool,'navy',2.86,.953,-1.516,.403,1.25,1.05);
 for(let i=-8;i<=8;i++)box(cool,'iron',3.07,.963+i*.064,-1.515,.047,.026,.92);
 for(const z of [-2,-1.02])box(cool,'blue',3.094,.959,z,.079,1.26,.062);
 shaft(cool,'water',2.382,.595,-.9,.178,.58);
 box(cool,'navy',2.383,.381,-.9,.5,.112,.26);
 circuit(cool,[[2.85,.63,-1.24],[2.85,.6,-.9],[2.32,.6,-.9],[2.32,.6,-.376],[2.32,.91,-.376]],'water',.048);
 circuit(cool,[[2.48,1.77,-.299],[2.48,2.11,-.299],[2.893,2.11,-.299],[2.893,2.11,-1.4],[2.893,1.56,-1.4]],'return',.048);
 for(const [x,y,z] of [[2.893,2.11,-.79],[2.32,.6,-.638]]){
  cyl(cool,'iron',x,y+.066,z,.069,.169);ring(cool,'ruby',x,y+.172,z,.102,.016,'y');
  box(cool,'ruby',x,y+.17,z,.232,.03,.024)
 }
 cyl(cool,'gold',2.711,2.185,-.299,.035,.16);
 gauge(cool,2.711,2.38,-.299);
 const oil=make('oil','Pressure lubrication','Services','Left skid rail','A sump, pump and filter feed the gearbox and shaft bearings. Amber markers trace the illustrative return circuit.','Inspect the sight glass, filter, pressure gauge and connections.',[-.84,0,.73]);
 box(oil,'navy',-2.803,.615,-.206,.617,.59,1.73);box(oil,'blue',-2.803,.91,-.206,.648,.06,1.798);
 box(oil,'black',-2.801,.621,.672,.108,.405,.038);box(oil,'oil',-2.801,.563,.697,.056,.23,.024);
 cyl(oil,'iron',-2.811,1.09,-.55,.193,.311);cyl(oil,'steel',-2.811,1.204,.23,.119,.56);
 cyl(oil,'blue',-2.811,1.49,.23,.153,.075);
 circuit(oil,[[-2.81,.89,-.55],[-2.81,1.368,-.55],[-2.81,1.368,.23],[-2.81,1.583,.23],[-2.404,1.583,.23]],'oil',.032);
 circuit(oil,[[-2.31,.74,.53],[-2.667,.74,.53],[-2.667,.51,.53]],'oil',.031);
 circuit(oil,[[-2.814,1.25,.23],[-2.814,1.25,.85],[-1.38,1.25,.85],[-1.38,1.25,.266]],'oil',.026);
 cyl(oil,'gold',-2.81,1.67,.23,.033,.2);gauge(oil,-2.81,1.87,.23);
 const controls=make('controls','Local controls','Protection','Front left','Local stop station. The red button requests an emergency stop. Isolation is a separate action.','Check the stop station is accessible and identified.',[-.7,.12,.98]);
 box(controls,'navy',-2.069,.814,.817,.435,.574,.194);box(controls,'amber',-2.069,.814,.922,.394,.534,.034);
 cyl(controls,'ruby',-2.069,.88,1.001,.103,.146,'z');sign(controls,-2.069,.665,.946,'E-STOP','#fff3cc',.35);
 if(site)return;
 // Conceptual constant-mesh example. Each pair spans 0.81 in model coordinates.
 const gear=(p,x,z,teeth,rate,phase=0)=>{
  const radius=teeth*.015,pts=[],g=rot(p,x,Y,z,rate);
  for(let i=0;i<teeth;i++)for(const [f,delta] of [[-.5,-.034],[-.31,-.034],[-.155,.027],[.155,.027],[.31,-.034]]){
   const a=tau*(i+f)/teeth+phase;pts.push(new T.Vector2(Math.cos(a)*(radius+delta),Math.sin(a)*(radius+delta)));
  }
  const shape=new T.Shape(pts);
  for(let j=0;j<6;j++){
   const a=j*pi/3,hole=new T.Path();hole.absarc(radius*.58*Math.cos(a),radius*.58*Math.sin(a),radius*.112,0,tau,true);shape.holes.push(hole);
  }
  const geo=new T.ExtrudeGeometry(shape,{depth:.113,bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:6});
  geo.translate(0,0,-.0565);geo.rotateY(pi/2);mesh(g,geo,'steel',0,0,0);
  shaft(g,'iron',0,0,0,radius*.39,.167);shaft(g,'gold',0,0,0,radius*.28,.192);
  box(g,'amber',-.063,0,radius*.81,.01,.035,.075);
 };
 const input=make('input','Input shaft and pinion','Transmission','Rear shaft','The motor shaft carries the first small pinion. Gear sizes and ratios illustrate an example only.','Inspect tooth faces, shaft keys and bearing seats.',[-.52,.6,-1.42]);
 const middle=make('intermediate','Intermediate shaft','Transmission','Between input and drum','Two wheels share a shaft. Each external mesh reverses the direction of rotation.','Inspect contact surfaces and lubricant condition.',[-.84,.56,.05]);
 const output=make('output','Drum gear','Transmission','Left drum shaft','The driven gear turns with the hoisting drum. Its diameter determines the final speed reduction in this schematic.','Check the mounting and tooth profile.',[-.685,0,.87]);
 const gb=make('gearbearing','Transmission bearings','Transmission','Either end of each shaft','Bearing races maintain shaft alignment.','Look for damage, heat marks or seal leakage.',[-.54,1.1,-.6]);
 for(const [p,z,rate] of [[input,-1.62,4],[middle,-.81,-2],[output,0,1]]){
  shaft(rot(p,-2.006,Y,z,rate),'iron',0,0,0,.071,.93);
  for(const x of [-2.314,-1.664]){
   ring(gb,'iron',x,Y,z,.117,.036,'x');
   for(let i=0;i<12;i++)shaft(gb,'steel',x,Y+.112*Math.cos(i*pi/6),z+.112*Math.sin(i*pi/6),.018,.08,10)
  }
 }
 gear(input,-2.148,-1.62,18,4);gear(middle,-2.148,-.81,36,-2,pi/36);
 gear(middle,-1.832,-.81,18,-2);gear(output,-1.832,0,36,1,pi/36);
 const rotor=make('rotor','Eddy brake rotor','Brakes','Inside the SDWS70','The rotor turns in a stationary magnetic field during retarding. The resulting heat passes to the cooling circuit.','Inspect the enclosed assembly only under approved isolation.',[1.04,1.57,.93]);
 const g=rot(rotor,2.263,Y,0);
 shaft(g,'iron',0,0,0,.402,.899);
 for(let i=0;i<24;i++){
  const a=tau*i/24;box(g,'steel',0,.405*Math.sin(a),.405*Math.cos(a),.85,.062,.068).rotation.x=-a;
 }
 const magnet=make('field','Stator and field coils','Brakes','Around the rotor','Stationary field coils provide the retarding field. The final stop is mechanical.','Look for signs of cooling loss or damaged leads.',[1.08,0,-1.58]);
 for(const x of [1.967,2.533]){
  ring(magnet,'navy',x,Y,0,.56,.081,'x');
  for(let j=-3;j<=3;j++)ring(magnet,'gold',x+j*.032,Y,0,.583,.015,'x');
 }
};
