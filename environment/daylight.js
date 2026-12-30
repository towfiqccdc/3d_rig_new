// Three r128 site environment. No network, external runtime or additional render pass.
(()=>{
 if(typeof WebGLRenderingContext==='undefined'||new URLSearchParams(location.search).get('environment')==='original')return;
 const T=THREE,base=upgradeSite;
 // Periodic weather field. Store low and high frequency density together for
 // consistent cloud cover in the sky and the sunlight projected onto the rig.
 function weather(){
   const size=256,data=new Uint8Array(size*size*4);
   let seed=3167;
   const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const grids=[4,8,16,32,64,128].map(n=>Float32Array.from({length:n*n},random));
   const smooth=x=>x*x*(3-2*x);
   function sample(g,x,y){
     const n=Math.sqrt(g.length),u=x*n/size,v=y*n/size,i=Math.floor(u),j=Math.floor(v);
     const a=smooth(u-i),b=smooth(v-j),k=(i+1)%n,m=(j+1)%n;
     return (g[j*n+i]*(1-a)+g[j*n+k]*a)*(1-b)+(g[m*n+i]*(1-a)+g[m*n+k]*a)*b;
   }
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
     const i=4*(x+y*size);
     let sum=0;
     for(let j=0;j<6;j++){
       sum+=sample(grids[j],x,y)*(.45*.57**j);
       if(j===2)data[i+1]=Math.min(255,sum*300);
     }
     data[i]=Math.min(255,sum*253);data[i+2]=255*sample(grids[4],x,y);data[i+3]=255;
   }
   const t=new T.DataTexture(data,size,size,T.RGBAFormat);
   t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;
   t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;
   return t;
 }
 const common=`
 uniform sampler2D weatherMap;
 uniform vec3 solar;
 uniform float seconds,cover;
 vec2 drift(){return vec2(.0019,.00055)*seconds;}
 vec2 fieldUV(vec2 world){return world/1470.+drift()+vec2(.16,.48);}
 `;
 const skyCode=common.replace("vec3 solar","vec3 sun")+`
 varying vec3 dir;
 uniform int layers;
 uniform float dusk;
 // Single-scattering approximation with wavelength-dependent extinction.
 vec3 atmosphere(vec3 ray,float mu,float amber){
   float h=clamp(ray.y+.105,0.,1.);
   vec3 beta=vec3(.145,.325,.67);
   float mass=1./max(.12,h+.075);
   vec3 trans=exp(-beta*mass);
   float phase=.81+.19*mu*mu;
   vec3 scatter=(1.-trans)*phase;
   vec3 zenith=vec3(.18,.35,.60)+scatter*vec3(.68,.58,.38);
   vec3 air=mix(vec3(.755,.83,.902),zenith,1.-exp(-4.1*h*h-1.55*h));
   air=mix(air,vec3(.98,.55,.31)+vec3(.02,.15,.24)*h,amber*.83*exp(-2.9*h));
   float aerosol=.00175/pow(max(.034,1.036-mu),1.24);
   return air+vec3(1.,.89,.72)*(aerosol+.04*pow(max(0.,mu),8.));
 }
 void main(){
   vec3 ray=normalize(dir);
   float mu=dot(ray,sun),amber=max(dusk,1.-smoothstep(.14,.56,sun.y));
   vec3 air=atmosphere(ray,mu,amber);
   vec3 sunColor=mix(vec3(1.,.98,.89),vec3(1.,.72,.44),amber);
   air=min(air,vec3(.94,.91,.875));
   air+=sunColor*(.64*smoothstep(.99992,.999994,mu)+.095*pow(max(0.,mu),530.));
   float h=ray.y+.085;
   if(h>.012){
     vec3 cloud=vec3(0.);float alpha=0.;
     vec2 slope=ray.xz/max(h,.04);
     // Integrate extinction front to back through a 72 m cloud layer.
     for(int i=0;i<10;i++){
       if(i>=layers||alpha>.985)break;
       float level=(float(i)+.5)/float(layers);
       vec2 uv=fieldUV(cameraPosition.xz+slope*(326.+(level-.5)*72.*smoothstep(.08,.68,h)-cameraPosition.y));
       vec3 n=texture2D(weatherMap,uv).rgb;
       float volume=n.r-.16*pow(abs(level*2.-1.),2.)+.048*(n.b-.5);
       float rho=smoothstep(.52,.695,volume);
       float opacity=1.-exp(-rho*5.2/float(layers));
       float lit=clamp(.42+.57*level+1.8*(n.r-n.g),0.,1.);
       vec3 tint=mix(vec3(.61,.68,.76),vec3(1.,.99,.965),lit);
       tint*=mix(vec3(1.),vec3(1.,.74,.65),amber);
       tint+=.22*sunColor*pow(max(mu,0.),14.)*(1.-rho);
       cloud+=(1.-alpha)*opacity*tint;alpha+=(1.-alpha)*opacity;
     }
     air=mix(air,air*(1.-alpha)+cloud,smoothstep(.015,.185,h));
   }
   gl_FragColor=vec4(air,1.);
 }`;
 function shade(material,u){
   const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
   material.customProgramCacheKey=()=>key+'-clouds1';
   material.onBeforeCompile=function(sh,r){
     compile.call(this,sh,r);
     Object.assign(sh.uniforms,u);
     sh.fragmentShader=common+sh.fragmentShader.replace('#include <lights_fragment_end>',`
       #include <lights_fragment_end>
       if(cover>0.){
         vec3 wp=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
         vec2 q=fieldUV(wp.xz+solar.xz*((326.-wp.y)/(solar.y+.085)));
         float shadow=cover*smoothstep(.48,.695,texture2D(weatherMap,q).r);
         reflectedLight.directDiffuse*=1.-shadow;
         reflectedLight.directSpecular*=1.-shadow;
       }`);
   };
   material.needsUpdate=true;
 }
 function breeze(mesh,seconds){
   const m=mesh.material,old=m.onBeforeCompile;
   m.onBeforeCompile=function(sh,r){
     old.call(this,sh,r);
     sh.uniforms.seconds=seconds;
     sh.vertexShader='uniform float seconds;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       vec2 root=instanceMatrix[3].xz;
       float gust=sin(dot(root,vec2(.43,.16))+seconds*1.57)+.36*sin(seconds*3.1+root.y);
       transformed.xz+=vec2(.14,.044)*gust*max(0.,position.y);
     `);
   };
   m.needsUpdate=true;
 }
 upgradeSite=function(){
   const tick=base(),control=document.getElementById('light'),preset=control.onchange;
   const oldSky=sky.material,hemi=scene.children.find(o=>o.isHemisphereLight);
   const u={weatherMap:{value:weather()},solar:oldSky.uniforms.sun,seconds:{value:0},cover:{value:0}};
   const layers={value:4};
   const daylight=new T.ShaderMaterial({vertexShader:oldSky.vertexShader,fragmentShader:skyCode,
     uniforms:{...oldSky.uniforms,...u,layers},side:T.BackSide,depthWrite:false,toneMapped:false});
   const hills=gm.getObjectByName('Desert hills');
   if(hills){
     // The ridge uses its own unlit shader. Match the colour of the sunlit
     // sand where it meets the dynamic foreground at low solar elevations.
     hills.material.fragmentShader=hills.material.fragmentShader.replace('float air=',`
       float lowSun=1.-smoothstep(.19,.63,sun.y);
       ground*=mix(vec3(1.),vec3(.70,.56,.51),lowSun);
       float air=`);
     hills.material.needsUpdate=true;
   }
   const materials=new Set();
   scene.traverse(o=>{
     const m=o.material;
     if(o.name==='Desert bunchgrass'||(o.isInstancedMesh&&o.count===260&&m?.isMeshLambertMaterial&&m.vertexColors))breeze(o,u.seconds);
     if(m?.isMeshStandardMaterial&&!m.transparent&&(o===gm||m.map===GRAVT||
       (o.receiveShadow&&m.onBeforeCompile===T.Material.prototype.onBeforeCompile)))materials.add(m);
   });
   for(const m of materials)shade(m,u);
   control.add(new Option('Day cycle','4'),1);
   control.add(new Option('Previous daylight','5'));
   let cycle=false,elapsed=0,last=0,qualityControl;
   const morning=new T.Color(0xffc18b),noon=new T.Color(0xfff4e7);
   const cool=new T.Color(0xc6d9f3),warm=new T.Color(0xf3ceb4);
   function sunlight(hour){
     const a=(hour-12)*Math.PI/12,alt=.78*Math.cos(a),horizontal=Math.sqrt(1-alt*alt);
     const az=.52+1.4*a;
     dl.position.set(horizontal*Math.cos(az),alt,horizontal*Math.sin(az)).multiplyScalar(135);
     u.solar.value.copy(dl.position).normalize();
     const day=T.MathUtils.smoothstep(alt,.09,.66);
     dl.intensity=1.48+.68*day;dl.color.copy(morning).lerp(noon,day);
     hemi.color.copy(warm).lerp(cool,day);hemi.intensity=.54+.27*day;
     skyFill.intensity=.075+.02*day;groundBounce.intensity=.025+.01*day;
   }
   control.onchange=function(e){
     const choice=control.value;
     cycle=choice==='4';elapsed=0;
     preset.call(control,{target:{value:cycle||choice==='5'?'0':choice}});
     if(choice==='0'||cycle)sky.material=daylight;
     if(cycle)sunlight(7);
     u.cover.value=sky.material===daylight ? .22 : 0;
   };
   sky.material=daylight;
   return (t,rt)=>{
     tick(t,rt);
     const dt=Math.min(.25,Math.max(0,t-last));last=t;
     const active=sky.material===daylight;
     qualityControl ||= document.getElementById('graphics');
     const quality=qualityControl?.value;
     layers.value=quality==='Ultra'?10:quality==='High'?6:quality==='Low'?1:3;
     u.seconds.value=t;
     u.cover.value=active&&layers.value>1 ? .22 : 0;
     if(cycle&&active){
       // Ten minutes from 07:00 to 17:00, then reverse smoothly without a sun jump.
       elapsed+=dt;
       if(renderer.shadowMap.needsUpdate)sunlight(12-5*Math.cos(elapsed*Math.PI/600));
     }
   };
 };
})();
