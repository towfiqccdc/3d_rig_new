// TC450 envelope, long side along Z. The fast wheel sits above the main bank.
const SX=[-.50,-.27,-.04,.19,.42,.65],crownY=46.22,ropeR=.73;
const CR=G('crown',0,45,0,D),cr=rigColors.red,cd=0xa11616;
{
 const yellow=rigColors.yellow,shaft=0x333e48,rope=0x20252b,deck=0x66717c;
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);
 const wheel=new THREE.LatheGeometry([[.125,-.09],[.24,-.09],[.28,-.032],[.62,-.032],[.68,-.085],[.762,-.085],[.762,-.04],[.706,-.024],[.706,.024],[.762,.04],[.762,.085],[.68,.085],[.62,.032],[.28,.032],[.24,.09],[.125,.09],[.125,-.09]].map(a=>new THREE.Vector2(...a)),48);
 const wrap=new THREE.TorusGeometry(ropeR,.026,6,48,Math.PI);
 function sheave(x,y,z,fast=false){
   const g=G(null,x,y,z,CR);if(fast)g.rotation.y=Math.PI/2;
   add(g,wheel,cr,0,0,0,.45,.47).rotation.x=Math.PI/2;
   C(g,.145,.145,.204,shaft,0,0,0,24,.7).rotation.x=Math.PI/2;
   add(g,wrap,rope,0,0,0);
 }
 // Perimeter beams bear directly on the chord caps. The center stays open for the lines.
 for(const s of [-1,1]){
   B(CR,.24,.26,2.94,cd,s*1.1,.13,0);
   B(CR,2.88,.235,.21,cr,0,.145,s*1.1);
   B(CR,.57,.07,3.068,deck,s*1.168,.297,0);
   B(CR,1.766,.07,.49,deck,0,.297,s*1.289);
   for(let i=-14;i<=14;i++)B(CR,.54,.012,.025,bm,s*1.168,.336,i*.102);
   for(let i=-8;i<=8;i++)B(CR,.024,.012,.45,bm,i*.1,.336,s*1.29);
   for(const h of [.415,.88,1.41]){
     const t=h===.415?.16:.05;
     if(s>0)B(CR,.047,t,3.01,yellow,s*1.425,h,0);
     else{
       B(CR,.047,t,1.575,yellow,-1.425,h,-.7175);
       B(CR,.047,t,.595,yellow,-1.425,h,1.2075);
     }
     B(CR,2.85,t,.047,yellow,0,h,s*1.505);
   }
   for(const z of (s<0?[-1.505,.07,.91,1.505]:[-1.505,0,1.505]))B(CR,.055,1.1,.055,yellow,s*1.425,.88,z);
   B(CR,.055,1.1,.055,yellow,0,.88,s*1.505);
   // Suspended timber buffers with steel retaining straps.
   B(CR,.24,.19,1.79,0xa47245,s*.43,.106,0);
   for(const z of [-.84,.84]){
     B(CR,.29,.24,.062,shaft,s*.43,.12,z);
     B(CR,.1,.17,.26,cd,s*.43,.231,z*1.1);
   }
 }
 const cy=crownY-45;
 SX.forEach(z=>sheave(0,cy,z));
 C(CR,.12,.12,2.37,shaft,0,cy,0,32,.65).rotation.x=Math.PI/2;
 for(const z of [-.94,.94]){
   B(CR,1.44,.14,.21,cd,0,.33,z);
   B(CR,.48,.86,.15,cr,0,.79,z);
   for(const s of [-1,1])strut(v(.63*s,.38,z),v(.15*s,cy,z),.067,cr,CR);
   C(CR,.265,.265,.25,cd,0,cy,z,32).rotation.x=Math.PI/2;
   C(CR,.192,.192,.09,shaft,0,cy,z*1.16,24).rotation.x=Math.PI/2;
   for(let i=0;i<8;i++)C(CR,.026,.026,.04,dm,.222*Math.cos(i*Math.PI/4),cy+.222*Math.sin(i*Math.PI/4),z*1.14,8).rotation.x=Math.PI/2;
 }
 sheave(ropeR,2.814,-.77,true);
 for(const x of [.51,.95]){
   B(CR,.103,1.15,.14,cr,x,2.26,-1.23);
   strut(v(x,.37,-1.23),v(x,1.72,-1.23),.079,cd,CR);
   strut(v(x,1.74,-1.23),v(x,2.814,-.77),.065,cr,CR);
   B(CR,.12,.16,.59,cr,x,2.814,-.995);
   C(CR,.168,.168,.16,cd,x,2.814,-.77,20).rotation.z=Math.PI/2;
 }
 C(CR,.09,.09,.68,shaft,ropeR,2.814,-.77,20).rotation.z=Math.PI/2;
 strut(v(ropeR,cy,-.04),v(ropeR,2.814,-.04),.026,rope,CR);
 // Maintenance jib, trolley, pendant and open hook.
 C(CR,.12,.12,3.15,cr,-1.19,1.905,1.22,24);
 for(const y of [.42,2.73,3.21])C(CR,.162,.162,.12,shaft,-1.19,y,1.22,24);
 B(CR,2.37,.15,.14,yellow,-.15,3.15,1.22);
 strut(v(-1.19,2.31,1.22),v(-.34,3.13,1.22),.049,yellow,CR);
 B(CR,.24,.22,.22,shaft,.83,3.09,1.22);
 C(CR,.016,.016,.69,rope,.83,2.64,1.22,8);
 add(CR,new THREE.TorusGeometry(.086,.023,6,18,4.7),yellow,.83,2.22,1.22).rotation.z=1.57;
}

// Hinged gate over the step from the left ladder, shown shut.
for(const h of [.91,1.37]){
 B(CR,.046,.045,.78,rigColors.yellow,-1.397,h,.49);
 C(CR,.043,.043,.115,cd,-1.41,h,.09,12);
}
B(CR,.045,.49,.045,rigColors.yellow,-1.397,1.14,.86);
