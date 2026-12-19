// The tank train, choke manifold and flare share one offset from the fixed well.
const tankShiftZ=siteLayout.tankShiftZ;
const flareX=siteLayout.flarePit[0]+siteLayout.mudOffsetX,flareZ=siteLayout.flarePit[1]+tankShiftZ;
const $=id=>document.getElementById(id),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// ---- colour management: three r128 reads hex colours as linear; convert them from sRGB so the palette is not washed out ----
{const sh=THREE.Color.prototype.setHex;THREE.Color.prototype.setHex=function(h){sh.call(this,h);return this.convertSRGBToLinear()};
const CT=THREE.CanvasTexture;THREE.CanvasTexture=function(c,a,b,d,e,f,g,h,i){const t=new CT(c,a,b,d,e,f,g,h,i);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};THREE.CanvasTexture.prototype=CT.prototype}
const TOUCH=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)||/[?&]touch=1/.test(location.search),MOB=location.search.includes("lite=1");let PR=Math.min(devicePixelRatio,MOB?1:2);const PRMAX=PR;
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(PR);renderer.shadowMap.enabled=true;renderer.outputEncoding=THREE.SRGBColorSpace||THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;renderer.shadowMap.type=MOB?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd6ccb8,180,520);scene.fog.color.convertLinearToSRGB();
const camera=new THREE.PerspectiveCamera(50,1,.5,1000);
const reg={};
