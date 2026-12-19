function buildDisposalPit({E, P3, label, pit}) {
  // ---- mud disposal pit: lined, bunded pit east of column E, 14 m wide; everything solids-related drains here ----
  const [PX0,PX1,PZ0,PZ1]=siteLayout.pitBounds,bsh=new THREE.Shape();bsh.moveTo(0,0);bsh.lineTo(.6,1.3);bsh.lineTo(1.4,1.3);bsh.lineTo(2,0);bsh.closePath();
  const bgm=new THREE.ExtrudeGeometry(bsh,{depth:PZ0-PZ1,bevelEnabled:false}),bgx=new THREE.ExtrudeGeometry(bsh,{depth:PX1-PX0,bevelEnabled:false}),bmt=new THREE.MeshStandardMaterial({color:0xa68a5b,roughness:1,side:THREE.DoubleSide});
  const bw=(g,x,z,ry,sx)=>{const m=new THREE.Mesh(g,bmt);m.position.set(x,0,z);m.rotation.y=ry;m.scale.x=sx;m.castShadow=m.receiveShadow=true;pit.add(m)};
  bw(bgm,PX0,PZ1,0,1);bw(bgm,PX1,PZ1,0,-1);bw(bgx,PX0,PZ0,Math.PI/2,1);bw(bgx,PX0,PZ1,Math.PI/2,-1);
  const pw=PX1-PX0-4,pl=PZ0-PZ1-4,pcx=(PX0+PX1)/2,pcz=(PZ0+PZ1)/2;B(pit,pw,.04,pl,0x15171a,pcx,.04,pcz,.2,.6);B(pit,pw,.04,pl,0x66543c,pcx,.55,pcz,.1,.3);
  [[PX0+1.7,-1.139],[PX1-1.7,1.139]].forEach(q=>B(pit,1.43,.03,pl,0x15171a,q[0],.65,pcz,.2,.6).rotation.z=q[1]);[[PZ0-1.7,-1.139],[PZ1+1.7,1.139]].forEach(q=>B(pit,pw,.03,1.43,0x15171a,pcx,.65,q[0],.2,.6).rotation.x=q[1]);
  const fence=(pts,gaps)=>{const Q=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3));for(let j=0;j<k;j++)Q.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}
  const ok=q=>!(gaps||[]).some(g=>q[0]>g[0]&&q[0]<g[1]&&q[1]>g[2]&&q[1]<g[3]);Q.forEach((q,i)=>{const n=Q[(i+1)%Q.length];if(!ok(q))return;C(pit,.04,.04,1.3,rigColors.darkSteel,q[0],.65,q[1],6,.6);if(ok(n))[.55,1.15].forEach(y=>strut(P3(q[0],y,q[1]),P3(n[0],y,n[1]),.02,0xf59e0b,pit))})};
  fence([[31.2,7],[52,7],[52,-37],[31.2,-37]],[[31,31.6,.2,5.6],[31,31.6,-8.4,-6.4],[31,31.6,-12.9,-10.8],[31,31.6,-18.6,-17],[31,31.6,2.4,3.6]]);
  function sign(t1,t2,x,z,ry){const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext&&c.getContext('2d');let m;if(q){q.fillStyle='#f8fafc';q.fillRect(0,0,512,320);q.fillStyle='#b91c1c';q.fillRect(0,0,512,90);q.fillStyle='#fff';q.font='bold 54px sans-serif';q.textAlign='center';q.fillText('DANGER',256,66);q.fillStyle='#111';q.font='bold 40px sans-serif';q.fillText(t1,256,160);q.font='32px sans-serif';q.fillText(t2,256,215);q.font='28px sans-serif';q.fillText('Authorised persons only',256,270);m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}else m=new THREE.MeshBasicMaterial({color:0xf8fafc});
  const s=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),m);s.position.set(x,1.9,z);s.rotation.y=ry;s.raycast=()=>{};pit.add(s);C(pit,.04,.04,1.9,rigColors.darkSteel,x,.95,z,6,.6)}
  sign('MUD DISPOSAL PIT','Keep out - drowning hazard',52.1,-12,Math.PI/2);sign('MUD DISPOSAL PIT','Keep out - drowning hazard',41,7.1,0);sign('MUD DISPOSAL PIT','Keep out - drowning hazard',41,-37.1,Math.PI);
  C(pit,.04,.04,1.6,rigColors.darkSteel,51.8,.8,5.8,6,.6);add(pit,new THREE.TorusGeometry(.28,.07,8,16),0xf97316,51.8,1.5,5.5,.4,.5);label('MUD DISPOSAL PIT (lined, bunded)',41.2,5,-15,'#7c2d12');
}
