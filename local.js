const sitePhotos=location.protocol!=="file:"&&!location.search.includes("images=0");
// The packed models are only needed for local files. HTTP deployments use asset/*.glb.
if(location.protocol==='file:'){
 document.write('<script src="packed.js"></script>');
 document.write('<script src="sign-images.js"></script>');
 window.__loadGLB=f=>new Promise((ok,no)=>{
 const raw=atob(window.packedModels[f]),bytes=new Uint8Array(raw.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i);
 new THREE.GLTFLoader().parse(bytes.buffer,'',ok,no)
 })
}
