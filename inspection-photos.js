// Enhance only the rendered workbook photos. Source files and annotations stay intact.
(()=>{
 // Sharpen luminance at the source resolution before enlarging small workbook photos.
 function inspectionPhoto(img){
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||w*h>8000000)return null;
  const cv=document.createElement('canvas');
  cv.width=w;cv.height=h;
  const ctx=cv.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0);
  const pixels=ctx.getImageData(0,0,w,h),data=pixels.data;
  const light=new Float32Array(w*h);
  for(let i=0;i<light.length;i++){
   const j=i*4;
   light[i]=.2126*data[j]+.7152*data[j+1]+.0722*data[j+2]
  }
  const size=Math.max(w,h),r=size<400?2:4;
  for(let y=r;y<h-r;y++)for(let x=r;x<w-r;x++){
   const i=y*w+x,v=light[i],j=4*i;
   const near=(light[i-1]+light[i+1]+light[i-w]+light[i+w])*.25;
   const wide=(light[i-r]+light[i+r]+light[i-r*w]+light[i+r*w])*.25;
   const edge=(v-near)*1.05+(v-wide)*(size<400 ? .32 : .52);
   // Soft threshold for JPEG noise and bounded contrast to limit halos.
   const delta=Math.sign(edge)*Math.min(23,Math.max(0,Math.abs(edge)-1.6));
   data[j]+=delta;data[j+1]+=delta;data[j+2]+=delta
  }
  ctx.putImageData(pixels,0,0);
  const scale=Math.min(5,Math.ceil(960/size));
  if(scale===1)return cv;
  const out=document.createElement('canvas');
  out.width=w*scale;out.height=h*scale;
  const dst=out.getContext('2d');
  dst.imageSmoothingQuality='high';
  dst.drawImage(cv,0,0,out.width,out.height);
  return out
 }
 const cache=new Map();
 document.addEventListener('load',async event=>{
  const img=event.target;
  if(img.tagName!=='IMG'||!img.matches('#groupInspection .thumb img, #groupInspection .zoom img'))return;
  const source=img.src;
  if(!source.startsWith('data:image/'))return;
  if(!cache.has(source)){
   const canvas=inspectionPhoto(img);
   if(!canvas)return;
   cache.set(source,new Promise(resolve=>{
    canvas.toBlob(blob=>resolve(blob ? URL.createObjectURL(blob) : null),'image/png')
   }))
  }
  const pending=cache.get(source);
  const url=await pending;
  if(url&&cache.get(source)===pending&&img.isConnected&&img.src===source)img.src=url
 },true);
 document.addEventListener('close',event=>{
  if(event.target.id!=='groupInspection')return;
  for(const pending of cache.values())pending.then(url=>{if(url)URL.revokeObjectURL(url)});
  cache.clear()
 },true)
})();
