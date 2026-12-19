function musterArea(x0,z0,w,d){const g=G('muster',0,0,0),GN=0x16a34a,x1=x0+w,z1=z0+d,mx=(x0+x1)/2,mz=(z0+z1)/2;
const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:GN,transparent:true,opacity:.18,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.set(mx,.24,mz);g.add(fl);
// green dashed border painted on the ground
const dash=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.floor(L/1.1),ux=(bx-ax)/L,uz=(bz-az)/L;for(let i=0;i<n;i++){const t=(i*1.1+.45),m=B(g,.75,.04,.3,GN,ax+ux*t,.26,az+uz*t,.1,.8);m.rotation.y=-Math.atan2(uz,ux)}};
dash(x0,z0,x1,z0);dash(x1,z0,x1,z1);dash(x1,z1,x0,z1);dash(x0,z1,x0,z0);
// assembly point sign (green board with white cross), post and base; rope stanchions at the corners
const sx=mx,sz=z0+1.2;C(g,.05,.05,2.6,rigColors.grey,sx,1.3,sz,8,.5);B(g,.6,.3,.6,0xb7ad98,sx,.15,sz,.1,.9);{const bd=B(g,2.2,1.6,.08,rigColors.paleGrey,sx,2.8,sz,.1,.7);const tx=window.ASMTEX;if(tx){bd.userData.sign={title:'Emergency assembly point',sub:'Muster here in an emergency',tex:tx};[1,-1].forEach(sd=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.16,1.56),new THREE.MeshLambertMaterial({map:tx}));m.position.set(sx,2.8,sz+sd*.042);if(sd<0)m.rotation.y=Math.PI;m.raycast=()=>{};g.add(m)})}}
[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].forEach(q=>{C(g,.04,.04,.9,rigColors.frameSteel,q[0],.45,q[1],6,.5);C(g,.07,.07,.1,GN,q[0],.92,q[1],8,.5)})}
