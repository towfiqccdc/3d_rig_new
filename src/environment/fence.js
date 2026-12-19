// ===================== PERIMETER FENCE: 2.3 m chain-link, Y-arm posts every 3 m, razor-wire coil on top, opening at the gate =====================
function fence(){const g=G('fence',0,0,0),X=70,ZF=54.3,PH=2.5,H=2.3,GL=-44.7,GR=-37.3,t3=THREE;
 const cv1=document.createElement('canvas');cv1.width=cv1.height=64;{const q=cv1.getContext('2d');q.strokeStyle='#d6dbe0';q.lineWidth=3.4;q.beginPath();q.moveTo(0,32);q.lineTo(32,0);q.lineTo(64,32);q.lineTo(32,64);q.closePath();q.stroke()}
 const lt=new t3.CanvasTexture(cv1);lt.wrapS=lt.wrapT=t3.RepeatWrapping;lt.anisotropy=8;
 const cv2=document.createElement('canvas');cv2.width=384;cv2.height=128;{const q=cv2.getContext('2d');q.strokeStyle='#e4e8eb';q.lineWidth=2.6;for(let i=0;i<7;i++){q.beginPath();q.ellipse(i*64+32,64,46,58,0,0,7);q.stroke()}q.lineWidth=2;[40,88].forEach(y=>{q.beginPath();q.moveTo(0,y);q.lineTo(384,y);q.stroke()})}
 const ct=new t3.CanvasTexture(cv2);ct.wrapS=ct.wrapT=t3.RepeatWrapping;ct.anisotropy=8;
 const lm=new t3.MeshLambertMaterial({map:lt,alphaTest:.04,transparent:true,depthWrite:false,side:2,color:0xe6eaed}),cm=new t3.MeshLambertMaterial({map:ct,alphaTest:.04,transparent:true,depthWrite:false,side:2,color:0xf0f2f4});lm.userData.nowx=cm.userData.nowx=1;
 const runs=[[-X,-ZF,X,-ZF,0,-1],[-X,ZF,GL,ZF,0,1],[GR,ZF,X,ZF,0,1],[-X,-ZF,-X,ZF,-1,0],[X,-ZF,X,ZF,1,0]];
 const posts=[];
 runs.forEach(r=>{const dx=r[2]-r[0],dz=r[3]-r[1],len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len,np=Math.max(1,Math.round(len/3)),step=len/np,alx=Math.abs(ux)>.5;
  for(let i=0;i<=np;i++)posts.push([r[0]+ux*step*i,r[1]+uz*step*i,r[4],r[5]]);
  // chain-link panels, cut into chunks of up to 12 m (each one is a collider so nobody walks through the fence)
  const nc=Math.ceil(len/12),cl=len/nc;
  for(let c=0;c<nc;c++){const gm=new t3.PlaneGeometry(cl,H),uv=gm.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*cl/.13,uv.getY(k)*H/.13);
   const m=new t3.Mesh(gm,lm),mid=(c+.5)*cl;m.position.set(r[0]+ux*mid,.12+H/2,r[1]+uz*mid);m.rotation.y=alx?0:Math.PI/2;m.userData.perimeter=true;g.add(m)}
  // razor-wire coil strip and two barbed strands on top
  const cg=new t3.PlaneGeometry(len,.8),cu=cg.attributes.uv;for(let k=0;k<cu.count;k++)cu.setXY(k,cu.getX(k)*len/1.5,cu.getY(k));
  const cs=new t3.Mesh(cg,cm);cs.position.set((r[0]+r[2])/2,PH+.38,(r[1]+r[3])/2);cs.rotation.y=alx?0:Math.PI/2;cs.raycast=()=>{};g.add(cs);
  [-1,1].forEach(sd=>{const w=B(g,alx?len:.014,.014,alx?.014:len,0xc7ccd1,(r[0]+r[2])/2+r[4]*sd*.2,PH+.05,(r[1]+r[3])/2+r[5]*sd*.2,.8,.3);w.raycast=()=>{};w.castShadow=false})});

 // ---- sliding "pocket" gate in the fence opening: the leaf runs on a bottom rail and retracts sideways into the pocket (guide posts, rails and roof) inside the fence ----
 {const SG=G('slidegate',0,0,0),GW=GR-GL,zl=ZF-.32,GRN=0x1f5a3c,STE=0xaab2ba,CON=0xb9b5ab,nr=m=>{m.raycast=()=>{};return m},V3=(x,y,z)=>new t3.Vector3(x,y,z);
  // gate posts (concrete foot + heavy post) at both ends of the opening
  [GL-.1,GR+.1].forEach(x=>{B(SG,.5,.25,.5,CON,x,.325,ZF,.95,0);B(SG,.2,2.7,.2,rigColors.graphite,x,1.45,ZF,.6,.5);B(SG,.26,.1,.26,STE,x,2.85,ZF,.4,.6)});
  // pocket: rail along the ground and a guide beam on top, running from the opening back along the fence
  const pL=GL-GW-.5,pR=GR+.1,pc=(pL+pR)/2,pw=pR-pL;
  B(SG,pw,.08,.12,STE,pc,.24,zl,.4,.6);B(SG,pw,.1,.1,STE,pc,2.7,zl,.4,.6);
  [pL+.1,GL-GW*.5,GL-.4].forEach(x=>{B(SG,.12,2.6,.12,rigColors.graphite,x,1.5,zl,.6,.5);B(SG,.4,.14,.4,CON,x,.27,zl,.95,0)});
  B(SG,GW+.7,.05,.6,0x5a6470,GL-GW*.5-.15,2.78,zl-.05,.6,.5);                 // pocket roof (rain cover over the retracted leaf)
  // the leaf
  const LF=new t3.Group();LF.position.set(0,0,zl);SG.add(LF);GATE.leaf=LF;GATE.gw=GW+.2;
  const lc=GW/2+GL,H1=2.3,y0=.34,fr=(w,h,d,x,y)=>B(LF,w,h,d,GRN,x,y,0,.5,.3);
  fr(GW,.1,.07,lc,y0+.05);fr(GW,.1,.07,lc,y0+H1-.05);fr(.1,H1,.07,GL+.05,y0+H1/2);fr(.1,H1,.07,GR-.05,y0+H1/2);fr(.08,H1,.07,lc,y0+H1/2);
  strut(V3(GL+.1,y0+.1,0),V3(lc-.05,y0+H1-.1,0),.025,GRN,LF);strut(V3(lc+.05,y0+.1,0),V3(GR-.1,y0+H1-.1,0),.025,GRN,LF);
  [GL+GW*.28,GL+GW*.72].forEach(x=>fr(.06,H1,.05,x,y0+H1/2));
  const lg=new t3.PlaneGeometry(GW-.2,H1-.2),lu=lg.attributes.uv;for(let k=0;k<lu.count;k++)lu.setXY(k,lu.getX(k)*(GW-.2)/.13,lu.getY(k)*(H1-.2)/.13);const lp=new t3.Mesh(lg,lm);lp.position.set(lc,y0+H1/2,0);LF.add(lp);
  const cg2=new t3.PlaneGeometry(GW,.8),cu2=cg2.attributes.uv;for(let k=0;k<cu2.count;k++)cu2.setXY(k,cu2.getX(k)*GW/1.5,cu2.getY(k));const cp2=new t3.Mesh(cg2,cm);cp2.position.set(lc,y0+H1+.38,0);LF.add(cp2);
  [GL+.5,GR-.5].forEach(x=>{const w=new t3.Mesh(new t3.CylinderGeometry(.09,.09,.06,14),new t3.MeshStandardMaterial({color:0x2b2f33}));w.rotation.x=Math.PI/2;w.position.set(x,.28,.05);LF.add(w)});
  // sign on the leaf
  const sc=document.createElement('canvas');sc.width=512;sc.height=160;{const q=sc.getContext('2d');q.fillStyle='#f2b705';q.fillRect(0,0,512,160);q.fillStyle='#111';q.font='bold 44px Arial';q.textAlign='center';q.fillText('AUTHORISED ENTRY ONLY',256,70);q.font='bold 34px Arial';q.fillText('Keep clear of the sliding gate',256,120)}
  const sm=new t3.Mesh(new t3.PlaneGeometry(1.6,.5),new t3.MeshLambertMaterial({map:new t3.CanvasTexture(sc),side:2}));sm.position.set(lc,y0+1.3,.06);LF.add(sm);
  SG.traverse(m=>{if(m.isMesh&&(m.parent===LF||m.parent===SG)&&false)nr(m)});LF.traverse(m=>{if(m.isMesh)m.raycast=()=>{}})}
 // posts and Y arms (instanced: no collision, no shadow)
 const pg=new t3.CylinderGeometry(.05,.05,PH,8),ag=new t3.BoxGeometry(.05,.62,.05),pm=new t3.MeshStandardMaterial({color:0xc9ced3,metalness:.7,roughness:.4}),
 ip=new t3.InstancedMesh(pg,pm,posts.length),ia=new t3.InstancedMesh(ag,pm,posts.length*2),o=new t3.Object3D(),up=new t3.Vector3(0,1,0);
 posts.forEach((p,i)=>{o.position.set(p[0],PH/2,p[1]);o.quaternion.identity();o.updateMatrix();ip.setMatrixAt(i,o.matrix);
  [-1,1].forEach((sd,j)=>{const dir=new t3.Vector3(p[2]*sd*.57,.82,p[3]*sd*.57).normalize();o.position.set(p[0]+p[2]*sd*.17,PH-.12+.25,p[1]+p[3]*sd*.17);o.quaternion.setFromUnitVectors(up,dir);o.updateMatrix();ia.setMatrixAt(i*2+j,o.matrix)})});
 ip.castShadow=ia.castShadow=false;g.add(ip);g.add(ia)}
