// Exercise the real Three.js scene without a display. Rendering and DOM are stubs.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
module.exports = function loadRig(root=path.join(__dirname,'..'),search='',page='index.html',listen){
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const noop=()=>{}, proxy=obj=>new Proxy(obj,{get:(o,k)=>k in o?o[k]:noop});
const img=(w,h)=>({data:new Uint8ClampedArray(w*h*4),width:w,height:h});
const ctx=proxy({measureText:s=>({width:String(s).length*8}),createImageData:img,getImageData:(x,y,w,h)=>img(w,h),createLinearGradient:()=>proxy({}),createRadialGradient:()=>proxy({}),createPattern:()=>proxy({})});
const nodes=new Map();
function element(id){
 const children=[],attrs={},el=proxy({id,children,firstChild:{style:{}},style:proxy({}),classList:proxy({contains:()=>false}),dataset:{},innerHTML:'',value:'',width:840,height:600,clientWidth:840,clientHeight:600,
 getContext:()=>ctx,getAttribute:k=>attrs[k],setAttribute:(k,v)=>attrs[k]=String(v),
 appendChild:o=>{children.push(o);return o},append:(...items)=>children.push(...items),add:v=>children.push(v),
 querySelector:find,querySelectorAll:()=>[],getBoundingClientRect:()=>({width:840,height:600,x:0,y:0,left:0,top:0})});
 return el
}
function find(id){if(!nodes.has(id))nodes.set(id,element(id));return nodes.get(id)}
function Stub(){return element('stub')}
const document=proxy({getElementById:find,querySelector:find,querySelectorAll:()=>[],createElementNS:()=>proxy({addEventListener:(k,f)=>{if(k==='load')queueMicrotask(f)}}),createElement:element,body:find('body'),head:find('head'),documentElement:find('html'),activeElement:find('body'),pointerLockElement:null,fullscreenElement:null});
const env={innerWidth:840,innerHeight:600,devicePixelRatio:1,document,navigator:{userAgent:'test'},location:{search,protocol:'file:'},addEventListener:listen||noop,removeEventListener:noop,cancelAnimationFrame:noop,requestAnimationFrame:noop,setInterval:noop,setTimeout:noop,clearTimeout:noop,performance:{now:()=>1000},screen:{},Image:Stub,Option:Stub,ResizeObserver:Stub,MutationObserver:Stub,Event:Stub,atob,btoa,TextDecoder,TextEncoder,URL,Blob,console};
env.window=env.self=env;vm.createContext(env);
const run=(s,f)=>vm.runInContext(s,env,{filename:f});
run('let seed=42;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);','seed');
for(const [,file] of read(page).matchAll(/<script src="([^"]+)"/g)){
 if(file==='local.js')run(read('packed.js'),'packed.js');
 run(read(file.split('?')[0]),file);
 if(file==='three.min.js')env.THREE.WebGLRenderer=function(){return proxy({domElement:find('c'),shadowMap:{},capabilities:{getMaxAnisotropy:()=>8},getDrawingBufferSize:v=>v.set(840,600),render:s=>s.updateMatrixWorld()})}
}
  return {run,env};
};
