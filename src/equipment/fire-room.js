// Walk-in fire room, front facing the rig (-Z).
;(()=>{
 const [cx,cz]=siteLayout.fireRoom,g=G('fireroom',cx,0,cz);
 // Collision checks nocol on ancestors, so keep the visual shell under this group.
 const decor=new THREE.Group();
 decor.userData.nocol=true;
 g.add(decor);
 const L=13.4,D=5.4,T=.12,FL=.24,H=2.9,CE=FL+H,front=-D/2;
 const door=-1.5,width=1.6,height=2.2,left=door-width/2,right=door+width/2;
 const paint=color=>new THREE.MeshStandardMaterial({color,roughness:.68,metalness:.15});
 const red=paint(0xc82025),trim=paint(0xf4f4f1),lining=paint(0xf3f1ea);
 const steel=paint(0x808994),dark=paint(rigColors.charcoal);
 function box(w,h,d,m,x,y,z,solid=false){
  const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
  o.position.set(x,y,z);
  o.castShadow=o.receiveShadow=true;
  (solid?g:decor).add(o);
  return o;
 }
 box(L,.08,D,steel,0,FL-.04,0,true);
 box(L+.12,.12,D+.12,[red,red,red,lining,red,red],0,CE+.06,0,true);

 // Solid wall sections give the opening its own jambs and lintel. Batch the
 // trapezoidal ribs into a single decorative mesh with the camp's fold pitch.
 const ribs=[],pitch=9.5/32;
 function wall(alongX,side,a,b,bottom=FL){
  const edge=side*(alongX?D:L)/2,mid=(a+b)/2,h=CE-bottom;
  const mats=[red,red,red,red,red,red];
  mats[(alongX?4:0)+(side>0?1:0)]=lining;
  const center=edge-side*T/2;
  box(alongX?b-a:T,h,alongX?T:b-a,mats,alongX?mid:center,bottom+h/2,alongX?center:mid,true);
  const point=(u,y,d)=>alongX?[u,y,edge+side*d]:[edge+side*d,y,u];
  const origin=alongX?-L/2:front+T;
  for(let i=Math.floor((a-origin)/pitch);origin+i*pitch<b;i++){
   const start=origin+i*pitch;
   const profile=[[.2,0],[.35,.04],[.65,.04],[.8,0]];
   for(let k=1;k<profile.length;k++){
    const [p,d]=profile[k-1],[q,e]=profile[k];
    const u=start+p*pitch,v=start+q*pitch,lo=Math.max(a,u),hi=Math.min(b,v);
    if(hi-lo<1e-6)continue;
    const depth=x=>d+(e-d)*(x-u)/(v-u);
    const [l,r]=(alongX?side:-side)>0?[lo,hi]:[hi,lo];
    const A=point(l,bottom,depth(l)),B=point(r,bottom,depth(r));
    const C=point(r,CE,depth(r)),E=point(l,CE,depth(l));
    ribs.push(...A,...B,...C,...A,...C,...E);
   }
  }
 }
 wall(true,-1,-L/2,left);
 wall(true,-1,left,right,FL+height);
 wall(true,-1,right,L/2);
 wall(true,1,-L/2,L/2);
 for(const s of [-1,1]){
  wall(false,s,front+T,D/2-T);
  for(const t of [-1,1])box(.18,H,.18,trim,s*(L/2-.03),FL+H/2,t*(D/2-.03));
  box(L+.18,.12,.04,trim,0,CE+.025,s*(D/2+.07));
  box(.04,.12,D+.1,trim,s*(L/2+.07),CE+.025,0);
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(ribs,3));
 geo.computeVertexNormals();
 const folds=new THREE.Mesh(geo,red);
 folds.castShadow=folds.receiveShadow=true;
 decor.add(folds);

 for(const s of [-1,1])box(.1,height,.22,trim,door+s*(width/2+.05),FL+height/2,front+.02);
 box(width+.2,.09,.22,trim,door,FL+height+.045,front+.02);
 box(width,.04,.24,steel,door,FL-.02,front-.12);

 // Keep the inventory face entirely blank for future content.
 const boardX=door+2,boardY=FL+1.38;
 box(1.76,1.26,.06,dark,boardX,boardY,front-.07);
 box(1.68,1.18,.018,new THREE.MeshBasicMaterial({color:0xffffff}),boardX,boardY,front-.102);

 const canvas=document.createElement('canvas');
 canvas.width=1024;canvas.height=128;
 const q=canvas.getContext('2d');
 q.fillStyle='#94151a';q.fillRect(0,0,1024,128);
 q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';
 q.font='bold 90px Arial,sans-serif';
 q.fillText('Fire Fighting Room',512,66,980);
 const tex=new THREE.CanvasTexture(canvas);
 tex.anisotropy=8;
 box(3.92,.54,.06,trim,door,FL+2.58,front-.07);
 const plate=new THREE.Mesh(new THREE.PlaneGeometry(3.84,.48),new THREE.MeshBasicMaterial({map:tex}));
 plate.rotation.y=Math.PI;
 plate.position.set(door,FL+2.58,front-.103);
 decor.add(plate);
})();
