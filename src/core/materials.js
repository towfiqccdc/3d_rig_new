const rigColors = Object.freeze({
  frameSteel: 0x4b535b,
  red: 0xc81e1e,
  charcoal: 0x2b3036,
  darkSteel: 0x474f58,
  grey: 0x6b7280,
  steel: 0x9aa3ad,
  ink: 0x111827,
  yellow: 0xf2b705,
  white: 0xffffff,
  blue: 0x1d4ed8,
  offWhite: 0xf4f6f6,
  paleGrey: 0xe5e7eb,
  alloy: 0x8d949b,
  pipeGrey: 0x59636d,
  brightRed: 0xdc2626,
  graphite: 0x30353a,
  slate: 0x5f6f8a,
  blackSteel: 0x23272b,
  motorBlue: 0x2a62b0,
  darkFrame: 0x3a4048,
});

// Shared surfaces are immutable. Clone before changing a single mesh.
const mat = (() => {
  const cache = new Map();
  return (color, metalness = .3, roughness = .7) => {
    const key = [color, metalness, roughness].join('/');
    if (!cache.has(key)) {
      cache.set(key, new THREE.MeshStandardMaterial({color, metalness, roughness}));
    }
    return cache.get(key);
  };
})();
