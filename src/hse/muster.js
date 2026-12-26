function musterArea(x0,z0,w,d){const g=G('muster',0,0,0),GN=0x16a34a,x1=x0+w,z1=z0+d,mx=(x0+x1)/2,mz=(z0+z1)/2;
const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:GN,transparent:true,opacity:.18,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.set(mx,.24,mz);g.add(fl);
// green dashed border painted on the ground
const dash=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.floor(L/1.1),ux=(bx-ax)/L,uz=(bz-az)/L;for(let i=0;i<n;i++){const t=(i*1.1+.45),m=B(g,.75,.04,.3,GN,ax+ux*t,.26,az+uz*t,.1,.8);m.rotation.y=-Math.atan2(uz,ux)}};
dash(x0,z0,x1,z0);dash(x1,z0,x1,z1);dash(x1,z1,x0,z1);dash(x0,z1,x0,z0);
// Portable assembly sign, 400 x 200 mm, 1.30 m overall.
const frame=G(null,mx,.24,z0+1.2,g),silver=0xd5dadd;
frame.name='Muster sign';
for(const side of [-1,1]){
  const x=side*.212;
  C(frame,.012,.012,1.285,silver,x,.6575,0,16,.42,.36);
  C(frame,.015,.015,.54,silver,x,.015,0,16,.42,.36).rotation.x=Math.PI/2;
  for(const z of [-.22,.22]) strut(new THREE.Vector3(x,.33,0),new THREE.Vector3(x,.015,z),.009,silver,frame);
}
for(const y of [1.09,1.29]) C(frame,.01,.01,.424,silver,0,y,0,16,.42,.36).rotation.z=Math.PI/2;
const panel=B(frame,.4,.2,.012,0x008344,0,1.19,0,.1,.6);
const canvas=document.createElement('canvas');
canvas.width=1024;canvas.height=512;
const ctx=canvas.getContext('2d');
ctx.fillStyle='#008344';ctx.fillRect(0,0,1024,512);
ctx.strokeStyle=ctx.fillStyle='#fff';ctx.lineWidth=11;
ctx.strokeRect(24,24,976,464);ctx.fillRect(697,24,11,464);
for(const dx of [-1,1])for(const dy of [-1,1]){
  ctx.save();ctx.translate(360+dx*252,256+dy*154);ctx.rotate(Math.atan2(-dy*154,-dx*252));
  ctx.beginPath();ctx.moveTo(-45,-19);
  for(const [x,y] of [[18,-19],[18,-47],[83,0],[18,47],[18,19],[-45,19]])ctx.lineTo(x,y);
  ctx.closePath();ctx.fill();ctx.restore();
}
function person(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.beginPath();ctx.arc(0,0,37,0,Math.PI*2);ctx.fill();
  ctx.fillRect(-80,48,160,26);
  for(const side of [-1,1]){
    ctx.fillRect(side*68-12,73,24,67);
    ctx.fillRect(side*23-17,135,34,79);
  }
  ctx.fillRect(-40,73,80,75);ctx.restore();
}
person(232,180,.81);person(488,180,.81);person(360,147,1.12);
ctx.font='bold 84px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';
ctx.textAlign='center';ctx.textBaseline='middle';
[...'\u7d27\u6025\u96c6\u5408\u70b9'].forEach((ch,i)=>ctx.fillText(ch,854,82+i*88));
const tex=new THREE.CanvasTexture(canvas);
panel.userData.sign={title:'Emergency assembly point',sub:'Muster here in an emergency',tex};
const face=new THREE.PlaneGeometry(.4,.2),ink=new THREE.MeshBasicMaterial({map:tex});
for(const side of [-1,1]){
  const m=new THREE.Mesh(face,ink);
  m.position.set(0,1.19,side*.0065);if(side<0)m.rotation.y=Math.PI;
  m.raycast=()=>{};frame.add(m);
}
[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].forEach(q=>{C(g,.04,.04,.9,rigColors.frameSteel,q[0],.45,q[1],6,.5);C(g,.07,.07,.1,GN,q[0],.92,q[1],8,.5)})}
