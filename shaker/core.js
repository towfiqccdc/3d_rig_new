// Shared helpers: colours, procedural textures, materials, geometry cache, part registry.
(()=>{
const T=THREE,SH=window.SH={pick:[],parts:{},cut:[],hide:[]};
const lin=h=>new T.Color().setRGB((h>>16&255)/255,(h>>8&255)/255,(h&255)/255).convertSRGBToLinear();SH.lin=lin;
SH.rnd=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
SH.canvas=cv;
SH.tex=(c,rx=1,ry=1,srgb=true)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.encoding=T.sRGBEncoding;t.needsUpdate=true;return t};
const noise=(base,amt,n,seed)=>cv(256,256,(g,w,h)=>{const r=SH.rnd(seed);g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=Math.floor(128+(r()-.5)*amt*255);g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}});
const bump=SH.tex(noise('#808080',.9,5000,7),3,3,false);
// Checker plate, grating, screen mesh, mud
const checker=SH.tex(cv(128,128,(g,w,h)=>{g.fillStyle='#5b6167';g.fillRect(0,0,w,h);g.strokeStyle='#8c949b';g.lineWidth=5;g.lineCap='round';for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){const o=(y/32%2)*16;g.beginPath();g.moveTo(x+o+4,y+4);g.lineTo(x+o+12,y+12);g.moveTo(x+o+12,y+20);g.lineTo(x+o+4,y+28);g.stroke()}}),6,6);
const grate=SH.tex(cv(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#d6dade';for(let i=0;i<w;i+=16)g.fillRect(i,0,5,h);g.fillStyle='#aab1b8';for(let i=0;i<h;i+=64)g.fillRect(0,i,w,3)}),1,1);
const screenC=cv(512,512,(g,w,h)=>{g.fillStyle='#8f979c';g.fillRect(0,0,w,h);g.strokeStyle='rgba(40,48,54,.55)';g.lineWidth=1;for(let i=0;i<w;i+=4){g.beginPath();g.moveTo(i+.5,0);g.lineTo(i+.5,h);g.moveTo(0,i+.5);g.lineTo(w,i+.5);g.stroke()}
 g.strokeStyle='#dcecf7';g.lineWidth=5;const s=64,hh=s*.866;for(let r=-1;r<9;r++)for(let c=-1;c<9;c++){const cx=c*s*1.5,cy=r*hh*2+(c%2?hh:0);g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(cx+s*.62*Math.cos(a),cy+s*.62*Math.sin(a))}g.closePath();g.stroke()}});
const screenBump=cv(256,256,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);g.fillStyle='#ddd';for(let i=0;i<w;i+=4){g.fillRect(i,0,2,h);g.fillRect(0,i,w,2)}});
SH.mudCanvas=cv(256,128,(g,w,h)=>{const r=SH.rnd(11);g.fillStyle='#5b3b21';g.fillRect(0,0,w,h);for(let i=0;i<200;i++){const l=10+r()*40;g.fillStyle=r()<.5?'rgba(120,80,45,.22)':'rgba(30,18,8,.22)';g.fillRect(r()*w,r()*h,l,1+r()*2)}});
SH.flowTex=(rx,ry)=>SH.tex(SH.mudCanvas,rx,ry);
const M=(c,r,m,o={})=>new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:r,metalness:m},o));
SH.mat={
 paint:M(0x1c4fbf,.42,.2),paintDark:M(0x15357f,.5,.3),
 steel:M(0x8b9399,.38,.85),steelDark:M(0x3a3f44,.5,.8),galv:M(0xb7bfc5,.3,.9),zinc:M(0xc4c9ce,.45,.8),
 rubber:M(0x131313,.92,.05),motor:M(0x24282c,.5,.6),motorFin:M(0x2f3439,.45,.7),cast:M(0x4a4f55,.6,.7),
 yellow:M(0xe9b800,.5,.15),red:M(0xb01c1c,.5,.2),weight:M(0x6e7479,.35,.9),brass:M(0xb08a3c,.35,.9),
 plate:M(0xffffff,.55,.6,{map:checker}),
 grate:new T.MeshStandardMaterial({map:grate,transparent:true,alphaTest:.4,side:T.DoubleSide,roughness:.5,metalness:.7}),
 screen:M(0xffffff,.55,.6,{map:SH.tex(screenC,2.2,3.6),bumpMap:SH.tex(screenBump,12,18,false),bumpScale:.5}),
 glass:new T.MeshStandardMaterial({color:lin(0xbfe4f2),roughness:.08,metalness:0,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),
 ground:M(0x7d7566,.95,0,{bumpMap:bump,bumpScale:1}),tank:M(0x4d5a63,.55,.55),
 cutting:M(0xffffff,.8,.05),
};
SH.mudMat=(rx,ry,op=.86)=>new T.MeshStandardMaterial({color:SH.lin(0x9b8878),map:SH.flowTex(rx,ry),roughness:.2,metalness:.1,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide});
// geometry cache
const gc={};const key=(...a)=>a.join('|');
SH.boxG=(w,h,d)=>gc[key('b',w,h,d)]||(gc[key('b',w,h,d)]=new T.BoxGeometry(w,h,d));
SH.cylG=(r1,r2,h,seg,axis)=>{const k=key('c',r1,r2,h,seg,axis);if(gc[k])return gc[k];const g=new T.CylinderGeometry(r1,r2,h,seg);if(axis==='z')g.rotateX(Math.PI/2);if(axis==='x')g.rotateZ(Math.PI/2);return gc[k]=g};
const at=(m,x,y,z)=>{m.position.set(x,y,z);return m};
SH.mesh=(g,geo,mat,x=0,y=0,z=0)=>{const m=at(new T.Mesh(geo,mat),x,y,z);g.add(m);return m};
SH.bx=(g,w,h,d,mat,x=0,y=0,z=0)=>SH.mesh(g,SH.boxG(w,h,d),mat,x,y,z);
SH.cy=(g,r,len,mat,x=0,y=0,z=0,axis='y',seg=24,r2=r)=>SH.mesh(g,SH.cylG(r,r2,len,seg,axis),mat,x,y,z);
// extruded plate from [[x,y],...] outline in the XY plane, thickness along Z (centred). Optional hole circles [[cx,cy,r]].
SH.plate=(g,pts,t,mat,x=0,y=0,z=0,holes=[])=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));
 for(const h of holes){const p=new T.Path();if(Array.isArray(h[0]))p.setFromPoints(h.map(q=>new T.Vector2(q[0],q[1])));else p.absarc(h[0],h[1],h[2],0,Math.PI*2,true);s.holes.push(p)}
 const geo=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:20});geo.translate(0,0,-t/2);return SH.mesh(g,geo,mat,x,y,z)};
SH.rrect=(w,h,r)=>{const a=[],n=5;for(const [cx,cy,s] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=n;i++){const q=(s+i/n)*Math.PI/2;a.push([cx+r*Math.cos(q),cy+r*Math.sin(q)])}return a};
// bolt collector: one InstancedMesh of hex heads per call to build()
SH.Bolts=class{constructor(r,h,mat){this.r=r;this.h=h;this.mat=mat;this.l=[]}
 add(x,y,z,axis='y',s=1){this.l.push([x,y,z,axis,s]);return this}
 build(g){const geo=new T.CylinderGeometry(this.r,this.r,this.h,6),im=new T.InstancedMesh(geo,this.mat,this.l.length),o=new T.Object3D();
  this.l.forEach(([x,y,z,a,s],i)=>{o.position.set(x,y,z);o.rotation.set(a==='z'?Math.PI/2:0,0,a==='x'?-Math.PI/2:0);o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(i,o.matrix)});g.add(im);return im}};
SH.decal=(g,w,h,x,y,z,ry,draw,cw=256,ch=128)=>{const t=SH.tex(cv(cw,ch,draw));const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
SH.warn=(g,w,h,x,y,z,ry,l1,l2,bg='#e9b800',fg='#111')=>SH.decal(g,w,h,x,y,z,ry,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(5,5,cw-10,ch-10);c.fillStyle=fg;c.textAlign='center';c.font='bold 44px Arial';c.fillText(l1,cw/2,ch*.46);c.font='bold 26px Arial';c.fillText(l2||'',cw/2,ch*.8)});
// register a group/mesh as a selectable part. sub = optional label (e.g. panel number)
SH.part=(id,obj,sub)=>{obj.traverse(o=>{if(!o.isMesh)return;o.userData.part=id;if(sub)o.userData.sub=sub;if(o.userData.noShadow!==true){o.castShadow=true;o.receiveShadow=true}SH.pick.push(o);(SH.parts[id]=SH.parts[id]||[]).push(o)});return obj};
SH.helix=(r,pitch,turns,wire)=>{class H extends T.Curve{getPoint(t,o=new T.Vector3()){const a=t*turns*Math.PI*2;return o.set(r*Math.cos(a),t*pitch*turns,r*Math.sin(a))}}return new T.TubeGeometry(new H(),turns*28,wire,8,false)};
})();
