// Common separator for the walkthrough and the standalone study. Dimensions in scene metres.
window.makePoorBoy=function(T,study=false){
 const root=new T.Group(),parts={},covers=[],skins=[],pipes=[],v=(x,y,z=0)=>new T.Vector3(x,y,z);
 const red=0xcf2524,edge=0xa01c19,steel=0x87949d,iron=0x303942,yellow=0xffc300;
 const palette=new Map();
 function group(key,offset){
   const g=new T.Group();g.userData.part=key;g.name=key;g.userData.offset=offset;
   root.add(g);parts[key]=g;return g
 }
 function mesh(g,geo,c,x=0,y=0,z=0){
   if(!palette.has(c))palette.set(c,new T.MeshStandardMaterial({color:c,metalness:c===steel?.66:.28,roughness:.42,side:T.DoubleSide}));
   const m=new T.Mesh(geo,palette.get(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m
 }
 const box=(g,w,h,d,c,x,y,z)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z);
 function cyl(g,r,h,c,x,y,z,axis='y',n=32){
   const m=mesh(g,new T.CylinderGeometry(r,r,h,n),c,x,y,z);
   if(axis==='z')m.rotation.x=Math.PI/2;
   if(axis==='x')m.rotation.z=Math.PI/2;
   return m
 }
 function brace(g,a,b,w,c){
   const d=b.clone().sub(a),m=box(g,w,d.length(),w,c,0,0,0);
   m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(v(0,1),d.normalize());return m
 }
 // Precompute the rear half for a true longitudinal section of each pipe.
 function section(m){
   const geom=m.geometry,full=geom.index,pos=geom.attributes.position,indices=[];
   for(let i=0;i<full.count;i+=3){
     const a=full.getX(i),b=full.getX(i+1),c=full.getX(i+2);
     if(pos.getZ(a)+pos.getZ(b)+pos.getZ(c)<=0)indices.push(a,b,c)
   }
   pipes.push({geom,full,back:new T.Uint16BufferAttribute(indices,1)})
 }
 function tube(g,coords,r,c,flow=false){
   const path=new T.CatmullRomCurve3(coords.map(q=>v(...q)));
   const m=mesh(g,new T.TubeGeometry(path,Math.max(18,coords.length*6),r,20,false),c);
   if(flow&&study)section(m)
   return path
 }
 const base=group('frame',v(0,-.85)),shell=group('body',v(0,0,-.52)),cap=group('head',v(0,.88)),
       inlet=group('inlet',v(-1.14,0)),vent=group('vent',v(0,1.57)),out=group('return',v(.98,-.36)),
       plates=group('baffles',v(-1.68,0,.65)),ports=group('ports',v(.8,0,1.04));
 for(const s of [-1,1]){
   box(base,1.98,.13,.126,edge,0,.105,s*.92);
   box(base,.123,.13,1.71,edge,s*.924,.105,0);
   box(base,1.57,.128,.114,red,0,1.62,s*.64);
   box(base,.114,.128,1.2,red,s*.714,1.62,0);
   for(const t of [-1,1]){
     brace(base,v(s*.92,.15,t*.92),v(s*.59,1.75,t*.59),.112,red);
     brace(base,v(s*.88,.18,t*.9),v(s*.15,1.57,t*.64),.058,edge);
     box(base,.24,.052,.24,iron,s*.928,.028,t*.917);
     cyl(base,.036,.044,steel,s*.88,.187,t*.91,'y',6)
   }
 }
 // Two half shells let the study lift away only the facing half.
 function lathe(g,profile,c){
   for(let i=0;i<2;i++){
     const m=mesh(g,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),32,Math.PI*(i+.5),Math.PI),c);
     if(i===1)covers.push(m);else skins.push(m)
   }
 }
 function lip(g,r,h,w,c){
   lathe(g,[[r-.04,h-w/2],[r,h-w/2],[r,h+w/2],[r-.04,h+w/2],[r-.04,h-w/2]],c)
 }
 lathe(shell,[[.18,.83],[.35,.92],[.68,1.13],[.795,1.3],[.84,1.57],[.84,6.38],[.805,6.38],[.805,1.57],[.76,1.32],[.65,1.17],[.18,.88]],red);
 lathe(cap,[[.84,6.38],[.837,6.49],[.77,6.62],[.64,6.73],[.43,6.81],[.17,6.86],[.17,6.81],[.41,6.775],[.735,6.585],[.8,6.45],[.8,6.38]],red);
 for(const h of [1.61,3.46,5.21])lip(shell,.854,h,.025,edge);
 lip(shell,.92,6.336,.076,edge);lip(cap,.92,6.429,.078,red);lip(shell,.897,6.382,.014,iron);
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12,x=.877*Math.cos(a),z=.877*Math.sin(a);
   const b=cyl(cap,.032,.059,iron,x,6.489,z,'y',6);
   const pin=cyl(shell,.029,.045,steel,x,6.279,z,'y',6);
   if(z>0)covers.push(b,pin)
 }
 for(const s of [-1,1]){
   const lug=mesh(cap,new T.TorusGeometry(.084,.029,10,24),red,s*.584,6.773,0);
   box(cap,.21,.068,.082,edge,lug.position.x,6.716,0)
 }
 // Front inspection covers, sight port and instrument fitting.
 for(const [h,r] of [[2.14,.204],[4.27,.163]]){
   const cover=new T.Group();ports.add(cover);covers.push(cover);
   cyl(cover,r,.215,edge,0,h,.886,'z');
   cyl(cover,r+.035,.062,red,0,h,.994,'z');
   cyl(cover,r-.036,.018,h>3?0x203e47:iron,0,h,1.028,'z');
   for(let j=0;j<8;j++)cyl(cover,.015,.03,steel,r*Math.cos(j*Math.PI/4),h+r*Math.sin(j*Math.PI/4),1.033,'z',6)
 }
 const instrument=new T.Group();ports.add(instrument);covers.push(instrument);
 tube(instrument,[[-.48,6.04,.66],[-.63,6.04,.82],[-.65,6.3,.84]],.036,steel);
 cyl(instrument,.06,.12,iron,-.65,6.186,.84);
 cyl(instrument,.136,.086,iron,-.65,6.394,.84,'z');
 cyl(instrument,.115,.012,0xf2f0df,-.65,6.394,.89,'z');
 brace(instrument,v(-.65,6.394,.9),v(-.698,6.457,.9),.012,iron);
 for(let i=-5;i<=5;i++)cyl(instrument,.007,.012,iron,-.65+.093*Math.sin(i*.45),6.394+.093*Math.cos(i*.45),.901,'z',8);
 // Upper feed, dished bottom and liquid seal. The site return continues to the header box.
 const feed=tube(inlet,[[study?-2.1:-1.3,5.95,0],[-.94,5.95,0],[-.65,5.95,0]],.128,red,true);
 const drainCoords=[[0,.88,0],[0,.58,0],[.2,.48,0],[1.04,.48,0],[1.25,.65,0],[1.25,1,0],[1.25,3.29,0],[1.25,3.54,study?0:-.25]];
 if(study)drainCoords.push([1.48,3.61,0],[2.16,3.61,0]);
 const drain=tube(out,drainCoords,.117,edge,true);
 const gasCoords=[[0,6.815,0],[0,7.04,0],[.09,7.26,0],[.3,7.34,0],[.925,7.34,0],[1.13,7.24,0],[1.2,7.03,0],[1.2,6.69,0]];
 if(!study)vent.rotation.y=-Math.PI/2;
 const gas=tube(vent,gasCoords,.147,yellow,true);
 function flange(g,x,y,r,c,axis){
   const f=new T.Group();g.add(f);f.position.set(x,y,0);if(axis==='x')f.rotation.z=-Math.PI/2;
   for(const t of [-1,1]){
     const a=cyl(f,r,.048,c,0,t*.031,0);
     if(study)section(a)
   }
   for(let i=0;i<8;i++){
     const bolt=cyl(f,.018,.146,iron,(r-.033)*Math.cos(i*Math.PI/4),0,(r-.033)*Math.sin(i*Math.PI/4),'y',6);
     if(bolt.position.z>.001)bolt.userData.frontStud=true
   }
 }
 flange(vent,0,6.94,.235,yellow);flange(vent,1.2,6.78,.212,yellow);
 flange(inlet,-1.058,5.95,.205,red,'x');flange(out,1.25,1.14,.187,red);
 flange(out,.49,.48,.176,red,'x');
 // Alternating plates leave a spill gap on opposite sides.
 const levels=[5.57,5.08,4.59,4.10];
 if(study)levels.forEach((h,i)=>{
   const s=i%2?-1:1;
   const plate=box(plates,1.16,.046,.73,steel,-s*.128,h,0);
   plate.rotation.z=-s*.17;
   box(plates,.085,.11,.72,iron,-s*.702,h+.045,0);
 });
 // Blanked side connection and cover hardware.
 cyl(shell,.068,.62,red,1.125,5.69,-.08,'x');
 cyl(shell,.115,.048,edge,1.45,5.69,-.08,'x');
 cyl(shell,.082,.023,iron,1.478,5.69,-.08,'x');
 for(const s of [-1,1]){
   cyl(shell,.022,.058,steel,1.456,5.69+s*.092,-.08,'x',8);
   box(base,.21,.23,.085,red,s*.57,1.75,.625);
   cyl(base,.035,.054,iron,s*.57,1.75,.679,'z',6)
 }
 const studs=[];root.traverse(o=>{if(o.userData.frontStud)studs.push(o)});
 function pose(cut,amount){
   covers.forEach(m=>m.visible=!cut);
   const sectioned=cut&&amount<.01;
   pipes.forEach(p=>p.geom.setIndex(sectioned?p.back:p.full));
   studs.forEach(m=>m.visible=!sectioned);
   if(amount>.01)ports.children.forEach(o=>o.visible=true);
   for(const g of Object.values(parts))g.position.copy(g.userData.offset).multiplyScalar(amount)
 }
 return {root,parts,pose,levels,feed,drain,gas};
};
