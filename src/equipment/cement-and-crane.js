// ===== CEMENT SILO BAY (4 bulk cement silos in a 2 x 2 grid on a fenced slab) + TRUCK-MOUNTED CRANE beside it (the red box marked on the pad) =====
(function(){
const [CX,CZ]=siteLayout.cementBay,Y0=.2,YLc=rigColors.yellow,CH=rigColors.charcoal,ST=rigColors.steel,RDc=rigColors.red,GRYc=rigColors.frameSteel,GL=0x1b2833,STEEL=0xaeb4ba,SHELL=0xd2d0c8,HF=5.4;
const pl=(g,pts,r,c)=>pts.forEach((q,i)=>{if(i){strut(V(...pts[i-1]),V(...q),r,c,g);if(i<pts.length-1)add(g,new THREE.SphereGeometry(r*1.05,8,6),c,q[0],q[1],q[2],.5,.6)}});
// ---- slab, kerb, fence with a gate on the south (crane) side, signs, extinguishers ----
const pad=G('cementsilo',CX,Y0,CZ);
B(pad,11.8,.1,11.8,0xb7ad98,0,.05,0,.1,.9);B(pad,10.6,.03,10.6,0x9d988c,0,.115,0,.1,.9);
[-1,1].forEach(s=>{B(pad,11.8,.22,.2,0xa9a49a,0,.21,s*5.8,.1,.9);B(pad,.2,.22,11.8,0xa9a49a,s*5.8,.21,0,.1,.9)});
{const fp=[[-HF,-HF],[HF,-HF],[HF,HF],[-HF,HF]],fq=[];
for(let i=0;i<4;i++){const a=fp[i],b=fp[(i+1)%4],k=4;for(let j=0;j<k;j++)fq.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}
const ok=q=>!(q[1]>5&&q[0]>-1.7&&q[0]<1.7);
fq.forEach((q,i)=>{const n=fq[(i+1)%fq.length];if(!ok(q))return;C(pad,.04,.04,1.3,GRYc,q[0],.75,q[1],6,.6);if(ok(n))[.65,1.25].forEach(y=>strut(V(q[0],y,q[1]),V(n[0],y,n[1]),.02,0xf59e0b,pad))});
[-1,1].forEach(s=>{C(pad,.07,.07,1.4,YLc,s*2.7,.8,HF,8,.5);C(pad,.075,.075,.1,GRYc,s*2.7,1.52,HF,8,.5)})}
mkSign('CEMENT SILOS','Pressurised vessels - dust','Authorised persons only',3.6,1.9,5.9,0,pad);mkSign('CEMENT SILOS','Pressurised vessels - dust','Authorised persons only',5.9,1.9,-1.5,Math.PI/2,pad);
[[-3.6,5.2],[3.6,5.2]].forEach(q=>{C(pad,.1,.1,.5,RDc,q[0],.5,q[1],10,.4);C(pad,.04,.04,.12,CH,q[0],.82,q[1],6,.5);B(pad,.3,.05,.3,GRYc,q[0],.13,q[1])});
// ---- one cement silo: cylinder, cone hopper, braced four-leg frame, caged ladder, roof walkway with rail, fill line, filter, valve ----
function silo(n,x,z,sd){const g=G('cementsilo',x,Y0+.1,z),R=1.3,LH=1.35,FY=3.2,TOP=7.6,fc=STEEL;
C(g,R,R,4.4,SHELL,0,5.4,0,32,.25,.7);C(g,R,.24,2.2,0xc6c4bc,0,2.1,0,32,.25,.7);
add(g,new THREE.SphereGeometry(R,32,8,0,Math.PI*2,0,Math.PI/2),0xc6c4bc,0,TOP,0,.25,.7).scale.y=.22;
[4.5,5.9,7.2].forEach(y=>add(g,new THREE.TorusGeometry(R+.005,.022,6,40),0xaaa8a0,0,y,0,.3,.7).rotation.x=Math.PI/2);
add(g,new THREE.TorusGeometry(R+.01,.05,6,40),rigColors.alloy,0,FY,0,.5,.6).rotation.x=Math.PI/2;
// leg frame: 4 legs with foot plates, ring beams, X-bracing on the two side faces (the ladder and fill-line faces stay open)
[-1,1].forEach(a=>[-1,1].forEach(b=>{B(g,.22,FY,.22,fc,a*LH,FY/2,b*LH,.6,.55);B(g,.55,.05,.55,0x3a3f44,a*LH,.025,b*LH,.6,.5);strut(V(a*LH,FY-.1,b*LH),V(a*R*.7,FY+.25,b*R*.7),.04,fc,g)}));
[-1,1].forEach(s=>{B(g,2*LH,.18,.14,fc,0,3.1,s*LH,.6,.55);B(g,.12,.18,2*LH,fc,s*LH,3.1,0,.6,.55);B(g,2*LH,.16,.12,fc,0,1.7,s*LH,.6,.55);B(g,.12,.16,2*LH,fc,s*LH,1.7,0,.6,.55);B(g,2*LH,.12,.12,fc,0,.12,s*LH,.6,.55);B(g,.12,.12,2*LH,fc,s*LH,.12,0,.6,.55);
strut(V(-LH,.2,s*LH),V(LH,3.05,s*LH),.045,fc,g);strut(V(LH,.2,s*LH),V(-LH,3.05,s*LH),.045,fc,g)});
// discharge: flange, butterfly valve with lever, elbow and outlet with a capped coupling
C(g,.3,.3,.08,rigColors.alloy,0,.96,0,20,.6);C(g,.26,.26,.18,CH,0,.82,0,18,.6);B(g,.5,.05,.07,RDc,.3,.95,0,.4,.5);
pl(g,[[0,.72,0],[0,.45,0],[0,.45,1.75]],.1,rigColors.grey);C(g,.13,.13,.2,RDc,0,.45,1.85,12,.5).rotation.x=Math.PI/2;
// caged ladder on the outer side (sd = -1 west, +1 east)
const lx=sd*(R+.24);[-.22,.22].forEach(r=>C(g,.025,.025,TOP+.1,ST,lx,(TOP+.1)/2,r,6,.6));
for(let y=.45;y<TOP;y+=.3)C(g,.018,.018,.44,0xcbd5e1,lx,y,0,6,.7).rotation.x=Math.PI/2;
for(let y=2.6;y<7.2;y+=1)add(g,new THREE.TorusGeometry(.4,.018,5,16),ST,sd*(R+.54),y,0,.6,.5).rotation.x=Math.PI/2;
[1.2,3.0,4.8,6.6].forEach(y=>[-.22,.22].forEach(r=>B(g,.26,.05,.05,0x6b747c,sd*(R+.12),y,r,.6,.5)));
// roof walkway ring, handrails with a gap at the ladder, posts
{const rg=new THREE.RingGeometry(R-.02,R+.4,32);rg.rotateX(-Math.PI/2);const rm=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:0x59616b,metalness:.6,roughness:.5,side:THREE.DoubleSide}));rm.position.y=TOP+.04;rm.castShadow=rm.receiveShadow=true;g.add(rm)}
const a0=sd<0?Math.PI:0;
[8.15,8.7].forEach(y=>{const t=new THREE.TorusGeometry(R+.38,.022,6,40,Math.PI*2-.7);t.rotateZ(a0+.35);t.rotateX(Math.PI/2);add(g,t,YLc,0,y,0,.4,.5)});
for(let k=1;k<12;k++){const a=a0+k*Math.PI/6;C(g,.022,.022,1.1,YLc,(R+.38)*Math.cos(a),TOP+.6,(R+.38)*Math.sin(a),6,.4)}
// roof: dust filter with rain hat, relief valve, fill line from the ground coupling up the inner face
C(g,.26,.26,.5,rigColors.alloy,.15,8.0,-.4,18,.6);add(g,new THREE.ConeGeometry(.34,.16,18),rigColors.grey,.15,8.33,-.4,.5,.6);C(g,.32,.32,.05,ST,.15,7.76,-.4,18,.6);
C(g,.08,.08,.3,RDc,-.45,8.0,.4,10,.5);add(g,new THREE.SphereGeometry(.09,8,6),RDc,-.45,8.17,.4,.5,.5);
const fx=-sd*(R+.22);pl(g,[[-sd*2.0,.62,0],[fx,.62,0],[fx,8.0,0],[-sd*.8,8.0,0]],.055,GRYc);C(g,.1,.1,.22,RDc,-sd*2.05,.62,0,12,.5).rotation.z=Math.PI/2;
[1.5,3.3,5.1,6.9].forEach(y=>B(g,.14,.08,.16,rigColors.frameSteel,fx-sd*.02,y,0,.6,.5));
// manway hatch, level sensor, pressure gauge, number plate
C(g,.32,.32,.07,0xbfbdb5,0,5.2,R+.02,20,.4,.6).rotation.x=Math.PI/2;add(g,new THREE.TorusGeometry(.32,.02,6,20),rigColors.alloy,0,5.2,R+.06,.6,.5);B(g,.2,.04,.04,RDc,0,5.2,R+.1,.4,.5);
B(g,.25,.3,.2,YLc,0,6.9,R+.12,.4,.5);C(g,.1,.1,.04,rigColors.offWhite,0,2.4,.98,14,.3).rotation.x=Math.PI/2;
{const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext&&c.getContext('2d');let m;
if(q){q.fillStyle='#b91c1c';q.fillRect(0,0,256,96);q.fillStyle='#fff';q.font='bold 40px sans-serif';q.textAlign='center';q.fillText('CEMENT '+n,128,62);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}else m=new THREE.MeshBasicMaterial({color:0xb91c1c});
const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),m);s.position.set(0,6.4,R+.012);s.raycast=()=>{};g.add(s)}
return g}
silo(1,CX-2.5,CZ-2.5,-1);silo(2,CX+2.5,CZ-2.5,1);silo(3,CX-2.5,CZ+2.5,-1);silo(4,CX+2.5,CZ+2.5,1);
buildCrane({Y0});
})();
