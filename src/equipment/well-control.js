// BOP
const originalBop = /[?&]bop=original(?:&|$)/.test(location.search);
const BO=G('bop'),BK=G('chokekill');
// Surface BOP stack, bottom to top: wellhead (casing head) > drilling spool with choke (right) and kill (left) outlets > lower pipe ram > upper pipe ram > blind shear ram > annular > bell nipple.
(function(){
const RDm=0xb3201f,SP2=0x9a1b1b,STL=0x2b3138,BN=0x56606b,FLc=0x8a929b,BT=0xd7dce1,PB=rigColors.blue,BY=rigColors.yellow,AN=0x2c5aa0,HC=0xea580c,CKc=0xa11616,KLc=0x1e3a8a,OY=2.1,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const cyl=(g,r,h,c,x,y,z,ax,sg,m,rr)=>{const o=C(g,r,r,h,c,x,y,z,sg||20,m==null?.7:m,rr==null?.45:rr);if(ax=='x')o.rotation.z=Math.PI/2;else if(ax=='z')o.rotation.x=Math.PI/2;return o};
const flange=(y,r)=>{cyl(BO,r,.16,FLc,0,y+.08,0,null,32);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;cyl(BO,.045,.26,BT,Math.cos(a)*(r-.1),y+.08,Math.sin(a)*(r-.1),null,6,.8,.3)}};
const tag=(g,t,x,y,z,w)=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const q=c.getContext&&c.getContext('2d');if(!q)return;q.scale(4,4);q.fillStyle='#f4f5f6';q.fillRect(0,0,256,64);q.strokeStyle='#111';q.lineWidth=4;q.strokeRect(2,2,252,60);q.fillStyle='#111';q.font='bold 32px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t,128,34,238);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));m.position.set(x,y,z);m.raycast=()=>{};g.add(m)};
const tube=(g,pts,r,c)=>pts.forEach((q,i)=>{if(i)strut(V3(...pts[i-1]),V3(...q),r,c,g);if(i&&i<pts.length-1)add(g,new THREE.SphereGeometry(r,10,8),c,q[0],q[1],q[2],.5,.5)});
// gate valve on a horizontal line; hyd=true gives the hydraulic (HCR) actuator
const gv=(g,x,y,z,ax,hyd,k)=>{k=k||1;const o=ax=='x';B(g,(o?.42:.46)*k,.52*k,(o?.46:.42)*k,0x2a3038,x,y,z,.7,.4);[-1,1].forEach(q=>cyl(g,.2*k,.07*k,FLc,x+(o?q*.25*k:0),y,z+(o?0:q*.25*k),o?'x':'z'));cyl(g,.13*k,.3*k,0x55606b,x,y+.4*k,z);
if(hyd){cyl(g,.2*k,.5*k,HC,x,y+.8*k,z,null,16,.5,.5);cyl(g,.23*k,.08*k,0x1f2937,x,y+1.09*k,z)}else{cyl(g,.03*k,.35*k,0xcbd5e1,x,y+.72*k,z,null,6,.8,.3);add(g,new THREE.TorusGeometry(.2*k,.03*k,6,16),rigColors.brightRed,x,y+.92*k,z,.4,.5).rotation.x=Math.PI/2}};
// slab, wellhead (casing head) with two side outlet valves, flange
// CELLAR (concrete pit 7 m square inside, 2.3 m deep, steps down on the +z side) and the 30in conductor casing that runs from the cellar floor up to the casing head
{const CD=2.3,CC=0xa8a59c,CW=0x9b988f,I=3.5,O=I+.3,HH=CD+.3+.26,YC=(-CD-.3+.26)/2;B(BO,2*O,.3,2*O,CW,0,-CD-.15,0,.1,.95);B(BO,2*I-.4,.15,2*I-.4,0x8d8a82,0,-CD+.075,0,.1,.95);
[-1,1].forEach(q=>B(BO,.3,HH,2*O,CC,q*(I+.15),YC,0,.1,.95));B(BO,2*I,HH,.3,CC,0,YC,-(I+.15),.1,.95);
B(BO,I+2.1,HH,.3,CC,(2.1-I)/2,YC,I+.15,.1,.95);B(BO,.2,HH,.3,CC,3.4,YC,I+.15,.1,.95);
for(let i=0;i<4;i++){const top=.2-.5*(i+1),st=B(BO,1.2,top+CD,.5,CC,2.7,(top-CD)/2,I-.25-.5*i,.1,.95);st.userData.tread=true}
cyl(BO,.36,CD,rigColors.pipeGrey,0,-CD/2+.15,0,null,28,.6,.5);cyl(BO,.5,.12,FLc,0,.1,0,null,28);cyl(BO,.46,.12,FLc,0,-.9,0,null,28);cyl(BO,.46,.12,FLc,0,-1.8,0,null,28);
tag(BO,'CONDUCTOR 30in',0,-1.3,.4,.9);tag(BO,'CELLAR',0,.5,O+.05,1.1)}
cyl(BO,.3,.45,0x59616b,0,.375,0);cyl(BO,.5,.2,FLc,0,.65,0,null,28);cyl(BO,.42,.8,STL,0,1.15,0,null,28,.6,.5);[1.0,1.3].forEach(y=>cyl(BO,.45,.07,FLc,0,y,0,null,28));
for(let k=0;k<8;k++){const a=k/8*Math.PI*2;cyl(BO,.035,.18,BT,Math.cos(a)*.47,.85,Math.sin(a)*.47,null,6,.8,.3).rotation.z=Math.PI/2}
[-1,1].forEach(sg=>{cyl(BO,.07,.7,STL,sg*.8,1.15,0,'x');gv(BO,sg*.95,1.15,0,'x',false,.65);cyl(BO,.09,.16,FLc,sg*1.25,1.15,0,'x')});
tag(BO,'WELLHEAD',0,1.15,.44,.8);flange(1.55,.66);
if(!originalBop){
  DATA.find(d=>d[0]==='bop')[2]=inspectionViews.bop.partsDescription;
  buildSurfaceStack(BO);
}else{
// BOP stack = Meshy AI red blowout preventer (embedded GLB, 100k triangles): same size as the stack it replaces, 6.6 m across the ram stems, 8.74 m from the pad up to the bell-nipple flange. Colours as before: red ram bodies, grey bonnets, blue pipe-ram and yellow blind-ram cylinders, blue annular.
{

const HD=meshSpecs["bop"];
const {geometry:gg,p,ix}=decodeRigMesh("bop",HD);

const cl=new Float32Array(HD.n*3),c=new THREE.Color(),cd=new THREE.Color(0x2a0404),cs=new THREE.Color(0xe8c8c0),[c1,c2]=tdCurv(p,ix,gg.attributes.normal.array,HD.n,2,9);
for(let i=0;i<HD.n;i++){c.setHex(RDm);const cv=c1[i]/.0016+c2[i]/.012;c.lerp(cd,Math.max(0,Math.min(1,cv*.6))*.75).lerp(cs,Math.max(0,Math.min(1,-cv*.3))*.07);cl[i*3]=c.r;cl[i*3+1]=c.g;cl[i*3+2]=c.b}
gg.setAttribute("color",new THREE.BufferAttribute(cl,3));gg.computeBoundingBox();gg.computeBoundingSphere();
const bm=new THREE.Mesh(gg,new THREE.MeshLambertMaterial({color:rigColors.white,vertexColors:true}));bm.scale.set(3.95,3.69,3.95);bm.position.set(0,1.71-HD.mn[1]*3.69,0);bm.castShadow=bm.receiveShadow=true;BO.add(bm);tag(BO,'UPPER PIPE RAM',0,5.85,1.25,1.2);tag(BO,'BLIND RAM',0,4.22,2.05,.9);tag(BO,'LOWER PIPE RAM',0,3.3,1.4,1.2);tag(BO,'ANNULAR',0,7.6,1.2,.9)}
}
flange(8.73,.66);
// choke (right) and kill (left) outlets low on the spool: nozzle, manual gate valve, hydraulic HCR valve
[1,-1].forEach(sg=>{cyl(BK,.17,.65,SP2,sg*.78,OY,0,'x');cyl(BK,.26,.14,FLc,sg*1.12,OY,0,'x');gv(BK,sg*1.5,OY,0,'x',false);cyl(BK,.13,.3,0x2a3038,sg*1.85,OY,0,'x');gv(BK,sg*2.3,OY,0,'x',true);cyl(BK,.13,.45,sg>0?CKc:KLc,sg*2.65,OY,0,'x',12,.5,.5);
tag(BK,sg>0?'CHOKE LINE':'KILL LINE',sg*1.9,1.65,.4,.9);
cyl(BK,.03,.3,0x2a3038,sg*1.2,OY+.45,.1);cyl(BK,.12,.05,rigColors.offWhite,sg*1.2,OY+.65,.1,'z')});
// bell nipple with the flowline outlet (right) and the fill-up line (left)
cyl(BO,.46,.9,STL,0,9.34,0,null,28,.6,.5);cyl(BO,.46,.28,rigColors.darkFrame,0,9.88,0,null,28,.6,.5).geometry=new THREE.CylinderGeometry(.66,.46,.28,28);
cyl(BO,.2,.7,rigColors.darkFrame,.75,9.3,0,'x');cyl(BO,.3,.12,FLc,1.12,9.3,0,'x');cyl(BO,.08,.6,rigColors.darkFrame,-.75,9.2,0,'x');gv(BO,-1.2,9.2,0,'x',false,.5);cyl(BO,.1,.12,FLc,-1.5,9.2,0,'x');
// choke line out to the choke manifold (continues in the mud system) and kill line out to the kill-line connection on the left
tube(BK,[[2.7,OY,0],[3.5,OY,0]],.13,CKc);
tube(BK,[[-2.9,OY,0],[-3.5,OY,-1.6],[-9.6,OY,-1.6],[-9.6,.9,-1.6],[-11.0,.9,-1.6]],.13,KLc);
[-6,-9.6].forEach(x=>{cyl(BK,.06,OY-.1,rigColors.darkSteel,x,(OY-.1)/2,-1.6);B(BK,.4,.08,.4,rigColors.darkSteel,x,.04,-1.6,.6,.5)});
gv(BK,-10.3,.9,-1.6,'x',false);cyl(BK,.16,.34,0x2a3038,-11.3,.9,-1.6,'x');add(BK,new THREE.TorusGeometry(.19,.035,6,16),FLc,-11.55,.9,-1.6,.5,.5).rotation.y=Math.PI/2;
cyl(BK,.03,.35,0x2a3038,-9.9,1.15,-1.6);cyl(BK,.12,.05,rigColors.offWhite,-9.9,1.38,-1.6,'z');
cyl(BK,.04,1.6,rigColors.frameSteel,-11.9,.8,-1.6);tag(BK,'KILL LINE',-11.9,1.5,-1.55,1.1);
})();
