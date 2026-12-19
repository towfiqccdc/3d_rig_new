// ---------------- HUD ----------------
{const st=document.createElement('style');st.textContent='#wkhud{position:fixed;inset:0;z-index:4;pointer-events:none;display:none}.wk{position:absolute;background:var(--bg);color:var(--fg);border:1px solid var(--ln);border-radius:10px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(22,28,35,.16);font-size:13px;line-height:1.4}#wkcross{left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(255,255,255,.95);border:0;box-shadow:0 0 0 1.5px rgba(0,0,0,.65)}#wkstack{position:absolute;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;max-width:96vw}#wkstack .wk{position:static}#wkzone,#wknear{padding:6px 14px;font-weight:650;max-width:96vw;text-align:center}#wknear{font-weight:600}#wkhelp{padding:7px 14px;color:var(--mut);font-size:12px;text-align:center}#wkhelp b{color:var(--fg)}#wktoast{left:50%;top:30%;transform:translateX(-50%);padding:10px 16px;font-weight:650;color:var(--bad);display:none;text-align:center;max-width:90vw}';document.head.appendChild(st)}
const hud=document.createElement('div');hud.id='wkhud';
hud.innerHTML='<div class="wk" id="wkcross"></div><div class="wk" id="wktoast"></div><div id="wkfade"></div><div id="wkstack"><div class="wk" id="wkdoor" style="display:none"></div><div class="wk" id="wknear" style="display:none"></div><div class="wk" id="wkzone"></div><div class="wk" id="wkhelp"><b>W A S D</b> move &nbsp; <b>Mouse</b> look &nbsp; <b>Shift</b> run &nbsp; <b>Space</b> jump &nbsp; <b>I</b> inspect &nbsp; <b>E</b> quick info &nbsp; <b>F</b> use / climb &nbsp; <b>Q</b> info panel &nbsp; <b>V</b> 3rd person &nbsp; <b>R</b> restart &nbsp; <b>Esc</b> free mouse</div></div>';
document.body.appendChild(hud);{const s2=document.createElement('style');s2.textContent='#wkfade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}#wkdoor{background:#0f766e;color:#fff;font-weight:700;font-size:15px;padding:9px 16px;border-color:#0f766e}';document.head.appendChild(s2)}
const hDoor=$('wkdoor'),hFade=$('wkfade'),hZone=$('wkzone'),hNear=$('wknear'),hToast=$('wktoast');
const bW=document.createElement('button');bW.id='bW';bW.textContent='Walk site';bW.setAttribute('aria-pressed','false');$('bar').insertBefore(bW,$('bR'));
let toastT=0;const toast=m=>{hToast.textContent=m;hToast.style.display='block';toastT=4.5};window.__toast=toast;
// ---------------- MOBILE / TOUCH: landscape controls for the walk (joystick left, drag to look on the right, action buttons) ----------------
{const st=document.createElement('style');st.textContent=
'#wkt{position:fixed;inset:0;z-index:5;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}body.tw #wkt{display:block}'+
'#wklook{position:absolute;inset:0;touch-action:none}#wkjz{position:absolute;left:0;bottom:0;width:46%;height:72%;touch-action:none}'+
'#wkjoy{position:absolute;left:100px;top:calc(100% - 90px);width:132px;height:132px;transform:translate(-50%,-50%);border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.5);pointer-events:none}'+
'#wkknob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.35)}'+
'.tb{position:absolute;width:56px;height:56px;border-radius:50%;background:rgba(15,23,32,.55);border:2px solid rgba(255,255,255,.75);color:#fff;font:700 11px/1.1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;text-align:center;touch-action:none;box-shadow:0 2px 8px rgba(0,0,0,.35)}'+
'.tb.on,.tb:active{background:rgba(180,83,9,.9)}.tb.hot{background:rgba(15,118,110,.92);animation:tbp .7s infinite alternate}@keyframes tbp{to{transform:scale(1.12)}}'+
'.tb.sm{width:38px;height:38px;font-size:15px}'+
'#tbj{right:calc(26px + env(safe-area-inset-right,0px));bottom:calc(24px + env(safe-area-inset-bottom,0px));width:72px;height:72px;font-size:13px}'+
'#tbu{right:calc(112px + env(safe-area-inset-right,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px))}'+
'#tbi{right:calc(100px + env(safe-area-inset-right,0px));bottom:calc(96px + env(safe-area-inset-bottom,0px))}'+
'#tbr{right:calc(30px + env(safe-area-inset-right,0px));bottom:calc(108px + env(safe-area-inset-bottom,0px))}'+
'#tbx{left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px))}'+
'#tbv{right:calc(128px + env(safe-area-inset-right,0px));top:calc(8px + env(safe-area-inset-top,0px))}#tbs{right:calc(174px + env(safe-area-inset-right,0px));top:calc(8px + env(safe-area-inset-top,0px))}'+
'#wkrot{position:fixed;inset:0;z-index:12;display:none;align-items:center;justify-content:center;background:rgba(10,14,18,.92);color:#fff;text-align:center;font:600 18px/1.5 system-ui,sans-serif}#wkrot button{margin-top:14px;padding:9px 16px;font-size:14px}'+
'body.tw #bar,body.tw #key,body.tw #wkhelp{display:none!important}'+
'body.tw #tg{top:calc(8px + env(safe-area-inset-top,0px));right:calc(8px + env(safe-area-inset-right,0px));bottom:auto;padding:7px 10px;font-size:12px;z-index:8}'+
'body.tw #side{top:calc(52px + env(safe-area-inset-top,0px));right:8px;left:auto;bottom:8px;width:min(340px,52vw);max-height:none;z-index:8}body.tw #side.closed{transform:translateX(calc(100% + 24px))}'+
'body.tw #wkstack{max-width:46vw;bottom:calc(6px + env(safe-area-inset-bottom,0px))}body.tw #wkzone,body.tw #wknear{font-size:11px;padding:4px 9px}body.tw #wkdoor{font-size:13px;padding:6px 12px}body.tw #wktoast{top:22%;font-size:12px}'+
'body.tw #h2s{top:8px;left:calc(56px + env(safe-area-inset-left,0px));right:auto;transform:none;width:min(430px,44vw);font-size:11px}body.tw #h2s .c{padding:6px 9px}'+
'@media (pointer:coarse){button{min-height:34px}}'+
'@media (pointer:coarse) and (orientation:landscape) and (max-height:540px){#bar{left:6px;top:6px;padding:6px 8px;max-width:min(62vw,440px)}#bar h1{display:none}#bar button{padding:6px 9px;font-size:11px}#tg{top:6px;right:6px;padding:7px 10px;font-size:12px}#side{top:46px;right:6px;width:min(330px,48vw);max-height:calc(100% - 56px);padding:12px}}';
document.head.appendChild(st)}
const wt=document.createElement('div');wt.id='wkt';
wt.innerHTML='<div id="wklook"></div><div id="wkjz"><div id="wkjoy"><div id="wkknob"></div></div></div><div class="tb sm" id="tbx">&#10005;</div><div class="tb sm" id="tbv">3P</div><div class="tb sm" id="tbs">&#8635;</div><div class="tb" id="tbi">INSPECT</div><div class="tb" id="tbu">USE</div><div class="tb" id="tbr">RUN</div><div class="tb" id="tbj">JUMP</div>';
document.body.appendChild(wt);
const wrot=document.createElement('div');wrot.id='wkrot';wrot.innerHTML='<div><div style="font-size:42px">&#8635;</div>Rotate your phone to landscape<br><span style="font-size:13px;font-weight:400;opacity:.8">Walk mode uses a landscape view</span><br><button id="wkrotx">Exit walk mode</button></div>';document.body.appendChild(wrot);
const kev=(c,up)=>{try{window.dispatchEvent(new KeyboardEvent(up?'keyup':'keydown',{code:c,bubbles:true,cancelable:true}))}catch(e){}};
const tap=c=>{kev(c);setTimeout(()=>kev(c,true),90)};
const tb=(id,fn)=>{const e=$(id);e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();fn(e)});e.addEventListener('contextmenu',ev=>ev.preventDefault())};
let runOn=false;
tb('tbj',()=>tap('Space'));tb('tbu',()=>tap('KeyF'));tb('tbi',()=>tap(S.pop||S.scr?'KeyE':'KeyI'));tb('tbv',()=>tap('KeyV'));tb('tbs',()=>tap('KeyR'));tb('tbx',()=>leave());
tb('tbr',e=>{runOn=!runOn;e.classList.toggle('on',runOn);keys.ShiftLeft=runOn});
$('wkrotx').onclick=()=>leave();
// joystick: floating, appears where the left thumb lands
{const jz=$('wkjz'),jy0=$('wkjoy'),kn=$('wkknob'),R=58;let jid=null,cx=0,cy=0;
const setJ=(dx,dy)=>{let m=Math.hypot(dx,dy);if(m>R){dx=dx/m*R;dy=dy/m*R;m=R}const u=m/R;kn.style.transform='translate('+dx+'px,'+dy+'px)';const dz=.12,k=u<dz?0:(u-dz)/(1-dz);S.jx=m>0?dx/m*k:0;S.jy=m>0?-dy/m*k:0;keys.ShiftLeft=runOn||u>.97};
jz.addEventListener('pointerdown',e=>{if(jid!==null)return;e.preventDefault();jid=e.pointerId;try{jz.setPointerCapture(jid)}catch(_){}const r=jz.getBoundingClientRect();cx=e.clientX;cy=e.clientY;jy0.style.left=(cx-r.left)+'px';jy0.style.top=(cy-r.top)+'px';setJ(0,0)});
jz.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;e.preventDefault();setJ(e.clientX-cx,e.clientY-cy)});
const up=e=>{if(e.pointerId!==jid)return;jid=null;kn.style.transform='';S.jx=S.jy=0;keys.ShiftLeft=runOn;jy0.style.left='100px';jy0.style.top='calc(100% - 90px)'};
jz.addEventListener('pointerup',up);jz.addEventListener('pointercancel',up);jz.addEventListener('contextmenu',e=>e.preventDefault())}
// look: drag anywhere on the right (and the free area), like a shooter
{const lk=$('wklook');let lid=null,lx=0,ly=0;const SENS=.0046;
lk.addEventListener('pointerdown',e=>{if(lid!==null)return;e.preventDefault();lid=e.pointerId;lx=e.clientX;ly=e.clientY;try{lk.setPointerCapture(lid)}catch(_){}});
lk.addEventListener('pointermove',e=>{if(e.pointerId!==lid||!S.on||S.slide)return;e.preventDefault();const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(!S.climb)S.yaw-=dx*SENS;S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch-dy*SENS))});
const up=e=>{if(e.pointerId===lid)lid=null};lk.addEventListener('pointerup',up);lk.addEventListener('pointercancel',up);lk.addEventListener('contextmenu',e=>e.preventDefault())}
// prompts: say "tap USE" instead of "press F", and light the USE button when something can be used
{const rw=el=>{new MutationObserver(()=>{const t=el.textContent,n=t.replace(/[Pp]ress F\b/g,'Tap USE').replace(/[Pp]ress [EI]\b/g,'tap INSPECT').replace(/[Pp]ress V\b/g,'tap 3P').replace(/[Pp]ress R\b/g,'tap restart');if(n!==t)el.textContent=n;if(el===hDoor)$('tbu').classList.toggle('hot',el.style.display!=='none'&&/USE/.test(el.textContent))}).observe(el,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style']})};if(TOUCH){rw(hDoor);rw(hNear);rw(hToast)}}
const touchChk=()=>{wrot.style.display=(S.on&&TOUCH&&innerHeight>innerWidth*1.02)?'flex':'none'};
addEventListener('resize',touchChk);addEventListener('orientationchange',touchChk);
function touchOn(){if(!TOUCH)return;document.body.classList.add('tw');try{const el=document.documentElement,p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):(el.webkitRequestFullscreen?el.webkitRequestFullscreen():null);const lk=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}};if(p&&p.then)p.then(lk).catch(()=>{});else lk()}catch(e){}}
function touchOff(){if(!TOUCH)return;document.body.classList.remove('tw');S.jx=S.jy=0;runOn=false;$('tbr').classList.remove('on');$('tbu').classList.remove('hot');wrot.style.display='none';try{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}}
