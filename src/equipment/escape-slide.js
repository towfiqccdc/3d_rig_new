let slideChain;
function deckChainGate(parent,x,z,span,yaw,count,sag){
 const gate=new THREE.Group();
 gate.position.set(x,FH,z);
 gate.rotation.y=yaw;
 parent.add(gate);
 const barrier=new THREE.Mesh(new THREE.BoxGeometry(span,2.2,.1),new THREE.MeshBasicMaterial({visible:false}));
 barrier.position.y=1.1;
 barrier.userData.nostand=true;
 gate.add(barrier);

 const chain=new THREE.Group();
 gate.add(chain);
 const end=span/2-.064, height=.92;
 const path=new THREE.QuadraticBezierCurve3(
  new THREE.Vector3(-end,height,0),new THREE.Vector3(0,height-2*sag,0),new THREE.Vector3(end,height,0));
 // Extend both halves of a torus to form straight sides with round ends.
 const pitch=path.getLength()/(count+1), radius=.033, wire=.011;
 const link=new THREE.TorusGeometry(radius,wire,8,18), pos=link.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x0=pos.getX(i);
  pos.setX(i,x0+Math.sign(x0)*(pitch/2+wire-radius));
 }
 const links=new THREE.InstancedMesh(link,new THREE.MeshStandardMaterial({metalness:.32,roughness:.38}),count);
 const pose=new THREE.Object3D(), red=new THREE.Color(rigColors.red), white=new THREE.Color(rigColors.white);
 for(let i=0;i<count;i++){
  const t=(i+1)/(count+1), tangent=path.getTangentAt(t);
  pose.position.copy(path.getPointAt(t));
  pose.rotation.set(.24+(i%2)*Math.PI/2,0,Math.atan2(tangent.y,tangent.x),'ZXY');
  pose.updateMatrix();
  links.setMatrixAt(i,pose.matrix);
  links.setColorAt(i,Math.min(i,count-1-i)%7>=5?white:red);
 }
 links.castShadow=links.receiveShadow=true;
 chain.add(links);
 for(const side of [-1,1]){
  const steel=0x84909c;
  C(chain,.054,.054,.084,steel,side*span/2,height,0,16,.78,.32);
  const eye=add(chain,new THREE.TorusGeometry(pitch/2+wire,.012,8,20),steel,side*end,height,0,.76,.3);
  eye.rotation.x=.24+(side<0?Math.PI/2:0);
  C(chain,.019,.019,.116,0x475462,side*(span/2-.036),height,0,6,.74,.35).rotation.x=Math.PI/2;
 }
 chain.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});
 return chain;
}

function escapeSlide(){const g=G('escapeslide',0,0,0),YE=0xf5c400,YD=0xc99700,RDz=rigColors.red,FH2=FH,th=40*Math.PI/180,xs=-12.7,zs=5.2,L=(FH2-.8)/Math.sin(th),W2=1.3;
// landing platform bolted to the left face of the rig floor, gate and rails
B(g,1.9,.1,W2+.6,YE,-11.9,FH2-.05,zs,.4,.6);[-1,1].forEach(u=>B(g,1.9,1.05,.06,YE,-11.9,FH2+.5,zs+u*(W2/2+.27),.4,.6));
[-1,1].forEach(u=>C(g,.03,.03,1.05,YD,-10.95,FH2+.5,zs+u*(W2/2+.1),6,.5));{
deckChainGate(F,0,9.4,3.6,0,40,.25);
slideChain=deckChainGate(g,-10.95,zs,W2+.2,-Math.PI/2,16,.2);
const sg2=B(g,.03,.42,.62,rigColors.red,-8.92,FH2+.78,3.62,.2,.6);const cs=document.createElement('canvas');cs.width=256;cs.height=170;const q=cs.getContext&&cs.getContext('2d');
if(q){q.fillStyle='#c81e1e';q.fillRect(0,0,256,170);q.fillStyle='#fff';q.font='bold 38px sans-serif';q.textAlign='center';q.fillText('EMERGENCY',128,48);q.fillText('ESCAPE',128,92);q.font='24px sans-serif';q.fillText('Press F to slide',128,136);
const pl=new THREE.Mesh(new THREE.PlaneGeometry(.6,.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cs)}));pl.position.set(-8.895,FH2+.78,3.62);pl.rotation.y=Math.PI/2;pl.raycast=()=>{};g.add(pl)}}
B(g,.04,.5,.9,0x0f7a3b,-11.9,FH2+1.7,zs+W2/2+.3,.1,.7);C(g,.03,.03,.7,rigColors.frameSteel,-11.9,FH2+1.2,zs+W2/2+.3,6,.6);
// the chute hangs from the platform: no ground supports. Outer group turns the slide toward -x, inner group tilts it down
const go=new THREE.Group();go.position.set(xs,FH2,zs);go.rotation.y=-Math.PI/2;g.add(go);const gs=new THREE.Group();gs.userData.chute=true;gs.rotation.x=th;go.add(gs);
B(gs,W2,.06,L,YE,0,-.03,L/2,.4,.45);[-1,1].forEach(u=>{B(gs,.1,.42,L,YE,u*(W2/2+.05),.18,L/2,.4,.5);B(gs,.14,.06,L,YD,u*(W2/2+.05),.4,L/2,.4,.5)});
for(let k=1;k<=8;k++)B(gs,W2,.02,.03,YD,0,.002,k*L/9,.3,.6);
// soft landing: inflated safety cushion made of rounded cells
const xe=xs-L*Math.cos(th),mxs=xe-1.7;const mc=0xf97316,mw=2.8,ml=3.6;
B(g,ml+.2,.04,mw+.2,0x1f2328,mxs,.02,zs,.2,.9);B(g,ml-.5,.5,mw-.5,mc,mxs,.3,zs,.1,.85);
[-1,1].forEach(u=>{C(g,.27,.27,ml-.5,mc,mxs,.28,zs+u*(mw/2-.27),14,.1,.85).rotation.z=Math.PI/2;C(g,.27,.27,mw-.5,mc,mxs+u*(ml/2-.27),.28,zs,14,.1,.85).rotation.x=Math.PI/2});
[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(q=>add(g,new THREE.SphereGeometry(.27,10,8),mc,mxs+q[0]*(ml/2-.27),.28,zs+q[1]*(mw/2-.27),.1,.85));
for(let k=-2;k<=2;k++)B(g,.04,.52,mw-.6,0xc2410c,mxs+k*.6,.3,zs,.1,.9);
B(g,.5,.02,mw-.6,0xf5f5f5,mxs+ml/2-.8,.57,zs);
// assembly sign beside the mat
B(g,.9,.6,.04,0x0f7a3b,mxs-.5,1.7,zs+mw/2+.8,.1,.7);C(g,.03,.03,1.7,rigColors.frameSteel,mxs-.5,.85,zs+mw/2+.78,6,.6);B(g,.5,.5,.05,rigColors.white,mxs-.5,1.7,zs+mw/2+.83)}
