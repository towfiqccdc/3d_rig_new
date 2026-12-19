function entrance(){const g=G('entrance',0,0,0),K=rigColors.graphite,RD=rigColors.red,OR=0xf97316,WH=0xf1f5f9,YE=rigColors.yellow,GP=0x8a9199,cx=-34.2,cz=51.4;
// corner flag/floodlight pole on a white concrete base at the pad corner
B(g,1.1,.35,1.1,rigColors.paleGrey,-68.8,.18,52.4,.1,.8);C(g,.14,.2,11,GP,-68.8,5.8,52.4,12,.5);B(g,.6,.2,.3,0xfff3b0,-68.8,11.4,52.4);
// two orange and white windsocks on thin poles beside the last camp trailer
[[-64.6,52.9],[-52.9,52.9]].forEach(q=>{C(g,.04,.04,3.4,GP,q[0],1.7,q[1],6,.5);for(let i=0;i<4;i++){const s=add(g,new THREE.CylinderGeometry(.2-i*.03,.17-i*.03,.4,10,1,true),i%2?rigColors.white:OR,q[0]+.25+i*.38,3.5,q[1],.1,.9);s.rotation.z=Math.PI/2;s.material=s.material.clone();s.material.side=2}});
// guard cabin: enterable white steel cabin (hollow walls, open door on the pad side, glass windows), seated guard, emergency-number board
{const T=.14,H=2.4,Y0=.2,W=2.2,D=2.6,hw=W/2,hd=D/2,WIN=[1.5,2.0],DW=1.1;
const wall=(w,h,d,x,y,z,c)=>B(g,w,h,d,c||WH,cx+x,y,cz+z,.3,.6);
const seg=(x0,x1,y0,y1,z,c)=>wall(x1-x0,y1-y0,T,(x0+x1)/2,(y0+y1)/2,z,c);   // wall piece in x, at depth z
const segz=(z0,z1,y0,y1,x,c)=>wall(T,y1-y0,z1-z0,x,(y0+y1)/2,(z0+z1)/2,c);   // wall piece in z, at x
// front wall (towards the road, +z): window opening
seg(-hw,hw,Y0,WIN[0],hd-T/2);seg(-hw,hw,WIN[1],Y0+H,hd-T/2);seg(-hw,-.7,WIN[0],WIN[1],hd-T/2);seg(.7,hw,WIN[0],WIN[1],hd-T/2);
// back wall (pad side, -z): door opening 1.1 m wide x 2.05 m high
seg(-hw,.15,Y0,Y0+H,-hd+T/2);seg(.15,hw,Y0+2.05,Y0+H,-hd+T/2);
// west wall solid (emergency board), east wall with window
const WW=[1.1,2.05];segz(-hd,hd,Y0,Y0+H,hw-T/2);segz(-hd,-.95,Y0,Y0+H,-hw+T/2);segz(.95,hd,Y0,Y0+H,-hw+T/2);segz(-.95,.95,Y0,WW[0],-hw+T/2);segz(-.95,.95,WW[1],Y0+H,-hw+T/2);
// yellow skirting outside, roof, base
[[0,hd+.01,2.25,.14,.02]].forEach(q=>B(g,q[2],q[3],q[4]+.02,YE,cx,.3,cz+q[1],.3,.6));
B(g,2.4,.12,2.8,rigColors.paleGrey,cx,2.66,cz,.4,.6);
B(g,1.0,.5,.9,rigColors.paleGrey,cx,3.0,cz,.4,.5);C(g,.26,.26,.03,K,cx,3.27,cz,14,.5);{const aw=B(g,1.7,.06,.5,rigColors.grey,cx,2.3,cz+hd+.25);aw.rotation.x=.12;[-.7,.7].forEach(u=>B(g,.05,.05,.5,0x4b5563,cx+u,2.2,cz+hd+.22))}
// interior floor (visual only) and ceiling light
{const f=new THREE.Mesh(new THREE.PlaneGeometry(W-T*2,D-T*2),new THREE.MeshLambertMaterial({color:0x8c8f93}));f.rotation.x=-Math.PI/2;f.position.set(cx,Y0+.015,cz);f.raycast=()=>{};g.add(f);
 const lt=new THREE.PointLight(0xfff0d8,2.2,6.5,1.2);lt.position.set(cx,Y0+2.2,cz);g.add(lt);B(g,.6,.04,.2,0xfffbe8,cx,Y0+2.37,cz).raycast=()=>{};}
// glass: dark, see-through, so the guard can be seen from outside
const glassM=new THREE.MeshLambertMaterial({color:0x0a1016,transparent:true,opacity:.3,side:2,depthWrite:false});
const glass=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),glassM);m.position.set(cx+x,y,cz+z);m.rotation.y=ry||0;m.raycast=()=>{};g.add(m)};
glass(1.4,WIN[1]-WIN[0],0,(WIN[0]+WIN[1])/2,hd-T/2,0);glass(1.9,WW[1]-WW[0],-hw+T/2,(WW[0]+WW[1])/2,0,Math.PI/2);
// Keep the glazed walls continuous for collision from floor to roof.
const solidM=new THREE.MeshBasicMaterial({visible:false});
const solid=(w,d,top,x,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,top-Y0,d),solidM);m.position.set(x,(top+Y0)/2,z);g.add(m)};
solid(W,T,Y0+H,cx,cz+hd-T/2);
solid(T,D,Y0+H,cx-hw+T/2,cz);
// window frames
const frm=(w,h,x,y,z,ry)=>{const m=B(g,w,h,.05,K,cx+x,y,cz+z,.8,.3);m.rotation.y=ry||0;m.raycast=()=>{}};
{const yc=(WIN[0]+WIN[1])/2,hh=WIN[1]-WIN[0],zf=hd+.02;
 frm(1.5,.05,0,WIN[0],zf);frm(1.5,.05,0,WIN[1],zf);frm(.05,hh,-.72,yc,zf);frm(.05,hh,.72,yc,zf);frm(.04,hh,0,yc,zf);
 frm(2.0,.05,-hw-.02,WW[0],0,Math.PI/2);frm(2.0,.05,-hw-.02,WW[1],0,Math.PI/2);[-.97,.97].forEach(zz=>frm(.05,WW[1]-WW[0],-hw-.02,(WW[0]+WW[1])/2,zz,Math.PI/2));frm(.04,WW[1]-WW[0],-hw-.02,(WW[0]+WW[1])/2,0,Math.PI/2)}
// open door leaf swung outward on the east edge of the opening, door frame
B(g,.06,2.05,.9,0xa56a2c,cx+hw+.04,Y0+1.03,cz-hd-.5,.4,.6);
// ---- furniture: desk under the west window, guard seated facing the window (west, towards the gate) ----
const dk=0x6d5a45,dxc=cx-.62;B(g,.6,.05,1.7,dk,dxc,.98,cz,.5,.4);[-.78,.78].forEach(u=>B(g,.55,.78,.05,0x4b3f33,dxc,.6,cz+u,.6,.3));
solid(.6,1.7,.98+.025,dxc,cz);
B(g,.35,.03,.5,0x2c3238,dxc+.05,1.015,cz+.35);B(g,.04,.2,.16,rigColors.ink,dxc-.1,1.12,cz+.35).rotation.y=.15;
B(g,.14,.22,.06,K,dxc,1.14,cz-.5,.5,.3);C(g,.01,.01,.14,K,dxc,1.3,cz-.5,6,.5);B(g,.18,.03,.18,rigColors.brightRed,dxc+.05,1.015,cz-.15);
// guard: seated, looking out of the west window
{const gd=new THREE.Group();gd.position.set(cx-.05,0,cz);gd.rotation.y=-Math.PI/2;g.add(gd);const U=0x1e3a5f,SK=0xc99a74,gm=(c,x,y,z,w,h,d)=>{const m=B(gd,w,h,d,c,x,y,z,.9,.1);m.raycast=()=>{};return m};
 B(gd,.5,.06,.46,0x1f2937,0,.68,-.02,.9,.1);B(gd,.46,.5,.06,0x1f2937,0,.98,-.25,.9,.1);C(gd,.04,.04,.42,rigColors.grey,0,.45,-.02,8,.6);B(gd,.5,.04,.5,0x374151,0,.22,-.02);
 gm(U,0,1.1,-.3,.42,.52,.24);gm(rigColors.yellow,0,1.12,-.175,.44,.34,.015);
 gm(U,-.13,.72,-.08,.15,.14,.42);gm(U,.13,.72,-.08,.15,.14,.42);
 gm(U,-.13,.46,.12,.14,.5,.14);gm(U,.13,.46,.12,.14,.5,.14);
 gm(0x111111,-.13,.2,.18,.15,.06,.26);gm(0x111111,.13,.2,.18,.15,.06,.26);
 gm(U,-.3,1.08,-.16,.11,.12,.4).rotation.x=-.25;gm(U,.3,1.08,-.16,.11,.12,.4).rotation.x=-.25;
 gm(U,-.28,1.22,-.3,.1,.3,.12);gm(U,.28,1.22,-.3,.1,.3,.12);
 const head=new THREE.Group();head.position.set(0,1.5,-.3);gd.add(head);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),mat(SK,.9,.1));head.add(hm);hm.raycast=()=>{};
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.125,.13,.08,16),mat(rigColors.ink,.8,.1));cap.position.y=.1;cap.raycast=()=>{};head.add(cap);
 const vz=new THREE.Mesh(new THREE.BoxGeometry(.18,.02,.1),mat(rigColors.ink,.8,.1));vz.position.set(0,.07,.13);vz.raycast=()=>{};head.add(vz);
 [-.045,.045].forEach(u=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.014,6,6),mat(0x111111,.5,.1));e.position.set(u,.02,.11);e.raycast=()=>{};head.add(e)});
 GATE.guard={head,x:cx-.05,z:cz}}
// emergency number board on the OUTSIDE of the east wall (visible from the muster side)
{const ct=document.createElement('canvas');ct.width=1024;ct.height=768;const q=ct.getContext('2d');
 q.fillStyle='#1d4ed8';q.fillRect(0,0,1024,768);q.fillStyle='#fff';q.fillRect(26,26,972,716);q.fillStyle='#1d4ed8';q.fillRect(40,40,944,130);
 q.fillStyle='#fff';q.font='bold 84px Arial';q.textAlign='center';q.fillText('EMERGENCY NUMBER',512,132);
 const rows=[['POLICE','999','#1e3a8a'],['FIRE','102','#dc2626'],['AMBULANCE','999','#16a34a']];
 rows.forEach((r,k)=>{const y=205+k*175;q.fillStyle=r[2];q.beginPath();q.arc(150,y+70,64,0,7);q.fill();q.fillStyle='#fff';q.strokeStyle='#fff';q.lineWidth=9;
  if(k==0){q.beginPath();q.moveTo(150,y+22);q.lineTo(190,y+38);q.lineTo(186,y+82);q.quadraticCurveTo(150,y+116,150,y+116);q.quadraticCurveTo(114,y+90,114,y+82);q.lineTo(110,y+38);q.closePath();q.fill()}
  else if(k==1){q.beginPath();q.moveTo(150,y+20);q.quadraticCurveTo(196,y+66,176,y+98);q.quadraticCurveTo(150,y+124,124,y+98);q.quadraticCurveTo(108,y+70,134,y+54);q.quadraticCurveTo(136,y+78,150,y+80);q.quadraticCurveTo(160,y+50,150,y+20);q.fill()}
  else{q.fillRect(136,y+30,28,80);q.fillRect(110,y+56,80,28)}
  q.fillStyle='#16191d';q.textAlign='left';q.font='bold 78px Arial';q.fillText(r[0],260,y+95);q.textAlign='right';q.fillStyle=r[2];q.font='bold 130px Arial';q.fillText(r[1],960,y+105)});
 const tx=new THREE.CanvasTexture(ct);tx.anisotropy=8;
 const bx=cx+hw+.03,bz=cz+.05;const bd=B(g,.05,1.24,1.64,0x8d959c,bx,1.55,bz,.4,.6);bd.userData.sign={title:'Emergency numbers',sub:'Police 999 · Fire 102 · Ambulance 999',tex:tx};
 const pn=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.2),new THREE.MeshBasicMaterial({map:tx}));pn.position.set(bx+.03,1.55,bz);pn.rotation.y=Math.PI/2;pn.raycast=()=>{};g.add(pn)}
}
gate();fence();signage()}
