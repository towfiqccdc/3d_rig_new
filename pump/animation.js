(()=>{
 const turn=2*Math.PI;
 // Exact in-line slider crank. The valve lift curve illustrates the check state, not pressure dynamics.
 function stroke(a){
  const s=Math.sin(a),u=.32*Math.cos(a),v=.32*s,b=Math.sqrt(1.43**2-v*v);
  return {u,v,b,x:-1.7+u+b,state:Math.abs(s)<1e-7?'Seated':s>0?'Suction':'Discharge',lift:.119*Math.min(1,Math.abs(s)*4)};
 }
 Triplex.stroke=stroke;
 function animate(k){
  const {motion:m,parts,paths,shells,frame,materials}=k;
  const ghosts=new Map(),highlights=new Map();
  let mode='assembled',selected=null;
  const strokes=k.strokes=[];
  function tint(cache,mat,ghost){
   if(!cache.has(mat)){
    const q=mat.clone();
    if(ghost){q.transparent=true;q.opacity=.145;q.depthWrite=false}
    else if(q.emissive){q.emissive.setRGB(.04,.51,.45);q.emissiveIntensity=.97}
    cache.set(mat,q);
   }
   return cache.get(mat)
  }
  function refresh(){
   const exploded=mode==='exploded',cut=mode==='cutaway',transparent=mode==='transparent';
   for(const part of parts){
    part.group.position.fromArray(part.offset).multiplyScalar(exploded?1:0);
    part.group.visible=true;
    part.group.traverse(o=>{
     if(!o.isMesh)return;
     if(!o.originalPaint)o.originalPaint=o.material;
     o.material=part.id===selected?tint(highlights,o.originalPaint,false):o.originalPaint;
    });
   }
   for(const {o,zone} of shells){
    const peel=zone===mode||cut&&['power','fluid'].includes(zone);
    o.visible=!peel||o.userData.part===selected;
    const see=transparent||zone==='pipe'&&(cut||mode==='fluid')||zone==='oil'&&(cut||mode==='power');
    if(zone==='section')o.visible=cut||mode==='fluid';
    if(see&&o.userData.part!==selected)o.traverse(n=>{
     if(n.isMesh)n.material=tint(ghosts,n.originalPaint,true)
    });
   }
   // Keep separated blocks in lane order, above the valve groups.
   if(exploded)for(const p of parts.filter(p=>p.id.startsWith('block'))){
    p.group.position.y+=1.95;p.group.position.x+=.61;
   }
  }
  k.select=id=>{selected=id;refresh()};
  k.setMode=view=>{mode=view;refresh()};
  k.update=(angle,vibration,run)=>{
   const a=angle%turn;
   frame.position.y=run&&vibration?.006*Math.sin(6*a):0;
   m.crank.rotation.z=m.wheel.rotation.z=a;
   m.pinion.rotation.z=m.drive.rotation.z=-angle*36/16;
   const cycles=m.trains.map(({rod,shoe,ext},i)=>{
    const q=stroke(a+i*turn/3),{ram,fill}=m.pistons[i];
    strokes[i]=q.state;
    rod.position.x=-1.7+q.u;rod.position.y=1.42+q.v;
    rod.rotation.z=Math.atan2(-q.v,q.b);
    shoe.position.x=ext.position.x=q.x;
    ram.position.x=q.x+1.59;
    const face=ram.position.x+.096;
    fill.scale.y=2.78-face;fill.position.x=(face+2.78)/2;
    fill.visible=['cutaway','fluid','transparent'].includes(mode);
    return q;
   });
   for(const {i,up,plug,spring,y} of m.valves){
    const q=cycles[i],dy=q.state===(up?'Discharge':'Suction')?q.lift:0;
    plug.position.y=y+dy;spring.position.y=y+.1+dy;spring.scale.y=1-dy/.354;
   }
   for(const p of paths){
    const oil=p.dots[0].userData.part==='oil';
    const visible=(mode==='transparent'||mode==='cutaway'||mode===(oil?'power':'fluid'))&&
      (p.lane<0||strokes[p.lane]===p.stroke);
    const phase=p.lane<0?angle/turn*3:(p.stroke==='Suction'?-1:1)*cycles[p.lane].x*3.125;
    p.dots.forEach((d,j)=>{
     d.visible=visible;
     if(visible){
      // CurvePath in Three r128 ignores a target argument. Sample its straight segments in place.
      const distance=(((phase+j/p.dots.length)%1+1)%1)*p.length;
      const ends=p.curve.getCurveLengths();
      let i=0;
      while(i<ends.length-1&&distance>ends[i])i++;
      const start=i?ends[i-1]:0,segment=p.curve.curves[i];
      d.position.lerpVectors(segment.v1,segment.v2,(distance-start)/(ends[i]-start));
     }
    });
   }
  };
  k.update(0,false,false);
 }
 // Bake static external geometry per finish on the site. Keep the individual study meshes for picking.
 Triplex.bakeExterior=function(k){
  const batches=new Map();k.frame.updateMatrixWorld(true);
  k.frame.traverse(o=>{
   if(!o.isMesh)return;
   if(!batches.has(o.material))batches.set(o.material,{pos:[],nor:[],idx:[],uv:[]});
   const {pos,nor,idx,uv}=batches.get(o.material),v=k.V(),g=o.geometry,b=pos.length/3;
   if(o.material.alphaMap||o.material.map)uv.push(...g.attributes.uv.array);
   const normalMatrix=new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
   for(let i=0;i<g.attributes.position.count;i++){
    v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld);pos.push(v.x,v.y,v.z);
    v.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(normalMatrix);nor.push(v.x,v.y,v.z);
   }
   if(g.index)for(const j of g.index.array)idx.push(b+j);
   else for(let j=0;j<g.attributes.position.count;j++)idx.push(b+j);
  });
  k.frame.clear();
  for(const [material,{pos,nor,idx,uv}] of batches){
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);
   if(uv.length)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
   const mesh=new THREE.Mesh(g,material);mesh.castShadow=mesh.receiveShadow=true;
   mesh.name=material===k.materials.vessel?'Red pulsation dampener':'Triplex exterior';k.frame.add(mesh);
  }
 }
 Triplex.create=(site=false)=>{
  const k=Triplex.kit(site);
  for(const name of ['power','fluid','suction','discharge','lubrication'])Triplex[name](k);
  if(site)Triplex.bakeExterior(k);else animate(k);
  return k;
 };
})();
