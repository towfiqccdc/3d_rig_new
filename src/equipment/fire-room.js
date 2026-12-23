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

 // Equipment list board: rows come from data/fire-room-equipment.xlsx (run repack.py after editing it).
 const rows=typeof fireRoomEquipment!=='undefined'?fireRoomEquipment:[];
 const qty=k=>rows.filter(r=>r.key===k).reduce((n,r)=>n+(+r.qty||0),0),row=k=>rows.find(r=>r.key===k)||{};
 const boardX=door+2,boardY=FL+1.38;
 box(1.76,1.26,.06,dark,boardX,boardY,front-.07);
 box(1.68,1.18,.018,new THREE.MeshBasicMaterial({color:0xffffff}),boardX,boardY,front-.102);
 {const cw=1344,ch=944,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const q=cv.getContext('2d');
  q.fillStyle='#f6f5f0';q.fillRect(0,0,cw,ch);q.fillStyle='#94151a';q.fillRect(0,0,cw,120);
  q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='bold 62px Arial,sans-serif';q.fillText('FIRE FIGHTING ROOM - EQUIPMENT LIST',cw/2,62,cw-60);
  const list=rows.slice(0,12),top=134,hh=66,rh=Math.min(88,(ch-top-hh-24)/Math.max(list.length,1)),fs=Math.round(rh*.52);
  q.fillStyle='#2b3138';q.fillRect(24,top,cw-48,hh);q.fillStyle='#fff';q.font='bold 40px Arial,sans-serif';q.textBaseline='middle';
  q.textAlign='left';q.fillText('No',48,top+hh/2);q.fillText('Item',150,top+hh/2);q.fillText('Size',880,top+hh/2);q.textAlign='right';q.fillText('Qty',cw-52,top+hh/2);
  list.forEach((r,i)=>{const y=top+hh+i*rh;q.fillStyle=i%2?'#ffffff':'#e9e7df';q.fillRect(24,y,cw-48,rh);q.fillStyle='#1c2127';q.font='bold '+fs+'px Arial,sans-serif';
   q.textAlign='left';q.fillText(String(i+1),48,y+rh/2+2);q.fillText(r.item||'',150,y+rh/2+2,700);q.fillText(r.size||'',880,y+rh/2+2,260);
   q.textAlign='right';q.fillText(String(r.qty),cw-52,y+rh/2+2)});
  q.fillStyle='#94151a';q.fillRect(24,top+hh+list.length*rh,cw-48,4);
  const bt=new THREE.CanvasTexture(cv);bt.anisotropy=8;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.68,1.18),new THREE.MeshBasicMaterial({map:bt}));
  face.rotation.y=Math.PI;face.position.set(boardX,boardY,front-.114);decor.add(face)}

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
 // ---- contents and interior finish: counts come from data/fire-room-equipment.xlsx (fireRoomEquipment) ----
 {
  const inner=D/2-T,wz=inner-.04,Y=FL,xe=L/2-T,W=L-2*T;   // back wall inner face at z=+inner, east wall at x=+xe
  const wood=paint(0x8a5a2b),pole=paint(0xc9a227),bucketRed=paint(0xd11f26);
  const add=(geo,m,x,y,z,p=decor,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const cyl=(r,h,seg=10)=>new THREE.CylinderGeometry(r,r,h,seg),bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  const plane=(w,h,m,x,y,z,rx,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;decor.add(o);return o};
  let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;   // fixed seed: same texture every load
  const ctex=(w,h,draw,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
  const speck=(q,w,h,n,a,b)=>{for(let i=0;i<n;i++){q.fillStyle=rnd()<.5?a:b;q.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}};

  // interior finish: painted panel walls with a dark dado, epoxy floor, LED battens, two warm room lights
  const wallT=ctex(512,620,(q,w,h)=>{q.fillStyle='#ece9df';q.fillRect(0,0,w,h);speck(q,w,h,1400,'rgba(120,112,96,.10)','rgba(255,255,255,.18)');
   q.fillStyle='#59626b';q.fillRect(0,396,w,h-396);speck(q,w,h,900,'rgba(0,0,0,.14)','rgba(255,255,255,.08)');
   q.fillStyle='#b3191e';q.fillRect(0,386,w,11);q.fillStyle='#f4f4f1';q.fillRect(0,397,w,3);
   q.fillStyle='rgba(70,66,56,.28)';q.fillRect(0,0,3,h);q.fillRect(w-1,0,1,h)},1,1);
  const wallM=len=>{const t=wallT.clone();t.needsUpdate=true;t.repeat.set(len/2.4,1);return new THREE.MeshStandardMaterial({map:t,roughness:.9,metalness:0})};
  plane(W,H,wallM(W),0,FL+H/2,inner-.004,0,Math.PI);
  plane(D-2*T,H,wallM(D-2*T),xe-.004,FL+H/2,0,0,-Math.PI/2);
  plane(D-2*T,H,wallM(D-2*T),-xe+.004,FL+H/2,0,0,Math.PI/2);
  plane(left+xe,H,wallM(left+xe),(left-xe)/2,FL+H/2,front+T+.004,0,0);
  plane(xe-right,H,wallM(xe-right),(right+xe)/2,FL+H/2,front+T+.004,0,0);
  const floorT=ctex(512,512,(q,w,h)=>{q.fillStyle='#6d737a';q.fillRect(0,0,w,h);speck(q,w,h,5000,'rgba(255,255,255,.10)','rgba(0,0,0,.16)');
   q.fillStyle='rgba(40,44,48,.55)';q.fillRect(0,0,3,h);q.fillRect(0,0,w,3);q.fillRect(w/2-1,0,2,h);q.fillRect(0,h/2-1,w,2)},W/2,(D-2*T)/2);
  plane(W,D-2*T,new THREE.MeshStandardMaterial({map:floorT,roughness:.5,metalness:.1}),0,FL+.003,0,-Math.PI/2,0);
  plane(W,D-2*T,new THREE.MeshStandardMaterial({color:0xeceae2,emissive:0xa4a39c,roughness:.95,metalness:0}),0,CE-.003,0,Math.PI/2,0);   // ceiling lining, lifted so the sandy ground bounce does not tint it
  const tube=new THREE.MeshBasicMaterial({color:0xfff6e0}),hous=paint(0xdadcd8),hg=bx(1.28,.04,.2),tg=bx(1.2,.02,.12);
  for(const z of [-1.2,1.2])for(const x of [-5.2,-2.6,0,2.6,5.2]){add(hg,hous,x,CE-.02,z);add(tg,tube,x,CE-.045,z).castShadow=false}
  for(const x of [-3.4,3.4]){const l=new THREE.PointLight(0xfff0d8,1.3,9,1.4);l.position.set(x,CE-.4,0);l.userData.room=1;g.add(l)}
  {const ex=ctex(256,96,(q,w,h)=>{q.fillStyle='#0a7a3a';q.fillRect(0,0,w,h);q.fillStyle='#fff';q.fillRect(0,0,w,5);q.fillRect(0,h-5,w,5);q.font='bold 66px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('EXIT',w/2,h/2+2,w-20)},1,1);
   plane(.5,.19,new THREE.MeshBasicMaterial({map:ex}),door,FL+2.56,front+T+.01,0,0)}

  // tool wall (back wall, west end): shovels, axes, then two or three hook poles above
  const nSh=Math.min(qty('shovel'),8),nAx=Math.min(qty('axe'),3),nHk=Math.min(qty('hook'),3);
  const t0=-6.4,shEnd=t0+.4+nSh*.3-.15,axs=shEnd+.35,axEnd=nAx?axs+(nAx-1)*.5+.25:shEnd;
  const tw=Math.max(2.9,axEnd-t0+.2),tc=t0+tw/2;
  add(bx(tw,1.6,.04),dark,tc,Y+1.35,wz+.02);
  if(nSh){add(bx(nSh*.3+.2,.05,.06),steel,t0+.4+(nSh-1)*.15,Y+1.95,wz-.02);                // shovel bar
   const shG=[cyl(.016,1.0),bx(.19,.28,.012),bx(.12,.03,.03)];
   for(let i=0;i<nSh;i++){const gr=new THREE.Group();gr.position.set(t0+.4+i*.3,Y+1.93,wz-.05);decor.add(gr);
    add(shG[0],wood,0,-.5,0,gr);add(shG[1],steel,0,-1.14,0,gr);add(shG[2],dark,0,.0,0,gr);add(bx(.025,.07,.025),steel,0,-.98,0,gr)}}
  if(nAx){const axG=[cyl(.016,.8),bx(.17,.1,.025)];                                          // axes hang head up from a bar
   add(bx(nAx*.5+.1,.05,.06),steel,axs+(nAx-1)*.25,Y+1.5,wz-.02);
   for(let i=0;i<nAx;i++){const gr=new THREE.Group();gr.position.set(axs+i*.5,Y+1.5,wz-.06);decor.add(gr);
    add(axG[0],wood,0,-.42,0,gr);add(axG[1],steel,.04,-.03,0,gr);add(bx(.05,.14,.03),dark,-.045,-.03,0,gr)}}
  for(let i=0;i<nHk;i++){const y=Y+2.28+i*.22;[tc-1.25,tc+1.25].forEach(x=>add(bx(.05,.1,.12),steel,x,y,wz-.06));
   const gr=new THREE.Group();gr.position.set(tc,y+.07,wz-.1);decor.add(gr);
   add(cyl(.02,2.6),pole,0,0,0,gr,0,Math.PI/2);                                              // pole
   const hk=add(new THREE.TorusGeometry(.09,.012,6,12,Math.PI*1.4),dark,1.34,-.07,0,gr);hk.rotation.z=-.3;
   add(new THREE.ConeGeometry(.018,.14,6),dark,1.31,.08,0,gr,0,-Math.PI/2)}                  // iron hook and spike at one end
  // fire buckets: red, "FIRE" band, hung on a rail after the tool wall
  const bkStart=t0+tw+.3,nBk=Math.max(0,Math.min(qty('bucket'),Math.floor((1.1-bkStart)/.4)));
  if(nBk){const bk=document.createElement('canvas');bk.width=128;bk.height=64;{const q=bk.getContext('2d');q.fillStyle='#f4f4f1';q.fillRect(0,0,128,64);q.fillStyle='#c4161c';q.font='bold 46px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('FIRE',64,34)}
   const bt=new THREE.CanvasTexture(bk),bandM=new THREE.MeshStandardMaterial({map:bt,roughness:.6,metalness:0});
   const bkG=new THREE.CylinderGeometry(.16,.12,.28,16),hdG=new THREE.TorusGeometry(.14,.007,5,16,Math.PI),bandG=new THREE.PlaneGeometry(.16,.08);
   const bc=bkStart+nBk*.2;add(bx(nBk*.4+.2,.05,.06),steel,bc,Y+1.4,wz-.02);add(bx(nBk*.4+.2,.06,.02),dark,bc,Y+1.0,wz+.0);
   for(let i=0;i<nBk;i++){const gr=new THREE.Group();gr.position.set(bkStart+.2+i*.4,Y+1.18,wz-.2);decor.add(gr);
    add(bkG,bucketRed,0,0,0,gr);add(hdG,steel,0,.14,0,gr);add(bandG,bandM,0,.01,-.155,gr).rotation.y=Math.PI;add(new THREE.CylinderGeometry(.165,.165,.012,16),steel,0,.14,0,gr);
    add(bx(.03,.12,.12),steel,0,.27,.08,gr);add(bx(.03,.03,.2),steel,0,.33,.06,gr)}}

  // extinguisher bay, east end of the room: 8 kg dry powder on the back wall, then 35 kg wheeled and CO2 along the east wall
  const sign=(txt,w,x,y,z,ry)=>{const cw=1024,ch=Math.round(cw*.2/w),c=document.createElement('canvas');c.width=cw;c.height=ch;const q=c.getContext('2d');
   q.fillStyle='#f4f4f1';q.fillRect(0,0,cw,ch);q.fillStyle='#b3191e';q.fillRect(8,8,cw-16,ch-16);q.fillStyle='#fff';q.font='bold '+Math.round(ch*.6)+'px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(txt,cw/2,ch/2+2,cw-50);
   const t=new THREE.CanvasTexture(c);t.anisotropy=8;plane(w,.2,new THREE.MeshBasicMaterial({map:t}),x,y,z,0,ry)};
  const label=k=>{const r=row(k);return (r.sign||((r.size?r.size+' ':'')+(r.item||k)))+'  x '+qty(k)};
  const redM=new THREE.MeshStandardMaterial({color:0xb3191e,roughness:.6,metalness:.05,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const yelM=new THREE.MeshStandardMaterial({color:0xf2b705,roughness:.6,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const zone=(x0,x1,z0,z1)=>{const e=.06,ya=Math.max(x0-e,-xe),yb=Math.min(x1+e,xe),za=z0-e,zb=Math.min(z1+e,inner);
   plane(yb-ya,zb-za,yelM,(ya+yb)/2,FL+.0045,(za+zb)/2,-Math.PI/2,0);plane(x1-x0,z1-z0,redM,(x0+x1)/2,FL+.006,(z0+z1)/2,-Math.PI/2,0)};
  const nS=Math.min(qty('dcp_small'),10),nL=Math.min(qty('dcp_large'),4),bayX0=1.5;
  const zW=i=>1.5-i*.8,nC=Math.max(0,Math.min(qty('co2'),Math.floor((zW(Math.max(nL,1)-1)-.55+2.3)/.45)+1));
  const zC=j=>zW(Math.max(nL,1)-1)-.55-j*.45;
  if(nS){const bc=bayX0+(nS-1)*.25,len=nS*.5+.2;
   add(bx(len,.04,.05),steel,bc,Y+.45,wz);add(bx(len,.04,.05),steel,bc,Y+.1,wz);
   [bc-len/2+.05,bc,bc+len/2-.05].forEach(x=>add(bx(.05,.4,.05),steel,x,Y+.28,wz));
   zone(bayX0-.3,bayX0+(nS-1)*.5+.3,inner-.56,inner);
   for(let i=0;i<nS;i++)fireExt('dcp',decor,bayX0+i*.5,Y,inner-.22,Math.PI);
   sign(label('dcp_small'),1.5,bc,Y+1.12,inner-.03,Math.PI)}
  if(nL||nC){const zEnd=nC?zC(nC-1)-.3:zW(nL-1)-.45;zone(xe-.9,xe,zEnd,inner)}
  if(nL){for(let i=0;i<nL;i++)fireExt('w35',decor,xe-.43,Y,zW(i),-Math.PI/2);
   sign(label('dcp_large'),1.4,xe-.03,Y+1.62,(zW(0)+zW(nL-1))/2,-Math.PI/2)}
  if(nC){add(bx(.05,.04,nC*.45+.1),steel,xe-.04,Y+.45,(zC(0)+zC(nC-1))/2);
   for(let j=0;j<nC;j++)fireExt('co2',decor,xe-.3,Y,zC(j),-Math.PI/2);
   sign(label('co2'),1.0,xe-.03,Y+1.05,(zC(0)+zC(nC-1))/2,-Math.PI/2)}
 }
})();
