// Site graphics for Three r128. The original field renderer still handles inspection and cutaways.
(()=>{
 const original=renderField;
 if(typeof WebGLRenderingContext==='undefined')return;
 const T=THREE, chunks=T.ShaderChunk;
 // The site sun is the first shadow caster. A zero-power second light supplies only
 // the near map. Select once per fragment, blending across the split and map edges.
 const line=chunks.lights_fragment_begin.match(/directLight\.color \*= .*getShadow\( directionalShadowMap.*;/)?.[0];
 if(line)chunks.lights_fragment_begin=chunks.lights_fragment_begin.replace(line,`
 #if NUM_DIR_LIGHT_SHADOWS != 2
   ${line}
 #elif UNROLLED_LOOP_INDEX == 0
   if(receiveShadow && directLight.visible){
     vec4 p=vDirectionalShadowCoord[1];
     vec2 edge=abs(p.xy/p.w-.5);
     float w=(1.-smoothstep(17.,32.,-geometry.position.z))*(1.-smoothstep(.39,.49,max(edge.x,edge.y)));
     float a=1., b=1.;
     if(w<1.) a=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
     if(w>0.) b=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,p);
     directLight.color*=mix(a,b,w);
   }
 #endif
 `);

 // Opposite depth slopes cancel on flat planes. Limit the sample radius in metres
 // and reject silhouettes so the sky and distant hills keep their original colour.
 const fragmentShader=`
 uniform sampler2D beauty, depthMap;
 uniform vec2 clipRange, pixel;
 uniform float focal;
 varying vec2 uv0;
 float depthAt(vec2 uv){
   float z=texture2D(depthMap,uv).r;
   return clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,z);
 }
 float slope(vec2 uv,float z,float r){
   float d=z-depthAt(uv);
   return d*inversesqrt(d*d+r*r)*(1.-smoothstep(.38,1.1,abs(d)));
 }
 void main(){
   gl_FragColor=texture2D(beauty,uv0);
   float z=depthAt(uv0);
   if(z>115.)return;
   float px=z/focal;
   float ao=0.;
   vec2 axis=vec2(.966,.259);
   for(int i=0;i<PAIRS;i++){
     float radius=clamp((.095+.58*float(i)/float(PAIRS))/px,1.,48.);
     vec2 shift=axis*floor(radius+.5);
     vec2 offset=floor(shift+.5);
     float r=length(offset)*px;
     vec2 du=offset*pixel;
     float bend=slope(uv0+du,z,r)+slope(uv0-du,z,r);
     ao+=max(bend-.085,0.);
     axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
   }
   gl_FragColor.rgb*=1.-min(.30,ao*(.49/float(PAIRS)))*(1.-smoothstep(55.,115.,z));
 }`;
 function occlusion(samples){
   const size=new T.Vector2(), rt=new T.WebGLMultisampleRenderTarget(1,1);
   rt.samples=Math.min(renderer.capabilities.maxSamples, samples===8?4:2);
   rt.texture.encoding=renderer.outputEncoding;
   rt.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
   const uniforms={beauty:{value:rt.texture},depthMap:{value:rt.depthTexture},
     clipRange:{value:new T.Vector2()},pixel:{value:new T.Vector2()},focal:{value:1}};
   const material=new T.ShaderMaterial({uniforms,defines:{PAIRS:samples},toneMapped:false,
     depthTest:false,depthWrite:false,fragmentShader,
     vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}'});
   const quad=new T.Mesh(new T.PlaneGeometry(2,2),material), view=new T.Camera();
   quad.frustumCulled=false;
   return {
     dispose(){rt.dispose();quad.geometry.dispose();material.dispose()},
     render(){
       renderer.getDrawingBufferSize(size);
       rt.setSize(size.x,size.y);
       uniforms.pixel.value.set(1/size.x,1/size.y);
       uniforms.clipRange.value.set(camera.near,camera.far);
       uniforms.focal.value=size.y*camera.projectionMatrix.elements[5]*.5;
       renderer.setRenderTarget(rt);
       try{original()}finally{renderer.setRenderTarget(null)}
       renderer.render(quad,view);
     }
   };
 }
 function cascade(res){
   const sun=new T.DirectionalLight(0xffffff,0), s=sun.shadow, span=24;
   const focus=new T.Vector3(),direction=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3();
   sun.castShadow=true;
   s.mapSize.set(res,res);
   Object.assign(s.camera,{left:-span,right:span,top:span,bottom:-span,near:1,far:260});
   s.camera.updateProjectionMatrix();
   s.bias=-.000035;s.normalBias=.009;
   scene.add(sun,sun.target);
   return {
     dispose(){scene.remove(sun,sun.target);s.map?.dispose()},
     update(){
       camera.getWorldDirection(focus).multiplyScalar(13).add(camera.position);
       direction.copy(dl.position).sub(dl.target.position).normalize();
       right.crossVectors(direction,camera.up).normalize();
       up.crossVectors(right,direction);
       const step=2*span/res;
       for(const axis of [right,up]){
         const d=focus.dot(axis);
         focus.addScaledVector(axis,Math.round(d/step)*step-d);
       }
       // Keep the centre and the shadow matrix together between site shadow updates.
       if(focus.distanceToSquared(sun.target.position)>16)renderer.shadowMap.needsUpdate=true;
       if(renderer.shadowMap.needsUpdate||renderer.shadowMap.autoUpdate){
         sun.target.position.copy(focus);
         sun.position.copy(focus).addScaledVector(direction,130);
       }
     }
   };
 }
 let ready=false, near, ao;
 function init(){
   const control=document.createElement('select'), base=dl.shadow.mapSize.x;
   const depth=renderer.capabilities.isWebGL2&&renderer.capabilities.maxSamples>0;
   const profiles={Original:[base,0,0],Low:[1024,0,0],Medium:[2048,0,4],
     High:[base,2048,6],Ultra:[base,4096,8]};
   control.id='graphics';control.setAttribute('aria-label','Graphics quality');
   control.title='Graphics quality • Original restores the previous shadows';
   for(const key of Object.keys(profiles))control.add(new Option(key,key));
   document.getElementById('light').after(control);
   control.value=MOB?'Medium':'High';
   try{const saved=localStorage.getItem('rig.graphics');if(Object.hasOwn(profiles,saved))control.value=saved}catch{}
   function apply(){
     const [far,close,samples]=profiles[control.value], shadow=dl.shadow;
     near?.dispose();ao?.dispose();
     if(shadow.mapSize.x!==far){
       shadow.map?.dispose();shadow.map=null;shadow.mapSize.set(far,far);
     }
     near=close&&line?cascade(Math.min(close,renderer.capabilities.maxTextureSize)):null;
     ao=samples&&depth?occlusion(samples):null;
     renderer.shadowMap.needsUpdate=true;
   }
   control.onchange=()=>{apply();try{localStorage.setItem('rig.graphics',control.value)}catch{}};
   apply();ready=true;
 }
 renderField=function(){
   if(!ready)init();
   near?.update();
   if(ao&&!renderer.getRenderTarget())ao.render();else original();
 };
})();
