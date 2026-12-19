function buildChokeManifold({G, BL, ST, DK, pipe, valve, gate, dial, label, fixed, chokeInlet}) {
  // ---- choke manifold between the rig and tank 1: choke line from the BOP in, to the gas buster and to the flare line out ----
  const cl=fixed.G('choke'),CK=0xa11616;pipe(cl,chokeInlet,.11,CK);[9.5,12].forEach(x=>C(cl,.06,.06,2,ST,x,1,1.6,8,.6));valve(cl,13.5,1.5,1.6);
  const ck=G('choke',20.4,0,4.2),cy=.9;[-2.3,2.3].forEach(x=>[-1.3,1.3].forEach(z=>B(ck,.3,.12,.3,rigColors.frameSteel,x,.06,z)));[-1.3,1.3].forEach(z=>B(ck,5.6,.16,.18,DK,0,.14,z,.6));[-2.2,-.7,.8,2.2].forEach(x=>B(ck,.2,.14,2.9,DK,x,.14,0,.6));
  pipe(ck,[[-2.9,cy,-1.2],[-2,cy,-1.2]],.13,CK);C(ck,.17,.17,3,0x7a1313,-2,cy,0,14,.5).rotation.x=Math.PI/2;[-1.2,1.2].forEach(z=>[-1.5,1.5].forEach(()=>0));
  [[-1.2,'manual'],[0,'bypass'],[1.2,'hyd']].forEach(q=>{const z=q[0];pipe(ck,[[-2,cy,z],[1.8,cy,z]],.12,CK);gate(ck,-1.0,cy,z,'x');gate(ck,1.1,cy,z,'x');
  if(q[1]=='manual'){B(ck,.55,.5,.4,0x30363d,.05,cy,z,.7,.4);C(ck,.07,.07,.5,ST,.05,cy+.45,z,8,.6);C(ck,.04,.04,.4,ST,.05,cy+.9,z,6,.7);add(ck,new THREE.TorusGeometry(.22,.03,6,18),rigColors.yellow,.05,cy+1.1,z,.5,.5).rotation.x=Math.PI/2}
  if(q[1]=='hyd'){B(ck,.55,.5,.4,0x30363d,.05,cy,z,.7,.4);C(ck,.12,.12,.9,BL,.05,cy+.75,z,14,.5);C(ck,.06,.06,.4,ST,.05,cy+1.4,z,8,.7);B(ck,.3,.18,.12,0x1f2328,.05,cy+1.2,z+.3);C(ck,.03,.03,1,rigColors.ink,.3,cy+.4,z+.3,6,.9).rotation.z=.6}});
  gate(ck,-.2,cy,0,'x');
  pipe(ck,[[1.8,cy,-1.4],[1.8,cy,1.4]],.13,CK);pipe(ck,[[-2,cy+.17,-1.2],[-2,cy+.7,-1.2]],.04,ST);dial(ck,-2.1,cy+.85,-1.2);pipe(ck,[[1.8,cy+.17,1.2],[1.8,cy+.7,1.2]],.04,ST);dial(ck,1.7,cy+.85,1.2);
  pipe(ck,[[1.8,cy,0],[2.3,cy,0]],.12,CK);pipe(ck,[[1.8,cy,1.4],[1.8,cy,1.5]],.12,CK);
  label('CHOKE MANIFOLD',20.4,5.2,4.2,'#a11616');
  return { cy, CK };
}
