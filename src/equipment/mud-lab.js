// ===== MUD LOGGING UNIT (left) and MUD LAB (right): white corrugated containers on skids, yellow base stripe, roof AC unit, louvred windows, grey door, steel stairs, electrical boxes, antenna mast with guy wires =====
const CT=(()=>{
const L=12.2,W=2.6,H=2.6,Y=.5,n=40,pd=L/n,pt=[[-L/2,0]];for(let k=0;k<n;k++){const x0=-L/2+k*pd;pt.push([x0+.2*pd,0],[x0+.35*pd,-.04],[x0+.65*pd,-.04],[x0+.8*pd,0],[x0+pd,0])}
const sh=new THREE.Shape();sh.moveTo(pt[0][0],pt[0][1]);pt.forEach(q=>sh.lineTo(q[0],q[1]));pt.slice().reverse().forEach(q=>sh.lineTo(q[0],q[1]+.03));sh.closePath();
const wg=new THREE.ExtrudeGeometry(sh,{depth:H,bevelEnabled:false});wg.rotateX(-Math.PI/2);const wm=new THREE.MeshStandardMaterial({color:0xf1efe8,roughness:.75,side:THREE.DoubleSide}),V3=(x,y,z)=>new THREE.Vector3(x,y,z),ST=0x6b7a90;
function cont(id,x,z,sf,o){const g=G(id,x,0,z);
[1,-1].forEach(s=>{const m=new THREE.Mesh(wg,wm);m.position.set(s*W/2,Y,0);m.rotation.y=s*Math.PI/2;m.castShadow=m.receiveShadow=true;g.add(m);B(g,.03,.14,L,0xd9a21b,s*(W/2+.05),Y+.09,0)});
[-1,1].forEach(s=>B(g,W,H,.05,0xf1efe8,0,Y+H/2,s*L/2,.1,.7));B(g,W,.1,L,rigColors.grey,0,Y+.05,0);[-.9,.9].forEach(xx=>B(g,.22,.22,L,0x3a3f44,xx,.3,0,.6));for(let k=-2;k<=2;k++)[-1,1].forEach(s=>B(g,.5,.25,.4,0x6b5a45,s*1,.12,k*2.4,.9,.8));
B(g,W+.2,.12,L+.2,0xf4f4f1,0,Y+H+.06,0,.1,.6);[-1,1].forEach(s=>B(g,.08,.14,L+.2,0xb7bcc2,s*(W/2+.1),Y+H+.05,0,.4));
// roof AC unit with fan grille
const ac=o.ac;B(g,1.1,.14,1.1,rigColors.steel,.1,Y+H+.19,ac,.4);B(g,1,.55,1,0xe9ecef,.1,Y+H+.53,ac,.1,.6);add(g,new THREE.TorusGeometry(.32,.03,6,18),rigColors.grey,.1,Y+H+.82,ac,.5,.4).rotation.x=Math.PI/2;C(g,.29,.29,.02,rigColors.charcoal,.1,Y+H+.81,ac,16,.5);[0,1,2].forEach(k=>{const b=B(g,.62,.015,.03,rigColors.grey,.1,Y+H+.83,ac);b.rotation.y=k*Math.PI/3});[-.3,0,.3].forEach(zz=>B(g,.02,.3,.7,0xcfd4d9,.61,Y+H+.5,ac+zz*.0,.4));
[[-.8,-4],[.7,4.5]].forEach(q=>C(g,.05,.05,.28,ST*0+rigColors.steel,q[0],Y+H+.26,q[1],8,.6));
const sx=sf*(W/2+.06),win=(zz)=>{const y=Y+1.55;B(g,.08,.75,1,0xdde1e4,sx,y,zz,.2,.5);B(g,.09,.55,.8,0x1b2833,sx+sf*.01,y,zz,.1,.3);B(g,.1,.55,.04,0xdde1e4,sx+sf*.01,y,zz);B(g,.12,.22,1.1,0xdde1e4,sx+sf*.03,y+.5,zz,.2,.5);[-.06,0,.06].forEach(q=>B(g,.13,.02,1,rigColors.alloy,sx+sf*.03,y+.5+q,zz))};
o.win.forEach(win);
const door=(zz)=>{B(g,.08,2,1,0x7d8a8a,sx,Y+1.15,zz,.3,.5);B(g,.09,.5,.4,0x1b2833,sx+sf*.01,Y+1.7,zz,.1,.3);B(g,.1,.06,.2,rigColors.charcoal,sx+sf*.05,Y+1.1,zz+.35)};
o.doors.forEach(door);
// stairs / landing
o.stairs.forEach(zz=>{const lx=sx+sf*.8;B(g,1.5,.08,1.4,0x707b8a,sx+sf*.75,Y-.04,zz,.5,.5);B(g,.05,.05,1.4,rigColors.slate,sx+sf*1.5,Y+.9,zz);[-1,0,1].forEach(k=>C(g,.025,.025,.9,rigColors.slate,sx+sf*1.5,Y+.45,zz+k*.65,6,.6));B(g,1.5,.05,.05,rigColors.slate,sx+sf*.75,Y+.9,zz-.7);
for(let k=0;k<3;k++)B(g,.3,.06,.9,0x707b8a,sx+sf*(1.65+k*.3),Y-.2-k*.2,zz+.2,.5,.5);[-.1,.5].forEach(zz2=>{strut(V3(sx+sf*1.5,Y+.9,zz+zz2),V3(sx+sf*2.55,Y+.15,zz+zz2),.025,rigColors.slate,g)})});
o.canopy.forEach(zz=>{B(g,1.3,.07,1.6,0x55688a,sx+sf*.65,Y+2.4,zz,.4,.5).rotation.z=sf*.1;[-1,1].forEach(s=>C(g,.04,.04,1.5,0x4b5563,sx+sf*1.25,Y+1.65,zz+s*.7,6,.6));B(g,.9,.07,1.2,0x707b8a,sx+sf*.45,Y-.04,zz);B(g,.3,.06,1,0x707b8a,sx+sf*1.05,Y-.24,zz);B(g,.3,.06,1,0x707b8a,sx+sf*1.35,Y-.44,zz)});
// electrical boxes on the end wall
o.boxes.forEach((b,i)=>{B(g,.4,.55,.18,b,(i?-.45:.45),Y+1.3,-L/2-.12,.5,.5);C(g,.02,.02,.5,rigColors.ink,(i?-.45:.45),Y+.5,-L/2-.14,5,.9)});
// antenna mast with guy wires
const mx=o.mx,mz=o.mz;C(g,.045,.045,11,rigColors.alloy,mx,Y+H+5.6,mz,8,.6);[0,2.1,4.2].forEach(a=>{const ax=mx+Math.cos(a)*4.5,az=mz+Math.sin(a)*4.5;strut(V3(mx,Y+H+8.5,mz),V3(ax,.1,az),.012,rigColors.charcoal,g);B(g,.3,.15,.3,rigColors.frameSteel,ax,.08,az)});
// barrel / bin near the stairs
if(o.barrel)C(g,.3,.3,.8,rigColors.grey,sx+sf*1.2,.4,o.barrel,12,.6);
return g}
cont('mudlogging',...siteLayout.mudLogging,-1,{ac:2.5,win:[-3.4,-2,3.2],doors:[4.9],stairs:[4.9],canopy:[],boxes:[rigColors.motorBlue,rigColors.steel],mx:-.8,mz:-5,barrel:3.5});
cont('mudlab',...siteLayout.mudLab,1,{ac:3.6,win:[-3.9,-2.5,2.2],doors:[.2],stairs:[],canopy:[.2],boxes:[rigColors.steel,rigColors.motorBlue],mx:.8,mz:5.2});
{const g=G('mudlogging',27.3,0,25);C(g,.04,.04,1.6,rigColors.darkSteel,0,.8,0,6,.6);B(g,.5,.5,.04,rigColors.red,0,1.45,0);B(g,.35,.07,.045,rigColors.offWhite,0,1.45,.0)}
return 1})();
