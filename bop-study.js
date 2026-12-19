// Independent study scene. No live rig or well-control commands are sent.
(() => {
  const $=id=>document.getElementById(id), canvas=$('model'), frame=$('studio');
  const T=THREE;
  let renderer;
  try { renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true}); }
  catch(e){ $('issue').hidden=false;return; }
  const hex=T.Color.prototype.setHex;
  T.Color.prototype.setHex=function(value){hex.call(this,value);return this.convertSRGBToLinear()};
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-5,5,5,-5,.1,85);
  scene.add(new T.HemisphereLight(0xf7fbff,0x9e9083,.88));
  function lamp(color,intensity,x,y,z){
    const l=new T.DirectionalLight(color,intensity);
    l.position.set(x,y,z);scene.add(l);
  }
  lamp(0xfff3e6,1.52,-5,8,5);lamp(0xd1e1ff,.68,6,2,4);lamp(0xffffff,1.67,3,5,-5);
  const exterior=buildSurfaceStack(scene,{study:true});
  const cross=buildSurfaceStack(scene,{section:true,study:true});
  const titles=['Drilling spool','Pipe ram','Pipe ram','Blind shear ram','Annular'];
  const descriptions=[
    'The spool has a through bore and side connections. It has no closing element. Typical kill circulation pumps down the drillstring. The kill inlet shown here is an alternate path.',
    'Two U-type pipe ram sets share one body. Each pair closes independently around matching pipe OD, leaving the pipe bore open.',
    '',
    'This illustration assumes a compatible drillpipe body within verified shear capability. It excludes tool joints, collars and bottom-hole tools. Reopening leaves the pipe cut until Reset.',
    'Closing pressure below the piston lifts it and squeezes the reinforced packing around the pipe. Opening pressure retracts the piston. The pipe bore stays open.'
  ];
  const double=new T.Group();scene.add(double);
  const pair=[1,-1].map(sign=>{
    const model=createRamStudy(double,sign);
    model.root.position.y=sign*.8;
    model.root.name=sign===1?'Upper pipe ram':'Lower pipe ram';
    model.root.userData.level=sign===1?2:1;
    return model;
  });
  // Separate hollow segments allow a permanent break without capping the pipe lumen.
  const demo=new T.Group();scene.add(demo);
  const pipeMat=cross.string.children[0].material;
  const pipes=[1,-1].map(sign=>{
    const profile=[[.136,0],[.18,0],[.18,.29],[.18,1],[.136,1],[.136,.29],[.136,0]].map(p=>new T.Vector2(...p));
    const mesh=new T.Mesh(new T.LatheGeometry(profile,64),pipeMat);
    mesh.name=sign===1?'Upper drillpipe':'Lower drillpipe';demo.add(mesh);
    mesh.userData.rest=mesh.geometry.attributes.position.array.slice();
    return mesh;
  });
  const flow=new T.Group();demo.add(flow);
  const mud=new T.MeshBasicMaterial({color:0xff920d}), inlet=new T.MeshBasicMaterial({color:0x04849a});
  const arrow=new T.ConeGeometry(.032,.074,12),trail=new T.CylinderGeometry(.011,.006,.079,10);
  for(let j=0;j<24;j++){
    const dot=new T.Mesh(arrow,mud);dot.name='Drilling mud';flow.add(dot);
    const tail=new T.Mesh(trail,mud);tail.position.y=-.073;tail.name=dot.name;dot.add(tail);
  }
  const views={section:'Operation',explode:'Exploded',faces:'Ram faces',flow:'Hydraulics',service:'Bonnet',lock:'Lock',space:'Clearance',inspect:'Inspection'};
  const inspection={
    'Control hose':'Trace each hose and look for abrasion or kinking.',
    'Hose union':'Locate each connection and look for damage or leakage.',
    'Hex nut':'Compare fastener patterns for missing or damaged nuts.',
    'Manual handwheel':'Look for obstructions. Wheel position alone cannot confirm a seal.',
    'Bonnet':'Trace the joint and consider the space needed for access.',
    'Lifting lug':'Visual appearance alone cannot establish lifting capacity.'
  };
  const routes=['Through bore','Choke outlet','Kill inlet'];
  const names=[
    ['Lower adapter','Spool barrel','Choke outlet','Kill outlet','Upper flange'],
    ['Ram block','Face packer','Top seal','Piston rod','Operating piston','Shared body'],
    [],
    ['Upper V blade','Lower straight blade','Blade packer','Shear block','Ram shaft','Operating piston'],
    ['Bolted head','Packing unit','Steel finger','Piston','Closing chamber','Opening chamber','Inner guide']
  ];
  let selected=-1,section=false,yaw=.39,tilt=.17,zoom=1,offset=0,playing=0,plan=false;
  let mode='section',level=0,route=0,broken=false,direction=1;
  let phase=0,breakGap=0,stackCamera;
  const strokes=[0,0], auxiliary={};
  const expanded=new Map();
  const press=(b,val)=>b.setAttribute('aria-pressed',val);
  function button(parent,label,click){
    const b=document.createElement('button');b.textContent=label;b.onclick=click;
    $(parent).appendChild(b);return b;
  }
  for(const i of [4,3,1,0]){
    const b=button('levels',titles[i],()=>choose(i));
    b.innerHTML='<span>0'+$('levels').children.length+'</span>'+titles[i];
  }
  const sep=()=>selected<0?Number($('gap').value)*.006:0;
  const operation=()=>['section','flow','faces'].includes(mode);
  const progress=()=>operation()?strokes[level]:auxiliary[mode]||0;
  function spread(o,axis,d){
    if(!expanded.has(o))expanded.set(o,o.position.clone());
    o.position[axis]=expanded.get(o)[axis]+d;
  }
  function explode(t){
    expanded.forEach((p,o)=>o.position.copy(p));
    if(!t||selected===1)return;
    const layer=cross.layers[selected].g;
    for(const o of layer.children){
      if(selected===4){
        const lift={'Annular base':-.35,'Lower housing':-.15,'Annular operating piston':.42,
          'Reinforced rubber packing':.8,'Steel reinforcement':.8,'Wear ring':1,'Bolted head':1.36,
          'Outlet flange':1.68,'Body shoulder':1.05,'Cover seal':1.19};
        spread(o,'y',t*(lift[o.name]??(o.isInstancedMesh?1.7:0)));
      }else if(selected===0){
        if(o.name.endsWith('outlet')){
          spread(o,'x',t*o.scale.x*.4);
          for(const part of o.children)if(part.name==='Outlet flange'||part.isInstancedMesh)spread(part,'x',t*.18);
        }else spread(o,'y',t*(o.name==='Lower adapter'?-.31:o.name==='Spool barrel'?0:.35));
      }else if(o.name.endsWith('operator')){
        for(const part of o.children){
          if(['Cut housing','Wear surface','Ram cavity back'].includes(part.name))continue;
          const d=part.userData.movingRam?.4:part.name.includes('packing')||part.name.includes('Bonnet')?1.45:2;
          spread(part,'x',d*t);
          if(part.userData.movingRam)for(const blade of part.children){
            if(/blade|Blade/.test(blade.name))spread(blade,'y',o.scale.x*t*.57);
          }
        }
      }
    }
  }
  function processView(mid){
    const t=strokes[level],pipe=selected===1,shear=selected===3,spool=selected===0;
    const stackCut=selected<0&&broken;
    const span=stackCut?4.65+sep()*2:pipe?2.14:spool?.79:selected===4?1.32:1.06;
    const cut=stackCut||shear&&broken, radius=pipe?.151:.18;
    demo.position.y=stackCut?6.1+.5*sep():mid;demo.visible=stackCut||selected>=0&&operation();
    pipes.forEach((mesh,i)=>{
      const sign=i?-1:1, gap=cut?breakGap:0;
      mesh.scale.set(radius/.18,sign*(span-gap-(stackCut&&!i?1.72+sep():0)),radius/.18);
      mesh.position.y=sign*gap;
      const p=mesh.geometry.attributes.position,rest=mesh.userData.rest;
      const crush=shear||stackCut?(cut?1:Math.max(0,(t-.24)/.45)):0;
      for(let j=0;j<p.count;j++){
        if(rest[j*3+1]===0)p.setX(j,rest[j*3]*(1-.82*crush)+(i?.12:0)*crush);
      }
      p.needsUpdate=true;mesh.geometry.computeVertexNormals();
    });
    const sealed=!spool&&(pipe?Math.max(...strokes):t)>=1;
    flow.visible=section&&!sealed&&!plan&&!stackCut;
    flow.children.forEach((dot,j)=>{
      const side=j%2?1:-1,u=(Math.floor(j/2)/12+phase)%1;
      dot.children[0].material=dot.material=spool&&route===2?inlet:mud;
      dot.scale.y=spool?.72:pipe?1.6:1;
      dot.rotation.z=0;
      dot.position.set(side*(pipe?.231:.217),span*(2*u-1),.083);
      if(spool&&route){
        const dir=route===1?1:-1,f=dir===1?u:1-u;
        dot.position.set(dir*(.217+Math.max(0,2*f-1)*.69),Math.min(0,2*f-1)*.78,.07);
        dot.rotation.z=f>.5?-Math.PI/2:dir===1?0:Math.PI;
        dot.visible=side===1;
      }else dot.visible=true;
    });
    $('percent').textContent=Math.round(progress()*100)+'%';
    $('state').textContent=!operation()?views[mode]:spool?routes[route]:shear?
      (sealed?'Bore sealed':cut?'Pipe severed':t>.24?'Shearing':'Pipe intact'):
      (t===1?'Annulus sealed':t===0?'Open':'Travelling');
    $('detail').textContent=!operation()?({inspect:inspection[$('pick').textContent]||'Select an inspection point below. Visual inspection cannot establish pressure integrity.',space:'Compare side access with the bonnets together and extended. Additional tooling and personnel space are outside this illustration.',explode:'Separated parts for identification only.',service:'Illustrative bonnet and block movement. Not a service procedure.',lock:'Illustrative lock movement with the selected blocks closed.'})[mode]:
      spool?['Amber arrows show drilling mud rising in the annulus.','Amber arrows show returns leaving through the choke side.','Teal arrows show a possible inlet path via the kill line.'][route]:
      (sealed?'Annular returns stopped. ':'Amber arrows show annular returns. ')+
      (shear?'The upper V and lower straight blades cut first. The lower end folds aside before the blade packer seals.':
      pipe?'Upper '+Math.round(strokes[0]*100)+'% / Lower '+Math.round(strokes[1]*100)+'%.'+(mode==='flow'?' Red shows hydraulic supply and blue shows return.':''):'The packing seals against the pipe exterior.');
  }
  function render(){
    const w=frame.clientWidth,h=frame.clientHeight;if(!w||!h)return;
    const pipe=selected===1,stack=selected<0,split=mode==='explode'?progress():0;
    exterior.root.visible=!section&&!pipe;cross.root.visible=section&&!pipe;double.visible=pipe;
    const active=section?cross:exterior;
    explode(0);expanded.clear();
    active.pose(selected,strokes[0],sep());active.string.visible=stack&&!broken;
    for(const [i,{g}] of active.layers.entries())g.visible=stack||i===selected;
    explode(split);
    if(pipe)pair.forEach((model,i)=>{
      const action=operation()?strokes[i]:progress();
      const view=!section||mode==='inspect'?'outside':mode==='space'?'service':mode==='lock'&&i!==level?'section':mode;
      model.pose(view,mode==='space'?action*.59:mode==='lock'&&i!==level?strokes[i]:action,0,direction);
      model.pipe.visible=false;
    });
    const mid=stack?5.22:pipe?0:active.layers[selected].y+[.08,0,0,0,1][selected];
    processView(mid);
    const target=new T.Vector3(0,mid+offset+(selected===4?.64*split:0),0);
    const width=pipe?(mode==='faces'?3:['service','space'].includes(mode)?11:8.8+8*split):
      selected===0?2.3+1.1*split:selected===4?2.85:plan?3:7.85+4*split;
    const height=stack?8.65+sep()*3:pipe?4.65:plan?1.8:selected===0?2.1:
      selected===4?2.95+1.62*split:2.75;
    const hh=Math.max(height*h/Math.max(h*.62,h-108),width*h/w)/(2*zoom),hw=hh*w/h;
    Object.assign(camera,{left:-hw,right:hw,top:hh,bottom:-hh});
    camera.position.set(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt)).multiplyScalar(28).add(target);
    camera.lookAt(target);camera.updateProjectionMatrix();renderer.render(scene,camera);
  }
  const highlights=[];
  function clear(){
    for(const [o,m] of highlights){o.material.dispose();o.material=m}
    highlights.length=0;$('pick').hidden=true;$('pick').textContent='';
  }
  function identify(name,object){
    clear();
    const root=selected===1?double:section?cross.root:exterior.root;
    function mark(o){
      if(!o.isMesh||!o.material.emissive)return;
      highlights.push([o,o.material]);o.material=o.material.clone();o.material.emissive.setHex(0xd97900);
    }
    if(object)mark(object);
    else root.traverse(o=>{if(o.name===name||o.name.endsWith(' '+name)){
      if(o.isMesh)mark(o);else if(name.endsWith('outlet'))o.traverse(mark);
    }});
    $('pick').hidden=false;$('pick').textContent=name;render();
  }
  function stop(){cancelAnimationFrame(playing);playing=0;$('play').textContent='Play'}
  function sync(){
    $('travel').value=progress()*100;
    $('action').textContent=operation()?(selected===0?'Flow animation':'Closing travel'):views[mode]+' travel';
    const outside=!section||['inspect','space','service'].includes(mode)||mode==='explode'&&selected===1;
    press($('inside'),!outside);press($('outside'),outside);
    for(const b of $('views').children)press(b,b.dataset.view===mode&&section);
    for(const [i,b] of Array.from($('options').children).entries())press(b,i===(selected===1?level:route));
    render();
  }
  function view(key,cut=true){
    stop();clear();mode=key;section=cut;plan=key==='faces'&&selected===3;
    cross.jaws(plan?3:null);
    $('travel').hidden=$('play').hidden=key==='inspect';
    $('parts').replaceChildren();
    for(const name of key==='inspect'?Object.keys(inspection):names[selected]||[])button('parts',name,()=>{
      if(mode!=='inspect'&&(!section||!operation()||mode==='faces'))view('section');
      identify(name);
    });
    zoom=1;offset=0;yaw=cut?key==='explode'?.24:0:.39;
    tilt=plan?1.55:key==='faces'?.67:cut?key==='explode'?.18:.045:.17;
    sync();
  }
  function choose(i,cut=i>=0){
    if(selected<0&&i>=0)stackCamera={yaw,tilt,zoom,offset,section};
    selected=i;level=route=0;strokes.fill(0);direction=1;
    Object.assign(auxiliary,{explode:1,lock:0,service:0});
    $('back').hidden=$('actuation').hidden=i<0;$('overview').hidden=i>=0;
    $('heading').textContent=titles[i]||'Surface stack';
    $('caption').textContent=i<0?'Assembly study':i===1?'Double body / U-type':'Component study';
    $('description').textContent=descriptions[i]||'';
    for(const id of ['views','options','parts'])$(id).replaceChildren();
    const options=i===1?['Upper level','Lower level']:i===0?routes:[];
    options.forEach((label,j)=>button('options',label,()=>{
      stop();clear();if(i===1)level=j;else route=j;
      if(!section||i===0)view('section');else sync();
    }));
    for(const [key,label] of Object.entries(views)){
      if(i!==1&&!['section','explode'].includes(key)&&!(i===3&&key==='faces'))continue;
      button('views',label,()=>view(key)).dataset.view=key;
    }
    $('panel').scrollTop=0;view('section',cut);
    if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      canvas.animate([{opacity:.18,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:360,easing:'ease-out'});
    }
  }
  $('back').onclick=()=>{
    choose(-1,stackCamera.section);
    ({yaw,tilt,zoom,offset}=stackCamera);render();
  };
  $('inside').onclick=()=>view('section');
  $('outside').onclick=()=>view('section',false);
  $('reset').onclick=()=>{
    broken=false;breakGap=phase=0;$('gap').value=0;$('spacing').textContent='Assembled';choose(selected,selected>=0&&section);
  };
  $('gap').oninput=()=>{$('spacing').textContent=sep()?'Separated':'Assembled';render()};
  function travel(t){
    if(operation()){
      phase=(phase+3*Math.abs(t-strokes[level]))%1;
      strokes[level]=t;
      if(selected===3&&t>=.66){
        broken=true;
        const f=Math.min(1,(t-.66)/.19);
        breakGap=Math.max(breakGap,.035+.255*f*f*(3-2*f));
      }
    }else auxiliary[mode]=t;
    sync();
  }
  $('travel').oninput=()=>{
    const t=Number($('travel').value)/100;
    stop();if(!section)view('section');
    direction=t>=progress()?1:-1;travel(t);
  };
  $('play').onclick=()=>{
    if(playing){stop();return}
    if(!section)view('section');
    if(progress()===1||progress()===0)direction=progress()===1?-1:1;
    if(selected===0&&operation()){direction=1;if(progress()===1)travel(0)}
    const start=performance.now(),from=progress(),to=direction>0?1:0;
    $('play').textContent='Pause';
    function tick(now){
      const f=Math.min(1,(now-start)/(Math.max(.12,Math.abs(to-from))*4800));
      const eased=selected===0&&operation()?f:f*f*(3-2*f);
      let t=from+(to-from)*eased;
      if(selected===3&&operation()&&direction>0&&from<.62&&t>.62&&t<.8)
        t=.62+.18*(.5+.5*Math.tanh((t-.71)*23));
      travel(f===1?to:t);
      if(f<1)playing=requestAnimationFrame(tick);else stop();
    }
    playing=requestAnimationFrame(tick);
  };
  function scale(f){zoom=Math.min(6,Math.max(.38,zoom*f));render()}
  $('minus').onclick=()=>scale(.8);$('plus').onclick=()=>scale(1.25);
  canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.0012))};
  const points=new Map();
  let canPick=false,origin;
  const distance=()=>{const [a,b]=[...points.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e);
    origin=e;canPick=points.size===1;
  };
  canvas.onpointermove=e=>{
    const p=points.get(e.pointerId);if(!p)return;
    if(points.size>1){const d=distance();points.set(e.pointerId,e);if(d>0)scale(distance()/d);return}
    if(Math.hypot(e.x-origin.x,e.y-origin.y)>4)canPick=false;
    points.set(e.pointerId,e);
    if(plan)return;
    if(e.shiftKey)offset+=(e.y-p.y)*(camera.top-camera.bottom)/canvas.clientHeight;
    else{
      yaw+=(p.x-e.x)*.008;
      tilt=Math.max(-1.50,Math.min(1.50,tilt+(e.y-p.y)*.008));
    }
    clear();render();
  };
  canvas.onpointercancel=e=>{points.delete(e.pointerId);canPick=false};
  canvas.onpointerup=e=>{
    points.delete(e.pointerId);if(!canPick)return;
    const r=canvas.getBoundingClientRect(),ray=new T.Raycaster();
    ray.setFromCamera({x:(e.x-r.left)/r.width*2-1,y:1-(e.y-r.top)/r.height*2},camera);
    const hit=ray.intersectObject(scene,true).find(h=>{for(let o=h.object;o;o=o.parent)if(!o.visible)return false;return true});
    if(!hit){clear();render();return}
    if(hit){
      let g=hit.object;
      while(g&&g.userData.level===undefined)g=g.parent;
      if(selected<0&&g)choose(g.userData.level===2?1:g.userData.level);
      else identify((g?g.name+' / ':'')+hit.object.name,hit.object);
    }
  };
  function resize(){renderer.setSize(frame.clientWidth,frame.clientHeight,false);render()}
  new ResizeObserver(resize).observe(frame);resize();choose(-1);
})();
