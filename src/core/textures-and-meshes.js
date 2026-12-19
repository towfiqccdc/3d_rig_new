// ---- procedural tileable textures (value noise): desert sand and compacted gravel ----
function rnd(i,j,s){let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}
function vn(x,y,p,s){const xi=Math.floor(x*p),yi=Math.floor(y*p),xf=x*p-xi,yf=y*p-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),x0=xi%p,y0=yi%p,x1=(xi+1)%p,y1=(yi+1)%p,a=rnd(x0,y0,s),b=rnd(x1,y0,s),c=rnd(x0,y1,s),d=rnd(x1,y1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s,o,b){let a=.5,t=0;for(let k=0;k<o;k++){t+=a*vn(x,y,b*(1<<k),s);a*=.5}return t/(1-Math.pow(.5,o))}
function mkTex(S,fn){const c=document.createElement('canvas');c.width=c.height=S;const q=c.getContext&&c.getContext('2d');if(!q||!q.createImageData)return null;const im=q.createImageData(S,S),d=im.data;
for(let y=0;y<S;y++)for(let x=0;x<S;x++){const v=fn(x/S,y/S,x,y),i=(y*S+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}q.putImageData(im,0,0);
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=(renderer.capabilities&&renderer.capabilities.getMaxAnisotropy)?Math.min(8,renderer.capabilities.getMaxAnisotropy()):1;return t}
const SANDT=mkTex(512,(u,v,px,py)=>{const n=fbm(u,v,3,5,4),rip=.5+.5*Math.sin(Math.PI*2*(24*u+8*n)),sp=rnd(px,py,9);let k=.78+.42*n+.07*(rip-.5)+.09*(sp-.5);if(sp>.993)k*=.6;else if(sp<.005)k*=1.2;
return[Math.min(255,186*k),Math.min(255,160*k),Math.min(255,128*k)]});if(SANDT)SANDT.repeat.set(90,90);
// Compacted aggregate. Mottling and rounded inclusions are albedo only.
const GRAVT=mkTex(768,(u,v,x,y)=>{
 const n=fbm(u,v,5,5,3),q=rnd(x,y,91),ix=Math.floor(x/8),iy=Math.floor(y/8);
 const dx=x%8-2-4*rnd(ix,iy,36),dy=y%8-2-4*rnd(ix,iy,38);
 const r=.9+2.2*rnd(ix,iy,12),grain=Math.max(0,Math.min(1,(r-Math.hypot(dx,dy*1.24))+.42));
 const b=48*(n-.5)+17*(q-.5)+grain*(rnd(ix,iy,3)*105-55)+11*(rnd(x>>1,y>>1,73)-.5);
 return [129+b,118+b,103+b]
});if(GRAVT)GRAVT.repeat.set(26,20.43);
function G(id,x=0,y=0,z=0,p=scene){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);if(id){g.userData.id=id;(reg[id]=reg[id]||[]).push(g)}return g}
function add(p,geo,c,x,y,z,m,r){const o=new THREE.Mesh(geo,typeof c==='number'?mat(c,m,r):c);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
// Share immutable vertex buffers only. Clone geometry before editing a single mesh.
const sharedPrimitives = new WeakSet();
function primitiveFactory(Geometry) {
  const cache = new Map();
  return (...dimensions) => {
    if (!dimensions.every(Number.isFinite)) return new Geometry(...dimensions);
    const key = dimensions.join('/');
    if (cache.has(key)) return cache.get(key);
    const geometry = new Geometry(...dimensions);
    if (cache.size < 2048) {
      cache.set(key, geometry);
      sharedPrimitives.add(geometry);
    }
    return geometry;
  };
}
const boxGeometry = primitiveFactory(THREE.BoxGeometry);
const cylinderGeometry = primitiveFactory(THREE.CylinderGeometry);
const B=(p,w,h,d,c,x=0,y=0,z=0,m,r)=>add(p,boxGeometry(w,h,d),c,x,y,z,m,r);
const C=(p,rt,rb,h,c,x=0,y=0,z=0,s=24,m,r)=>add(p,cylinderGeometry(rt,rb,h,Math.max(16,s)),c,x,y,z,m,r);
// Smooth, subtly irregular geology instead of unmistakable low-poly game rocks.
function naturalRockGeometry(radius=1,detail=2){
 const geo=new THREE.SphereGeometry(radius,Math.max(12,detail*8),Math.max(8,detail*5));
 const pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i)/radius,y=pos.getY(i)/radius,z=pos.getZ(i)/radius;
  const n=1+.075*Math.sin(x*7.1+y*3.7+z*5.3)+.045*Math.sin(y*11.3-z*6.2+x*4.4)+.025*Math.cos(z*17+x*8);
  pos.setXYZ(i,x*radius*n,y*radius*n,z*radius*n);
 }
 geo.computeVertexNormals(); return geo;
}
function strut(a,b,r,c,p){const d=b.clone().sub(a),o=add(p,new THREE.CylinderGeometry(r,r,d.length(),12),c,0,0,0);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())}
