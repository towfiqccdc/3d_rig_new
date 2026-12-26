// sky, sun, light
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,fog:false,depthWrite:false,vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(mix(vec3(.89,.86,.79),vec3(.30,.59,.86),smoothstep(0.,.55,h)),1.);}'}));
sky.raycast=()=>{};scene.add(sky);
{const mk=f=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext&&c.getContext('2d');if(!q||!q.createLinearGradient)return null;f(q);return c},
grad=(q,st)=>{const g=q.createLinearGradient(0,0,0,64);st.forEach(a=>g.addColorStop(a[0],a[1]));q.fillStyle=g;q.fillRect(0,0,64,64)},
side=()=>mk(q=>grad(q,[[0,'#7f9cc4'],[.46,'#d8d0bf'],[.54,'#bda985'],[1,'#7d6a4c']])),top=mk(q=>grad(q,[[0,'#5f84b8'],[1,'#7f9cc4']])),bot=mk(q=>grad(q,[[0,'#7d6a4c'],[1,'#7d6a4c']]));
const im=[side(),side(),top,bot,side(),side()];if(im.every(Boolean)){const ct=new THREE.CubeTexture(im);ct.needsUpdate=true;ct.encoding=THREE.sRGBEncoding;scene.environment=ct}}

scene.add(new THREE.HemisphereLight(0xe5efff,0x8d7356,.82));
const dl=new THREE.DirectionalLight(0xffe5c2,2.0);dl.position.set(42,115,32);dl.castShadow=true;dl.shadow.mapSize.set(MOB?2048:4096,MOB?2048:4096);
Object.assign(dl.shadow.camera,{left:-82,right:82,top:82,bottom:-82,near:1,far:260});dl.shadow.bias=-.00025;dl.shadow.normalBias=.035;dl.shadow.radius=3;scene.add(dl);
// Soft cool sky fill and warm ground bounce reveal dark machinery without flattening the sunlight.
const skyFill=new THREE.DirectionalLight(0xc8ddff,.42);skyFill.position.set(-55,48,-38);scene.add(skyFill);
const groundBounce=new THREE.DirectionalLight(0xe2b879,.18);groundBounce.position.set(0,8,55);scene.add(groundBounce);
// desert ground
const gg=new THREE.PlaneGeometry(800,800,120,120);gg.rotateX(-Math.PI/2);const gp=gg.attributes.position,cols=[];
for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i),w=sm(110,170,Math.hypot(x,z));
gp.setY(i,(Math.sin(x*.035+1)*Math.cos(z*.028)*2.5+Math.sin(x*.09+z*.06)*.55+Math.sin(x*.17-z*.13)*.18)*w);const n=.92+.12*Math.sin(x*.011+z*.007)+.08*Math.sin(x*.05-z*.043)+.05*Math.sin(x*.19+z*.13);cols.push(n,n*.94,n*.85)}
{const ia=gg.index.array;for(const qz of [59,60])for(const qx of [59,60]){const k=(qz*120+qx)*6;for(let j=0;j<6;j++)ia[k+j]=0}}gg.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));gg.computeVertexNormals();
const gm=new THREE.Mesh(gg,new THREE.MeshStandardMaterial(Object.assign({vertexColors:true,roughness:1,metalness:0},SANDT?{map:SANDT,bumpMap:SANDT,bumpScale:1.2}:{})));gm.material.userData.nowx=1;gm.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n#ifdef USE_MAP\nvec4 t2_=texture2D(map,vUv*.137+vec2(.31,.57));diffuseColor.rgb=mix(diffuseColor.rgb,mapTexelToLinear(texture2D(map,mat2(.77,.36,-.36,.77)*vUv)).rgb*diffuse,.46);diffuseColor.rgb*=1.+(t2_.g-.66)*.93;\n#endif')};gm.receiveShadow=true;scene.add(gm);
for(let i=0;i<14;i++){const a=i*2.4,r=70+i*13%50,rock=add(scene,naturalRockGeometry(.8+i%3*.6,3),0x9a7b57,Math.cos(a)*r,.25,Math.sin(a)*r,0,1);rock.scale.set(1.35,.72,1.05);rock.rotation.set(.08*Math.sin(a),a*.7,.05*Math.cos(a));
 // Keep transformed rock bounds a metre clear of each fence run.
 const b=new THREE.Box3().setFromObject(rock),X=70,Z=54.3,gap=1;
 if(b.max.z>=-Z&&b.min.z<=Z){
  if(b.min.x<X+gap&&b.max.x>X-gap)rock.position.x+=X+gap-b.min.x;
  if(b.max.x>-X-gap&&b.min.x<-X+gap)rock.position.x-=X+gap+b.max.x;
 }
 if(b.max.x>=-X&&b.min.x<=X){
  if(b.min.z<Z+gap&&b.max.z>Z-gap)rock.position.z+=Z+gap-b.min.z;
  if(b.max.z>-Z-gap&&b.min.z<-Z+gap)rock.position.z-=Z+gap+b.max.z;
 }
}
{const padM=new THREE.MeshStandardMaterial(GRAVT?{map:GRAVT,bumpMap:GRAVT,bumpScale:.036,roughness:.95,metalness:0}:{color:0x9c8f7a,roughness:1,metalness:0});padM.userData.nowx=1;
padM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
#ifdef USE_MAP
vec3 grain=mapTexelToLinear(texture2D(map,mat2(.54,.41,-.41,.54)*vUv)).rgb;
diffuseColor.rgb=mix(diffuseColor.rgb,grain*diffuse,.28);
#endif`)};
{const HL=3.8,pcs=(W,Hh,D,c,y,m,r)=>{[[-(W/2+HL)/2,0,W/2-HL,D],[(W/2+HL)/2,0,W/2-HL,D],[0,-(D/2+HL)/2,2*HL,D/2-HL],[0,(D/2+HL)/2,2*HL,D/2-HL]].forEach(q=>{const g=new THREE.BoxGeometry(q[2],Hh,q[3]),ps=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<ps.count;i++)uv.setXY(i,(ps.getX(i)+q[0]+W/2)/W,(ps.getZ(i)+q[1]+D/2)/D);add(scene,g,c,q[0],y,q[1],m,r)})};
pcs(143,.16,113,0xb8a077,.08,0,1);pcs(140,.2,110,padM,.1)}
const dmat=(c,o)=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:1,metalness:0,transparent:true,opacity:o,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.userData.nowx=1;return m};
const dec=(geo,m,x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.203,z);g.rotation.y=ry||0;const o=new THREE.Mesh(geo,m);o.rotation.x=-Math.PI/2;o.receiveShadow=true;o.raycast=()=>{};g.add(o);scene.add(g)};
const road=(x0,z0,x1,z1,w,c,o)=>dec(new THREE.PlaneGeometry(Math.hypot(x1-x0,z1-z0),w),dmat(c,o),(x0+x1)/2,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0));
road(-41,52,-9,28,5.5,0xd2c6ac,.3);road(-9,28,6,20,8,0xd2c6ac,.3);
[[30,26,7],[-30,-32,6],[38,46,9],[-22,26,5],[20,-48,6],[60,20,8],[-48,-8,6]].forEach((q,i)=>dec(new THREE.CircleGeometry(q[2],20),dmat(i%2?0x5f594d:0xcdbfa2,.2),q[0],q[1],0));
let sd=20261014;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
const gndY=(x,z)=>{const w=sm(110,170,Math.hypot(x,z));return(Math.sin(x*.035+1)*Math.cos(z*.028)*2.5+Math.sin(x*.09+z*.06)*.55+Math.sin(x*.17-z*.13)*.18)*w};
const inEx=(x,z)=>(x>76&&x<108&&z>-6&&z<26)||(x>-94&&x<-68&&z>0&&z<21);
{const n=260,im=new THREE.InstancedMesh(naturalRockGeometry(.6,2),new THREE.MeshStandardMaterial({color:rigColors.white,roughness:1,flatShading:false}),n),d=new THREE.Object3D(),cc=new THREE.Color(),pal=[0x5f6b3b,0x7a7440,0x8c7c4c,0x6a5a38,0x74803f];let k=0;
for(let t=0;t<3000&&k<n;t++){const x=(R()-.5)*270,z=(R()-.5)*270;if((Math.abs(x)<75&&Math.abs(z)<60)||Math.hypot(x,z)>125||inEx(x,z))continue;const s=.5+R()*1.4;
d.position.set(x,gndY(x,z)+.15*s,z);d.scale.set(s*(.8+R()*.6),s*(.4+R()*.35),s*(.8+R()*.6));d.rotation.y=R()*6.28;d.updateMatrix();im.setMatrixAt(k,d.matrix);im.setColorAt(k,cc.setHex(pal[k%pal.length]).multiplyScalar(.8+R()*.4));k++}
im.count=k;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;scene.add(im)}
{const n=180,im=new THREE.InstancedMesh(naturalRockGeometry(.035,2),new THREE.MeshStandardMaterial({color:rigColors.white,roughness:.96,flatShading:false}),n),d=new THREE.Object3D(),cc=new THREE.Color();let k=0;
for(let t=0;t<4000&&k<n;t++){const x=(R()-.5)*138,z=(R()-.5)*108;if(x>24&&x<50&&z>-40&&z<10)continue;const s=.35+R()*.9;
d.position.set(x,.2+.004*s,z);d.scale.set(s,s*.6,s);d.rotation.set(R()*3,R()*6,R()*3);d.updateMatrix();im.setMatrixAt(k,d.matrix);const g=.22+R()*.3;im.setColorAt(k,cc.setRGB(g,g*.95,g*.85).convertSRGBToLinear());k++}
im.count=k;im.receiveShadow=true;im.frustumCulled=false;scene.add(im)}
}
