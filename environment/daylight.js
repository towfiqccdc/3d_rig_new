// Three r128 site environment. No network, external runtime or additional render pass.
(()=>{
 if(typeof WebGLRenderingContext==='undefined'||new URLSearchParams(location.search).get('environment')==='original')return;
 const T=THREE,base=upgradeSite;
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
   const seconds={value:0};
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
   scene.traverse(o=>{
     if(o.name==='Desert bunchgrass'||(o.isInstancedMesh&&o.count===260&&o.material?.isMeshLambertMaterial&&o.material.vertexColors))breeze(o,seconds);
   });
   control.add(new Option('Day cycle','4'),1);
   let cycle=false,elapsed=0,last=0;
   const morning=new T.Color(0xffc18b),noon=new T.Color(0xfff4e7);
   const cool=new T.Color(0xc6d9f3),warm=new T.Color(0xf3ceb4);
   function sunlight(hour){
     const a=(hour-12)*Math.PI/12,alt=.78*Math.cos(a),horizontal=Math.sqrt(1-alt*alt);
     const az=.52+1.4*a;
     dl.position.set(horizontal*Math.cos(az),alt,horizontal*Math.sin(az)).multiplyScalar(135);
     oldSky.uniforms.sun.value.copy(dl.position).normalize();
     const day=T.MathUtils.smoothstep(alt,.09,.66);
     dl.intensity=1.48+.68*day;dl.color.copy(morning).lerp(noon,day);
     hemi.color.copy(warm).lerp(cool,day);hemi.intensity=.54+.27*day;
     skyFill.intensity=.075+.02*day;groundBounce.intensity=.025+.01*day;
   }
   control.onchange=function(){
     cycle=control.value==='4';elapsed=0;
     preset.call(control,{target:{value:cycle?'0':control.value}});
     if(cycle)sunlight(7);
   };
   return (t,rt)=>{
     tick(t,rt);
     seconds.value=t;
     const dt=Math.min(.25,Math.max(0,t-last));last=t;
     if(cycle&&sky.material===oldSky){
       elapsed+=dt;
       if(renderer.shadowMap.needsUpdate)sunlight(12-5*Math.cos(elapsed*Math.PI/600));
     }
   };
 };
})();
