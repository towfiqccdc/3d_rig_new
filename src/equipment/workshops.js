function workshop(id,cx,cz,A){const g=G(id,cx,0,cz),W=9,D=5.0,H=2.8,y0=.3,T=.12,fy=y0+.06,col=A?0xe6d9b8:rigColors.alloy,rib=A?0xd3c49b:0x7a8188,roofc=A?0x8a8f94:0x666c72,BR=0x5a3a22,RD=rigColors.red,WH=0xeceff2,IN=0xf1eee4,
DX=A?-3.4:3.4,DW=1.1,DH=2.05,WTOP=y0+H+.06;g.rotation.y=Math.PI/2;
[-3.7,-1.3,1.3,3.7].forEach(x=>B(g,.22,.3,D+.4,0x6b4423,x,.15,0,.1,.9));B(g,W+.1,.12,D+.1,0x3a3f45,0,y0,0,.5,.6);
// floor finish and walls: outer skin in the container colour, inner lining light so the room reads as a room
B(g,W-.2,.02,D-.2,0x7d848b,0,fy+.01,0,.2,.8);
const wp=(w,h,d,x,y,z,ix)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[0,1,2,3,4,5].map(i=>mat(i===ix[0]?col:i===ix[1]?IN:col,.3,.7)));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const wy=(WTOP+fy)/2,wh=WTOP-fy;
wp(T,wh,D,W/2-T/2,wy,0,[0,1]);wp(T,wh,D,-W/2+T/2,wy,0,[1,0]);          // end walls (outer face away from the room)
wp(W,wh,T,0,wy,-D/2+T/2,[5,4]);                                         // back wall
wp(DX-DW/2+W/2,wh,T,(-W/2+DX-DW/2)/2,wy,D/2-T/2,[4,5]);wp(W/2-DX-DW/2,wh,T,(W/2+DX+DW/2)/2,wy,D/2-T/2,[4,5]);  // front wall either side of the door
wp(DW,WTOP-fy-DH,T,DX,fy+DH+(WTOP-fy-DH)/2,D/2-T/2,[4,5]);             // header over the door
B(g,W-.2,.05,D-.2,IN,0,WTOP-.03,0,.1,.9);                               // ceiling
[-2.4,2.4].forEach(x=>{B(g,1.3,.05,.22,0xfffbe8,x,WTOP-.08,0,.1,.5).raycast=()=>{};});
{const L=new THREE.PointLight(0xfff0d8,1.3,9,1.4);L.position.set(0,WTOP-.4,0);g.add(L)}
for(let i=0;i<=44;i++){const x=-W/2+.1+i*(W-.2)/44;if(Math.abs(x-DX)>DW/2+.08)B(g,.07,H-.1,.06,rib,x,y0+H/2+.06,D/2+.01,.3,.7);B(g,.07,H-.1,.06,rib,x,y0+H/2+.06,-D/2-.01,.3,.7)}
B(g,W+.15,.1,D+.15,roofc,0,y0+H+.1,0,.4,.6);B(g,W+.15,.06,.1,rigColors.graphite,0,y0+H+.18,D/2+.02);B(g,W+.15,.06,.1,rigColors.graphite,0,y0+H+.18,-D/2-.02);
// roof AC (condenser) and exhaust
const ra=(x,z)=>{B(g,1.2,.6,.9,WH,x,y0+H+.45,z,.4,.5);C(g,.32,.32,.03,rigColors.charcoal,x,y0+H+.77,z,16,.5);B(g,1.3,.05,1,0x9aa0a6,x,y0+H+.17,z)};
// back wall split AC units with pipes
[-2.8,-.6,1.6,3.5].forEach(x=>{B(g,.95,.3,.22,WH,x,y0+2.35,-D/2-.14,.3,.5);B(g,.8,.04,.02,rigColors.grey,x,y0+2.27,-D/2-.26);strut(V3w(x+.5,y0+2.3,-D/2-.12),V3w(x+.5,y0+.5,-D/2-.12),.02,0xb87333,g)});
// personnel door: dark frame, leaf standing open (hinged on the end side), canopy and lamp
const door=()=>{[-1,1].forEach(u=>B(g,.07,DH,T+.04,rigColors.charcoal,DX+u*(DW/2+.035),fy+DH/2,D/2-T/2));B(g,DW+.14,.07,T+.04,rigColors.charcoal,DX,fy+DH+.035,D/2-T/2);
const hx=DX+(A?-1:1)*(DW/2+.02),lf=B(g,.05,DH-.04,DW-.04,A?0xa56a2c:0x5f666d,hx,fy+DH/2,D/2+.05+(DW-.04)/2,.4,.6);B(g,.08,.1,.05,0xd1d5db,hx+(A?.05:-.05),fy+1.0,D/2+DW-.2);
B(g,DW+.2,.06,.55,BR,DX,fy+DH+.2,D/2+.3,.3,.6);B(g,.3,.25,.1,0xf5f5f5,DX,fy+DH+.45,D/2+.1);B(g,.1,.1,.1,0xfff3b0,DX,fy+DH+.57,D/2+.15)};
const stepP=x=>{B(g,1.7,.12,.6,rigColors.frameSteel,x,.14,D/2+.5,.5,.6);B(g,1.7,.06,.6,rigColors.charcoal,x,.2,D/2+.5)};
const extg=(x,z)=>{C(g,.09,.09,.45,RD,x,y0+1.0,z,10,.4);C(g,.035,.035,.1,rigColors.ink,x,y0+1.28,z,6,.5);B(g,.04,.05,.04,rigColors.ink,x+.05,y0+1.25,z)};
const bin=(x,z,c)=>{C(g,.28,.24,.8,c,x,.4,z,14,.3,.7);C(g,.3,.3,.05,0x1f2937,x,.82,z,14,.4)};
// inside: fire extinguisher by the door (both)
{const x=DX+(A?1.25:-1.25),z=D/2-T-.1;C(g,.09,.09,.45,RD,x,fy+.55,z,10,.4);C(g,.035,.035,.1,rigColors.ink,x,fy+.83,z,6,.5)}
door();stepP(DX);
if(A){ra(-2.2,.2);
B(g,3.2,2.25,.06,0x3a3f45,.6,y0+1.17,D/2+.02);for(let k=0;k<14;k++)B(g,3.1,.05,.04,0xa0a6ad,.6,y0+.2+k*.15,D/2+.07,.7,.4);B(g,3.4,.18,.8,BR,.6,y0+2.4,D/2+.45,.3,.6);B(g,3.4,.5,.06,BR,.6,y0+2.55,D/2+.85,.3,.6);[-1.6,1.6].forEach(u=>B(g,.06,.06,.7,rigColors.graphite,.6+u,y0+2.2,D/2+.45));
B(g,3.2,2.25,.03,0x3a3f45,.6,y0+1.17,D/2-T-.02);   // shutter seen from inside
extg(-2.55-.3,D/2+.1);bin(-2.4-.2,D/2+.7,0x2563eb);B(g,.45,.35,.2,rigColors.paleGrey,3.9,y0+1.6,D/2+.02);
B(g,.25,.18,.1,0xfff3b0,-3.4,y0+2.78,D/2+.12);
workshopKit(g,fy,D,T)}
else{ra(1.3,-.1);B(g,.5,.5,.5,rigColors.grey,-3.5,y0+H+.35,.1,.5,.5);C(g,.12,.12,.9,rigColors.frameSteel,-3.5,y0+H+.95,.1,12,.7);C(g,.18,.18,.06,rigColors.graphite,-3.5,y0+H+1.45,.1,12,.5);
// gas cylinder rack beside the door
const rx=1.0,rz=D/2+.5;B(g,2.2,.12,.7,rigColors.frameSteel,rx,.12,rz,.5,.6);B(g,2.2,.06,.06,rigColors.charcoal,rx,1.0,rz+.33);B(g,2.2,.06,.06,rigColors.charcoal,rx,1.0,rz-.33);[-1.05,1.05].forEach(u=>B(g,.06,1.3,.7,rigColors.charcoal,rx+u,.7,rz));
for(let k=0;k<6;k++){const c=[rigColors.blue,rigColors.blue,rigColors.red,rigColors.red,rigColors.blue,0x15803d][k];C(g,.11,.11,1.2,c,rx-.85+k*.34,.78,rz-.15+(k%2)*.3,12,.4);C(g,.04,.05,.1,0xb8bcc2,rx-.85+k*.34,1.43,rz-.15+(k%2)*.3,8,.7)}
bin(2.9,D/2+.7,0x15803d);extg(2.55-.3,D/2+.1);B(g,.6,.5,.2,0x9ca3af,W/2+.05,y0+1.3,0,.5,.5);B(g,.5,.4,.04,rigColors.yellow,W/2+.17,y0+1.3,0);
[-1.9,-.2].forEach(x=>{B(g,.9,.9,.08,0x1e293b,x,y0+1.45,D/2+.06);B(g,.82,.82,.02,0x7aa7c7,x,y0+1.45,D/2+.1,.8,.2)})}
}
// Workshop 1 fit-out: workbench (pegboard, tools, vice, lamp, blue-door cabinet, toolbox), bench grinder on a stand, drill press
function workshopKit(g,fy,D,T){const zb=-D/2+T,sol=(w,h,d,x,y,z)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));p.position.set(x,y,z);g.add(p);return p};
const R0=g;g=G('wsbench',0,0,0,R0);const bx=-.6,bz=zb+.4,TH=.9,top=fy+TH;
// pegboard with tools (canvas)
{const cv=document.createElement('canvas');cv.width=1024;cv.height=460;const q=cv.getContext('2d');q.fillStyle='#c4c9ce';q.fillRect(0,0,1024,460);q.fillStyle='#656b72';for(let y=8;y<460;y+=13)for(let x=8+((y/13)%2?6:0);x<1024;x+=13){q.beginPath();q.arc(x,y,3,0,7);q.fill()}
const sh=(c,fn)=>{q.save();q.fillStyle=c;q.strokeStyle=c;fn();q.restore()};
sh('#e8641e',()=>{q.fillRect(60,50,60,70);q.lineWidth=5;q.strokeStyle='#444';q.beginPath();q.moveTo(120,60);q.lineTo(300,60);q.lineTo(300,110);q.lineTo(120,110);q.stroke()});
sh('#2d5fb8',()=>{q.fillRect(380,50,22,70);q.fillRect(410,50,22,70);q.fillStyle='#999';q.fillRect(385,120,14,50);q.fillRect(413,120,14,50)});
[470,500,530,560].forEach((x,i)=>sh(i%2?'#d11':'#222',()=>{q.fillRect(x,50,14,50);q.fillStyle='#999';q.fillRect(x+4,100,6,60)}));
sh('#ddd',()=>{q.fillRect(450,190,150,16);for(let i=0;i<6;i++)q.fillRect(455+i*24,206,10,60)});
sh('#e8641e',()=>{q.fillRect(700,60,22,90);q.fillRect(730,60,22,90)});sh('#aaa',()=>{q.fillRect(695,150,60,150)});
sh('#9a6b3a',()=>{q.fillRect(820,95,150,20);q.fillStyle='#333';q.fillRect(960,70,50,70)});sh('#9a6b3a',()=>{q.fillRect(820,215,150,20);q.fillStyle='#333';q.fillRect(965,190,45,70)});
sh('#bbb',()=>{q.fillRect(780,40,24,320)});sh('#888',()=>{q.fillRect(40,230,260,18);q.fillRect(40,300,260,18)});sh('#aaa',()=>{q.fillRect(50,380,120,50);q.fillRect(380,380,120,50)});
const t=new THREE.CanvasTexture(cv);t.anisotropy=8;const pm=new THREE.Mesh(new THREE.PlaneGeometry(2.0,.9),new THREE.MeshStandardMaterial({map:t,roughness:.6,metalness:.2}));pm.position.set(bx,top+.56,zb+.035);pm.castShadow=false;g.add(pm);B(g,2.06,.04,.05,0x8a9097,bx,top+1.03,zb+.03)}
// bench top, right legs, lower shelf, cabinet with blue door, toolbox, case
B(g,2.1,.06,.8,0x8d9094,bx,top-.03,bz,.4,.5);B(g,2.12,.02,.82,0x7a5a45,bx,top-.075,bz,.2,.8);
[-1,1].forEach(u=>B(g,.06,TH-.06,.06,0xcfd3d6,bx+.98,fy+(TH-.06)/2,bz+u*.34,.3,.6));B(g,1.15,.03,.7,0xb8bec4,bx+.42,fy+.3,bz,.3,.6);
B(g,.05,TH-.06,.7,0xcfd3d6,bx-1.0,fy+(TH-.06)/2,bz);B(g,.05,TH-.06,.7,0xcfd3d6,bx-.3,fy+(TH-.06)/2,bz);B(g,.7,TH-.06,.03,0xcfd3d6,bx-.65,fy+(TH-.06)/2,bz-.34);[.3,.6].forEach(y=>B(g,.7,.03,.68,0xb8bec4,bx-.65,fy+y,bz));
{const dl=B(g,.04,TH-.1,.66,0x2d5fb8,bx-1.02-.3,fy+(TH-.1)/2+.03,bz+.34+.30,.4,.5);dl.rotation.y=0}
B(g,.46,.2,.26,0x2a3a4a,bx+.18,fy+.3+.1+.015,bz,.3,.6);B(g,.46,.1,.26,0xe0b020,bx+.18,fy+.3+.25,bz,.3,.6);B(g,.2,.03,.04,0x222,bx+.18,fy+.3+.33,bz);
B(g,.42,.08,.3,0x6f9a78,bx+.72,fy+.3+.055,bz,.3,.6);
// vice, lamp, small parts tray
B(g,.22,.2,.22,0x2f5a56,bx+.82,top+.1,bz+.1,.5,.5);B(g,.06,.14,.12,0x2f5a56,bx+.82,top+.28,bz-.02,.5,.5);C(g,.02,.02,.3,0x777,bx+.82,top+.1,bz+.3,8,.5).rotation.z=Math.PI/2;
B(g,.14,.03,.14,0x222,bx-.88,top+.02,bz-.1);strut(V3w(bx-.88,top+.03,bz-.1),V3w(bx-.7,top+.55,bz-.1),.012,0xdddddd,g);strut(V3w(bx-.7,top+.55,bz-.1),V3w(bx-.55,top+.45,bz-.1),.012,0xdddddd,g);C(g,.02,.08,.12,0xb8bec4,bx-.5,top+.42,bz-.1,12,.4).rotation.z=Math.PI/2*.8;
B(g,.2,.05,.12,0xc9a227,bx-.5,top+.025,bz+.15,.3,.6);
sol(2.1,TH,.8,bx,fy+TH/2,bz);
// bench grinder on a steel stand
g=G('wsgrinder',0,0,0,R0);const gx=1.6,gz=zb+.45,SH=.9,GP=0x4e6232;B(g,.6,.04,.55,0x3a3f45,gx,fy+.02,gz,.5,.5);B(g,.28,SH,.28,0x5b6168,gx,fy+SH/2,gz,.5,.5);B(g,.72,.05,.55,0x2f353b,gx,fy+SH+.025,gz,.5,.5);sol(.72,SH+.05+.45,.55,gx,fy+(SH+.5)/2,gz);
loadAsset('grinder.glb',g,{x:gx,y:fy+SH+.05,z:gz,w:.72,ry:0,tint:{siyahvida:GP,base:GP,boyalivida:GP}});
// drill press (floor standing), facing the room
g=G('wsdrill',0,0,0,R0);sol(.6,1.6,.6,3.5,fy+.8,zb+.5);loadAsset('drill_press.glb',g,{x:3.5,y:fy,z:zb+.5,h:1.6,ry:0})}
