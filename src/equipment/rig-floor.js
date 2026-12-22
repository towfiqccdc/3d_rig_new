// Painted checker plate. Only the upper box face gets tread, at the same scale on the landing.
function deckPlate(nx,nz){
 const edge=mat(0x59616b,.6),canvas=document.createElement('canvas');
 canvas.width=canvas.height=1024;
 const c=canvas.getContext('2d');
 let seed=243;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.fillStyle='#c1c1c1';c.fillRect(0,0,1024,1024);
 for(let x=0;x<1024;x+=512){
  c.fillStyle=x?'#bcbcbc':'#c1c1c1';c.fillRect(x,0,512,1024);
  c.strokeStyle='#595959';c.lineWidth=3;c.strokeRect(x+1.5,1.5,509,1021);
  c.strokeStyle='#dedede';c.lineWidth=1;c.strokeRect(x+4,4,504,1016);
  for(const u of [x+16,x+496])for(const v of [16,512,1008]){
   c.beginPath();c.arc(u,v,5,0,2*Math.PI);c.fillStyle='#888';c.fill();c.stroke();
  }
 }
 for(let i=0;i<64;i++)for(let j=0;j<64;j++){
  const x=i*16+8,y=j*16+8;
  if(x%512<24||x%512>488||y<24||y>1000)continue;
  c.save();c.translate(x,y);c.rotate((i+j)%2?Math.PI/4:-Math.PI/4);
  c.beginPath();c.moveTo(-9,0);c.lineTo(0,-2);c.lineTo(9,0);c.lineTo(0,2);c.closePath();
  c.shadowColor='#303030';c.shadowBlur=1.5;c.shadowOffsetY=1.5;
  c.fillStyle=rand()<.3?'#dadada':'#e4e4e4';c.fill();c.restore();
 }
 for(let i=0;i<11000;i++){
  const x=rand()*1024,y=rand()*1024,len=rand()**6*52;
  c.strokeStyle=rand()<.5?'rgba(255,255,255,.16)':'rgba(25,25,25,.08)';
  c.beginPath();c.moveTo(x,y);c.lineTo(x+len*.32,y+len*(rand()-.55));c.stroke();
 }
 const map=new THREE.CanvasTexture(canvas);
 map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(nx,nz);map.anisotropy=8;
 const top=new THREE.MeshStandardMaterial({color:0x79818b,metalness:.32,roughness:.71,map,bumpMap:map,bumpScale:.006});
 return [edge,edge,top,edge,edge,edge];
}
// floor, substructure, stairs, rails
const F=G('floor'),V=(x,y,z)=>new THREE.Vector3(x,y,z);B(F,18,.6,19,deckPlate(6,6),0,FH-.3,0,.6).userData.deck=true;
const subDark=mat(0x3c444c,.72,.62),subSteel=mat(0x626c75,.68,.58);
buildSwingUp(F,FH);
// Framing stops on either side of well centre. Leave room for the bell nipple and return.
const deckBlue=new THREE.MeshPhysicalMaterial({color:0x095acb,metalness:.24,roughness:.26,clearcoat:.58,clearcoatRoughness:.19});
const flangeBlue=mat(0x146de0,.26,.24);
const crossFrame=G(null,0,FH-.6,0,F);
crossFrame.name='Transverse deck girders';
for(const z of [-7.85,-4.5,-1.85,1.85,4.5,7.85]){
 const h=Math.abs(z)===4.5?.85:.65;
 B(crossFrame,15.64,h-.1,.105,deckBlue,0,-h/2,z);
 for(const y of [-.025,.025-h])B(crossFrame,15.64,.05,.54,flangeBlue,0,y,z);
 for(const x of [-7.68,-4.5,4.5,7.68])B(crossFrame,.055,h-.1,.48,deckBlue,x,-h/2,z);
}
for(const x of [-1.65,1.65]){
 B(crossFrame,.105,.28,3.58,deckBlue,x,-.14,0);
 B(crossFrame,.35,.05,3.58,flangeBlue,x,-.305,0);
}
// Box-section outriggers seat the doghouses and slide landing on the upper side boxes.
function floorOutrigger(side,z,end){
 const start=8.55,span=end-start;
 B(F,span,.24,.28,deckBlue,side*(start+span/2),FH-.62,z);
 const dx=span-.28,dy=.94;
 const brace=B(F,Math.hypot(dx,dy),.21,.22,deckBlue,side*(start+dx/2),FH-1.18,z);
 brace.rotation.z=side*Math.atan2(dy,dx);
 B(F,.16,1.04,.44,flangeBlue,side*8.69,FH-1.16,z);
}
const rl=0xf5c518,rail=(w,d,x,z)=>[FH+1.05,FH+.55].forEach(y=>B(F,w,.07,d,rl,x,y,z)),post=(x,z)=>B(F,.07,1.1,.07,rl,x,FH+.55,z);
// Guard runs terminate at the stair openings, V-door and access platforms.
{
 const run=(x,z,X,Z)=>{
   rail(Math.abs(X-x)||.07,Math.abs(Z-z)||.07,(x+X)/2,(z+Z)/2);
   const count=Math.ceil(Math.hypot(X-x,Z-z)/2.5);
   for(let i=0;i<=count;i++)post(x+(X-x)*i/count,z+(Z-z)*i/count);
 };
 run(-8.9,-9.4,6.4,-9.4);run(7.8,-9.4,8.9,-9.4);
 run(-8.9,9.4,-1.8,9.4);run(1.8,9.4,6.5,9.4);run(7.9,9.4,8.9,9.4);
 for(const s of [-1,1]){
   const x=s*8.9;
   run(x,-9.4,x,-5.35);
   run(x,1.1,x,s<0?4.28:9.4);
 }
 run(-8.9,6.12,-8.9,9.4);
 B(F,1.95,.5,1.9,deckPlate(.65,.6),-9.975,FH-.25,5.2,.6).userData.deck=true;
 for(const z of [4.28,6.12]){
   run(-8.9,z,-10.95,z);
   floorOutrigger(-1,z,10.95);
 }
}
// The rear tong leads interrupt the marked lane in front of the drawworks.
const wl=(w,d,x,z)=>B(F,w,.03,d,rl,x,FH+.02,z);
// Inner boundary of the rectangular lane, open at the V-door.
const laneLeft=-7.5,laneRight=7.7,laneRear=-5.15,laneFront=6.6;
for(const x of [laneLeft,laneRight])wl(.1,laneFront-laneRear,x,(laneRear+laneFront)/2);
wl(laneRight-laneLeft+.1,.1,(laneLeft+laneRight)/2,laneRear);
for(const x of [laneLeft,laneRight]){
 const end=Math.sign(x)*1.8;
 wl(Math.abs(x-end)+.05,.1,(x+end)/2+Math.sign(x)*.025,laneFront);
}
const wS=new THREE.Shape();wS.moveTo(-.6,-.12);wS.lineTo(.1,-.12);wS.lineTo(.1,-.35);wS.lineTo(.7,0);wS.lineTo(.1,.35);wS.lineTo(.1,.12);wS.lineTo(-.6,.12);wS.closePath();
const wg=new THREE.ShapeGeometry(wS);wg.rotateX(-Math.PI/2);const wm=new THREE.MeshBasicMaterial({color:0x16a34a});
const wa=(x,z,dx,dz)=>{const m=new THREE.Mesh(wg,wm);m.position.set(x,FH+.05,z);m.rotation.y=Math.atan2(-dz,dx);m.raycast=()=>{};F.add(m)};
for(const x of [-6.6,-4,-1.6,1.6,4,6.6]){
 if(Math.abs(x)>4.5)wa(x,-5.7,Math.sign(x),0);
 wa(x,7.25,-1,0);
}
// Flat warning strips on either approach to the crossed portion of the lane.
for(const side of [-1,1]){
 B(F,.36,.012,1.22,0x202632,side*3.98,FH+.015,-5.78);
 for(let i=0;i<5;i++)B(F,.34,.008,.115,rl,side*3.98,FH+.024,-6.21+i*.216).rotation.y=.28*side;
}
for(const z of [-4.2,-1.7,.8,3.3,5.8]){
 wa(-8.2,z,0,-1);
 wa(8.3,z,0,1);
}
wa(7.1,-7.7,0,-1);wa(7.2,8.45,0,1);
// Conceptual mast seats on transverse members. Keep the well axis and the open face fixed.
for(const z of [-4.5,4.5]){
 for(const x of [-4.5,4.5]){
   // Bearing pedestal down to the top flange of the existing transverse beam.
   B(D,.74,.6,.56,subSteel,x,-.3,z);
   B(D,1.04,.12,.96,subDark,x,.06,z);
   for(const dx of [-.43,.43])for(const dz of [-.38,.38]){
     C(D,.064,.064,.018,dm,x+dx,.129,z+dz,16);
     add(D,new THREE.CylinderGeometry(.046,.046,.065,6),subSteel,x+dx,.17,z+dz);
   }
   for(const s of [-1,1]){
     const cx=x+s*.265;
     B(D,.105,.43,.64,subSteel,cx,.335,z);
     C(D,.32,.32,.105,subSteel,cx,.55,z,24).rotation.z=Math.PI/2;
     C(D,.192,.192,.052,subDark,x+s*.34,.55,z).rotation.z=Math.PI/2;
     C(D,.135,.135,.045,dm,x+s*.414,.55,z).rotation.z=Math.PI/2;
     B(D,.023,.17,.047,subDark,x+s*.443,.55,z);
     for(const t of [-1,1]){
       const shape=new THREE.Shape();
       shape.moveTo(0,0);shape.lineTo(.18*s,0);shape.lineTo(0,.34);shape.closePath();
       add(D,new THREE.ExtrudeGeometry(shape,{depth:.046,bevelEnabled:false}),subSteel,x+s*.31,.12,z+t*.235-.023);
     }
   }
   C(D,.115,.115,.81,dm,x,.55,z).rotation.z=Math.PI/2;
 }
}
