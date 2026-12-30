/* Mission-only changes. Build after the walking collision grid is populated. */
window.buildHuntModels = function () {
  const T = THREE, v = (...a) => new T.Vector3(...a);
  scene.updateMatrixWorld(true);
  function expect(value, name) {
    if (!value) throw new Error('First shift could not locate ' + name);
    return value;
  }

  // Leave the spatial grid intact. A disabled item's broad-phase bounds are
  // below the site, and its local transform follows those bounds.
  function removeParts(parts, box) {
    const center = box.getCenter(v());
    const items = WK.gather(center.x, center.z, 3).filter(it => parts.includes(it.m));
    const original = items.map(it => [it,it.box.clone(),it.inv.clone()]);
    const visible = parts.map(o => o.visible);
    return {box, set(active) {
      parts.forEach((o,i) => o.visible = !active && visible[i]);
      for (const [it,b,m] of original) {
        it.box.copy(b);
        it.inv.copy(m);
        if (active) {
          it.box.translate(v(0,-500,0));
          it.inv.multiply(new T.Matrix4().makeTranslation(0,500,0));
        }
      }
    }};
  }

  // Individual steel half-bands and their return legs, leaving the common rack.
  const bottle = expect(scene.getObjectByName('oxygen storage')?.children.find(o =>
    o.name === 'oxygen cylinder' && o.position.x === -.245), 'oxygen rack');
  const bands = bottle.children.filter(o => o.geometry.parameters.height === .035);
  expect(bands.length === 6,'restraints');
  const restraints = removeParts(bands, new T.Box3().setFromObject(bottle).expandByScalar(.075));
  // The loose bottle stands forward on the rack deck, clear of the rear bands.
  const home=bottle.position.clone(), origin=bottle.getWorldPosition(v());
  const shift=bottle.parent.localToWorld(home.clone().add(v(0,0,.36))).sub(origin);
  const solids=WK.gather(origin.x,origin.z,2).filter(it=>it.m.parent===bottle&&!bands.includes(it.m))
    .map(it=>[it,it.box.clone(),it.inv.clone()]);
  const cylinder={box:restraints.box.clone(),set(active){
    restraints.set(active);
    bottle.position.copy(home);
    if(active)bottle.position.z+=.36;
    bottle.updateMatrixWorld(true);
    this.box.copy(restraints.box);
    if(active)this.box.translate(shift);
    for(const [it,b,m] of solids){
      it.box.copy(b);it.inv.copy(m);
      if(active){
        it.box.translate(shift);
        it.inv.multiply(new T.Matrix4().makeTranslation(-shift.x,-shift.y,-shift.z));
      }
    }
  }};

  // Tank 4 has four independently built bays from local z=5.95 to .60.
  const tank = expect(reg.tank4.find(g => Math.abs(g.position.z - (-12.6 + tankShiftZ)) < .001),'tank 4');
  const pitch = (5.95-.60)/4;
  const rails = tank.children.filter(o => o.position.x === -1.55 &&
    Math.abs(o.position.z - (5.95-1.5*pitch)) < .001 &&
    o.geometry?.parameters.radiusTop === .03);
  expect(rails.length === 2,'west rail bay');
  const edge = tank.localToWorld(v(-1.55,3.14,5.95-1.5*pitch));
  const rail = removeParts(rails,new T.Box3().setFromCenterAndSize(edge,v(.35,1.2,pitch)));

  const gate = expect(F.children.find(o => o.position.z === 9.4 && o.position.y === FH &&
    o.children.some(c => c.children.some(m => m.isInstancedMesh && m.count === 40))), 'V-door');
  const barrier = expect(gate.children.find(o => o.userData.nostand),'gate collider');
  const links = gate.children.find(c => c !== barrier);
  const chain = removeParts([links,barrier],new T.Box3().setFromCenterAndSize(
    gate.localToWorld(v(0,.58,0)),v(3.6,1.2,.35)));

  // Workbook 026-002. Reuse the rig's sag and link spacing only for the
  // corrected photograph. The normal walk keeps its original geometry.
  const lowerChains=[.30,.60].map(drop=>{
    const row=links.clone();
    row.position.y-=drop;
    return row
  });
  chain.corrected=on=>{
    if(on)chain.set(false);
    for(const row of lowerChains){
      if(on)gate.add(row);else gate.remove(row)
    }
  };

  function mesh(group, geo, mat, x=0,y=0,z=0) {
    const m = new T.Mesh(geo,mat);
    m.position.set(x,y,z);
    m.receiveShadow = true;
    group.add(m);
    return m;
  }
  function prop(group) {
    group.userData.nocol = true;
    const box = new T.Box3().setFromObject(group).expandByScalar(.09);
    return {box,set(active) {
      if (active && !group.parent) scene.add(group);
      if (!active && group.parent) scene.remove(group);
    }};
  }

  // The lower lip of the suction valve over the liner, clear of the skid.
  function seepage() {
    const g = new T.Group();
    const [x,z] = siteLayout.oilYard;
    const {x:oldX,z:oldZ} = WK.S;
    let surface;
    try {
      WK.S.x = x+7.14;
      WK.S.z = z-2.95;
      surface = WK.groundAt(WK.gather(WK.S.x,WK.S.z,1),.2,false).y;
    } finally {
      WK.S.x = oldX;
      WK.S.z = oldZ;
    }
    g.position.set(x+6.44,Math.max(.2,surface)+.004,z-2.8);
    const wet = new T.MeshStandardMaterial({color:0x966634,roughness:.18,transparent:true,opacity:.78});
    const film = new T.MeshPhysicalMaterial({color:0x302215,roughness:.17,clearcoat:.85,
      clearcoatRoughness:.12,transparent:true,opacity:.93,depthWrite:false});
    // One continuous film, with a narrow tail directly under the drip.
    const rim = new T.CatmullRomCurve3([
      [-.08,0],[.01,-.1],[.24,-.13],[.38,-.29],[.46,-.48],[.82,-.53],
      [.97,-.59],[1.24,-.46],[1.19,-.26],[1.33,-.08],[1.2,.12],
      [.94,.16],[.81,.27],[.52,.19],[.41,.06],[.17,.03],[.01,.08]
    ].map(([a,b]) => v(a,0,b)),true);
    const outline = new T.Shape(rim.getPoints(128).map(p => new T.Vector2(p.x,-p.z)));
    const pool = mesh(g,new T.ExtrudeGeometry(outline,{depth:.0016,bevelThickness:.0008,
      bevelSize:.002,bevelSegments:2}),film,0,.0008,0);
    pool.rotation.x = -Math.PI/2;
    const drop = 1.23-g.position.y;
    const profile = [[.022,0],[.009,.009],[.003,.025],[.004,.48],[.007,.87],
      [.009,.96],[.015,.99],[.015,1]].map(([r,t]) => new T.Vector2(r,t*drop));
    mesh(g,new T.LatheGeometry(profile,16),wet);
    const glint = new T.MeshStandardMaterial({color:0xb3925e,roughness:.12,transparent:true,opacity:.55});
    for (const r of [.024,.046,.071]) {
      const ripple = mesh(g,new T.TorusGeometry(r,.0025,6,40),glint,0,.004,0);
      ripple.rotation.x = Math.PI/2;
      ripple.renderOrder = 1;
    }
    for (const [a,b,r] of [[.04,.103,.017],[.11,-.134,.015],[.28,-.22,.024],
      [.33,-.31,.013],[.36,-.39,.031],[.42,.16,.018],[.96,.24,.023]]) {
      mesh(g,new T.SphereGeometry(r,14,8),film,a,0,b).scale.y = .003/r;
    }
    return prop(g);
  }

  // Sewn flat webbing in the clear strip between two transverse deck ribs.
  function webbing() {
    const g = new T.Group();
    g.position.copy(tank.localToWorld(v(7,2.64,8.95)));
    const cloth = new T.MeshStandardMaterial({color:0xff640e,roughness:.93,side:T.DoubleSide});
    const edgeMat = new T.MeshStandardMaterial({color:0x5e270b,roughness:.96,side:T.DoubleSide});
    const thread = new T.MeshStandardMaterial({color:0xefd4a0,roughness:1});
    const shade = new T.MeshBasicMaterial({color:0x17120f,transparent:true,opacity:.34,
      depthWrite:false,side:T.DoubleSide});
    // Sweep closed cross sections along the centreline. Project a slightly
    // wider footprint onto the plate to keep contact readable at low sun.
    function strap(points,width,base) {
      const path = new T.CatmullRomCurve3(points.map(p => v(...p)));
      const n = 84, verts = [], shadow = [], sides = [], top = [], footprint = [];
      for (let i=0;i<=n;i++) {
        const t=i/n, p=path.getPoint(t), d=path.getTangent(t);
        const normal=v(-d.z,0,d.x).normalize();
        for (const [across,up] of [[-1,0],[1,0],[1,.012],[-1,.012]]) {
          const q=p.clone().addScaledVector(normal,across*width/2);
          verts.push(q.x,q.y+up,q.z);
          if (!up) shadow.push(q.x+across*.011*normal.x,.001,q.z+across*.011*normal.z);
        }
        if (!i) continue;
        const a=4*i-4, b=2*i-2;
        for(let j=0;j<4;j++) {
          const l=a+j,r=a+(j+1)%4;
          (j===2?top:sides).push(l,r,l+4,r,r+4,l+4);
        }
        footprint.push(b,b+1,b+2,b+1,b+3,b+2);
      }
      function surface(coords,indices,material) {
        const geo = new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        mesh(g,geo,material).castShadow = material!==shade;
      }
      const end=4*n;
      sides.push(0,1,2,0,2,3,end,end+2,end+1,end,end+3,end+2);
      surface(verts,top,base);
      surface(verts,sides,edgeMat);
      surface(shadow,footprint,shade);
    }
    strap([[-.47,0,0],[-.26,0,0],[-.18,.015,.02],[-.095,.078,.07],
      [-.015,.012,.073],[.09,0,.01],[.17,.038,-.044],[.24,0,-.012],
      [.31,0,0],[.47,0,0]],.105,cloth);
    for (const s of [-1,1]) {
      strap([[.45*s,0,-.026],[.55*s,0,-.066],[.685*s,0,-.086],
        [.758*s,0,0],[.685*s,0,.086],[.55*s,0,.066],[.45*s,0,.026]],.049,cloth);
      strap([[.30*s,.012,0],[.46*s,.012,0]],.102,cloth);
      for (const [x1,z1,x2,z2] of [[.31,-.04,.45,-.04],[.31,.04,.45,.04],
        [.31,-.04,.45,.04],[.31,.04,.45,-.04],[.31,-.04,.31,.04],[.45,-.04,.45,.04]]) {
        const line=new T.LineCurve3(v(s*x1,.024,z1),v(s*x2,.024,z2));
        mesh(g,new T.TubeGeometry(line,1,.0022,5,false),thread);
      }
    }
    return prop(g);
  }
  return {diesel:seepage(),cylinder,rail,sling:webbing(),chain};
};
