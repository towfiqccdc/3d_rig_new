// World-space inspection angles. Offset the focal point where the report
// includes surrounding equipment, e.g. the full length of a pipe rack.
window.huntComparison=function(id,model,host){
 const angles={
  wind:[.4,.15,-1.65],contacts:[2.6,.3,-.35],muster:[-2,2,-4],
  fireMissing:[0,.69,-1.65,0,.24,0],tag:[-.22,.21,-.78],
  mixed:[.34,.55,2.6,-.4,0,0],cylinder:[-.35,.46,2.42],cable:[1.4,1.65,.55],
  grinder:[1,.44,-.4],chemical:[1.6,1.7,1.85],label:[.28,.45,1.56],
  diesel:[1.8,1,1.5],openFuel:[.64,1.1,1.53],genAccess:[1.3,1.1,3.1],
  panel:[.7,.29,2.25,0,0,-.25],drive:[.45,.55,2.64],gauge:[.015,.02,.37],
  sling:[.7,1.85,1],rail:[2.25,.64,.4],eye:[-2.17,.94,.82,.36,.18,0],
  shaker:[.05,.34,.42],oil:[-1.25,2,.85],wire:[-.36,.04,.43],
  chain:[.2,1.07,-3.7],hidden:[.17,.51,-1.9],stairs:[-1.95,.51,.39],
  srl:[.33,.12,-1.31],rack:[2.45,1.32,-1.82,0,0,-4.1],
  cut:[.27,1.9,.65],pad:[-1.6,.81,-.65]
 };
 const [x,y,z,dx=0,dy=0,dz=0]=angles[id];
 const T=THREE,focus=model.box.getCenter(new T.Vector3()).add(new T.Vector3(dx,dy,dz));
 const offset=new T.Vector3(x,y,z);
 const lens=new T.PerspectiveCamera(51,cvAspect(),.015,1500);
 function cvAspect(){return renderer.domElement.width/renderer.domElement.height}
 let turn=0;
 function draw(){
  const cv=renderer.domElement;
  lens.position.copy(offset).applyAxisAngle(new T.Vector3(0,1,0),turn).add(focus);
  lens.lookAt(focus);
  const capture=canvas=>{
   renderer.shadowMap.needsUpdate=true;
   renderer.render(scene,lens);
   const side=Math.min(cv.width,cv.height);
   canvas.getContext('2d').drawImage(cv,(cv.width-side)/2,(cv.height-side)/2,side,side,0,0,480,480);
  };
  try{
   model.set(true);
   capture(host.querySelector('.before'));
   if(model.corrected)model.corrected(true);else model.set(false);
   capture(host.querySelector('.after'));
  }finally{
   model.corrected?.(false);model.set(false);
   renderer.shadowMap.needsUpdate=true;
   renderer.render(scene,camera)
  }
 }
 host.innerHTML=(id==='chain'?'<p>The comparison shows all three chains from workbook item 026-002. Normal Walk uses one.</p>':'')+'<div class="pair">'+['Hunt condition','Restored condition'].map((label,i)=>
  '<figure><canvas width="480" height="480" class="'+(i?'after':'before')+'" aria-label="'+label+'"></canvas><figcaption>'+label+'</figcaption></figure>').join('')+'</div>'+
  '<div class="angles"><button>↶ Left</button><button>Reset angle</button><button>Right ↷</button></div>';
 host.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{turn=i===1?0:turn+(i-1)*Math.PI/6;draw()});
 draw()
};
