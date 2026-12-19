const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {run}=require('../tools/headless.cjs')(process.argv[2],'?bop=original');
const {createHash}=require('node:crypto');

// Compare all scene meshes with a fixed random seed and a stationary clock.
function fingerprint(scene){
 const hash=createHash('sha256');
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
   if(!o.isMesh)return;
   const g=o.geometry;
   const surface=[o.material].flat().map(m=>[m.type,m.color?.toArray(),m.metalness,m.roughness,m.opacity,m.side,m.vertexColors]);
   hash.update(JSON.stringify([o.matrixWorld.elements,o.visible,o.castShadow,o.receiveShadow,surface]));
   for(const attr of [g.index,g.attributes.position,g.attributes.normal,g.attributes.color,g.attributes.uv,o.instanceMatrix,o.instanceColor]){
     if(attr?.array)hash.update(Buffer.from(attr.array.buffer,attr.array.byteOffset,attr.array.byteLength));
   }
 });
 return hash.digest('hex');
}
setImmediate(()=>{
 const digest=fingerprint(run('scene','scene snapshot'));
 console.log('Scene SHA-256',digest);

 const stats=run(`(()=>{
 let meshes=0,geometries=new Set(),triangles=0;
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{if(o.isMesh){meshes++;geometries.add(o.geometry);triangles+=(o.geometry.index||o.geometry.attributes.position).count*(o.isInstancedMesh?o.count:1)/3}});
 const boxes=DATA.map(([id])=>{const b=new THREE.Box3();reg[id].forEach(g=>b.expandByObject(g));return [id,...b.min.toArray(),...b.max.toArray()]});
 $('filter').value='bop';$('filter').oninput({target:$('filter')});
 const matches=list.children.filter(b=>!b.hidden).map(b=>b.dataset.id);
 $('filter').value='';$('filter').oninput({target:$('filter')});
 const search=matches.includes('bop')&&matches.length<DATA.length&&list.children.every(b=>!b.hidden);
 const details=DATA.every(([id])=>{sel(id,true);return sid===id&&info.innerHTML.includes(checks[id])});
 sel('bop',true);toggleStudy('isolate');renderField();restoreAll();sel(null);
 WK.enter();const walk=WK.on;WK.leave();
 H2S.start({from:90,speed:4,src:'floor',spawn:[10,.2,31]});H2S.step(.025);const drill=H2S.on && H2S.state.T>0;H2S.stop();WK.leave();
 return {items:DATA.length,views:Object.keys(views).length,meshes,geometries:geometries.size,triangles,walk,drill,search,details,boxes}
 })()`,'scene checks');
 const {boxes,...summary}=stats;
 console.log(summary);
 assert.equal(stats.items,82);assert.equal(stats.views,15);assert.ok(stats.walk&&stats.drill&&stats.search&&stats.details);
 assert.ok(boxes.every(([id,...bounds])=>bounds.every(Number.isFinite)));
 const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'original-scene.json'),'utf8'));
 if (baseline.digest) assert.equal(digest,baseline.digest,'scene geometry or materials changed');
 for(const key of ['meshes','triangles'])assert.equal(stats[key],baseline[key]);
 for(const [id,...bounds] of boxes){
   assert.ok(bounds.every((n,i)=>Math.abs(n-baseline.bounds[id][i])<1e-5),id+' bounds changed');
 }
 console.log('All original equipment bounds and scene totals match.');
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(stats));
});


