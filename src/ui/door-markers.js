// ===================== glowing door markers for the VFD room and the power house (same marker as the induction screen) =====================
window.DMK=(()=>{const list=[],MC1=0x2dffc4;
const bt=(()=>{const c=document.createElement('canvas');c.width=8;c.height=128;const q=c.getContext('2d'),gr=q.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#000');gr.addColorStop(1,'#1fd9a8');q.fillStyle=gr;q.fillRect(0,0,8,128);const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;return t})();
const am=(c,o,tx)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map:tx||null});
function make(x,z){const g=new THREE.Group();g.position.set(x,.22,z);scene.add(g);
const mp=(geo,mt,y,rx)=>{const o=new THREE.Mesh(geo,mt);o.raycast=()=>{};o.position.y=y;if(rx)o.rotation.x=-Math.PI/2;o.renderOrder=20;g.add(o);return o};
mp(new THREE.RingGeometry(.66,.84,64),am(MC1,.95),0,true);const disc=mp(new THREE.CircleGeometry(.66,48),am(MC1,.22),.002,true);
const pm=am(MC1,.5),pulse=mp(new THREE.RingGeometry(.84,.9,64),pm,.004,true);const beam=mp(new THREE.CylinderGeometry(.84,.84,2.3,48,1,true),am(rigColors.white,.55,bt),1.15);
const arr=mp(new THREE.ConeGeometry(.17,.36,4),am(0xc9fff1,.95),1.9);arr.rotation.x=Math.PI;list.push({g,disc,pulse,pm,beam,arr})}
const init=()=>{window.__ROOMS().forEach(r=>{if(!r.g)return;const v=new THREE.Vector3(2.4,0,r.hz+1.1);r.g.updateMatrixWorld();r.g.localToWorld(v);make(v.x,v.z)})};
init();
const tick=t=>{const s=1+.5*((t*.8)%1);list.forEach(m=>{m.pulse.scale.set(s,s,1);m.pm.opacity=.55*(1-((t*.8)%1));m.beam.material.opacity=.45+.12*Math.sin(t*3);m.arr.position.y=1.85+.1*Math.sin(t*2.6);m.arr.rotation.y=t*1.6;m.disc.material.opacity=.18+.07*Math.sin(t*3);m.g.visible=!S_scr()})};
const S_scr=()=>!!(window.__T&&window.__T.WK&&window.__T.WK.S.scr);
return{tick,list}})();
