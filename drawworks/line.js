// Simplified level winding. The final turn ramps onto the next layer.
(()=>{
 const T=THREE,tau=Math.PI*2,pi=Math.PI,pitch=.038,N=40,first=.414;
 function winding(n){
  const layer=Math.floor(n/N),t=n-layer*N,r=first+layer*pitch;
  const length=tau*(N*(first*layer+pitch*layer*(layer-1)/2)+pitch*layer/2+r*t+pitch*.5*Math.max(0,t-N+1)**2);
  return {length,x:(layer%2?-1:1)*(-.741+pitch*Math.min(t,N-1)),radius:r+pitch*Math.max(0,t-N+1),layer};
 }
 function turns(length){
  let a=0,b=158;
  for(let i=0;i<23;i++){const t=(a+b)*.5;if(winding(t).length<length)a=t;else b=t}
  return (a+b)/2
 }
 Object.assign(Drawworks,{winding,turns});
 function drumLine(parent,Y,site){
  const slices=site?18:30,sides=site?4:6,total=slices*160+1;
  const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(total*sides*3),3),normal=new T.BufferAttribute(new Float32Array(total*sides*3),3),idx=[];
  for(let j=0;j<total-1;j++)for(let i=0;i<sides;i++){
   const a=j*sides+i,b=j*sides+(i+1)%sides;idx.push(a,b,a+sides,b,b+sides,a+sides)
  }
  geo.setAttribute('position',pos);geo.setAttribute('normal',normal);geo.setIndex(idx);
  const wire=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x526477,metalness:.6,roughness:.39,side:T.DoubleSide}));
  wire.userData.part=parent.userData.part;wire.name='Layered 38 mm line';wire.position.y=Y;parent.add(wire);
  geo.boundingSphere=new T.Sphere(new T.Vector3(),1.05);geo.boundingBox=new T.Box3(new T.Vector3(-.76,-.61,-.61),new T.Vector3(.76,.61,.61));
  const xs=[],rs=[];
  for(let i=0;i<sides;i++){xs.push(Math.cos(tau*i/sides));rs.push(Math.sin(tau*i/sides))}
  let last=-1;
  return n=>{
   if(n===last)return;
   const end=Math.ceil(n*slices);
   for(let j=Math.max(0,Math.floor(Math.min(last,n)*slices));j<=end;j++){
    const t=Math.min(j/slices,n),a=t*tau,c=Math.cos(a),s=Math.sin(a),q=winding(t);
    for(let i=0;i<sides;i++){
     const R=q.radius+.0188*rs[i],v=j*sides+i;
     pos.setXYZ(v,q.x+.0188*xs[i],s*R,c*R);normal.setXYZ(v,xs[i],s*rs[i],c*rs[i])
    }
   }
   geo.setDrawRange(0,end*sides*6);pos.needsUpdate=normal.needsUpdate=true;wire.rotation.x=n*tau;last=n;
  }
 }
 function span(p,r,mat){
  const o=new T.Mesh(new T.CylinderGeometry(r,r,1,9),mat);p.add(o);o.userData.part=p.userData.part;o.name=p.name;
  const dir=new T.Vector3(),up=new T.Vector3(0,1,0);
  return (a,b)=>{dir.subVectors(b,a);o.scale.y=dir.length();o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(up,dir.normalize())}
 }
 Object.assign(Drawworks,{drumLine,span});
 Drawworks.reeve=k=>{
  if(k.site)return;
  const {make,mesh,box,group,cyl,ring,shaft,V,Y}=k;
  const wire=make('wire','Wound drilling line','Rope path','On the barrel','The takeoff traverses each layer. A larger winding radius takes in more line with each revolution.','Check for crossed wraps, crushing and visible wire damage.',[0,.58,0]);
  const wind=drumLine(wire,Y,false);
  const fast=make('fast','Fast line','Rope path','Drum to first crown sheave','The moving end takes up or pays out line. This compact view shortens the tower.','Look for wear and poor tracking at the takeoff.');
  const bank=make('crown','TC450 crown block','Rope path','Fixed upper frame','One fast-line wheel feeds six main sheaves. The lateral order is schematic.','Check frame fasteners, retainers and guarding.');
  const block=make('block','YC450 travelling block','Rope path','Moving lower frame','Six travelling sheaves give twelve supporting parts. Twelve metres of line give about one metre of travel.','Look for plate, pin and hook damage.');
  const wheels=make('wheels','Crown sheaves','Rope path','Upper axle','Grooves guide the line across the fixed bank.','Check grooves, bearings and retainers.');
  const rolling=make('rolling','Travelling sheaves','Rope path','Lower axle','Each moving wheel carries a bight of the drilling line.','Check sheave condition and lubrication.');
  const line=make('line','Twelve supporting parts','Rope path','Between the blocks','One continuous line alternates between moving and fixed sheaves.','Inspect visible rope for broken wires, wear or distortion.');
  const dead=make('dead','Deadline','Rope path','Final crown sheave to anchor','The stationary end transmits line tension to the anchor.','Inspect the termination and path.');
  const anchor=make('anchor','JZG41 deadline anchor','Rope path','Fixed at the base','Secures the stationary end of the drilling line.','Check anchorage, clamp and attachment hardware.');
  const R=.73,H=14.55,z0=4.1,L=17,Z=z0+1.38;
  const upper=group(bank,0,H,z0+.69),lower=group(block,0,0,z0+.575);
  for(const [g,w] of [[upper,1.65],[lower,1.41]]){
   cyl(g,'steel',0,0,0,.124,w+.45,'z');
   for(const s of [-1,1]){
    box(g,'navy',0,0,s*w/2,.35,1.62,.105);
    cyl(g,'gold',0,0,s*(w/2+.069),.207,.1,'z');
    box(g,'blue',s*.88,-.77,0,.12,.13,w+.22);
    box(g,'navy',0,-.77,s*w/2,1.85,.12,.14);
   }
  }
  for(const x of [-1,1]){
   box(upper,'blue',x,-.91,-.67,.15,.17,3.62);
   box(upper,'blue',x,.24,-1.32,.125,2.41,.135);
   box(upper,'blue',x,1.4,-1.32,.128,.15,1.38);
  }
  shaft(upper,'steel',.73,1.4,-1.42,.118,1.035);
  for(const x of [.544,.912])box(upper,'navy',x,1.345,-1.42,.078,.132,.96);
  box(lower,'amber',0,-.968,0,1.28,.35,1.48);
  cyl(lower,'iron',0,-1.298,0,.212,.37);
  ring(lower,'amber',0,-1.7,0,.282,.096);
  const wheelGeo=new T.LatheGeometry([[.108,-.097],[.27,-.097],[.34,-.044],[.656,-.044],[.69,-.094],[.762,-.094],[.762,-.039],[.71,-.018],[.71,.018],[.762,.039],[.762,.094],[.69,.094],[.656,.044],[.34,.044],[.27,.097],[.108,.097],[.108,-.097]].map(v=>new T.Vector2(...v)),48);
  box(upper,'blue',0,1.4,-1.86,2.15,.14,.12);
  for(const x of [.544,.912])box(upper,'navy',x,.215,-1.027,.078,2.27,.105);
  const moving=[];
  function wheel(parent,y,z,number,lead=false){
   const g=group(parent,lead?R:0,y,z);if(lead)g.rotation.y=-pi/2;
   const disk=group(g);
   mesh(disk,wheelGeo,'iron',0,0,0).rotation.x=pi/2;
   for(const s of [-1,1])box(disk,'amber',.468,0,.046*s,.298,.062,.012);
   moving.push({disk,number});
  }
  const mat=new T.MeshStandardMaterial({color:0x23364a,roughness:.39});
  function arc(p,x,y,z,lower=false,lead=false){
   const a=mesh(p,new T.TorusGeometry(R,.024,7,40,pi),mat,x,y,z);
   if(lower)a.rotation.z=pi;if(lead)a.rotation.y=-pi/2;return a
  }
  wheel(wheels,H+1.4,z0-R,12,true);arc(fast,R,H+1.4,z0-R,false,true);
  const lead=span(fast,.024,mat),runs=[],bends=[];
  for(let i=0;i<6;i++){
   const z=z0+i*.23;
   wheel(rolling,0,z,11-2*i);wheel(wheels,H,z+.23,10-2*i);
   bends.push(arc(line,0,0,z,true));arc(line,0,H,z+.23);
   runs.push([span(line,.024,mat),V(R,i?H:H+1.4,z),V(R,0,z)],[span(line,.024,mat),V(-R,H,z+.23),V(-R,0,z)]);
  }
  box(anchor,'blue',2,.14,6.38,1.57,.28,.88);box(anchor,'navy',2,.585,6.38,.711,.9,.345);
  cyl(anchor,'amber',2,.943,6.38,.46,.42,'z');
  for(const z of [6.16,6.6])cyl(anchor,'blue',2,.943,z,.491,.065,'z');
  for(let j=0;j<4;j++)ring(anchor,'wire',2,.943,6.227+.091*j,.464,.022);
  span(dead,.024,mat)(V(R,H,Z),V(1.542,.943,6.227));
  const base=winding(L).length;
  k.positionLine=n=>{
   const q=winding(n),distance=q.length-base,travel=3.04+distance/12;
   wind(n);lead(V(q.x,Y,q.radius),V(R,H+1.4,z0-2*R));
   lower.position.y=rolling.position.y=travel;
   for(const a of bends)a.position.y=travel;
   for(const [set,top,bottom] of runs){bottom.y=travel;set(top,bottom)}
   for(const {disk,number} of moving)disk.rotation.z=(number===12?-1:1)*distance*number/(12*R);
   return travel;
  };
  k.positionLine(36);
 };
})();
