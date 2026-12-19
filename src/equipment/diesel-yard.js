// bunded diesel yard: concrete kerb + liner holding both containers, flameproof transfer pump skid with hose reel, earthing point, signs, extinguishers, crash bollards
function mkSign(t1,t2,t3,x,y,z,ry,p){const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext&&c.getContext('2d');let m;
if(q){q.fillStyle='#f8fafc';q.fillRect(0,0,512,320);q.fillStyle='#b91c1c';q.fillRect(0,0,512,90);q.fillStyle='#fff';q.font='bold 54px sans-serif';q.textAlign='center';q.fillText('DANGER',256,66);q.fillStyle='#111';q.font='bold 40px sans-serif';q.fillText(t1,256,160);q.font='32px sans-serif';q.fillText(t2,256,215);q.font='28px sans-serif';q.fillText(t3,256,270);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}else m=new THREE.MeshBasicMaterial({color:0xf8fafc});
const s=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),m);s.position.set(x,y,z);s.rotation.y=ry;s.raycast=()=>{};p.add(s);C(p,.04,.04,y-.4,rigColors.darkSteel,x,(y-.4)/2,z-.03*Math.cos(ry),6,.6)}
function oilYard(cx,cz){const g=G('oilstore'),YL=rigColors.yellow,CN=0xa9a49a,LN=0x15171a,SKc=rigColors.charcoal,CUc=0xb87333,x0=cx-8.6,x1=cx+9.4,z0=cz-6.6,z1=cz+6.6,mx=(x0+x1)/2,mz=(z0+z1)/2;
const pl=(pts,r,c)=>pts.forEach((q,i)=>{if(i){strut(V(...pts[i-1]),V(...q),r,c,g);if(i<pts.length-1)add(g,new THREE.SphereGeometry(r*1.05,8,6),c,q[0],q[1],q[2],.5,.6)}});
B(g,x1-x0+.5,.06,z1-z0+.5,0xb7ad98,mx,.03,mz,.1,.9);B(g,x1-x0-.2,.03,z1-z0-.2,LN,mx,.075,mz,.2,.6);
[z0-.125,z1+.125].forEach(z=>B(g,x1-x0+.5,.55,.25,CN,mx,.275,z,.1,.9));[x0-.125,x1+.125].forEach(x=>B(g,.25,.55,z1-z0,CN,x,.275,mz,.1,.9));
B(g,.6,.28,1.2,CN,x0-.55,.14,cz,.1,.9);B(g,.6,.28,1.2,CN,x0+.45,.14,cz,.1,.9); // steps over the kerb at the west entrance
B(g,.6,.06,.6,0x0b0d10,x0+.8,.09,z0+.8,.2,.6);strut(V(x0+.8,.08,z0+.8),V(x0+.8,.2,z0-.5),.03,SKc,g);B(g,.14,.14,.14,rigColors.frameSteel,x0+.8,.2,z0-.35,.7,.4);B(g,.06,.2,.06,rigColors.red,x0+.8,.38,z0-.35);B(g,.07,.07,.05,rigColors.yellow,x0+.8,.3,z0-.28); // rain sump, drain pipe, locked valve
// transfer pump skid (flameproof motor), suction manifold from both containers, filter, meter, hose reel, nozzle
const px=cx+8;B(g,2,.1,1.6,rigColors.yellow,px,.11,cz,.4,.6);B(g,1.6,.12,1.2,SKc,px,.22,cz,.6,.5);
C(g,.22,.22,.6,rigColors.blue,px+.45,.5,cz,16,.5).rotation.z=Math.PI/2;[.25,.38,.5,.62,.75].forEach(u=>add(g,new THREE.TorusGeometry(.225,.012,6,16),0x1c4fa0,px+.15+u*.6,.5,cz,.5,.5).rotation.y=Math.PI/2);B(g,.2,.15,.2,SKc,px+.45,.78,cz,.5,.5);
C(g,.2,.2,.3,0x8a2b2b,px-.15,.5,cz,16,.5).rotation.z=Math.PI/2;
pl([[cx+6.1,1.3,cz-2.8],[cx+6.7,1.3,cz-2.8],[cx+6.7,1.3,cz+2.8],[cx+6.1,1.3,cz+2.8]],.06,rigColors.frameSteel);pl([[cx+6.7,1.3,cz],[cx+6.7,.5,cz],[px-.3,.5,cz]],.06,rigColors.frameSteel);
[[cz-2.8],[cz+2.8]].forEach(q=>{B(g,.14,.14,.14,rigColors.frameSteel,cx+6.4,1.3,q[0],.7,.4);B(g,.04,.2,.04,rigColors.red,cx+6.4,1.5,q[0])});
C(g,.16,.16,.7,rigColors.grey,px-.15,.65,cz+.5,14,.6);pl([[px-.15,.7,cz],[px-.15,1.1,cz],[px-.15,1.1,cz+.5]],.05,rigColors.frameSteel);B(g,.3,.3,.25,0x2f3b4a,px-.15,.4,cz+1.0,.5,.5);B(g,.18,.1,.02,0x0b0d10,px-.15,.5,cz+1.13);
C(g,.35,.35,.3,rigColors.red,px-.2,1.1,cz+1.9,18,.5).rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(.38,.06,8,20),rigColors.ink,px-.2,1.1,cz+1.9,.2,.9).rotation.y=Math.PI/2;[-.22,.22].forEach(u=>B(g,.05,1.2,.6,SKc,px-.2+u,.6,cz+1.9,.6,.5));
B(g,.12,.3,.1,rigColors.frameSteel,px+.6,1.0,cz+1.5);C(g,.03,.03,.3,rigColors.ink,px+.6,1.15,cz+1.5,8,.6).rotation.z=Math.PI/2;
B(g,.2,.3,.12,YL,px+.95,1.3,cz-1.2);C(g,.05,.05,.04,rigColors.red,px+.95,1.3,cz-1.13,10,.4).rotation.x=Math.PI/2;C(g,.04,.04,1.3,rigColors.frameSteel,px+.95,.65,cz-1.2,6,.6);
// static earthing point with copper strap and earth rod, extinguishers, spill kit
C(g,.04,.04,1,rigColors.frameSteel,x0+1.5,.5,cz-2,6,.6);B(g,.4,.25,.08,CUc,x0+1.5,1.0,cz-2,.8,.4);strut(V(x0+1.5,.9,cz-2),V(x0+1.5,.1,cz-1.6),.015,CUc,g);C(g,.012,.012,1,CUc,x0+1.5,.05,cz-1.6,6,.8);
[[x0+1.3,z0+1.3],[px+.9,cz+2.8],[cx+6.4,z1-1.2]].forEach(q=>{C(g,.1,.1,.5,rigColors.red,q[0],.45,q[1],10,.4);C(g,.04,.04,.12,SKc,q[0],.76,q[1],6,.5);B(g,.3,.05,.3,rigColors.darkSteel,q[0],.1,q[1])});
B(g,.8,.55,.5,YL,x0+2.2,.35,z1-1,.4,.6);B(g,.82,.06,.52,SKc,x0+2.2,.65,z1-1,.4,.6);
// signs on three sides and crash bollards at the corners
mkSign('DIESEL STORE','Flammable - no smoking','No ignition sources',x0-1.3,1.9,cz+2.2,-Math.PI/2,g);mkSign('DIESEL STORE','Flammable - no smoking','Authorised persons only',cx,1.9,z0-1.3,Math.PI,g);mkSign('DIESEL STORE','Flammable - no smoking','Authorised persons only',cx,1.9,z1+1.3,0,g);
[x0-.8,x1+.8].forEach(x=>[z0-.8,z1+.8].forEach(z=>{C(g,.12,.12,1,rigColors.frameSteel,x,.5,z,12,.6);C(g,.125,.125,.22,YL,x,.82,z,12,.6)}))}
