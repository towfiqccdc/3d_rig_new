// Positions are signed 16-bit values over the recorded bounding box.
// Indices follow immediately in the same little-endian buffer.
function decodeRigMesh(name, {mn, mx, n, ni}) {
  const raw = atob(rigGeometry[name]);
  if (raw.length !== 6*n + 2*ni) throw new Error('Invalid mesh size for ' + name);
  const bytes = new Uint8Array(raw.length);
  for (let i=0; i<raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const q = new Int16Array(bytes.buffer, 0, n*3);
  const ix = new Uint16Array(bytes.buffer, n*6, ni);
  const p = new Float32Array(n*3);
  for (let i=0; i<p.length; i++) {
    const k = i%3;
    p[i] = mn[k] + (q[i]+32768)/65535 * (mx[k]-mn[k]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.name = name;
  geometry.setAttribute('position', new THREE.BufferAttribute(p,3));
  geometry.setIndex(new THREE.BufferAttribute(ix,1));
  geometry.computeVertexNormals();
  return { geometry, p, ix };
}
