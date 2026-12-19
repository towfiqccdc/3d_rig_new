// Single U-type ram study. Local teaching scale. X = actuator, Y = wellbore.
function createRamStudy(scene,level=0) {
  const T=THREE, pi=Math.PI, tau=2*pi, v=(...a)=>new T.Vector3(...a);
  const parts=[], sides=[], fasteners=[], shared=new Map();
  const clamp=x=>Math.max(0,Math.min(1,x));
  const group=(p,name,x=0,y=0,z=0)=>{
    const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;
  };
  const root=group(scene,'Single ram'), body=group(root,'Body'), shell=group(body,'Enclosure'),
        section=group(body,'Body section'), detail=group(body,'Body details');
  function texture(brushed){
    const w=256, data=new Uint8Array(w*w*4);
    let seed=74321;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let y=0;y<w;y++){
      const stripe=random()*28;
      for(let x=0;x<w;x++){
        const k=4*(w*y+x), grain=random();
        const value=brushed?216+stripe+grain*10:224+grain*29-(grain<.025?57:0);
        data[k]=data[k+1]=data[k+2]=value;data[k+3]=255;
      }
    }
    const map=new T.DataTexture(data,w,w,T.RGBAFormat);
    map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,2);
    map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
    map.generateMipmaps=true;map.needsUpdate=true;return map;
  }
  const grit=texture(false), brushed=texture(true);
  function metal(color,m=.28,r=.42,map=grit){
    const mat=new T.MeshStandardMaterial({color,metalness:m,roughness:r});
    if(map){mat.map=mat.bumpMap=map;mat.bumpScale=map===grit?.004:.001}
    return mat;
  }
  const red=metal(0xc5261e), wine=metal(0x761811), edge=metal(0xf0432b),
    iron=metal(0x34434d,.48,.4,brushed), steel=metal(0xb6c6cc,.58,.26,brushed),
    brass=metal(0xd69c44,.46,.31,brushed), rubber=metal(0x141c22,.025,.82),
    slice=metal(0xc48c56,.28,.48,brushed), blue=metal(0x165a87), pipePaint=metal(0x738595,.53,.33,brushed);
  const supply=new T.MeshBasicMaterial({side:T.DoubleSide,color:0xf05539}), back=new T.MeshBasicMaterial({side:T.DoubleSide,color:0x229bce});
  function make(p,name,geo,mat,x=0,y=0,z=0){
    const o=new T.Mesh(geo,mat);o.name=name;o.position.set(x,y,z);
    o.castShadow=o.receiveShadow=true;p.add(o);parts.push(o);return o;
  }
  function cached(key,build){if(!shared.has(key))shared.set(key,build());return shared.get(key)}
  function cylinder(p,name,m,r,len,x,y,z,axis='x',n=40){
    const g=cached([r,len,n].join(),()=>new T.CylinderGeometry(r,r,len,n));
    const o=make(p,name,g,m,x,y,z);
    if(axis==='x')o.rotation.z=-pi/2;if(axis==='z')o.rotation.x=pi/2;return o;
  }
  function box(p,name,m,x,y,z,w,h,d){
    return make(p,name,cached(['b',w,h,d].join(),()=>new T.BoxGeometry(w,h,d)),m,x,y,z);
  }
  function rim(p,name,m,r,t,x,y,z,axis='x'){
    const o=make(p,name,cached(['r',r,t].join(),()=>new T.TorusGeometry(r,t,10,56)),m,x,y,z);
    if(axis==='x')o.rotation.y=pi/2;if(axis==='y')o.rotation.x=pi/2;return o;
  }
  function tube(p,name,m,points,r,steps=28){
    return make(p,name,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>v(...a))),steps,r,8,false),m);
  }
  function bolt(p,x,y,z,axis='x',size=1,sign=1){
    const g=group(p,'Fastener',x,y,z);g.scale.setScalar(size);
    if(axis==='y')g.rotation.z=sign*pi/2;
    if(axis==='z')g.rotation.y=-pi/2;
    cylinder(g,'Washer',steel,.061,.012,.006,0,0,'x',24);
    cylinder(g,'Hex nut',iron,.055,.046,.035,0,0,'x',6);
    cylinder(g,'Stud',steel,.031,.023,.069,0,0,'x',16);
    return g;
  }
  // Turned radial profiles with closed cut faces on the longitudinal section.
  function turned(p,name,m,profile,axis='y',cut=false){
    const g=group(p,name);
    if(axis==='x')g.rotation.z=-pi/2;
    const points=profile.map(a=>new T.Vector2(...a));
    make(g,name,new T.LatheGeometry([...points,points[0]],cut?36:72,cut?pi/2:0,cut?pi:tau),m);
    if(cut)for(const s of [-1,1]){
      const shape=new T.Shape(points.map(a=>new T.Vector2(a.x*s,a.y)));
      make(g,name,new T.ShapeGeometry(shape),m===rubber?rubber:slice);
    }
    return g;
  }
  function sleeve(p,name,m,ri,ro,a,b,cut=false){
    const d=Math.min(.015,(ro-ri)*.3,(b-a)*.2);
    return turned(p,name,m,[[ri,a],[ro-d,a],[ro,a+d],[ro,b-d],[ro-d,b],[ri,b]],'x',cut);
  }
  function roundPath(w,h,r){
    const a=w/2,b=h/2,s=new T.Shape();
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-pi/2,0);
    s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,pi/2);s.lineTo(-a+r,b);
    s.absarc(-a+r,b-r,r,pi/2,pi);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,pi,1.5*pi);return s;
  }
  function solid(p,name,m,shape,depth,x,y,z,axis='z',bevel=.014){
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:3,curveSegments:10,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel});
    geo.translate(0,0,-depth/2);
    const o=make(p,name,geo,m,x,y,z);
    if(axis==='x')o.rotation.y=pi/2;if(axis==='y')o.rotation.x=-pi/2;
    return o;
  }
  const hole=r=>{const a=new T.Path();a.absarc(0,0,r,0,tau,false);return a};
  const pipe=cylinder(root,'Reference pipe',pipePaint,.151,2.85,0,0,0,'y',64);
  // Through bore, reinforced shoulders and a transverse opening for the block pair.
  for(const s of [-1,1]){
    const wall=roundPath(2.26,1.26,.17);wall.holes.push(hole(.345));
    solid(shell,'Forged body',red,wall,.236,0,.401*s,0,'y',.028);
    solid(shell,'Forged body',red,roundPath(2.25,.68,.096),.19,0,0,s*.521,'z',.028);
    for(const sign of [-1,1]){
      box(section,'Body section',slice,.73*sign,.4*s,-.295,.82,.28,.59);
      box(section,'Wear plate',steel,.73*sign,.25*s,-.295,.82,.02,.59);
    }
    if(s===-level){
      if(level===1){
        const web=roundPath(2.26,1.26,.17);web.holes.push(hole(.32));
        solid(shell,'Shared body',red,web,.55,0,-.8,0,'y',.012);
        for(const sign of [-1,1])box(section,'Shared body',slice,.73*sign,-.8,-.295,.82,.52,.59);
      }
      continue;
    }
    const flange=[[.32,.49],[.625,.49],[.585,.565],[.495,.657],[.493,.717],[.706,.724],[.739,.756],[.739,.917],[.727,.94],[.456,.94],[.449,.96],[.32,.96]];
    for(const [g,cut] of [[shell,false],[section,true]]){
      const hub=turned(g,'Connection flange',red,flange,'y',cut);hub.scale.y=s;
      const land=turned(g,'Ring gasket seat',steel,[[.322,.96],[.445,.96],[.445,.972],[.322,.972]],'y',cut);land.scale.y=s;
    }
    rim(shell,'Ring groove',iron,.389,.009,0,s*.974,0,'y');
    for(let i=0;i<16;i++){
      const a=tau*(i+.5)/16,x=.614*Math.sin(a),z=.614*Math.cos(a);
      const g=z>0?shell:body;
      bolt(g,x,.936*s,z,'y',1.06,s);
      bolt(g,x,.729*s,z,'y',.96,-s);
    }
    solid(detail,'Forging rib',wine,roundPath(1.87,.059,.024),.026,0,s*.318,.642);
    for(const sign of [-1,1]){
      const x=.95*sign;
      rim(detail,'Lifting lug',red,.104,.042,x,s*.624,0,'z');
      box(detail,'Lug foot',red,x,s*.549,0,.255,.05,.111);
    }
  }
  box(section,'Ram cavity',iron,0,0,-.475,2.26,.544,.084);
  // Front inspection plate with embossed fasteners.
  solid(detail,'Identification plate',iron,roundPath(.76,.266,.03),.021,0,0,.66);
  const label=document.createElement('canvas');label.width=768;label.height=240;
  const pen=label.getContext('2d');
  pen.fillStyle='#19262c';pen.fillRect(0,0,768,240);
  pen.strokeStyle='#c7d0ce';pen.lineWidth=5;pen.strokeRect(8,8,752,224);
  pen.textAlign='center';pen.fillStyle='#eef1e8';pen.font='bold 80px Arial';pen.fillText('U TYPE',384,109);
  pen.font='bold 39px Arial';pen.fillText(level>0?'UPPER PIPE RAM':level<0?'LOWER PIPE RAM':'SINGLE RAM   /   STUDY',384,184);
  make(detail,'Identification plate',new T.PlaneGeometry(.74,.239),new T.MeshBasicMaterial({map:new T.CanvasTexture(label)}),0,0,.688);
  for(const s of [-1,1]){
    for(const y of [-.084,.084])bolt(detail,.33*s,y,.688,'z',.24);
    cylinder(detail,'Body access plug',wine,.114,.076,.827*s,0,.666,'z');
    cylinder(detail,'Body access plug',iron,.076,.05,.827*s,0,.715,'z',6);
    const boss=solid(detail,'Port pad',red,roundPath(.25,.165,.055),.059,.546*s,.164,.688);
    cylinder(detail,'Control port',brass,.054,.06,.546*s,.164,.754,'z',6);
  }

  function ramPairMember(parent,type){
    const g=group(parent,type+' block');
    const blind=type==='Blind',variable=type==='Variable';
    // A circular throat and a matching elastomer strip, extruded vertically.
    function faceShape(offset,w,end,r,strip){
      const shape=new T.Shape();shape.moveTo(offset,-w);
      if(!blind){shape.lineTo(offset,-r);shape.absarc(offset,0,r,-pi/2,pi/2,false)}
      shape.lineTo(offset,w);
      if(strip){
        shape.lineTo(end,w);
        if(!blind){shape.lineTo(end,r+.009);shape.absarc(end,0,r+.009,pi/2,-pi/2,true)}
        shape.lineTo(end,-w);
      }else{
        shape.lineTo(end-.112,w);shape.quadraticCurveTo(end,w,end,w-.112);
        shape.lineTo(end,-w+.112);shape.quadraticCurveTo(end,-w,end-.112,-w);
      }
      shape.closePath();return shape;
    }
    const block=solid(g,'Ram block',iron,faceShape(.059,.382,.638,.163,false),.392,0,0,0,'y',.008);
    const pack=solid(g,'Face packer',rubber,faceShape(0,.382,.06,.151,true),.306,0,0,0,'y',0);
    const crown=group(g,'Seal strip');
    solid(crown,'Top seal',rubber,roundPath(.122,.748,.048),.046,.394,.221,0,'y',.004);
    for(const s of [-1,1]){
      box(crown,'Side seal',rubber,.394,.062,s*.371,.118,.318,.036);
      box(g,'Wear strip',steel,.31,-.203,.287*s,.431,.018,.062);
    }
    if(variable)for(const s of [-1,1])for(let j=0;j<9;j++){
      const a=(j-4)*.316;
      box(g,'Variable-bore insert',steel,.046+.167*Math.cos(a),s*.201,.167*Math.sin(a),.07,.022,.043).rotation.y=-a;
    }
    return {g,pack,crown};
  }
  for(const sign of [-1,1]){
    const side=group(root,sign<0?'Left':'Right');side.scale.x=sign;
    const carrier=group(side,'Sliding bonnet'), cover=group(carrier,'Outside'), cut=group(carrier,'Section'),
      operator=group(carrier,'Operator'), tail=group(operator,'End assembly'), screw=group(tail,'Lock'),
      slide=group(carrier,'Ram travel'), block=group(slide,'Ram insert'), rod=group(slide,'Piston rod');
    const types=['Fixed','Blind','Variable'].map(t=>ramPairMember(block,t));
    const eye=group(block,'Service lifting eye',.513,.234,0);
    cylinder(eye,'Eyebolt',steel,.038,.108,0,.014,0,'y');
    rim(eye,'Eyebolt',steel,.082,.024,0,.147,0,'z');
    cylinder(eye,'Eyebolt shoulder',iron,.053,.028,0,.058,0,'y',6);

    // Obround bonnet opening and seal carrier, shown separately for servicing.
    const gasket=roundPath(1.04,.742,.34);
    gasket.holes.push(roundPath(.932,.626,.296));
    const seal=solid(cover,'Bonnet seal',rubber,gasket,.037,1.18,0,0,'x',0);
    const bonnet=roundPath(1.329,1.01,.178);bonnet.holes.push(hole(.124));
    solid(cover,'Bonnet',red,bonnet,.252,1.35,0,0,'x',.038);
    const ring=roundPath(1.288,.974,.154);ring.holes.push(hole(.126));
    solid(cover,'Intermediate flange',wine,ring,.046,1.179,0,0,'x',.009);
    sleeve(cut,'Bonnet',red,.102,.503,1.19,1.514,true);
    sleeve(cut,'Bonnet seal',rubber,.114,.47,1.157,1.19,true);
    for(const x of [1.231,1.366,1.46])sleeve(cut,'Shaft packing',rubber,.086,.137,x,x+.037,true);
    const bolts=group(cover,'Bonnet bolts');
    for(const z of [-.549,.549]){
      for(const y of [-.347,.347])bolt(bolts,1.513,y,z,'x',1.56);
      // Parallel guides are independent of the central ram shaft.
      cylinder(cover,'Guide housing',wine,.102,.54,1.747,0,z);
      cylinder(cover,'Guide cover',red,.114,.072,2.024,0,z);
      bolt(cover,2.063,0,z,'x',.85);
      const bar=cylinder(side,'Bonnet guide',steel,.069,1,1.15,0,z);
      fasteners.push(bar);
    }
    const outer=group(operator,'Barrel shell'),inner=group(operator,'Chamber section');
    for(const [g,half] of [[outer,false],[inner,true]]){
      sleeve(g,'Cylinder head',red,.106,.446,1.512,1.698,half);
      sleeve(g,'Cylinder barrel',red,.328,.391,1.698,2.694,half);
      for(const x of [1.728,2.614])sleeve(g,'Machined ring',wine,.39,.401,x,x+.048,half);
      sleeve(g,'Identification band',blue,.391,.396,1.869,1.988,half);
    }
    const closeFluid=cylinder(inner,'Closing chamber',supply,.319,1,0,0,0);
    const openFluid=cylinder(inner,'Opening chamber',back,.319,1,0,0,0);
    // Recess the fluid indicators behind the shaft in the longitudinal section.
    for(const fluid of [closeFluid,openFluid]){
      fluid.geometry=cached('fluid',()=>new T.CylinderGeometry(.321,.321,1,38,1,false,pi/2,pi));
      make(fluid,fluid.name,cached('fluidFace',()=>new T.PlaneGeometry(.64,1)),fluid.material,0,0,-.012);
    }
    const paths=[];
    for(const [index,x] of [1.807,2.555].entries()){
      cylinder(outer,'Hydraulic port',wine,.075,.113,x,.419,0,'y');
      cylinder(outer,'Hose union',brass,.057,.093,x,.5,0,'y',6);
      const z=index?-.34:-.197;
      tube(outer,'Control hose',rubber,[[x,.535,0],[x,.669,-.056],[x-.08,.708,z],[1.48,.683,z],[1.35,.577,z],[1.35,.509,z]],.029);
      cylinder(outer,'Hose union',steel,.049,.087,1.35,.543,z,'y',6);
      const channel=group(inner,'Illustrative hydraulic path',x,0,.018);
      const track=cylinder(channel,'Hydraulic passage',index?supply:back,.024,.361,0,.444,0,'y');
      const dots=[];
      for(let j=0;j<4;j++)dots.push(make(channel,'Flow marker',new T.SphereGeometry(.019,10,8),new T.MeshBasicMaterial({color:0xffffff}),0,0,.018));
      paths.push({track,dots,channel});
    }
    cylinder(rod,'Piston rod',steel,.086,1.36,1.29,0,0);
    cylinder(rod,'Ram connector',iron,.137,.122,.69,0,0);
    cylinder(rod,'Operating piston',steel,.312,.18,2.06,0,0);
    for(const x of [2.004,2.113])cylinder(rod,'Piston seal',rubber,.328,.028,x,0,0);
    cylinder(rod,'Piston boss',iron,.134,.05,1.955,0,0);

    const endOuter=group(tail,'End cover'),endInner=group(tail,'End section');
    for(const [g,half] of [[endOuter,false],[endInner,true]]){
      sleeve(g,'End cover',red,.088,.457,2.694,2.837,half);
      sleeve(g,'Lock housing',iron,.088,.227,2.836,2.967,half);
      sleeve(g,'Lock bushing',brass,.088,.146,2.967,3.054,half);
    }
    for(let i=0;i<12;i++){
      const a=tau*i/12;
      bolt(endOuter,2.837,.384*Math.cos(a),.384*Math.sin(a),'x',.9);
    }
    cylinder(screw,'Lock screw',steel,.071,1.082,3.231,0,0);
    const helix=[];
    for(let i=0;i<=360;i++){
      const a=tau*i/12;
      helix.push([2.721+i*.00269,.073*Math.cos(a),.073*Math.sin(a)]);
    }
    tube(screw,'Lock thread',iron,helix,.009,420);
    cylinder(screw,'Lock tip',iron,.088,.036,2.708,0,0);
    cylinder(screw,'Handwheel hub',iron,.117,.133,3.754,0,0);
    cylinder(screw,'Square drive',steel,.077,.056,3.846,0,0,'x',4);
    rim(screw,'Manual handwheel',red,.387,.034,3.77,0,0);
    for(let k=0;k<5;k++){
      const a=k*tau/5;
      cylinder(screw,'Handwheel spoke',red,.022,.292,3.77,.233*Math.cos(a),.233*Math.sin(a),'y',12).rotation.x=a;
    }
    box(screw,'Rotation mark',brass,3.77,.386,0,.078,.074,.072);
    sides.push({carrier,cover,cut,operator,outer,inner,tail,endOuter,endInner,slide,rod,block,types,eye,seal,bolts,
      screw,openFluid,closeFluid,paths});
  }

  function pose(mode,t=0,kind=0,direction=1){
    const cut=['section','flow','lock'].includes(mode), service=mode==='service', explode=mode==='explode',
      compare=mode==='faces', fluid=mode==='flow',locking=mode==='lock';
    const active=compare?kind:0;
    const stroke=locking?1:cut||compare?t:0;
    const split=explode?t:0, extend=service?clamp(t/.59)*1.02:split*1.64;
    const raised=service?clamp((t-.62)/.38):0;
    body.visible=!compare;shell.visible=detail.visible=!cut;section.visible=cut;
    pipe.scale.y=compare?.23:1;
    pipe.visible=active!==1&&!service&&!explode;
    for(const bar of fasteners){
      bar.visible=extend>.001&&!explode&&!compare;
      bar.position.x=1.14+extend/2;bar.scale.y=extend+.05;
    }
    for(const s of sides){
      s.cover.visible=s.outer.visible=s.endOuter.visible=!cut&&!compare;
      s.cut.visible=s.inner.visible=s.endInner.visible=cut;
      s.screw.visible=s.rod.visible=!compare;
      s.slide.position.x=(1-stroke)*.36;
      s.carrier.position.x=extend;
      s.bolts.visible=!service;
      s.bolts.position.x=.25*split;
      s.seal.position.x=1.18-.32*split;
      s.operator.position.x=1.12*split;
      s.tail.position.x=.46*split;
      s.screw.position.x=locking?-.54*t:.42*split;
      s.screw.rotation.x=locking?-t*tau*4:0;
      s.block.position.set(-split*.7,raised*1.03,0);
      s.rod.position.x=split*.10;
      s.eye.visible=service&&t>=.59;
      s.types.forEach(({g,pack,crown},k)=>{
        g.visible=k===active;pack.position.x=-split*.426;crown.position.y=.551*split;
      });
      const mid=2.06+s.slide.position.x;
      for(const [index,f,left,right] of [[0,s.openFluid,1.698,mid-.09],[1,s.closeFluid,mid+.09,2.694]]){
        f.visible=fluid;f.position.x=(left+right)/2;f.scale.y=right-left;
        const path=s.paths[index];path.channel.visible=fluid;
        const inlet=direction>0?index===1:index===0;
        path.track.material=f.children[0].material=f.material=inlet?supply:back;
        path.dots.forEach((dot,i)=>{dot.position.y=.297+.3*((i/4+((index===1)?1-t:t)*4)%1)});
      }
    }
  }
  pose('outside');
  return {root,parts,pose,sides,pipe,body};
}
