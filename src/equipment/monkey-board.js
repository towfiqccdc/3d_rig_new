// ===== MONKEY BOARD (racking board / fingerboard), rebuilt from the PetroMind reference photos =====
// It is NOT a floor: it is a white box-beam frame bolted to the two front mast legs, with a narrow grated gangway down the middle, a front walkway,
// narrow side walkways, and on each side of the gangway an OPEN finger rack (yellow fingers).
// Stands pass up through the open rack between the fingers; nothing (deck, beam or brace) sits under the finger racks, so the pipe path is clear.
// All supports are outside the pipe corridor (stands at x 2.2..3.4, z 3.6..6.5): side diagonals and outriggers to the legs, knee braces under the gangway.
const MBY=27.2; // deck height above the rig floor (m): the fingers meet the stands about 0.9 m below the box tool joints
// Shared rail centreline in floor coordinates, ending at the existing crown gate.
const ladderTop=45.332, ladderX=y=>-4.98+3.4*y/ladderTop, ladderZ=y=>1.64-1.15*y/ladderTop;
const ladderFoot=ladderX(0)-.96, ladderExit=ladderX(MBY)-.44;

{
const MB=G('monkey',0,MBY,0,D),WH=0xe6eaee,YF=0xf5c518,OR=0xe8590c,DG=0x2f353c,BH=1.524,GH=1.07,ZC=5.05,XO=4.4,XS=4.4,XG=.6,XL=1.7; // XO rack outer frame, XS board edge, XG gangway edge, XL finger tips
const LW=wAt(MBY/5),seat=wAt(26.5/5),knee=wAt((MBY-4.3)/5); // front mast legs sit at x=+-LW, z=+LW at this height
const pm=new THREE.MeshStandardMaterial({color:0xcbd5e1,transparent:true,opacity:.3,side:2,roughness:.6});
let gt=null;{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext&&c.getContext('2d');
if(q){q.fillStyle='#1f242a';q.fillRect(0,0,64,64);q.fillStyle='#8a94a0';for(let i=0;i<64;i+=8)q.fillRect(i,0,3,64);q.fillStyle='#5b646f';for(let i=0;i<64;i+=32)q.fillRect(0,i,64,3);gt=new THREE.CanvasTexture(c);gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.anisotropy=4}}
const grat=(w,d,x,z)=>{let m;if(gt){const t=gt.clone();t.needsUpdate=true;t.repeat.set(w/.5,d/.5);m=new THREE.MeshStandardMaterial({map:t,roughness:.55,metalness:.5})}else m=mat(0x59616b,.6,.6);return B(MB,w,.05,d,m,x,-.015,z)};
const bmX=(x0,x1,z,y=-.14,h=.26,t=.14)=>B(MB,x1-x0,h,t,WH,(x0+x1)/2,y,z,.35,.45),bmZ=(z0,z1,x,y=-.14,h=.26,t=.14)=>B(MB,t,h,z1-z0,WH,x,y,(z0+z1)/2,.35,.45);
// frame: front/back edge beams, rack front and back beams, board edge beams, rack outer frame, gangway beams, leg seats bolted to the front mast legs
bmX(-XS,XS,7.8);bmX(-XG-.1,XG+.1,2.2);bmX(-XS,XS,6.7,-.16,.22,.12);bmX(-XS,-XL,3.4,-.16,.22,.12);bmX(-XG,XG,3.4,-.16,.22,.12);bmX(XL,XS,3.4,-.16,.22,.12);
[-1,1].forEach(s=>{bmZ(3.4,7.8,s*XS);bmZ(2.2,7.8,s*XG,-.16,.22,.12);bmZ(2.2,3.43,s*LW,-.3,.3,.2);
 B(MB,.56,.23,.55,DG,s*seat,26.5-MBY,seat);
 B(MB,.26,.3,.3,WH,s*seat,-.47,seat);
 bmX(Math.min(s*seat,s*XS),Math.max(s*seat,s*XS),seat,-.32,.24,.19);
 bmZ(seat,3.4,s*XS,-.28);
 B(MB,.2,.05,3.1,DG,s*XO,.02,ZC,.6,.5)});
// walkways only where people walk: back strip, front walkway, gangway, narrow side walkways, plates inside the mast
grat(2*XS,1.1,0,7.25);grat(2*XG,5.6,0,5.0); // ONLY the front walkway and the central gangway are walkable
// OPEN finger racks: 13 yellow fingers per side from the outer frame to orange-capped tips, no latch bar or tabs
const fz=j=>ZC+(j-6)*.24;
[-1,1].forEach(s=>{for(let j=0;j<=12;j++){const z=fz(j);B(MB,XO-XL,.1,.04,YF,s*(XO+XL)/2,.06,z,.3,.5);B(MB,.1,.1,.05,OR,s*XL,.06,z,.3,.5);B(MB,.14,.05,.07,DG,s*(XO-.1),.13,z,.6,.5)}


// rear guide-sheave block on the rack back beam
B(MB,.9,.24,.34,WH,s*2.15,.1,3.55,.35,.45);[-.25,.25].forEach(u=>{C(MB,.12,.12,.05,DG,s*2.15+u,.3,3.55,14,.6).rotation.x=Math.PI/2;B(MB,.04,.2,.12,rigColors.steel,s*2.15+u,.2,3.55)})});
// 5 ft handrails and toe boards on the board boundary; 3.5 ft caged rails along the gangway so the derrickman can reach the latches; clear panels on the inner mast side
const gd=(x,z,w,d,pn,h=BH)=>{[h,h*.5].forEach(y=>B(MB,w,.06,d,rl,x,y,z));B(MB,w,.15,d,rl,x,.12,z);if(pn)B(MB,w,h,d,pm,x,h/2,z)};
const mpost=(x,z,h=BH)=>B(MB,.07,h,.07,rl,x,h/2,z);
[-1,1].forEach(s=>{if(s<0){gd(-XS,5.0,.06,3.2,0);[3.4,4.5,5.6,6.6].forEach(z=>mpost(-XS,z))}else{gd(s*XS,5.6,.06,4.4,0);[3.4,4.5,5.6,6.7,7.8].forEach(z=>mpost(s*XS,z))} // 5 ft boundary rail on the outer edge of each rack
}); // outer boundary rail only: no back rail and no rails along the gangway, so stands can be swung out of the fingers into the open gap
gd(0,7.8,2*XS,.06,0);[-4.4,-2.95,-1.45,0,1.45,2.95,4.4].forEach(x=>mpost(x,7.8));
// supports, all clear of the pipe corridor: side diagonal + post + outrigger to each front leg, knee braces under the gangway beams
[-1,1].forEach(s=>{const P=(x,y,z)=>new THREE.Vector3(s*x,y,z);
strut(P(XS,-.3,7.6),P(XS,-4.3,3.55),.055,WH,MB);B(MB,.14,4,.14,WH,s*XS,-2.3,3.55,.35,.45);strut(P(knee,-4.3,knee),P(XS,-4.3,3.55),.07,WH,MB);
strut(P(XG,-.24,7.5),P(XG,-1.9,2.9),.05,WH,MB);
strut(P(XG,-1.9,2.9),P(knee,-4.3,knee),.06,WH,MB);
strut(P(XG,-1.9,2.9),P(XG,-.18,2.9),.05,WH,MB);
// outboard derrickman tool locker on the side rail
B(MB,.4,.7,.9,YF,s*(XS+.25),.45,4.4,.3,.5)});
// Left side-step landing. Keep the rack openings clear and the escape post on its existing deck.
{
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);
 const edge=ladderZ(MBY)+.44,back=2.44,inner=-2.78;
 grat(1.6,7.8-edge,-5.2,(edge+7.8)/2);
 grat(inner+XS,back-edge,(inner-XS)/2,(edge+back)/2);
 for(const z of [edge,back,4.4,6.6,7.8])bmX(-6,z<=back?inner:-XS,z);
 bmZ(edge,7.8,-6);bmZ(edge,3.4,-XS);bmZ(edge,back,inner);
 for(const z of [edge,back]){
   strut(v(-6,-.22,z),v(-knee,-4.3,knee),.064,WH,MB);
   strut(v(inner,-.18,z),v(-wAt(5),25-MBY,z),.05,WH,MB);
 }
 for(const z of [4.4,6.6])strut(v(-6,-.22,z),v(-XS,-4.3,3.55),.062,WH,MB);
 const fenceX=(a,b,z)=>{gd((a+b)/2,z,b-a,.06,0);mpost(a,z);mpost(b,z)};
 fenceX(-6,-3.92,edge);fenceX(-XS,inner,back);fenceX(-6,-XS,7.8);
 gd(inner,(edge+back)/2,.06,back-edge,0);mpost(inner,edge);
 gd(-XS,(back+3.4)/2,.06,3.4-back,0);
 gd(-6,(edge+7.8)/2,.06,7.8-edge,0);
 for(const z of [3,4.6,6.2])mpost(-6,z);

 // Rails, mounting channels and cage share the taper. Each rung stays horizontal.
 const L=G('ladder',0,0,0,D),at=(y,x=0,z=0)=>v(ladderX(y)+x,y,ladderZ(y)+z);
 function member(a,b,w,d,m){
   const axis=b.clone().sub(a),o=B(L,w,axis.length(),d,m);
   o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize());
 }
 const bolt=(x,y,z)=>{C(L,.026,.026,.035,DG,x,y,z,6,.6).rotation.x=Math.PI/2};
 for(const side of [-1,1]){
   const z=side*.24;
   member(at(0,0,z),at(ladderTop,0,z),.078,.052,rigColors.steel);
   // Continuous backing channels bear on the horizontal panel members every five metres.
   member(at(0,.36,z),at(44.95,.36,z),.105,.09,bm);
   B(L,.62,.045,.18,bm,ladderX(0)+.18,.025,ladderZ(0)+z);
   for(let y=2.4;y<45;y+=2.5){
     const x=ladderX(y),rz=ladderZ(y)+z;
     B(L,.36,.095,.078,dm,x+.18,y,rz);
     for(const dx of [0,.36]){
       B(L,.13,.27,.026,WH,x+dx,y,rz+side*.052);
       for(const dy of [-.083,.083])bolt(x+dx,y+dy,rz+side*.076);
     }
   }
   strut(at(ladderTop,0,z),v(-1.425,46.41,.49+side*.42),.031,rl,L);
 }
 for(let i=1;i<=146;i++){
   const y=i*ladderTop/146;
   B(L,.042,.036,.48,WH,ladderX(y),y,ladderZ(y));
 }
 strut(at(0,-.05,.18),at(ladderTop,-.05,.18),.013,DG,L);
 const hoop=new THREE.TorusGeometry(.46,.019,6,22,Math.PI);
 hoop.rotateX(-Math.PI/2);hoop.rotateY(Math.PI/2);
 // Break the cage only at the floor entry and the board side exit.
 for(const [lo,hi] of [[2.6,MBY-.34],[MBY+2.9,ladderTop-.37]]){
   const n=Math.ceil((hi-lo)/1.1);
   for(let i=0;i<=n;i++){
     const y=lo+(hi-lo)*i/n;
     add(L,hoop,rl,ladderX(y)-.26,y,ladderZ(y));
     for(const side of [-1,1])strut(at(y,-.26,side*.46),at(y,0,side*.24),.019,rl,L);
   }
   for(let i=0;i<=4;i++){
     const a=i*Math.PI/4,x=-.26-.46*Math.sin(a),z=.46*Math.cos(a);
     member(at(lo,x,z),at(hi,x,z),.033,.033,rl);
   }
 }
}
// emergency escape post + trolley (front left); the line runs to an anchor at the left edge of the pad, above a sand landing pit
{const EG=G('escapeline',0,0,0,MB),V3=(x,y,z)=>new THREE.Vector3(x,y,z),BK=0x15171a,SCm=rigColors.steel,GY=rigColors.frameSteel,OG=0xe8590c,PX=-5.4,PZ=7.2,PH=2.4,AX=-67.6,AZ=10.4,AY=2.4,gy=.2;
const A=V3(PX-.33,2.2,PZ),Bp=V3(AX+.26,AY-FH-MBY,AZ),e=A.clone().sub(Bp).normalize(),SAG=1.8,cp=u=>A.clone().lerp(Bp,u).add(V3(0,-SAG*4*u*(1-u),0)),e0=cp(0).sub(cp(.012)).normalize(),e1=cp(.988).sub(cp(1)).normalize();
// yellow post on a base plate with a diagonal brace, black bracket plate with the line eye
B(EG,.16,PH,.16,YF,PX,PH/2,PZ,.4,.5);B(EG,.5,.04,.5,GY,PX,.02,PZ,.6,.5);[-1,1].forEach(a=>[-1,1].forEach(b=>C(EG,.025,.025,.06,DG,PX+a*.2,.07,PZ+b*.2,6,.6)));
strut(V3(PX,1.5,PZ),V3(PX+.95,.04,PZ),.04,YF,EG);
B(EG,.3,.2,.035,BK,PX-.23,2.2,PZ,.5,.5);C(EG,.05,.05,.045,rigColors.offWhite,PX-.33,2.2,PZ,10,.3).rotation.x=Math.PI/2;
// the line
{let pp=cp(0);for(let k=1;k<=30;k++){const pn=cp(k/30);strut(pp,pn,.03,BK,EG);pp=pn}} // slack line: sags about 1.8 m below the straight chord
// orange trolley: two wheels on the line, orange side plates, lower pin; lanyard and handle hang straight down
const h=Math.hypot(e0.x,e0.z),T=new THREE.Group();T.position.copy(A).addScaledVector(e0,-.5);T.rotation.order='YZX';T.rotation.set(0,Math.atan2(-e0.z,e0.x),Math.atan2(e0.y,h));EG.add(T);T.userData.nocol=1;EG.userData.T=T;EG.userData.T0=T.position.clone();EG.userData.R0=T.rotation.clone();
[-.17,.17].forEach(x=>{C(T,.1,.1,.07,rigColors.paleGrey,x,.1,0,20,.5).rotation.x=Math.PI/2;C(T,.03,.03,.22,DG,x,.1,0,8,.6).rotation.x=Math.PI/2});
[-1,1].forEach(q=>B(T,.55,.42,.025,OG,0,-.1,q*.075,.3,.5));C(T,.03,.03,.22,SCm,0,-.28,0,8,.6).rotation.x=Math.PI/2;
const H=new THREE.Group();H.position.copy(T.position).add(V3(0,-.3,0).applyEuler(T.rotation));EG.add(H);
C(H,.02,.02,.25,SCm,0,-.12,0,8,.6);add(H,new THREE.TorusGeometry(.07,.018,8,16),SCm,0,-.3,0,.7,.4).rotation.y=Math.PI/2;B(H,.045,.7,.015,rigColors.yellow,0,-.7,0,.3,.6);C(H,.015,.015,.4,BK,0,-1.1,0,6,.7).rotation.x=Math.PI/2;
// second line (return line) 0.6 m beside the first: a short outrigger arm on the post carries its bracket. The empty device rides up this line while the rider goes down the first.
const DZ=.6,cp2=u=>cp(u).add(V3(0,0,DZ));
B(EG,.12,.1,DZ+.1,YF,PX-.06,2.32,PZ+DZ/2,.4,.5);strut(V3(PX,1.55,PZ),V3(PX-.02,2.3,PZ+DZ),.035,YF,EG);
B(EG,.3,.2,.035,BK,PX-.23,2.2,PZ+DZ,.5,.5);C(EG,.05,.05,.045,rigColors.offWhite,PX-.33,2.2,PZ+DZ,10,.3).rotation.x=Math.PI/2;
{let pp=cp2(0);for(let k=1;k<=30;k++){const pn=cp2(k/30);strut(pp,pn,.03,BK,EG);pp=pn}}
const T2=T.clone(true),H2=H.clone(true);T2.userData={nocol:1};EG.add(T2);EG.add(H2);EG.userData.dev=[{T:T,H:H},{T:T2,H:H2}];
// landing at the left edge of the pad: timber frame filled with loose sand, anchor post, back stay, spring buffer, sign
const L=G('escapelanding',0,0,0),CX=-62.8,CZ=AZ,TB=0x6b4423;
[-1,1].forEach(q=>{B(L,8.4,.3,.3,TB,CX,gy+.15,CZ+q*2.65,0,.9);B(L,.3,.3,5.2,TB,CX+q*4.05,gy+.15,CZ,0,.9)});
B(L,7.7,.12,4.9,0xd6b97c,CX,gy+.06,CZ,0,1);
const sandG=new THREE.PlaneGeometry(7.8,5,32,20);sandG.rotateX(-Math.PI/2);const sandP=sandG.attributes.position;
for(let i=0;i<sandP.count;i++){const x=sandP.getX(i),z=sandP.getZ(i),r=Math.min(1,(x/3.9)*(x/3.9)+(z/2.5)*(z/2.5));sandP.setY(i,.04+.2*(1-r)+.025*Math.sin(x*2.6+z*1.7)*Math.cos(z*2.1))}
sandG.computeVertexNormals();const sandM=new THREE.Mesh(sandG,new THREE.MeshStandardMaterial({color:0xe8cf94,roughness:1,metalness:0}));sandM.position.set(CX,gy+.1,CZ);sandM.castShadow=sandM.receiveShadow=true;L.add(sandM);
{const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext&&c.getContext('2d');let m;
if(q){q.fillStyle='#f8fafc';q.fillRect(0,0,512,320);q.fillStyle='#15803d';q.fillRect(0,0,512,90);q.fillStyle='#fff';q.font='bold 46px sans-serif';q.textAlign='center';q.fillText('ESCAPE LANDING',256,64);q.fillStyle='#111';q.font='bold 40px sans-serif';q.fillText('SAND PIT',256,160);q.font='30px sans-serif';q.fillText('Keep clear - no storage',256,215);q.font='28px sans-serif';q.fillText('Escape line ends here',256,270);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide})}else m=new THREE.MeshBasicMaterial({color:0x15803d,side:THREE.DoubleSide});
const sg2=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.94),m);sg2.position.set(CX,1.9,CZ+3.6);sg2.raycast=()=>{};L.add(sg2);C(L,.04,.04,1.9,GY,CX,gy+.95,CZ+3.58,6,.6)}
B(L,1.4,.4,1.9,0xa9a49a,AX,gy+.2,AZ+DZ/2,.1,.9);C(L,.08,.08,2.2,GY,AX,gy+1.5,AZ,10,.6);B(L,.25,.1,.04,BK,AX+.14,AY,AZ,.5,.5);strut(V3(AX,2.3,AZ),V3(AX-1.4,gy,AZ),.04,GY,L);
C(L,.08,.08,2.2,GY,AX,gy+1.5,AZ+DZ,10,.6);B(L,.25,.1,.04,BK,AX+.14,AY,AZ+DZ,.5,.5);strut(V3(AX,2.3,AZ+DZ),V3(AX-1.4,gy,AZ+DZ),.04,GY,L);
const bw=Bp.clone();bw.y+=FH+MBY;const bf=C(L,.07,.07,.9,BK,0,0,0,10,.6);bf.position.copy(bw).addScaledVector(e1,.6);bf.quaternion.setFromUnitVectors(V3(0,1,0),e1);
for(let k=0;k<6;k++){const r2=add(L,new THREE.TorusGeometry(.085,.015,6,12),GY,0,0,0,.6,.5);r2.position.copy(bw).addScaledVector(e1,.25+k*.12);r2.quaternion.setFromUnitVectors(V3(0,0,1),e1)}
{const bw2=bw.clone();bw2.z+=DZ;const bf2=C(L,.07,.07,.9,BK,0,0,0,10,.6);bf2.position.copy(bw2).addScaledVector(e1,.6);bf2.quaternion.setFromUnitVectors(V3(0,1,0),e1);for(let k=0;k<6;k++){const r3=add(L,new THREE.TorusGeometry(.085,.015,6,12),GY,0,0,0,.6,.5);r3.position.copy(bw2).addScaledVector(e1,.25+k*.12);r3.quaternion.setFromUnitVectors(V3(0,0,1),e1)}}
}

}
// racked pipe stands: 5 1/2 in drill pipe triples (28 m) standing on timber setback pads, one stand per slot position;
// the box tool joints (with a dark bore) stand above the fingers. All stands are merged into three meshes for speed.
const SS=G('stands');
{const y0=FH+.19,L=28,yT=y0+L,rB=.07,rJ=.092,ZC=5.05,NX=9,NZ=12;
const cyl=(rt,rb,h,n)=>new THREE.CylinderGeometry(rt,rb,h,n),gB=cyl(rB,rB,L-1.34,8),gP=cyl(rJ,rJ,.5,12),gT1=cyl(rB,rJ,.14,12),gT2=cyl(rJ,rB,.14,12),gX=cyl(rJ,rJ,.56,12),gO=new THREE.CircleGeometry(.05,10);gO.rotateX(-Math.PI/2);
const bd=[],tj=[],br=[];
const slotClear=(x,z)=>z>=x+.45 && (x<3.85 || z>5.1);
[-1,1].forEach(s=>{for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const x=s*(4.15-.2*i),z=ZC+(j-5.5)*.24;if(!slotClear(Math.abs(x),z)||i%2||j%2)continue; // no stand where the mast leg and side bracing pass
bd.push([gB,x,y0+.64+(L-1.34)/2,z]);tj.push([gP,x,y0+.25,z],[gT1,x,y0+.57,z],[gT2,x,yT-.63,z],[gX,x,yT-.28,z]);br.push([gO,x,yT+.003,z])}
// Mirror the two setback pads without spanning the clear aisle between them.
const pad=G(null,0,FH,0,SS);
const trim=mat(0xf8bf18,.28,.52),base=mat(0x453526,.08,.9);
const piece=(x1,x2,z1,z2,m,low=0,high=y0-FH)=>
 B(pad,x2-x1,high-low,z2-z1,m,s*(x1+x2)/2,(low+high)/2,(z1+z2)/2);
// Full-height yellow border returns around the 1.04 x .96 mast seat.
piece(2.1,4.38,3.32,3.4,trim);
piece(2.1,4.38,6.44,6.52,trim);
piece(2.1,2.18,3.4,6.44,trim);
piece(4.3,4.38,3.4,3.92,trim);
piece(4.3,4.38,5.08,6.44,trim);
piece(3.86,4.38,3.92,4,trim);
piece(3.86,3.94,4,5,trim);
piece(3.86,4.38,5,5.08,trim);
// Recessed dark bed shows through the narrow joints between longitudinal timbers.
const shades=[0x996e48,0xa77b52,0x9d744e,0xa57b57,0x956d4a];
function planks(x,z1,z2,count,width){
 const gap=.003;
 piece(x,x+count*width,z1,z2,base,0,.13);
 for(let n=0;n<count;n++){
  const left=x+n*width;
  piece(left+gap,left+width-gap,z1,z2,mat(shades[(n+(s<0?0:2))%shades.length],0,.92),.13);
 }
}
planks(2.18,3.4,6.44,8,.21);
planks(3.86,3.4,3.92,2,.22);
planks(3.86,5.08,6.44,2,.22);
});
const mg=a=>{const pos=[],nor=[],idx=[];let o=0;a.forEach(([g,x,y,z])=>{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);nor.push(n.getX(i),n.getY(i),n.getZ(i))}const q=g.index.array;for(let i=0;i<q.length;i++)idx.push(q[i]+o);o+=p.count});
const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));m.setIndex(idx);return m};
[[bd,mat(0x7c848d,.5,.5)],[tj,mat(0xb7bec6,.7,.4)],[br,mat(0x0b0d10,.2,.8)]].forEach(([a,m])=>{const me=new THREE.Mesh(mg(a),m);me.castShadow=me.receiveShadow=true;SS.add(me)});
}
