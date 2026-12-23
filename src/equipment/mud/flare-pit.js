function buildFlarePit({G, FL, P3, PC, RD, pipe, label}) {
  // ---- flare pit outside the rig site: bunded burn pit with burner risers, fence and sign ----
  const fp=G('flarepit'),[FX,FZ]=siteLayout.flarePit;[[FX,FZ-4,10,.8],[FX,FZ+4,10,.8]].forEach(q=>B(fp,q[2],1.2,q[3],0xa68a5b,q[0],.6,q[1],1));B(fp,.8,1.2,2.8,0xa68a5b,FX+4.6,.6,FZ,1);B(fp,.8,1.2,3.2,0xa68a5b,FX-4.6,.6,FZ-3.2,1);B(fp,.8,1.2,3.2,0xa68a5b,FX-4.6,.6,FZ+3.2,1);B(fp,9.2,.04,7.2,0x1f1d1a,FX,.05,FZ,1);
  const bh=[9.7,10.3];bh.forEach(z=>{pipe(fp,[[90.5,.5,z],[90.5,1.7,z]],.1,z<10?0xffc300:PC);C(fp,.2,.12,.3,rigColors.charcoal,90.5,1.85,z,10,.5)});
  const flames=[];bh.forEach(z=>{const f=new THREE.Mesh(new THREE.ConeGeometry(.45,1.8,10),new THREE.MeshBasicMaterial({color:0xff8a1f,transparent:true,opacity:.85,fog:false}));f.position.set(90.5,2.95,z+tankShiftZ);f.raycast=()=>{};FL.add(f);flames.push(f);const g2=new THREE.Mesh(new THREE.ConeGeometry(.25,1.1,8),new THREE.MeshBasicMaterial({color:0xffe27a,fog:false}));g2.position.set(90.5,2.55,z+tankShiftZ);g2.raycast=()=>{};FL.add(g2);flames.push(g2)});
  const ffence=[[84,3],[100,3],[100,17],[84,17]],Q2=[];for(let i=0;i<4;i++){const a=ffence[i],b=ffence[(i+1)%4],k=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4);for(let j=0;j<k;j++)Q2.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}
  const okf=q=>!(q[0]<85&&q[1]>8.6&&q[1]<11.4);Q2.forEach((q,i)=>{const n=Q2[(i+1)%Q2.length];if(!okf(q))return;C(fp,.04,.04,1.3,rigColors.darkSteel,q[0],.65,q[1],6,.6);if(okf(n))[.55,1.15].forEach(y=>strut(P3(q[0],y,q[1]),P3(n[0],y,n[1]),.02,0xf59e0b,fp))});
  locationSign(fp,'FLARE PIT',84.1,1.9,10,-Math.PI/2,1.6);
  label('FLARE PIT (outside the rig site)',FX,6,FZ,'#7f1d1d');
  function tick(t){flames.forEach((f,i)=>f.scale.set(1,1+.25*Math.sin(t*18+i)+.15*Math.sin(t*31+i*2),1))}
  return tick;
}
