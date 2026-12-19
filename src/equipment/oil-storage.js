// containerised oil storage: corrugated side walls, raised door panel with handles, end doors with lock bars, roof deck with handrails, gate opening and ladder at one end
function oilStore(x,z,f){const g=G('oilstore',x,0,z),wc=0x8c969e,dc=0x717c85,rc=rigColors.frameSteel,sk=0x3a3f44;
const pts=[[-6,0]];for(let k=0;k<24;k++){const x0=-6+k*.5;pts.push([x0+.1,0],[x0+.18,-.07],[x0+.32,-.07],[x0+.4,0],[x0+.5,0])}
const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);pts.forEach(q=>sh.lineTo(q[0],q[1]));pts.slice().reverse().forEach(q=>sh.lineTo(q[0],q[1]+.03));sh.closePath();
const wg=new THREE.ExtrudeGeometry(sh,{depth:2.4,bevelEnabled:false});wg.rotateX(-Math.PI/2);const wm=new THREE.MeshStandardMaterial({color:wc,roughness:.7,metalness:.3,side:THREE.DoubleSide});
[1,-1].forEach(s=>{const m=new THREE.Mesh(wg,wm);m.position.set(0,.4,s*1.3);if(s<0)m.rotation.y=Math.PI;m.castShadow=m.receiveShadow=true;g.add(m)});
B(g,12.6,.3,2.9,sk,0,.15,0,.6);[-1,1].forEach(a=>[-1,1].forEach(b=>{B(g,.4,.35,.4,0x2b2f33,a*6.1,.2,b*1.3,.6);B(g,.4,.35,.4,0x2b2f33,a*6.1,2.75,b*1.3,.6)}));
[-1,1].forEach(b=>{B(g,12.2,.14,.14,0x6b747c,0,2.78,b*1.33,.5);B(g,12.2,.14,.14,0x6b747c,0,.45,b*1.33,.5)});
B(g,.05,2.4,2.5,wc,6.07,1.6,0,.4);B(g,.05,2.4,2.5,wc,-6.07,1.6,0,.4);
[-.55,.55].forEach(b=>{B(g,.06,2.2,1.1,dc,-6.11,1.6,b,.4);C(g,.03,.03,2.2,rigColors.steel,-6.17,1.6,b*.2+(b>0?-.05:.05),8,.6)});
B(g,.08,.1,.3,0x2b2f33,-6.16,1.5,0);
B(g,6.6,2.3,.07,dc,-.7,1.6,f*1.43,.4);[...Array(12).keys()].forEach(k=>B(g,.07,2.1,.04,0x626c75,-3.65+k*.55,1.6,f*1.47,.4));
[-.9,.5].forEach(o=>B(g,.35,.07,.07,0x2b2f33,-.7+o,1.5,f*1.52,.7));
B(g,12.4,.14,2.9,0x6f7a84,0,2.88,0,.5);B(g,12.3,.25,2.8,0x5c666f,0,2.7,0,.5);
[-1.4,1.4].forEach(zz=>{[...Array(9).keys()].forEach(k=>B(g,.07,1.05,.07,rc,-6+k*1.5,3.48,zz));B(g,12.4,.07,.07,rc,0,4,zz);B(g,12.4,.07,.07,rc,0,3.5,zz);B(g,12.4,.1,.03,rc,0,3.02,zz)});
B(g,.07,1.05,.07,rc,6.1,3.48,0);[4,3.5].forEach(y=>B(g,.07,.07,2.8,rc,6.1,y,0));
[-1,1].forEach(b=>{B(g,.07,1.05,.07,rc,-6.1,3.48,b*.6);[4,3.5].forEach(y=>B(g,.07,.07,.8,rc,-6.1,y,b*1.0))});
[-1.4,0,1.4].forEach(zz=>B(g,.07,1.05,.07,rc,4.6,3.48,zz));[4,3.5].forEach(y=>B(g,.07,.07,2.8,rc,4.6,y,0));
[-.25,.25].forEach(zz=>C(g,.03,.03,2.7,rigColors.steel,-6.3,1.65,zz,8,.6));for(let k=0;k<8;k++)C(g,.025,.025,.5,rigColors.steel,-6.3,.7+k*.3,0,6,.6).rotation.x=Math.PI/2}
