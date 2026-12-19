// ---- screen content: menu and the 21-slide induction ----
const TT=['Safety Induction','Welcome','Our main goals','Common rig site equipment','Hazard zone classification','Rig site hazard zones','Specific hazards and risks','Discharge static electricity','Three-point contact','Never stand under a suspended load','Slip, trip and fall','Restricted areas','HSE safety colour codes','H2S awareness','H2S exposure limits','Hazard reporting','Permit to work','Emergency escape route','Rig emergency alarm signals','Emergency contacts','Have a safe stay'];
const ui={mode:'menu',idx:0,hov:'',fade:1,prev:null,hits:[],dirty:true};
const imgs={},logo=new Image();logo.onload=()=>{ui.dirty=true};if(sitePhotos)logo.src='img/induction/logo.png';
const nm=i=>'img/induction/s'+String(i+1).padStart(2,'0')+'.jpg';
const getImg=i=>{let o=imgs[i];if(!o){o=imgs[i]={im:new Image(),ok:false,bad:false};o.im.onload=()=>{o.ok=true;ui.dirty=true};o.im.onerror=()=>{o.bad=true;ui.dirty=true};if(sitePhotos)o.im.src=nm(i);else o.bad=true}return o};
const keep=()=>{for(const k in imgs){const i=+k;if(i<ui.idx-1||i>ui.idx+2)delete imgs[k]}};
const hit=(id,x,y,w,h)=>ui.hits.push({id,x,y,w,h});
const btn=(q,id,x,y,w,h,label,ic)=>{hit(id,x,y,w,h);const hv=ui.hov===id;q.fillStyle=hv?'#2dd4a7':'rgba(255,255,255,.12)';rr(q,x,y,w,h,10);q.fill();q.strokeStyle=hv?'#b9fff0':'rgba(255,255,255,.35)';q.lineWidth=2;q.stroke();q.fillStyle=hv?'#04261f':'#fff';q.font='bold 24px system-ui,Arial,sans-serif';q.textAlign='center';
const cx=x+w/2,cy=y+h/2;if(ic==='prev'){q.beginPath();q.moveTo(x+30,cy);q.lineTo(x+46,cy-11);q.lineTo(x+46,cy+11);q.fill();q.fillText(label,cx+14,cy+8)}else if(ic==='next'){q.beginPath();q.moveTo(x+w-30,cy);q.lineTo(x+w-46,cy-11);q.lineTo(x+w-46,cy+11);q.fill();q.fillText(label,cx-14,cy+8)}else if(ic==='x'){q.strokeStyle=q.fillStyle;q.lineWidth=4;q.beginPath();q.moveTo(x+24,cy-9);q.lineTo(x+42,cy+9);q.moveTo(x+42,cy-9);q.lineTo(x+24,cy+9);q.stroke();q.fillText(label,cx+18,cy+8)}else q.fillText(label,cx,cy+8)};
function draw(){ui.hits=[];const q=sq;
if(ui.mode==='menu'){const gr=q.createLinearGradient(0,0,0,900);gr.addColorStop(0,'#08192a');gr.addColorStop(1,'#12304a');q.fillStyle=gr;q.fillRect(0,0,1600,900);
q.strokeStyle='rgba(120,190,255,.07)';q.lineWidth=1;for(let x=0;x<1600;x+=50){q.beginPath();q.moveTo(x,0);q.lineTo(x,900);q.stroke()}for(let y=0;y<900;y+=50){q.beginPath();q.moveTo(0,y);q.lineTo(1600,y);q.stroke()}
q.fillStyle='#f5c400';q.fillRect(0,0,1600,10);q.fillStyle='#fff';q.beginPath();q.arc(120,118,72,0,7);q.fill();if(logo.complete&&logo.naturalWidth)q.drawImage(logo,64,64,112,110);
q.textAlign='left';q.fillStyle='#9fb6c8';q.font='600 26px system-ui,Arial,sans-serif';q.fillText('CNPC CHUANQING DRILLING ENGINEERING COMPANY LIMITED',224,92);q.fillStyle='#fff';q.font='bold 66px system-ui,Arial,sans-serif';q.fillText('CCDC-73 SAFETY INDUCTION CENTRE',224,168);
q.fillStyle='#f5c400';q.font='600 30px system-ui,Arial,sans-serif';q.fillText('Select a programme',224,222);
const T4=[['New Employee Induction','21 slides · rig site safety, hazards, H2S, permits, emergencies',true],['Visitor Induction','Coming soon',false],['Contractor Induction','Coming soon',false],['Toolbox Talk','Coming soon',false]];
T4.forEach((t,i)=>{const x=90+(i%2)*720,y=290+Math.floor(i/2)*270,w=680,h=240,on=t[2],hv=on&&ui.hov==='tile'+i;hit('tile'+i,x,y,w,h);
if(on){const g2=q.createLinearGradient(x,y,x+w,y+h);g2.addColorStop(0,hv?'#14a38f':'#0f766e');g2.addColorStop(1,hv?'#0f766e':'#115e59');q.fillStyle=g2}else q.fillStyle='rgba(255,255,255,.05)';rr(q,x,y,w,h,22);q.fill();q.strokeStyle=on?(hv?'#b9fff0':'#34d399'):'rgba(255,255,255,.18)';q.lineWidth=on?5:2;q.stroke();
q.fillStyle=on?'#fff':'rgba(255,255,255,.12)';q.beginPath();q.arc(x+80,y+h/2,44,0,7);q.fill();q.fillStyle=on?'#0f766e':'#7d93a6';q.textAlign='center';q.font='bold 50px system-ui,Arial,sans-serif';q.fillText(String(i+1),x+80,y+h/2+18);
q.textAlign='left';q.fillStyle=on?'#fff':'#7d93a6';q.font='bold 44px system-ui,Arial,sans-serif';q.fillText(t[0],x+150,y+100);q.font='26px system-ui,Arial,sans-serif';q.fillStyle=on?'#d3f7ee':'#6a8094';
if(on){q.fillText('21 slides · rig site rules, hazards,',x+150,y+148);q.fillText('H2S, permits and emergencies',x+150,y+184)}else q.fillText(t[1],x+150,y+150);
if(on){q.fillStyle='#fff';q.font='bold 24px system-ui,Arial,sans-serif';q.textAlign='right';q.fillText('OPEN  ▶',x+w-34,y+h-26)}});
q.textAlign='center';q.fillStyle='#9fb6c8';q.font='24px system-ui,Arial,sans-serif';q.fillText('Click or tap a programme, or press 1 / Enter      Esc: leave the screen',800,868)}
else{q.fillStyle='#05080c';q.fillRect(0,0,1600,900);const AH=836,AW=AH*16/9,ax=(1600-AW)/2;const dr=(o,a)=>{if(!o)return;q.globalAlpha=a;if(o.ok)q.drawImage(o.im,ax,0,AW,AH);else{q.fillStyle='#1a2733';q.fillRect(ax,0,AW,AH);q.fillStyle='#9fb6c8';q.textAlign='center';q.font='bold 40px system-ui,Arial,sans-serif';q.fillText(o.bad?TT[ui.idx]:'Loading slide...',800,400);q.font='28px system-ui,Arial,sans-serif';q.fillText(o.bad?'Discussion prompt only • Consult the approved induction material.':'',800,450)}q.globalAlpha=1};
if(ui.fade<1&&ui.prev)dr(ui.prev,1);dr(getImg(ui.idx),ui.fade<1?ui.fade:1);hit('slide',ax,0,AW,AH);
q.fillStyle='#0b1622';q.fillRect(0,836,1600,64);q.fillStyle='#f5c400';q.fillRect(0,836,1600,3);
btn(q,'prev',20,846,170,46,'Prev','prev');btn(q,'next',200,846,170,46,'Next','next');btn(q,'menu',1250,846,150,46,'Menu');btn(q,'exit',1410,846,170,46,'Exit','x');
q.textAlign='left';q.fillStyle='#fff';q.font='bold 24px system-ui,Arial,sans-serif';q.fillText((ui.idx+1)+' / '+NS+'   '+TT[ui.idx],400,872);q.fillStyle='rgba(255,255,255,.18)';q.fillRect(400,884,820,6);q.fillStyle='#2dd4a7';q.fillRect(400,884,820*(ui.idx+1)/NS,6)}
stx.needsUpdate=true;ui.dirty=false}
const open=()=>{ui.mode='slides';ui.idx=0;ui.prev=null;ui.fade=1;keep();getImg(1);ui.dirty=true};
const go=d=>{const n=Math.max(0,Math.min(NS-1,ui.idx+d));if(n===ui.idx)return;ui.prev=getImg(ui.idx);ui.idx=n;ui.fade=0;keep();getImg(n+1);ui.dirty=true};
const act=id=>{if(id.startsWith('tile')){if(id==='tile0')open();return}if(id==='prev')go(-1);else if(id==='next')go(1);else if(id==='menu'){ui.mode='menu';ui.dirty=true}else if(id==='exit')exit();else if(id==='slide')go(1)};
// ---- the transition ----
const near=()=>S.on&&!S.scr&&!S.slide&&!S.zip&&!S.climb&&S.grounded&&Math.abs(S.y-FL)<.6&&Math.hypot(S.x-(CX+MKX),S.z-CZ)<1;
const btnX=document.createElement('button');btnX.id='scrx';btnX.textContent='✕  Leave the screen';
{const st=document.createElement('style');st.textContent='#scrx{position:fixed;right:16px;bottom:16px;z-index:9;display:none;padding:10px 16px;font:700 14px system-ui,sans-serif;background:#0f766e;color:#fff;border:1px solid #34d399;border-radius:10px;cursor:pointer}body.scr #scrx{display:block}body.scr #wkt,body.scr #wkcross,body.scr #wkstack,body.scr #bar,body.scr #key,body.scr #tg,body.scr #side,body.scr #h2s{display:none!important}body.scr canvas{cursor:default}';document.head.appendChild(st)}
document.body.appendChild(btnX);
const openScr=()=>{if(S.scr||!near())return;S.scr={t:0,dir:1,f0:camera.fov};ui.mode='menu';ui.hov='';ui.dirty=true;document.body.classList.add('scr');try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}};
const exit=()=>{if(S.scr)S.scr.dir=-1};
const fin=()=>{camera.fov=S.scr.f0;camera.updateProjectionMatrix();S.scr=null;S.keepWalk=true;S.scrEnd=performance.now();document.body.classList.remove('scr');document.dispatchEvent(new Event('pointerlockchange'));try{const p=!TOUCH&&renderer.domElement.requestPointerLock&&renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(_){}};
btnX.addEventListener('click',e=>{e.preventDefault();exit();try{const p=renderer.domElement.requestPointerLock&&!TOUCH&&renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(_){}});
const V=new THREE.Vector3(),DV=new THREE.Vector3();
const cam=dt=>{const q=S.scr;q.t=Math.max(0,Math.min(1,q.t+q.dir*dt/1.15));const e=q.t*q.t*(3-2*q.t);
const px=camera.position.x,py=camera.position.y,pz=camera.position.z,y0=S.yaw,p0=S.pitch;let dy=-Math.PI/2-y0;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
camera.position.set(px+(CX+SCX-2.3-px)*e,py+(SCY-py)*e,pz+(CZ-pz)*e);camera.rotation.set(p0*(1-e),y0+dy*e,0);
const ar=camera.aspect||1.78,th=Math.max(SH*1.12/(2*2.3),SW*1.12/(2*2.3*ar)),f1=Math.max(28,Math.min(75,2*Math.atan(th)*180/Math.PI));camera.fov=q.f0+(f1-q.f0)*e;camera.updateProjectionMatrix();
if(q.dir<0&&q.t<=0)fin()};
const uv=(cx,cy)=>{const cv=renderer.domElement,r=cv.getBoundingClientRect();V.set((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height*2-1),.5).unproject(camera);DV.copy(V).sub(camera.position).normalize();if(DV.x<=1e-4)return null;const t=(CX+SCX-camera.position.x)/DV.x,hy=camera.position.y+DV.y*t,hz=camera.position.z+DV.z*t;
const u=.5+(hz-CZ)/SW,v=.5+(hy-SCY)/SH;if(u<0||u>1||v<0||v>1)return null;return[u*1600,(1-v)*900]};
const pick=p=>{if(!p)return'';for(const h of ui.hits)if(p[0]>=h.x&&p[0]<=h.x+h.w&&p[1]>=h.y&&p[1]<=h.y+h.h)return h.id;return''};
{const cv=renderer.domElement;cv.addEventListener('pointermove',e=>{if(!S.scr||S.scr.t<.9||S.scr.dir<0)return;const id=pick(uv(e.clientX,e.clientY)),ok=id&&!(id.startsWith('tile')&&id!=='tile0');const h=ok?id:'';if(h!==ui.hov){ui.hov=h;ui.dirty=true}cv.style.cursor=h?'pointer':'default'});
cv.addEventListener('click',e=>{if(!S.scr||S.scr.t<.9||S.scr.dir<0)return;const id=pick(uv(e.clientX,e.clientY));if(id)act(id)})}
const key=e=>{const q=S.scr;if(e.code==='Escape'){exit();return true}if(q.t<.9||q.dir<0)return true;const c=e.code;
if(c==='KeyM'){ui.mode='menu';ui.dirty=true}else if(ui.mode==='menu'){if(c==='Digit1'||c==='Numpad1'||c==='Enter'||c==='Space')open()}
else if(c==='ArrowRight'||c==='KeyD'||c==='Space'||c==='Enter'||c==='PageDown')go(1);else if(c==='ArrowLeft'||c==='KeyA'||c==='Backspace'||c==='PageUp')go(-1);else if(c==='Home'){go(-ui.idx)}else if(c==='End'){go(NS)}return true};
const where=()=>{if(!S.on||S.y>FL+1.5)return null;const x=S.x-CX,z=S.z-CZ;if(Math.abs(x)<IX&&Math.abs(z)<IZ&&Math.abs(S.y-FL)<.7)return'MEETING & INDUCTION ROOM · Briefings and induction only. Keep the aisle and the exit clear. Walk to the glowing circle in front of the screen.';return null};
const prompt=()=>near()?'Press F to use the induction screen':null;
const tick=(t,dt)=>{const s=1+.5*((t*.8)%1);pulse.scale.set(s,s,1);pulseM.opacity=.55*(1-((t*.8)%1));beam.material.opacity=.45+.12*Math.sin(t*3);arr.position.y=1.85+.1*Math.sin(t*2.6);arr.rotation.y=t*1.6;disc.material.opacity=.18+.07*Math.sin(t*3);
mkr.visible=!S.scr;roof.visible=sid!=='meetroom';
if(ui.fade<1){ui.fade=Math.min(1,ui.fade+dt/.28);ui.dirty=true}if(ui.dirty)draw()};
draw();
return{near,open:openScr,cam,key,where,prompt,tick,exit,ui,fin}})();
