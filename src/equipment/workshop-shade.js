// The bench centre is the local origin. +X faces the yard, +Z faces Workshop 1.
function buildWorkshopShade(){
 const [cx,az]=siteLayout.workshopA,cz=az-9.5;
 const g=G('workshopb',cx,.2,cz),V=(...a)=>new THREE.Vector3(...a);
 const blue=0x204b70,steel=0x657586,dark=0x29343f,zinc=0xb2bec5,amber=0xffbd27;
 const box=(w,h,d,c,x,y,z)=>B(g,w,h,d,c,x,y,z,.48,.49);
 const beam=(a,b,width,height,c)=>{
  const delta=b.clone().sub(a),m=a.clone().lerp(b,.5);
  const o=box(width,height,delta.length(),c,m.x,m.y,m.z);
  o.quaternion.setFromUnitVectors(V(0,0,1),delta.normalize());
 };
 function panel(label,w,h,x,y,z,yaw,color='#153550',floor=false){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=Math.round(768*h/w);
  const ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,768,canvas.height);
  ctx.fillStyle='#ffffff';ctx.font='bold '+Math.floor(canvas.height*.6)+'px Arial';
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,384,canvas.height*.52,722);
  const tex=new THREE.CanvasTexture(canvas);tex.anisotropy=8;
  const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));
  o.position.set(x,y,z);o.rotation.order='YXZ';o.rotation.y=yaw;if(floor)o.rotation.x=-Math.PI/2;
  o.userData.nocol=true;g.add(o);
 }
 // Low edge at the back, high fascia toward the yard. The flashing meets the end wall.
 const pitch=.065,roofY=x=>3.17+x*pitch;
 box(5,.09,8,0xb3afa5,0,-.005,1);
 for(const z of [-2.84,1.52,4.83]){
  for(const s of [-1,1]){
   const x=s*2.34,h=roofY(x)-.18;
   box(.34,.055,.34,dark,x,.066,z);
   box(.135,h,.135,blue,x,h/2,z);
   for(const i of [-.12,.12])for(const j of [-.12,.12])C(g,.022,.022,.035,zinc,x+i,.106,z+j,8);
   beam(V(x,h-.63,z),V(x-s*.6,h-s*.04,z),.085,.095,blue);
  }
  box(5.15,.17,.11,blue,0,3.06,z).rotation.z=Math.atan(pitch);
 }
 for(let i=-2;i<=2;i++)box(.08,.09,8.12,steel,i*1.2,roofY(i*1.2),.95);
 box(5.38,.045,8.22,0x8199ad,0,3.235,.91).rotation.z=Math.atan(pitch);
 for(let i=0;i<36;i++)box(5.38,.035,.043,zinc,0,3.27,-3.14+i*.23).rotation.z=Math.atan(pitch);
 for(const s of [-1,1])box(.08,.17,8.24,blue,s*2.67,roofY(s*2.67),.91);
 box(5.32,.16,.1,steel,0,3.2,4.975).rotation.z=Math.atan(pitch);
 box(.09,.43,3.65,blue,2.53,2.94,.45);
 panel('WELDING  /  GAS CUTTING',3.54,.36,2.58,2.94,.45,Math.PI/2);
 // Steel bench, 2.4 x 1.2 m including the removable cutting grate.
 const table=G(null,0,.04,0,g);table.name='Welding and cutting table';
 const tb=(w,h,d,c,x,y,z)=>B(table,w,h,d,c,x,y,z,.58,.44);
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   tb(.08,.88,.08,dark,s*1.12,.44,t*.52);
   tb(.15,.025,.15,steel,s*1.12,.014,t*.52);
  }
  tb(2.4,.11,.06,steel,0,.81,s*.57);
  tb(.06,.11,1.08,steel,s*1.17,.81,0);
  tb(.06,.06,1.06,blue,s*1.12,.22,0);
 }
 tb(2.26,.07,.06,blue,0,.22,-.52);
 tb(1.46,.06,1.2,0x737e85,-.47,.89,0);
 for(let i=0;i<12;i++)tb(.022,.09,1.08,steel,.295+i*.077,.875,0);
 tb(.86,.04,1.02,dark,.72,.66,0);
 tb(.66,.035,.38,0x424b52,-.17,.94,.14);
 tb(.6,.16,.025,0x596773,-.17,1.035,.15);
 // Vice with steel jaws and tommy bar.
 tb(.33,.09,.22,blue,-.93,.965,.34);
 for(const x of [-1.04,-.85]){tb(.09,.18,.19,blue,x,1.06,.34);tb(.09,.04,.2,zinc,x,1.16,.34)}
 strut(V(-1.18,1.04,.34),V(-.75,1.04,.34),.024,zinc,table);
 strut(V(-.76,.936,.34),V(-.76,1.16,.34),.013,zinc,table);
 // Idle torch with paired tubes and angled tip, no connected gas supply.
 const rod=(a,b,r,c)=>strut(V(...a),V(...b),r,c,table);
 rod([-.78,.96,-.35],[-.46,.96,-.35],.042,dark);
 for(const dz of [-.022,.022])rod([-.47,.96,-.35+dz],[.15,.96,-.35+dz],.014,0xc7954d);
 rod([.14,.96,-.35],[.24,.98,-.29],.032,0xb77847);
 rod([-.35,.98,-.35],[-.6,1.03,-.35],.012,zinc);
 for(const s of [-1,1])C(table,.025,.025,.04,s<0?0xb92b1f:0x16845e,-.47,1,-.35+s*.035,12);
 // Welding power source, face vents, dial and stowed electrode lead.
 box(.62,.46,.46,0xce4625,-1.72,.33,.72);
 box(.025,.4,.42,dark,-1.4,.33,.72);
 box(.27,.045,.065,dark,-1.72,.583,.72);
 for(let i=0;i<5;i++)box(.03,.014,.2,zinc,-1.38,.22+i*.043,.8);
 C(g,.052,.052,.043,zinc,-1.365,.4,.59,20).rotation.z=Math.PI/2;
 const cable=new THREE.CatmullRomCurve3([V(-1.37,.21,.6),V(-1.29,.095,.8),V(-.98,.12,.93),V(-.69,.59,.82),V(-.53,.965,.55)]);
 add(g,new THREE.TubeGeometry(cable,24,.018,8,false),0x191d20,0,0,0);
 strut(V(-.53,.969,.55),V(-.21,.969,.55),.032,dark,g);
 // Fixed spark screen on the storage side.
 box(4.32,2.28,.06,0x465762,0,1.18,-1.88);
 for(const x of [-2.16,0,2.16])box(.065,2.32,.08,dark,x,1.2,-1.88);
 box(4.4,.065,.08,amber,0,2.35,-1.88);
 // Nearest corners determine the two true horizontal clearance dimensions.
 const gap=5,reach=6,inner=gap/2,front=-.6-Math.sqrt(reach**2-(inner-1.2)**2);
 const center=front-.7;
 buildWorkshopCage(g,'oxygen',-inner-1.1,center);
 buildWorkshopCage(g,'acetylene',inner+1.1,center);
 const divider=box(.16,2.5,2.3,0xaaa69c,0,1.25,center);divider.name='Storage divider';
 box(.2,.06,2.34,steel,0,2.51,center);
 function measure(x1,z1,x2,z2){
  const len=Math.hypot(x2-x1,z2-z1),yaw=Math.atan2(z1-z2,x2-x1);
  const m=G(null,(x1+x2)/2,.062,(z1+z2)/2,g);m.rotation.y=yaw;m.userData.nocol=true;
  m.name='Clearance '+len.toFixed(1)+' m';m.userData.metres=len;
  const ink=new THREE.MeshBasicMaterial({color:amber});
  B(m,len-.32,.009,.056,ink,0,0,0);
  for(const s of [-1,1]){
   const arrow=C(m,0,.16,.34,ink,s*(len/2-.17),0,0,12);
   arrow.rotation.z=-s*Math.PI/2;arrow.scale.z=1;arrow.scale.x=.04;
  }
  panel(len.toFixed(0)+' m',1.02,.46,m.position.x,.077,m.position.z,Math.PI/2,'#172c40',true);
 }
 for(const s of [-1,1])measure(s*1.2,-.6,s*inner,front);
 const dz=front+1.05;
 measure(-inner,dz,inner,dz);
 for(const s of [-1,1]){const line=box(.032,.008,1.14,amber,s*inner,.059,front+.57);line.userData.nocol=true}
}
