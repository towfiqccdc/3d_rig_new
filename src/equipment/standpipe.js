// World coordinates. The pump skid is in the shifted mud-system frame.
const SP=G('standpipe'),a0=new THREE.Vector3(5.4,40.5,.5),a1=new THREE.Vector3();
const hose=new THREE.Mesh(new THREE.BufferGeometry(),mat(0x22282a,.12,.79));
hose.castShadow=true;SP.add(hose);
// The Enerpal illustration supplies the valve arrangement, not installed dimensions.
// World +X is the operator side. The local header runs along world -Z.
const mudTreeLayout={spacing:2.1,level:1.14,top:2.22};
const mudFeedBend=[14.5,.9,.5-mudTreeLayout.spacing];
const mudFeedInlet=[5.4-siteLayout.mudOffsetX,.9,mudFeedBend[2]];
const hoseCurve=new THREE.CatmullRomCurve3(Array.from({length:7},()=>new THREE.Vector3()));
{
 const {rod,ring,line,pad,iron,steel,red,gold}=floorKit;
 const paint=0xae3026;
 const mast=G(null,5.4,0,.5,SP);
 const {spacing:d,level:y,top}=mudTreeLayout;
 // The right leg comes from the pump skid. The opposite leg feeds the hose.
 rod(mast,[0,.9,-d],[0,FH,-d],.115,paint,28);
 rod(mast,[0,FH+top,0],[0,40.5,0],.132,paint,28);
 for(const h of [1.15,6.6,FH+top+.18,20.5,30.5,40.1]){
   const z=h<FH?-d:0;
   C(mast,.16,.16,.14,iron,0,h,z);
   for(const side of [-1,1])C(mast,.17,.17,.039,steel,0,h+side*.07,z)
 }
 for(const h of [5,10,15,20,25,30]){
   const left=wAt(h/5)-5.4;
   const offset=h===30?-.34:0;
   B(mast,-left,.13,.145,steel,left/2,FH+h-.12,offset);
   if(offset)B(mast,.13,.13,.39,steel,0,FH+h-.12,-.17);
   rod(mast,[left,FH+h-.1,-.65],[0,FH+h-.12,offset],.045,steel);
   ring(mast,0,FH+h-.12,0,.15,.031,iron)
 }
 const g=G('mudtree',5.4,FH,.5);
 g.rotation.y=Math.PI/2;
 const black=0x252a2c,cast=0xab211b,enamel=0xd23025,stud=0x88231c;
 // Low bolted shoes and a rear saddle frame leave both cross bodies exposed.
 for(const x of [0,d]){
   pad(g,x,0,-.11,.61,.64,.063);
   B(g,.098,1.14,.096,iron,x,.625,-.32);
   B(g,.25,.21,.19,iron,x,y,-.245);
   for(const a of [-1,1])rod(g,[x+a*.24,.062,-.304],[x,.44,-.304],.031,iron);
 }
 B(g,d+.09,.078,.075,iron,d/2,.29,-.32);
 // Local Z is the stem axis. Each forged bonnet carries a three-bar handle.
 function gate(name,x,h,k,angle){
   const v=G(null,x,h,0,g);v.name=name;v.userData.mudValve=true;
   v.scale.setScalar(k);
   const face=(a,b,r,c,segments=24)=>rod(v,[0,0,a],[0,0,b],r,c,segments);
   B(v,.37,.365,.285,cast,0,0,0,.42);
   face(-.174,.18,.187,enamel);
   B(v,.436,.405,.093,cast,0,0,.17,.46);
   B(v,.41,.385,.059,enamel,0,0,.234,.44);
   for(const a of [-1,1])for(const b of [-1,1]){
     const xx=a*.151,yy=b*.139;
     add(v,new THREE.CylinderGeometry(.042,.042,.067,6),stud,xx,yy,.292,.52).rotation.x=Math.PI/2;
     faceBolt(xx,yy)
   }
   function faceBolt(xx,yy){rod(v,[xx,yy,.32],[xx,yy,.342],.023,steel)}
   face(.259,.312,.124,cast);
   face(.312,.46,.087,enamel);
   face(.454,.489,.098,stud);
   face(.49,.557,.049,steel);
   face(.536,.617,.075,enamel);
   for(let i=0;i<3;i++){
     const a=angle+i*2*Math.PI/3;
     rod(v,[0,0,.572],[.343*Math.cos(a),.343*Math.sin(a),.572],.021,enamel)
   }
   face(.617,.636,.038,stud);
   face(.636,.643,.018,steel);
 }
 function coupling(x,h,vertical=false,k=1){
   const u=G(null,x,h,0,g);
   u.scale.setScalar(k);
   if(!vertical)u.rotation.z=Math.PI/2;
   C(u,.132,.132,.192,steel,0,0,0,24,.72);
   for(const sign of [-1,1]){
     C(u,.16,.16,.058,cast,0,.083*sign,0,24,.53);
     C(u,.14,.14,.016,black,0,.049*sign,0,24,.42)
   }
 }
 rod(g,[-1.2,y,0],[d+1.2,y,0],.104,enamel,32);
 for(const x of [0,d]){
   C(g,.133,.133,top-.065,enamel,x,(top+.065)/2,0,32,.45);
   B(g,.425,.41,.375,enamel,x,y,0,.43);
   for(const side of [-1,1]){
     const cy=y+side*.636;
     coupling(x,y+side*.343,true);
     coupling(x,y+side*.924,true);
     gate(side<0?'Lower gate':'Upper gate',x,cy,1,x===0?.19:.89);
     coupling(x+side*.315,y,false,.89);
   }
   const sign=x===0?-1:1;
   gate('Service outlet',x+sign*.858,y,.64,sign*.42);
   coupling(x+sign*.65,y,false,.66);
   coupling(x+sign*1.05,y,false,.66);
   rod(g,[x+sign*1.17,y,0],[x+sign*1.229,y,0],.122,cast);
   rod(g,[x+sign*1.229,y,0],[x+sign*1.24,y,0],.085,steel);
 }
 gate('Crossover',d/2,y,1.08,Math.PI/2);
 for(const x of [d/2-.339,d/2+.339])coupling(x,y);
 // The unused upper and lower branches terminate on visible blinds.
 C(g,.148,.148,.105,cast,0,.109,0);
 C(g,.172,.172,.063,cast,d,top,0);
 C(g,.123,.123,.016,steel,d,top+.039,0);
 C(g,.137,.137,.12,paint,d,.058,0);
 C(g,.036,.036,.196,steel,d+.5,y+.15,0);
 C(g,.057,.057,.061,black,d+.5,y+.152,0);
 const dial=G(null,d+.5,y+.34,0,g);dial.scale.setScalar(.73);
 rod(dial,[0,0,-.084],[0,0,.079],.178,black,40);
 rod(dial,[0,0,.079],[0,0,.087],.155,0xf3efe1,40);
 ring(dial,0,0,.092,.16,.011,steel,'z');
 for(let i=0;i<=30;i++){
   const a=(i-15)*.15;
   const t=r=>[Math.sin(a)*r,Math.cos(a)*r,.093];
   rod(dial,t(i%5?.122:.101),t(.139),.003,i>24?red:iron,6)
 }
 rod(dial,[0,0,.102],[-.058,.094,.102],.007,red);
 rod(dial,[0,0,.09],[0,0,.11],.015,iron);
 // Gooseneck and moving end coupling on the top drive.
 line(TD,[[.18,-3.1,0],[.58,-2.84,0],[1.05,-2.94,0],[1.12,-3.1,0]],.103,steel);
 C(TD,.163,.25,.19,iron,1.12,-3.1,0);
 C(TD,.174,.174,.09,gold,1.12,-3.18,0);
 C(mast,.188,.188,.19,steel,0,40.48,0);
 line(mast,[[0,40.48,0],[-.14,40.83,0],[-.56,40.85,0],[-.78,40.48,0]],.13,paint);
 C(mast,.17,.17,.23,iron,-.78,40.42,0);
 for(const y of [40.21,40.06])C(mast,.136,.136,.052,steel,-.78,y,0);
 line(mast,[[-.78,40.15,.116],[-.52,40.13,.24],[-.16,40.24,.19],[0,40.41,.13]],.015,iron);
 line(TD,[[1.12,-3.25,.1],[.84,-3.41,.18],[.63,-3.08,.13],[.58,-2.85,.1]],.014,iron);
 a0.set(4.62,40.32,.5);
}
// The service loop hangs lower as the top drive descends. Match a constant
// hose length with a rounded bight and vertical tails at both couplings.
function followRotaryHose(height){
 if(hose.userData.height===height)return;
 hose.userData.height=height;
 a1.set(1.12,FH+height-4,0);
 const p=hoseCurve.points;
 p[0].copy(a0);p[1].copy(a0);p[1].y-=.45;
 p[6].copy(a1);p[5].copy(a1);p[5].y-=.42;
 let low=a1.y-13,high=a1.y-.47;
 const q=new THREE.Vector3(),last=new THREE.Vector3();
 for(let i=0;i<12;i++){
   const y=(low+high)/2;
   // Let the curve straighten as the travelling block reaches its low point.
   const bend=cl((a1.y-y-.46)/1.65,0,1);
   p[2].set(4.46,y+1.52+(1-bend)*6,.73);
   p[3].set(2.91,y+(1-bend)*2.7,.84);
   p[4].set(1.38,y+1.44*bend,.41);
   let len=0;
   last.copy(p[0]);
   for(let j=1;j<=36;j++){
     hoseCurve.getPoint(j/36,q);len+=q.distanceTo(last);last.copy(q)
   }
   if(len>24)low=y;else high=y
 }
 hoseCurve.updateArcLengths();
 hose.geometry.dispose();
 hose.geometry=new THREE.TubeGeometry(hoseCurve,56,.117,10,false)
}
