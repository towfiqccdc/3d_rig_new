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
[-1,1].forEach(a=>[-1,1].forEach(b=>B(F,.8,FH-.6,.8,rigColors.darkSteel,a*8,(FH-.6)/2,b*6.8,.6)));
// Open BOP bay: no cross beams, front/back X-bracing or inner knee braces between the four corner columns, so the BOP stack, choke/kill lines and Koomey hoses are visible from every side.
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
   strut(V(-8,FH-3,z),V(-10.95,FH-.5,z),.1,rigColors.darkSteel,F);
 }
}
[-4,4].forEach(x=>strut(V(x,FH-3,-6.8),V(x,FH-.6,-9.3),.1,rigColors.darkSteel,F));
// Realistic raised substructure: intermediate columns, longitudinal beams and X-bracing under the deck.
// The centre well/BOP corridor remains unobstructed; the bracing sits in the outer support bays.
const subZ=[-6.8,-2.8,1.2,6.8],subY0=.65,subY1=FH-.78,subDark=mat(0x3c444c,.72,.62),subSteel=mat(0x626c75,.68,.58);
[-8,8].forEach(x=>{
  [-2.8].forEach(z=>B(F,.5,subY1-subY0,.5,subDark,x,(subY0+subY1)/2,z,.7,.6));
  for(let i=0;i<1;i++){ // single X-braced bay at the rear of each side face only
    const za=subZ[i],zb=subZ[i+1],ya=subY0+.15,yb=subY1-.15;
    strut(V(x,ya,za),V(x,yb,zb),.105,subSteel,F);
    strut(V(x,ya,zb),V(x,yb,za),.105,subSteel,F);
    B(F,.44,.18,.36,subDark,x,ya,za,.7,.6);B(F,.44,.18,.36,subDark,x,yb,zb,.7,.6);
  }
});
// End bays (front and back) are left open on purpose: only the corner columns and the top girders carry the deck there.
// Heavy perimeter girders and bolted seat plates make the deck-to-substructure load path legible.
[-6.8,6.8].forEach(z=>B(F,17,.42,.5,subDark,0,FH-1.0,z,.7,.6));
[-8,8].forEach(x=>B(F,.5,.42,13.6,subDark,x,FH-1.0,0,.7,.6));
// Route across the front of the drawworks and along the clear stair approach.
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
 wa(x,-5.7,1,0);
 wa(x,7.25,-1,0);
}
for(const z of [-4.2,-1.7,.8,3.3,5.8]){
 wa(-8.2,z,0,-1);
 wa(8.3,z,0,1);
}
wa(7.1,-7.7,0,-1);wa(7.2,8.45,0,1);
// Conceptual mast seats on transverse members. Keep the well axis and the open face fixed.
for(const z of [-4.5,4.5]){
 B(F,16.5,.46,.62,subSteel,0,FH-.83,z);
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
