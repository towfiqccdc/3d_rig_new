// ===================== INSPECTION POP-UP (press E in walk mode) =====================
window.POP=(()=>{const S=WK.S;
const st=document.createElement('style');st.textContent=`
#pop{position:fixed;inset:0;z-index:12;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(10,18,28,.38);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
#pop .focus{border-left:3px solid #10766c;background:#edf8f5;padding:10px 14px;margin:0 0 16px;color:#174943;line-height:1.45}
#pop .focus strong{display:block;font-size:13px}
#pop.on{display:flex;animation:popbg .16s ease-out}
#pop .pc{width:min(640px,100%);max-height:min(86vh,720px);display:flex;flex-direction:column;background:#fff;border-radius:20px;box-shadow:0 30px 80px rgba(8,16,28,.45),0 0 0 1px rgba(255,255,255,.4);overflow:hidden;animation:popc .22s cubic-bezier(.2,.9,.3,1.15)}
#pop .ph{display:flex;align-items:flex-start;gap:14px;padding:18px 18px 14px 20px;background:linear-gradient(135deg,#0f2a44,#14506b);color:#fff;position:relative}
#pop .ph:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:repeating-linear-gradient(135deg,#f5c400 0 14px,#1b1b1b 14px 28px)}
#pop .pi{flex:none;width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center}
#pop .pt{flex:1;min-width:0}#pop .pk{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8fe3cf}
#pop h2{margin:2px 0 0;font-size:21px;line-height:1.25;letter-spacing:-.01em;font-weight:750}
#pop .px{flex:none;width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;line-height:1;cursor:pointer}#pop .px:hover{background:rgba(255,255,255,.25)}
#pop .pb{padding:16px 20px 6px;overflow:auto;-webkit-overflow-scrolling:touch}
#pop .pl{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#667085;margin:0 0 6px}
#pop .pd{margin:0 0 16px;font-size:14.5px;line-height:1.6;color:#1d2939}
#pop .pg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
#pop .pq{border-radius:14px;padding:12px 14px 10px;border:1px solid}
#pop .pq.h{background:#fef3f2;border-color:#fecdca}#pop .pq.c{background:#ecfdf3;border-color:#abefc6}
#pop .pq h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:12px;letter-spacing:.09em;text-transform:uppercase}
#pop .pq.h h3{color:#b42318}#pop .pq.c h3{color:#067647}
#pop ul{list-style:none;margin:0;padding:0}#pop li{position:relative;padding:0 0 7px 20px;font-size:13.5px;line-height:1.45;color:#1d2939}
#pop .pq.h li:before{content:"";position:absolute;left:2px;top:6px;width:8px;height:8px;border-radius:2px;background:#d92d20;transform:rotate(45deg)}
#pop .pq.c li:before{content:"";position:absolute;left:1px;top:3px;width:5px;height:9px;border:solid #079455;border-width:0 2.5px 2.5px 0;transform:rotate(40deg)}
#pop .pf{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 20px 16px;border-top:1px solid #eaecf0;background:#fcfcfd}
#pop .pf span{font-size:12px;color:#667085}#pop kbd{font:700 11px system-ui,sans-serif;padding:2px 7px;border:1px solid #d0d5dd;border-bottom-width:2px;border-radius:6px;background:#fff;color:#344054;margin:0 2px}
#pop .go{padding:10px 18px;border:0;border-radius:11px;background:#0f766e;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer}#pop .go:hover{background:#0b5f58}

body.pop #wkt,body.pop #wkcross{display:none!important}
@keyframes popbg{from{opacity:0}to{opacity:1}}@keyframes popc{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
@media(max-width:620px){#pop .pg{grid-template-columns:1fr}#pop h2{font-size:18px}}
@media(max-height:540px){#pop{padding:8px}#pop .pc{max-height:94vh}#pop .ph{padding:10px 14px}#pop h2{font-size:17px}#pop .pi{display:none}#pop .pd{font-size:13px;margin-bottom:10px}#pop li{font-size:12.5px;padding-bottom:4px}#pop .pb{padding:10px 14px 2px}#pop .pf{padding:8px 14px 10px}}
@media(prefers-reduced-motion:reduce){#pop.on,#pop .pc{animation:none}}`;
document.head.appendChild(st);
const el=document.createElement('div');el.id='pop';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','pop-t');
el.innerHTML='<div class="pc"><div class="ph"><div class="pi"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M11 8v3.5M11 14.2v.1"/></svg></div><div class="pt"><div class="pk">Equipment inspection</div><h2 id="pop-t"></h2></div><button class="px" aria-label="Close">✕</button></div><div class="pb"><div class="focus"><strong>Inspection focus</strong><span></span></div><p class="pl">What it is</p><p class="pd"></p><div class="pg"><div class="pq h"><h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b42318" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>Hazards</h3><ul class="uh"></ul></div><div class="pq c"><h3><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#067647" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>Controls</h3><ul class="uc"></ul></div></div></div><div class="pf"><span><kbd>E</kbd><kbd>Esc</kbd><kbd>Enter</kbd> close</span><button class="go">Continue walking</button></div></div>';
document.body.appendChild(el);
const sgs=document.createElement('style');sgs.textContent=`#sgp{position:fixed;inset:0;z-index:12;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(8,14,22,.62);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
#sgp.on{display:flex;animation:popbg .16s ease-out}
#sgp .sc{max-width:min(96vw,1240px);max-height:94vh;display:flex;flex-direction:column;background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.5);overflow:hidden;animation:popc .22s cubic-bezier(.2,.9,.3,1.15)}
#sgp .sh{display:flex;align-items:center;gap:12px;padding:12px 14px 12px 18px;background:linear-gradient(135deg,#0f2a44,#14506b);color:#fff;position:relative}
#sgp .sh:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:repeating-linear-gradient(135deg,#f5c400 0 14px,#1b1b1b 14px 28px)}
#sgp .sh b{flex:1;font-size:18px;letter-spacing:-.01em}#sgp .sh button{width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer}
#sgp .sb{padding:14px;background:#eef1f4;display:block;text-align:center;overflow:auto}#sgp canvas{position:static!important;inset:auto!important;touch-action:auto;display:inline-block;vertical-align:top;max-width:min(90vw,1180px);max-height:calc(94vh - 200px);width:auto;height:auto;border-radius:8px;box-shadow:0 2px 14px rgba(0,0,0,.25)}
#sgp .sn{display:none;gap:10px;padding:0 14px 12px;background:#eef1f4;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}#sgp .sn.on{display:grid}#sgp .sn div{background:#fff;border:1px solid #d9dee5;border-radius:12px;padding:9px 12px}#sgp .sn b{display:block;font-size:13px;color:#0f2a44;margin-bottom:3px}#sgp .sn span{font-size:12px;color:#475467;line-height:1.4}#sgp .hn canvas{max-height:calc(94vh - 330px)!important}
#sgp .sf{padding:10px 18px 12px;font-size:13px;color:#475467;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}#sgp .sf kbd{font:700 11px system-ui,sans-serif;padding:2px 7px;border:1px solid #d0d5dd;border-bottom-width:2px;border-radius:6px;background:#fff;color:#344054}
@media(max-height:480px){#sgp canvas{max-height:60vh}#sgp .sf{padding:6px 14px}}`;document.head.appendChild(sgs);
const el2=document.createElement('div');el2.id='sgp';el2.setAttribute('role','dialog');el2.setAttribute('aria-modal','true');
el2.innerHTML='<div class="sc"><div class="sh"><b></b><button aria-label="Close">✕</button></div><div class="sb"></div><div class="sn"></div><div class="sf"><span></span><span><kbd>E</kbd> / <kbd>Enter</kbd> close</span></div></div>';document.body.appendChild(el2);
const openImage=sg=>{const src=sg.tex&&sg.tex.image;el2.querySelector('b').textContent=sg.title;el2.querySelector('.sf span').textContent=sg.sub||'';const sb=el2.querySelector('.sb');sb.innerHTML='';const sn=el2.querySelector('.sn');sn.innerHTML='';const nt=sg.notes||[];nt.forEach(n=>{const d=document.createElement('div');d.innerHTML='<b></b><span></span>';d.firstChild.textContent=n.t;d.lastChild.textContent=n.x;sn.appendChild(d)});sn.classList.toggle('on',nt.length>0);el2.querySelector('.sc').classList.toggle('hn',nt.length>0);
 if(src&&src.width){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);sb.appendChild(c)}else sb.textContent='Picture is still loading, try again.';
 S.pop=true;S.popUnlock=true;try{if(document.pointerLockElement)document.exitPointerLock()}catch(_){}el2.classList.add('on');document.body.classList.add('pop')};
const q=s=>el.querySelector(s);
function showList(selector,entries){
 const list=q(selector);
 list.innerHTML='';
 for(const text of entries){
  const item=document.createElement('li');
  item.textContent=text[0].toUpperCase()+text.slice(1);
  list.appendChild(item);
 }
}
const open=id=>{
 const card=inspectionViews[id];
 if(!card)return;
 q('.pk').textContent=card.viewId+' · '+card.category;
 q('.pk').title=card.path;
 q('#pop-t').textContent=card.title;
 q('.focus span').textContent=card.focus;
 q('.pd').textContent=card.partsDescription&&!originalBop?card.partsDescription:card.description;
 showList('.uh',card.hazards);
 showList('.uc',card.controls);
q('.go').textContent=S.on?'Continue walking':'Close';S.pop=true;S.popUnlock=true;try{if(document.pointerLockElement)document.exitPointerLock()}catch(_){}el.classList.add('on');document.body.classList.add('pop');q('.pb').scrollTop=0};
const close=()=>{if(!S.pop)return;window.HSEStops?.dismiss();S.pop=false;S.popUnlock=false;if(S.on){S.keepWalk=true;S.scrEnd=performance.now()}el.classList.remove('on');el2.classList.remove('on');document.body.classList.remove('pop');document.dispatchEvent(new Event('pointerlockchange'));if(S.on&&!S.inspecting&&!TOUCH&&!document.pointerLockElement)try{const p=renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(_){}};
const relock=e=>{e.preventDefault();close();try{const p=!S.inspecting&&!TOUCH&&renderer.domElement.requestPointerLock&&renderer.domElement.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(_){}};
q('.px').addEventListener('click',relock);q('.go').addEventListener('click',relock);el.addEventListener('click',e=>{if(e.target===el)relock(e)});el2.addEventListener('click',e=>{if(e.target===el2||e.target.tagName==='BUTTON')relock(e)});
document.addEventListener('pointerlockchange',()=>{if(S.pop&&S.on&&!document.pointerLockElement&&!S.popUnlock)close()});
addEventListener('keydown',e=>{if(S.pop&&!S.on&&['KeyE','Escape','Enter','Space'].indexOf(e.code)>=0){close();e.preventDefault()}});
return{open,close,openImage}})();
