function buildCrane({Y0}) {
  // ---- truck-mounted telescopic crane south of the bay, outriggers out, boom over the silo bay ----
  const cr=G('crane',siteLayout.crane[0],Y0,siteLayout.crane[1]),WHt=0xeceff2;cr.rotation.y=-Math.PI/2; // same spot and facing as before: carrier runs north-south west of the catwalk, cab faces south, boom points east; slew centre at the group origin
  // truck-mounted crane: the supplied "Mobile Crane" model (asset/crane.glb: original base, colours and textures; only the boom shortened), loaded at run time
  {const vis=G(null,0,0,0,cr);vis.userData.nocol=true;
   const px=new THREE.Mesh(new THREE.BoxGeometry(10.8,3.7,3.4),new THREE.MeshBasicMaterial({visible:false}));px.position.set(1.5,1.85,0);cr.add(px);
   window.__loadGLB=window.__loadGLB||(f=>new Promise((ok,no)=>{const go=()=>new THREE.GLTFLoader().load(f,ok,undefined,no);if(THREE.GLTFLoader)return go();const sc=document.createElement('script');sc.src='asset/GLTFLoader.js';sc.onload=go;sc.onerror=()=>no(new Error('asset/GLTFLoader.js missing'));document.head.appendChild(sc)}));
   window.__loadGLB('asset/crane.glb').then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});vis.add(g.scene)}).catch(e=>{console.warn('crane.glb not loaded',e);const m=new THREE.Mesh(new THREE.BoxGeometry(10.6,3.7,3.4),new THREE.MeshStandardMaterial({color:0x2e9a2e}));m.position.set(1.5,1.85,0);vis.add(m)})}
  [[-5,5.6],[-5,-5.6],[7.8,5.6],[7.8,-5.6]].forEach(q=>{C(cr,.2,.02,.6,0xf97316,q[0],.3,q[1],12,.2,.8);B(cr,.4,.04,.4,0x1f2328,q[0],.02,q[1])});
  // ---- crane danger zone (3-3-3 rule): supplied Meshy cone model in red + red/white barrier tape on a circle of radius = working radius + 3 m, one small walk-in gap ----
  {const CXs=-17.5,CZs=21.0,RW=6.8,RZ=RW+3.0;window.CRZ_DATA={x:CXs,z:CZs,r:RZ,rw:RW};
   const CNH=meshSpecs["cone"],CS=.38;
   
   const {geometry:cg,p,ix}=decodeRigMesh("cone",CNH);

   const cm=new THREE.MeshStandardMaterial({color:0x8a0606,emissive:0x3a0000,roughness:.55,metalness:.05});
   const tc=document.createElement('canvas');tc.width=128;tc.height=32;{const t=tc.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,128,32);t.fillStyle='#d01515';for(let i=-2;i<6;i++){t.beginPath();t.moveTo(i*32,32);t.lineTo(i*32+16,32);t.lineTo(i*32+16+32,0);t.lineTo(i*32+32,0);t.fill()}}
   const tt=new THREE.CanvasTexture(tc);tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.anisotropy=4;const tm=new THREE.MeshBasicMaterial({map:tt,side:2});
   const BR=G(null,0,0,0);BR.userData.id='crane';
   const GAPW=1.8,L=2*Math.PI*RZ,a0=Math.atan2(0-CZs,0-CXs),dg=GAPW/RZ/2,arc=2*Math.PI-2*dg,k=Math.ceil(arc*RZ/4.0),ang=[];
   for(let i=0;i<=k;i++)ang.push(a0+dg+arc*i/k);
   const pts=ang.map(a=>[CXs+Math.cos(a)*RZ,CZs+Math.sin(a)*RZ]);
   pts.forEach(pt=>{const c=new THREE.Mesh(cg,cm);c.scale.setScalar(CS);c.position.set(pt[0],Y0+.9516*CS,pt[1]);c.castShadow=c.receiveShadow=true;BR.add(c)});
   for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),geo=new THREE.PlaneGeometry(len,.12),uv=geo.attributes.uv;for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)*len/.35);
    const m=new THREE.Mesh(geo,tm);m.position.set((a[0]+b[0])/2,Y0+.6,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(dz,dx);m.raycast=()=>{};BR.add(m)}
  }
}
