// ===================== MEETING / INDUCTION ROOM (long container at the back of the pad, beside the entrance fence) =====================
// Walk in through the doorway, step on the glowing circle in front of the wall screen and press F: the camera glides to the screen.
// The screen shows a menu; "New Employee Induction" opens the 21 slides of the CCDC safety induction (images in img/induction/s01.jpg ... s21.jpg).
window.MEET=(()=>{
const S=WK.S,[CX,CZ]=siteLayout.meetingRoom,L=16,D=5.4,FL=.5,HI=2.9,CE=FL+HI,T=.12,IX=L/2-T,IZ=D/2-T;
const SW=3.2,SH=1.8,SCX=IX-.085,SCY=FL+1.85,MKX=SCX-2.3,NS=21;
const g=G('meetroom',CX,0,CZ),roof=new THREE.Group();g.add(roof);
const nr=o=>{o.raycast=()=>{};return o};
const mk=(c,r=.7,m=.15)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const tr=mk(0x59616b,.6,.3),inner=mk(0xf3f1ea,.85,0),dark=mk(rigColors.charcoal,.6,.3),metal=mk(0xa9b0b8,.45,.5);
const outer=mk(0xefeae0,.75,0),trim=mk(0xf4f4f1,.6,.1),stripe=mk(0xd9a21b,.65,.15),slate=mk(0x55688a,.5,.4);
// Clip the camp's trapezoidal folds to each solid wall piece, keeping the same phase across openings.
const skin=[],pitch=9.5/32,profile=[[0,0],[.2,0],[.35,.04],[.65,.04],[.8,0],[1,0]];
const clad=(ax,fx,a,b,y0,y1)=>{
 const alongX=ax==='x',side=Math.sign(fx),origin=alongX?-L/2:-IZ;
 const point=(u,y,d)=>alongX?[u,y,fx+side*(T/2+d)]:[fx+side*(T/2+d),y,u];
 for(let k=Math.floor((a-origin)/pitch);origin+k*pitch<b;k++){
  const start=origin+k*pitch;
  for(let i=1;i<profile.length;i++){
   const [p,d]=profile[i-1],[q,e]=profile[i],u=start+p*pitch,v=start+q*pitch;
   const lo=Math.max(a,u),hi=Math.min(b,v);
   if(hi-lo<1e-6)continue;
   const depth=x=>d+(e-d)*(x-u)/(v-u);
   const [l,r]=(alongX?side:-side)>0?[lo,hi]:[hi,lo];
   const A=point(l,y0,depth(l)),B=point(r,y0,depth(r)),C=point(r,y1,depth(r)),E=point(l,y1,depth(l));
   skin.push(...A,...B,...C,...A,...C,...E);
  }
 }
};
const box=(w,h,d,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||g).add(o);return o};
// Keep the lining and reveals. The folded skin replaces each exterior face.
const piece=(ax,fx,a,b,y0,y1,io)=>{const len=b-a,h=y1-y0;if(len<.01||h<.01)return;const geo=ax==='x'?new THREE.BoxGeometry(len,h,T):new THREE.BoxGeometry(T,h,len);
clad(ax,fx,a,b,y0,y1);
geo.groups=geo.groups.filter(face=>face.materialIndex!==io);
const mats=[tr,tr,tr,tr,tr,tr];mats[io^1]=inner;
const o=new THREE.Mesh(geo,mats);o.position.set(ax==='x'?(a+b)/2:fx,(y0+y1)/2,ax==='x'?fx:(a+b)/2);o.castShadow=o.receiveShadow=true;g.add(o)};
const wall=(ax,fx,a,b,io,holes)=>{let cur=a;holes.sort((p,q)=>p[0]-q[0]);for(const h of holes){piece(ax,fx,cur,h[0],FL,CE,io);piece(ax,fx,h[0],h[1],FL,h[2],io);piece(ax,fx,h[0],h[1],h[3],CE,io);cur=h[1]}piece(ax,fx,cur,b,FL,CE,io)};
// ---- floor slab, walls, openings ----
box(L,.3,D,[dark,dark,mk(rigColors.steel,.55,.1),dark,dark,dark],0,.35,0);
box(L+.12,.1,D+.12,dark,0,.25,0);
const WY0=FL+.95,WY1=FL+2.1,DOOR=[-7.15,-5.85,FL,FL+2.15];
const fwin=[-3,.5,5.5].map(x=>[x-.7,x+.7,WY0,WY1]),bwin=[-3,4].map(x=>[x-.7,x+.7,WY0,WY1]);
wall('x',-(D/2-T/2),-L/2,L/2,5,[DOOR].concat(fwin));   // front wall, faces the rig (outer face -z)
wall('x',D/2-T/2,-L/2,L/2,4,bwin);                     // back wall, outer face +z, toward the fence
wall('z',-(L/2-T/2),-IZ,IZ,1,[]);wall('z',L/2-T/2,-IZ,IZ,0,[]);
{
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(skin,3));
 geo.computeVertexNormals();
 const shell=new THREE.Mesh(geo,outer);
 shell.userData.nocol=true; // The individual wall pieces provide collision around the doorway.
 shell.castShadow=shell.receiveShadow=true;g.add(shell);
}
// The stripe runs below the threshold. Roof fascia follows the removable roof.
for(const s of [-1,1]){
 box(L+.13,.14,.065,stripe,0,FL-.07,s*(D/2+.0325));
 box(.065,.14,D,stripe,s*(L/2+.0325),FL-.07,0);
 for(const t of [-1,1])box(.18,HI,.18,trim,s*(L/2-.03),FL+HI/2,t*(D/2-.03));
 box(L+.34,.12,.05,trim,0,CE+.025,s*(D/2+.145),roof);
 box(.05,.12,D+.24,trim,s*(L/2+.145),CE+.025,0,roof);
}
// Frames extend over the ribs outside, keeping the original interior reveal.
const glass=new THREE.MeshStandardMaterial({color:0x223948,roughness:.16,metalness:.2,transparent:true,opacity:.65,depthWrite:false}),fr=mk(0xdde1e4,.5,.3);
const win=([left,right,bottom,top],s)=>{
 const cx=(left+right)/2,w=right-left,hh=top-bottom,cy=(bottom+top)/2;
 const z=d=>s*(D/2+d),gz=z(-T/2),fz=gz+s*.03;
 box(w,hh,.03,glass,cx,cy,gz).castShadow=false;
 for(const y of [bottom,top])box(w+.1,.07,T+.1,fr,cx,y,fz);
 for(const x of [left,right])box(.07,hh-.07,T+.1,fr,x,cy,fz);
 box(.04,hh,.04,fr,cx,cy,gz);box(w,.04,.04,fr,cx,cy,gz);
 box(w+.2,.045,.21,fr,cx,bottom-.055,z(.105));
 // Keep the hood below the nameplate, whose lower edge is at FL+2.30.
 box(w+.19,.14,.085,fr,cx,top+.105,z(.065));
 for(const dy of [.055,.105,.155])box(w+.15,.016,.13,metal,cx,top+dy,z(.148)).rotation.x=s*.16;
};
fwin.forEach(h=>win(h,-1));bwin.forEach(h=>win(h,1));
// door frame, canopy and steps (outside, -z side)
{const dx=(DOOR[0]+DOOR[1])/2,dz=-(D/2-T/2+.025);box(.08,2.15,T+.1,dark,DOOR[0]-.02,FL+1.075,dz);box(.08,2.15,T+.1,dark,DOOR[1]+.02,FL+1.075,dz);box(1.38,.08,T+.1,dark,dx,FL+2.17,dz);
box(2.3,.08,1.0,slate,dx,FL+2.55,-(D/2+.5)).rotation.x=.04;
box(2.1,.15,.85,mk(0x707b8a,.6,.4),dx,.275,-(D/2+.42));
[-1,1].forEach(s=>{const x=dx+s*1.08;C(g,.025,.025,1,rigColors.slate,x,.85,-(D/2+.8),8,.5);C(g,.025,.025,1,rigColors.slate,x,.85,-(D/2+.05),8,.5);box(.05,.05,.8,mk(rigColors.slate,.5,.4),x,1.35,-(D/2+.42))})}
// ---- drawing helpers ----
const cvTex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');fn(q,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t};
const board=(w,h,tex,x,y,z,ry,lit)=>{const b=new THREE.Group();b.position.set(x,y,z);b.rotation.y=ry;g.add(b);nr(box(w+.08,h+.08,.03,mk(rigColors.charcoal,.5,.3),0,0,-.005,b));
const p=nr(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,color:lit?rigColors.white:0xe4e4e4})));p.position.z=.012;b.add(p);return b};
const rr=(q,x,y,w,h,r)=>{q.beginPath();q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()};
// exterior name plate and PPE reminder (front wall, facing the rig)
board(3.1,.46,cvTex(1024,152,(q,w,h)=>{q.fillStyle='#0f2a44';q.fillRect(0,0,w,h);q.fillStyle='#f5c400';q.fillRect(0,h-12,w,12);q.fillStyle='#fff';q.font='bold 58px system-ui,Arial,sans-serif';q.textAlign='center';q.fillText('MEETING & INDUCTION ROOM',w/2,78);q.font='600 26px system-ui,Arial,sans-serif';q.fillStyle='#bcd0e2';q.fillText('CCDC-73 · Safety induction before site access',w/2,114)}),-1.8,FL+2.57,-(D/2+.06),Math.PI,true);
board(.9,1.15,cvTex(300,380,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#0b5cab';q.fillRect(0,0,w,66);q.fillStyle='#fff';q.font='bold 36px system-ui,Arial';q.textAlign='center';q.fillText('MANDATORY',w/2,46);q.fillStyle='#0b5cab';q.font='bold 27px system-ui,Arial';
['Hard hat','Safety shoes','Coverall','Safety glasses'].forEach((t,i)=>{q.beginPath();q.arc(48,112+i*66,20,0,7);q.fill();q.fillStyle='#0b5cab';q.textAlign='left';q.fillText(t,86,122+i*66);q.textAlign='center'})}),-4.9,FL+1.45,-(D/2+.06),Math.PI,true);
// ---- interior: lights, table, chairs, credenza, boards ----
[-5.2,-1.7,1.8,5.3].forEach(x=>{nr(box(1.4,.04,.55,new THREE.MeshBasicMaterial({color:0xfff6dc}),x,CE-.03,0)).castShadow=false;box(1.5,.02,.65,metal,x,CE-.01,0)});
const pl=(x,i)=>{const l=new THREE.PointLight(0xfff0d8,i,13,1.5);l.position.set(x,CE-.35,0);g.add(l)};pl(-4,.95);pl(4.5,.95);
box(8.8,.06,1.2,mk(0xeceff1,.4,.1),-.9,FL+.74,0);[-4.8,3].forEach(x=>box(.1,.7,1.0,mk(0xb8bec5,.5,.4),x,FL+.37,0));
[-1,1].forEach(s=>{for(let i=0;i<6;i++){const x=-4.6+i*1.5,z=s*1.2;box(.5,.07,.48,metal,x,FL+.46,z);box(.06,.42,.06,dark,x,FL+.22,z);box(.4,.04,.4,dark,x,FL+.03,z);box(.5,.46,.06,metal,x,FL+.75,z+s*.24);box(.05,.05,.4,dark,x-.27,FL+.56,z);box(.05,.05,.4,dark,x+.27,FL+.56,z)}});
// credenza under the screen, two small monitors, the big wall screen
box(.5,.7,4.4,mk(0xf1f1ee,.6,.1),IX-.3,FL+.35,0);box(.54,.04,4.44,dark,IX-.3,FL+.72,0);for(let k=-3;k<=3;k++)nr(box(.012,.58,.02,mk(rigColors.steel),IX-.56,FL+.36,k*.55));
[-2,2].forEach(z=>{box(.2,.02,.22,dark,IX-.3,FL+.74,z);box(.04,.2,.04,dark,IX-.3,FL+.84,z);const m=box(.04,.34,.56,dark,IX-.31,FL+1.05,z);nr(box(.01,.3,.52,new THREE.MeshBasicMaterial({color:0x1b3a5c}),IX-.34,FL+1.05,z))});
box(.08,SH+.07,SW+.07,mk(0x0a0c0f,.4,.5),IX-.04,SCY,0);
const sc=document.createElement('canvas');sc.width=1600;sc.height=900;const sq=sc.getContext('2d');
const stx=new THREE.CanvasTexture(sc);stx.minFilter=THREE.LinearFilter;stx.generateMipmaps=false;stx.anisotropy=4;
const scr=new THREE.Mesh(new THREE.PlaneGeometry(SW,SH),new THREE.MeshBasicMaterial({map:stx,toneMapped:false}));scr.position.set(SCX,SCY,0);scr.rotation.y=-Math.PI/2;nr(scr);g.add(scr);
// boards on the inner walls: welcome (west end), alarm signals and hazard zones (back wall), taken from the induction deck
board(1.5,1.05,cvTex(600,420,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#222';q.font='bold 27px system-ui,Arial';q.textAlign='center';q.fillText('RIG EMERGENCY ALARM SIGNALS',w/2,38);
[['#c98a3a','KICK / BLOWOUT','Continuous siren > 15 s'],['#4a7c8e','H2S / TOXIC GAS','2 s - 2 s - 15 s'],['#b5503f','FIRE','10 s - pause 2 s - 10 s'],['#7d7a70','ARMED ATTACK','15+ short 1 s blasts'],['#5f8a4a','MEDICAL','Radio only, no siren']].forEach((r,i)=>{const y=58+i*72;q.fillStyle=r[0];rr(q,18,y,16,56,6);q.fill();q.textAlign='left';q.fillStyle=r[0];q.font='bold 25px system-ui,Arial';q.fillText(r[1],46,y+24);q.fillStyle='#333';q.font='23px system-ui,Arial';q.fillText(r[2],46,y+50)})}),-1.25,FL+1.55,-IZ+.02,0,true);
board(1.5,1.05,cvTex(600,420,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#222';q.font='bold 27px system-ui,Arial';q.textAlign='center';q.fillText('RIG SITE HAZARD ZONES',w/2,38);
[['#d12b2b','RED  0-15 m','Critical zone'],['#e8b02a','YELLOW  15-25 m','Caution zone, special PPE'],['#2fa866','GREEN  beyond 25 m','Safe working zone']].forEach((r,i)=>{const y=70+i*105;q.fillStyle=r[0];q.beginPath();q.arc(52,y+40,30,0,7);q.fill();q.textAlign='left';q.fillStyle='#222';q.font='bold 31px system-ui,Arial';q.fillText(r[1],104,y+36);q.fillStyle='#444';q.font='25px system-ui,Arial';q.fillText(r[2],104,y+72)})}),.6,FL+1.55,IZ-.02,Math.PI,true);
// ---- information boards: Safety Milestone board (back wall) and Operation Risk-Control board (west wall). E or click enlarges them; folders and numbers are set in boards.json ----
const sboard=(w,h,cv,x,y,z,ry,sg)=>{const b=new THREE.Group();b.position.set(x,y,z);b.rotation.y=ry;g.add(b);box(w+.08,h+.08,.03,mk(rigColors.charcoal,.5,.3),0,0,-.005,b);
 const tex=new THREE.CanvasTexture(cv);tex.anisotropy=8;const pm=nr(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})));pm.position.z=.012;b.add(pm);sg.tex=tex;b.userData.sign=sg;return tex};
const bimg=(path,cb)=>{if(!sitePhotos||!path)return cb(null);const im=new Image();im.onload=()=>cb(im);im.onerror=()=>cb(null);im.src=path};
const bcfg=id=>(window.BCFG&&window.BCFG[id])||{};
const fitTxt=(q,t,sz,w,bold,fam)=>{while(sz>12){q.font=(bold?'bold ':'')+sz+'px '+fam;if(q.measureText(t).width<=w)break;sz-=2}};
const CJK='"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","SimHei",sans-serif',LAT='Arial,Helvetica,sans-serif';
{ // Safety Milestone board (4:3 like the real board)
 const ID='safety_milestone_board',CW=2000,CH=1500,cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const q=cv.getContext('2d');
 const st={days:205,paths:[1,2,3,4].map(i=>'img/boards/'+ID+'/slot'+i+'.jpg'),imgs:[null,null,null,null]};
 const COL=[[119,544],[585,1004],[1044,1459],[1500,1910]],HEAD=[[['隐患整改'],['Hidden danger rectification']],[['事故与违章通报'],['Accident and Violation Reporting']],[['职业危害因素','检测评估公示'],['Occupational hazard factors','Testing and evaluation publicity']],[['培训学习'],['Training and learning']]];
 const draw=()=>{q.fillStyle='#fff';q.fillRect(0,0,CW,CH);q.strokeStyle='#c8cfd6';q.lineWidth=8;q.strokeRect(4,4,CW-8,CH-8);
  q.textAlign='center';q.fillStyle='#111';fitTxt(q,'安全、环保、职业健康信息公示',104,1750,1,CJK);q.fillText('安全、环保、职业健康信息公示',CW/2,200);fitTxt(q,'Safety, environmental protection and occupational health information disclosure',44,1780,1,LAT);q.fillText('Safety, environmental protection and occupational health information disclosure',CW/2,262);
  q.textAlign='left';q.fillStyle='#d62828';fitTxt(q,'安全里程碑',92,450,1,CJK);q.fillText('安全里程碑',519,365);fitTxt(q,'Safety Milestones',56,450,1,LAT);q.fillText('Safety Milestones',519,425);
  q.fillStyle='#111';fitTxt(q,'连续安全生产',66,450,1,CJK);q.fillText('连续安全生产',519,505);fitTxt(q,'Continuous safe production',36,450,1,LAT);q.fillText('Continuous safe production',519,556);
  q.font='bold 90px '+LAT;q.fillText(':',985,440);
  const bx=1032,bw=377,by=356,bh=107,d=String(Math.max(0,Math.min(999,Math.round(+st.days||0)))).padStart(3,'0');q.strokeStyle='#222';q.lineWidth=7;q.strokeRect(bx,by,bw,bh);q.beginPath();q.moveTo(bx+bw/3,by);q.lineTo(bx+bw/3,by+bh);q.moveTo(bx+2*bw/3,by);q.lineTo(bx+2*bw/3,by+bh);q.stroke();
  q.textAlign='center';q.fillStyle='#d62828';q.font='bold 92px "Segoe Script","Comic Sans MS",cursive';for(let i=0;i<3;i++)q.fillText(d[i],bx+bw/6+i*bw/3,by+bh*.8);
  q.textAlign='left';q.fillStyle='#111';q.font='bold 70px '+CJK;q.fillText('天',1450,455);q.font='bold 62px '+LAT;q.fillText('/Day',1535,455);
  q.fillStyle='#1e63c8';q.fillRect(100,660,1800,10);
  COL.forEach(([x0,x1],i)=>{const cx=(x0+x1)/2,w=x1-x0;q.textAlign='center';q.fillStyle='#111';const cj=HEAD[i][0],en=HEAD[i][1];cj.forEach((t,k)=>{fitTxt(q,t,56,w,1,CJK);q.fillText(t,cx,740+k*64)});const ey=740+cj.length*64-8;en.forEach((t,k)=>{fitTxt(q,t,30,w,1,LAT);q.fillText(t,cx,ey+k*36)});
   const fy=920,fh=1420-fy;q.fillStyle='#fff';q.fillRect(x0,fy,w,fh);const im=st.imgs[i];if(im){const m=14,sc=Math.min((w-2*m)/im.width,(fh-2*m)/im.height),iw=im.width*sc,ih=im.height*sc;q.drawImage(im,x0+(w-iw)/2,fy+(fh-ih)/2,iw,ih)}else{q.fillStyle='#c1121f';q.font='bold 34px '+LAT;q.fillText('TRAINING',cx,fy+fh/2-30);q.fillStyle='#222';fitTxt(q,ID,28,w-20,1,LAT);q.fillText("Discussion topic",cx,fy+fh/2+14);q.font='bold 34px '+LAT;q.fillText(['PPE','Work permits','Muster','Reporting'][i],cx,fy+fh/2+56)}
   q.strokeStyle='#111';q.lineWidth=9;q.strokeRect(x0,fy,w,fh)})};
 draw();
 const sg={title:'Safety Milestone board',sub:'Board id: '+ID+'  ·  days and the 4 slot pictures are set in boards.json',notes:[
  {t:'Hidden danger & rectification',x:'Recently identified hazards with the before and after pictures that show how each one was resolved and closed.'},
  {t:'Accident & violation reporting',x:'The recent accident, incident or violation report shared with the crew: what happened, the causes and the lessons.'},
  {t:'Occupational hazard factors',x:'The current safety alert: what happened, the causes and the controls, so the crew can avoid the same injury.'},
  {t:'Training & learning',x:'The record of the training that was conducted recently: topic, date, trainer and attendees.'}]};
 const tex=sboard(2.2,1.65,cv,-5.6,FL+1.5,IZ-.02,Math.PI,sg);
 const load=()=>{st.paths.forEach((pt,i)=>bimg(pt,im=>{st.imgs[i]=im;draw();tex.needsUpdate=true}))};load();
 (window.BCFGH=window.BCFGH||[]).push(()=>{const c=bcfg(ID);if(c.days!=null)st.days=c.days;const k=Object.keys(c).filter(k=>/^slot\d+$/.test(k));if(k.length)st.paths=[1,2,3,4].map(i=>c['slot'+i]||'');draw();tex.needsUpdate=true;load()});
}
{ // Operation Risk-Control board (west end wall): his picture, id operation_risk_control_board
 const ID='operation_risk_control_board',cv=document.createElement('canvas');cv.width=1600;cv.height=595;const q=cv.getContext('2d');
 const sg={title:'Operation Risk-Control board',sub:'Board id: '+ID+'  ·  picture file set in boards.json',notes:[{t:'Risk class and colour',x:'For each operation the board lists the date, the work description, the risk class and its colour (critical red, major orange, minor yellow, low blue), the names and phone numbers of the rig manager, the toolpusher and the HSE officer, and the actions taken.'}]};
 const show=im=>{if(im){cv.width=im.width;cv.height=im.height;q.drawImage(im,0,0)}else{q.fillStyle='#fff';q.fillRect(0,0,1600,595);q.fillStyle='#c1121f';q.textAlign='center';q.font='bold 64px '+LAT;q.fillText('OPERATIONAL RISK REVIEW',800,250);q.fillStyle='#222';q.font='bold 46px '+LAT;q.fillText("What could go wrong during the next task?",800,330);q.font='36px '+LAT;q.fillText('Review the approved risk assessment with your supervisor.',800,395)}};
 show(null);const tex=sboard(3.4,1.264,cv,-IX+.02,FL+1.75,0,Math.PI/2,sg);
 const load=path=>bimg(path,im=>{show(im);tex.needsUpdate=true});load('img/boards/'+ID+'/board.png');
 (window.BCFGH=window.BCFGH||[]).push(()=>{const c=bcfg(ID);if(c.image)load(c.image)});
}
// exit sign above the door, extinguisher beside it
board(.8,.28,cvTex(400,140,(q,w,h)=>{q.fillStyle='#1a7f4b';q.fillRect(0,0,w,h);q.fillStyle='#fff';q.font='bold 66px system-ui,Arial';q.textAlign='center';q.fillText('EXIT',w*.58,92);q.beginPath();q.arc(70,46,17,0,7);q.fill();q.fillRect(54,66,32,44);q.fillStyle='#fff';q.beginPath();q.moveTo(w-32,22);q.lineTo(w-8,48);q.lineTo(w-32,74);q.fill()}),(DOOR[0]+DOOR[1])/2,FL+2.52,-IZ+.02,0,true);
{const ex=new THREE.Group();ex.position.set(-5.35,FL,-IZ+.15);g.add(ex);C(ex,.08,.08,.5,rigColors.red,0,1.05,0,12,.3,.5);C(ex,.03,.03,.1,rigColors.charcoal,0,1.35,0,8);box(.16,.04,.04,dark,.05,1.4,0,ex);
board(.34,.34,cvTex(120,120,(q,w,h)=>{q.fillStyle='#c81e1e';q.fillRect(0,0,w,h);q.fillStyle='#fff';q.fillRect(54,20,12,60);q.fillRect(34,40,52,12);q.font='bold 20px system-ui,Arial';q.textAlign='center';q.fillText('FIRE EXT.',60,106)}),-5.35,FL+1.7,-IZ+.02,0,true)}
// roof: slab with a white underside (the ceiling), two roof air-conditioners
{const rm=[mk(0xf4f4f1,.6,.1),mk(0xf4f4f1,.6,.1),mk(0xf4f4f1,.6,.1),inner,mk(0xf4f4f1,.6,.1),mk(0xf4f4f1,.6,.1)];const r=new THREE.Mesh(new THREE.BoxGeometry(L+.3,.14,D+.3),rm);r.position.set(0,CE+.07,0);r.castShadow=r.receiveShadow=true;roof.add(r);
[-4.5,4.5].forEach(x=>{box(1.1,.14,1.1,mk(rigColors.steel,.4,.5),x,CE+.21,.3,roof);box(1,.55,1,mk(0xe9ecef,.1,.6),x,CE+.55,.3,roof);const f=new THREE.Mesh(new THREE.TorusGeometry(.32,.03,6,18),mk(rigColors.grey,.5,.4));f.rotation.x=Math.PI/2;f.position.set(x,CE+.84,.3);roof.add(f)})}
// ---- GTA-style glowing marker in front of the screen ----
const mkr=new THREE.Group();mkr.position.set(MKX,FL+.02,0);g.add(mkr);
const MC1=0x2dffc4,bm=(o,tx)=>{const m=new THREE.MeshBasicMaterial({color:rigColors.white,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,map:tx||null});return m};
const ringM=new THREE.MeshBasicMaterial({color:MC1,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const mp=(geo,mt,y,rx)=>{const o=nr(new THREE.Mesh(geo,mt));o.position.y=y;if(rx)o.rotation.x=-Math.PI/2;o.renderOrder=20;o.castShadow=o.receiveShadow=false;mkr.add(o);return o};
mp(new THREE.RingGeometry(.66,.84,64),ringM,0,true);
const disc=mp(new THREE.CircleGeometry(.66,48),new THREE.MeshBasicMaterial({color:MC1,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),.002,true);
const pulseM=new THREE.MeshBasicMaterial({color:MC1,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),pulse=mp(new THREE.RingGeometry(.84,.9,64),pulseM,.004,true);
const bt=cvTex(8,128,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#000');gr.addColorStop(1,'#1fd9a8');q.fillStyle=gr;q.fillRect(0,0,w,h)});bt.encoding=THREE.LinearEncoding;
const beam=mp(new THREE.CylinderGeometry(.84,.84,2.3,48,1,true),bm(.55,bt),1.15);
const arrM=new THREE.MeshBasicMaterial({color:0xc9fff1,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}),arr=mp(new THREE.ConeGeometry(.17,.36,4),arrM,1.9);arr.rotation.x=Math.PI;
