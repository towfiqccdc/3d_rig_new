function signage(){const g=G('signs',0,0,0),Y0=.2;

 const PLACES=window.BOARDS={},STE=0xaab2ba,BLK=0x16191c;
 const plane=(p,w,h,tex,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=ry||0;m.raycast=()=>{};p.add(m);return m};
 // Sharpen once at source resolution. Limit contrast changes to the neighbouring
 // colour range to avoid bright or dark outlines around the bilingual lettering.
 function prepareSign(img){
  const {width:w,height:h}=img;
  if(h>=300||w<3||h<3)return img;
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0);
  const frame=ctx.getImageData(0,0,w,h),out=frame.data,src=out.slice(),stride=w*4;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const pixel=y*stride+x*4;
   if(src[pixel+3]!==255)continue;
   for(let i=pixel;i<pixel+3;i++){
    const v=src[i],l=src[i-4],r=src[i+4],u=src[i-stride],d=src[i+stride];
    const detail=v-(l+r+u+d)/4;
    if(Math.abs(detail)<3)continue;
    const change=Math.min(18,Math.max(-18,.45*detail));
    out[i]=Math.max(Math.min(v,l,r,u,d),Math.min(Math.max(v,l,r,u,d),v+change));
   }
  }
  ctx.putImageData(frame,0,0);
  return canvas;
 }
 const local=location.protocol==='file:';
 const source=path=>local?window.rigSignImages?.[path]:path;
 const pimg=new Map();
 function getImg(path,cb){
  if(local?location.search.includes('images=0')||!source(path):!sitePhotos)return null;
  let r=pimg.get(path);
  if(!r){
   const img=new Image();
   r={cbs:new Set(),img,ok:false,fail:false};pimg.set(path,r);
   img.onload=()=>{
    r.img=prepareSign(img);r.ok=true;
    r.cbs.forEach(f=>f());r.cbs.clear();
   };
   img.onerror=()=>{
    const alt=/\.png$/i.test(path)?path.replace(/\.png$/i,'.jpg'):/\.jpe?g$/i.test(path)?path.replace(/\.jpe?g$/i,'.png'):null;
    if(alt&&!r.alt&&source(alt)){r.alt=true;img.src=source(alt);return}
    r.fail=true;r.cbs.clear();
   };
   img.src=source(path);
  }
  if(!(r.ok||r.fail))r.cbs.add(cb);
  return r;
 }
 const place=(id,title,type,x,y,z,ry,h,maxW,slots,blank=false)=>{const s=G(null,x,y===0?Y0:y,z,g);s.rotation.y=ry;let parts=[],tex=null;
  const pressureBoard=id==='mud_pump_back_placeholder_1'||id==='choke_manifold_placeholder_1';
  const sub=pressureBoard?'Overpressure · Mechanical injury · Keep clear of the high-pressure area · Do not tamper with valves':'Safety signs';
  const sg={title:`${title} · img/boards/${id}`,sub,tex:null,id};s.userData.sign=sg;
  const P={id,slots,set:o=>{const k=Object.keys(o||{}).filter(k=>/^slot\d+$/.test(k)).sort((a,b)=>a.slice(4)-b.slice(4));if(k.length){P.slots=k.map(q=>o[q]||'');build()}}};PLACES[id]=P;
  const build=()=>{const sl=P.slots,rs=sl.map(pt=>pt?getImg(pt,build):null);
   const CH=640,gp=type==='post'?0:22,ws=type==='post'?sl.map(()=>.845):rs.map(r=>r&&r.ok?r.img.width/r.img.height:1);
   const cw=ws.map(a=>Math.round(a*CH)),CW=cw.reduce((a,b)=>a+b,0)+gp*(sl.length+1),CHt=CH+2*gp;
   const cv=document.createElement('canvas');cv.width=Math.min(CW,4096);cv.height=Math.round(CHt*cv.width/CW);const q=cv.getContext('2d');q.scale(cv.width/CW,cv.height/CHt);q.imageSmoothingQuality='high';q.fillStyle='#111';q.fillRect(0,0,CW,CHt);
   let xx=gp;const fit=(t,sz,wd,bold)=>{while(sz>10){q.font=(bold?'bold ':'')+sz+'px Arial';if(q.measureText(t).width<=wd)break;sz-=2}};
   sl.forEach((pt,i)=>{const r=rs[i];q.fillStyle='#fff';q.fillRect(xx,gp,cw[i],CH);
    if(r&&r.ok){
      const scale=Math.min(cw[i]/r.img.width,CH/r.img.height);
      const w=r.img.width*scale,h=r.img.height*scale;
      q.drawImage(r.img,xx+(cw[i]-w)/2,gp+(CH-h)/2,w,h);
    }
    else if(!blank){const mid=xx+cw[i]/2;q.textAlign='center';q.fillStyle=i%2?'#126271':'#aa2f23';q.fillRect(xx,gp,cw[i],118);q.fillStyle='white';q.font='bold 52px Arial';q.fillText('HSE    /    0'+(i+1),mid,gp+79);
    q.fillStyle='#152d39';fit(title,54,cw[i]*.91,1);q.fillText(title,mid,gp+266);const cue=['Identify hazards','Check controls','Know the exit','Report hazards'][i%4];fit(cue,56,cw[i]*.9,1);q.fillText(cue,mid,gp+398);q.fillStyle='#54707c';q.font='32px Arial';q.fillText('TRAINING BOARD',mid,gp+554)}


    xx+=cw[i]+gp});
   if(tex)tex.dispose();tex=new THREE.CanvasTexture(cv);sg.tex=tex;
   let bw=CW/CHt*h;if(bw>maxW)bw=maxW;const bh=bw*CHt/CW;
   for (const part of parts) {
     if (!part) continue;
     part.parent?.remove(part);
     if (part.geometry && !sharedPrimitives.has(part.geometry)) part.geometry.dispose();
   }
   parts=[];
   if(type==='post'){
     // 500 x 300 mm panel above a metre-high single post.
     parts.push(C(s,.15,.15,.025,STE,0,.0125,0,32,.65,.35),
       C(s,.017,.017,1,STE,0,.5,0,20,.65,.35),
       B(s,maxW,h,.022,STE,0,1+h/2,0,.4,.55),
       plane(s,maxW-.01,h-.01,tex,0,1+h/2,.012,0));
   }else if(type==='stand'){const cy=1.1-bh/2;
    [-1,1].forEach(u=>{const lx=u*(bw/2-.03);parts.push(C(s,.022,.022,1.1,STE,lx,.55,0,8,.7,.35),B(s,.05,.04,.62,STE,lx,.02,.1,.6,.4),strut(new THREE.Vector3(lx,.9,0),new THREE.Vector3(lx,.03,-.32),.014,STE,s))});
    parts.push(B(s,bw+.06,bh+.06,.03,BLK,0,cy,0,.2,.6),plane(s,bw,bh,tex,0,cy,.02,0),plane(s,bw,bh,tex,0,cy,-.02,Math.PI))}
   else{parts.push(B(s,bw+.04,bh+.04,.025,BLK,0,0,0,.2,.6),plane(s,bw,bh,tex,0,0,.016,0),plane(s,bw,bh,tex,0,0,-.016,Math.PI));[-1,1].forEach(u=>parts.push(B(s,.04,.1,.05,STE,u*(bw/2-.1),bh/2+.05,0,.6,.4)))}};
  build();return P};
 // boards.json can override the default picture slots below.
 place("workshop_placeholder_1","Workshop 1 safety board","stand",siteLayout.workshopA[0]+3.45,0,siteLayout.workshopA[1]-3.0,Math.PI/2,.45,1.4,["img/boards/workshop_placeholder_1/slot1.png", "img/boards/workshop_placeholder_1/slot2.png", "img/boards/workshop_placeholder_1/slot3.png"],true);
 place("bop_placeholder_1","BOP safety board","stand",-6.65,0,9.1,0,.45,1.4,["img/boards/bop_placeholder_1/slot1.png","img/boards/bop_placeholder_1/slot2.png","img/boards/bop_placeholder_1/slot3.png"],true);
 place("vfd_placeholder_1","VFD room safety board","stand",siteLayout.vfd[0]+1.35,0,siteLayout.vfd[1]+3.05,0,.45,1.4,["img/boards/vfd_placeholder_1/slot1.png","img/boards/vfd_placeholder_1/slot2.png","img/boards/vfd_placeholder_1/slot3.png"],true);
 place("generator_room_placeholder_1","Generator room safety board","stand",siteLayout.powerhouse[0]+.3,0,-18.45,0,.45,1.4,["img/boards/generator_room_placeholder_1/slot1.png","img/boards/generator_room_placeholder_1/slot2.png","img/boards/generator_room_placeholder_1/slot3.png","img/boards/generator_room_placeholder_1/slot4.png"],true);
 place("mud_pump_back_placeholder_1","Mud pumps (back side)","stand",9.8,0,-28.5+tankShiftZ,-Math.PI/2,0.45,1.26,["img/boards/mud_pump_back_placeholder_1/slot1.png", "img/boards/mud_pump_back_placeholder_1/slot2.png", "img/boards/mud_pump_back_placeholder_1/slot3.png", "img/boards/mud_pump_back_placeholder_1/slot4.png"]);
 place("choke_manifold_placeholder_1","Choke manifold","stand",20.4+siteLayout.mudOffsetX,0,7.15+tankShiftZ,0,0.45,1.26,["img/boards/choke_manifold_placeholder_1/slot1.png", "img/boards/choke_manifold_placeholder_1/slot2.png", "img/boards/choke_manifold_placeholder_1/slot3.png", "img/boards/choke_manifold_placeholder_1/slot4.png"]);
 place("crane_area_placeholder_1","Crane / lifting area","stand",-14.7,0,31.2,0,0.45,1.26,["img/boards/crane_area_placeholder_1/slot1.png", "img/boards/crane_area_placeholder_1/slot2.png", "img/boards/crane_area_placeholder_1/slot3.png", "img/boards/crane_area_placeholder_1/slot4.png"]);
 place("mud_pit_placeholder_1","Mud pit, first aid and eye wash","stand",19.2,0,11.4+tankShiftZ,0,0.45,1.26,["img/boards/mud_pit_placeholder_1/slot1.png", "img/boards/mud_pit_placeholder_1/slot2.png", "img/boards/mud_pit_placeholder_1/slot3.png", "img/boards/mud_pit_placeholder_1/slot4.png"]);
 place("rig_floor_placeholder_4","Rig floor board 4 (V-door rail)","hung",-5.35,FH+.55,9.36,Math.PI,0.5,3.3,["img/boards/rig_floor_placeholder_4/slot1.png", "img/boards/rig_floor_placeholder_4/slot2.png", "img/boards/rig_floor_placeholder_4/slot3.png"]);
 // Short end rail between the shaker deck corner and the stairs.
 place("shaker_deck_placeholder_1","Shale shaker safety board","hung",30.5+siteLayout.mudOffsetX,2.64+.62,6.79+tankShiftZ,Math.PI,.62,1.8,["img/boards/shaker_deck_placeholder_1/slot1.png","img/boards/shaker_deck_placeholder_1/slot2.png","img/boards/shaker_deck_placeholder_1/slot3.png"]);
 place("shaker_deck_placeholder_2","Mud tank notice board","hung",22.1,2.64+.62,-3.5+tankShiftZ,-Math.PI/2,0.62,1.8,["img/boards/shaker_deck_placeholder_2/slot1.png", "img/boards/shaker_deck_placeholder_2/slot2.png", "img/boards/shaker_deck_placeholder_2/slot3.png"]);
 place("mud_tank_placeholder_1","Mud tank board (beside the hopper)","hung",17.99,3.24,-25.1+tankShiftZ,Math.PI/2,0.5,2.0,["img/boards/mud_tank_placeholder_1/slot1.png", "img/boards/mud_tank_placeholder_1/slot2.png", "img/boards/mud_tank_placeholder_1/slot3.png"]);
 // Left of the discharge unit when approaching from the marker.
 place("static_discharge_placeholder_1","Explosion warning and static discharge","post",9.3,0,19.4,0,.3,.5,["img/boards/static_discharge_placeholder_1/slot1.png","img/boards/static_discharge_placeholder_1/slot2.png"]);
 try{(window.localBoards?Promise.resolve(window.localBoards):fetch('boards.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null)).then(j=>{if(j){window.BCFG=j;Object.keys(j).forEach(k=>{if(PLACES[k])PLACES[k].set(j[k])});(window.BCFGH||[]).forEach(f=>f(j))}}).catch(()=>{})}catch(_){}
 // --- yellow floor lines around the pump and choke manifold areas, with yellow/black collision bollards at the corners ---
 const yl=new THREE.MeshBasicMaterial({color:0xf2c200,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 const line=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),m=new THREE.Mesh(new THREE.PlaneGeometry(L,.14),yl);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(z1-z0,x1-x0);m.position.set((x0+x1)/2,.206,(z0+z1)/2);m.raycast=()=>{};g.add(m)};
 const sc=document.createElement('canvas');sc.width=sc.height=64;{const q=sc.getContext('2d');q.fillStyle='#f2c200';q.fillRect(0,0,64,64);q.fillStyle='#111';q.fillRect(0,0,64,16);q.fillRect(0,32,64,16)}
 const st=new THREE.CanvasTexture(sc);st.wrapS=st.wrapT=THREE.RepeatWrapping;st.repeat.set(1,3);const bm=new THREE.MeshLambertMaterial({map:st});
 const boll=(x,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,1.0,12),bm);o.position.set(x,Y0+.5,z);o.castShadow=true;g.add(o)};
 const frame=(x0,z0,x1,z1)=>{line(x0,z0,x1,z0);line(x1,z0,x1,z1);line(x1,z1,x0,z1);line(x0,z1,x0,z0);[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].forEach(q=>boll(q[0],q[1]))};
 frame(10.2,-33.4+tankShiftZ,18.8,-24.4+tankShiftZ);   // mud pumps
 frame(4.8,-1.6+tankShiftZ,19.4,6.4+tankShiftZ);      // choke manifold area
 }
