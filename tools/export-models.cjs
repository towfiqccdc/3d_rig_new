// Export the actual decoded buffers, including equipment-specific vertex colours.
// A single representative instance is exported at its local scale and origin.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {run,env} = require('./headless.cjs')(undefined,'?bop=original');
const output = path.join(__dirname,'..','exports','glb');
const specs = run('meshSpecs','mesh metadata');
const meshes = new Map();
run('scene','viewer').traverse(o => {
  const name = o.geometry?.name;
  if (o.isMesh && Object.hasOwn(specs,name) && !meshes.has(name)) meshes.set(name,o);
});
assert.equal(meshes.size,Object.keys(specs).length,'A source mesh is absent from the scene');

function pad(bytes,fill=0){
  return Buffer.concat([bytes,Buffer.alloc((4-bytes.length%4)%4,fill)]);
}
function words(...numbers){
  const b=Buffer.alloc(numbers.length*4);
  numbers.forEach((n,i)=>b.writeUInt32LE(n,i*4));
  return b;
}
function encode(name,{geometry:g,material:m,scale}){
  const bufferViews=[], accessors=[], blocks=[];
  let length=0;
  function attribute(a,index=false,bounds={}){
    const bytes=Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength);
    const bufferView=bufferViews.length;
    bufferViews.push({buffer:0,byteOffset:length,byteLength:bytes.length,target:index?34963:34962});
    const block=pad(bytes);
    blocks.push(block);
    length+=block.length;
    return accessors.push({bufferView,count:a.count,type:index?'SCALAR':'VEC3',
      componentType:index?5123:5126,...bounds})-1;
  }
  g.computeBoundingBox();
  const attributes={
    POSITION:attribute(g.attributes.position,false,{min:g.boundingBox.min.toArray(),max:g.boundingBox.max.toArray()}),
    NORMAL:attribute(g.attributes.normal)
  };
  if (g.attributes.color && m.vertexColors) attributes.COLOR_0=attribute(g.attributes.color);
  const indices=attribute(g.index,true);
  const doc={
    asset:{version:'2.0',generator:'Rig HSE mesh export'},scene:0,scenes:[{nodes:[0]}],
    nodes:[{name,mesh:0,scale:scale.toArray()}],
    meshes:[{name,primitives:[{attributes,indices,material:0}]}],
    materials:[{name,pbrMetallicRoughness:{baseColorFactor:[...m.color.toArray(),1],
      metallicFactor:m.metalness??0,roughnessFactor:m.roughness??1},doubleSided:m.side===env.THREE.DoubleSide}],
    buffers:[{byteLength:length}],bufferViews,accessors
  };
  const json=pad(Buffer.from(JSON.stringify(doc)),32);
  return Buffer.concat([words(0x46546c67,2,28+json.length+length,json.length,0x4e4f534a),
    json,words(length,0x004e4942),...blocks]);
}

async function exportAll(){
  const verified=new Map();
  for(const [name,mesh] of meshes){
    const bytes=encode(name,mesh);
    const input=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length);
    const loaded=await new Promise((resolve,reject)=>new env.THREE.GLTFLoader().parse(input,'',resolve,reject));
    const copy=loaded.scene.children[0].geometry;
    const source=mesh.geometry;
    for(const key of ['position','normal','color']){
      if(!source.attributes[key])continue;
      assert.deepEqual(copy.attributes[key].array,source.attributes[key].array,name+' '+key);
    }
    assert.deepEqual(copy.index.array,source.index.array,name+' indices');
    verified.set(name,bytes);
  }
  fs.mkdirSync(output,{recursive:true});
  for(const [name,bytes] of verified)fs.writeFileSync(path.join(output,name+'.glb'),bytes);
  console.log('Round-trip verified and exported '+verified.size+' GLBs.');
}
exportAll().catch(e=>{console.error(e);process.exitCode=1});
