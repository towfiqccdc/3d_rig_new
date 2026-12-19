function secPost(i,x,z){const sg=G('secpost'+i,x,0,z),fx=x<0?1:-1,fz=z<0?1:-1,D=0xe8ebee,K=rigColors.graphite;
B(sg,2.2,.16,2.2,0x8f8a7e,0,.08,0,.1,.9);B(sg,1.7,2.3,1.7,D,0,1.31,0,.3,.6);B(sg,2,.12,2,K,0,2.52,0,.4,.6);B(sg,1.8,.1,.06,0x0a3d91,0,2.64,0);
B(sg,.06,.95,1.2,0x7aa7c7,fx*.86,1.55,0,.9,.2);B(sg,1.2,.95,.06,0x7aa7c7,0,1.55,fz*.86,.9,.2);B(sg,.9,2,.06,K,-fx*.3,1.2,-fz*.86,.5,.5);
C(sg,.07,.07,.35,K,0,2.8,0,8,.5);B(sg,.28,.12,.28,0xf5c400,0,3.05,0,.3,.4);
B(sg,1.1,.3,.5,0xeceff2,0,1.65,fz*1.1);// small desk/log board is outside: shield for the guard
C(sg,.04,.04,1.1,K,fx*1.5,.55,fz*1.4,6,.6);const am=B(sg,2.2,.08,.08,rigColors.red,fx*1.5,1.1,fz*.6+0,.3,.5);am.rotation.y=Math.PI/2;B(sg,.5,.5,.04,0x0a3d91,-fx*.6,1.8,fz*1.06);
C(sg,.04,.04,3.4,K,fx*1.5,1.7,-fz*1.4,6,.6);B(sg,.34,.22,.34,0xfff3b0,fx*1.5,3.4,-fz*1.4,.2,.5)}
function chemStore(x0,z0,w,d){const g=G('chemstore',0,0,0),x1=x0+w,z1=z0+d,mx=(x0+x1)/2,mz=(z0+z1)/2,hh=4.2,BL=0x1e5fd0,WL=0xd9dee3,RB=0xc4cad1,YE=rigColors.yellow,RD=rigColors.red,K=rigColors.graphite,ST=rigColors.frameSteel;
// concrete apron, bund kerb, closed walls with ribs, flat blue roof with parapet
B(g,w+3,.12,d+3,0xb7ad98,mx,.06,mz,.1,.9);B(g,w,.3,d,0x8d8a82,mx,.15,mz,.1,.9);
B(g,w-.1,hh-.3,d-.1,WL,mx,.3+(hh-.3)/2,mz,.3,.7);
for(let i=0;i<=Math.floor(w/.35);i++){const x=x0+.15+i*.35;[z0+.02,z1-.02].forEach(z=>B(g,.08,hh-.5,.05,RB,x,.3+(hh-.3)/2,z,.3,.7))}
for(let i=0;i<=Math.floor(d/.35);i++){const z=z0+.15+i*.35;[x0+.02,x1-.02].forEach(x=>B(g,.05,hh-.5,.08,RB,x,.3+(hh-.3)/2,z,.3,.7))}
// pitched (triangular gable) blue corrugated tin roof along the length, gable ends closed in tin
const rise=(d/2)*Math.tan(15*Math.PI/180),ang=15*Math.PI/180,Lp=(d/2+.45)/Math.cos(ang),RT=0x2563c9;
[[1,1],[-1,-1]].forEach(q=>{const gp=new THREE.Group();gp.position.set(mx,hh+rise+.02,mz);gp.rotation.x=q[1]*ang;g.add(gp);const zc=q[0]*Lp/2;
B(gp,w+.9,.05,Lp,BL,0,-.03,zc,.6,.35);for(let i=0;i<=Math.floor((w+.8)/.28);i++)B(gp,.08,.06,Lp,RT,-(w+.8)/2+i*.28,.015,zc,.6,.3);B(gp,w+.9,.1,.05,0x1747a6,0,-.03,q[0]*Lp,.5,.4)});
B(g,w+.9,.12,.5,0x1747a6,mx,hh+rise+.1,mz,.6,.35);
[x0,x1].forEach(x=>{const sh=new THREE.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(0,rise);sh.lineTo(-d/2,0);const m=add(g,new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false}),WL,x-.06,hh,mz,.3,.7);m.rotation.y=Math.PI/2;});
[-1,1].forEach(u=>{C(g,.16,.16,.5,rigColors.frameSteel,mx+u*(w/4),hh+rise+.45,mz,12,.5);C(g,.22,.22,.06,rigColors.graphite,mx+u*(w/4),hh+rise+.75,mz,12,.5)});
// doors on the front (+z) face: roller shutter, personnel door; louvres and wall lights
const zf=z1+.06;B(g,3.2,3.0,.1,K,x0+w*.35,.3+1.5,zf,.4,.6);for(let k=0;k<17;k++)B(g,3.1,.05,.04,0xa0a6ad,x0+w*.35,.4+k*.17,zf+.06,.7,.4);B(g,3.5,.2,.7,0x1747a6,x0+w*.35,3.5,zf+.35,.3,.6);
B(g,1.1,2.2,.1,K,x0+w*.7,.3+1.1,zf,.4,.6);B(g,.95,2.1,.06,0xa56a2c,x0+w*.7,.3+1.1,zf+.06,.4,.6);B(g,.1,.05,.08,0xd1d5db,x0+w*.7+.35,1.3,zf+.12,.8,.3);B(g,1.3,.1,.5,0x1747a6,x0+w*.7,2.65,zf+.3);
for(let k=0;k<5;k++)B(g,1.4,.06,.03,K,x0+w*.88,2.6+k*.14,zf+.04);[x0+w*.2,x0+w*.8].forEach(x=>{B(g,.3,.2,.12,0xfff3b0,x,3.5,zf+.1)});
// signs, eyewash, extinguishers, spill kit and drum stand outside; kerb ramp
mkSign('CHEMICAL STORE','Hazardous substances','Authorised persons only',x0+w*.52,2.3,z1+1.4,0,g);
C(g,.04,.04,1.1,ST,x0+w*.55+1.3,.55,z1+.5,6,.5);B(g,.35,.15,.35,0x15803d,x0+w*.55+1.3,1.1,z1+.5,.5,.4);B(g,.5,.3,.3,0x15803d,x0+w*.55+1.3,.9,z1+.2);
[x0+w*.55,x0+w*.9].forEach(x=>{C(g,.1,.1,.5,RD,x,.75,z1+.14,10,.4);C(g,.04,.04,.12,K,x,1.05,z1+.14,6,.5)});B(g,.8,.55,.5,YE,x0+w*.2,.55,z1+.4,.4,.6);
B(g,2.6,.2,1.6,0x8d8a82,x0+w*.35,.1,z1+1,.1,.9);
for(let k=0;k<3;k++)[0,1].forEach(r=>{C(g,.29,.29,.88,[rigColors.blue,rigColors.red,0xf59e0b][k],x1+1.2,.44+r*.9,z0+1+k*.8,16,.5)});
}
