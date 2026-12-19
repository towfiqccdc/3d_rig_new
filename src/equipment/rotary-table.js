// Shared fittings use metres in the local equipment frame.
const floorKit=(()=>{
 const iron=0x303b43, steel=0x939fa7, gold=0xe6a825, red=0xb63125, rubber=0x182126;
 function rod(g,a,b,r,color,n=12){
   const v=V3(b).sub(V3(a)),m=C(g,r,r,v.length(),color,...V3(a).lerp(V3(b),.5).toArray(),n,.58,.43);
   m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return m
 }
 function V3(p){return new THREE.Vector3(...p)}
 function line(g,points,r,c){
   const curve=new THREE.CatmullRomCurve3(points.map(V3));
   return add(g,new THREE.TubeGeometry(curve,Math.max(16,points.length*5),r,8,false),c,0,0,0,.28,.62)
 }
 function ring(g,x,y,z,r,t,c,axis='y'){
   const m=add(g,new THREE.TorusGeometry(r,t,8,40),c,x,y,z,.55,.4);
   if(axis==='y')m.rotation.x=Math.PI/2;if(axis==='x')m.rotation.y=Math.PI/2;return m
 }
 function pad(g,x,y,z,w,d,h=.06){
   B(g,w,h,d,iron,x,y+h/2,z,.6);
   for(const a of [-1,1])for(const b of [-1,1])C(g,.034,.034,.028,steel,x+a*(w/2-.063),y+h+.014,z+b*(d/2-.063),6,.66)
 }
 function wheel(g,x,y,z,r,c){
   ring(g,x,y,z,r,.016,c,'z');
   for(let i=0;i<3;i++){const a=i*2*Math.PI/3;rod(g,[x,y,z],[x+r*Math.cos(a),y+r*Math.sin(a),z],.011,c)}
   C(g,.034,.034,.062,steel,x,y,z,8,.7).rotation.x=Math.PI/2
 }
 return {rod,line,ring,pad,wheel,iron,steel,gold,red,rubber}
})();
const RG=G('rotary',0,0,0,D);
const pipe=C(RG,.18,.18,1,0x8a8f98,0,0,0,36,.7);
{
 const {iron,steel,gold,ring}=floorKit;
 // Sectioned steel rings leave the throat open around the moving string.
 function band(inner,outer,y,h,c,sections=1,gap=0,top=inner){
   for(let i=0;i<sections;i++){
     const arc=Math.PI*2/sections;
     const pts=[[inner,0],[outer-.009,0],[outer,.009],[outer,h-.008],[outer-.008,h],[top+.006,h],[top,h-.006],[inner,0]];
     add(RG,new THREE.LatheGeometry(pts.map(([r,v])=>new THREE.Vector2(r,v)),Math.ceil(80/sections),i*arc+gap/2,arc-gap),c,0,y,0,.64,.44)
   }
 }
 const plate=new THREE.Shape();
 plate.moveTo(-1.17,-1.25);
 for(const [x,y] of [[1.17,-1.25],[1.27,-1.15],[1.27,1.15],[1.17,1.25],[-1.17,1.25],[-1.27,1.15],[-1.27,-1.15]])plate.lineTo(x,y);
 plate.closePath();
 const bore=new THREE.Path();bore.absarc(0,0,.198,0,2*Math.PI,true);plate.holes.push(bore);
 add(RG,new THREE.ExtrudeGeometry(plate,{depth:.048,bevelEnabled:false}),0x252e34,0,0,0,.55).rotation.x=-Math.PI/2;
 for(const s of [-1,1]){
   B(RG,.11,.016,2.47,0x48545b,1.2*s,.055,0);
   for(const t of [-1,1]){
     const x=s*.991,z=t*.992;
     B(RG,.34,.026,.32,0x47535b,x,.06,z,.6);
     for(let k=-1;k<=1;k++)B(RG,.21,.012,.024,steel,x,.079,z+k*.065,.7)
   }
 }
 band(.18,1.14,.046,.048,iron);
 band(.198,1.095,.094,.029,0x63717a);
 band(.2,.953,.123,.022,0x242a2d);
 band(.2,.921,.145,.032,0x596873,1);
 band(.2,.724,.177,.023,0x252f36);
 band(.21,.695,.2,.044,0x8c9395,2,.024);
 band(.205,.525,.244,.024,iron);
 band(.203,.483,.268,.044,0xb1b8ba,4,.035,.31);
 ring(RG,0,.124,0,1.061,.009,gold);
 ring(RG,0,.178,0,.88,.009,steel);
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12,x=Math.sin(a),z=Math.cos(a);
   C(RG,.033,.033,.012,iron,x,.125,z,8,.65);
   C(RG,.021,.021,.017,steel,x,.133,z,6,.68);
   if(i%3===0){
     const block=G(null,x*.8,.18,z*.8,RG);block.rotation.y=a;
     B(block,.16,.02,.089,0x1d262e,0,0,0);
     B(block,.098,.021,.046,gold,0,.01,0);
   }
   if(i%6===3)C(RG,.045,.045,.005,0x20272b,.604*x,.245,.604*z,16)
 }
}
{
 const SG=G('slips',1.75,0,-.88,D);
 floorKit.pad(SG,0,0,0,.77,.84);
 for(const s of [-1,1])B(SG,.045,.085,.78,floorKit.gold,.35*s,.079,0);
 B(SG,.64,.06,.04,floorKit.steel,0,.085,-.39);
 B(SG,.53,.52,.59,new THREE.MeshBasicMaterial({visible:false}),0,.32,0);
 window.__slipsLater=()=>loadAsset('pipe_slips.glb',SG,{x:0,y:.062,z:0,h:.61,ry:.18})
}
