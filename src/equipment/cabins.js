// Driller cabin, full size doorway and operator
function cabin(){const g=G('cabin',siteLayout.cabin[0],FH,siteLayout.cabin[1]),W=2.4,D=3.8,H=3.2,T=.12,SH=0x6b7f8c,IN=0xdfe3e6,FL=.08;
const sol=(w,h,d,x,y,z)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));p.position.set(x,y,z);g.add(p);return p};
const rrect=(w,h,r)=>{r=Math.min(r,w/2-.0005,h/2-.0005);const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
// rounded, bevelled solids (not plain boxes): RB rounds the x-y outline, RBH rounds the plan outline of a slab
const RB=(p,w,h,d,r,c,x,y,z,m,ro)=>{const bv=Math.min(.012,d*.3),geo=new THREE.ExtrudeGeometry(rrect(w-2*bv,h-2*bv,r),{depth:Math.max(.002,d-2*bv),bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:2,curveSegments:5});geo.translate(0,0,-(d-2*bv)/2);return add(p,geo,c,x,y,z,m,ro)};
const RBH=(p,w,h,d,r,c,x,y,z,m,ro)=>{const bv=Math.min(.012,h*.3),geo=new THREE.ExtrudeGeometry(rrect(w-2*bv,d-2*bv,r),{depth:Math.max(.002,h-2*bv),bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:2,curveSegments:5});geo.translate(0,0,-(h-2*bv)/2);geo.rotateX(Math.PI/2);return add(p,geo,c,x,y,z,m,ro)};
const LA=(p,pts,c,x,y,z,m,ro,seg)=>add(p,new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),seg||20),c,x,y,z,m,ro);
const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(x)fn(x,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
// ---------- shell ----------
B(g,W+.04,.1,D+.04,0x3f4650,0,.0,0);B(g,W-2*T,.03,D-2*T,0x2b2f34,0,FL-.02,0,.1,.9);
const wallE=1.14,wallW=-1.14,wallN=-1.84,wallS=1.84;
// east wall (window wall, faces the rig floor)
B(g,T,.95,D,SH,wallE,.475,0,.3);B(g,T,.75,D,SH,wallE,2.825,0,.3);B(g,T,1.5,.3,SH,wallE,1.7,-1.75,.3);B(g,T,1.5,.7,SH,wallE,1.7,1.55,.3);
B(g,.02,.95,D-2*T,IN,wallE-.07,.475,0);B(g,.02,.45,D-2*T,IN,wallE-.07,2.65,0);B(g,.02,1.5,.3,IN,wallE-.07,1.7,-1.75);B(g,.02,1.5,.7,IN,wallE-.07,1.7,1.55);
// west, north, south walls
B(g,T,H,D,SH,wallW,1.6,0,.3);B(g,.02,2.9,D-2*T,IN,wallW+.07,1.5,0);
B(g,W-2*T,H,T,SH,0,1.6,wallN,.3);B(g,W-2*T,2.9,.02,IN,0,1.5,wallN+.07);
B(g,.65,H,T,SH,-.875,1.6,wallS,.3);B(g,.65,H,T,SH,.875,1.6,wallS,.3);B(g,1.1,H-2.1,T,SH,0,2.65,wallS,.3);
B(g,.65,2.9,.02,IN,-.875,1.5,wallS-.07);B(g,.65,2.9,.02,IN,.875,1.5,wallS-.07);B(g,1.1,.8,.02,IN,0,2.5,wallS-.07);
// roof + ceiling + light panels
B(g,2.6,.2,4,0xaac1cc,0,3.3,0);
const roofMark=cv(768,160,(ctx,w,h)=>{ctx.fillStyle='#163645';ctx.fillRect(0,0,w,h);ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.font='bold 74px Arial';ctx.fillText("DRILLER’S CABIN",w/2,106)});
const caption=new THREE.Mesh(new THREE.PlaneGeometry(2.35,.49),new THREE.MeshBasicMaterial({map:roofMark,toneMapped:false}));caption.rotation.x=-Math.PI/2;caption.position.set(0,3.411,-.9);g.add(caption);
add(g,new THREE.BoxGeometry(W-2*T,.05,D-2*T),new THREE.MeshStandardMaterial({color:0xeeeeea,emissive:0xd8d8d2,emissiveIntensity:.7,roughness:.9}),0,2.9,0);
[-1.4,.6].forEach(z=>B(g,.9,.02,.35,rigColors.white,.1,2.87,z));
B(g,.3,.12,.3,0xe6e8ea,-.3,3.45,1);C(g,.2,.2,.5,rigColors.grey,.8,3.55,1,8);
// window frames (extruded outline with a hole) + glass
const frame=(zc,w,h)=>{const s=rrect(w,h,.02),hl=new THREE.Path();const iw=w-.12,ih=h-.12;hl.moveTo(-iw/2,-ih/2);hl.lineTo(-iw/2,ih/2);hl.lineTo(iw/2,ih/2);hl.lineTo(iw/2,-ih/2);hl.lineTo(-iw/2,-ih/2);s.holes.push(hl);const geo=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false});geo.rotateY(Math.PI/2);geo.translate(-.05,0,0);add(g,geo,0x3a424a,wallE,1.7,zc,.5,.4)};
frame(-.9,1.4,1.5);frame(.5,1.4,1.5);
const gl=new THREE.MeshStandardMaterial({color:0x9fd0e0,transparent:true,opacity:.2,metalness:.1,roughness:.05,depthWrite:false});
[-.9,.5].forEach(z=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.4),gl);m.rotation.y=Math.PI/2;m.position.set(wallE,1.7,z);g.add(m)});
sol(.1,1.5,2.8,wallE,1.7,-.2);
// door (open inward) with a glass pane
B(g,.05,2.05,1.0,0x2f3a45,-.55,1.05,wallS-.55,.3);B(g,.06,.5,.6,0x9fd0e0,-.55,1.55,wallS-.55,.1,.1);B(g,.5,.05,.1,0x9aa1a8,-.52,1.0,wallS-.1);
// exterior fittings: AC condenser, number plate
RB(g,.85,.55,.5,.03,0xdadde0,-.5,2.2,wallN-.31,.3,.6);C(g,.2,.2,.04,0x555b61,-.5,2.2,wallN-.58,20,.5,.4).rotation.x=Math.PI/2;
// ---------- console (curved desk) ----------
const zc=-.32;{const s=new THREE.Shape();const pts=[];for(let i=0;i<=12;i++){const u=i/12*2-1;pts.push([.46+.16*u*u,zc+u*1.35])}s.moveTo(1.06,zc-1.35);s.lineTo(1.06,zc+1.35);for(let i=12;i>=0;i--)s.lineTo(pts[i][0],pts[i][1]);s.closePath();
const base=new THREE.ExtrudeGeometry(s,{depth:.68,bevelEnabled:false});base.rotateX(Math.PI/2);base.translate(0,.74+FL-.06,0);add(g,base,0x2d3238,0,0,0,.3,.6);
const top=new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2});top.rotateX(Math.PI/2);top.translate(0,.78+FL,0);add(g,top,0x1c2024,0,0,0,.2,.5)}
sol(.65,.74,2.7,.74,.45,zc);
const dcs=G('dcconsole',-.56,0,0,g);
const scr=(z,ry,kind)=>{const p=G(null,1.2,FL+.78,z,dcs);p.rotation.y=-Math.PI/2+ry;C(p,.012,.012,.12,0x25292e,0,.06,0,10);RB(p,.3,.04,.1,.01,0x25292e,0,.01,0);const t=new THREE.Group();t.position.set(0,.28,0);t.rotation.x=-.25;p.add(t);RB(t,.56,.34,.035,.012,0x14171a,0,0,0,.4,.5);
 const tex=cv(256,160,(x,w,h)=>{x.fillStyle='#0a1622';x.fillRect(0,0,w,h);x.fillStyle='#16394f';x.fillRect(0,0,w,16);x.fillStyle='#bfe8ff';x.font='bold 11px sans-serif';x.fillText(kind?'MUD SYSTEM  PUMP 1 / 2':'DRILLING  ROP / WOB / RPM',6,12);
  x.strokeStyle='#1f4560';x.lineWidth=1;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,16+i*24);x.lineTo(w,16+i*24);x.stroke()}
  const cols=['#34d399','#fbbf24','#60a5fa'];for(let k=0;k<3;k++){x.strokeStyle=cols[k];x.lineWidth=2;x.beginPath();for(let i=0;i<=40;i++){const px=i*w/40,py=40+k*34+Math.sin(i*.5+k*2+kind)*(8+k*3)+Math.sin(i*1.3+k)*3;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  x.fillStyle='#e6f6ff';x.font='bold 15px monospace';const v=kind?['SPM 62','SPP 2140','PIT 118']:['HKL 96','WOB 14','RPM 110'];v.forEach((q,i)=>x.fillText(q,8+i*84,146));x.fillStyle='#ef4444';x.fillRect(w-50,3,44,10)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.52,.3),new THREE.MeshBasicMaterial({map:tex}));m.position.z=.019;t.add(m)};
scr(-1.07,.35,0);scr(.43,-.35,1);
// gauges, intercom, emergency stop
[-.32,-.04].forEach((z,i)=>{const p=G(null,1.32,FL+.8,z,dcs);p.rotation.x=0;const d=C(p,.07,.07,.03,0x15181c,0,.05,0,28,.3,.4);d.rotation.z=Math.PI/2;d.position.x=0;
 const f=new THREE.Mesh(new THREE.CircleGeometry(.058,28),new THREE.MeshBasicMaterial({map:cv(64,64,(x,w,h)=>{x.fillStyle='#f4f1e8';x.fillRect(0,0,w,h);x.strokeStyle='#222';x.lineWidth=2;x.beginPath();x.arc(32,32,28,.75*Math.PI,2.25*Math.PI);x.stroke();for(let k=0;k<=8;k++){const a=.75*Math.PI+k*(1.5*Math.PI/8);x.beginPath();x.moveTo(32+Math.cos(a)*24,32+Math.sin(a)*24);x.lineTo(32+Math.cos(a)*28,32+Math.sin(a)*28);x.stroke()}const a=.75*Math.PI+(i?.7:.45)*1.5*Math.PI;x.strokeStyle='#c00';x.lineWidth=3;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.cos(a)*23,32+Math.sin(a)*23);x.stroke()})}));f.rotation.y=-Math.PI/2;f.position.set(-.0155,.05,0);p.add(f);p.position.y=FL+.86});
RB(dcs,.12,.08,.2,.015,0x4a5058,1.2,FL+.82,-1.32);C(dcs,.006,.006,.06,0x25292e,1.2,FL+.9,-1.32,8);
{const e=G('dcestop',.54,FL+.8,.48,g);C(e,.05,.05,.02,0xfacc15,0,.01,0,24);LA(e,[[0,.0],[.032,0],[.034,.012],[.026,.026],[0,.03]],rigColors.brightRed,0,.02,0,.3,.4,24)}
// ---------- driller's chair with joysticks ----------
const ch=G('dcchair',-.26,FL,zc,g);
C(ch,.035,.035,.34,0x2b2f34,0,.22,0,12,.7,.4);C(ch,.05,.03,.06,0x2b2f34,0,.05,0,12);
for(let i=0;i<5;i++){const a=i*Math.PI*2/5,l=B(ch,.3,.025,.045,0x2b2f34,Math.cos(a)*.15,.045,Math.sin(a)*.15,.6,.4);l.rotation.y=-a;C(ch,.022,.022,.03,0x111111,Math.cos(a)*.3,.018,Math.sin(a)*.3,12)}
RBH(ch,.54,.09,.54,.08,0x23272c,0,.44,0,.1,.9);RBH(ch,.5,.04,.5,.07,0x2f353c,0,.495,0,.05,.95);
const bk=new THREE.Group();bk.position.set(-.24,.48,0);bk.rotation.z=.14;ch.add(bk);const b1=RB(bk,.54,.6,.08,.08,0x23272c,0,.34,0,.1,.9);b1.rotation.y=Math.PI/2;const b2=RB(bk,.46,.5,.05,.07,0x2f353c,.05,.34,0,.05,.95);b2.rotation.y=Math.PI/2;const b3=RB(bk,.32,.14,.07,.05,0x23272c,0,.74,0,.1,.9);b3.rotation.y=Math.PI/2;
[-1,1].forEach(s=>{const z=s*.3;RB(ch,.07,.22,.04,.02,0x2b2f34,-.02,.55,z,.5,.4).rotation.y=0;RBH(ch,.5,.05,.09,.035,0x23272c,.08,.67,z,.1,.9);
 C(ch,.016,.02,.1,0x15181c,.31,.72,z,14,.3,.5);const gr=new THREE.Mesh(new THREE.SphereGeometry(.026,16,12),mat(0x15181c,.2,.5));gr.scale.set(1,1.5,1);gr.position.set(.31,.8,z);ch.add(gr);C(ch,.008,.008,.012,rigColors.brightRed,.31,.845,z,10)});
// footrest
RBH(g,.45,.04,.3,.03,0x2b2f34,.26,FL+.12,zc,.5,.5);sol(.62,.9,.62,-.28,.5,zc);
// ---------- walls: safety and comfort ----------
const sf=G('dcsafety',0,0,0,g);
{const x=G(null,-.93,FL+.2,1.61,sf);C(x,.065,.065,.42,rigColors.brightRed,0,.21,0,18,.3,.4);C(x,.03,.03,.1,0x15181c,0,.47,0);B(x,.12,.02,.03,0x15181c,.03,.5,0);B(x,.05,.015,.015,0x15181c,.06,.46,0)}
RB(sf,.35,.26,.12,.025,0x16a34a,.83,1.4,wallS-.1);B(sf,.2,.07,.01,rigColors.white,.83,1.4,wallS-.158);B(sf,.07,.2,.01,rigColors.white,.83,1.4,wallS-.158);
{const p=G(null,-.2,1.75,wallN+.1,sf);RB(p,.36,.28,.06,.02,0xdadde0,0,0,0);[[rigColors.brightRed,-.11],[0xf59e0b,0],[0x22c55e,.11]].forEach(a=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.028,14,10),new THREE.MeshBasicMaterial({color:a[0]}));d.position.set(a[1],.04,.035);p.add(d)});const lb=new THREE.Mesh(new THREE.PlaneGeometry(.3,.06),new THREE.MeshBasicMaterial({map:cv(160,32,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='bold 15px sans-serif';x.fillText('H2S / GAS ALARM',8,22)})}));lb.position.set(0,-.07,.035);p.add(lb)}
// hard-hat pegs, bench, notice board, clock, AC split
[0,1].forEach(i=>{const hh=G(null,-1.06,1.55,.8+i*.35,sf);B(hh,.04,.02,.04,0x555b61,.02,0,0);const dm=new THREE.Mesh(new THREE.SphereGeometry(.12,18,10,0,Math.PI*2,0,Math.PI/2),mat(0xfacc15,.1,.5));dm.scale.set(.9,.8,.9);dm.position.set(.12,-.04,0);hh.add(dm)});
RBH(g,1.24,.06,.42,.05,0x374151,-.36,FL+.43,-1.54,.1,.9);B(g,1.24,.4,.42,0x2b2f34,-.36,FL+.2,-1.54,.3,.6);sol(1.24,.85,.42,-.36,.45,-1.54);
{const nb=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.7),new THREE.MeshStandardMaterial({roughness:.7,map:cv(320,224,(x,w,h)=>{x.fillStyle='#e8e6df';x.fillRect(0,0,w,h);x.fillStyle='#14532d';x.fillRect(0,0,w,34);x.fillStyle='#fff';x.font='bold 20px sans-serif';x.fillText("DRILLER'S CABIN RULES",14,25);x.fillStyle='#111';x.font='15px sans-serif';['Hard hat on when leaving the cabin','Keep the door closed (air pressurised)','Test the gas alarm every shift','Stop the job: emergency stop within reach','Keep the escape route clear'].forEach((q,i)=>x.fillText('- '+q,14,66+i*28))})}));nb.rotation.y=Math.PI/2;nb.position.set(wallW+.09,1.7,-1.12);g.add(nb)}
const clk=new THREE.Mesh(new THREE.CircleGeometry(.13,30),new THREE.MeshBasicMaterial({map:cv(96,96,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.arc(48,48,46,0,7);x.fill();x.strokeStyle='#111';x.lineWidth=3;x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(48,48);x.lineTo(48,22);x.stroke();x.beginPath();x.moveTo(48,48);x.lineTo(66,56);x.stroke()})}));clk.position.set(.6,2.3,wallN+.075);g.add(clk);
RB(g,.9,.28,.22,.05,0xf4f6f7,wallW+.2,2.55,0.9,.1,.6).rotation.y=Math.PI/2;
// ---------- seated driller (HSE guide figure) ----------
const dr=G('dcdriller',0,0,0,g);
window.__loadGLB('asset/hse_guide.glb').then(gl=>{const m=redHelmet(jointRig(gl.scene,false)),gt=n=>m.getObjectByName(n);if(!(gt('legL')&&gt('shinL')&&gt('foreL')))return;
 m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material.userData.nowx=1}});
 const pose={legL:-1.45,legR:-1.45,shinL:1.5,shinR:1.5,armL:-.5,armR:-.5,foreL:-.95,foreR:-.95};for(const k in pose)gt(k).rotation.x=pose[k];
 const w=new THREE.Group();w.add(m);w.position.set(-.44,FL-.265,zc);w.rotation.y=Math.PI/2;dr.add(w)}).catch(()=>{});
}
