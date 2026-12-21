// Metres. X follows the drum shaft, +Z faces the rotary table.
window.Drawworks=(()=>{
 const T=THREE,pi=Math.PI,tau=2*pi,Y=1.26,S=[-1,1];
 function build(site=false){
  const k=Triplex.kit(site),{group,part,box,cyl,line,ring,mesh,materials:m}=k;
  const moving=k.moving=[],pads=k.pads=[],skins=k.skins=[];
  for(const [key,c] of Object.entries({blue:0x2469b5,navy:0x143e69,cap:0x438bce,amber:0xf8ae16,ruby:0xb93527,wire:0x697883,water:0x129dbe,return:0x2472a4,oil:0xd89213})){
   m[key]=new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),metalness:key==='wire'?.65:.26,roughness:.34});
  }
  const make=(id,title,area,location,description,check,offset=[0,0,0])=>{
   const g=part(id,title,area,location,description,offset);k.parts[k.parts.length-1].check=check;return g
  };
  const rot=(p,x,y,z,rate=1)=>{const g=group(p,x,y,z);moving.push({g,rate});return g};
  const shaft=(p,c,x,y,z,r,len,n=site?24:48)=>cyl(p,c,x,y,z,r,len,'x',n);
  function bolts(p,x,y,z,r,n=12,b=.026){
   for(let i=0;i<n;i++){let a=tau*i/n;shaft(p,'steel',x,y+r*Math.sin(a),z+r*Math.cos(a),b,.053,6)}
  }
  function casting(p,c,x,w,poly,b=.018){
   const sh=new T.Shape(poly.map(([z,y])=>new T.Vector2(-z,y)));
   const g=new T.ExtrudeGeometry(sh,{depth:w-2*b,bevelThickness:b,bevelSize:b,bevelSegments:site?1:3});
   g.rotateY(pi/2);return mesh(p,g,c,x-w/2+b,0,0)
  }
  function cover(p){const g=group(p);skins.push(g);return g}
  function pipes(p,c,pts,r){line(p,c,pts,r);for(const a of pts.slice(1,-1))cyl(p,'iron',...a,r*1.33,r*.93)}
  function sign(p,x,y,z,text,color='#e7a900',w=.53){
   if(!document.createElement)return;
   const canvas=document.createElement('canvas');canvas.width=384;canvas.height=96;
   const a=canvas.getContext('2d');if(!a)return;
   a.fillStyle='#091927';a.fillRect(0,0,384,96);a.fillStyle=color;a.fillRect(6,6,372,84);a.font='bold 39px Arial';a.fillStyle='#071925';a.textAlign='center';a.fillText(text,192,61,348);
   const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;
   mesh(p,new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map}),x,y,z);
  }
  Object.assign(k,{make,shaft,bolts,rot,cover,casting,pipes,sign,Y});
  const base=make('frame','Fabricated skid','Structure','Rig floor behind well centre','Deep rails and cross ties distribute bearing and drive loads.','Check attachment points and bracing.',[0,-.6,0]);
  for(const z of [-1.93,-.75,.73]){
   box(base,'navy',0,.16,z,6.32,.28,.09);
   for(const y of [.036,.295])box(base,'blue',0,y,z,6.37,.063,.243);
   for(let j=-5;j<=5;j++){box(base,'blue',j*.59,.16,z,.04,.25,.23);cyl(base,'steel',j*.59,.176,z+.063,.035,.048,'z',6)}
  }
  for(const x of [-3,-2.34,-1.38,0,1.38,2.34,3])box(base,'navy',x,.22,-.61,.18,.15,2.76);
  for(const s of S){
   for(const z of [-1.93,.73]){box(base,'blue',3.04*s,.1,z,.33,.18,.38);cyl(base,'steel',3.12*s,.201,z,.049,.073,'y',6)}
   casting(base,'blue',s*1.32,.39,[[-.76,.32],[-.33,1.26],[.33,1.26],[.76,.32]]);
   for(const z of [-.52,.52])box(base,'cap',s*1.32,.539,z,.43,.42,.059).rotation.x=-Math.sign(z)*.39;
  }
  const deck=make('deck','Service tread','Structure','Front edge','Grated access step beneath the service covers.','Keep the approach free of tools and spills.');
  for(let i=0;i<8;i++)box(deck,'iron',0,.322,.84+i*.047,3.2,.04,.031);
  box(deck,'amber',0,.307,1.204,3.24,.08,.043);
  for(const x of [-1.52,0,1.52])box(deck,'navy',x,.22,.949,.08,.15,.55);
  const drum=make('drum','Grooved hoisting drum','Drum','Between the brake discs','The 38 mm drilling line winds in successive layers. The groove profile and barrel dimensions are illustrative.','Check the spooling pattern, flanges and visible rope.',[0,.58,0]);
  const barrel=rot(drum,0,Y,0);k.barrel=barrel;
  shaft(barrel,'iron',0,0,0,.395,1.54,64);
  for(let j=0;j<40;j++)ring(barrel,'wire',-.741+j*.038,0,0,.393,.006,'x');
  for(const s of S){
   shaft(barrel,'blue',s*.799,0,0,.703,.075,64);
   ring(barrel,'cap',s*.83,0,0,.664,.031,'x');
   for(let j=0;j<10;j++){
    const a=tau*j/10;box(barrel,'navy',.849*s,.434*Math.cos(a),.434*Math.sin(a),.04,.398,.045).rotation.x=a;
   }
   bolts(barrel,.871*s,0,0,.226);
  }
  const axle=make('shaft','Drum shaft','Drum','Common output axis','Transmits torque between the reduction, drum and brakes.','Inspect retaining hardware and shaft seals.',[.6,0,0]);
  shaft(rot(axle,0,Y,0),'steel',0,0,0,.141,4.5);
  const bearings=make('bearings','Split bearing pedestals','Drum','Outboard of the discs','Support both ends of the drum shaft.','Look for oil leakage and displaced caps.',[0,.38,.7]);
  const disc=make('discs','DBS75 brake discs','Brakes','Both drum cheeks','Air-cooled 1,600 mm discs rotate with the drum. The clamp layout is illustrative.','Look for grooves, discoloration and contamination.',[0,.1,1.55]);
  const brake=make('clamps','Hydraulic calipers','Brakes','Around both disc rims','Six normally open service clamps and two normally closed clamps. The pads grip the discs to stop and hold the drum.','Inspect pad wear, fasteners and hydraulic leaks.',[0,1.2,1.55]);
  for(const s of S){
   const x=1.32*s;
   box(bearings,'navy',x,Y-.19,0,.368,.42,.67);
   shaft(bearings,'blue',x,Y,0,.343,.37);shaft(bearings,'navy',x+s*.196,Y,0,.267,.049);
   bolts(bearings,x+s*.23,Y,0,.212,10);
   box(bearings,'cap',x,Y,0,.41,.072,.85);
   for(const z of [-.38,.38])cyl(bearings,'steel',x,Y+.058,z,.047,.082,'y',6);
   const d=rot(disc,1.009*s,Y,0);
   shaft(d,'steel',0,0,0,.8,.076,72);shaft(d,'iron',0,0,0,.489,.096);
   shaft(d,'navy',0,0,0,.269,.195);bolts(d,.062*s,0,0,.39,14,.033);
   for(const a of [.08,1.04,2.09,3.06]){
    const g=group(brake,1.009*s,Y+.736*Math.sin(a),.736*Math.cos(a));g.rotation.x=-a;
    box(g,'navy',0,0,.159,.383,.273,.101);
    for(const side of S){
     const pad=box(g,'black',side*.067,0,-.035,.036,.237,.15);pads.push({pad,side});
     box(g,a>3?'ruby':'amber',side*.143,0,.011,.105,.271,.234);
     shaft(g,'iron',side*.21,0,.015,.099,.078);bolts(g,side*.256,0,.015,.071,4,.014);
    }
    box(g,'blue',s*.272,0,.157,.235,.179,.072);
   }
   const bracket=group(brake,s*1.32,Y,0);
   mesh(bracket,new T.TorusGeometry(.895,.058,6,42,pi),'navy',0,0,0).rotation.y=-pi/2;
   for(const z of [-.889,.889])box(bracket,'navy',0,-.47,z,.086,.97,.1);
  }
  const aux=make('aux','SDWS70 eddy-current brake','Brakes','Right shaft extension','Magnetic drag retards descent. Water carries away heat. The disc brake handles the final stop.','Check containment and the water connections.',[1.1,0,0]);
  const stator=cover(aux);
  shaft(stator,'blue',2.254,Y,0,.668,1.024,64);
  for(const x of [1.735,1.87,2.23,2.63,2.778]){
   shaft(stator,'navy',x,Y,0,.711,.069,64);ring(stator,'cap',x,Y,0,.697,.018,'x');
  }
  for(let i=0;i<24;i++){const a=i*tau/24;box(stator,'cap',2.233,Y+.672*Math.sin(a),.672*Math.cos(a),.99,.03,.062).rotation.x=-a}
  for(const x of [1.83,2.64])casting(aux,'navy',x,.2,[[-.61,.32],[-.36,.81],[.36,.81],[.61,.32]]);
  shaft(stator,'blue',2.838,Y,0,.578,.114);bolts(stator,2.911,Y,0,.493,16,.029);
  shaft(stator,'navy',2.943,Y,0,.294,.136);bolts(stator,3.02,Y,0,.232);
  const gearbox=make('case','Transmission housing','Drive','Left end of the skid','Enclosed three-shaft drive with four ranges. The cutaway shows a generic spur reduction.','Inspect covers, joints and sight glass.',[-1.03,.6,-.6]);
  const shell=cover(gearbox);
  casting(shell,'blue',-1.989,.78,[[-2.08,.33],[-2.08,1.55],[-1.75,1.934],[-.98,1.934],[-.751,2.035],[.397,2.035],[.704,1.635],[.704,.33]]);
  box(shell,'navy',-1.989,Y,-.69,.86,.068,2.88);
  for(const [z,r] of [[0,.542],[-.81,.45],[-1.62,.335]]){
   shaft(shell,'navy',-2.416,Y,z,r,.074);shaft(shell,'blue',-2.47,Y,z,r*.8,.065);bolts(shell,-2.52,Y,z,r*.67);
  }
  for(const z of [-1.369,-.142]){
   const y=z<-1?1.992:2.09;box(shell,'cap',-1.99,y,z,.703,.061,.731);
   for(const s of S)for(const q of S)cyl(shell,'steel',-1.99+s*.285,y+.042,z+q*.264,.032,.048,'y',6);
  }
  sign(shell,-1.99,1.65,.735,'JC70D','#e8f3ff',.62);
  const coupling=make('coupling','Flexible coupling','Drive','Motor line','Links the two in-line drive shafts to the input stage. Coupling details are schematic.','Check alignment and guard fasteners.',[0,.88,-.74]);
  const motors=make('motor','Twin YZ08 DC drives','Drive','Rear motor beds','Two DC motors power the drawworks through an enclosed drive. Maximum package input is 1,470 kW.','Check fan screens, mountings and cable glands.',[0,0,-1.25]);
  for(const x of [-.552,1.454]){
   const g=group(motors,x,Y,-1.62);
   shaft(g,'navy',0,0,0,.463,1.5);
   for(let i=0;i<32;i++){
    const a=tau*i/32;box(g,'blue',0,.476*Math.sin(a),.476*Math.cos(a),1.31,.023,.056).rotation.x=-a;
   }
   for(const s of S){
    shaft(g,'blue',s*.71,0,0,.516,.117);bolts(g,s*.776,0,0,.409);
    box(g,'navy',s*.519,-.668,0,.24,.564,.66);
    box(g,'cap',s*.519,-.493,0,.32,.079,.812);
   }
   box(g,'blue',0,.505,0,.587,.26,.488);box(g,'cap',0,.647,0,.635,.043,.521);
   for(let j=-3;j<=3;j++)box(g,'black',j*.066,.513,-.247,.029,.148,.02);
  }
  shaft(rot(coupling,0,Y,-1.62,4),'steel',.38,0,0,.092,4.61);
  for(const x of [-1.452,.45]){
   const c=rot(coupling,x,Y,-1.62,4);
   shaft(c,'black',0,0,0,.199,.208);bolts(c,.108,0,0,.149,8);
  }
  // Ventilated fan ends. Cooling impellers rotate on the same axes as the motors.
  for(const x of [-.552,1.454]){
   const fan=rot(motors,x+.803,Y,-1.62,4);
   for(let i=0;i<9;i++){
    const angle=tau*i/9;
    const blade=box(fan,'steel',0,.308*Math.cos(angle),.308*Math.sin(angle),.037,.213,.085);
    blade.rotation.x=angle;
   }
   ring(motors,'navy',x+.839,Y,-1.62,.429,.042,'x');
   for(let j=-7;j<=7;j++){
    const z=j*.055;
    box(motors,'iron',x+.86,Y,-1.62+z,.022,2*Math.sqrt(.432**2-z*z),.023);
   }
  }
  const guards=make('guards','Coupling guards','Protection','Motor shafts','Covers shield the drive couplings. The front drum guard is omitted for visualization.','Keep required machine guarding in place.',[0,.22,2.13]);
  for(const [x,len] of [[-1.45,.274],[.45,.487],[2.43,.433]])shaft(guards,'amber',x,Y,-1.62,.263,len);

  const saver=make('saver','Crown saver toggle','Drum','Above the winding drum',
   'The drilling line pushes the hanging stem sideways at a preset wrap. The pneumatic trip cuts hoist power and applies the drum brakes so the traveling block can stop short of the crown.',
   'Hoist in Drum view to see contact. The trip point and stopping distance are illustrative.',[0,1.52,0]);
  // The full tower carries more line than the shortened inspection reeving.
  const pinX=site?.61:api.winding(api.tripTurns-.75).x-.032;
  for(const side of S){
   const x=1.32*side;
   box(saver,'navy',x,1.96,-.18,.077,.76,.072);
   box(saver,'cap',x,1.595,-.18,.19,.045,.18);
  }
  box(saver,'blue',0,2.32,-.18,2.73,.09,.079);
  box(saver,'amber',pinX,2.33,-.082,.21,.05,.36);
  box(saver,'ruby',pinX,2.226,0,.164,.166,.136);
  for(const dx of [-.073,.073])cyl(saver,'steel',pinX+dx,2.37,0,.018,.04,'y',6);
  cyl(saver,'steel',pinX,2.147,0,.048,.17,'z');
  pipes(saver,'iron',[[pinX+.08,2.25,0],[pinX+.18,2.25,-.18],[1.32,2.25,-.18],[1.32,1.62,-.18]],.013);
  const stem=k.toggle=group(saver,pinX,2.147,0);
  const length=site?.402:.44;
  cyl(stem,'amber',0,-length/2,0,.013,length,'y');
  cyl(stem,'ruby',0,-length+.052,0,.014,.104,'y');
  cyl(stem,'steel',0,-.05,0,.029,.087,'y',6);
  sign(saver,pinX-.34,2.32,-.13,'CROWN SAVER','#ffbf26',.46);
  sign(motors,1.45,1.759,-1.36,'HIGH VOLTAGE','#ffb71d',.58);
  if(api.details)api.details(k);
  if(api.reeve)api.reeve(k);
  if(site){
   // Keep the rotating drum clear of the stationary meshes when batching by finish.
   const turning=Triplex.kit(true);
   for(const {g,rate} of moving)if(rate===1)turning.frame.add(g);
   Triplex.bakeExterior(turning);Triplex.bakeExterior(k);
   turning.frame.position.y=-Y;
   k.spindle=group(k.frame,0,Y,0);k.spindle.add(turning.frame);
  }
  return k
 }
 const api={build,tripTurns:53.25};return api
})();
