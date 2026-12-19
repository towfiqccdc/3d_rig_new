const baskets=[];
// The supplied guide texture has a yellow helmet. Only the player keeps it; every other person calls this to get a red one.
// The yellow pixels are recoloured once on a canvas copy of the texture and shared by all other people.
function redHelmet(m){
 m.traverse(o=>{
  if(!o.isMesh||!o.material||!o.material.map||!o.material.map.image)return;
  const mat=o.material.clone(),src=mat.map;
  if(!window.__redHelmetCanvas){
   const im=src.image,w=im.width||im.naturalWidth,h=im.height||im.naturalHeight;
   if(!w||!h)return;
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const q=c.getContext('2d');q.drawImage(im,0,0);
   const d=q.getImageData(0,0,w,h),a=d.data;
   for(let i=0;i<a.length;i+=4){
    const r=a[i],g=a[i+1],b=a[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);
    if(mx<140||mx-mn<.5*mx)continue;
    let hue;
    if(mx===r)hue=60*(((g-b)/(mx-mn)+6)%6);else if(mx===g)hue=60*((b-r)/(mx-mn)+2);else continue;
    if(hue<40||hue>72)continue;
    const v=mx/255;a[i]=Math.min(255,215*v+20);a[i+1]=18*v;a[i+2]=25*v
   }
   q.putImageData(d,0,0);window.__redHelmetCanvas=c
  }
  const t=src.clone();t.image=window.__redHelmetCanvas;t.needsUpdate=true;mat.map=t;mat.needsUpdate=true;o.material=mat
 });
 return m
}
// Extend the supplied five-bone skin. Blend across a short band at the elbow and knee.
function jointRig(m,field=true){
 let o;m.traverse(n=>{if(n.isSkinnedMesh)o=n});if(!o||m.getObjectByName('shinL'))return m;
 const bones=o.skeleton.bones.slice(),{position:v,skinIndex:j,skinWeight:w}=o.geometry.attributes;
 for(const s of ['L','R'])for(const arm of [false,true]){
 const root=m.getObjectByName((arm?'arm':'leg')+s),idx=bones.indexOf(root);if(idx<0)continue;
 const b=new THREE.Bone();b.name=(arm?'fore':'shin')+s;b.position.y=arm?-.307:-.39;root.add(b);
 const n=bones.push(b)-1;
 for(let k=0;k<v.count;k++){
 const a=sm(-.065,.065,root.position.y+b.position.y-v.getY(k));
 if(!a)continue;
 const off=k*4;
 for(let q=0;q<4;q++)if(j.array[off+q]===idx&&w.array[off+q]>0){
 let h=0;while(h<4&&w.array[off+h]>0)h++;
 if(a>=1||h===4){if(a>.5)j.array[off+q]=n}
 else{j.array[off+h]=n;w.array[off+h]=w.array[off+q]*a;w.array[off+q]*=1-a}
 break}
 }
 }
 m.updateMatrixWorld(true);o.bind(new THREE.Skeleton(bones));
 if(field){
 // Tint the hand vertices, preserving finger geometry and skin weights.
 const colors=new Float32Array(v.count*3).fill(1);
 for(let i=0;i<v.count;i++){
 let fore=0;for(let h=0;h<4;h++)if(bones[j.array[4*i+h]]?.name.startsWith('fore'))fore+=w.array[4*i+h];
 if(fore>.3&&v.getY(i)<.91)colors.set([.07,.11,.14],3*i)
 }
 o.geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
 o.material=o.material.clone();o.material.vertexColors=true;o.material.needsUpdate=true;
 const frame=0x1c2730,visor=new THREE.MeshStandardMaterial({color:0x50707b,roughness:.21,metalness:.19,transparent:true,opacity:.77});
 for(const side of [-1,1]){
 const lens=add(m,new THREE.SphereGeometry(1,16,10),visor,side*.037,1.596,.104);
 lens.scale.set(.04,.021,.009);lens.rotation.y=side*.32;
 B(m,.078,.006,.008,frame,side*.037,1.615,.105).rotation.y=side*.31;
 B(m,.006,.007,.105,frame,side*.077,1.61,.043).rotation.y=-side*.07;
 }
 B(m,.021,.007,.009,frame,0,1.606,.116)
 }
 j.needsUpdate=w.needsUpdate=true;return m
}
function stride(g,S,w){
 const model=g.children.find(o=>o.getObjectByName('shinL'));if(!model)return;
 for(const s of ['L','R']){
 const a=S.phase+(s==='R'?Math.PI:0),k=model.getObjectByName('shin'+s),e=model.getObjectByName('fore'+s);
 k.rotation.x=S.slide?.22:S.climb?.51:S.zip?.35:w*(.14+.69*Math.max(0,-Math.cos(a)));
 e.rotation.set(0,0,0);e.rotation.x=S.climb?-.34:S.zip?0:S.tread?-.54-.12*w:-.17-.38*w;
 }
 model.position.y=S.slide?-.66*S.slide.sit:-.022*w*Math.cos(2*S.phase);
 followRails(model,S)
}

// Two bone reach. The supplied mesh has no finger bones. Aim the inside of each glove at the top tube.
function followRails(model,S){
 if(!S.tread||!S.grounded||S.climb||S.zip||S.slide||Math.abs(Math.cos(S.yaw))<.8)return;
 const flight=accessFlights.find(([x,z,d])=>Math.abs(S.x-x)<railHalf&&(S.z-z)*d>=0&&(S.z-z)*d<=12.1);
 if(!flight)return;
 const [cx,z,dir]=flight,d=(S.z-z)*dir;
 const blend=sm(0,.38,Math.min(d,12.1-d))*sm(.80,.98,Math.abs(Math.cos(S.yaw)));
 const up=new THREE.Vector3(0,1,0);
 for(const side of ['L','R']){
 const a=model.getObjectByName('arm'+side),b=model.getObjectByName('fore'+side),sign=Math.sign(a.position.x);
 const railX=cx-Math.sign(Math.cos(S.yaw))*sign*railHalf;
 const goal=new THREE.Vector3(railX-S.x,1.055-model.position.y,0).applyAxisAngle(up,-S.yaw-Math.PI).sub(a.position);
 const palm=new THREE.Vector3(sign*.216,.824,.05).sub(a.position).sub(b.position);
 const u=b.position.length(),v=palm.length(),len=cl(goal.length(),.14,u+v-.001);
 const axis=goal.normalize(),projection=(len*len+u*u-v*v)/(2*len);
 const pole=new THREE.Vector3(0,-1,-.58);
 pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 const elbow=axis.clone().multiplyScalar(projection).addScaledVector(pole,Math.sqrt(Math.max(0,u*u-projection*projection)));
 const upper=new THREE.Quaternion().setFromUnitVectors(b.position.clone().normalize(),elbow.clone().normalize());
 const local=axis.multiplyScalar(len).sub(elbow).applyQuaternion(upper.clone().invert()).normalize();
 const lower=new THREE.Quaternion().setFromUnitVectors(palm.normalize(),local);
 a.quaternion.slerp(upper,blend);b.quaternion.slerp(lower,blend)
 }
}
