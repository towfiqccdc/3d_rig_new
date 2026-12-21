// ===== MUD SYSTEM (teaching model) =====
// Built in its own frame (MR) shifted 4.5 m toward the rig. Local x = world x + 4.5.
// Flow: bell nipple > flowline > header box > 2 shale shakers > sand trap > vacuum degasser > desander > desilter > centrifuge > clean-mud tank > active/mixing tank > suction manifold > 2 mud pumps > pump manifold > standpipe.
// Well control: BOP > choke line > choke manifold > mud-gas separator (vent + blowdown lines lie on the ground to the flare pit). All solids waste drains by gravity to the mud disposal pit.
const MR=new THREE.Group();MR.position.x=siteLayout.mudOffsetX;scene.add(MR);
const MS=((G0,MR)=>{
const G=(id,x=0,y=0,z=0,p=MR)=>G0(id,x,y,z,p);
const E=siteLayout.eastTankX,W=siteLayout.westTankX,shM=new THREE.MeshStandardMaterial({color:0x6f7b86,roughness:.7,metalness:.3}),YL=rigColors.yellow,TL=12,TH=2.4,TB=.2,TP=TB+TH,P3=(x,y,z)=>new THREE.Vector3(x,y,z),PC=rigColors.pipeGrey,BL=0x1f64b0,MB=rigColors.motorBlue,ST=rigColors.steel,DK=rigColors.darkFrame,RD=0x8a2b2b,HR=rigColors.red;
const FL=G(null),LB=G(null);FL.visible=LB.visible=false;window.LBG=LB;window.LBFL=FL;
function pipe(g,pts,r,c){pts.forEach((q,i)=>{if(i)strut(P3(...pts[i-1]),P3(...q),r,c,g);if(i&&i<pts.length-1)add(g,new THREE.SphereGeometry(r,8,6),c,q[0],q[1],q[2],.5,.6)})}
function valve(g,x,y,z){B(g,.3,.3,.3,DK,x,y,z,.6,.5);C(g,.03,.03,.35,ST,x,y+.3,z,6,.6);add(g,new THREE.TorusGeometry(.2,.03,6,14),HR,x,y+.48,z,.5,.5).rotation.x=Math.PI/2}
// flanged gate valve with bonnet, stem and hand wheel (axis 'x' or 'z' = pipe direction)
function gate(g,x,y,z,ax,wc){const o=ax=='x';B(g,o?.3:.32,.42,o?.32:.3,rigColors.frameSteel,x,y,z,.7,.4);[-1,1].forEach(s=>C(g,.2,.2,.05,ST,x+(o?s*.2:0),y,z+(o?0:s*.2),12,.6).rotation.set(o?0:Math.PI/2,0,o?Math.PI/2:0));C(g,.12,.12,.34,0x5f6a75,x,y+.38,z,10,.6);C(g,.02,.02,.4,ST,x,y+.7,z,6,.7);add(g,new THREE.TorusGeometry(.17,.025,6,16),wc||HR,x,y+.88,z,.5,.5).rotation.x=Math.PI/2}
function dial(g,x,y,z){C(g,.17,.17,.06,rigColors.offWhite,x,y,z,16,.3).rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(.17,.02,6,16),rigColors.charcoal,x-.03,y,z,.5,.5).rotation.y=Math.PI/2;B(g,.02,.12,.015,rigColors.red,x-.04,y+.02,z)}
function label(t,x,y,z,col){const c=document.createElement('canvas'),q=c.getContext&&c.getContext('2d');if(!q)return;const F='bold 54px system-ui,sans-serif';q.font=F;const tw=Math.ceil(q.measureText(t).width),w=tw+56,h=84;c.width=w;c.height=h;
q.fillStyle=col||'#1d4ed8';q.strokeStyle='rgba(255,255,255,.9)';q.lineWidth=4;q.beginPath();q.moveTo(26,3);q.lineTo(w-26,3);q.quadraticCurveTo(w-3,3,w-3,26);q.lineTo(w-3,h-26);q.quadraticCurveTo(w-3,h-3,w-26,h-3);q.lineTo(26,h-3);q.quadraticCurveTo(3,h-3,3,h-26);q.lineTo(3,26);q.quadraticCurveTo(3,3,26,3);q.fill();q.stroke();q.fillStyle='#fff';q.font=F;q.textAlign='center';q.textBaseline='middle';q.fillText(t,w/2,h/2+2);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(w/h*.5,.5,1);s.position.set(x,y,z);s.userData.ar=w/h;s.userData.p0=new THREE.Vector3(x,y,z);s.userData.col=col||'#1d4ed8';s.renderOrder=20;s.raycast=()=>{};LB.add(s)}
const FP=[],dg=new THREE.SphereGeometry(.17,8,6);
function flow(pts,c,sp,gap){const v=pts.map(q=>P3(...q)),cum=[0];let len=0;for(let i=1;i<v.length;i++){len+=v[i].distanceTo(v[i-1]);cum.push(len)}const n=Math.max(2,Math.round(len/(gap||2.4))),mt=new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true}),ms=[];
for(let i=0;i<n;i++){const m=new THREE.Mesh(dg,mt);m.raycast=()=>{};m.renderOrder=15;FL.add(m);ms.push(m)}FP.push({v,cum,len,ms,sp:sp||2.5,n})}
// Continue the clean and returning mud paths in the moving world frame.
const circuitDots=Array.from({length:32},(_,i)=>{
 const dot=new THREE.Mesh(dg,new THREE.MeshBasicMaterial({color:i<26?0xc9a46a:0x8b5a2b,depthTest:false,depthWrite:false,transparent:true}));
 dot.renderOrder=16;dot.raycast=()=>{};dot.scale.setScalar(.76);FL.add(dot);return dot
});
function upd(t){
 const len=hoseCurve.getLength(),span=len+1.12+a1.y-1.5;
 circuitDots.forEach((m,i)=>{
   const p=m.position;
   if(i<26){
     const d=(t*3.5/span+i/26)%1*span;
     if(d<len)hoseCurve.getPointAt(d/len,p);
     else if(d<len+1.12)p.set(1.12-(d-len),a1.y,0);
     else p.set(0,1.5+span-d,0);
   }else{
     const d=(t*2.7+i*1.439)%8.634;
     p.set(.316+Math.max(0,d-7.8),Math.min(9.3,1.5+d),0)
   }
   p.x-=MR.position.x
 });
 FP.forEach(f=>f.ms.forEach((m,i)=>{const d=(((t*f.sp+i*f.len/f.n)%f.len)+f.len)%f.len;let k=1;while(k<f.cum.length-1&&f.cum[k]<d)k++;const u=(d-f.cum[k-1])/((f.cum[k]-f.cum[k-1])||1);m.position.lerpVectors(f.v[k-1],f.v[k],u)}))}

// Share pipe coordinates with flow dots. The bell nipple stays in the rig frame.
const returnLine=[[5.62,9.3,0],[E-1,3.4,0]];
const fixed = { returnLine, G, FL, LB, E, W, shM, YL, TL, TH, TB, TP, P3, PC, BL, MB, ST, DK, RD, HR, pipe, valve, gate, dial, label, flow };
// The tank train, choke, separator and flare share a common offset.
const tankPoint=([x,y,z])=>[x,y,z+tankShiftZ];
const kit = {
 ...fixed,
 separatorReturn:[[25.45,3.54,8.25],[25.45,3.54,4.8],[E-1,3.54,4.8]],
 G:(id,x=0,y=0,z=0)=>G(id,x,y,z+tankShiftZ),
 label:(text,x,y,z,color)=>label(text,x,y,z+tankShiftZ,color),
 flow:(points,...args)=>flow(points.map(tankPoint),...args)
};
const fittings=makeTankFittings(kit);
buildMudTanks({...kit,fittings});
fittings.manifold();
const pvt=buildPitMonitor(kit,fittings.readings);
buildFlowline(fixed);
const chokeInlet=[[7.2,2.1,0],[8,2.1,1.6],[13.5,2.1,1.6],[13.5,.9,1.6],[16.5,.9,1.6],tankPoint([16.5,.9,3]),tankPoint([17.5,.9,3])];
const choke = buildChokeManifold({...kit,fixed,chokeInlet});
buildGasSeparator({ ...kit, ...choke });
const pit = kit.G('pit');
const PIT_X=34.4,chute=(x0,y0,z,w,x1=PIT_X,y1=1.05)=>{const dx=x1-x0,dy=y0-y1,L=Math.hypot(dx,dy),a=Math.atan2(dy,dx),cx=(x0+x1)/2,cyy=(y0+y1)/2;B(pit,L,.06,w,PC,cx,cyy,z,.6,.4).rotation.z=-a;[-1,1].forEach(s=>B(pit,L,.16,.04,PC,cx,cyy+.07,z+s*w/2,.6,.4).rotation.z=-a)};
// Each hydrocyclone assembly builds its own connected flow paths.
const solids = { ...kit, pit, chute, PIT_X };
const driveShakers=buildShaleShakers({...solids,MR});
buildDegasser(kit);
buildDesander(solids);
const vibrateScreen=buildDesilter(solids);
buildCentrifuge(solids);
buildHopper(kit);
buildMudEyewash(kit);
const drivePumps=buildMudPumps(kit);
const pumpFeed=[tankPoint([14.5,.9,-22]),mudFeedBend,mudFeedInlet];
buildPumpManifold({...kit,fixed,pumpFeed});
// fire extinguishers as on the plan
function extinguisher(x,z,id){
 const g=kit.G(id,x,.2,z);
 B(g,.34,.05,.34,DK,0,.025,0);
 C(g,.11,.11,.48,HR,0,.29,0);
 C(g,.047,.109,.075,HR,0,.56,0);
 C(g,.034,.034,.084,DK,0,.62,0);
 B(g,.17,.028,.045,DK,.04,.673,0);
 B(g,.128,.167,.012,0xfcf8ef,0,.34,.098);
 pipe(g,[[-.03,.62,0],[-.145,.55,0],[-.145,.21,0]],.015,DK);
}
extinguisher(26,7.2,'tank1');extinguisher(21,-22,'tank5');
buildDisposalPit(solids);
const tick = buildFlarePit(kit);
buildMudFlowPaths({...solids,fixed,tankPoint,pumpFeed,chokeInlet});
return{FL,LB,shM,upd,tick,on:false,pvt,drive(t){fittings.drive(t);vibrateScreen(t);driveShakers(this.on);drivePumps(t,this.on)},cutaway:fittings.cutaway}})(G,MR);
