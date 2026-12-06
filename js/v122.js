/* ===== v1.22.0.1: custom file + Google buttons, error screens, inactivity log-out, Help / What's New ===== */

/* ---- custom "Choose file" buttons ---- */
const UPI='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg>';
function fileUI(root){root.querySelectorAll('input[type=file]:not([data-fu])').forEach(inp=>{inp.dataset.fu='1';if(inp.style.display=='none')return;
const w=document.createElement('span');w.className='fpick';w.innerHTML=`<button type="button" class="fbtn">${UPI}<span>Choose file</span></button><span class="fnm">No file chosen</span>`;inp.after(w);inp.classList.add('fhid');
w.querySelector('button').onclick=()=>inp.click();inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];w.querySelector('.fnm').textContent=f?f.name:'No file chosen';w.classList.toggle('has',!!f)})})}
new MutationObserver(()=>{if(fileUI.q)return;fileUI.q=requestAnimationFrame(()=>{fileUI.q=0;fileUI(document)})}).observe(document.body,{childList:true,subtree:true});

/* ---- error screens and warnings ---- */
let ERRSHOWN=false;
function gwWarn(msg,ms){let e=document.getElementById('gwwarn');if(!e){e=document.createElement('div');e.id='gwwarn';e.setAttribute('role','status');document.body.appendChild(e)}
e.innerHTML=`<span class="wi">!</span><span>${msg}</span><button aria-label="Dismiss" onclick="this.parentNode.classList.remove('on')">✕</button>`;e.classList.add('on');clearTimeout(gwWarn.t);if(ms!==0)gwWarn.t=setTimeout(()=>e.classList.remove('on'),ms||6000)}
function gwError(code,title,detail){if(ERRSHOWN)return;ERRSHOWN=true;const info=`Gradewell ${GW_VER}\nCode: ${code}\n${detail||''}\nPage: ${location.href}\nBrowser: ${navigator.userAgent}\nTime: ${new Date().toISOString()}`;gwError.info=info;
let e=document.getElementById('gwerr');if(!e){e=document.createElement('div');e.id='gwerr';document.body.appendChild(e)}
e.innerHTML=`<div class="ebox" role="alertdialog" aria-labelledby="eh"><div class="eic">!</div><div class="ecode">${esc(code)}</div><h2 id="eh">${esc(title)}</h2><p>Gradewell ran into a problem. Your saved work is safe. Unsaved changes on this screen may be lost if you reload.</p><details><summary>Technical details</summary><pre>${esc(info)}</pre></details><div class="ebtn"><button class="btn" onclick="location.reload()">Reload</button><button class="btn s" onclick="navigator.clipboard&&navigator.clipboard.writeText(gwError.info).then(()=>pop('Copied'))">Copy details</button><button class="btn s" onclick="ERRSHOWN=false;document.getElementById('gwerr').remove()">Keep working</button><a class="btn s" href="help.html#errors" target="_blank" rel="noopener">Help</a></div></div>`}
window.addEventListener('error',e=>{if(!e.filename||!/\/js\//.test(e.filename)||/^Script error/.test(e.message||''))return;gwError('GW-JS-500','Something went wrong',`${e.message}\n${(e.filename||'').split('/').pop()}:${e.lineno}:${e.colno}`)});
window.addEventListener('unhandledrejection',e=>{const r=e.reason||{};const m=String(r.message||r.code||r);if(/auth\/|network|PERMISSION_DENIED|popup/i.test(m))return;gwError('GW-ASYNC-501','A background task failed',m)});
addEventListener('offline',()=>gwWarn('You are offline. Changes are kept and saved when you reconnect.',0));
addEventListener('online',()=>gwWarn('Back online.',3000));
(function(){try{localStorage.setItem('gw_t','1');localStorage.removeItem('gw_t')}catch(e){setTimeout(()=>gwWarn('This browser is blocking storage, so “Remember me” and settings will not be kept.'),1500)}})();
if(typeof FB!=='undefined'&&!FB)setTimeout(()=>gwWarn('Could not reach the sign-in service. Check your connection or ad blocker, then reload.',0),2500);

/* ---- log out after inactivity ---- */
const IDLE_K='gw_idle',idleMin=()=>{const v=lsGet(IDLE_K);return v==null?30:+v||0};let LAST=Date.now(),IDLEW=false;
['mousemove','mousedown','keydown','touchstart','scroll','wheel'].forEach(t=>addEventListener(t,()=>{if(Date.now()-LAST>1000){LAST=Date.now();if(IDLEW)idleHide()}},{passive:true,capture:true}));
function idleHide(){IDLEW=false;const e=document.getElementById('gwidle');if(e)e.remove()}
function idleSet(v){lsSet(IDLE_K,String(v));LAST=Date.now();pop(+v?'Auto log out after '+v+' minutes':'Auto log out is off')}
function idleOut(){const m=idleMin();idleHide();try{md();closeDr();hddHide()}catch(e){}try{if(U&&U.role=='t'&&dirty)persistNow()}catch(e){}if(PREV){exitPrev();return}try{out(true)}catch(e){U=null}
setTimeout(()=>{if(typeof FBE!=='undefined'){FBE={ok:true,h:'Signed out for inactivity',msg:'You were logged out after '+m+' minute'+(m==1?'':'s')+' with no activity. Your saved work is safe. Log in again to continue.'};R()}},300)}
setInterval(()=>{const m=idleMin();if(!U||!m)return;const left=m*60e3-(Date.now()-LAST);if(left<=0)return idleOut();
if(left<=60e3){IDLEW=true;let e=document.getElementById('gwidle');if(!e){e=document.createElement('div');e.id='gwidle';document.body.appendChild(e)}
e.innerHTML=`<div class="ebox"><div class="eic wa">⏱</div><h2>Are you still there?</h2><p>For your security you will be logged out in <b>${Math.ceil(left/1000)}</b> seconds.</p><div class="ebtn"><button class="btn" onclick="LAST=Date.now();idleHide()">Stay signed in</button><button class="btn s" onclick="idleOut()">Log out now</button></div></div>`}},1000);

/* ---- Help, What's New, auto log out in the account menu and sidebar ---- */
const _um122=umOpen;umOpen=function(){_um122();const d=document.getElementById('hdd');if(!d)return;const m=idleMin(),f=d.querySelector('.umr');if(f)f.insertAdjacentHTML('beforebegin',`<a class="uml" href="help.html" target="_blank" rel="noopener">Help</a><a class="uml" href="whats-new.html" target="_blank" rel="noopener">What's New</a><div class="umr"><span>Auto log out</span><select onchange="idleSet(this.value)" onclick="event.stopPropagation()">${[[0,'Off'],[5,'5 min'],[15,'15 min'],[30,'30 min'],[60,'1 hour'],[120,'2 hours']].map(o=>`<option value="${o[0]}" ${o[0]==m?'selected':''}>${o[1]}</option>`).join('')}</select></div>`)};
const _R122=R;R=function(){_R122();const n=document.querySelector('#app nav');if(n&&!n.querySelector('.nvf'))n.insertAdjacentHTML('beforeend',`<div class="nvf"><a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><span>v${GW_VER}</span></div>`);
if(U&&!PREV&&lsGet('gw_seen_ver')!==GW_VER){lsSet('gw_seen_ver',GW_VER);setTimeout(wnOpen,600)}};
function wnOpen(){$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:520px"><div style="display:flex;gap:12px;align-items:center">${LOGO(44)}<div><h2 style="margin:0">What's New</h2><span class="mt">Gradewell ${GW_VER}</span></div></div><ul class="wnl"><li>Separate files for styles and code, plus a lighter build for older browsers</li><li>Help and What's New pages, and a custom “page not found” screen</li><li>Clear error screens with details you can copy</li><li>Automatic log out after inactivity, with a 60-second warning (change it in the account menu)</li><li>Custom file and Google sign-in buttons</li></ul><div class="mf" style="padding:12px 0 0;border:0"><a class="btn s" href="whats-new.html" target="_blank" rel="noopener">See all updates</a><button class="btn" onclick="md()">Got it</button></div></div></div>`}
(function(){const f=$('#ft');if(f)f.innerHTML='Gradewell '+GW_VER+' · a simulated gradebook for practice · <a href="help.html" target="_blank" rel="noopener">Help</a> · <a href="whats-new.html" target="_blank" rel="noopener">What\'s New</a>'})();

/* ---- 1.22.2.1: opening the bell marks every notification as read ---- */
const _bell1222=bell;bell=function(){_bell1222();const d=document.getElementById('hdd');if(!d||d.style.display!='block'||!U||U.role!='s')return;
const r=RDS(U.id);let ch=0;notifFor(U.id).forEach(n=>{if(!r[n.id]){r[n.id]=1;ch++}});if(!ch)return;if(!PREV)save();
document.querySelectorAll('.hdr .bd,nav .bd2').forEach(e=>e.remove());const b=d.querySelector('.mbtn');if(b)b.disabled=true};
