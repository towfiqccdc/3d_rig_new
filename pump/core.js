// Local X is piston travel. Parts keep their mounting coordinates in every view.
window.Triplex=(()=>{
 const T=THREE,V=(...v)=>new T.Vector3(...v);
 const palette={red:0xc52221,dark:0x86191a,steel:0xbac6d1,iron:0x526171,black:0x192731,gold:0xd7963b,blue:0x246485,teal:0x099f9e,orange:0xf06d27,mud:0x926036,oil:0xffcb36};
 function kit(site=false){
  const root=new T.Group(),frame=new T.Group(),parts=[],materials={},geos=new Map(),shells=[],paths=[],lanes=[-.82,0,.82],motion={};
  root.name='Single-acting triplex';root.add(frame);
  for(const [k,c] of Object.entries(palette)){
   const color=new T.Color().setRGB(...[16,8,0].map(n=>((c>>n)&255)/255)).convertSRGBToLinear();
   materials[k]=new T.MeshStandardMaterial({color,roughness:k==='black'?.69:.32,metalness:['steel','iron','gold'].includes(k)?.56:.17});
  }
  function part(id,title,section,location,description,offset=[0,0,0]){
   const group=new T.Group();group.name=title;group.userData.part=id;frame.add(group);
   parts.push({id,title,section,location,description,group,offset});return group;
  }
  function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);g.userData.part=p.userData.part;p.add(g);return g}
  function cached(k,f){if(!geos.has(k))geos.set(k,f());return geos.get(k)}
  function mesh(p,geo,m,x,y,z){
   const a=new T.Mesh(geo,materials[m]||m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;
   a.userData.part=p.userData.part;a.name=p.name||a.userData.part;p.add(a);return a;
  }
  function box(p,m,x,y,z,a,b,c){const o=mesh(p,cached('box',()=>new T.BoxGeometry()),m,x,y,z);o.scale.set(a,b,c);return o}
  function axis(o,a){if(a==='x')o.rotation.z=-Math.PI/2;if(a==='z')o.rotation.x=Math.PI/2;return o}
  function cyl(p,m,x,y,z,r,h,a='y',n=site?12:28){
   const o=mesh(p,cached('c'+n,()=>new T.CylinderGeometry(1,1,1,n)),m,x,y,z);o.scale.set(r,h,r);return axis(o,a)
  }
  function ring(p,m,x,y,z,r,w,a='z'){
   const o=mesh(p,cached('r'+[r,w],()=>new T.TorusGeometry(r,w,site?5:9,site?14:36)),m,x,y,z);
   if(a==='y')o.rotation.x=Math.PI/2;if(a==='x')o.rotation.y=Math.PI/2;return o;
  }
  function line(p,m,points,r){
   for(let i=1;i<points.length;i++){
    const u=V(...points[i-1]),v=V(...points[i]),d=v.clone().sub(u);
    const o=cyl(p,m,...u.lerp(v,.5).toArray(),r,d.length());
    o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());
    if(i<points.length-1)mesh(p,cached('s'+r,()=>new T.SphereGeometry(r,12,8)),m,...v.toArray());
   }
  }
  function flange(p,x,y,z,r,a='z',m='red'){
   const g=group(p,x,y,z);axis(g,a);
   cyl(g,m,0,0,0,r,.11);cyl(g,'black',0,0,0,r+.002,.016);
   if(!site)for(let j=0;j<8;j++){
    const t=j*Math.PI/4;cyl(g,'steel',r*.8*Math.cos(t),0,r*.8*Math.sin(t),r*.082,.155,'y',6)
   }
  }
  function shell(o,zone){shells.push({o,zone});return o}
  function flow(p,pts,m,r,lane=-1,stroke=''){
   if(site)return;
   const curve=new T.CurvePath();
   for(let j=1;j<pts.length;j++)curve.add(new T.LineCurve3(V(...pts[j-1]),V(...pts[j])));
   const length=curve.getLength(),dots=[];
   for(let j=0;j<Math.ceil(length/.31);j++){
    const o=mesh(p,cached('dot'+r,()=>new T.SphereGeometry(r,9,6)),cached('lit'+m,()=>new T.MeshBasicMaterial({color:materials[m].color})),0,0,0);
    o.material.depthWrite=false;o.material.transparent=true;o.material.depthTest=false;
    o.castShadow=false;o.renderOrder=4;dots.push(o)
   }
   paths.push({curve,length,dots,lane,stroke});
  }
  function gauge(p,x,y,z){
   cyl(p,'iron',x,y,z,.16,.105,'z');cyl(p,'steel',x,y,z+.055,.14,.016,'z');
   ring(p,'black',x,y,z+.066,.142,.012);
   if(!site)for(let j=-5;j<=5;j++){
    const a=j*.44;box(p,'black',x+.112*Math.sin(a),y+.112*Math.cos(a),z+.067,.009,.024,.008).rotation.z=-a;
   }
   box(p,'red',x+.026,y+.036,z+.078,.014,.105,.01).rotation.z=-.61;
   cyl(p,'black',x,y,z+.08,.019,.012,'z');
  }
  return {T,V,root,frame,site,parts,materials,lanes,shells,paths,motion,part,group,mesh,box,cyl,ring,line,flange,shell,flow,gauge};
 }
 return {kit};
})();
