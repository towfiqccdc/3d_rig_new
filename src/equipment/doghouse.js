// white doghouses: one each side of the rig floor. Extended along the floor edge so they close the gap to the yellow guard rail; enterable through a door on the floor side
function dhouse(s){const W=3.8,L=6.45,H=3.2,T=.12,zc=-2.125,IN=0xf1eee4,WH=0xf1f3f5;let g=G('doghouse',s*10.9,FH,zc);g.rotation.y=s>0?0:Math.PI;const g0=g;
const UZ=u=>s*u,DU=.625,DWd=1.1,DHt=2.1,RD=rigColors.red,YL=0xf2c200;   // u = distance along the length measured so that the door sits at the same place on both sides
B(g,W,.5,L,0x59616b,0,-.25,0,.6);B(g,W-.3,.02,L-.3,0x8a8f95,0,.01,0,.2,.8);
const pc=(w,h,d,x,y,z,o,i)=>{const m=[0,1,2,3,4,5].map(k=>mat(k===o?WH:k===i?IN:WH,.3,.6)),q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;g.add(q);return q};
// floor-side wall (x = -W/2) with the door and a window
{const x=-W/2+T/2,hz=[[UZ(DU-DWd/2),UZ(DU+DWd/2),DHt,'door'],[UZ(-2.95),UZ(-1.65),2.2,'win']].map(h=>{const a=Math.min(h[0],h[1]),b=Math.max(h[0],h[1]);return [a,b,h[2],h[3]]}).sort((p,q)=>p[0]-q[0]);let cur=-L/2;
 hz.forEach(h=>{if(h[0]-cur>.01)pc(T,H,h[0]-cur,x,H/2,(cur+h[0])/2,1,0);const w=h[1]-h[0];if(h[3]==='door'){pc(T,H-h[2],w,x,h[2]+(H-h[2])/2,(h[0]+h[1])/2,1,0)}else{pc(T,1.0,w,x,.5,(h[0]+h[1])/2,1,0);pc(T,H-h[2],w,x,h[2]+(H-h[2])/2,(h[0]+h[1])/2,1,0);
  const gl=new THREE.Mesh(new THREE.BoxGeometry(.03,h[2]-1.0,w),new THREE.MeshStandardMaterial({color:0x6b8ea3,roughness:.1,metalness:.2,transparent:true,opacity:.3,depthWrite:false}));gl.position.set(x,1.0+(h[2]-1.0)/2,(h[0]+h[1])/2);g.add(gl);
  [1.0,h[2]].forEach(y=>B(g,.09,.05,w+.1,rigColors.charcoal,x,y,(h[0]+h[1])/2));[h[0],h[1]].forEach(z=>B(g,.09,h[2]-1.0,.05,rigColors.charcoal,x,1.0+(h[2]-1.0)/2,z))}cur=h[1]});
 if(L/2-cur>.01)pc(T,H,L/2-cur,x,H/2,(cur+L/2)/2,1,0)}
pc(T,H,L,W/2-T/2,H/2,0,0,1);                                   // outer wall
pc(W,H,T,0,H/2,-L/2+T/2,5,4);pc(W,H,T,0,H/2,L/2-T/2,4,5);      // end walls
B(g,W+.4,.2,L+.4,0xcfd4da,0,H+.1,0);B(g,W-.2,.05,L-.2,IN,0,H-.03,0,.1,.9);
// door frame; the leaf stands open against the inside of the wall
{const dz=UZ(DU),x=-W/2+T/2;[-1,1].forEach(u=>B(g,.1,DHt,.07,rigColors.charcoal,x,DHt/2,dz+u*(DWd/2+.035)));B(g,.1,.07,DWd+.14,rigColors.charcoal,x,DHt+.035,dz);B(g,.05,DHt-.05,DWd-.1,0x5f666d,-W/2+T+.03,DHt/2,dz+UZ(DWd/2+.52)*1);B(g,.1,.12,.05,0xd1d5db,-W/2+T+.06,1.0,dz+UZ(DWd/2+.06));
 B(g,.35,.2,.1,0xfff3b0,-W/2-.1,DHt+.45,dz)}
[-1.6,1.6].forEach(u=>B(g,.22,.05,1.2,0xfffbe8,0,H-.08,UZ(u)).raycast=()=>{});
// ---------- inside (as the CCDC drilling-area layout picture) ----------
const ox=W/2-T-.03;
g=G('dhharness',0,0,0,g0);// 1) safety harness rack on the outer wall: six numbered full-body harnesses with double lanyards
B(g,.06,.06,2.3,rigColors.grey,ox,1.85,UZ(-1.9),.5,.5);
{const cv=document.createElement('canvas');cv.width=768;cv.height=128;const q=cv.getContext('2d');q.fillStyle='#1d4ed8';q.fillRect(0,0,768,128);for(let i=0;i<6;i++){q.fillStyle='#fff';q.fillRect(i*128+14,12,100,104);q.fillStyle='#1d4ed8';q.font='bold 72px sans-serif';q.textAlign='center';q.fillText(String(i+1),i*128+64,92)}
 const t=new THREE.CanvasTexture(cv);t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.38),new THREE.MeshStandardMaterial({map:t,roughness:.6}));m.position.set(ox-.005,2.3,UZ(-1.9));m.rotation.y=-Math.PI/2;g.add(m)}
if(s>0)for(let i=0;i<6;i++){const z=UZ(-2.9+i*.4);B(g,.12,.04,.05,0x9ca3af,ox-.05,1.86,z,.4,.6);loadAsset('harness.glb',g,{x:ox-.24,y:.84,z:z,h:1.02,ry:-Math.PI/2})}
for(let i=0;i<6&&s<0;i++){const u=-2.9+i*.4,z=UZ(u+.2-.2);[-.09,.09].forEach(d=>B(g,.03,.7,.05,YL,ox-.06,1.45,z+d,.7,.3));B(g,.03,.05,.22,0x222,ox-.07,1.7,z);B(g,.03,.2,.24,YL,ox-.06,1.12,z,.7,.3);[-.1,.1].forEach(d=>B(g,.04,.35,.09,0x1f2937,ox-.07,.9,z+d,.7,.3));B(g,.04,.07,.2,0x9ca3af,ox-.07,1.7,z,.4,.5);strut(V3w(ox-.07,1.2,z),V3w(ox-.12,.55,z+.05),.012,0x111111,g)}
B(g,.4,.04,2.3,0x59616b,ox-.2,.4,UZ(-1.9),.5,.5);
g=G('dhloto',0,0,0,g0);// 2) lockout (LOTO) station pegboard with padlocks, tags and a register on the outer wall
{const cv=document.createElement('canvas');cv.width=640;cv.height=520;const q=cv.getContext('2d');q.fillStyle='#6b7075';q.fillRect(0,0,640,520);q.fillStyle='#4a4f55';for(let y=10;y<520;y+=18)for(let x=10;x<640;x+=18){q.beginPath();q.arc(x,y,2.5,0,7);q.fill()}
 q.fillStyle='#d11';q.fillRect(0,0,640,60);q.fillStyle='#fff';q.font='bold 34px sans-serif';q.textAlign='center';q.fillText('SAFETY LOCKOUT STATION',320,42);
 for(let k=0;k<10;k++){const x=60+(k%5)*115,y=110+Math.floor(k/5)*150;q.strokeStyle='#bbb';q.lineWidth=7;q.beginPath();q.arc(x,y,24,Math.PI,0);q.stroke();q.fillStyle=k%3?'#d11':'#e8a010';q.fillRect(x-30,y,60,50);q.fillStyle='#111';q.beginPath();q.arc(x,y+22,6,0,7);q.fill()}
 q.fillStyle='#e5e7eb';q.fillRect(60,400,520,90);q.fillStyle='#222';q.font='22px sans-serif';q.textAlign='left';q.fillText('Lock no. / Name / Date / Equipment',80,440);q.fillText('Tags, hasps, cables: keep the set complete',80,472);
 const t=new THREE.CanvasTexture(cv);t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.22),new THREE.MeshStandardMaterial({map:t,roughness:.6,metalness:.1}));m.position.set(ox-.01,1.7,UZ(.9));m.rotation.y=-Math.PI/2;g.add(m);B(g,.04,1.26,1.54,0x30363d,ox,1.7,UZ(.9),.5,.5)}
g=G('dhtools',0,0,0,g0);// 3) blue shelf unit with tool boxes and a green wrench cabinet on the far end wall
{const ez=UZ(-L/2+T+.28),sx=.85;if(s<0){[0,1].forEach(a=>B(g,1.3,.04,.5,rigColors.blue,sx,.5+a*.75,ez,.5,.4));B(g,1.3,.04,.5,rigColors.blue,sx,2.0,ez,.5,.4);[-.63,.63].forEach(d=>B(g,.04,1.55,.5,rigColors.blue,sx+d,1.25,ez,.5,.4));B(g,1.3,1.55,.03,rigColors.blue,sx,1.25,ez+UZ(-.23),.5,.4)
 B(g,.5,.25,.35,0xe8641e,sx-.35,.65,ez);B(g,.5,.25,.35,0xe8641e,sx+.2,.65,ez);B(g,.45,.3,.35,0xf2c200,sx-.3,1.42,ez);B(g,.4,.22,.3,0x9ca3af,sx+.25,1.38,ez);B(g,.5,.22,.35,0xe8641e,sx,2.13,ez);B(g,.3,.4,.2,0x2563eb,sx+.35,.9,ez+UZ(.05))}
 const cx=-.75;B(g,.9,1.7,.4,0x2f6f3a,cx,.9,ez+UZ(.05),.5,.4);B(g,.8,1.6,.03,0x3f8a4a,cx,.9,ez+UZ(.2),.5,.4);for(let k=0;k<10;k++)B(g,.03,.32-k*.012,.03,0xc0c4c8,cx-.3+k*.067,1.25,ez+UZ(.22),.3,.7);[-.25,0,.25].forEach(d=>B(g,.1,.1,.06,0x9ca3af,cx+d*1.4,.55,ez+UZ(.22)));B(g,.5,.38,.02,0xf5f5f5,cx-.1,1.55,ez+UZ(.26))}
g=G(s<0?'dhsafety':null,0,0,0,g0);// 4) two dry-powder extinguishers and four breathing-apparatus (SCBA) sets on the near end wall
if(s<0){const ez=UZ(L/2-T-.1);B(g,2.2,.06,.1,rigColors.frameSteel,0,.4,ez);[-.8,-.5].forEach(x=>{C(g,.09,.09,.5,RD,x,.7,ez,10,.4);C(g,.035,.035,.1,rigColors.ink,x,1.0,ez,6,.5);B(g,.04,.12,.14,rigColors.ink,x+.05,.98,ez)});
 for(let k=0;k<4;k++){const x=-.1+k*.4;C(g,.11,.11,.55,YL,x,.75,ez,12,.4);B(g,.2,.3,.06,0x1f2937,x,.55,ez+UZ(-.09));B(g,.17,.17,.12,rigColors.ink,x,1.2,ez+UZ(-.02));C(g,.05,.05,.04,0x7aa7c7,x,1.22,ez+UZ(-.09),8,.2)}
 B(g,.06,.06,2.2,rigColors.grey,0,1.1,ez);}
g=G('dheye',0,0,0,g0);// 5) emergency eyewash on the near end wall, hand-tool outline board, water cooler
if(s>0){const zz=L/2-T-.34,x=1.2,SH=1.05;B(g,.74,.05,.52,rigColors.frameSteel,x,SH-.025,zz,.5,.5);[-1,1].forEach(a=>[-1,1].forEach(b=>B(g,.05,SH-.05,.05,rigColors.frameSteel,x+a*.32,(SH-.05)/2,zz+b*.21,.5,.5)));B(g,.66,.03,.44,0x3a3f45,x,.4,zz,.5,.5);
 const pr=new THREE.Mesh(new THREE.BoxGeometry(.74,SH,.52),new THREE.MeshBasicMaterial({visible:false}));pr.position.set(x,SH/2,zz);g.add(pr);loadAsset('eyewash.glb',g,{x:x,y:SH,z:zz,w:.56,ry:Math.PI});
 B(g,.5,.34,.02,0x16a34a,x,1.95,L/2-T-.02);B(g,.3,.3,.01,0xf5f5f5,x,1.95,L/2-T-.035)}
else{const ez=UZ(L/2-T-.14),x=1.2;B(g,.4,.3,.28,0x16a34a,x,1.0,ez,.4,.3);B(g,.34,.06,.24,rigColors.paleGrey,x,1.17,ez);B(g,.36,.6,.03,0x16a34a,x,1.5,ez+UZ(-.1));B(g,.28,.28,.01,0xf5f5f5,x,1.75,ez+UZ(-.12));B(g,.2,.2,.01,0x16a34a,x,1.75,ez+UZ(-.125))}
g=g0;B(g,.4,.9,.4,rigColors.paleGrey,-1.3,.45,UZ(-2.85));C(g,.15,.15,.4,0x93c5fd,-1.3,1.1,UZ(-2.85),12,.1);
// small table with two benches in the middle (left doghouse only for now)
if(s<0){B(g,.9,.04,.6,0x8b6b4a,-.2,.75,UZ(-.3));[-1,1].forEach(a=>[-1,1].forEach(b=>B(g,.05,.75,.05,rigColors.frameSteel,-.2+a*.4,.375,UZ(-.3+b*.25))));[-1,1].forEach(a=>B(g,1.0,.04,.3,rigColors.grey,-.2,.45,UZ(-.3+a*.5)))}
// bracing under the floor edge
[-3.95,.9].forEach(z=>{
 B(F,4.8,.24,.24,rigColors.darkSteel,s*10.4,FH-.62,z);
 strut(V3w(s*8,FH-3,z),V3w(s*12.5,FH-.72,z),.12,rigColors.darkSteel,F)
})}
