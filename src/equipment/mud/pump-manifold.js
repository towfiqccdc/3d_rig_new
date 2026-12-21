function buildPumpManifold({G, PC, BL, ST, DK, HR, pipe, valve, gate, dial, label, fixed, pumpFeed}) {
  // pump manifold: check and plug valve on each pump branch, common header, pressure transducer and gauge, relief valve and bleed-off line to the tank, union to the line to the standpipe
  const pm=G('pumpmanifold');[14.1,14.9].forEach(x=>B(pm,.25,.18,11,DK,x,.09,-27.6,.6));[-32,-29,-26,-23].forEach(z=>B(pm,2.2,.14,.3,rigColors.frameSteel,14.5,.07,z,.6));
  pipe(pm,[[14.5,.9,-32.4],[14.5,.9,-22]],.2,HR);pipe(fixed.G('pumpmanifold'),pumpFeed,.2,HR);
  siteLayout.pumpStations.forEach(([,z])=>{pipe(pm,[[16.2,.9,z],[14.5,.9,z]],.14,HR);B(pm,.4,.34,.3,0x30363d,15.7,.9,z,.7,.4);B(pm,.1,.2,.2,rigColors.yellow,15.7,1.12,z);C(pm,.15,.15,.12,ST,15.45,.9,z,12,.6).rotation.z=Math.PI/2;gate(pm,15.0,.9,z,'x')});
  [-32.4,-22,-26.6].forEach(z=>C(pm,.27,.27,.06,ST,14.5,.9,z,14,.6).rotation.x=Math.PI/2);
  pipe(pm,[[14.5,1.1,-26.6],[14.5,1.7,-26.6]],.04,ST);dial(pm,14.4,1.85,-26.6);C(pm,.07,.07,.5,BL,14.8,1.2,-26.2,8,.5);B(pm,.12,.12,.12,0x1f2328,14.8,1.5,-26.2);
  pipe(pm,[[14.5,.9,-25.2],[13.8,.9,-25.2]],.1,HR);B(pm,.4,.4,.4,HR,13.5,.9,-25.2,.5,.5);C(pm,.14,.14,.8,rigColors.red,13.5,1.5,-25.2,12,.5);add(pm,new THREE.SphereGeometry(.17,10,8),0x7a1313,13.5,1.95,-25.2,.5,.5);
  pipe(pm,[[13.2,.9,-25.2],[12.6,.9,-25.2],[12.6,.35,-25.2],[12.6,.35,-19],[22.4,.35,-19]],.1,PC);pipe(pm,[[14.5,.9,-23.8],[12.6,.9,-23.8],[12.6,.9,-25.2]],.09,PC);gate(pm,13.5,.9,-23.8,'x',0x2f6b4b);label('PUMP MANIFOLD',14.5,4,-27,'#be123c');
}
