// accommodation trailers in the marked area: corrugated body on a chassis, yellow base stripe, windows with louvres, roof AC units, entrance decks with canopies and stairs
function trailer(zc,cf){const g=G('camp',siteLayout.campX,.2,zc),Ln=9.5,W=3,H=2.7,Y=.9,wh=0xefeae0,st=0x6b7a90,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const n=32,pd=Ln/n,pt=[[-Ln/2,0]];for(let k=0;k<n;k++){const x0=-Ln/2+k*pd;pt.push([x0+.2*pd,0],[x0+.35*pd,-.04],[x0+.65*pd,-.04],[x0+.8*pd,0],[x0+pd,0])}
const sh=new THREE.Shape();sh.moveTo(pt[0][0],pt[0][1]);pt.forEach(q=>sh.lineTo(q[0],q[1]));pt.slice().reverse().forEach(q=>sh.lineTo(q[0],q[1]+.03));sh.closePath();
const wg=new THREE.ExtrudeGeometry(sh,{depth:H,bevelEnabled:false});wg.rotateX(-Math.PI/2);const wm=new THREE.MeshStandardMaterial({color:wh,roughness:.75,side:THREE.DoubleSide});
[1,-1].forEach(s=>{const m=new THREE.Mesh(wg,wm);m.position.set(s*W/2,Y,0);m.rotation.y=s*Math.PI/2;m.castShadow=m.receiveShadow=true;g.add(m);B(g,.03,.14,Ln,0xd9a21b,s*(W/2+.05),Y+.09,0)});
[-1,1].forEach(s=>B(g,W,H,.05,wh,0,Y+H/2,s*Ln/2,.1,.7));B(g,W,.1,Ln,rigColors.grey,0,Y+.05,0);
[-.9,.9].forEach(x=>B(g,.22,.26,Ln,0x3f464d,x,Y-.18,0,.6));for(let k=-4;k<=4;k++)B(g,2,.12,.14,0x3f464d,0,Y-.12,k*1.1,.6);
B(g,W+.4,.12,Ln+.5,0xf2f2ef,0,Y+H+.06,0,.1,.6);[-1,1].forEach(s=>B(g,.08,.14,Ln+.5,0xb7bcc2,s*(W/2+.2),Y+H+.05,0,.4));
cf.ac.forEach(z=>{B(g,1,.18,1.1,rigColors.steel,.1,Y+H+.2,z,.4);B(g,1,.55,1.1,0xe9ecef,.1,Y+H+.55,z,.1,.6);add(g,new THREE.TorusGeometry(.3,.03,6,18),rigColors.grey,.1,Y+H+.84,z,.5,.4).rotation.x=Math.PI/2;C(g,.27,.27,.02,0x2b2f33,.1,Y+H+.83,z,16,.5);B(g,.5,.02,.04,rigColors.grey,.1,Y+H+.85,z);B(g,.04,.02,.5,rigColors.grey,.1,Y+H+.85,z)});
[[-1,3.5],[.9,-3.7]].forEach(q=>C(g,.05,.05,.3,rigColors.steel,q[0],Y+H+.27,q[1],8,.6));
if(cf.mast)C(g,.04,.04,5,rigColors.alloy,-1,Y+H+2.6,2.2,6,.6);
const win=(s,z)=>{const x=s*(W/2+.06),y=Y+1.45;B(g,.08,1,1.2,0xdde1e4,x,y,z,.2,.5);B(g,.09,.8,1,0x1b2833,x+s*.01,y,z,.1,.3);B(g,.1,.8,.04,0xdde1e4,x+s*.01,y,z);B(g,.12,.3,1.3,0xdde1e4,x+s*.03,y+.72,z,.2,.5);[-.08,0,.08].forEach(o=>B(g,.13,.02,1.2,rigColors.alloy,x+s*.03,y+.72+o,z))};
cf.win.forEach(z=>win(1,z));cf.back.forEach(z=>win(-1,z));
cf.wac.forEach(z=>{B(g,.3,.5,.8,0xdde1e4,-W/2-.17,Y+.9,z,.2,.5);C(g,.2,.2,.04,0x3f464d,-W/2-.33,Y+.9,z,14,.5).rotation.z=Math.PI/2});
cf.doors.forEach(d=>{const z=d[0],big=d[1],hw=big?1.5:.65,dx=big?2.3:2.2;
B(g,.08,2,1,0x7d8a8a,W/2+.06,Y+1.1,z,.3,.5);B(g,.09,.5,.4,0x1b2833,W/2+.07,Y+1.6,z,.1,.3);B(g,.1,.06,.2,0x2b2f33,W/2+.1,Y+1.05,z+.35);
B(g,big?2:1.4,.07,2*hw+.2,0x55688a,W/2+(big?1:.7),Y+2.5,z,.4,.5).rotation.z=-.1;[-1,1].forEach(s=>C(g,.04,.04,1.6,0x4b5563,W/2+(big?1.95:1.35),Y+1.7,z+s*(hw-.1),6,.6));
B(g,big?1.6:1.1,.08,2*hw,0x707b8a,dx,Y-.04,z,.5,.5);
B(g,.05,.05,2*hw,rigColors.slate,W/2+(big?1.6:1.1),Y+.9,z);[-1,0,1].forEach(k=>C(g,.025,.025,.9,rigColors.slate,W/2+(big?1.6:1.1),Y+.45,z+k*hw,6,.6));
const sz=z+hw;for(let k=0;k<4;k++)B(g,big?.9:.8,.06,.3,0x707b8a,dx,Y-.04-(k+1)*.2,sz+.15+k*.3,.5,.5);
[-1,1].forEach(s=>{const x=dx+s*(big?.45:.4);strut(V3(x,Y+.9,sz),V3(x,Y+.1,sz+1.2),.025,rigColors.slate,g);strut(V3(x,Y,sz),V3(x,.1,sz+1.2),.03,rigColors.slate,g)});
B(g,big?1.6:1.1,.05,.05,rigColors.slate,dx,Y+.9,z-hw)});
if(cf.cross){B(g,.04,.5,.5,rigColors.offWhite,W/2+.1,Y+1.7,cf.cross);B(g,.05,.36,.1,0x1f9d55,W/2+.12,Y+1.7,cf.cross);B(g,.05,.1,.36,0x1f9d55,W/2+.12,Y+1.7,cf.cross);C(g,.09,.09,.45,rigColors.red,W/2+1.0,.45,cf.cross+.9,10,.4)}
if(cf.skirt)B(g,W+.05,.78,Ln,0xd8c9a4,0,.5,0,.3,.9);else{[3.0,3.9].forEach(z=>[-1,1].forEach(s=>{C(g,.42,.42,.3,0x1c1f22,s*1.2,.42,z,16,.9).rotation.z=Math.PI/2;C(g,.18,.18,.32,rigColors.steel,s*1.2,.42,z,10,.5).rotation.z=Math.PI/2}));[3.0,3.9].forEach(z=>C(g,.06,.06,2.4,0x3f464d,0,.42,z,8,.6).rotation.z=Math.PI/2);[-1,1].forEach(s=>C(g,.06,.06,.5,0x3f464d,s*1.2,.6,-4.1,8,.6))}}
trailer(siteLayout.trailersZ[0],{ac:[-2.4,2.4],win:[-2.3,3.4],back:[-3.2,.2,3.2],wac:[-1.6],doors:[[-3.6,0],[.6,1]]});
trailer(siteLayout.trailersZ[1],{ac:[-2.4,2.4],win:[-3.4,3.4],back:[-3.4,0,3.4],wac:[],doors:[[0,1]],skirt:1});
trailer(siteLayout.trailersZ[2],{ac:[-2.4,2.4],win:[-3.4,1.1],back:[-3.4,-1.2,1.2,3.4],wac:[2],doors:[[-1.2,0],[3.4,0]],cross:-2.3,mast:1});
const CG=G('camp',siteLayout.campX,.2,0);C(CG,.6,.6,2,0x6c8a73,0,1.05,30.75,16,.6).rotation.x=Math.PI/2;[-1,1].forEach(s=>{const m=add(CG,new THREE.SphereGeometry(.6,14,10),0x6c8a73,0,1.05,30.75+s*1,.6,.5);m.scale.z=.4});[-.6,.6].forEach(z=>B(CG,.9,.35,.15,0x3f464d,0,.4,30.75+z,.5));C(CG,.05,.05,.8,rigColors.steel,0,1.9,31.2,8,.6);
[-.5,.5].forEach(z=>{B(CG,.35,.9,.5,0x7f9a86,.5,.95,42.75+z,.3,.6);C(CG,.04,.04,.6,0x3f464d,.5,.3,42.75+z,6,.6)});
// muster point
// windsock
const WS=G('wind',siteLayout.windsock[0],0,siteLayout.windsock[1]);C(WS,.07,.07,9,rigColors.grey,0,4.5,0,8);const wp=G(null,0,9,0,WS);
for(let i=0;i<4;i++){const s=add(wp,new THREE.CylinderGeometry(.55-i*.1,.5-i*.1,.75,12,1,true),i%2?rigColors.white:0xf97316,.38+i*.75,0,0);s.rotation.z=Math.PI/2;s.material=mat(i%2?rigColors.white:0xf97316,0,.9).clone();s.material.side=2}
