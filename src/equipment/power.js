// power, fuel
// ===== ELECTRICAL YARD west of the rig (as the plan): BOP control room (Koomey unit) nearest the rig, VFD room beside the compressor + generator room, two diesel generator sets moved north, cable trays and BOP hose bundle =====
window.RMATS=window.RMATS||[];
const EY=(()=>{
const YL=rigColors.yellow,DK=rigColors.darkFrame,ST=rigColors.steel,MB=rigColors.motorBlue,V3=(x,y,z)=>new THREE.Vector3(x,y,z),shade=(c,f)=>(Math.min(255,((c>>16)&255)*f|0)<<16)|(Math.min(255,((c>>8)&255)*f|0)<<8)|Math.min(255,(c&255)*f|0);
function shell(g,w,d,h,col){const mt=new THREE.MeshStandardMaterial({color:col,roughness:.7,metalness:.25});window.RMATS.push(mt);const y0=.3,t=.12;
const wl=(sw,sh,sd,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sw,sh,sd),mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m)};
wl(t,h,d,-w/2,y0+h/2,0);wl(t,h,d,w/2,y0+h/2,0);wl(w,h,t,0,y0+h/2,-d/2);wl(w,h,t,0,y0+h/2,d/2);wl(w+.3,.14,d+.3,0,y0+h+.07,0);B(g,w+.3,.3,d+.3,rigColors.frameSteel,0,.15,0,.7,.5);B(g,w,.06,d,rigColors.grey,0,.33,0);
const rc=shade(col,.86);for(let x=-w/2+.6;x<w/2-.1;x+=.6)[-1,1].forEach(s=>B(g,.06,h-.2,.05,rc,x,y0+h/2,s*(d/2+.06)));for(let z=-d/2+.6;z<d/2-.1;z+=.6)[-1,1].forEach(s=>B(g,.05,h-.2,.06,rc,s*(w/2+.06),y0+h/2,z));return mt}
function louver(g,x,y,z,w,h,ax){const n=Math.floor(h/.16);if(ax=='x'){B(g,.06,h,w,rigColors.charcoal,x,y,z);for(let k=0;k<n;k++)B(g,.1,.03,w-.1,rigColors.pipeGrey,x+(x>0?.02:-.02),y-h/2+.1+k*.16,z).rotation.z=(x>0?-.3:.3)}else{B(g,w,h,.06,rigColors.charcoal,x,y,z);for(let k=0;k<n;k++)B(g,w-.1,.03,.1,rigColors.pipeGrey,x,y-h/2+.1+k*.16,z+(z>0?.02:-.02)).rotation.x=(z>0?.3:-.3)}}
function sign(g,t1,t2,x,y,z,ry,bg){const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext&&c.getContext('2d');let m;if(q){q.fillStyle='#f8fafc';q.fillRect(0,0,512,320);q.fillStyle=bg||'#b91c1c';q.fillRect(0,0,512,90);q.fillStyle='#fff';q.font='bold 54px sans-serif';q.textAlign='center';q.fillText('DANGER',256,66);q.fillStyle='#111';q.font='bold 40px sans-serif';q.fillText(t1,256,165);q.font='32px sans-serif';q.fillText(t2,256,225);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}else m=new THREE.MeshBasicMaterial({color:0xf8fafc});
const s=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),m);s.position.set(x,y,z);s.rotation.y=ry;s.raycast=()=>{};g.add(s)}
function dial(g,x,y,z){C(g,.1,.1,.04,rigColors.offWhite,x,y,z,14,.3).rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(.1,.015,6,14),rigColors.charcoal,x+.02,y,z,.5,.5).rotation.y=Math.PI/2;B(g,.015,.07,.01,rigColors.red,x+.03,y+.02,z)}
function ext(g,x,z){C(g,.1,.1,.5,rigColors.red,x,.6,z,10,.4);C(g,.04,.04,.12,rigColors.charcoal,x,.91,z,6,.5);B(g,.3,.05,.3,rigColors.darkSteel,x,.35,z)}
const steps=(g,x,z,ax)=>{B(g,ax?1:.5,.06,ax?.5:1,0x707b8a,x,.28,z);B(g,ax?1:.4,.06,ax?.4:1,0x707b8a,x+(ax?0:.6),.1,z+(ax?.6:0))};
const yard = { YL, DK, ST, MB, V3, shade, shell, louver, sign, dial, ext, steps };
buildKoomey(yard);
const SK2=rigColors.charcoal,CUc=0xb87333;const LAMP=new THREE.MeshBasicMaterial({color:0xfff4d2});LAMP.userData.nowx=1;
const EXITM=new THREE.MeshBasicMaterial({color:0x22e07a});EXITM.userData.nowx=1;
// inside face of the room door: frame, panel, push bar, lit EXIT sign and a green floor strip so the way out is easy to find
const exitDoor=(g,hz,Y0)=>{const z=hz-.1,x=2.4;B(g,1.15,2.3,.04,rigColors.charcoal,x,Y0+1.16,z+.02);B(g,.95,2.1,.05,0x7d8a8a,x,Y0+1.1,z,.3,.5);B(g,.7,.07,.07,0xd1d5db,x,Y0+1.0,z-.06,.8,.3);B(g,.2,.1,.05,rigColors.charcoal,x+.32,Y0+1.25,z-.04);
B(g,.62,.24,.06,0x0f3d24,x,Y0+2.52,z-.02);B(g,.54,.17,.02,rigColors.white,x,Y0+2.52,z-.06).material=EXITM;
B(g,.9,.02,.5,0x22c55e,x,Y0+.005,z-.35,.2,.7)};
const roomLight=(g,pts,col,I,R)=>pts.forEach(p=>{const L=new THREE.PointLight(col,I,R,1.5);L.position.set(p[0],p[1],p[2]);L.userData.room=1;g.add(L)});
const pp=(p,pts,r,c)=>pts.forEach((q,i)=>{if(i)strut(V3(...pts[i-1]),V3(...q),r,c,p);if(i&&i<pts.length-1)add(p,new THREE.SphereGeometry(r*1.05,8,6),c,q[0],q[1],q[2],.5,.6)});
const bv=(p,x,y,z,ax)=>{C(p,.07,.07,.2,SK2,x,y,z,10,.6).rotation[ax=='x'?'z':'x']=Math.PI/2;B(p,.04,.16,.04,rigColors.red,x,y+.12,z)};
const rooms = { ...yard, SK2, CUc, LAMP, EXITM, exitDoor, roomLight, pp, bv };
buildGeneratorRoom(rooms);
buildVfdRoom(rooms);
buildCableTrays(rooms);
return 1})();
