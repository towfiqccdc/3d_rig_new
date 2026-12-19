const assert=require('node:assert/strict');
const handlers=[];
const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts','index.html',
 (event,fn)=>{if(event==='keydown')handlers.push(fn)});
setImmediate(()=>{
 run(`
 scene.updateMatrixWorld(true); WK.enter();
 function approach(x,y,z,yaw,jump){
  Object.assign(WK.S,{x,y,z,yaw,locked:true,grounded:true,vx:0,vy:0,vz:0,jumpT:jump?.15:0,peak:y,tread:false,coy:0,hudT:100});
  WK.keys.KeyW=WK.keys.ShiftLeft=true;
  for(let i=0;i<60;i++)WK.step(.02);
  return [WK.S.x,WK.S.y,WK.S.z];
 }`);
 for(const jump of [false,true]){
  const v=run('approach(0,FH,8,Math.PI,'+jump+')');
  const g=run('approach(-9.7,FH,5.2,Math.PI/2,'+jump+')');
  console.log({v,g});
  assert(v[2]>8.5&&v[2]<9.2);
  assert(g[0]>-10.95&&g[0]<-10&&!run('WK.S.slide'));
 }
 for(const fn of handlers)fn({code:'KeyF',key:'f',target:{tagName:'BODY'},preventDefault(){},stopPropagation(){}});
 assert(run('WK.S.slide && !slideChain.visible'));
 run('for(let i=0;i<350;i++)WK.step(.02)');
 assert(run('!WK.S.slide && slideChain.visible && WK.S.x < -24 && WK.S.y < 1'));
 const back=run('approach(-26,.55,5.2,-Math.PI/2,true)');
 const under=run('approach(-17,0,3,Math.PI,false)');
 const eye=run('reg.mudeye[0].getWorldPosition(new THREE.Vector3()).toArray()');
 console.log({back,under,eye});
 assert(back[0]<-24 && back[1]<1);
 assert(under[2]>6.3);
 assert(Math.abs(eye[0]-26.98)<.01&&Math.abs(eye[2]+24.7)<.01);
 assert(run('reg.floor[0].children[0].material[2].bumpMap.isCanvasTexture'));
 const approachEye=run('approach(25.7,2.64,-24.7,-Math.PI/2,false)');
 console.log({approachEye});
 assert(approachEye[0]>26.15&&approachEye[0]<26.75);
 run('approach(-9.7,FH,5.2,Math.PI/2,false)');
 for(const fn of handlers)fn({code:'KeyF',key:'f',target:{tagName:'BODY'},preventDefault(){},stopPropagation(){}});
 assert(run('WK.S.slide && !slideChain.visible'));
 run("H2S.start({src:'floor'})");
 assert(run('slideChain.visible && !WK.S.slide'));
 console.log('Deck access passed');
});
