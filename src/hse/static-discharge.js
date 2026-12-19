
const SDH=meshSpecs["static-discharge"];
// ===================== STATIC DISCHARGE STAND + STAIR RULE =====================
// Whoever returns to the ground from the rig floor counts as electrically charged. The rig-floor stair stays closed until the guide has stood in the
// yellow circle in front of the discharge stand for 3 s (popup + count 1-2-3, circle and stand light turn green). Images: img/static/sign_tex.png, img/static/discharge.jpg.
window.SDS=(()=>{const S=WK.S,SX=10,SZ=19.4,SC=.64,GY=.2,MKZ=SZ+1.9,START_CHARGED=true;
const YEL=0xffd21a,GRN=0x35ff7a,AMB=0xffa400;

const {geometry:geo,p,ix}=decodeRigMesh("static-discharge",SDH);

{const cl=new Float32Array(SDH.n*3),c=new THREE.Color();
for(let i=0;i<SDH.n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],r=Math.hypot(x+.002,z+.007);let h;
if(y<-.845)h=0xdfe3e8;else if(y>.68)h=0x16181b;else if(y>.24&&y<.57&&(Math.abs(x)>.045||z>.04))h=0xf2c200;
else if(r>.05&&y<.2){h=(y<-.5&&y>-.8&&x<-.07)?0xb9bec4:0x111214}else h=0xd5d9de;
c.setHex(h);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}geo.setAttribute('color',new THREE.BufferAttribute(cl,3))}
const grp=G('sdstand',SX,GY+.9515*SC,SZ);grp.scale.setScalar(SC);
const body=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.55}));body.castShadow=body.receiveShadow=true;grp.add(body);
// the supplied yellow warning sign laid over the plate; plain yellow plate if the picture is missing
if(sitePhotos)new THREE.TextureLoader().load('img/static/sign_tex.png',t=>{t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(.2495,.3173),new THREE.MeshBasicMaterial({map:t}));m.position.set(-.0012,.4044,.1175);m.raycast=()=>{};grp.add(m)});
const led=new THREE.Mesh(new THREE.SphereGeometry(.019,14,10),new THREE.MeshBasicMaterial({color:AMB,toneMapped:false}));led.position.set(-.0025,.772,.1465);led.raycast=()=>{};grp.add(led);
// ---- marker circle in front of the stand (colour = state) ----
const bt=(()=>{const c=document.createElement('canvas');c.width=8;c.height=128;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#000');gr.addColorStop(1,'#fff');g.fillStyle=gr;g.fillRect(0,0,8,128);const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;return t})();
const am=(o,tx)=>new THREE.MeshBasicMaterial({color:YEL,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map:tx||null});
const mg=new THREE.Group();mg.position.set(SX,.22,MKZ);scene.add(mg);
const mp=(geo,mt,y,rx)=>{const o=new THREE.Mesh(geo,mt);o.raycast=()=>{};o.position.y=y;if(rx)o.rotation.x=-Math.PI/2;o.renderOrder=20;mg.add(o);return o};
const ring=mp(new THREE.RingGeometry(.66,.84,64),am(.95),0,true),disc=mp(new THREE.CircleGeometry(.66,48),am(.22),.002,true),pulse=mp(new THREE.RingGeometry(.84,.9,64),am(.5),.004,true),beam=mp(new THREE.CylinderGeometry(.84,.84,2.3,48,1,true),am(.55,bt),1.15),arr=mp(new THREE.ConeGeometry(.17,.36,4),am(.95),1.9);arr.rotation.x=Math.PI;
const mats=[ring,disc,pulse,beam,arr].map(o=>o.material);
// ---- state ----
S.charged=START_CHARGED;S.up=false;S.sd=null;let lastMsg=-9;
const paint=()=>{const c=S.charged?YEL:GRN;mats.forEach(m=>m.color.setHex(c));led.material.color.setHex(S.charged?AMB:GRN);arr.visible=S.charged};
paint();
const setCharged=(v,msg)=>{if(S.charged===v)return;S.charged=v;paint();if(msg)window.__toast(msg)};
// ---- the popup with the counter ----
{const st=document.createElement('style');st.textContent=`#sdp{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:11;display:none;width:min(560px,92vw);background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(8,16,28,.5);overflow:hidden;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;animation:sdin .2s ease-out}
#sdp.on{display:block}#sdp .h{padding:14px 18px 12px;background:linear-gradient(135deg,#7a5a00,#c99700);color:#fff;position:relative}#sdp .h:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:repeating-linear-gradient(135deg,#f5c400 0 14px,#1b1b1b 14px 28px)}
#sdp .k{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff3c4}#sdp h2{margin:2px 0 0;font-size:20px;letter-spacing:-.01em}
#sdp .b{display:flex;gap:16px;padding:16px 18px 14px;align-items:center}#sdp img{width:46%;max-height:46vh;object-fit:contain;border-radius:12px;background:#f2f4f7}
#sdp .r{flex:1;text-align:center}#sdp .t{font-size:14px;line-height:1.45;color:#1d2939;margin:0 0 10px}
#sdp .n{width:120px;height:120px;margin:0 auto 10px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 64px system-ui,sans-serif;color:#7a5a00;background:conic-gradient(#f5b400 var(--p,0%),#eef0f3 0);position:relative}
#sdp .n:before{content:"";position:absolute;inset:9px;border-radius:50%;background:#fff}#sdp .n span{position:relative}
#sdp.ok .n{background:conic-gradient(#12b76a 100%,#eef0f3 0);color:#067647}#sdp .s{font-size:13px;font-weight:700;color:#7a5a00}#sdp.ok .s{color:#067647}
@keyframes sdin{from{opacity:0;transform:translate(-50%,-46%) scale(.96)}to{opacity:1;transform:translate(-50%,-50%)}}
@media(max-height:480px){#sdp .b{padding:8px 12px}#sdp .n{width:84px;height:84px;font-size:44px}#sdp .t{font-size:12px;margin-bottom:6px}#sdp h2{font-size:16px}#sdp .h{padding:8px 14px}}
body.sd #wkt{display:none!important}`;document.head.appendChild(st)}
const el=document.createElement('div');el.id='sdp';el.innerHTML='<div class="h"><div class="k">Static electricity</div><h2>Discharge before you climb</h2></div><div class="b"><img data-photo="img/static/discharge.jpg" alt="Touch the ball head for 3 seconds" onerror="this.style.display=\'none\'"><div class="r"><p class="t">Touch the ball head of the stand for 3 seconds. This completes the simulated check.</p><div class="n"><span>1</span></div><div class="s">Hold still...</div></div></div>';
if(sitePhotos)el.querySelector('img').src='img/static/discharge.jpg';else el.querySelector('img').remove();document.body.appendChild(el);const nEl=el.querySelector('.n'),nS=el.querySelector('.n span'),sEl=el.querySelector('.s');
const start=()=>{S.sd={t:0,done:0};el.classList.remove('ok');el.classList.add('on');document.body.classList.add('sd');nS.textContent='1';nEl.style.setProperty('--p','0%');sEl.textContent='Hold still...';S.vx=S.vz=0};
const stop=()=>{S.sd=null;el.classList.remove('on','ok');document.body.classList.remove('sd')};
// ---- per frame (called from the walk step, after the movement) ----
const BX0=6,BX1=8.4,BZ0=19.3,BZ1=22.3;
const step=dt=>{
if(S.y>9)S.up=true;else if(S.up&&S.grounded&&S.y<.7){S.up=false;setCharged(true,'You are back on the ground: you count as electrically charged. Discharge at the stand before you climb again.')}
if(S.sd){const q=S.sd;q.t+=dt;if(q.t<3){nS.textContent=String(Math.min(3,Math.floor(q.t)+1));nEl.style.setProperty('--p',(q.t/3*100).toFixed(1)+'%')}
else if(!q.done){q.done=1;q.t=3;nS.textContent='✓';el.classList.add('ok');sEl.textContent='Discharged. You can climb now.';setCharged(false,'Discharged: the circle is green, you may climb the rig-floor stair.')}
else if(q.t>4.1)stop();return}
if(S.scr||S.pop||S.slide||S.zip||S.climb)return;
if(S.charged&&S.grounded&&S.y<1.2&&Math.hypot(S.x-SX,S.z-MKZ)<.85){start();return}
if(S.charged&&S.y<1.6&&Math.abs(S.x-7.1)<1.14&&S.z>-23.6&&S.z<-21.05&&S.vz>0){
 S.z=-23.6;S.vz=0;if(performance.now()/1000-lastMsg>3){lastMsg=performance.now()/1000;window.__toast('Discharge at the front stand before ascending.')}return}
if(S.charged&&S.y<1.6&&S.x>BX0&&S.x<BX1&&S.z>BZ0&&S.z<BZ1){const dN=BZ1-S.z,dW=S.x-BX0,dE=BX1-S.x;if(dN<=dW&&dN<=dE||S.z>20.85)S.z=BZ1;else if(dW<dE)S.x=BX0;else S.x=BX1;S.vx=S.vz=0;
const t=performance.now()/1000;if(t-lastMsg>3){lastMsg=t;window.__toast('STATIC ELECTRICITY: you cannot climb until you are discharged. Step into the yellow circle at the discharge stand.')}}};
const tick=t=>{const s=1+.5*((t*.8)%1);pulse.scale.set(s,s,1);pulse.material.opacity=S.charged?.55*(1-((t*.8)%1)):.0;beam.material.opacity=(S.charged?.5:.3)+.1*Math.sin(t*3);arr.position.y=1.85+.1*Math.sin(t*2.6);arr.rotation.y=t*1.6;disc.material.opacity=.18+.07*Math.sin(t*3);
if(S.charged)led.material.color.setHex(Math.sin(t*6)>0?AMB:0x6b3d00)};
return{step,tick,stop}})();
