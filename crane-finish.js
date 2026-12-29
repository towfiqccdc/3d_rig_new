(() => {
  const lift = 0.09;
  // Local X, Z and bottom elevation of the four deployed floats.
  const feet = [
    [-2.5305, 3.0345, .055], [-2.8105, -2.7875, .057],
    [5.333, -2.7975, .002], [5.6345, 3.03, .017]
  ];

  function addPads(crane) {
    const outline = new THREE.Shape();
    outline.moveTo(-.53, -.58);
    for (let i = 0; i < 4; i++) {
      const angle = i * Math.PI / 2;
      outline.absarc(i < 2 ? .53 : -.53, i === 0 || i === 3 ? -.53 : .53,
        .05, angle - Math.PI / 2, angle, false);
    }
    outline.closePath();
    const pixels = new Uint8Array(16 * 16 * 4);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const groove = (x + y) % 16 < 2 || (x - y + 16) % 16 < 2;
        pixels.set(groove ? [105,105,105,255] : [255,255,255,255], (16*y+x)*4);
      }
    }
    const grip = new THREE.DataTexture(pixels, 16, 16);
    grip.wrapS = grip.wrapT = THREE.RepeatWrapping;
    grip.repeat.set(14, 14);
    grip.generateMipmaps = grip.needsUpdate = true;
    grip.minFilter = THREE.LinearMipmapLinearFilter;
    const rubber = new THREE.MeshStandardMaterial({
      color: 0x17191c, roughness: .87, map: grip, bumpMap: grip, bumpScale: .002
    });
    for (const [x, z, bottom] of feet) {
      const geometry = new THREE.ExtrudeGeometry(outline, {
        depth: lift + bottom - .04, bevelSize: .02, bevelThickness: .02,
        bevelSegments: 3, curveSegments: 4
      });
      geometry.rotateX(-Math.PI / 2);
      const pad = new THREE.Mesh(geometry, rubber);
      pad.name = 'Outrigger pad';
      pad.position.set(x, .02, z);
      pad.castShadow = pad.receiveShadow = true;
      crane.add(pad);
    }
  }

  function finish() {
    const crane = reg.crane?.[0];
    const model = crane?.children.find(child => child.userData.nocol)?.children[0];
    if (!model) return;
    clearInterval(timer);
    if (!model.isMesh) model.position.y += lift;
    model.traverse(node => {
      if (!node.isMesh) return;
      for (const material of [].concat(node.material)) {
        if (material.name.includes('Color_G11') ||
            (node === model && material.color.getHex() === 0x2e9a2e)) {
          material.color.setHex(0x004aca);
        }
      }
    });
    addPads(crane);
  }
  const timer = setInterval(finish, 100);
  finish();
})();
