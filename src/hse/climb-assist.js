// ===================== COUNTERWEIGHT CLIMB-ASSIST LINE + CLIP-ON CIRCLE (left ladder to the monkey board) =====================
// Harness cable over a pulley at the ladder top to a counterweight that rides on a taut guy cable (about 62 degrees) down to a plain ground anchor.
// The derrickman must stand in the yellow circle in front of the ladder (it clips him to the line, circle turns green) before he can climb.
window.CWT=(()=>{const S=WK.S,V=(x,y,z)=>new THREE.Vector3(x,y,z),BYW=FH+MBY,UP=V(0,1,0),MX=ladderFoot,MZ=ladderZ(0),YEL=0xffd21a,GRN=0x35ff7a;
const P0=V(ladderX(MBY+2.45)-.59,BYW+2.45,ladderZ(MBY+2.45)),G0=V(-65.5,.7,4.6),WL=P0.distanceTo(G0),wd=G0.clone().sub(P0).normalize();
const g=G('cwline',0,0,0);S.cw=false;
const seg=(m,a,b)=>{const d=b.clone().sub(a),L=d.length();if(L<1e-4)return;m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(UP,d.normalize())};
const line=(r,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,5),new THREE.MeshStandardMaterial({color:c,roughness:.5,metalness:.6}));m.raycast=()=>{};m.userData.nocol=1;g.add(m);return m};
const st=new THREE.MeshStandardMaterial({color:rigColors.steel,roughness:.45,metalness:.7}),ye=new THREE.MeshStandardMaterial({color:0xf5c518,roughness:.6,metalness:.3}),bk=new THREE.MeshStandardMaterial({color:0x15171a,roughness:.6,metalness:.4});
const mesh=(geo,m,x,y,z,par)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.userData.nocol=1;o.castShadow=true;(par||g).add(o);return o};
// guy cable (taut), harness line, cable to the counterweight
const guy=line(.022,0xb8c0c8);seg(guy,P0,G0);const hl=line(.011,0x15171a),cw=line(.011,0xe8590c);
// Sheave cantilevered off the rear rail, above the side-step opening.
mesh(new THREE.BoxGeometry(.66,.1,.08),ye,P0.x+.29,P0.y,P0.z-.24);
mesh(new THREE.BoxGeometry(.085,.085,.33),st,P0.x,P0.y,P0.z-.1);
mesh(new THREE.CylinderGeometry(.15,.15,.065,20),bk,P0.x,P0.y,P0.z).rotation.x=Math.PI/2;
// harness hook (snap hook on the end of the harness line)
const hk=new THREE.Group();g.add(hk);{const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.016,8,14),st);t.position.y=-.06;hk.add(t);const b=new THREE.Mesh(new THREE.BoxGeometry(.06,.14,.03),new THREE.MeshStandardMaterial({color:0xe8590c}));b.position.y=.06;hk.add(b);hk.userData.nocol=1}
// counterweight: steel tube on two wheels that run on the guy cable
const blk=new THREE.Group();g.add(blk);{const wh=[-.16,.16].map(z=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.05,14),bk);w.rotation.x=Math.PI/2;w.position.set(0,0,z);return w});wh.forEach(w=>blk.add(w));
const pl=new THREE.Mesh(new THREE.BoxGeometry(.1,.3,.46),st);pl.position.y=-.12;blk.add(pl);const tb=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1,16),ye);tb.position.y=-.8;blk.add(tb);
[-.3,.3].forEach(y=>{const bd=new THREE.Mesh(new THREE.CylinderGeometry(.135,.135,.12,16),bk);bd.position.y=-.8+y;blk.add(bd)});blk.userData.nocol=1}
// ground anchor: plain concrete block with an eye, turnbuckle, hazard post and sign (no sand: this is not a landing line)
const ax=G0.x,az=G0.z;mesh(new THREE.BoxGeometry(1.3,.5,1.3),new THREE.MeshStandardMaterial({color:0xa9a49a,roughness:.95}),ax,.45,az);
mesh(new THREE.CylinderGeometry(.04,.04,.35,8),st,ax,.8,az);{const r=mesh(new THREE.TorusGeometry(.09,.02,8,14),st,ax,1.0,az);r.rotation.y=Math.PI/2}
for(let i=0;i<6;i++)mesh(new THREE.CylinderGeometry(.06,.06,.2,8),i%2?bk:ye,ax+1.4,.2+i*.2,az+.5);
{const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext&&c.getContext('2d');let m;if(q){q.fillStyle='#f5c518';q.fillRect(0,0,512,320);q.fillStyle='#111';q.fillRect(0,0,512,70);q.fillStyle='#fff';q.font='bold 44px sans-serif';q.textAlign='center';q.fillText('CLIMB-ASSIST ANCHOR',256,52);q.fillStyle='#111';q.font='bold 40px sans-serif';q.fillText('KEEP CLEAR',256,150);q.font='28px sans-serif';q.fillText('Counterweight guy cable',256,205);q.fillText('No storage, no vehicles',256,250);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide})}else m=new THREE.MeshBasicMaterial({color:0xf5c518,side:THREE.DoubleSide});
const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8),m);sg.position.set(ax+1.4,1.9,az+.5);sg.raycast=()=>{};g.add(sg);mesh(new THREE.CylinderGeometry(.03,.03,1.5,6),st,ax+1.4,1.15,az+.52)}
// ---- yellow / green circle on the rig floor in front of the ladder ----
const bt=(()=>{const c=document.createElement('canvas');c.width=8;c.height=128;const q=c.getContext('2d'),gr=q.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#000');gr.addColorStop(1,'#fff');q.fillStyle=gr;q.fillRect(0,0,8,128);const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;return t})();
const am=(o,tx)=>new THREE.MeshBasicMaterial({color:YEL,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map:tx||null});
const mg=new THREE.Group();mg.position.set(MX,FH+.04,MZ);scene.add(mg);
const mp=(geo,mt,y,rx)=>{const o=new THREE.Mesh(geo,mt);o.raycast=()=>{};o.userData.nocol=1;o.position.y=y;if(rx)o.rotation.x=-Math.PI/2;o.renderOrder=20;mg.add(o);return o};
const ring=mp(new THREE.RingGeometry(.52,.68,56),am(.95),0,true),disc=mp(new THREE.CircleGeometry(.52,40),am(.22),.002,true),pulse=mp(new THREE.RingGeometry(.68,.73,56),am(.5),.004,true),beam=mp(new THREE.CylinderGeometry(.68,.68,2.2,40,1,true),am(.5,bt),1.1),arr=mp(new THREE.ConeGeometry(.15,.32,4),am(.95),1.8);arr.rotation.x=Math.PI;
const mats=[ring,disc,pulse,beam,arr].map(o=>o.material);let shown=null;
const paint=()=>{if(shown===S.cw)return;shown=S.cw;mats.forEach(m=>m.color.setHex(S.cw?GRN:YEL));arr.visible=!S.cw};paint();
// ---- walk rules (called from the walk step) ----
const step=dt=>{if(S.scr||S.pop||S.slide||S.zip||S.climb)return;
 if(S.cw){if(S.y<FH-1.5)S.cw=false;else if(Math.abs(S.y-FH)<1&&Math.hypot(S.x-MX,S.z-MZ)>6){S.cw=false;window.__toast('You walked away from the ladder: the harness is unclipped from the counterweight line.')}return}
};
const inCircle=()=>!S.cw&&S.grounded&&!S.climb&&Math.abs(S.y-FH)<.7&&Math.hypot(S.x-MX,S.z-MZ)<.75;
// ---- animation: hook follows the climber, counterweight runs down the guy cable as he goes up ----
const hp=V(ladderX(0)-.47,FH+1.5,MZ),tg=V(0,0,0);
const tick=(t,dt)=>{paint();const s=1+.5*((t*.8)%1);pulse.scale.set(s,s,1);pulse.material.opacity=S.cw?0:.5*(1-((t*.8)%1));beam.material.opacity=(S.cw?.3:.5)+.1*Math.sin(t*3);arr.position.y=1.75+.1*Math.sin(t*2.6);arr.rotation.y=t*1.6;disc.material.opacity=.18+.07*Math.sin(t*3);
 if(S.climb||S.cw)tg.set(S.x-.12,S.y+1.35,S.z);else if(S.y>FH+8)tg.set(ladderExit,BYW+1.5,ladderZ(MBY));else tg.set(ladderX(0)-.47,FH+1.5,MZ);
 const k=S.climb?1:Math.min(1,(dt||.016)*6);hp.lerp(tg,k);hk.position.copy(hp);seg(hl,P0,hp);
 const d=Math.min(WL-3,1.6+Math.max(0,hp.y-(FH+1.4))),bp=P0.clone().addScaledVector(wd,d);blk.position.copy(bp);seg(cw,P0,bp)};
return{step,tick,inCircle}})();
