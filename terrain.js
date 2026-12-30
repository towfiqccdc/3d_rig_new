// Ground-only extension. Use ?terrain=original for a same-camera comparison.
(()=>{
 if(typeof WebGLRenderingContext==='undefined'||new URLSearchParams(location.search).get('terrain')==='original')return;
 const start=upgradeSite,T=THREE;
 let seed=7919;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);

 // One mipmapped mask across the gate apron and yard. Red = compacted surface,
 // green = paired tread impressions. The curves meet the gate perpendicular to it.
 function tracks(){
   const c=document.createElement('canvas'),g=c.getContext('2d');
   const n=MOB?1024:2048;
   c.width=c.height=n;
   g.scale(n/80,n/80);g.translate(60,5);
   g.fillStyle='black';g.fillRect(-60,-5,80,80);
   g.lineCap='round';g.globalCompositeOperation='lighter';
   const path=new T.CatmullRomCurve3([[-41,70],[-41,55],[-39,49],[-28,41],[-9,28],[5,20]].map(([x,z])=>new T.Vector3(x,0,z)));
   const pts=path.getSpacedPoints(300);
   g.beginPath();for(const p of pts)g.lineTo(p.x,p.z);
   for(let i=0;i<9;i++){g.lineWidth=8-i*.64;g.strokeStyle='rgb(23,0,0)';g.stroke()}
   for(const lane of [-.88,.88,-1.37,.39]){
     for(let i=1;i<pts.length;i++){
       const a=pts[i-1],b=pts[i],angle=Math.atan2(b.z-a.z,b.x-a.x);
       const d=lane+.075*Math.sin(i*.055+lane);
       const k=Math.min(1,i/22,(300-i)/48)*(Math.abs(lane)===.88?1:.34);
       g.save();g.translate(a.x-d*Math.sin(angle),a.z+d*Math.cos(angle));g.rotate(angle);
       g.fillStyle='rgba(0,90,0,'+k+')';g.fillRect(0,-.17,a.distanceTo(b)+.01,.34);
       g.strokeStyle='rgba(0,150,0,'+k*(.3+.7*rand())+')';g.lineWidth=.064;
       g.beginPath();g.moveTo(0,-.14);g.lineTo(.083,0);g.lineTo(0,.14);g.stroke();g.restore();
     }
   }
   const t=new T.CanvasTexture(c);t.flipY=false;t.anisotropy=4;return t;
 }

 // Reuse the site's seamless aggregate and sand at independent scales. World
 // coordinates keep the grain and tyre marks aligned across the four pad pieces.
 function surface(mat,sand,mask){
   const old=mat.onBeforeCompile;
   mat.customProgramCacheKey=()=>sand?'dune-v1':mask?'haul-v1':'pad-v1';
   mat.onBeforeCompile=function(sh,r){
     old.call(this,sh,r);
     sh.uniforms.soil={value:sand?SANDT:GRAVT};
     if(mask)sh.uniforms.haul={value:mask};
     sh.vertexShader='varying vec2 terrainPos;\n'+sh.vertexShader.replace('#include <begin_vertex>',
       '#include <begin_vertex>\nterrainPos=(modelMatrix*vec4(position,1.)).xz;');
     sh.fragmentShader='varying vec2 terrainPos; uniform sampler2D soil; '+(mask?'uniform sampler2D haul;':'')+'\n'+
       sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
       vec2 p=terrainPos;
       mat2 rot=mat2(.8,.6,-.6,.8);
       float patchA=texture2D(soil,rot*p*.019).g;
       float patchB=texture2D(soil,p*.073+patchA*.09).g;
       float mottling=clamp((patchA+patchB-${sand?'1.32':'.92'})*3.8,-.65,.65);
       float closeUp=1.-smoothstep(12.,55.,length(vViewPosition));
       ${sand?`
       float ripple=sin(dot(p,vec2(13.,29.))+7.*patchB+1.7*sin(p.x*1.3+p.y*.9));
       float grit=texture2D(soil,rot*p*.67).g-.66;
       diffuseColor.rgb*=1.+mottling*.19+closeUp*(grit*.66+.055*ripple*smoothstep(.60,.73,patchA));
       diffuseColor.rgb+=vec3(.026,.011,-.012)*mottling;
       `:`
       float grit=texture2D(soil,rot*p*.52+patchB*.015).g-.46;
       vec2 edge=vec2(70.,55.)-abs(p);
       float foot=max(abs(abs(p.x)-8.25)-.5,abs(p.y)-7.95);
       float dust=1.-smoothstep(.0,1.65,min(min(edge.x,edge.y),foot*2.)+mottling*.72);
       diffuseColor.rgb*=1.+.24*mottling+grit*(.55+.6*closeUp);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.354,.236),.27*dust);
       ${mask?`
       vec2 wheel=texture2D(haul,(p+vec2(60.,5.))/80.).rg;
       float wear=wheel.r*clamp(.78+mottling*.55+grit,.12,1.);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.345,.287,.211),.36*wear);
       diffuseColor.rgb*=1.-wheel.g*(.18+.27*closeUp)*clamp(.83+grit*2.+mottling,.16,1.);
       `:''}`}
       `);
   };
   mat.needsUpdate=true;
 }
 function shrubGeometry(){
   const points=[],shades=[];
   function blade(a,b,w,k){
     for(const [p,m] of [[a,-1],[a,1],[b,0]]){
       points.push(p.x+m*w.x,p.y,p.z+m*w.z);
       const v=k*(p===b?1.35:.78);shades.push(v,v*.96,v*.82);
     }
   }
   const root=new T.Vector3(0,-.36,0),w=new T.Vector3();
   for(let i=0;i<22;i++){
     const angle=i*2.4,x=Math.cos(angle),z=Math.sin(angle),r=.13+.5*rand();
     const top=new T.Vector3(r*x,.85-.78*r+.18*rand(),r*z);
     blade(root,top,w.set(-z*.024,0,x*.024),.72);
     for(let j=0;j<6;j++){
       const a=angle+j*2.4,l=.08+.1*rand(),u=Math.cos(a),v=Math.sin(a);
       const stem=root.clone().lerp(top,.43+j*.098);
       const tip=stem.clone().add(new T.Vector3(l*u,.09+.21*rand(),l*v));
       blade(stem,tip,w.set(-v*.038,0,u*.038),.94+rand()*.45);
       blade(stem,tip,w.set(u*.035,0,v*.035),.81+rand()*.47);
     }
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(shades,3));geo.computeVertexNormals();
   return geo;
 }
 function scrub(){
   // Thin bent blades in irregular clumps, all drawn in one instanced batch.
   const pos=[],colors=[];
   for(let i=0;i<34;i++){
     const a=rand()*6.283,x=Math.cos(a),z=Math.sin(a),h=.14+.32*rand(),w=.009+.016*rand();
     const b=.04+.22*rand(),s=.07+.26*rand(),v=.55+.45*rand();
     for(const [r,y,t] of [[b,0,-w],[b,0,w],[b+s,h,0]]){
       pos.push(x*r-z*t,y,z*r+x*t);
       const k=v*(y?1:.44);colors.push(.69*k,.50*k,.22*k);
     }
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
   const bushes=scene.children.find(o=>o.isInstancedMesh&&o.count===260&&o.instanceColor&&o.material.roughness===1);
   const count=MOB?240:660,mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),count+(bushes?.count||0)*3);
   const obj=new T.Object3D();
   let k=0;
   while(k<count){
     const x=204*rand()-102,z=192*rand()-96;
     if((Math.abs(x)<77&&Math.abs(z)<63)||Math.hypot(x,z)>105||
        (z>50&&x>-60&&x<-32)||(x>74&&z>-9&&z<29)||(x<-70&&z>-3&&z<24))continue;
     const size=.55+rand();
     for(let j=0;j<5&&k<count;j++){
       obj.position.set(x+(rand()-.5)*3,-.012,z+(rand()-.5)*3);
       obj.rotation.y=rand()*6.283;obj.scale.setScalar(size*(.4+.6*rand()));
       obj.updateMatrix();mesh.setMatrixAt(k++,obj.matrix);
     }
   }
   // Break up the rounded silhouettes of the existing desert shrubs.
   if(bushes){
     bushes.geometry=shrubGeometry();
     bushes.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
     const matrix=new T.Matrix4(),v=new T.Vector3(),scale=new T.Vector3(),rot=new T.Quaternion();
     for(let i=0;i<bushes.count;i++){
       bushes.getMatrixAt(i,matrix);matrix.decompose(v,rot,scale);
       const radius=Math.max(scale.x,scale.z);
       for(let j=0;j<3;j++){
         const a=i+j*2.094;
         obj.position.set(v.x+.31*radius*Math.cos(a),v.y-.11*scale.x,v.z+.31*radius*Math.sin(a));
         obj.rotation.y=a;obj.scale.set(radius,1.75*scale.y,radius);
         obj.updateMatrix();mesh.setMatrixAt(k++,obj.matrix);
       }
     }
   }
   mesh.name='Desert bunchgrass';mesh.raycast=()=>{};mesh.frustumCulled=false;gm.add(mesh);
 }
 upgradeSite=function(){
   const tick=start();
   if(!SANDT||!GRAVT)return tick;
   const mask=tracks(),pads=new Set();
   surface(gm.material,true,null);
   gm.material.bumpScale=.23;
   scene.traverse(o=>{
     if(o.material?.map===GRAVT)pads.add(o.material);
     const p=o.geometry?.parameters;
     if(p?.width===10&&p.height===.4&&p.depth===11.5&&o.position.x===-41&&o.position.z===60.8){
       o.material=o.material.clone();surface(o.material,false,mask);
     }
   });
   for(const mat of pads)surface(mat,false,mask);
   // Retire only the old flat road polygons and circular colour patches.
   for(const g of scene.children){
     if(g.position.y!==.203||g.children.length!==1)continue;
     const m=g.children[0],type=m.geometry?.type;
     if(m.material?.userData.nowx&&m.material.polygonOffset&&
        ((type==='PlaneGeometry'&&[5.5,8].includes(m.geometry.parameters.height))||
         (type==='CircleGeometry'&&m.geometry.parameters.segments===20)))g.visible=false;
   }
   const hills=gm.getObjectByName('Desert hills');
   if(hills){
     hills.material.fragmentShader=hills.material.fragmentShader.replace('float air=',`
       float shelf=land.y*1.55+sin(land.x*.055+land.z*.031)+layers*6.;
       ground*=1.+smoothstep(4.,19.,land.y)*(.023*sin(shelf)+.012*sin(2.7*shelf)+.36*layers);
       float air=`);
     hills.material.needsUpdate=true;
   }
   // Low wind-shaped ridges between the last scattered rocks and the foothills.
   const vertices=gm.geometry.attributes.position;
   for(let i=0;i<vertices.count;i++){
     const x=vertices.getX(i),z=vertices.getZ(i),r=Math.hypot(x,z);
     if(r<=132||r>=215)continue;
     const ridge=Math.sin(.11*x+.056*z+1.6*Math.sin(.045*z));
     vertices.setY(i,vertices.getY(i)+1.65*ridge*Math.sin(Math.PI*(r-132)/83)**2);
   }
   vertices.needsUpdate=true;gm.geometry.computeVertexNormals();
   scrub();
   return tick;
 };
})();
