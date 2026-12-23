function buildMudTanks({fittings, G, E, W, shM, YL, TL, TH, TB, TP, P3, PC, MB, ST, pipe, valve, label}) {
  // ---- tanks: roof walkway with handrails, stairs, weirs between compartments, mud fill, agitators (shell turns transparent in cutaway) ----
  function tank(n,cx,zc,nm,comps,o){const g=G('tank'+n,cx,0,zc),hz=TL/2;
  const wl=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),shM);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m)};
  wl(.08,TH,TL,-1.6,TB+TH/2,0);wl(.08,TH,TL,1.6,TB+TH/2,0);wl(3.2,TH,.08,0,TB+TH/2,hz);wl(3.2,TH,.08,0,TB+TH/2,-hz);wl(3.2,.08,TL,0,TB,0);wl(3.2,.08,TL,0,TP,0);B(g,3.4,.2,TL,0x3a3f44,0,.1,0,.6);
  for(let k=1;k<8;k++)[-1.64,1.64].forEach(x=>B(g,.02,TH,.03,rigColors.frameSteel,x,TB+TH/2,hz-k*1.5));
  comps.forEach((c,i)=>{
    fittings.compartment(g,n,i,c[0]-zc,c[1]-zc,c);
    for(const [x,z] of c[4])fittings.agitator(g,x-cx,z-zc);
  });
  if(n>=3)for(const z of (n===4?[-7.8,-17.1]:[-20.65,-29.6]))fittings.gun(g,n===3?1:-1,z-zc);
  const ps=(x,z)=>C(g,.035,.035,1.05,YL,x,TP+.52,z,6,.5),rl=(a,b)=>[1.05,.55].forEach(h=>strut(P3(a[0],TP+h,a[1]),P3(b[0],TP+h,b[1]),.03,YL,g));
  const sp=(a,b)=>{const k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5)),pt=i=>[a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k];for(let i=0;i<=k;i++){ps(...pt(i));if(i)rl(pt(i-1),pt(i))}};
  const side=(x,gaps)=>{let cur=hz-.05;(gaps||[]).forEach(q=>{if(cur>q[0])sp([x,cur],[x,q[0]]);cur=q[1]});sp([x,cur],[x,-hz+.05])};side(1.55,o.gE);side(-1.55,o.gW);
  [['n',hz-.05],['s',-hz+.05]].forEach(q=>{const t=o[q[0]],z=q[1];if(t=='rail')sp([-1.55,z],[1.55,z]);else if(t=='stair'){sp([-1.55,z],[-.6,z]);if(!o.nE)sp([.6,z],[1.55,z])}});
  const stair=(ex,ez,ux,uz,cut=0,gap=0)=>{const lx=Math.abs(uz),lz=Math.abs(ux),dc=3.12-cut*.24,yc=cut*.2;for(let k=cut;k<13;k++){const d=3.12-(k*.24+.12);B(g,ux?.26:1,.05,ux?1:.26,rigColors.frameSteel,ex+ux*d,.2*(k+1)-.03,ez+uz*d,.5)}
  [-.55,.55].forEach(s=>{strut(P3(ex+ux*dc+lx*s,.1+yc,ez+uz*dc+lz*s),P3(ex+lx*s,TP,ez+lz*s),.04,rigColors.frameSteel,g);const yh=gap&&s>0?(TP+1.05)-gap*((TP+1.05)-(1.1+yc))/(dc+.08):TP+1.05,dh=gap&&s>0?gap:0;// gap: the east handrail stops short of the top so the walkway deck can step onto the stair
  strut(P3(ex+ux*(dc+.08)+lx*s,1.1+yc,ez+uz*(dc+.08)+lz*s),P3(ex+ux*dh+lx*s,yh,ez+uz*dh+lz*s),.03,YL,g);C(g,.035,.035,1.05,YL,ex+ux*(dc+.08)+lx*s,.55+yc,ez+uz*(dc+.08)+lz*s,6,.5);if(dh)C(g,.035,.035,1.05,YL,ex+ux*dh+lx*s,yh-.52,ez+uz*dh+lz*s,6,.5)});
  if(cut){// pipe-crossing stair: the stair ends on a landing that spans the ground pipes, then steps down on the far side (north-pointing stair only)
  const LY=.2*(cut+1)-.005,d0=dc+.13,d1=5,Z=d=>ez+uz*d,nS=4,sh=(LY-.2)/nS;
  B(g,1.1,.06,d1-d0,rigColors.frameSteel,ex,LY-.03,Z((d0+d1)/2),.5);for(let d=d0+.2;d<d1;d+=.3)B(g,1.1,.02,.05,rigColors.charcoal,ex,LY+.005,Z(d));
  [d0+.3,d1-.3].forEach(d=>[-.5,.5].forEach(s=>C(g,.04,.04,LY-.2,rigColors.frameSteel,ex+s,.2+(LY-.2)/2,Z(d),8,.5)));
  B(g,1.1,.08,.1,rigColors.frameSteel,ex,LY-.1,Z(d0+.3));B(g,1.1,.08,.1,rigColors.frameSteel,ex,LY-.1,Z(d1-.3));
  for(let i=0;i<nS;i++){const d=d1+.13+i*.26,y=LY-(i+1)*sh;B(g,1,.05,.26,rigColors.frameSteel,ex,y-.025,Z(d),.5);B(g,1,.012,.04,rigColors.charcoal,ex,y+.003,Z(d+.1))}
  const dEnd=d1+.13+(nS-1)*.26+.13;[-.52,.52].forEach(s=>strut(P3(ex+s,LY-.05,Z(d1)),P3(ex+s,.22,Z(dEnd)),.035,rigColors.frameSteel,g));
  [-.55,.55].forEach(s=>{const x=ex+s;[1.05,.55].forEach(h=>{strut(P3(x,LY+h,Z(d0)),P3(x,LY+h,Z(d1)),.03,YL,g);strut(P3(x,LY+h,Z(d1)),P3(x,.22+h,Z(dEnd)),.03,YL,g)});
  [d0,(d0+d1)/2,d1].forEach(d=>C(g,.035,.035,1.05,YL,x,LY+.52,Z(d),6,.5));C(g,.035,.035,1.05,YL,x,.22+.52,Z(dEnd),6,.5)})}};
  if(o.n=='stair')stair(0,hz,0,1,o.xo||0,o.xo?1.2:0);if(o.s=='stair')stair(0,-hz,0,-1);if(o.w)stair(-1.6,0,-1,0);
  label(nm,cx,TP+4.4+(n%2)*1.6,zc,'#0f766e')}
  const D1=0x7a5a3a,D2=0x80623f,D3=0x8a6a45,D4=0x92724b,D5=0x9d7d52,D6=0xa9895a,D7=0xb3935f,D8=0xb99b66,D9=0xbfa06b;
  tank(1,E,0,'TANK 1 - SHAKER TANK',[[6,-.5,1.95,D1,[]],[-.5,-3.2,1.9,D2,[[E+1,-1.85]]],[-3.2,-6,1.85,D3,[[E+1,-4.6]]]],{n:'stair',nE:1,s:'open',gE:[[5.95,-5.9]],gW:[[5.02,4.58],[3.3,2.7]],xo:4});
  // ---- walkway extensions: pit-side deck along tanks 1-3 (right stack), cross bridges, and an aisle deck between the stacks that serves tanks 4-5 (left stack) ----
  // All decks are flush with the tank roofs. Shaker, desander, desilter and centrifuge chutes drop just outside the tank wall and run under the deck.
  {const w=G('tank1'),X0=30,X1=32,ZP=6.9,ZS=-31.2,DY=2.59,TOP=2.64,SD=0x6b737b,BM=rigColors.darkSteel,P3b=(x,y,z)=>new THREE.Vector3(x,y,z);
  const deck=(xa,xb,za,zb,beams)=>{const cx=(xa+xb)/2,cz=(za+zb)/2;B(w,xb-xa,.1,zb-za,SD,cx,DY,cz,.6,.5);for(let z=za+.3;z<zb;z+=.5)B(w,xb-xa,.025,.05,rigColors.charcoal,cx,TOP+.01,z);
  if(beams){[xa+.4,xb-.3].forEach(x=>B(w,.12,.25,zb-za,BM,x,2.42,cz,.6,.5));for(let z=za;z<=zb+.01;z+=1.5)B(w,xb-xa,.1,.1,BM,cx,2.45,z)}};
  deck(X0,X1,ZS,5.95,true);deck(29,X1,5.95,ZP,true);
  [6.7,5.7,.2,-2.5,-5.7,-9.5,-14.5,-16.2,-20,-23,-26,-29,-31].forEach(z=>B(w,.2,2.3,.2,BM,31.8,1.35,z,.6,.5));
  [6.7,.2,-5.7,-14.5,-23,-31].forEach(z=>strut(P3b(31.8,.4,z),P3b(30.3,2.35,z),.05,BM,w));
  const post=(x,z)=>C(w,.035,.035,1.05,YL,x,TOP+.52,z,6,.5),rail=(x0,z0,x1,z1)=>{[1.05,.55].forEach(h=>strut(P3b(x0,TOP+h,z0),P3b(x1,TOP+h,z1),.03,YL,w));const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/1.5));for(let i=0;i<=n;i++)post(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n);B(w,Math.abs(x1-x0)||.03,.1,Math.abs(z1-z0)||.03,YL,(x0+x1)/2,TOP+.05,(z0+z1)/2)};
  rail(31.95,ZS,31.95,ZP);rail(31.95,ZP-.05,29.05,ZP-.05);rail(31.95,ZS+.05,30.1,ZS+.05);
  [[-8.5,-7.5],[-12.35,-11.35],[-18.4,-17.2]].forEach(q=>rail(30.1,q[0],30.1,q[1]));
  // cross bridges between the tanks (flush with the roofs, no rails) and the aisle deck between the two stacks
  deck(25.6,30,-6.75,-5.85,true);deck(26.8,30,-19.35,-18.45,true);deck(25.6,26.8,-31.4,-6.75,true);
  rail(25.6,-5.9,26.8,-5.9);rail(25.6,-5.9,25.6,-6.55);rail(25.6,-31.35,26.8,-31.35);
  label('WALKWAY EXTENSION (chutes run underneath)',31,TOP+3,0,'#0f766e')}
  tank(2,E,-12.6,'TANK 2 - CLEANING TANK',[[-6.6,-9.6,1.8,D4,[[E-.9,-7]]],[-9.6,-13.8,1.75,D5,[[E-.9,-11.2]]],[-13.8,-18.6,1.7,D6,[[E-1,-17.9]]]],{n:'open',s:'open',gE:[[5.9,-5.9]],gW:[[5.9,-5.9]]});
  tank(3,E,-25.2,'TANK 3 - CLEAN MUD (STORAGE)',[[-19.2,-31.2,1.65,D7,[[E,-22.5],[E,-28]]]],{n:'open',s:'stair',nE:1,gE:[[5.9,-5.9]],gW:[[5.9,-5.9]]});
  tank(4,W,-12.6,'TANK 4 - RESERVE (STORAGE)',[[-6.6,-18.6,1.5,D9,[[W,-9.5],[W,-15.5]]]],{n:'rail',s:'open',gE:[[5.9,-5.9]],gW:[[.6,-.6]],w:1});
  tank(5,W,-25.2,'TANK 5 - ACTIVE / MIXING (STORAGE)',[[-19.2,-24.8,1.6,D8,[[W+.9,-23.3]]],[-24.8,-31.2,1.55,D9,[[W,-28]]]],{n:'open',s:'stair',gE:[[5.9,-5.9]]});
  [[W,-18.9,'tank5']].forEach(q=>{const br=G(q[2],q[0],TP,q[1]);B(br,1.6,.08,.9,0x4a525a,0,0,0);[-.8,.8].forEach(x=>{[-.45,.45].forEach(z=>C(br,.035,.035,1.05,YL,x,.52,z,6,.5));[1.05,.55].forEach(h=>strut(P3(x,h,-.45),P3(x,h,.45),.03,YL,br))})});
  // ten 8 kg dry-powder extinguishers strapped to the yellow handrails: six on the walkway rail (x 31.95), four on the west rails of tanks 4 and 5
  {const fe=G(null,0,0,0),top=2.64,clip=(x,z,dx)=>B(fe,.13,.04,.07,rigColors.darkSteel,x+dx*.065,top+.46,z,.5,.5);
   [24,20,16,12,8,3].forEach(i=>{const z=-31.2+i*(38.1/26);fireExt('dcp',fe,31.82,top,z,-Math.PI/2);clip(31.95,z,-1)});
   [-9.1,-16.1,-22.2,-28.2].forEach(z=>{fireExt('dcp',fe,W-1.42,top,z,Math.PI/2);clip(W-1.55,z,1)})}
  const eq=G('tank3');pipe(eq,[[E,1,-18],[E,1,-19.8]],.11,PC);valve(eq,E,1,-18.9);[-22.5,-28].forEach(z=>{pipe(eq,[[25.2,1,z],[27.2,1,z]],.11,PC);valve(eq,26.2,1,z)});const e4=G('tank4');pipe(e4,[[25.2,1,-12.6],[27.2,1,-12.6]],.11,PC);valve(e4,26.2,1,-12.6);pipe(e4,[[W,1,-18],[W,1,-19.8]],.11,PC);valve(e4,W,1,-18.9);
}
