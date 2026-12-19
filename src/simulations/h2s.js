// ===================== H2S EMERGENCY SIMULATION =====================
// Gaussian-puff dispersion model of a continuous release (rig floor, mud tank, or both). Each puff is advected by a logarithmic-profile wind with gusts and a slowly meandering
// direction, spreads with Briggs neutral (class D) sigma-y / sigma-z (vertical mixing reduced because H2S is 1.19 x denser than air), sinks and slumps because it is heavier than
// air, reflects off the ground / rig floor / tank roof, collects in the cellar pit (sheltered from the wind), and is summed at the guide's nose and at the fixed gas detectors.
// ppm = mg/m3 x 24.45/34.08. The light-green colour is only a visual aid: real H2S is colourless.
const H2S=(()=>{
const MAXP=3600,RATE=6,MR=musterBounds,MC=musterCenter,Q2=Math.pow(2*Math.PI,1.5),RR=()=>Math.random(),RN=()=>(RR()+RR()+RR()-1.5)*1.55;
const px=new Float32Array(MAXP),py=new Float32Array(MAXP),pz=new Float32Array(MAXP),pq=new Float32Array(MAXP),pa=new Float32Array(MAXP),pd=new Float32Array(MAXP),pv=new Float32Array(MAXP),psy=new Float32Array(MAXP),psz=new Float32Array(MAXP),ph=new Float32Array(MAXP),pc=new Float32Array(MAXP);
const pg=new Float32Array(MAXP),pr=new Float32Array(MAXP),alive=new Uint8Array(MAXP);let head=0,cnt=0;
const pos=new Float32Array(MAXP*3),aSz=new Float32Array(MAXP),aAl=new Float32Array(MAXP);
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage));geo.setAttribute('aSize',new THREE.BufferAttribute(aSz,1).setUsage(THREE.DynamicDrawUsage));geo.setAttribute('aAlpha',new THREE.BufferAttribute(aAl,1).setUsage(THREE.DynamicDrawUsage));geo.setDrawRange(0,0);
const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uK:{value:600},uMax:{value:80}},
vertexShader:'attribute float aSize;attribute float aAlpha;uniform float uK;uniform float uMax;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=max(-mv.z,.5);gl_PointSize=d<2.5?0.:clamp(aSize*uK/d,2.,uMax);vA=aAlpha*smoothstep(2.5,6.,d);}',
fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*2.6)*(1.-smoothstep(.75,1.,d));if(a*vA<.004)discard;gl_FragColor=vec4(.62,.95,.40,a*vA);}'});
const cloud=new THREE.Points(geo,mat);cloud.frustumCulled=false;cloud.renderOrder=15;cloud.visible=false;cloud.raycast=()=>{};scene.add(cloud);
// fixed gas detectors
const shakerX=siteLayout.eastTankX+siteLayout.mudOffsetX+.6;
const DET=[['Rig floor E',8.85,FH+1.2,8.5],['Rig floor W',-8.85,FH+1.2,8.5],['Rig floor NE',8.85,FH+1.2,-9],['Rig floor NW',-8.85,FH+1.2,-9],['Rotary',3,FH+1.2,3],['Cellar / BOP',0,1.6,4.3],['Shaker tank',shakerX,3.6,5.6+tankShiftZ],['Tank 1',22.35,3.4,-4+tankShiftZ],['Tank 3',25.45,3.4,-25+tankShiftZ],['Tank 5',17.95,3.4,-26+tankShiftZ]].map(d=>({n:d[0],x:d[1],y:d[2],z:d[3],c:0,led:null}));
{const bm=new THREE.MeshStandardMaterial({color:rigColors.yellow,roughness:.5,metalness:.2}),pm=new THREE.MeshStandardMaterial({color:rigColors.pipeGrey});bm.userData.nowx=pm.userData.nowx=1;
DET.forEach(d=>{const g=new THREE.Group();g.position.set(d.x,d.y,d.z);const b=new THREE.Mesh(new THREE.BoxGeometry(.26,.34,.16),bm);b.raycast=()=>{};g.add(b);const l=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0x22c55e}));l.position.set(0,.22,0);l.raycast=()=>{};g.add(l);d.led=l;
const pl=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,d.y>8?1.0:1.2,6),pm);pl.position.y=-.75;pl.raycast=()=>{};g.add(pl);g.visible=false;scene.add(g);d.g=g})}
let cullPPM=6,fq=0,fa=0,fn=0,fr=0,dI=0,on=false,done=null,T=0,U10=4,ALPHA=0,wv={x:0,z:0,u:0,a:0},ph1=[RR()*6,RR()*6,RR()*6,RR()*6],src=[],acc=[],pk=0,health=100,ppm=0,alarm=0,alT=0,emitted=0,hudT=0,coll=false,srcMode='';
// ground / floor height under a point (rig floor slab, tank roofs and the cellar pit are the only height changes that matter here)
function gnd(x,z,y){if(Math.abs(x)<3.5&&Math.abs(z)<3.5)return -2.15;if(y>FH-.8&&((Math.abs(x)<=9&&Math.abs(z)<=9.5)||(Math.abs(x)>9&&Math.abs(x)<=12.8&&z>=-5.35&&z<=1.1)||(x>=-12.85&&x< -9&&z>=4.25&&z<=6.15)))return FH;if(x>=17.8&&x<=27.5&&z>=-31.5+tankShiftZ&&z<=6.9+tankShiftZ&&(x>=22.2||z<=-6.6+tankShiftZ)&&y>2.3)return 2.64;return .2}
function windAt(t){const sp=U10*(1+.12*Math.sin(.4*t+ph1[0])+.08*Math.sin(1.1*t+ph1[1])),a=ALPHA+8*Math.sin(.23*t+ph1[2])+4*Math.sin(.7*t+ph1[3]),r=a*Math.PI/180;return{u:sp,a:a,x:-Math.sin(r),z:Math.cos(r)}}
const COMP=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
function emit(s){const i=head;head=(head+1)%MAXP;if(cnt<MAXP)cnt++;px[i]=s.x+RN()*.15;py[i]=s.y+RR()*.2;pz[i]=s.z+RN()*.15;pq[i]=s.Q/s.rate*(.9+.2*RR());pa[i]=0;pd[i]=0;pv[i]=.5+RR()*.6;psy[i]=.3;psz[i]=.3;pg[i]=gnd(px[i],pz[i],py[i]);ph[i]=py[i]-pg[i];pc[i]=1e4;pr[i]=.6+.8*RR();alive[i]=1}
function sigma(i){const s=pd[i]+.5*pa[i],a=pa[i];psy[i]=Math.sqrt(.09+Math.pow(.15*s/Math.sqrt(1+1e-4*s),2)+Math.pow(.3*a*Math.exp(-a/40),2));psz[i]=Math.sqrt(.09+Math.pow(.7*.1*s/Math.sqrt(1+.0015*s),2))}
function conc(x,y,z){let c=0;for(let i=0;i<MAXP;i++){if(!alive[i])continue;const sy=psy[i],dx=x-px[i];if(dx>4*sy||dx<-4*sy)continue;const dz=z-pz[i];if(dz>4*sy||dz<-4*sy)continue;if(y<pg[i]-.05)continue;const sz=psz[i],r2=(dx*dx+dz*dz)/(2*sy*sy);if(r2>8)continue;const a=y-py[i],b=y+py[i]-2*pg[i];
c+=pq[i]/(Q2*sy*sy*sz)*Math.exp(-r2)*(Math.exp(-a*a/(2*sz*sz))+Math.exp(-b*b/(2*sz*sz)))}return c*717}
function step(dt){vaneUpd(dt);if(!on)return;
// adaptive quality: if frames are slow, draw only the denser parts of the cloud and smaller sprites (the physics is not affected)
fa+=dt;fn++;if(fa>1.2){const ft=fa/fn;fa=0;fn=0;if(ft>.034&&fq<4){fq++}else if(ft<.02&&fq>0){fq--}cullPPM=6*Math.pow(2.2,fq);mat.uniforms.uMax.value=Math.max(36,80-fq*14)}
dt=Math.min(dt,.05);T+=dt;const w=wv=windAt(T);
src.forEach((s,k)=>{acc[k]+=s.rate*dt*(1+.1*Math.sin(T*.7+k));while(acc[k]>=1){acc[k]--;emit(s)}});
for(let i=0;i<MAXP;i++){if(!alive[i])continue;let g=gnd(px[i],pz[i],py[i]),h=py[i]-g;const zr=Math.max(h,.5),inPit=Math.abs(px[i])<3.5&&Math.abs(pz[i])<3.5&&py[i]<.3;let u=w.u*Math.pow(zr/10,.17);if(inPit)u*=.15;
const vx=w.x*u+RN()*.45,vz=w.z*u+RN()*.45;px[i]+=vx*dt;pz[i]+=vz*dt;pd[i]+=Math.hypot(vx,vz)*dt;
pv[i]*=Math.exp(-dt/2);const vs=.15+.25*Math.min(1,pc[i]/2000);py[i]+=(pv[i]-vs+RN()*.12)*dt;g=gnd(px[i],pz[i],py[i]);if(py[i]<g+.02)py[i]=g+.02;pg[i]=g;ph[i]=py[i]-g;pa[i]+=dt;sigma(i);
const c=pq[i]/(Q2*psy[i]*psy[i]*psz[i])*(1+Math.exp(-2*ph[i]*ph[i]/(psz[i]*psz[i])))*717;pc[i]=c;
if(psy[i]>70||pa[i]>300||Math.abs(px[i])>150||Math.abs(pz[i])>150||(pa[i]>8&&c<.4)){alive[i]=0;continue}}
// render buffers
let n=0;for(let i=0;i<MAXP;i++){if(!alive[i]||pc[i]<cullPPM)continue;pos[n*3]=px[i];pos[n*3+1]=py[i];pos[n*3+2]=pz[i];aSz[n]=Math.max(1.2,psy[i]*2.6*(.8+.4*pr[i]));aAl[n]=Math.pow(Math.min(1,pc[i]/150),.6)*.5*pr[i];n++}
geo.setDrawRange(0,n);geo.attributes.position.needsUpdate=geo.attributes.aSize.needsUpdate=geo.attributes.aAlpha.needsUpdate=true;
const H=renderer.getDrawingBufferSize(new THREE.Vector2()).y;mat.uniforms.uK.value=H/(2*Math.tan(camera.fov*Math.PI/360));
// detectors (4 Hz)
dI=(dI+1)%DET.length;{const d=DET[dI];d.c=conc(d.x,d.y,d.z);d.led.material.color.setHex(d.c>=20?0xef4444:d.c>=10?0xf59e0b:0x22c55e)}
let mx=0;DET.forEach(d=>{mx=Math.max(mx,d.c)});mx=Math.max(mx,ppm);alarm=mx>=20?2:mx>=10?1:(alarm&&mx>=5?alarm:0);
audioSet(alarm,T);
// guide
const S=WK.S;const eyeY=S.y+1.5;fr^=1;if(!done&&fr)ppm=conc(S.x,eyeY,S.z);if(!done){pk=Math.max(pk,ppm);
if(ppm>=1000){health=0}else if(ppm>=10)health-=.012*Math.pow(ppm,1.1)*dt;else if(ppm<1)health=Math.min(100,health+.3*dt);
if(health<=0&&!done)finish(false);
if(S.x>=MR[0]&&S.x<=MR[1]&&S.z>=MR[2]&&S.z<=MR[3]&&!done)finish(true)}
// windsock follows the wind (points downwind)

hudT-=dt;if(hudT<=0){hudT=.1;hud()}}
// windsock on the roof of the left doghouse (points downwind with the simulated wind, droops in light air, sways gently otherwise)
const VN=new THREE.Group();VN.position.set(-11,FH+3.5,-2.75);scene.add(VN);const VR=new THREE.Group(),SK=new THREE.Group();VR.position.y=2.3;VR.add(SK);
{const m1=new THREE.MeshStandardMaterial({color:rigColors.pipeGrey,roughness:.5,metalness:.4});m1.userData.nowx=1;
const A=(g,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.raycast=()=>{};o.castShadow=true;g.add(o);return o};
A(VN,new THREE.BoxGeometry(.5,.12,.5),m1,0,.06,0);A(VN,new THREE.CylinderGeometry(.035,.035,2.4,8),m1,0,1.25,0);
const ring=A(SK,new THREE.TorusGeometry(.32,.025,6,16),m1,0,0,0);ring.rotation.y=Math.PI/2;
for(let i=0;i<5;i++){const r0=.31-i*.045,r1=.27-i*.045,sm=new THREE.MeshStandardMaterial({color:i%2?rigColors.white:0xf97316,roughness:.9,side:2});sm.userData.nowx=1;const sg=A(SK,new THREE.CylinderGeometry(r1,r0,.42,12,1,true),sm,.21+i*.42,0,0);sg.rotation.z=Math.PI/2}
VN.add(VR)}
let vt=0;function vaneUpd(dt){vt+=dt;const sp=on?wv.u:1.5,th=on?Math.atan2(-wv.z,wv.x):.8+.25*Math.sin(vt*.4)+.1*Math.sin(vt*1.3),droop=Math.max(0,1.25-sp*.22)+.05*Math.sin(vt*5),k=Math.min(1,dt*3);
// both windsocks (this one and the big pole by the silos) behave identically: heading follows the wind, droop follows the speed
[[VR,SK],[wp,wp]].forEach(q=>{let d=th-q[0].rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));q[0].rotation.y+=d*k;q[1].rotation.z+=(-droop-q[1].rotation.z)*Math.min(1,dt*4)})}
// ---------------- audio ----------------
let AC=null,osc=null,og=null;
function audioStart(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();if(osc)return;osc=AC.createOscillator();osc.type='square';og=AC.createGain();og.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;osc.connect(lp);lp.connect(og);og.connect(AC.destination);osc.start()}catch(e){osc=null}}
function audioStop(){try{if(osc){osc.stop();osc.disconnect()}}catch(e){}osc=null;og=null}
function audioSet(level,t){if(!osc||!og)return;let f=700,g=0;if(level==2){f=650+500*(.5+.5*Math.sin(t*2*Math.PI/1.3));g=.07}else if(level==1){if((t%2)<.9){f=880;g=.055}}osc.frequency.value=f;og.gain.setTargetAtTime(g,AC.currentTime,.02)}
// ---------------- HUD ----------------
const st=document.createElement('style');st.textContent='#h2s{position:fixed;top:12px;left:510px;right:150px;max-width:560px;z-index:6;display:none;color:#f1f5f9;font:13px/1.35 system-ui,sans-serif;pointer-events:none}#h2s .c{background:rgba(15,23,32,.88);border:1px solid rgba(148,163,184,.35);border-radius:12px;padding:9px 12px;box-shadow:0 6px 22px rgba(0,0,0,.35);}#h2s h4{margin:0 0 5px;font-size:13px;letter-spacing:.04em;color:#bef264}#h2s .r{display:flex;gap:10px;align-items:center;margin-top:5px}#h2s .ar{width:34px;height:34px;border-radius:50%;border:1px solid #64748b;position:relative;flex:none}#h2s .ar i{position:absolute;left:50%;top:50%;width:0;height:0;margin:-13px 0 0 -5px;border:5px solid transparent;border-bottom:15px solid #38bdf8;border-top:0;transform-origin:50% 100%;transform-origin:5px 13px}#h2s .ar.m i{border-bottom-color:#4ade80}#h2s .bar{height:7px;border-radius:4px;background:#334155;overflow:hidden;flex:1}#h2s .bar b{display:block;height:100%;background:#84cc16}#h2s .al{margin-top:6px;padding:4px 8px;border-radius:7px;font-weight:700;display:none}#h2s .al.a1{display:block;background:#b45309}#h2s .al.a2{display:block;background:#b91c1c;animation:h2sb .5s infinite alternate}@keyframes h2sb{to{opacity:.55}}@media(max-width:1180px){#h2s{left:50%;right:auto;transform:translateX(-50%);top:168px;width:min(540px,94vw)}}#h2sv{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(120,200,60,0) 35%,rgba(70,140,30,.85) 100%)}#h2sr{position:fixed;inset:0;z-index:9;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font-family:system-ui,sans-serif}#h2sr div{background:#0f1720;color:#f1f5f9;border:1px solid #475569;border-radius:14px;padding:20px 26px;max-width:440px;text-align:center}#h2sr h2{margin:0 0 8px}#h2sr button{margin:12px 6px 0;padding:8px 14px;border-radius:8px;border:1px solid #64748b;background:#1e293b;color:#fff;font:600 13px system-ui;cursor:pointer}#h2sr button.go{background:#65a30d;border-color:#65a30d}';document.head.appendChild(st);
const hd=document.createElement('div');hd.id='h2s';hd.innerHTML='<div class="c"><h4>H₂S DRILL · SIMULATED VALUES</h4><div class="r"><div class="ar" id="h2w"><i></i></div><div id="h2wt" style="flex:1"></div><div class="ar m" id="h2m"><i></i></div><div id="h2mt" style="min-width:92px"></div></div><div class="r"><span style="width:62px">H2S</span><div class="bar"><b id="h2pb"></b></div><span id="h2pt" style="min-width:128px;text-align:right"></span></div><div class="r"><span style="width:62px">Score</span><div class="bar"><b id="h2hb" style="background:#22c55e"></b></div><span id="h2ht" style="min-width:128px;text-align:right"></span></div><div id="h2st" style="margin-top:5px;color:#cbd5e1"></div><div class="al" id="h2al"></div></div>';document.body.appendChild(hd);
const vg=document.createElement('div');vg.id='h2sv';document.body.appendChild(vg);
const rs=document.createElement('div');rs.id='h2sr';rs.innerHTML='<div><h2 id="h2rt"></h2><p id="h2rp" style="margin:0;color:#cbd5e1"></p><button class="go" id="h2ra">Run again (new random case)</button><button id="h2rc">Close</button></div>';document.body.appendChild(rs);
const $h=id=>document.getElementById(id);
function bearing(dx,dz){return (Math.atan2(dx,-dz)*180/Math.PI+360)%360}
function status(p){return 'H₂S is colourless. Never rely on smell. The cloud and score are training aids. Follow the site emergency plan.'}
function hud(){const S=WK.S,w=wv,d=new THREE.Vector3();camera.getWorldDirection(d);const vb=bearing(d.x,d.z),wb=bearing(w.x,w.z),mb=bearing(MC[0]-S.x,MC[1]-S.z),mdist=Math.hypot(MC[0]-S.x,MC[1]-S.z);
$h('h2w').firstChild.style.transform='rotate('+(wb-vb)+'deg)';$h('h2m').firstChild.style.transform='rotate('+(mb-vb)+'deg)';
$h('h2wt').innerHTML='Wind '+w.u.toFixed(1)+' m/s from <b>'+COMP[Math.round(((wb+180)%360)/22.5)%16]+'</b> ('+Math.round((wb+180)%360)+'&deg;)<br><span style="color:#94a3b8">blue arrow = where it blows to</span>';
$h('h2mt').innerHTML='Muster<br><b>'+Math.round(mdist)+' m</b>';
$h('h2pb').style.width=Math.min(100,Math.sqrt(ppm/700)*100)+'%';$h('h2pb').style.background=ppm>=100?'#dc2626':ppm>=10?'#f59e0b':'#84cc16';$h('h2pt').textContent=ppm.toFixed(ppm<10?1:0)+' ppm (simulated)';
$h('h2hb').style.width=Math.max(0,health)+'%';$h('h2hb').style.background=health<35?'#dc2626':health<65?'#f59e0b':'#22c55e';$h('h2ht').textContent=Math.round(Math.max(0,health))+' %   t = '+Math.round(T)+' s';
$h('h2st').textContent=status(ppm);
const a=$h('h2al');a.className='al'+(alarm?' a'+alarm:'');const names=DET.filter(q=>q.c>=10).map(q=>q.n);if(ppm>=10)names.push('your personal monitor');a.textContent=(alarm==2?'H2S HIGH ALARM: ':'H2S LOW ALARM: ')+(names.join(', ')||'detectors');
vg.style.opacity=Math.min(.9,(1-health/100)*.9+(ppm>=10?.08:0))}
function finish(ok){if(done)return;done=ok?'ok':'bad';coll=!ok;audioSet(0,0);try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
$h('h2rt').textContent=ok?'You reached the muster point':'Drill stopped • Score depleted';$h('h2rt').style.color=ok?'#86efac':'#fca5a5';
$h('h2rp').innerHTML=ok?('Time '+Math.round(T)+' s, peak exposure '+Math.round(pk)+' ppm, drill score '+Math.round(health)+'%.<br>Wind was '+wv.u.toFixed(1)+' m/s from '+COMP[Math.round(ALPHA/22.5)%16]+'. Release: '+srcMode+'.'):('Scenario ended after '+Math.round(T)+' s (peak '+Math.round(pk)+' ppm). Wind was '+wv.u.toFixed(1)+' m/s from '+COMP[Math.round(ALPHA/22.5)%16]+'. Release: '+srcMode+'.<br>Review the wind direction and safe routes with the instructor. Follow the site emergency plan.');
rs.style.display='flex'}
// ---------------- start / stop ----------------
function pickSpawn(){scene.updateMatrixWorld(true);const cand=[];scene.traverse(o=>{if(o.isMesh&&o.visible&&o.raycast===THREE.Mesh.prototype.raycast&&!(o.material&&o.material.transparent))cand.push(o)});
const rc=siteRay(),dn=new THREE.Vector3(0,-1,0),up=new THREE.Vector3(0,1,0);
for(let k=0;k<600;k++){const r=RR();let x,z;if(r<.15){x=-10+RR()*20;z=-9.5+RR()*19}else if(r<.3){x=18+RR()*13;z=-30+RR()*36}else{x=-66+RR()*132;z=-50+RR()*100}
rc.set(new THREE.Vector3(x,60,z),dn);rc.far=100;let h=rc.intersectObjects(cand,false);if(!h.length)continue;const y=h[0].point.y;if(!(Math.abs(y-.2)<.06||Math.abs(y-2.64)<.05||Math.abs(y-FH)<.06))continue;
if(Math.hypot(x-MC[0],z-MC[1])<15)continue;if(src.some(s=>Math.hypot(s.x-x,s.z-z)<6&&Math.abs(s.y-y)<5))continue;
let bad=false;for(let a=0;a<8&&!bad;a++){const dx=Math.cos(a*Math.PI/4),dz=Math.sin(a*Math.PI/4);for(const hh of[.4,1.1]){rc.set(new THREE.Vector3(x,y+hh,z),new THREE.Vector3(dx,0,dz));rc.far=.55;if(rc.intersectObjects(cand,false).length){bad=true;break}}}
if(bad)continue;rc.set(new THREE.Vector3(x,y+.1,z),up);rc.far=2;if(rc.intersectObjects(cand,false).length)continue;return[x,y,z]}
return[10,.2,31]}
function start(o){o=o||{};stop(true);
ALPHA=o.from!=null?o.from:RR()*360;U10=o.speed!=null?o.speed:3+RR()*3;ph1=[RR()*6,RR()*6,RR()*6,RR()*6];
let m=o.src;if(typeof m=='string')m=m=='both'?['floor','shaker']:[m];if(!m){const k=1+Math.floor(RR()*7);m=['floor','shaker','cellar'].filter((q,n)=>k>>n&1)}src=[];
if(m.includes('floor'))src.push({x:(RR()-.5)*3,y:FH+.45,z:(RR()-.5)*3,Q:60+RR()*100,rate:RATE});
if(m.includes('shaker'))src.push({x:shakerX+(RR()-.5)*.8,y:3.1,z:tankShiftZ+(RR()<.5?1.8:4.2)+(RR()-.5)*.6,Q:40+RR()*80,rate:RATE});
if(m.includes('cellar'))src.push({x:(RR()-.5)*1.6,y:-1.4,z:(RR()-.5)*1.6,Q:30+RR()*70,rate:RATE});
const NM={floor:'rig floor',shaker:'shale shaker',cellar:'cellar'},nm=m.map(q=>NM[q]);srcMode=nm.length>1?nm.slice(0,-1).join(', ')+' and '+nm[nm.length-1]+' together':nm[0];acc=src.map(()=>0);
alive.fill(0);head=0;cnt=0;T=0;pk=0;health=100;ppm=0;alarm=0;alT=0;done=null;coll=false;wv=windAt(0);
if(!WK.on)WK.enter();const S=WK.S,sp=o.spawn||pickSpawn();S.x=sp[0];S.z=sp[2];S.y=sp[1];S.vx=S.vz=S.vy=0;S.grounded=true;S.tread=false;if(S.slide)slideChain.visible=true;S.slide=null;S.climb=null;S.zip=null;S.peak=S.y;S.eyeY=S.y+1.66;S.yaw=o.yaw!=null?o.yaw:RR()*Math.PI*2;S.pitch=-.05;
cloud.visible=true;DET.forEach(d=>{d.g.visible=true;d.c=0;d.led.material.color.setHex(0x22c55e)});on=true;hd.style.display='block';rs.style.display='none';audioStart();bH.setAttribute('aria-pressed','true');bH.textContent='Stop H2S simulation';hudT=0}
function stop(quiet){on=false;done=null;cloud.visible=false;DET.forEach(d=>{d.g.visible=false});hd.style.display='none';rs.style.display='none';vg.style.opacity=0;audioStop();bH.setAttribute('aria-pressed','false');bH.textContent='H2S simulation';alive.fill(0);geo.setDrawRange(0,0)}
const bH=document.createElement('button');bH.id='bH';bH.setAttribute('aria-pressed','false');bH.textContent='H2S simulation';const bar=document.getElementById('bar');bar.insertBefore(bH,document.getElementById('bR'));
bH.onclick=()=>on?stop():start();$h('h2ra').onclick=()=>start();$h('h2rc').onclick=()=>stop();
// when the guide has collapsed, ignore the keyboard
function freeze(){if(on&&coll){for(const k in WK.keys)WK.keys[k]=false;WK.S.jx=WK.S.jy=0}}
return{socks:()=>[VR,SK,wp],start,stop,step,freeze,conc,get on(){return on},get state(){return{ppm,health,alarm,T,done,wind:wv,pk,src,cnt}},DET,alive,px,py,pz}})();
