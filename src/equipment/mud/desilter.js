function buildDesilter({G,E,PC,MB,ST,DK,pipe,label,chute,flow,PIT_X}){
  // The operator faces the screen from the east walkway. Local z spans the bank.
  const x=E+.55,z=-11.85, g=G('desilter',x,0,z);
  const red=0xc82b23, frame=0xd7432c, shadow=0x86211c, silver=0xc4cbd1;
  const local=(parent,name,a=0,b=0,c=0)=>{
    const group=new THREE.Group();group.name=name;group.position.set(a,b,c);
    parent.add(group);return group;
  };
  const route=(pts,color,speed,gap)=>flow(pts.map(([a,b,c])=>[x+a,b,z+c]),color,speed,gap);
  const tube=(parent,pts,r,color)=>{
    const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
    return add(parent,new THREE.TubeGeometry(curve,22,r,10,false),color,0,0,0,.42,.37)
  };
  const axial=(parent,a,b,c,r,len,color)=>C(parent,r,r,len,color,a,b,c,24,.48,.34).rotation.x=Math.PI/2;
  // Skid and four corner posts. The vibrating basket is independent of the frame.
  for(const s of [-1,1]){
    B(g,1.72,.115,.135,frame,.02,2.70,s*1.24);
    B(g,.115,.115,2.62,frame,s*.68,2.71,0);
    B(g,.095,1.12,.105,frame,-.58,3.29,s*1.18);
    B(g,.085,1.12,.10,frame,.53,3.29,s*1.18);
    B(g,.08,1.45,.09,frame,-.47,4.53,s*1.18);
    B(g,1.32,.105,.105,frame,0,3.82,s*1.18);
    for(const a of [-.4,.49]){
      B(g,.24,.09,.23,shadow,a,2.79,s*.90);
      const coils=Array.from({length:65},(_,k)=>{
        const t=k*Math.PI/8;
        return new THREE.Vector3(a+.073*Math.cos(t),2.83+.213*k/64,s*.90+.073*Math.sin(t))
      });
      add(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coils),64,.015,6,false),ST,0,0,0,.72,.3);
    }
  }
  const screen=local(g,'Desilter vibrating basket',0,3.055,0);
  screen.userData.rest=screen.position.clone();
  B(screen,1.38,.07,1.97,shadow,0,0,0);
  B(screen,1.29,.035,1.71,ST,.018,.106,0).rotation.z=-.065;
  for(let i=0;i<31;i++)B(screen,1.29,.008,.011,PC,.018,.126,(i-15)*.054).rotation.z=-.065;
  for(const s of [-1,1]){
    B(screen,1.39,.305,.066,red,0,.11,s*.889);
    B(screen,1.36,.058,.17,frame,0,.016,s*.976);
  }
  B(screen,.25,.046,1.85,frame,.78,.04,0).rotation.z=-.13;
  // The exciter spans the front half of the basket.
  B(screen,.33,.065,1.85,red,.35,.297,0);
  axial(screen,.35,.46,0,.135,.66,red);
  for(const s of [-1,1]){
    axial(screen,.35,.46,s*.315,.144,.18,ST);
    axial(screen,.35,.46,s*.404,.107,.02,DK);
  }
  B(screen,.145,.1,.165,shadow,.35,.61,0);
  B(g,.27,.49,.285,ST,.37,3.995,1.35);
  B(g,.025,.39,.235,0xd5dfe0,.51,3.995,1.35);
  for(const s of [-1,1])C(g,.033,.033,.026,s===1?red:0x17734c,.538,3.971,1.35+s*.056).rotation.z=Math.PI/2;
  tube(g,[[.42,3.8,1.35],[.48,3.54,1.19],[.54,3.55,.73],[.35,3.66,0]],.016,DK);
  // Sloped underflow collector feeding the fine screen.
  B(g,1.22,.126,2.65,frame,-.015,3.84,0);
  for(const s of [-1,1]){
    B(g,.038,.386,2.36,red,-.12+s*.263,3.627,0).rotation.z=-s*.73;
    B(g,.91,.315,.04,red,-.12,3.65,s*1.14);
  }
  pipe(g,[[-.31,3.05,0],[-.31,1.15,0]],.097,PC);
  // Lower header supplies the tangential inlets, upper header collects overflow.
  for(const [y,r] of [[4.62,.105],[5.23,.145]]){
    axial(g,-.465,y,0,r,2.76,frame);
    for(const s of [-1,1]){
      axial(g,-.465,y,s*1.38,r+.043,.052,shadow);
      axial(g,-.465,y,s*1.411,r,.025,red);
      for(let k=0;k<6;k++){
        const angle=k*Math.PI/3;
        axial(g,-.465+(r+.019)*Math.cos(angle),y+(r+.019)*Math.sin(angle),s*1.416,.014,.025,ST);
      }
    }
  }
  for(let i=0;i<8;i++){
    const offset=(i-3.5)*.293;
    const cone=local(g,'Desilter cone',.118,0,offset);
    C(cone,.128,.128,.222,red,0,4.585,0,24,.38,.32);
    C(cone,.127,.047,.402,red,0,4.277,0,24,.4,.34);
    C(cone,.054,.037,.128,shadow,0,4.023,0);
    C(cone,.079,.126,.071,red,0,4.728,0);
    for(const [y,r] of [[4.476,.133],[4.102,.06],[4.808,.075]])C(cone,r,r,.028,silver,0,y,0,20,.74,.28);
    pipe(cone,[[-.583,4.62,.073],[-.05,4.62,.073]],.042,red);
    tube(cone,[[0,4.741,0],[0,4.97,0],[-.058,5.134,0],[-.21,5.224,0],[-.583,5.23,0]],.059,red);
    C(cone,.077,.077,.035,DK,0,4.868,0);
    B(cone,.044,.052,.044,ST,.063,4.87,0);
  }
  const feed=[[-1.65,1,3.05],[-1.65,2.97,3.05],[-1.65,4.62,3.05],[-1.65,4.62,1.67],[-.465,4.62,1.67],[-.465,4.62,1.38]];
  const outlet=[[-.465,5.23,-1.38],[-.465,5.23,-1.65],[-.95,5.23,-1.65],[-.95,1.2,-1.65]];
  pipe(g,feed,.075,PC);pipe(g,outlet,.081,frame);
  B(g,.91,.1,.55,DK,-1.465,2.69,3.05);
  C(g,.218,.218,.27,red,-1.65,2.966,3.05).rotation.z=Math.PI/2;
  C(g,.17,.17,.5,MB,-1.256,2.966,3.05).rotation.z=Math.PI/2;
  for(const a of [-1.49,-1.08])C(g,.18,.18,.04,DK,a,2.966,3.05).rotation.z=Math.PI/2;
  chute(x+.87,3.06,z,.81,30.1,2.05);chute(30.1,2.05,z,.81);
  route([...feed,[-.465,4.62,.22],[.118,4.62,.22]],0xc9a46a,2.5,1.65);
  route([[.118,4.62,.146],[.118,4.99,.146],[-.058,5.2,.146],[-.465,5.23,.146],...outlet],0xc9a46a,2,1.6);
  route([[.118,4.62,.146],[.118,3.87,.146],[-.12,3.44,0],[-.12,3.21,0],[.87,3.14,0],[30.1-x,2.13,0],[PIT_X-x,1.13,0]],0x3b3835,1.5,1.2);
  route([[-.12,3.21,0],[-.31,3.05,0],[-.31,1.15,0]],0xc9a46a,1.5,1.1);
  label('5b  DESILTER + FINE SCREEN',x,6.35,z,'#b12a23');
  return t=>{
    screen.position.x=.006*Math.cos(39*t);
    screen.position.y=screen.userData.rest.y+.008*Math.sin(39*t)
  }
}
