// Surface stack study. Scene units are metres. Envelopes match this rig, not OEM drawings.
// +Y up the well, +X choke side, +Z toward the viewer. A section removes the +Z half.
function buildSurfaceStack(parent,{section=false,study=false}={}) {
  const T=THREE, TAU=Math.PI*2, bore=.255, radius=.18;
  const layers=[], movers=[], deform=[], inserts=[], hardware=new Map();
  const vector=(...v)=>new T.Vector3(...v);
  const group=(p,name,x=0,y=0,z=0)=>{
    const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;
  };
  const root=group(parent,'Surface BOP • component assembly');
  function level(name,y){
    const g=group(root,name,0,y);g.userData.level=layers.length;
    layers.push({g,y});return g;
  }

  // Small paint pits, faint rolling marks and fine metallic striations.
  // Use a separate deterministic generator so the rig's terrain seed is untouched.
  function finish(brushed){
    const size=256, data=new Uint8Array(size*size*4);
    let state=7567;
    const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    for(let j=0;j<size;j++){
      const line=brushed?rand()*23:3*Math.cos(j*TAU/64);
      for(let i=0;i<size;i++){
        const grain=rand(), v=235+line-(brushed?7:16)*grain-(grain<.012?48:0);
        const k=(j*size+i)*4;
        data[k]=data[k+1]=data[k+2]=Math.min(255,v);data[k+3]=255;
      }
    }
    const map=new T.DataTexture(data,size,size,T.RGBAFormat);
    map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,2);
    map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
    map.generateMipmaps=true;map.needsUpdate=true;
    return map;
  }
  const enamel=finish(false), grain=finish(true);
  function surface(name,color,metalness,roughness,map){
    const m=new T.MeshStandardMaterial({color,metalness,roughness});
    m.name=name;
    if(map){m.map=map;m.bumpMap=map;m.bumpScale=map===grain?.001:.003}
    return m;
  }
  const red=surface('Oxide red enamel',0xb6231d,.23,.47,enamel),
    dark=surface('Recesses',0x60201d,.29,.58,enamel),
    blue=surface('Blue enamel',0x165798,.25,.42,enamel),
    yellow=surface('Ochre enamel',0xf3ac17,.2,.47,enamel),
    steel=surface('Machined steel',0xb5bdc1,.61,.31,grain),
    iron=surface('Bonnet steel',0x424e58,.45,.51,enamel),
    nut=surface('Phosphated nuts',0x283038,.47,.49,grain),
    seal=surface('Elastomer',0x191c21,.04,.84),
    brass=surface('Couplings',0xc6974a,.52,.33,grain),
    cut=surface('Section faces',0xdbad77,.26,.55,grain);
  const pipeMat=surface('Drill pipe',0x748494,.56,.35,grain);
  const shapes=new Map();
  function cached(key,make){if(!shapes.has(key))shapes.set(key,make());return shapes.get(key)}
  function mesh(g,name,geo,m,x=0,y=0,z=0){
    const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.name=name;
    o.castShadow=o.receiveShadow=true;g.add(o);return o;
  }
  function cyl(g,name,m,r,len,x,y,z,axis='y',sides=32){
    const o=mesh(g,name,cached(['c',r,len,sides].join(),()=>new T.CylinderGeometry(r,r,len,sides)),m,x,y,z);
    if(axis==='x')o.rotation.z=-Math.PI/2;
    if(axis==='z')o.rotation.x=Math.PI/2;
    return o;
  }
  function box(g,name,m,w,h,d,x,y,z){
    return mesh(g,name,cached(['b',w,h,d].join(),()=>new T.BoxGeometry(w,h,d)),m,x,y,z);
  }
  function bead(g,m,r,t,x,y,z,axis='y'){
    const o=mesh(g,'Rolled rim',cached(['t',r,t].join(),()=>new T.TorusGeometry(r,t,8,48)),m,x,y,z);
    if(axis==='x')o.rotation.y=Math.PI/2;
    if(axis==='y')o.rotation.x=Math.PI/2;
    return o;
  }
  function line(g,m,r,pts){
    const curve=new T.CatmullRomCurve3(pts.map(p=>vector(...p)));
    mesh(g,'Hydraulic line',new T.TubeGeometry(curve,20,r,8,false),m);
  }
  // A closed radial profile gives the stack a continuous open bore.
  function turn(g,name,m,profile,axis='y',sliced=section){
    const ref=group(g,name);
    if(axis==='x')ref.rotation.z=-Math.PI/2;
    const pts=profile.map(p=>new T.Vector2(...p));
    const path=pts.concat(pts[0]);
    const lathe=new T.LatheGeometry(path,sliced?32:64,sliced?Math.PI/2:0,sliced?Math.PI:TAU);
    const o=mesh(ref,name,lathe,m);
    if(sliced)for(const sign of [-1,1]){
      const face=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(sign*p.x,p.y))));
      mesh(ref,'Section • '+name,face,m===seal?seal:cut);
    }
    return o;
  }
  function band(g,name,m,ri,ro,a,b,axis='y'){
    const d=Math.min(.012,(b-a)*.23,(ro-ri)*.23);
    return turn(g,name,m,[[ri,a],[ro-d,a],[ro,a+d],[ro,b-d],[ro-d,b],[ri,b]],axis);
  }
  // Fasteners are instanced per level. Washers, nuts and exposed studs remain distinct.
  function fastener(g,x,y,z,ax,size=1,dir=1){
    if(section&&z>.001)return;
    const part=(key,material,r,h,d,sides)=>{
      if(!hardware.has(g))hardware.set(g,new Map());
      const set=hardware.get(g);
      if(!set.has(key))set.set(key,{material,geo:new T.CylinderGeometry(r,r,h,sides),transforms:[]});
      const p=vector(x,y,z);p[ax]+=d*size*dir;
      const q=new T.Quaternion().setFromUnitVectors(vector(0,1,0),vector(+(ax==='x'),+(ax==='y'),+(ax==='z')));
      set.get(key).transforms.push(new T.Matrix4().compose(p,q,vector(size,size,size)));
    };
    part('Washer',steel,.053,.012,.006,16);
    part('Hex nut',nut,.046,.047,.0355,6);
    part('Stud end',steel,.026,.019,.068,12);
  }
  function flange(g,y,r=.65){
    band(g,'Lower flange',red,bore,r,y-.094,y-.006);
    band(g,'Joint line',nut,bore,r-.021,y-.006,y+.006);
    band(g,'Upper flange',red,bore,r,y+.006,y+.094);
    for(let i=0;i<16;i++){
      const a=TAU*(i+.5)/16,x=(r-.086)*Math.cos(a),z=(r-.086)*Math.sin(a);
      for(const s of [-1,1])fastener(g,x,y+.094*s,z,'y',1,s);
    }
  }
  function plate(g,label,y,z,w){
    if(section)return;
    const c=document.createElement('canvas');c.width=512;c.height=128;
    const ctx=c.getContext('2d');ctx.fillStyle='#161f28';ctx.fillRect(0,0,512,128);
    ctx.strokeStyle='#bfcbd1';ctx.lineWidth=6;ctx.strokeRect(5,5,502,118);
    ctx.fillStyle='#fff7de';ctx.font='bold 50px Arial';ctx.textAlign='center';ctx.fillText(label,256,82,424);
    for(const x of [24,488])for(const v of [24,104]){ctx.beginPath();ctx.arc(x,v,6,0,TAU);ctx.fill()}
    const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});
    mesh(g,label,new T.PlaneGeometry(w,w/4),mat,0,y,z);
  }

  const spool=level('Drilling spool',2.1);
  band(spool,'Lower adapter',red,bore,.62,-.39,-.27);
  if(section){
    for(const s of [-1,1])for(const h of [-1,1])
      box(spool,'Spool barrel',cut,.165,h<0?.155:.291,.19,s*.3375,h<0?-.1925:.2605,-.095);
  }else turn(spool,'Spool barrel',red,[[bore,-.27],[.5,-.27],[.42,-.21],[.42,.31],[.5,.396],[bore,.41]]);
  flange(spool,.5);
  for(const s of [-1,1]){
    const g=group(spool,s>0?'Choke outlet':'Kill outlet');g.scale.x=s;
    if(section){
      // Open channels. Keep the rear wall recessed behind the machined lips.
      for(const h of [-1,1]){
        box(g,'Outlet neck',cut,.21,.093,.137,.525,h*.1615,-.0685);
        box(g,'Outlet flange',cut,.074,.152,.16,.667,h*.191,-.08);
        box(g,'Port liner',steel,.449,.009,.055,.4795,h*.115,-.0275);
      }
      const channel=new T.CylinderGeometry(.115,.115,.449,32,1,true,Math.PI/2,Math.PI);
      const wall=iron.clone();wall.side=T.DoubleSide;
      mesh(g,'Side passage',channel,wall,.4795,0,0).rotation.z=-Math.PI/2;
    }else{
      band(g,'Outlet neck',dark,.115,.208,.374,.69,'x');
      band(g,'Outlet flange',red,.115,.267,.63,.704,'x');
    }
    for(let i=0;i<8;i++)fastener(g,.704,.216*Math.cos(i*TAU/8),.216*Math.sin(i*TAU/8),'x',.54);
  }
  if(study)for(let k=0;k<16;k++){
    const a=TAU*(k+.5)/16;
    fastener(spool,.536*Math.cos(a),-.27,.536*Math.sin(a),'y',.85);
  }
  plate(spool,'DRILLING SPOOL',0,.43,.63);

  function casting(g,points,depth,bevel,m,name){
    const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3});
    return mesh(g,name,geo,m,0,0,-depth/2);
  }
  function ramBlock(g,blind){
    // Extrude in plan so the two half-round packers cradle the string.
    function part(name,m,start,end,height,width,r){
      const path=new T.Shape();
      path.moveTo(start,-width);
      if(!blind){
        path.lineTo(start,-r);
        path.absarc(start,0,r,-Math.PI/2,Math.PI/2,false);
      }
      path.lineTo(start,width);path.lineTo(end,width);path.lineTo(end,-width);path.closePath();
      const geo=new T.ExtrudeGeometry(path,{depth:height,bevelEnabled:false,curveSegments:24});
      const o=mesh(g,name,geo,m,0,height/2,0);o.rotation.x=Math.PI/2;
    }
    if(blind){
      const upper=g.parent.scale.x>0;
      box(g,'Shear block',iron,.34,.37,.62,.42,0,0);
      const blade=new T.Shape();
      blade.moveTo(.27,-.29);blade.lineTo(-.226,-.29);
      if(upper)blade.lineTo(-.124,0);
      blade.lineTo(-.226,.29);blade.lineTo(.27,.29);blade.closePath();
      const edge=mesh(g,upper?'Upper V blade':'Lower straight blade',
        new T.ExtrudeGeometry(blade,{depth:.09,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),steel,0,upper?.106:-.006,0);
      edge.rotation.x=Math.PI/2;
      if(upper)box(g,'Blade packer',seal,.068,.022,.58,.112,.005,0);
      for(const z of [-.225,.225])cyl(g,'Blade fastener',nut,.031,.014,.195,upper?.115:-.115,z,'y',6);
    }else{
    part('Ram body',iron,.052,.59,.37,.32,radius+.016);
    // Front elastomer occupies the curved recess and the flat side lands.
    const face=new T.Shape();face.moveTo(0,-.32);
    if(!blind){face.lineTo(0,-radius);face.absarc(0,0,radius,-Math.PI/2,Math.PI/2,false)}
    face.lineTo(0,.32);face.lineTo(.054,.32);
    if(!blind){face.lineTo(.054,radius+.016);face.absarc(.054,0,radius+.016,Math.PI/2,-Math.PI/2,true)}
    face.lineTo(.054,-.32);face.closePath();
    const pack=mesh(g,'Front packer',new T.ExtrudeGeometry(face,{depth:.29,bevelEnabled:false,curveSegments:24}),seal,0,.145,0);
    pack.rotation.x=Math.PI/2;
    }
    box(g,'Top seal',seal,.12,.044,.62,.375,.204,0);
    cyl(g,'Ram shaft',steel,.093,1.38,1.26,0,0,'x');
    cyl(g,'Shaft shoulder',iron,.138,.11,.63,0,0,'x');
    cyl(g,'Operating piston',steel,.294,.18,1.93,0,0,'x');
    for(const offset of [-.052,.052])cyl(g,'Piston seal',seal,.30,.025,1.93+offset,0,0,'x');
  }
  function ram(label,y,blind){
    const g=level(label,y),paint=blind?yellow:blue;
    const lower=g.userData.level===1, middle=g.userData.level===2;
    if(!middle)band(g,'Lower hub',dark,bore,.421,-.606,-.445);
    if(!lower)band(g,'Upper hub',red,bore,.421,.445,.606);
    if(!section){
      const outline=[[-1.06,-.342],[-.78,-.36],[-.55,-.474],[.55,-.474],[.78,-.36],[1.06,-.342],[1.06,.342],[.78,.36],[.55,.474],[-.55,.474],[-.78,.36],[-1.06,.342]];
      casting(g,outline,1.01,.046,red,'Forged ram housing');
      // Rounded central boss and reinforced shoulders.
      band(g,'Bore boss',red,bore,.548,-.467,.467);
      plate(g,label.toUpperCase(),.04,.568,.91);
      for(const h of [-.326,.326])box(g,'Forging rib',dark,1.71,.038,.038,0,h,.564);
    }
    if(lower){
      // The two bottom functions share one continuous forging, including when exploded.
      if(section){
        for(const dir of [-1,1])box(g,'Double body web',cut,.85,.45,.51,dir*.68,.7,-.255);
      }else{
        casting(g,[[-1.048,.35],[1.048,.35],[1.048,1.05],[-1.048,1.05]],1.006,.039,red,'Common double ram body');
        for(const dir of [-1,1]){
          box(g,'Reinforcing rib',red,.095,.76,.096,dir*.752,.70,.548);
          for(const h of [.51,.89])cyl(g,'Plugged service port',nut,.064,.066,dir*.544,h,.569,'z',6);
        }
      }
    }else flange(g,.70);
    for(const s of [-1,1]){
      const side=group(g,s<0?'Left operator':'Right operator');side.scale.x=s;
      if(section){
        for(const h of [-1,1]){
          box(side,'Cut housing',cut,.849,.24,.51,.6795,h*.355,-.255);
          box(side,'Wear surface',steel,.849,.023,.51,.6795,h*.224,-.255);
        }
        box(side,'Ram cavity back',dark,.855,.47,.12,.682,0,-.43);
        const mover=group(side,'Ram, rod and piston',.30);mover.userData.movingRam=true;
        ramBlock(mover,blind);movers.push({mover,level:g.userData.level});
      }
      // Hinge lugs, end cover, packing gland, hydraulic barrel and mechanical lock.
      if(!section){
        box(side,'Bonnet joint',nut,.046,.813,1.1,1.114,0,0);
        casting(side,[[1.14,-.375],[1.31,-.375],[1.445,-.285],[1.445,.285],[1.31,.375],[1.14,.375 ]],.99,.034,red,'Bonnet');
        for(const z of [-.438,.438])for(const h of [-.271,0,.271])fastener(side,1.377,h,z,'x',1.12);
        for(const h of [-.242,.242])cyl(side,'Hinge lug',red,.094,.213,1.113,h,.547);
        cyl(side,'Bonnet hinge pin',steel,.053,.775,1.113,0,.547);
        cyl(side,'Hinge knuckle',iron,.097,.249,1.113,0,.547);
        for(const h of [-.41,.41])cyl(side,'Retaining cap',nut,.072,.04,1.113,h,.547);
      }else{
        band(side,'Bonnet seal housing',iron,.102,.41,1.104,1.466,'x');
        for(const x of [1.17,1.33])band(side,'Rod packing',seal,.093,.124,x,x+.04,'x');
      }
      band(side,'Cylinder head',iron,.30,.422,1.408,1.548,'x');
      band(side,'Hydraulic operating cylinder',red,.301,.36,1.548,2.524,'x');
      band(side,'Function band',paint,.359,.366,1.824,2.083,'x');
      for(const x of [1.584,2.447])band(side,'Retaining band',nut,.35,.372,x,x+.043,'x');
      band(side,'End cover',iron,.106,.411,2.524,2.673,'x');
      for(let i=0;i<10;i++){
        const a=TAU*(i+.5)/10;
        fastener(side,2.673,.357*Math.cos(a),.357*Math.sin(a),'x',.78);
      }
      band(side,'Lock sleeve',paint,.079,.194,2.673,2.81,'x');
      cyl(side,'Lock screw',steel,.077,.492,2.91,0,0,'x');
      for(let i=0;i<10;i++)cyl(side,'Lock screw thread',nut,.081,.009,2.844+i*.024,0,0,'x',16);
      cyl(side,'Lock hub',iron,.115,.14,3.14,0,0,'x',12);
      cyl(side,'Spindle nut',steel,.071,.051,3.234,0,0,'x',6);
      bead(side,iron,.37,.037,3.162,0,0,'x');
      for(let k=0;k<5;k++){
        const a=TAU*k/5;
        const spoke=cyl(side,'Lock handwheel spoke',red,.023,.28,3.162,.226*Math.cos(a),.226*Math.sin(a),'y',10);
        spoke.rotation.x=a;
      }
      if(!section){
        for(const [i,x] of [1.655,2.352].entries()){
          cyl(side,'Hydraulic port',iron,.075,.105,x,.384,0,'y',12);
          cyl(side,'Union',brass,.054,.09,x,.463,0,'y',6);
          const z=i?-.458:-.37;
          line(side,seal,.029,[[x,.502,0],[x,.559,-.09],[x,.532,z],[1.62,.48,z],[1.305,.424,z],[.87,.242,-.639]]);
          cyl(side,'Hose ferrule',steel,.038,.088,x,.531,-.111,'z',12);
          cyl(side,'Manifold fitting',brass,.049,.158,.87,.24,-.57,'z',6);
        }
        for(const k of (lower?[]:[-1,1])){
          const lug=bead(side,red,.094,.037,.824,.479,k*.294,'z');
          lug.name='Lifting eye';box(side,'Eye foot',red,.22,.092,.098,.824,.42,k*.294);
        }
      }
    }
  }
  ram('Lower pipe ram',3.3,false);
  ram('Upper pipe ram',4.7,false);
  ram('Blind shear ram',6.1,true);
  const ann=level('Annular preventer',6.8);
  band(ann,'Annular base',red,bore,.55,.094,.236);
  turn(ann,'Lower housing',red,[[bore,.212],[.57,.212],[.81,.295],[.91,.412],[.91,1.175],[.768,1.175],[.768,.42],[bore,.42]]);
  band(ann,'Body shoulder',red,.768,.946,1.102,1.206);
  band(ann,'Cover seal',seal,.758,.93,1.206,1.221);
  turn(ann,'Bolted head',red,[[.755,1.221],[.946,1.221],[.946,1.345],[.889,1.38],[.824,1.468],[.72,1.562],[.59,1.645],[.486,1.675],[.448,1.805],[bore,1.805],[bore,1.554],[.444,1.523],[.58,1.46],[.691,1.36]]);
  band(ann,'Outlet flange',red,bore,.656,1.804,1.93);
  for(let k=0;k<20;k++){
    const a=TAU*(k+.5)/20;
    fastener(ann,.877*Math.cos(a),1.372,.877*Math.sin(a),'y',.88);
  }
  if(study)for(let k=0;k<16;k++){
    const a=TAU*(k+.5)/16;
    fastener(ann,.566*Math.cos(a),1.93,.566*Math.sin(a),'y',.95);
  }
  if(!section){
    plate(ann,'ANNULAR',.824,.929,.78);
    for(const h of [.47,1.056])bead(ann,dark,.908,.014,0,h,0);
    for(let i=0;i<16;i++){
      const a=TAU*i/16;
      cyl(ann,'Radial cover fastener',nut,.036,.06,.939*Math.sin(a),1.266,.939*Math.cos(a),'z',6).rotation.y=a;
    }
    for(const s of [-1,1]){
      bead(ann,red,.104,.04,s*.622,1.648,0,'z');
      for(const h of [.604,1.017]){
        cyl(ann,'Control boss',red,.115,.18,s*.953,h,0,'x');
        cyl(ann,'Hex coupling',brass,.084,.084,s*1.071,h,0,'x',6);
        cyl(ann,'Plug',iron,.059,.046,s*1.136,h,0,'x',8);
      }
    }
  }else{
    // Distinguish the hydraulic travel space from the cut faces of the housing.
    const chambers=[];
    for(const s of [-1,1]){
      chambers.push([box(ann,'Opening chamber',blue,.089,1,.012,s*.718,.745,-.012),
                     box(ann,'Closing chamber',dark,.414,1,.012,s*.55,.537,-.012)]);
    }
    ann.userData.chambers=chambers;
    band(ann,'Inner guide',iron,bore,.338,.42,.864);
    const piston=group(ann,'Annular operating piston');
    turn(piston,'Piston',steel,[[.34,.456],[.757,.456],[.757,.646],[.67,.66],[.672,.898],[.379,.898],[.341,.8]]);
    band(piston,'Outer piston seal',seal,.748,.768,.532,.588);
    band(ann,'Opening chamber land',iron,.674,.767,.843,.903);
    piston.traverse(o=>{if(o.name==='Section • Piston')o.material=steel});
    movers.push({mover:piston,level:4});
    const packing=group(ann,'Reinforced rubber packing');
    turn(packing,'Packing unit',seal,[[bore,.899],[.68,.899],[.744,1.024],[.75,1.192],[.687,1.337],[.57,1.437],[.431,1.501],[bore,1.53]]);
    packing.traverse(o=>{if(o.isMesh)deform.push({geo:o.geometry,rest:o.geometry.attributes.position.array.slice()})});
    for(let k=0;k<=12;k++){
      const a=Math.PI*k/12;
      const shoe=group(ann,'Steel reinforcement');shoe.rotation.y=a+Math.PI/2;
      const blade=group(shoe,'Insert',0,0,.448);inserts.push(blade);
      box(blade,'Steel finger',steel,.039,.289,.048,0,1.212,0);
      box(blade,'Upper shoe',steel,.068,.041,.284,0,1.37,0);
      box(blade,'Lower shoe',steel,.068,.041,.284,0,1.05,0);
    }
    band(ann,'Wear ring',iron,bore,.43,1.526,1.554);
  }
  for(const [g,set] of hardware)for(const [name,{material,geo,transforms}] of set){
    const batch=new T.InstancedMesh(geo,material,transforms.length);batch.name=name;
    transforms.forEach((m,i)=>batch.setMatrixAt(i,m));batch.castShadow=batch.receiveShadow=true;g.add(batch);
  }
  let string;
  if(study){
    string=band(root,'Drill pipe',pipeMat,.136,radius,-4.68,4.68).parent;
    string.position.y=5.205;
  }
  function pose(index=0,fraction=0,gap=0){
    const travel=Math.max(0,Math.min(1,fraction));
    const squeeze=index===4?travel:0;
    if(string){string.visible=index!==3;string.scale.y=(7.41+gap*3)/9.36}
    layers.forEach(({g,y},i)=>g.position.y=y+[-1.5,-.5,-.5,.5,1.5][i]*gap);
    movers.forEach(({mover,level})=>{
      if(level===4)mover.position.y=.133*squeeze;
      else mover.position.x=(level===3?.47:.30)*(1-(index===level?travel:0));
    });
    for(const [top,bottom] of ann.userData.chambers||[]){
      top.scale.y=.193-.133*squeeze;top.position.y=.843-top.scale.y/2;
      bottom.scale.y=.036+.133*squeeze;bottom.position.y=.42+bottom.scale.y/2;
    }
    inserts.forEach(o=>{o.position.z=.448-.073*squeeze;o.position.y=.036*squeeze});
    for(const {geo,rest} of deform){
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const j=i*3, x=rest[j], y=rest[j+1], z=rest[j+2],r=Math.hypot(x,z);
        const scale=1-(bore-radius)*squeeze*Math.max(0,(.75-r)/(.75-bore))/r;
        p.setXYZ(i,x*scale,y+.133*squeeze*Math.max(0,(1.53-y)/.631),z*scale);
      }
      p.needsUpdate=true;geo.computeVertexNormals();
    }
  }
  // Plan mode isolates the opposing blocks without cutting their semicircular faces.
  function jaws(index){
    for(const {g} of layers){
      g.visible=index===null||g.userData.level===index;
      g.traverse(o=>{
        if(!o.isMesh)return;
        let owner=o.parent;
        while(owner!==g && !owner.userData.movingRam)owner=owner.parent;
        o.visible=index===null||!!owner.userData.movingRam;
      });
    }
  }
  pose();
  return {root,layers,pose,string,jaws};
}
