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
e.innerHTML=`<div class="ebox"><div class="eic wa">${ic('clock',28,'#1d5fd6')}</div><h2>Are you still there?</h2><p>For your security you will be logged out in <b>${Math.ceil(left/1000)}</b> seconds.</p><div class="ebtn"><button class="btn" onclick="LAST=Date.now();idleHide()">Stay signed in</button><button class="btn s" onclick="idleOut()">Log out now</button></div></div>`}},1000);

/* ---- Help, What's New, auto log out in the account menu and sidebar ---- */
const _R122=R;R=function(){_R122();const n=document.querySelector('#app nav');if(n&&!n.querySelector('.nvf'))n.insertAdjacentHTML('beforeend',`<div class="nvf"><a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><span>v${GW_VER}</span></div>`);
if(U&&!PREV&&lsGet('gw_seen_ver')!==GW_VER){lsSet('gw_seen_ver',GW_VER);setTimeout(wnOpen,600)}};
function wnOpen(){$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:520px"><div style="display:flex;gap:12px;align-items:center">${LOGO(44)}<div><h2 style="margin:0">What's New</h2><span class="mt">Gradewell ${GW_VER}</span></div></div><ul class="wnl"><li>Undo a seating auto-fill to restore the previous arrangement</li><li>Prepare scores for selected students directly in Edit Assignment</li><li>Account links are grouped, and class shortcuts open quick attendance</li></ul><div class="mf" style="padding:12px 0 0;border:0"><a class="btn s" href="whats-new.html" target="_blank" rel="noopener">See all updates</a><button class="btn" onclick="md()">Got it</button></div></div></div>`}
(function(){const f=$('#ft');if(f)f.innerHTML='Gradewell '+GW_VER+' · a simulated gradebook for practice · <a href="help.html" target="_blank" rel="noopener">Help</a> · <a href="whats-new.html" target="_blank" rel="noopener">What\'s New</a>'})();

/* ---- 1.22.2.1: opening the bell marks every notification as read ---- */
const _bell1222=bell;bell=function(){_bell1222();const d=document.getElementById('hdd');if(!d||d.style.display!='block'||!U||U.role!='s')return;
const r=RDS(U.id);let ch=0;notifFor(U.id).forEach(n=>{if(!r[n.id]){r[n.id]=1;ch++}});if(!ch)return;if(!PREV)save();
document.querySelectorAll('.hdr .bd,nav .bd2').forEach(e=>e.remove());const b=d.querySelector('.mbtn');if(b)b.disabled=true};

/* ---- 1.22.3.1: one assignment page shared by students and teachers ---- */
NAV.t.push(['tad','Assignment']);
const ptsTxt=a=>+a.pts>0?a.pts:'Not Set',mulRow=a=>{const m=+am(a);return m!==1&&m!==0?`<div class="mlr"><span>Multiplier:</span> ${m}</div>`:''};
function adCard(c,a,grading,extra){const links=(a.res||'').split('\n').map(x=>x.trim()).filter(x=>/^https?:\/\//.test(x)),pl=(per().find(p=>p[0]==(D.mode=='p4'?topK(c):tm(a,a.term)))||[0,'Progress'])[1];
return`<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${fd(a.start)} &nbsp; End: ${fd(a.due)}</div></div>${extra||''}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span><span>${esc(c.name)}</span></div><div class="r"><span>Category:</span><span>${esc(kof(c,a).name)}</span></div><div class="r"><span>Start Date:</span><span>${fd(a.start)}</span></div><div class="r"><span>End Date:</span><span>${fd(a.due)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c,a)?'<div class="nb4">This assignment is not included in the grade calculation</div>':''}<div class="h2">${esc(pl)}</div>${grading}${mulRow(a)}</div>
${a.desc||a.cm?`<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc||'')}${a.desc&&a.cm?'\n\n':''}${esc(a.cm||'')}</div></div>`:''}${links.length?`<div class="ads"><div class="h">Resources</div><div class="pw">${links.map(l=>`<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('\n')}</div></div>`:''}</div>`}
const clsAvg=(c,a,includeDrafts=U&&U.role=='t')=>{const n=stu(c).map(s=>P(includeDrafts?dv(c,s.id,a.id):(c.sc[s.id]||{})[a.id])).filter(x=>!x.x&&(x.z||x.n!=null)).map(x=>x.z?0:x.n);return n.length?+(n.reduce((x,y)=>x+y,0)/n.length).toFixed(1):null};
PG.asd=function(){const c=AD&&clsOf(AD.cid),a=c&&c.as.find(x=>x.id==AD.aid);if(!a||!mine().includes(c)){AD=null;pg='td';return PG.td()}
const sid=U.id,v=(c.sc[sid]||{})[a.id]||'',q=P(v),cm=((c.cm2||{})[sid]||{})[a.id]||'',s=sVal(q),pc=pctOf(a,q),avg=clsAvg(c,a),bl={gr:'Grades',as:'Assignments',cal:'Calendar',gu:'Grade Book Updates',td:'Home',msg:'Message Center'}[AD.back]||'Back';
const g=`<div class="gg"><div><span>Score:</span><b>${String(v).trim()?(s===''?'—':esc(s)):'Not scored yet'}</b></div><div><span>Total Points:</span><b>${ptsTxt(a)}</b></div>${pc!=null&&+a.pts>0?`<div><span>Percent:</span><b>${fmtP(pc)}</b></div>`:''}${avg!=null?`<div><span>Average Score:</span><b>${avg}</b></div>`:''}</div>${q.f.length?`<div class="gfr">${flagsH(v)}</div>`:''}${cm?`<div class="gcmt"><span>Comments:</span><div>${esc(cm)}</div></div>`:''}`;
return`<div class="ich">${bk('adBack()')}<h2>${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="adBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c,a,g)}`};
let TAD=null;
openT=function(aid){const c=C();if(!c||!c.as.some(x=>x.id==aid))return;TAD={cid:c.id,aid,back:pg=='tad'?(TAD&&TAD.back)||'asg':pg};pg='tad';closeDr();R();scrollTo(0,0)};
function tadBack(){pg=(TAD&&TAD.back)||'asg';R()}
function tadPrev(){const c=clsOf(TAD.cid),s=stu(c)[0];if(!s)return pop('Add a student first');const a=TAD.aid;viewAs(s.id);goA(c.id,a)}
PG.tad=function(){const c=TAD&&clsOf(TAD.cid),a=c&&c.as.find(x=>x.id==TAD.aid);if(!a){pg='asg';return PG.asg()}cid=c.id;const ss=stu(c),vs=ss.map(s=>dv(c,s.id,a.id)),qs=vs.map(P),avg=clsAvg(c,a),sc=vs.filter(v=>String(v).trim()).length,mi=qs.filter(q=>q.f.includes('M')).length,bl={asg:'Assignments',gb:'Grade Book',cc:'Teaching Center'}[TAD.back]||'Back';
const btns=`<div class="bar" style="margin:0"><button class="btn" onclick="openA('${a.id}')">Edit</button><button class="btn s" onclick="${ss.length?`fgOpen('${ss[0].id}','${a.id}')`:"pop('Add a student first')"}">Score</button><button class="btn s" onclick="tadPrev()">View as student</button></div>`;
const g=`<div class="gg"><div><span>Average Score:</span><b>${avg==null?'Not scored yet':avg}</b></div><div><span>Total Points:</span><b>${ptsTxt(a)}</b></div><div><span>Scored:</span><b>${sc}/${ss.length}</b></div><div><span>Missing:</span><b>${mi}</b></div>${a.draft?'<div><span>Status:</span><b>Draft</b></div>':''}${a.portal===false?'<div><span>Portal:</span><b>Hidden</b></div>':''}</div>`;
const rows=ss.map((s,i)=>{const v=vs[i],q=qs[i],cm=((c.cm2||{})[s.id]||{})[a.id]||'',p=pctOf(a,q);return`<div class="grow" onclick="fgOpen('${s.id}','${a.id}')"><span class="ic0"><span class="aic" style="font-size:11px;color:#3f74d6">${esc(ini(s.name))}</span></span><div class="nm0"><div class="nm">${esc(s.name)}</div></div><div class="du">${p!=null&&+a.pts>0?fmtP(p):''}</div><div class="cm0" title="${esc(cm)}">${cm?CMI+esc(cm):''}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${String(v).trim()?esc(sOut(a,v))||'—':'<span class="mt">Not scored yet</span>'}</div><span class="cv">${chv()}</span></div>`}).join('');
return`<div class="ich">${bk('tadBack()')}<h2>${esc(c.per)} – ${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="tadBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c,a,g,btns)}<div class="adc" style="margin-top:16px;padding:0"><div class="ads" style="margin:0;border:0"><div class="h">Student Scores <span class="mt">· ${sc}/${ss.length} scored</span></div>${rows||'<div class="ne">No students in this class.</div>'}</div></div>`};
const _sa1223=saveA;saveA=function(){const c=C(),was=DR&&c?c.as.find(x=>x.id==DR):null,old=was?{name:was.name,due:was.due,pts:was.pts}:null,id=DR;_sa1223();if(!old||$('#dr').classList.contains('open'))return;const a=c.as.find(x=>x.id==id);if(!a)return;
const ch=[];if(a.name!==old.name)ch.push('renamed to '+a.name);if(a.due!==old.due)ch.push('due date changed to '+fd(a.due));if(+a.pts!==+old.pts)ch.push('total points changed to '+ptsTxt(a));if(ch.length){UPD().push({id:uid(),t:Date.now(),cid:c.id,sid:'*',aid:a.id,kind:'asgu',label:ch.join(', ')});trimUpd();save()}if(pg=='tad')R()};

/* ---- 1.22.3.1: IC-style grade notifications ---- */
const GPEND=new Map();
const gpct=(c,sid,term)=>{const rows=courseGradeRows(c,sid,term);return [rows.find(r=>r.current)?.value,rows.find(r=>r.code=='FINAL').value]};
const _lu1223=logUpd;logUpd=function(c,sid,aid){
  _lu1223.apply(this,arguments);
  const a=c.as.find(x=>x.id==aid),term=a?(D.mode=='p4'?semOfA(a):tm0(a)):gradeTerm();
  const key=c.id+'|'+sid+'|'+term;
  if(GPEND.has(key))return;
  GPEND.set(key,gpct(c,sid,term));
  setTimeout(()=>{
    const before=GPEND.get(key);
    GPEND.delete(key);
    if(clsOf(c.id)!==c)return;
    const labels=[gradePeriods(term).find(([code])=>code==topK(c,term))?.[1]||'Progress','Final Avg'];
    const changes=[];
    gpct(c,sid,term).forEach((value,i)=>{
      if(value!=null&&gNum(value)!==gNum(before[i]))changes.push({id:uid(),t:Date.now()+i,cid:c.id,sid,kind:'grd',term,label:labels[i],v:value});
    });
    if(changes.length){UPD().push(...changes);trimUpd();persistNow()}
  },0);
};
const _nf1223=notifFor;notifFor=function(sid){const st=D.st.find(x=>x.id==sid),fn=st?st.name.split(' ')[0]:'You',o=_nf1223(sid),inC=c=>c&&c.stu.includes(sid);
o.forEach(n=>{const c=n.cid&&clsOf(n.cid),a=c&&n.aid&&c.as.find(x=>x.id==n.aid);if(!c)return;if(n.id.startsWith('m:')&&a)n.txt=`${fn} has a missing assignment: ${a.name} in ${c.name}`;else if(n.id.startsWith('a:')){const k=n.id.slice(2),v=(D.att[k]||{})[sid]||{},d=k.split('|')[1];n.txt=`${fn} was marked ${v.s=='A'?'absent':v.s=='T'?'tardy':'out'} in ${c.name} on ${fd(d)}`}else if(n.id.startsWith('n:')&&a)n.txt=`New assignment in ${c.name}: ${a.name}, due ${fd(a.due)}`});
UPD().forEach(u=>{const c=clsOf(u.cid);if(!inC(c))return;if(u.kind=='grd'&&u.sid==sid)o.push({id:'u'+u.id,t:u.t,type:'grade',title:'Updated grade: '+c.name+': '+u.label,txt:`${fn} has an updated grade of ${gNum(u.v)} in ${c.name}: ${u.label}`,body:`${u.label}: ${gNum(u.v)} in ${c.name}`,cid:c.id});
else if(u.kind=='asgu'){const a=c.as.find(x=>x.id==u.aid);if(a&&a.portal!==false&&!a.draft)o.push({id:'u'+u.id,t:u.t,type:'assignment',title:a.name+' was updated',txt:`${a.name} in ${c.name} was updated: ${u.label}`,body:u.label,cid:c.id,aid:a.id})}});return o.sort((x,y)=>y.t-x.t)};

/* ---- 1.22.3.1: icon pack instead of emojis; grade calculator is teacher-only and restyled ---- */
const CMI='<svg class="ici" width="14" height="14" viewBox="0 0 24 24" aria-label="Comment"><path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
calcOpen=function(){if(!U||U.role!='t')return;const f=(id,l)=>`<label class="cf"><span>${l}</span><input id="${id}" type="number" inputmode="decimal" oninput="calcRun()"></label>`;
$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc gcal"><div class="gch2"><span class="gci">${ic('tune',22,'#fff')}</span><div style="flex:1"><h2>Grade Calculator</h2><span class="mt">Work out a percent, or the score a student needs.</span></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div>
<div class="gcb"><div class="fsec"><div class="fh">Percent</div><div class="fb cgrid">${f('ca_e','Points earned')}${f('ca_p','Points possible')}</div></div><div class="fsec"><div class="fh">Score needed</div><div class="fb cgrid">${f('ca_s','Points so far')}${f('ca_q','Possible so far')}${f('ca_r','Remaining points')}${f('ca_t','Target %')}</div></div><div id="ca_o" class="cout"><span class="mt">Enter numbers to see results.</span></div></div></div></div>`;setTimeout(()=>{const e=$('#ca_e');if(e)e.focus()},50)};

/* ---- 1.22.4.1: login page side panel ---- */
const _R1224=R;R=function(){document.body.classList.toggle('li',!U);_R1224();if(U)return;const g=document.querySelector('#app .lg');if(!g||g.querySelector('.lgi'))return;
const it=(i,t)=>`<li><i>${ic(i,16,'#fff')}</i>${t}</li>`;g.insertAdjacentHTML('beforeend',`<div class="lgi"><h1>Your class, all in one place.</h1><p>A simulated gradebook and student portal for practice: grade books, attendance, assignments and messages, on any device.</p><ul>${it('doc','Grade book with flags, drafts and posting')}${it('check','Attendance by list or seating chart')}${it('sync','Import grades from Google Classroom')}${it('bell','Notifications when grades change')}</ul><div class="ll"><a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><a>v${GW_VER}</a></div></div>`)};

/* ===== 1.22.10.1: favicon, tours, login classroom, legal links, class boxes, extension download, no text selection ===== */
const MYSITE='https://minidiamonddev.github.io/',COPY='© 2026 MiniDiamond. All Rights Reserved.';
const _fav12210=favUp;favUp=function(){const o=(typeof D!=='undefined'&&D&&D.icon)||{};if(o.img||(o.c&&o.c!='#6aae2a')||(o.t&&o.t!='g'))return _fav12210();let l=document.querySelector('link[rel=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}l.type='image/svg+xml';l.href='favicon.svg'};try{favUp()}catch(e){}
document.addEventListener('dragstart',e=>{const t=e.target;if(!(t&&t.closest&&t.closest('[draggable="true"]')))e.preventDefault()});

/* disclaimer pop-up */
disc=function(){$('#dz').innerHTML=`<div class="mb"><div class="mc dsc"><div class="dsh2">${LOGO(40)}<div><h2>Before you continue</h2><span class="mt">Gradewell ${GW_VER}</span></div></div><p>Gradewell is an <b>independent classroom simulation</b> for practice and demonstration. It is not associated with, endorsed by or connected to any school, district or student information system company. Product names belong to their owners.</p><p>Do not use it for official grades, records or real student data.</p><label class="ck"><input type="checkbox" id="dk" onchange="$('#dgo').disabled=!this.checked"> I understand Gradewell is a simulation and accept the <a href="terms.html" target="_blank" rel="noopener">Terms</a> and <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</label><label class="ck"><input type="checkbox" id="dnr"> Don't show this again</label><button id="dgo" class="btn w" disabled onclick="ack()">I Agree &amp; Continue</button><div class="mt dcp">${COPY}</div></div></div>`};

/* first-time tours */
const TOURS={t:[['school','Welcome to Gradewell','A quick tour of the teacher side. You can reopen it any time from the account menu.'],['school','Create your classes','Add a class with its period, room and time, or copy the setup of another class.','cls'],['group','Add students','Paste one name per line on the Roster. Usernames and passwords are made for you. Use View as student to see their view.','ro'],['list','Add assignments','Press + Add Assignment. Name, abbreviation, category and points are required, and the Student Preview shows what students will see.','asg'],['doc','Grade with flags','Type scores like 90LT (Late, Turned In) or M (Missing). Right-click a cell to toggle flags, then press Save to publish drafts.','gb'],['check','Take attendance','Use the list or the seating chart. Tap a desk to cycle Present, Absent, Tardy and Out.','att'],['sync','Bring in Google Classroom grades','SIS Sync imports a Classroom CSV or grades sent from the Gradewell Chrome extension.','sis'],['check',"You're all set","Help and What's New are at the bottom of the menu. Have fun teaching!"]],
s:[['school','Welcome to Gradewell','A quick look around your student portal.'],['home','Home','Your schedule, missing and due work, recent updates, announcements and inbox.','td'],['doc','Grades','Each course shows its progress grades. Posted grades are bold. Open a course to see every assignment.','gr'],['list','Assignments','Everything by due date. Use Missing to see what needs attention.','as'],['bell','Notifications','The bell shows new scores, grade changes and messages. Opening it marks them as read.'],['mail','Message Center','Announcements and inbox messages from your teacher.','msg'],['check',"You're all set",'Help is at the bottom of the menu. Good luck!']]};
let TS=0,TOURQ=false;const tourK=()=>'gw_tour_'+(U?U.role:'s');
function tourHl(p){document.querySelectorAll('nav a.thl').forEach(e=>e.classList.remove('thl'));if(!p)return;const a=[...document.querySelectorAll('nav a')].find(x=>(x.getAttribute('onclick')||'').includes("pg='"+p+"'"));if(a)a.classList.add('thl')}
function tourOpen(){if(!U)return;hddHide();TS=0;tourDraw()}
function tourDraw(){const L=TOURS[U.role]||TOURS.s,s=L[TS];tourHl(s[3]);const last=TS==L.length-1;
$('#md').innerHTML=`<div class="mb"><div class="mc tour" role="dialog" aria-label="Tour"><div class="tic">${ic(s[0],30,'#fff')}</div><div class="mt">Step ${TS+1} of ${L.length}</div><h2>${esc(s[1])}</h2><p>${esc(s[2])}</p><div class="tdots">${L.map((x,i)=>`<i class="${i==TS?'on':''}"></i>`).join('')}</div><div class="tbtn"><button class="btn s" onclick="tourEnd()">Skip tour</button><span class="sp"></span>${TS?'<button class="btn s" onclick="TS--;tourDraw()">Back</button>':''}${s[3]?`<button class="btn s" onclick="tourGo('${s[3]}')">Show me</button>`:''}<button class="btn" onclick="${last?'tourEnd()':'TS++;tourDraw()'}">${last?'Finish':'Next'}</button></div></div></div>`}
function tourGo(p){const k=TS;md();pg=p;sel=null;R();TS=k;tourDraw()}
function tourEnd(){lsSet(tourK(),'1');tourHl(null);md()}

/* login classroom animation + legal */
const CLASSROOM=`<svg class="clsa" viewBox="0 0 460 230" role="img" aria-label="Animated classroom"><rect x="58" y="12" width="300" height="118" rx="4" fill="#0e2a5c" stroke="#cfe0ff" stroke-width="4"/><path class="chk c1" d="M82 44h130"/><path class="chk c2" d="M82 70h190"/><path class="chk c3" d="M82 96h96"/><text class="ap" x="268" y="104">A+</text>
<g class="tch"><circle cx="400" cy="92" r="13" fill="#ffd8b8"/><path d="M384 140v-26a16 16 0 0 1 32 0v26z" fill="#93c5fd"/><path class="ptr" d="M386 112l-30-20" stroke="#ffd8b8" stroke-width="5" stroke-linecap="round"/></g>
${[110,220,330].map((x,i)=>`<g><circle cx="${x}" cy="158" r="13" fill="${['#f1c7a3','#c99a76','#f5d0b5'][i]}"/><path d="M${x-17} 192v-12a17 17 0 0 1 34 0v12z" fill="${['#60a5fa','#f472b6','#34d399'][i]}"/>${i==1?`<path class="hand" d="M${x+12} 176l14-30" stroke="#c99a76" stroke-width="5" stroke-linecap="round"/>`:''}<rect x="${x-44}" y="190" width="88" height="10" rx="2" fill="#cbd5e1"/><rect x="${x-34}" y="200" width="6" height="22" fill="#94a3b8"/><rect x="${x+28}" y="200" width="6" height="22" fill="#94a3b8"/><rect class="pap p${i}" x="${x-18}" y="184" width="22" height="6" rx="1" fill="#fff"/></g>`).join('')}
<g class="fl f1"><circle cx="40" cy="170" r="10" fill="#22c55e"/><path d="M35 170l4 4 7-8" stroke="#fff" stroke-width="2.4" fill="none"/></g><g class="fl f2"><circle cx="430" cy="190" r="10" fill="#3b82f6"/><text x="430" y="194" text-anchor="middle" font-size="11" fill="#fff" font-family="Arial">93</text></g></svg>`;
const legalL=()=>`<a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><a href="terms.html" target="_blank" rel="noopener">Terms</a><a href="privacy.html" target="_blank" rel="noopener">Privacy</a><a href="${MYSITE}" target="_blank" rel="noopener">MiniDiamond</a>`;
const _R12210=R;R=function(){if(U&&!PREV&&!lsGet(tourK())&&!TOURQ){TOURQ=true;lsSet('gw_seen_ver',GW_VER);setTimeout(()=>{if(U&&!document.querySelector('#md .mb,#dz .mb'))tourOpen();else TOURQ=false},800)}_R12210();
if(!U){const g=document.querySelector('#app .lgi');if(g&&!g.dataset.v){g.dataset.v='1';g.innerHTML=`${CLASSROOM}<h1>Learn by doing.</h1><p>Gradewell is a classroom simulation engine for everyone: practice grading, attendance and assignments, or explore what a student portal feels like. It is not associated with any school, district or company.</p><div class="lft">${[['doc','Grade book'],['check','Attendance'],['sync','Classroom sync'],['bell','Alerts']].map(x=>`<span>${ic(x[0],15,'#fff')}${x[1]}</span>`).join('')}</div><div class="ll">${legalL()}</div><div class="lcp">${COPY} · v${GW_VER}</div>`}return}
const f=document.querySelector('#app nav .nvf');if(f&&!f.dataset.v){f.dataset.v='1';f.innerHTML=`${legalL()}<span>v${GW_VER} · ${COPY}</span>`}};
umOpen=function(){
  const teacher=U.role=='t',student=!teacher&&D.st.find(s=>s.id==U.id),idle=idleMin();
  const action=(label,call)=>`<button type="button" class="uml" onclick="hddHide();${call}">${label}</button>`;
  const link=(label,url)=>`<a class="uml" href="${url}" target="_blank" rel="noopener">${label}</a>`;
  const group=(label,items)=>`<section class="um-group"><h3 class="ums">${label}</h3>${items}</section>`;
  const account=action('Settings',teacher?'acctOpen()':"pg='more';sel=null;R()")+
    (teacher?action('Apps','appsOpen()')+action('SIS Sync',"pg='sis';R()"):action('Notifications','setTimeout(bell,0)'));
  const timeout=`<label class="umr"><span>Auto log out</span><select aria-label="Auto log out" onchange="idleSet(this.value)">${[[0,'Off'],[5,'5 min'],[15,'15 min'],[30,'30 min'],[60,'1 hour'],[120,'2 hours']].map(([value,label])=>`<option value="${value}" ${value==idle?'selected':''}>${label}</option>`).join('')}</select></label>`;
  hddShow('um',`<div class="umh"><b>${esc(teacher?tchr():student?.name||'')}</b><span class="mt">${teacher?'Teacher':'Student'}${student?' · '+esc(student.user):''}${PREV?' · Preview':''}</span></div>
${group('Account',account+timeout)}
${group('Help &amp; updates',link('Help','help.html')+link("What's New",'whats-new.html')+action('Take the tour','tourOpen()')+action('About Gradewell','aboutGW()'))}
${group('Policies &amp; links',link('Terms of Service','terms.html')+link('Privacy Policy','privacy.html')+link('MiniDiamond site',MYSITE))}
<div class="umf2"><button type="button" class="mbtn" onclick="hddHide();${PREV?'exitPrev()':'out()'}">${PREV?'Exit Preview':'Log Off'}</button><div class="mt">${COPY}</div></div>`);
};

/* classes as boxes, row by row */
const CLASS_SHORTCUTS={
  gradebook:['doc','Grade Book','gb'],assignments:['list','Assignments','asg'],
  attendance:['check','Attendance','att'],seating:['seat','Seating','att'],
  roster:['group','Roster','ro'],message:['mail','Message','tmg']
};
function classShortcut(c,key,tile=false){
  const [icon,label]=CLASS_SHORTCUTS[key];
  return `<button type="button" ${tile?'':'class="btn s sm ibt"'} title="${label}" ${key=='attendance'?`data-quick-att="${esc(c.id)}"`:''} onclick="classQuick('${c.id}','${key}')">${ic(icon,tile?20:16,tile?'#1d5fd6':'currentColor')}<span>${label}</span></button>`;
}
function classQuick(id,key){
  const c=clsOf(id),action=CLASS_SHORTCUTS[key];
  if(!c||!action||!U||U.role!='t')return;
  if(key=='attendance'){dt=today;gbAttendanceOpen(false,id);return}
  if(key=='message'){mgComposeFrom(id);return}
  cid=id;pg=action[2];
  if(key=='seating')ATV='seat';
  R();
}
PG.cls=function(){const cur=C()&&C().id,cols=['#1d5fd6','#111418','#0f9d58','#f4511e','#8e24aa','#00897b','#e53935','#3949ab'],n=D.classes.length,B=(i,t,a,k)=>`<button class="btn ${k||'s'} sm ibt" onclick="${a}">${i?ic(i,16,'currentColor'):''}<span>${t}</span></button>`;
const add=`<div class="box"><div class="bh">${ic('school',18,'#1d5fd6')} Add a class</div><div class="pad2"><div class="bar"><input id="cn" placeholder="Class name (e.g. Algebra II)" style="min-width:220px"><input id="cp" placeholder="Block / period" style="width:130px"><select id="ct">${CTYPES.map(t=>`<option>${t}</option>`).join('')}</select><input id="cr" placeholder="Room" style="width:90px"><input id="ctm" placeholder="Time (7:30 AM - 10:30 AM)" style="width:210px"></div><div class="bar"><label>Start from <select id="cf"><option value="classic">Classic (Formative 40 · Summative 50 · Final 10)</option><option value="points">Points-based (no weights)</option>${D.classes.map(c=>`<option value="${c.id}">Copy settings from ${esc(c.name)}</option>`).join('')}</select></label><button class="btn" onclick="addC()">Create class</button></div></div></div>`;
const rows=D.classes.map((c,i)=>{const ss=stu(c),ps=ss.map(s=>calc(c,s.id).pct).filter(x=>x!=null),av=ps.length?ps.reduce((x,y)=>x+y)/ps.length:null,na=c.as.filter(a=>tm(a)==T).length,go=p=>`cid='${c.id}';${p}R()`;
return`<div class="crow${c.id==cur?' cur':''}"><span class="cbar" style="background:${cols[i%cols.length]}"></span><div class="cmain"><div class="ctop"><a class="lk2" onclick="${go('')}">${esc(c.per)} · ${esc(c.name)}</a>${c.id==cur?'<span class="ctag">Current</span>':''}</div><div class="sub">${esc(c.type||'Core')}${c.room?' · Rm '+esc(c.room):''}${c.time?' · '+esc(c.time):''}</div></div>
<div class="cst"><div><b>${ss.length}</b><span>Students</span></div><div><b>${c.as.length}</b><span>Assignments</span><small>${na} this term</small></div><div><b>${av==null?'—':Math.round(av)+'%'}</b><span>Average</span></div></div>
<div class="cact"><div class="class-quick-tools">${['gradebook','assignments','attendance','seating','roster','message'].map(key=>classShortcut(c,key)).join('')}</div><div class="class-settings-tools">${B('tune','Edit',`clsEdit('${c.id}')`)}${B('list','Duplicate',`clsDup('${c.id}')`)}${c.id!=cur?B('','Make current',go('')):''}</div></div>
<div class="cord"><button class="btn s sm" title="Move up" ${i?'':'disabled'} onclick="mvC('${c.id}',-1)">&#9650;</button><button class="btn s sm" title="Move down" ${i<n-1?'':'disabled'} onclick="mvC('${c.id}',1)">&#9660;</button><button class="btn r sm" onclick="askDelC('${c.id}')">Remove</button></div></div>`}).join('');
return`<h2>Classes</h2>${add}${n?`<div class="clist">${rows}</div><p class="mt">The current class is the one the Grade Book, Attendance, Roster and Settings pages show. You can also switch it from the sidebar.</p>`:'<div class="box"><div class="ne">No classes yet. Add your first class above.</div></div>'}`};

/* SIS: download + setup steps for the Chrome extension */
const _sis12210=PG.sis;PG.sis=function(){return _sis12210()+`<div class="box"><div class="bh">${ic('sync',18,'#1d5fd6')} Install the Chrome extension</div><div class="pad2"><div class="bar"><a class="btn ibt" href="extension.zip" download>${ic('doc',16,'#fff')}<span>Download extension (.zip)</span></a><a class="btn s ibt" href="https://github.com/MiniDiamondDEV/Gradewell/tree/main/extension" target="_blank" rel="noopener"><span>View the files on GitHub</span></a></div>
<ol class="steps"><li><b>Unzip</b> the download into a folder you will keep (for example Documents/Gradewell-extension).</li><li>Open <code>chrome://extensions</code>, turn on <b>Developer mode</b> (top right) and click <b>Load unpacked</b>. Choose the unzipped folder, then copy the extension <b>ID</b> shown on its card.</li>
<li>Go to <a class="lk" href="https://console.cloud.google.com/" target="_blank" rel="noopener">Google Cloud Console</a>, create a project and enable the <b>Google Classroom API</b>.</li><li>Under <b>OAuth consent screen</b>, choose External and add your Google account as a test user.</li>
<li>Under <b>Credentials</b> → <b>Create credentials</b> → <b>OAuth client ID</b>, pick <b>Chrome extension</b> and paste the extension ID.</li><li>Open <code>manifest.json</code> in the folder and replace <code>YOUR_OAUTH_CLIENT_ID.apps.googleusercontent.com</code> with your client ID. Press the reload button on the extension card.</li>
<li><b>Customize (optional):</b> change <code>name</code> and <code>description</code> in <code>manifest.json</code>. If Gradewell runs at a different address, add it to <code>content_scripts</code> → <code>matches</code> and type it in the popup's <i>Gradewell address</i> box.</li><li>Open this page, click the extension, <b>Sign in with Google</b>, pick a course and press <b>Send to Gradewell</b>. Review the preview here and press <b>Import</b>.</li></ol></div></div>`};
const _R12210b=R;R=function(){_R12210b();const l=document.querySelector('link[rel~=icon]');if(l&&l.getAttribute('href')!=='favicon.svg')try{favUp()}catch(e){}};

/* ===== 1.22.20.1: assignment page in the campus format ===== */
const ADT=(d,end)=>d?fd(d)+(end?' 11:59 PM':' 12:00 AM'):'—';
const kvc=(l,v)=>`<div><span>${l}</span><b>${v}</b></div>`;
adCard=function(c,a,grading,extra,flags,cls){const links=(a.res||'').split('\n').map(x=>x.trim()).filter(x=>/^https?:\/\//.test(x)),pl=(per().find(p=>p[0]==(D.mode=='p4'?topK(c):tm(a,a.term)))||[0,'Progress'])[1];
return`<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${ADT(a.start)} &nbsp; End: ${ADT(a.due,1)}</div></div>${extra||''}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span>${cls||`<span>${esc(c.name)}</span>`}</div><div class="r"><span>Category:</span><span>${esc(kof(c,a).name)}</span></div><div class="r"><span>Start Date:</span><span>${ADT(a.start)}</span></div><div class="r"><span>End Date:</span><span>${ADT(a.due,1)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c,a)?'<div class="nb4">This assignment is not included in the grade calculation</div>':''}${flags?`<div class="gfr2">${flags}</div>`:''}<div class="h2">${esc(pl)}</div>${grading}</div>
${a.desc||a.cm?`<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc||'')}${a.desc&&a.cm?'\n\n':''}${esc(a.cm||'')}</div></div>`:''}${links.length?`<div class="ads"><div class="h">Resources</div><div class="pw">${links.map(l=>`<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('\n')}</div></div>`:''}</div>`};
const mulC=a=>{const m=+am(a);return m!==1?kvc('Multiplier:',m):''};
PG.asd=function(){const c=AD&&clsOf(AD.cid),a=c&&c.as.find(x=>x.id==AD.aid);if(!a||!mine().includes(c)){AD=null;pg='td';return PG.td()}
const sid=U.id,v=(c.sc[sid]||{})[a.id]||'',q=P(v),cm=((c.cm2||{})[sid]||{})[a.id]||'',s=sVal(q),avg=clsAvg(c,a),bl={gr:'Grades',as:'Assignments',cal:'Calendar',gu:'Grade Book Updates',td:'Home',msg:'Message Center'}[AD.back]||'Back';
const g=`<div class="gg2">${kvc('Score:',String(v).trim()?(s===''?'—':esc(s)):'Not scored yet')}${kvc('Total Points:',ptsTxt(a))}${avg!=null?kvc('Average Score:',avg):''}${mulC(a)}</div>${cm?`<div class="gcmt"><span>Comments:</span><div>${esc(cm)}</div></div>`:''}`;
return`<div class="ich">${bk('adBack()')}<h2>${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="adBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c,a,g,'',q.f.length?flagsH(v):'',`<a class="lk" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a>`)}`};
PG.tad=function(){const c=TAD&&clsOf(TAD.cid),a=c&&c.as.find(x=>x.id==TAD.aid);if(!a){pg='asg';return PG.asg()}cid=c.id;const ss=stu(c),vs=ss.map(s=>dv(c,s.id,a.id)),qs=vs.map(P),avg=clsAvg(c,a),sc=vs.filter(v=>String(v).trim()).length,mi=qs.filter(q=>q.f.includes('M')).length,bl={asg:'Assignments',gb:'Grade Book',cc:'Teaching Center'}[TAD.back]||'Back';
const btns=`<div class="bar" style="margin:0"><button class="btn" onclick="openA('${a.id}')">Edit</button><button class="btn s" onclick="${ss.length?`fgOpen('${ss[0].id}','${a.id}')`:"pop('Add a student first')"}">Score</button><button class="btn s" onclick="tadPrev()">View as student</button></div>`;
const g=`<div class="gg2">${kvc('Scored:',sc+'/'+ss.length)}${kvc('Total Points:',ptsTxt(a))}${kvc('Average Score:',avg==null?'Not scored yet':avg)}${mulC(a)}${kvc('Missing:',mi)}${a.draft?kvc('Status:','Draft'):''}${a.portal===false?kvc('Portal:','Hidden'):''}</div>`;
const rows=ss.map((s,i)=>{const v=vs[i],cm=((c.cm2||{})[s.id]||{})[a.id]||'';return`<div class="grow" onclick="fgOpen('${s.id}','${a.id}')"><span class="ic0"><span class="aic" style="font-size:11px;color:#3f74d6">${esc(ini(s.name))}</span></span><div class="nm0"><div class="nm">${esc(s.name)}</div></div><div class="du"></div><div class="cm0" title="${esc(cm)}">${cm?CMI+esc(cm):''}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${String(v).trim()?esc(sOut(a,v))||'—':'<span class="mt">Not scored yet</span>'}</div><span class="cv">${chv()}</span></div>`}).join('');
return`<div class="ich">${bk('tadBack()')}<h2>${esc(c.per)} – ${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="tadBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c,a,g,btns)}<div class="adc" style="margin-top:16px;padding:0"><div class="ads" style="margin:0;border:0"><div class="h">Student Scores <span class="mt">· ${sc}/${ss.length} scored</span></div>${rows||'<div class="ne">No students in this class.</div>'}</div></div>`};

/* ===== 1.22.20.2: course tabs (Classroom / Curriculum / Grades), multiplier beside total points, teacher comments above the period ===== */
let CTB='gr';
const crsGo=(c,t)=>`CTB='${t}';cid='${c.id}';sel=1;pg='gr';R()`;
function crsHdr(c,act,back){return`<div class="ich">${bk(back)}<h2>${esc(c.name)}</h2></div><div class="ctabs">${[['cls','Classroom'],['cur','Curriculum'],['gr','Grades']].map(t=>`<button class="${act==t[0]?'on':''}" onclick="${crsGo(c,t[0])}">${t[1]}</button>`).join('')}</div>`}
adCard=function(c,a,grading,extra,pre,cls){
const links=(a.res||'').split('\n').map(x=>x.trim()).filter(x=>/^https?:\/\//.test(x));
const term=D.mode=='p4'?semOfA(a):tm(a,a.term),code=D.mode=='p4'?topK(c,term):term;
const pl=gradePeriods(term).find(p=>p[0]==code)?.[1]||'Progress';
return`<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${ADT(a.start)} &nbsp; End: ${ADT(a.due,1)}</div></div>${extra||''}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span>${cls||`<span>${esc(c.name)}</span>`}</div><div class="r"><span>Start Date:</span><span>${ADT(a.start)}</span></div><div class="r"><span>End Date:</span><span>${ADT(a.due,1)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c,a)?'<div class="nb4">This assignment is not included in the grade calculation</div>':''}${pre||''}<div class="h2">${esc(pl)}</div>${grading}</div>
${a.desc||a.cm?`<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc||'')}${a.desc&&a.cm?'\n\n':''}${esc(a.cm||'')}</div></div>`:''}${links.length?`<div class="ads"><div class="h">Resources</div><div class="pw">${links.map(l=>`<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('\n')}</div></div>`:''}</div>`};
const kv2=(l,v,k)=>`<div class="${k||''}"><span>${l}</span><b>${v}</b></div>`;
function studentAssignmentCard(c,a,sid,cls){
const v=(c.sc[sid]||{})[a.id]||'',q=P(v),cm=((c.cm2||{})[sid]||{})[a.id]||'',s=sVal(q),avg=clsAvg(c,a,false),m=+am(a);
const pre=(q.f.length?`<div class="gfr2">${flagsH(v)}</div>`:'')+(cm?`<div class="gcm2"><span>Teacher Comments:</span><div>${esc(cm)}</div></div>`:'');
const g=`<div class="gg2">${kv2('Score:',String(v).trim()?(s===''?'—':esc(s)):'Not scored yet')}${kv2('Total Points:',ptsTxt(a))}${m!==1?kv2('Multiplier:',m):''}${avg!=null?kv2('Average Score:',avg,'r2'):''}</div>`;
return adCard(c,a,g,'',pre,cls);
}
PG.asd=function(){const c=AD&&clsOf(AD.cid),a=c&&c.as.find(x=>x.id==AD.aid);if(!c||!mine().includes(c)){AD=null;pg='td';return PG.td()}
if(!studentAssignmentVisible(c,a,U.id)){AD=null;cid=c.id;sel=1;CTB='gr';pg='gr';return PG.gr()}
return crsHdr(c,'cur','adBack()')+`<div class="bc2"><a class="lk" onclick="${crsGo(c,'cur')}">Curriculum</a> <span class="bcs">›</span> ${esc(a.name)}</div>${studentAssignmentCard(c,a,U.id,`<a class="lk" onclick="${crsGo(c,'cls')}">${esc(c.name)}</a>`)}`};
const _gr12202=PG.gr;PG.gr=function(){const sid=U.id,c=C();if(!(sel&&c&&mine().includes(c)))return _gr12202();const back="sel=null;CTB='gr';R()",session=studentGradeTerm(c),term=`<span>Term ${esc(session)} <small class="mt">(${esc(PD[session]||'')})</small></span>`;let body;
if(CTB=='cur'){const list=courseAssignments(c,sid,session);
body=`<div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad">${term}</div>${list.map(a=>{const v=(c.sc[sid]||{})[a.id]||'',mu=+am(a);return`<div class="grow" onclick="goA('${c.id}','${a.id}')"><span class="ic0">${aic()}</span><div class="nm0"><div class="nm">${esc(a.name)}</div>${mu!==1&&mu!==0?`<div class="sub">Multiplier: ${mu}</div>`:''}</div><div class="du">Due: ${fd(a.due)}</div><div class="cm0">${esc(kof(c,a).name)}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${esc(sOut(a,v))}</div><span class="cv">${chv()}</span></div>`}).join('')||'<div class="ne">No assignments yet.</div>'}</div>`}
else if(CTB=='cls'){const read=RDS(sid),ann=MSGS().filter(x=>messageClassIds(x)?.includes(c.id)&&!read['x:'+x.id]&&(x.to=='all'||(x.to||[]).includes(sid))).sort((x,y)=>y.t-x.t);
body=`<div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="bh">Class Information</div>${[['Teacher',tchr()],['Period',c.per],['Room',c.room||'—'],['Time',c.time||'—'],['Type',c.type||'Core'],['Term',session+' ('+(PD[session]||'')+')']].map(r=>`<div class="kvr"><span>${r[0]}</span><span>${esc(r[1])}</span></div>`).join('')}</div>
<div class="box icb"><div class="bh">Class Messages</div>${ann.map(n=>`<div class="ann"><h3>${esc(n.subject)}</h3><div class="sub">${fdR(n.t)} · ${esc(n.from||'')}</div><div style="padding:6px 0 0">${mdh(n.body)}</div></div>`).join('')||'<div class="ne">No messages for this class.</div>'}</div>`}
else body=`<div class="sch0">${syLab()} ${SCHOOL}</div>${courseGradesPanel(c,sid,'openMd',session)}`;
return crsHdr(c,CTB,back)+body};
const _tad12202=PG.tad;PG.tad=function(){const c=TAD&&clsOf(TAD.cid),a=c&&c.as.find(x=>x.id==TAD.aid);if(!a)return _tad12202();const ss=stu(c),vs=ss.map(s=>dv(c,s.id,a.id)),sc=vs.filter(v=>String(v).trim()).length,mi=vs.map(P).filter(q=>q.f.includes('M')).length,avg=clsAvg(c,a),m=+am(a);
const g=`<div class="gg2">${kv2('Scored:',sc+'/'+ss.length)}${kv2('Total Points:',ptsTxt(a))}${m!==1?kv2('Multiplier:',m):''}${kv2('Average Score:',avg==null?'Not scored yet':avg,'r2')}${kv2('Missing:',mi)}${a.draft?kv2('Status:','Draft'):''}${a.portal===false?kv2('Portal:','Hidden'):''}</div>`;
const h=_tad12202(),i=h.indexOf('<div class="gg2">');if(i<0)return h;let j=i,d=0;const re=/<\/?div\b/g;re.lastIndex=i;let mt;while((mt=re.exec(h))){d+=mt[0]=="<div"?1:-1;if(!d){j=h.indexOf(">",mt.index)+1;break}}return h.slice(0,i)+g+h.slice(j)};

/* ===== 1.22.20.2: long encoded page links (address bar, back/forward, reload) ===== */
const RK='gw-route-1.22',rnum=x=>{let h=2166136261;for(const ch of String(x||''))h=Math.imul(h^ch.charCodeAt(0),16777619);return String(100000+((h>>>0)%900000))};
const b64u=s=>btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub64=s=>atob(s.replace(/-/g,'+').replace(/_/g,'/'));
function rEnc(o){const j=unescape(encodeURIComponent(JSON.stringify(o)));let x='';for(let i=0;i<j.length;i++)x+=String.fromCharCode(j.charCodeAt(i)^RK.charCodeAt(i%RK.length)^((i*31)&255));return b64u(String.fromCharCode(...Array.from({length:6},()=>Math.random()*256|0))+x)}
function rDec(t){try{const r=ub64(t).slice(6);let j='';for(let i=0;i<r.length;i++)j+=String.fromCharCode(r.charCodeAt(i)^RK.charCodeAt(i%RK.length)^((i*31)&255));return JSON.parse(decodeURIComponent(escape(j)))}catch(e){return null}}
const RPATH={td:'student/home',cal:'student/calendar',as:'student/assignment-list',gr:'student/grades',gu:'student/gradebook-updates',at:'student/attendance',sch:'student/schedule',doc:'student/documents',msg:'student/message-center',more:'student/more',cl:'student/classes',asd:'student/classroom/curriculum/resource',
cc:'instruction/teaching-center',cls:'instruction/classes',gb:'instruction/grade-book',asg:'instruction/assignments',att:'instruction/attendance',ro:'instruction/roster',rep:'instruction/progress-reports',tmg:'instruction/messages',sis:'instruction/sis-sync',set:'instruction/class-settings',tad:'instruction/curriculum/resource'};
let RLAST='',RPEND=null,RSKIP=false;
function rState(){return{r:U.role,p:pg,s:sel?1:0,c:cid||null,ct:CTB,a:pg=='asd'&&AD?[AD.cid,AD.aid,AD.back]:pg=='tad'&&TAD?[TAD.cid,TAD.aid,TAD.back]:null,v:PREV?1:0}}
function rUrl(o){let path=RPATH[o.p]||(o.r=='t'?'instruction/':'student/')+o.p;if(o.p=='gr'&&o.s)path='student/classroom/'+({cls:'home',cur:'curriculum',gr:'grades'}[o.ct]||'grades');const a=o.a;if(a)path+='/'+rnum(a[1])+'/view';
return`#/campus/nav-wrapper/${path}?selectedTermID=${rnum(D.cur)}&selectedTaskID=${rnum(T)}${o.c?'&classroomSectionID='+rnum(o.c):''}&appName=gradewell&k=${rEnc(o)}`}
function rApply(o){if(!o||!U||o.r!=U.role||!PG[o.p])return false;pg=o.p;sel=o.s?1:null;if(o.c&&D.classes.some(c=>c.id==o.c))cid=o.c;CTB=o.ct||'gr';
if(o.a&&o.p=='asd')AD={cid:o.a[0],aid:o.a[1],back:o.a[2]||'gr',bs:1};if(o.a&&o.p=='tad')TAD={cid:o.a[0],aid:o.a[1],back:o.a[2]||'asg'};return true}
const rFromHash=()=>{const m=location.hash.match(/[?&]k=([A-Za-z0-9_-]+)/);return m?rDec(m[1]):null};
RPEND=rFromHash();
const _R12202r=R;R=function(){if(U&&RPEND){const o=RPEND;RPEND=null;rApply(o)}_R12202r();if(!U||RSKIP)return;const st=rState(),key=JSON.stringify(st);if(key===RLAST)return;const prevPg=RLAST&&JSON.parse(RLAST);RLAST=key;
const url=rUrl(st);try{if(prevPg&&(prevPg.p!==st.p||prevPg.s!==st.s||prevPg.ct!==st.ct||JSON.stringify(prevPg.a)!==JSON.stringify(st.a)))history.pushState(null,'',url);else history.replaceState(null,'',url)}catch(e){}};
addEventListener('popstate',()=>{const o=rFromHash();if(o&&rApply(o)){RLAST=JSON.stringify(rState());RSKIP=true;try{md();closeDr();hddHide()}catch(e){}R();RSKIP=false}});

/* ===== 1.22.21.1: drafts are never auto-saved; Save asks first; warn before leaving ===== */
const pendN=()=>{try{return draftCount()}catch(e){return 0}};
function saveAsk(){const n=pendN();if(!n&&!dirty){commit();return}
$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic('doc',22,'#fff')}</span><div><h2>Save changes?</h2><span class="mt">${n?n+' draft grade'+(n>1?'s':''):'Unsaved changes'}</span></div></div><p>${n?'Draft grades (yellow) will be saved to the gradebook. Students will see the new scores and get notified.':'Your changes will be saved to your account.'}</p><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md()">Keep editing</button><button class="btn" onclick="md();commit()">Save${n?' '+n+' grade'+(n>1?'s':''):''}</button></div></div></div>`}
const _R12211=R;R=function(){if(D&&(!D.as||(D.as=='draft'&&D.asv!==2))){D.as='off';D.asv=2}_R12211();document.querySelectorAll('[onclick="commit()"]').forEach(e=>e.setAttribute('onclick','saveAsk()'))};
addEventListener('beforeunload',e=>{if(U&&(pendN()||dirty)){e.preventDefault();e.returnValue='You have unsaved draft grades. Leave without saving?';return e.returnValue}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='s'&&U&&U.role=='t'){e.preventDefault();saveAsk()}});
const _ss12211=setSc;setSc=function(){const r=_ss12211.apply(this,arguments);const n=pendN();document.querySelectorAll('main button').forEach(b=>{if(/^Drafts \(\d+\)$/.test(b.textContent.trim()))b.textContent='Drafts ('+n+')'});return r};

/* ===== 1.22.21.2: changing a grade back to its saved value removes the draft ===== */
let NDIRTY=false;const _sv12212=save;save=function(){NDIRTY=true;return _sv12212.apply(this,arguments)};const _cm12212=commit;commit=function(){NDIRTY=false;return _cm12212.apply(this,arguments)};
const canon=v=>{const s=String(v==null?'':v).trim();if(!s)return'';const q=P(s);return[q.lv||'',q.n==null?'':+q.n,q.f.join('')].join('|')};
const _wv12212=wv;wv=function(c,sid,aid,v){const saved=(c.sc[sid]||{})[aid]||'',was=dirty;if(canon(v)===canon(saved)){v=saved;_wv12212(c,sid,aid,v);if(!pendN()&&!NDIRTY)dirty=false;const t=$('#sv');if(t)t.innerHTML=svh();return}return _wv12212.apply(this,arguments)};
function revertCell(sid,aid){const c=C();if(!c||!c.dr||!c.dr[sid]||c.dr[sid][aid]===undefined)return pop('This grade is not a draft');delete c.dr[sid][aid];if(!pendN()&&!NDIRTY)dirty=false;R();pop('Reverted to the saved grade')}
function discardDrafts(){D.classes.forEach(c=>{delete c.dr});if(!NDIRTY)dirty=false;md();R();pop('Drafts discarded')}
saveAsk=(function(f){return function(){f();const n=pendN(),b=document.querySelector('#md .ebtn');if(n&&b)b.insertAdjacentHTML('afterbegin','<button class="btn r" style="margin-right:auto" onclick="cfm(\'Discard all '+n+' draft grade'+(n>1?'s':'')+' and go back to the saved grades?\',\'discardDrafts()\')">Discard drafts</button>')}})(saveAsk);
document.addEventListener('contextmenu',e=>{const inp=e.target.closest&&e.target.closest('td.c0 input');if(!inp)return;setTimeout(()=>{const cx=$('#cx'),m=parseOn(inp),c=C();if(!cx||!m||!c||!c.dr||!c.dr[m.sid]||c.dr[m.sid][m.aid]===undefined||cx.querySelector('.rvt'))return;cx.insertAdjacentHTML('afterbegin',`<div class="rvt" onclick="ctHide();revertCell('${m.sid}','${m.aid}')">Revert to saved (${esc((c.sc[m.sid]||{})[m.aid]||'blank')})</div><div class="sep"></div>`)},0)});

/* ===== 1.22.22.1: X (Exempt) hides the assignment from that student's views ===== */
const hidX=(c,aid,sid)=>!!c&&P((c.sc[sid]||{})[aid]).f.includes('X');
const _sA12221=sAsg;sAsg=function(sid){return _sA12221(sid).filter(r=>!r.q.f.includes('X'))};
const _nf12221=notifFor;notifFor=function(sid){return _nf12221(sid).filter(n=>!(n.aid&&n.cid&&hidX(clsOf(n.cid),n.aid,sid)))};

/* ===== 1.23.0.1: score roadblocks, dropped (former) students, transcripts, end of school year ===== */
const isDrop=(c,sid)=>!!(c&&c.drop&&c.drop[sid]);
function withActive(fn){const saved=[];D.classes.forEach(c=>{if(c.drop&&Object.keys(c.drop).length){saved.push([c,c.stu]);c.stu=c.stu.filter(id=>!c.drop[id])}});try{return fn()}finally{saved.forEach(([c,s])=>{const add=c.stu.filter(id=>!s.includes(id));c.stu=s.filter(id=>c.stu.includes(id)||c.drop[id]).concat(add)})}}
const wAct=f=>function(){return withActive(()=>f.apply(this,arguments))};
['att','cc','cls','tmg','tad','asg','set'].forEach(k=>{if(PG[k])PG[k]=wAct(PG[k])});
notes=wAct(notes);fgOpen=wAct(fgOpen);fgDraw=wAct(fgDraw);fgSave=wAct(fgSave);setAll=wAct(setAll);seatAuto=wAct(seatAuto);mgSend=wAct(mgSend);
/* roadblocks: red ! for errors (not saved), amber for warnings */
const _gw12301=gwWarn;gwWarn=function(){const r=_gw12301.apply(this,arguments),e=document.getElementById('gwwarn');if(e)e.classList.remove('err');return r};
function roadblock(msg){gwWarn('<b>Sorry, can’t do that.</b> '+esc(msg),5000);const e=document.getElementById('gwwarn');if(e)e.classList.add('err')}
function scoreCheck(v,a){v=String(v||'').trim();if(!v)return{};if(/[^A-Za-z0-9.+\- ]/.test(v))return{e:'Only numbers, letters and flags can go in a score.'};if(/(^|[^A-Za-z])-\s*\d/.test(v))return{e:'Scores cannot be negative.'};
if((v.match(/\d+(\.\d+)?/g)||[]).length>1)return{e:'Enter one number per score.'};const q=P(v);if(q.lv&&q.lv.replace(/[+-]/g,'').length>3)return{e:'“'+q.lv+'” is not a score or a flag. Flags are T, L, I, M, Ch, X and D.'};if(q.n!=null&&q.n>9999)return{e:'That score is too large.'};
const w=[];if(q.n!=null&&+a.pts>0&&q.n>+a.pts)w.push('Higher than the '+a.pts+' total points (counts as extra credit).');if(q.n!=null&&!(+a.pts>0))w.push('This assignment has no total points set.');if(q.lv&&q.n!=null)w.push('Has both a number and letters.');return{w:w.join(' ')}}
function markCell(td,k,msg){if(!td||!td.classList)return;td.classList.toggle('cerr',k=='e');td.classList.toggle('cwarn',k=='w');td.title=msg||''}
const _ss12301=setSc;setSc=function(aid,sid,el){const c=C(),a=c&&c.as.find(x=>x.id==aid),td=el&&el.parentNode;
if(isDrop(c,sid)){el.value=dv(c,sid,aid);const s=D.st.find(x=>x.id==sid);roadblock((s?s.name:'This student')+' was dropped from this class on '+fd(c.drop[sid].d)+'. Their grades are locked.');markCell(td,'e','Dropped student: grades are locked');return}
const r=a?scoreCheck(el.value,a):{};if(r.e){el.value=dv(c,sid,aid);roadblock(r.e);markCell(td,'e',r.e);return}const out=_ss12301.apply(this,arguments);markCell(td,r.w?'w':'',r.w);return out};
/* dropping students */
askUn=function(id){PU=id;const s=D.st.find(x=>x.id==id),c=C();$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic('group',22,'#fff')}</span><div><h2>Drop ${esc(s?s.name:'student')}?</h2><span class="mt">${esc(c.per)} – ${esc(c.name)}</span></div></div><p>They become a <b>former student</b>: existing grades stay but are locked, blank cells are marked, and they see this course as <b>DROPPED</b> with its old grades.</p><label class="cf"><span>Reason (optional)</span><input id="dr_r" maxlength="80" placeholder="e.g. Schedule change"></label><div class="ebtn" style="justify-content:flex-end;margin-top:14px"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" onclick="md();unGo()">Remove completely</button><button class="btn" onclick="dropGo()">Drop student</button></div></div></div>`;setTimeout(()=>{const e=$('#dr_r');if(e)e.focus()},50)};
function dropGo(){const c=C(),r=(($('#dr_r')||{}).value||'').trim();if(!c||!PU)return;c.drop=c.drop||{};c.drop[PU]={d:today,r};PU=null;md();save();R();pop('Student dropped and marked as a former student')}
function reEnroll(sid){const c=C();if(c&&c.drop){delete c.drop[sid];save();R();pop('Student re-enrolled')}}
function askRm(sid){PU=sid;cfm('Remove this former student from the class completely? Their grades here will be hidden.','unGo()')}
askUnAll=function(){const c=C(),n=c.stu.filter(id=>!isDrop(c,id)).length;if(!n)return pop('No active students in this class');cfm('Drop all <b>'+n+'</b> student'+(n>1?'s':'')+' from <b>'+esc(c.name)+'</b>? They become former students with their grades locked.','unAllGo()')};
unAllGo=function(){const c=C();c.drop=c.drop||{};c.stu.forEach(id=>{if(!c.drop[id])c.drop[id]={d:today,r:'All students removed'}});save();R();pop('All students dropped')};
const _ro12301=PG.ro;PG.ro=function(){const c=C(),h=withActive(_ro12301);if(!c||!c.drop)return h;const fs=c.stu.filter(id=>c.drop[id]).map(id=>D.st.find(s=>s.id==id)).filter(Boolean);if(!fs.length)return h;
return h+`<div class="box" style="margin-top:16px"><div class="bh">Former students <span class="cnt">${fs.length}</span></div><div class="ov2"><table class="al"><thead><tr><th>Student</th><th>Dropped</th><th>Reason</th><th>Grade</th><th></th></tr></thead><tbody>${fs.map(s=>{const g=calc(c,s.id).pct;return`<tr><td>${esc(s.name)} <span class="fch f-DR">Dropped</span></td><td>${fd(c.drop[s.id].d)}</td><td>${esc(c.drop[s.id].r||'—')}</td><td>${g==null?'—':Math.round(g)+'%'}</td><td><button class="btn s sm" onclick="reEnroll('${s.id}')">Re-enroll</button> <button class="btn r sm" onclick="askRm('${s.id}')">Remove completely</button></td></tr>`}).join('')}</tbody></table></div></div>`};
/* lock dropped rows in the grade book */
function gbLock(){const c=C();if(!c||!c.drop)return;const done=new Set();document.querySelectorAll('td.c0 input').forEach(inp=>{const m=parseOn(inp);if(!m||!isDrop(c,m.sid))return;inp.readOnly=true;inp.tabIndex=-1;const td=inp.parentNode;td.classList.add('dlock');if(!String(dv(c,m.sid,m.aid)).trim())td.classList.add('dblank');const tr=td.closest('tr');if(tr&&!done.has(tr)){done.add(tr);tr.classList.add('drow');const f=tr.querySelector('td');if(f&&!f.querySelector('.dtag')){const d=c.drop[m.sid];f.insertAdjacentHTML('beforeend',`<div class="dtag" title="${esc(d.r||'')}">DROPPED: ${fd(d.d)}${d.r?' · '+esc(d.r):''}</div>`)}}})}
/* student side: dropped courses only on Grades / Documents, with a DROPPED pill */
const _sA12301=sAsg;sAsg=function(sid){return _sA12301(sid).filter(r=>!isDrop(r.c,sid))};
const _gc12301=gcard2;gcard2=function(c,sid){const h=_gc12301(c,sid);if(!isDrop(c,sid))return h;return h.replace('<span class="pm">',`<span class="dpill">Dropped: ${fd(c.drop[sid].d)}</span><span class="pm">`)};
const _R12301=R;R=function(){if(U&&U.role=='s'&&!['gr','asd','doc'].includes(pg)){withActive(()=>_R12301())}else _R12301();if(U&&U.role=='t'&&pg=='gb')gbLock();
if(U&&U.role=='s'&&pg=='gr'&&sel){const c=C();if(isDrop(c,U.id)){const t=document.querySelector('.ctabs');if(t&&!document.querySelector('.dban'))t.insertAdjacentHTML('afterend',`<div class="nb4 dban">You were dropped from this course on ${fd(c.drop[U.id].d)}${c.drop[U.id].r?' ('+esc(c.drop[U.id].r)+')':''}. Your grades are kept here for your records.</div>`)}}};
/* transcript */
function trData(sid){const yrs={},add=(y,r)=>(yrs[y]=yrs[y]||[]).push(r);
D.classes.filter(c=>c.stu.includes(sid)).forEach(c=>{const t={};per().forEach(p=>{const v=((c.post||{})[p[0]]||{})[sid];if(v!=null)t[p[0]]=Math.round(v)});let f=null;try{f=finalAvg(c,sid)}catch(e){}add(syLab(),{course:c.name,per:c.per,teacher:tchr(),terms:t,final:f==null?null:Math.round(f),drop:isDrop(c,sid)?c.drop[sid].d:null,cur:1})});
((D.tr||{})[sid]||[]).forEach(r=>add(r.y,r));return Object.keys(yrs).sort().reverse().map(y=>({y,rows:yrs[y]}))}
const _doc12301=docOpen;docOpen=function(k){if(k!='TR')return _doc12301(k);const sid=U.id,s=D.st.find(x=>x.id==sid)||{},Y=trData(sid);
$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc amd" id="prt" style="max-width:860px"><div class="amh"><div><div class="mt">${SCHOOL} · Unofficial Transcript</div><h2>${esc(s.name||'')}</h2><div class="mt">Generated ${fd(today)} · Simulation document, not an official record</div></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div><div style="padding:14px 20px">
${Y.map(g=>{const codes=[];g.rows.forEach(r=>Object.keys(r.terms||{}).forEach(k=>{if(!codes.includes(k))codes.push(k)}));return`<h3 style="margin:8px 0">School Year ${esc(g.y)}${g.rows.some(r=>r.cur)?' <span class="mt">(in progress)</span>':''}</h3><div class="ov2"><table class="al"><thead><tr><th>Course</th><th>Period</th><th>Teacher</th>${codes.map(k=>`<th>${esc(k)}</th>`).join('')}<th>Final</th></tr></thead><tbody>${g.rows.map(r=>`<tr><td>${esc(r.course)}${r.drop?` <span class="fch f-DR">Dropped ${fd(r.drop)}</span>`:''}</td><td>${esc(r.per||'')}</td><td>${esc(r.teacher||'')}</td>${codes.map(k=>`<td>${r.terms&&r.terms[k]!=null?'<b>'+r.terms[k]+'</b>':''}</td>`).join('')}<td>${r.final==null?'':r.cur?r.final+'<br><small class="mt">In-progress</small>':'<b>'+r.final+'</b>'}</td></tr>`).join('')}</tbody></table></div>`}).join('')||'<div class="ne">No courses yet.</div>'}
</div><div class="mf"><button class="btn" onclick="docPrint()">Print</button><button class="btn s" onclick="md()">Close</button></div></div></div>`};
/* end of school year: archive every posted term grade + final into transcripts, then clear last year's classes */
function eoyOpen(){if(pendN())return roadblock('Save or discard your draft grades first.');$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic('school',22,'#fff')}</span><div><h2>End school year ${syLab()}?</h2><span class="mt">${D.classes.length} classes</span></div></div><p>Every student's posted term grades (each quarter, trimester, semester or progress period) and final average are saved to their <b>transcript</b> under ${syLab()}. Then last year's assignments, scores, attendance and rosters are cleared.</p>
<label class="ck"><input type="radio" name="eoy" id="eoy_k" checked> Keep my classes as empty copies for the new year</label><label class="ck"><input type="radio" name="eoy"> Remove last year's classes completely</label><label class="ck"><input type="checkbox" id="eoy_ok" onchange="$('#eoy_go').disabled=!this.checked"> I understand this cannot be undone.</label><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" id="eoy_go" disabled onclick="eoyGo()">End school year</button></div></div></div>`}
function eoyGo(){const keep=$('#eoy_k').checked,y=syLab();D.tr=D.tr||{};let n=0;D.classes.forEach(c=>c.stu.forEach(sid=>{const t={};per().forEach(p=>{const v=((c.post||{})[p[0]]||{})[sid];if(v!=null)t[p[0]]=Math.round(v)});let f=null;try{f=finalAvg(c,sid)}catch(e){}(D.tr[sid]=D.tr[sid]||[]).push({y,course:c.name,per:c.per,teacher:tchr(),terms:t,final:f==null?null:Math.round(f),drop:isDrop(c,sid)?c.drop[sid].d:null});n++}));
if(keep)D.classes.forEach(c=>{c.as=[];c.sc={};c.cm2={};c.post={};delete c.dr;c.drop={};c.stu=[];if(c.seat)c.seat.m={}});else{D.classes=[];cid=null}D.att={};D.upd=[];D.closed={};md();save();commit();pop(n+' transcript entr'+(n==1?'y':'ies')+' saved for '+y)}
const _set12301=PG.set;PG.set=function(){return _set12301()+`<div class="box" style="margin-top:16px"><div class="bh">${ic('school',18,'#1d5fd6')} End of school year</div><div class="pad2"><p>At the end of the year, save every student's term grades and final averages to their transcript, then start fresh. Students keep last year's grades on their Unofficial Transcript (Documents).</p><button class="btn r" onclick="eoyOpen()">End school year…</button></div></div>`};
document.addEventListener('mousedown',e=>{const td=e.target.closest&&e.target.closest('td.c0.dlock');if(!td)return;const inp=td.querySelector('input'),m=inp&&parseOn(inp),c=C();if(m&&isDrop(c,m.sid)){e.preventDefault();const s=D.st.find(x=>x.id==m.sid);roadblock((s?s.name:'This student')+' was dropped on '+fd(c.drop[m.sid].d)+'. Grades for former students are locked. Re-enroll them on the Roster to change grades.')}},true);

/* ===== 1.23.0.2: row preview updates the moment a draft grade is typed or reverted ===== */
function projRow(c,sid){if(!c)return;const d=(c.dr||{})[sid]||{},has=Object.keys(d).length>0,cp=has?Object.assign({},c,{sc:Object.assign({},c.sc,{[sid]:Object.assign({},c.sc[sid]||{},d)})}):c;
try{rowU(cp,sid,calc(cp,sid))}catch(e){}['p','l','t','u'].concat(c.cats.map(k=>'k'+k.id+'_')).forEach(i=>{const e=document.getElementById(i+sid);if(e)e.classList.toggle('proj',has)})}
const _ss12302=setSc;setSc=function(aid,sid){const r=_ss12302.apply(this,arguments);if(pg=='gb')projRow(C(),sid);return r};
/* 1.23.0.3: store scores in capitals (35lt -> 35LT) */
const _wv12303=wv;wv=function(c,sid,aid,v){return _wv12303.call(this,c,sid,aid,String(v==null?'':v).toUpperCase())};

/* ===== 1.23.1.1: detailed animated sidebar icons, assignment-form icon, no class picker in the sidebar, student-view drawer ===== */
Object.assign(IP,{list:'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
dash:'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',table:'M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z',
howreg:'M9 17l3-2.94c-.39-.04-.68-.06-1-.06-2.67 0-8 1.34-8 4v2h9l-3-3zm2-5c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm4.47 8.5L12 17l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41-6.53 6.59z',
assess:'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
gear:'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z'});
Object.assign(NI,{cc:'dash',cls:'school',gb:'table',asg:'list',att:'howreg',ro:'group',rep:'assess',tmg:'mail',sis:'sync',set:'gear',td:'home',cal:'cal',as:'list',gr:'assess',gu:'trend',at:'howreg',sch:'clock',doc:'doc',msg:'mail',more:'apps',cl:'school'});
openS=function(sid){
  const c=C(),s=D.st.find(x=>x.id==sid);if(!c||!s)return;
  const term=gradeTerm(),at=aCount(c,sid),dp=isDrop(c,sid);
  const current=courseGradeRows(c,sid,term).find(r=>r.current);
  dr(`<div class="svh"><div class="av2" style="width:48px;height:48px;font-size:17px">${esc(ini(s.name))}</div><div style="flex:1"><h3>${esc(s.name)}</h3><div class="mt">Student view · ${esc(c.per)} – ${esc(c.name)}${dp?' · <span class="dtag">DROPPED</span>':''}</div></div><button class="xb" onclick="closeDr()" aria-label="Close student view">✕</button></div>
<div class="svg"><div><span>Current grade</span><b>${current&&current.value!=null?gNum(current.value):'—'}</b>${current&&current.value!=null&&!current.submitted?'<small>In progress</small>':''}</div><div><span>Absences</span><b>${at[0]}</b></div><div><span>Tardies</span><b>${at[1]}</b></div></div>
<div class="bar" style="margin:0 16px 12px"><button class="btn" onclick="viewClassGrades('${c.id}','${sid}','${esc(term)}')">Open full student view</button><button class="btn s" onclick="closeDr();pg='ro';R()">Roster</button></div>
<div class="sv-grades">${courseGradesPanel(c,sid,'svA',term)}</div>`);
  $('#dr').classList.add('sv');
};
function viewClassGrades(classId,sid,term){
  viewAs(sid);
  if(!PREV)return;
  VSEM=term;cid=classId;sel=1;CTB='gr';pg='gr';R();
}
const _dr12311=dr;dr=function(h){$('#dr').classList.remove('sv');_dr12311(h)};
const _cd12311=closeDr;closeDr=function(){_cd12311();$('#dr').classList.remove('sv')};

/* ===== 1.23.2.1: email-style inbox, district announcements, excused attendance, second slide-out panel ===== */
NTT.district=['District Announcement','#163fa3'];
/* second panel that slides out beside the drawer */
function dr2(h,label){let e=$('#dr2');if(!e){e=document.createElement('div');e.id='dr2';e.setAttribute('role','dialog');document.body.appendChild(e)}const d=$('#dr'),w=d&&d.classList.contains('open')&&innerWidth>d.offsetWidth+420?d.offsetWidth:0;e.style.right=w+'px';e.innerHTML=h;if(label)e.setAttribute('aria-label',label);else e.removeAttribute('aria-label');requestAnimationFrame(()=>e.classList.add('open'));$('#bk').classList.add('open')}
function dr2X(){const e=$('#dr2');if(e){e.classList.remove('open');e.style.right='0px'}if(!$('#dr').classList.contains('open'))$('#bk').classList.remove('open')}
const _cd12321=closeDr;closeDr=function(){dr2X();_cd12321()};document.addEventListener('keydown',e=>{if(e.key=='Escape')dr2X()});
/* teacher student-view drawer: assignments open in the second panel */
let SVS=null;const _oS12321=openS;openS=function(sid){SVS=sid;_oS12321(sid)};
function svA(aid){studentAssignmentDrawer(aid,SVS,true)}
function studentAssignmentDrawer(aid,sid,actions){
  const c=C(),a=c&&c.as.find(x=>x.id==aid),student=D.st.find(s=>s.id==sid);
  if(!student||!c||!c.stu.includes(sid)||!studentAssignmentVisible(c,a,sid))return;
  const canScore=actions&&!closed()&&!lockOf(c,semOfA(a))&&!rsOn(c)&&!isDrop(c,sid);
  const score=canScore?`<button class="btn" onclick="dr2X();fgOpen('${sid}','${a.id}')">Score</button>`:'';
  const link=actions?`<button class="btn s" onclick="closeDr();openT('${a.id}')">Open assignment page</button>`:'';
  dr2(`<div class="svh"><span class="aic">${ic('list',16,'#3f74d6')}</span><div style="flex:1"><h3>${esc(a.name)}</h3><div class="mt">${esc(student.name)} · ${esc(c.name)}</div></div><button class="xb" onclick="dr2X()" aria-label="Close">✕</button></div><div class="gb-drawer-body">${studentAssignmentCard(c,a,sid)}${actions?`<div class="bar">${score}${link}</div>`:''}</div>`,'Assignment details');
  const drawer=$('#dr2');
  drawer.scrollTop=0;
  drawer.querySelector('.xb')?.focus({preventScroll:true});
}
/* messages: inbox is email-style; the bell is for notifications only */
const isMsg=n=>!!n.msg,isDist=n=>n.msg&&n.type=='district';
function msgUnread(sid){const r=RDS(sid);return notifFor(sid).filter(n=>n.msg&&!r[n.id]&&!r['x:'+n.id]).length}
function ntUnread(sid){const r=RDS(sid);return notifFor(sid).filter(n=>!n.msg&&!r[n.id]).length}
bellH=function(){if(!U)return'';if(U.role=='t'){const ns=notes();return`<div class="hh2">Messages</div><a class="hl" onclick="hddHide();pg='tmg';sel=null;R()">Messages</a><div class="hh2">Notifications</div><div class="nl">${ns.map(x=>`<div class="ni un"><span class="nd"></span><div class="f1">${x}<div class="mt">${fdS(Date.now())}</div></div></div>`).join('')||'<div class="ne">You are all caught up.</div>'}</div>`}
const r=RDS(U.id),all=notifFor(U.id).filter(n=>!n.msg),mu=msgUnread(U.id);return`<div class="hh2">Messages</div><a class="hl" onclick="hddHide();MCT='inb';pg='msg';sel=null;R()">Message Center${mu?` <span class="bd3">${mu>9?'9+':mu}</span>`:''}</a><div class="hh2"><span>Notifications</span></div><div class="nl">${all.slice(0,50).map(n=>`<div class="ni ${r[n.id]?'':'un'}" onclick="hddHide();ntView('${n.id}')"><span class="nd"></span><div class="f1"><a class="nt3">${esc(n.txt||n.title)}</a><div class="mt">${fdR(n.t)}</div></div></div>`).join('')||'<div class="ne">No notifications yet.</div>'}</div>`};
bell=function(){hddShow('bell',bellH());const d=$('#hdd');if(!d||d.style.display!='block'||!U||U.role!='s')return;const r=RDS(U.id);let ch=0;notifFor(U.id).forEach(n=>{if(!n.msg&&!r[n.id]){r[n.id]=1;ch++}});if(ch&&!PREV)save();badges()};
function badges(){if(!U||U.role!='s')return;const n=ntUnread(U.id),m=msgUnread(U.id),b=document.querySelector('.hdr .hb[title="Notifications"]');if(b){let e=b.querySelector('.bd');if(!n){if(e)e.remove()}else{if(!e){b.insertAdjacentHTML('beforeend','<i class="bd"></i>');e=b.querySelector('.bd')}e.textContent=n>9?'9+':n}}
const l=[...document.querySelectorAll('nav a')].find(x=>(x.getAttribute('onclick')||'').includes("pg='msg'"));if(l){let e=l.querySelector('.bd2');if(!m){if(e)e.remove()}else{if(!e){l.insertAdjacentHTML('beforeend','<i class="bd2"></i>');e=l.querySelector('.bd2')}e.textContent=m>9?'9+':m}}}
MCT='inb';let MSEL=new Set(),MSELKEY='';
function mcRead(on){const r=RDS(U.id);[...MSEL].forEach(id=>{if(on)r[id]=1;else delete r[id]});MSEL.clear();if(!PREV)save();R()}
function mcDelSel(){if(!MSEL.size)return pop('Select messages first');const r=RDS(U.id);MSEL.forEach(id=>r['x:'+id]=1);MSEL.clear();if(!PREV)save();dr2X();R();pop('Deleted')}
function mcOpen(id){const n=notifFor(U.id).find(x=>x.id==id);if(!n)return;const r=RDS(U.id);if(!r[id]){r[id]=1;if(!PREV)save();R()}
dr2(`<div class="svh"><span class="aic">${ic('mail',16,'#3f74d6')}</span><div style="flex:1"><h3>${esc(n.title)}</h3><div class="mt">${isDist(n)?'District Announcement · ':''}${esc(messageClassLabel(messageClassIds(n)))}</div></div><button class="xb" onclick="dr2X()" aria-label="Close">✕</button></div><div class="mread"><div class="mhd"><div><span class="mt">From</span> ${esc(n.from||tchr())}</div><div><span class="mt">To</span> ${esc((D.st.find(x=>x.id==U.id)||{}).name||'')}</div><div><span class="mt">Sent</span> ${new Date(n.t).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})}</div><div>${ntTag(n.type)}</div></div><div class="mbody">${mdh(n.body)}</div><div class="bar"><button class="btn s" onclick="RDS(U.id)['${id}']=0;delete RDS(U.id)['${id}'];${PREV?'':'save();'}dr2X();R()">Mark unread</button><button class="btn r" onclick="MSEL=new Set(['${id}']);mcDelSel()">Delete</button><button class="btn s" onclick="dr2X()">Close</button></div></div>`)}
PG.msg=function(){const sid=U.id,r=RDS(sid),all=notifFor(sid).filter(n=>n.msg&&!r['x:'+n.id]),dist=all.filter(isDist),inb=all.filter(n=>!isDist(n));if(!['inb','ann'].includes(MCT))MCT='inb';const key=sid+'|'+MCT;if(key!==MSELKEY){MSELKEY=key;MSEL.clear()}const L=MCT=='ann'?dist:inb,ui=x=>x.filter(n=>!r[n.id]).length;
const row=n=>`<div class="mrow${r[n.id]?'':' un'}" onclick="mcOpen('${n.id}')"><input type="checkbox" ${MSEL.has(n.id)?'checked':''} onclick="event.stopPropagation();this.checked?MSEL.add('${n.id}'):MSEL.delete('${n.id}')" aria-label="Select"><span class="nd"></span><div class="mfrom">${esc(n.from||tchr())}<div class="sub">${esc(messageClassLabel(messageClassIds(n)))}</div></div><div class="msub"><b>${esc(n.title)}</b> <span class="mt">– ${esc(mdPlain(n.body).slice(0,90))}</span></div><div class="mdate">${fdR(n.t)}</div></div>`;
return`<h2>Message Center</h2><div class="box icb">${tabs(MCT,[['inb','Inbox'+(ui(inb)?' ('+ui(inb)+')':'')],['ann','Announcements'+(ui(dist)?' ('+ui(dist)+')':'')]],'MCT')}<div class="tbar pad"><button class="btn s sm" onclick="document.querySelectorAll('.mrow input').forEach(e=>e.checked=true);MSEL=new Set([${L.map(n=>`'${n.id}'`).join(',')}])">Select all</button><button class="btn s sm" onclick="mcRead(true)">Mark read</button><button class="btn s sm" onclick="mcRead(false)">Mark unread</button><button class="btn r sm" onclick="mcDelSel()">Delete</button><span class="sp"></span><span class="mt">${L.length} message${L.length==1?'':'s'}</span></div>${L.map(row).join('')||`<div class="ne">${MCT=='ann'?'No district announcements.':'Your inbox is empty.'}</div>`}</div>`};
/* attendance: excused / unexcused / unknown (unknown turns unexcused once the day has passed) */
const EXN={E:'Excused',N:'Unexcused',U:'Unknown'};
function exOf(d,v){if(!v||!['A','T'].includes(v.s))return null;if(v.ex=='E'||v.ex=='N')return v.ex;return d<today?'N':'U'}
function setEx(sid,val,c=C()){const k=c.id+'|'+dt;(D.att[k]=D.att[k]||{})[sid]=Object.assign(D.att[k][sid]||{},{ex:val});save();R()}
const _R12321=R;R=function(){_R12321();badges();if(U&&U.role=='t'&&pg=='att'&&ATV!='seat'){const c=C(),d=D.att[c.id+'|'+dt]||{};document.querySelectorAll('main table.al tbody tr').forEach(tr=>{const b=tr.querySelector('button[onclick^="setAt("]');if(!b)return;const sid=(b.getAttribute('onclick').match(/setAt\('([^']+)'/)||[])[1],v=d[sid];const td=b.parentNode,x=exOf(dt,v),ci=tr.querySelector('input[onchange^="setAc("]');if(ci)ci.placeholder='Reason / comment';if(!x)return;
td.insertAdjacentHTML('beforeend',`<select data-cd="1" class="exsel ex-${x}" onchange="setEx('${sid}',this.value)" title="Excuse status"><option value="" ${!v.ex?'selected':''}>${dt<today?'Unexcused (auto)':'Unknown'}</option><option value="E" ${v.ex=='E'?'selected':''}>Excused</option><option value="N" ${v.ex=='N'?'selected':''}>Unexcused</option></select>`)})}};
const exPill=(s,x)=>`<span class="fch ex-${x||'P'}">${s=='O'?'Early Release':ATN[s]}${x?' · '+EXN[x]:''}</span>`;
PG.at=function(){const sid=U.id,term=studentGradeTerm(),cls=studentClassesFor(term),dates=D.mode=='p4'?semOf(term):null,rows=[];Object.keys(D.att).forEach(k=>{const[ci,d]=k.split('|'),c=clsOf(ci),v=D.att[k][sid];if(c&&cls.includes(c)&&v&&v.s&&(!dates||dates.s<=d&&d<=dates.e))rows.push({d,c,s:v.s,x:exOf(d,v),cm:v.c||''})});rows.sort((a,b)=>b.d.localeCompare(a.d));const n=(c,s,x)=>rows.filter(r=>(!c||r.c==c)&&r.s==s&&(!x||r.x==x)).length,ev=rows.filter(r=>r.s!='P');
const cell=(c,s)=>{const t=n(c,s);if(!t||s=='O')return t;return`${t}<div class="exb">${['E','N','U'].filter(x=>n(c,s,x)).map(x=>`<i class="ex-${x}">${n(c,s,x)} ${EXN[x]}</i>`).join('')}</div>`};
return`<h2>Attendance</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi"><button class="on">${esc(term)}</button></div><span class="sp"></span><span class="exk"><i class="ex-E"></i>Excused <i class="ex-N"></i>Unexcused <i class="ex-U"></i>Unknown</span></div><div class="pad2">Term ${esc(term)} <small class="mt">(${esc(PD[term]||'')})</small></div><div class="ov2"><table class="al"><thead><tr><th>COURSE</th><th>ABSENT</th><th>TARDY</th><th>EARLY RELEASE</th></tr></thead><tbody>${cls.map(c=>`<tr><td><a class="lk" onclick="cid='${c.id}';sel=1;CTB='gr';pg='gr';R()">${esc(c.name)}</a></td><td>${cell(c,'A')}</td><td>${cell(c,'T')}</td><td>${cell(c,'O')}</td></tr>`).join('')}<tr><td><b>Totals</b></td><td><b>${cell(0,'A')}</b></td><td><b>${cell(0,'T')}</b></td><td><b>${n(0,'O')}</b></td></tr></tbody></table></div></div>
<div class="box icb"><div class="bh">Absences, Tardies &amp; Early Releases</div>${ev.map(r=>`<div class="srow2"><div style="flex:1">${esc(r.c.name)}<div class="sub">${dLong(r.d)}${r.cm?' · Reason: '+esc(r.cm):''}</div></div>${exPill(r.s,r.x)}</div>`).join('')||'<div class="ne">No absences or tardies.</div>'}</div>`};

/* ===== 1.23.2.2: Today / Yesterday times on notifications and messages; no "marked Exempt" leaks ===== */
function fdR(t){const d=new Date(t),k=x=>x.getFullYear()+'-'+x.getMonth()+'-'+x.getDate(),now=new Date(),y=new Date(now);y.setDate(now.getDate()-1);const tm=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
return k(d)==k(now)?'Today · '+tm:k(d)==k(y)?'Yesterday · '+tm:fdS(t)}
const _nf12322=notifFor;notifFor=function(sid){const um={};UPD().forEach(u=>um['u'+u.id]=u);return _nf12322(sid).filter(n=>{const u=um[n.id];return!(u&&u.kind=='score'&&P(u.v).f.includes('X'))})};

/* ===== 1.23.2.3: student preview shares and saves the student's real read / deleted state ===== */
let PRDK='';
const _va12323=viewAs;viewAs=function(sid){if(!U||U.role!='t')return;const c=C();VSEM=D.mode=='p4'&&c?classSem(c):null;_va12323(sid);if(!PREV)return;D.rd=D.rd||{};PRD=D.rd[sid]=D.rd[sid]||{};PRDK=JSON.stringify(PRD);R()};
const _R12323=R;R=function(){_R12323();if(!PREV)return;const k=JSON.stringify(PRD);if(k!==PRDK){PRDK=k;save()}const b=document.querySelector('main .pv span');if(b&&/not saved/.test(b.innerHTML))b.innerHTML=b.innerHTML.replace("Read-state here is not saved.","Read and deleted messages are saved for this student.")};

/* ===== 1.23.3.1: Markdown in messages and announcements + new composer ===== */
function mdh(src){const L=esc(String(src||'')).split('\n');let o='',list=null;const close=()=>{if(list){o+='</'+list+'>';list=null}};
const inl=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/__([^_]+)__/g,'<u>$1</u>').replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>').replace(/~~([^~]+)~~/g,'<s>$1</s>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a class="lk" href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|\s)(https?:\/\/[^\s<]+)/g,'$1<a class="lk" href="$2" target="_blank" rel="noopener">$2</a>');
L.forEach(l=>{let m;if((m=l.match(/^(#{1,3})\s+(.*)/))){close();o+=`<div class="mdh${m[1].length}">${inl(m[2])}</div>`}else if((m=l.match(/^\s*[-*•]\s+(.*)/))){if(list!='ul'){close();o+='<ul>';list='ul'}o+='<li>'+inl(m[1])+'</li>'}else if((m=l.match(/^\s*\d+[.)]\s+(.*)/))){if(list!='ol'){close();o+='<ol>';list='ol'}o+='<li>'+inl(m[1])+'</li>'}
else if((m=l.match(/^&gt;\s?(.*)/))){close();o+='<blockquote>'+inl(m[1])+'</blockquote>'}else if(/^\s*(-{3,}|\*{3,})\s*$/.test(l)){close();o+='<hr>'}else if(!l.trim()){close();o+='<div class="mdsp"></div>'}else{close();o+='<div>'+inl(l)+'</div>'}});close();return'<div class="mdx">'+o+'</div>'}
const mdPlain=s=>String(s||'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/^\s*(#{1,3}|>|[-*•]|\d+[.)])\s+/gm,'').replace(/[*_`~]/g,'').replace(/\s+/g,' ').trim();
const MDT={Announcement:'# Big news\nHello everyone,\n\n**What:** \n**When:** \n\nThank you!',Reminder:'## Reminder\n- **Due:** \n- Bring: \n\nSee you in class.',Assignment:'## New assignment: \n**Due:** \n\n1. Read the instructions\n2. Complete the work\n3. Turn it in on time\n\n[Open the resource](https://)',Welcome:'# Welcome to class!\nI am excited to work with you this year.\n\n> Ask questions any time.'};
function mdIns(b,a,ph){const t=$('#mgta');if(!t)return;const s=t.selectionStart,e=t.selectionEnd,sel=t.value.slice(s,e)||ph||'';t.value=t.value.slice(0,s)+b+sel+(a||'')+t.value.slice(e);t.focus();t.setSelectionRange(s+b.length,s+b.length+sel.length);t.dispatchEvent(new Event('input',{bubbles:true}))}
function mdLine(pre){const t=$('#mgta');if(!t)return;const s=t.selectionStart,ls=t.value.lastIndexOf('\n',s-1)+1;t.value=t.value.slice(0,ls)+pre+t.value.slice(ls);t.focus();t.setSelectionRange(s+pre.length,s+pre.length);t.dispatchEvent(new Event('input',{bubbles:true}))}
function mdTpl(k){const t=$('#mgta');if(!t)return;if(t.value.trim()&&!confirm('Replace the message with the '+k+' template?'))return;t.value=MDT[k];t.dispatchEvent(new Event('input',{bubbles:true}))}
function mgPrev(){const p=$('#mgpv');if(!p)return;const sub=(MG.subject||'').trim(),body=MG.body||'',nt=NTT[MG.type]||NTT.general;p.innerHTML=`<div class="mgph"><span class="tg" style="color:${nt[1]};border-color:${nt[1]}">${nt[0]}</span> <b>${esc(sub||'(No subject)')}</b><div class="mt">From ${esc(tchr())} · ${esc(messageClassLabel(mgClassIds()))}</div></div>${body.trim()?mdh(body):'<div class="mt">Your message preview appears here.</div>'}`;const c=$('#mgcc');if(c)c.textContent=body.length+' characters'}
const _R12331=R;R=function(){_R12331();if(!U||U.role!='t'||pg!='tmg')return;const ta=document.querySelector('main textarea[oninput*="MG.body"]');if(!ta||ta.id=='mgta')return;ta.id='mgta';ta.rows=9;ta.placeholder='Write your message. Markdown works: **bold**, *italic*, # Heading, - list, 1. list, > quote, [link](https://…)';ta.addEventListener('input',mgPrev);
const sub=document.querySelector('main input[oninput*="MG.subject"]');if(sub)sub.addEventListener('input',mgPrev);const ty=document.querySelector('main select[onchange*="MG.type"]');if(ty)ty.addEventListener('change',mgPrev);
const B=(t,h,a)=>`<button type="button" class="mdb" title="${t}" onclick="${a}">${h}</button>`;
ta.insertAdjacentHTML('beforebegin',`<div class="mdtb">${B('Bold','<b>B</b>',"mdIns('**','**','bold text')")}${B('Italic','<i>I</i>',"mdIns('*','*','italic text')")}${B('Underline','<u>U</u>',"mdIns('__','__','underlined')")}${B('Strikethrough','<s>S</s>',"mdIns('~~','~~','text')")}<span class="mdsep"></span>${B('Heading','H1',"mdLine('# ')")}${B('Subheading','H2',"mdLine('## ')")}${B('Bulleted list','• List',"mdLine('- ')")}${B('Numbered list','1. List',"mdLine('1. ')")}${B('Quote','❝',"mdLine('> ')")}${B('Divider','―',"mdIns('\\n---\\n','','')")}<span class="mdsep"></span>${B('Link','Link',"mdIns('[','](https://)','link text')")}${B('Code','&lt;/&gt;',"mdIns('\`','\`','code')")}<span class="sp"></span><select class="mdtpl" data-cd="1" onchange="if(this.value){mdTpl(this.value);this.value=''}"><option value="">Templates…</option>${Object.keys(MDT).map(k=>`<option>${k}</option>`).join('')}</select></div>`);
ta.insertAdjacentHTML('afterend',`<div class="mdfoot"><span class="mt" id="mgcc"></span><span class="mt">Markdown supported</span></div><div class="mgpvw"><div class="mdpl">Preview · what students will see</div><div id="mgpv" class="mgpv"></div></div>`);mgPrev()};

/* ===== 1.23.3.2: keyboard shortcuts in the message composer ===== */
const MDK=[['b',0,0,"mdIns('**','**','bold text')",'Bold'],['i',0,0,"mdIns('*','*','italic text')",'Italic'],['u',0,0,"mdIns('__','__','underlined')",'Underline'],['x',1,0,"mdIns('~~','~~','text')",'Strikethrough'],['1',0,1,"mdLine('# ')",'Heading'],['2',0,1,"mdLine('## ')",'Subheading'],['8',1,0,"mdLine('- ')",'Bulleted list'],['7',1,0,"mdLine('1. ')",'Numbered list'],['9',1,0,"mdLine('> ')",'Quote'],['k',0,0,"mdIns('[','](https://)','link text')",'Link'],['e',0,0,"mdIns('`','`','code')",'Code']];
const isMac=/Mac|iP(hone|ad)/.test(navigator.platform),MOD=isMac?'⌘':'Ctrl',kTxt=k=>[MOD,k[1]?'Shift':'',k[2]?(isMac?'⌥':'Alt'):'',k[0].toUpperCase()].filter(Boolean).join('+');
document.addEventListener('keydown',e=>{const t=e.target;if(!t||t.id!='mgta')return;const mod=e.ctrlKey||e.metaKey;
if(mod&&e.key=='Enter'){e.preventDefault();mgSend();return}
if(mod){const k=MDK.find(x=>x[0]==e.key.toLowerCase()&&!!x[1]==e.shiftKey&&!!x[2]==e.altKey)||MDK.find(x=>e.code=='Digit'+x[0]&&!!x[1]==e.shiftKey&&!!x[2]==e.altKey);if(k){e.preventDefault();Function(k[3])();return}}
if(e.key=='Enter'&&!e.shiftKey&&!mod){const s=t.selectionStart,ls=t.value.lastIndexOf('\n',s-1)+1,line=t.value.slice(ls,s),m=line.match(/^(\s*)([-*•]|\d+[.)]|>)\s+(.*)$/);if(!m)return;e.preventDefault();
if(!m[3].trim()){t.value=t.value.slice(0,ls)+t.value.slice(s);t.setSelectionRange(ls,ls)}else{let b=m[2];const n=b.match(/^(\d+)([.)])$/);if(n)b=(+n[1]+1)+n[2];const ins='\n'+m[1]+b+' ';t.value=t.value.slice(0,s)+ins+t.value.slice(t.selectionEnd);t.setSelectionRange(s+ins.length,s+ins.length)}t.dispatchEvent(new Event('input',{bubbles:true}))}});
const _R12332=R;R=function(){_R12332();if(!U||U.role!='t'||pg!='tmg')return;document.querySelectorAll('.mdtb .mdb').forEach(b=>{const k=MDK.find(x=>x[4]==b.title.split(' (')[0]);if(k&&!b.title.includes('('))b.title=k[4]+' ('+kTxt(k)+')'});
const f=document.querySelector('.mdfoot');if(f&&!f.querySelector('.mdks'))f.insertAdjacentHTML('afterbegin',`<details class="mdks"><summary>Keyboard shortcuts</summary><div>${MDK.map(k=>`<span><kbd>${kTxt(k)}</kbd> ${k[4]}</span>`).join('')}<span><kbd>Enter</kbd> Continue list</span><span><kbd>${MOD}+Enter</kbd> Send</span></div></details>`)};

/* ===== 1.23.4.1: messages and every non-grade change upload to the cloud right away (draft grades still wait for Save) ===== */
let SAVEDM=null,AUT=null;const markSaved=()=>{SAVEDM=new Set(MSGS().map(m=>m.id))};
const _cl12341=cloudLoad;cloudLoad=function(){return _cl12341.apply(this,arguments).then(r=>{markSaved();return r})};
const _cs12341=cloudSave;cloudSave=function(){return _cs12341.apply(this,arguments).then(r=>{if(/^✓/.test(CLOUDST||'')){markSaved();NDIRTY=false}if(U&&pg=='tmg')R();return r})};
function cloudUp(){if(typeof FB=='undefined'||!FB||!FBU||NOSAVE)return Promise.resolve('local');clearTimeout(AUT);const ref=FB.db.ref(cloudPath());CLOUDST='Saving to cloud…';try{stat()}catch(e){}
return ref.once('value').then(snap=>{const r=snap.val()||{};if((r.version||0)!==LASTV)throw{code:'SYNC-409'};const copy=JSON.parse(JSON.stringify(D));(copy.classes||[]).forEach(c=>delete c.dr);const next=LASTV+1;
return ref.set({name:(D.t&&D.t.name)||FBU.email||'Teacher',email:FBU.email||'',provider:((FBU.providerData||[])[0]||{}).providerId||'password',emailVerified:true,version:next,updatedAt:Date.now(),data:JSON.stringify(copy)}).then(()=>{LASTV=next;NDIRTY=false;if(!pendN())dirty=false;CLOUDST='✓ Saved to cloud '+new Date().toLocaleTimeString();markSaved();return true})})
.catch(e=>{const f=fbMap(e);CLOUDST='● Not saved · '+f.code;return f}).then(r=>{try{stat();const t=$('#sv');if(t)t.innerHTML=svh()}catch(e){}if(U&&pg=='tmg')R();return r})}
function cloudFail(f,what){gwWarn(`<b>${esc(what)} not saved to the cloud.</b> ${esc(f.title||f.code||'Error')} (${esc(f.code||'')}). ${esc(f.fix||'Check your connection.')} Your changes are kept on this device; press <b>Save</b> to try again.`,0)}
const _sv12341=save;save=function(){const r=_sv12341.apply(this,arguments);if(U&&U.role=='t'&&!PREV&&asMode()=='off'){clearTimeout(AUT);AUT=setTimeout(()=>cloudUp().then(x=>{if(x&&x!==true&&x!=='local')cloudFail(x,'Your changes were')}),1200)}return r};
const _mg12341=mgSend;mgSend=function(){const n=MSGS().length;_mg12341.apply(this,arguments);if(MSGS().length===n)return;const m=MSGS()[MSGS().length-1],who=(m.n||0)+' student'+(m.n==1?'':'s');
cloudUp().then(x=>{if(x===true)pop('Message sent to '+who+' and saved to the cloud');else if(x==='local')pop('Message sent to '+who);else cloudFail(x,'The message “'+m.subject+'” was sent here but is')})};
askDelMsg=function(id){MDEL=id;const m=MSGS().find(x=>x.id==id);cfm('Delete the message <b>'+esc(m?m.subject:'')+'</b>? Students will no longer see it.','msgDelGo()')};
function msgDelGo(){const m=MSGS().find(x=>x.id==MDEL);D.msgs=MSGS().filter(x=>x.id!=MDEL);_sv12341();R();cloudUp().then(x=>{if(x===true)pop('Message deleted and saved to the cloud');else if(x==='local')pop('Message deleted');else cloudFail(x,'Deleting “'+(m?m.subject:'message')+'” was')})}
function cloudRetry(){cloudUp().then(x=>{if(x===true)pop('Saved to the cloud');else if(x!=='local')cloudFail(x,'Your messages were')})}
const _R12341=R;R=function(){_R12341();if(!U||U.role!='t'||pg!='tmg'||!SAVEDM||typeof FB=='undefined'||!FB)return;const th=document.querySelector('main .card table.al thead tr');if(th&&!th.querySelector('.csh'))th.insertAdjacentHTML('beforeend','<th class="csh">Cloud</th>');
document.querySelectorAll('main button[onclick^="askDelMsg("]').forEach(b=>{const id=(b.getAttribute('onclick').match(/askDelMsg\('([^']+)'/)||[])[1],tr=b.closest('tr');if(!tr||tr.querySelector('.csc'))return;const ok=SAVEDM.has(id);tr.insertAdjacentHTML('beforeend',`<td class="csc">${ok?'<span class="fch f-T">Saved</span>':`<span class="fch ex-U">Not saved</span> <button class="btn s sm" onclick="cloudRetry()">Retry</button>`}</td>`)})};
/* student preview read-state also goes straight to the cloud */
const _R12341b=R;R=function(){const before=PRDK;_R12341b();if(PREV&&PRDK!==before&&asMode()=='off'){clearTimeout(AUT);AUT=setTimeout(()=>cloudUp(),1200)}};

/* ===== 1.23.5.1: Semester 1 / Semester 2 for the 4-progress-period setup, and a better Subject box ===== */
let VSEM=null;
function SEMC(){const v=(U&&U.role=='t'?T:VSEM)||(D&&D.cur)||'S1';return String(v).slice(0,2)=='S2'?'S2':'S1'}
function SEMV(){return D&&D.mode=='p4'?SEMC():(VSEM||D.cur)}
const P4L=[['4.5','4 1/2 Week Progress'],['9','9 Week Progress'],['13.5','13 1/2 Weeks Progress'],['18','18 Week Progress']];
Object.defineProperty(PER,'p4',{configurable:true,get(){const s=SEMC();return P4L.map(x=>[s+'-'+x[0],x[1]])},set(){}});
tm=function(a,t=T){
  if(D.mode!='p4')return tm0(a);
  const semester=semOfA(a);
  if(t!=gradeTerm(t)&&semester==gradeTerm(t)&&(a.due||a.start||'')<=perEnd(t))return t;
  return semester;
};
topK=function(c,term=SEMV()){
  const codes=gradePeriods(term).map(([code])=>code).filter(code=>(c.pv||{})[code]!==false);
  if(D.mode!='p4')return codes.includes(term)?term:undefined;
  return codes[codes.length-1];
};
const _pd12351=pdSync;pdSync=function(){_pd12351();if(!D)return;try{const sm=semOf('S2'),st=utcOf(sm.s),en=utcOf(sm.e),total=Math.round((en-st)/864e5)+1;Object.keys(PW).forEach(code=>{const L=Math.max(1,Math.round(total*PW[code]/18)),e=/-18$/.test(code)?en:st+(L-1)*864e5;PD['S2'+code.slice(2)]=dstr(st)+' - '+dstr(e)})}catch(e){}};
function studentClassTerms(c,sid){
  const terms=new Set();
  if(c.sem=='S1'||c.sem=='S2')terms.add(c.sem);
  c.as.forEach(a=>{if(!a.draft&&a.portal!==false&&!P((c.sc[sid]||{})[a.id]).x)terms.add(semOfA(a))});
  Object.keys(c.post||{}).forEach(code=>{
    if(/^S[12](?:$|-)/.test(code)&&postedGrade(c,sid,code)!=null)terms.add(gradeTerm(code));
  });
  if(!terms.size)terms.add(classSem(c));
  return terms;
}
function studentClassesFor(term){
  return D.mode=='p4'?mine().filter(c=>studentClassTerms(c,U.id).has(term)):mine();
}
function studentGradeTerms(){
  const terms=new Set();
  mine().forEach(c=>studentClassTerms(c,U.id).forEach(term=>terms.add(term)));
  return ['S1','S2'].filter(term=>terms.has(term));
}
function studentGradeTerm(c){
  if(D.mode!='p4')return SEMV();
  const current=VSEM||autoSem();
  const terms=c?[...studentClassTerms(c,U.id)]:studentGradeTerms();
  return terms.includes(current)?current:terms[0]||current;
}
function semPick(k){VSEM=k;R()}
const _R12351=R;R=function(){try{pdSync()}catch(e){}if(U&&U.role=='s'&&D&&D.mode=='p4'){T=SEMC()}_R12351();if(!U)return;
if(U.role=='s'&&D.mode=='p4'&&['gr','at'].includes(pg)){
  const sg=document.querySelector('main .segi');
  if(sg&&!sg.dataset.sem){
    sg.dataset.sem='1';
    const current=autoSem(),selected=studentGradeTerm(),terms=studentGradeTerms();
    sg.innerHTML=(terms.length?terms:[selected]).map(k=>`<button class="${selected==k?'on':''}" aria-pressed="${selected==k}" onclick="semPick('${k}')">${k}${k==current?' · Current':''}</button>`).join('');
  }
}
if(U.role=='t'&&pg=='tmg'){const su=document.querySelector('main input[oninput*="MG.subject"]');if(su&&!su.dataset.sbj){su.dataset.sbj='1';su.maxLength=120;su.placeholder='e.g. Field trip on Friday';su.id='mgsub';su.removeAttribute('style');
su.insertAdjacentHTML('beforebegin','<label class="sbjl" for="mgsub">Subject <span class="req"></span></label>');su.insertAdjacentHTML('afterend',`<div class="sbjc"><span class="mt" id="mgsc">${su.value.length}/120</span></div>`);
su.addEventListener('input',()=>{const c=$('#mgsc');if(c){c.textContent=su.value.length+'/120';c.classList.toggle('warn',su.value.length>100)}});su.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();const t=$('#mgta');if(t)t.focus()}});
const w=document.createElement('div');w.className='sbjw';su.parentNode.insertBefore(w,su.previousSibling);w.append(su.previousSibling.nextSibling===su?su.previousSibling:document.querySelector('.sbjl'),su,su.nextSibling)}}};

/* ===== 1.23.6.2: every menu item has an icon (fixes "<path> attribute d: … undefined") ===== */
NI.tad='list';NI.asd='list';['t','s'].forEach(r=>NAV[r].forEach(n=>{if(!IP[NI[n[0]]])NI[n[0]]='doc'}));

/* ===== 1.23.7.1: plus/minus letter grades based on the class scale, using the rounded percent shown ===== */
const LMODES={plain:'A B C D F (default)',pm:'Plus / minus (A+, A, A−, B+ …)',abcde:'A B C D E (E instead of F)',pf:'Pass / Fail',none:'No letter (numbers only)'};
const lmOf=c=>c.lmode||(c.lpm===true?'pm':'plain');
L=function(p,c){if(p==null)return'—';c=c||C()||{};const m=lmOf(c),z=Object.assign({},DSC,c.scale||{}),r=c.lrnd===false?p:Math.round(p),bands=[['A',z.A,Math.max(100,z.A+10)],['B',z.B,z.A],['C',z.C,z.B],['D',z.D,z.C]];if(m=='none')return'';if(m=='pf')return r>=z.D?'P':'F';
for(const[l,lo,hi]of bands){if(r>=lo){if(m!='pm')return l;if(r>=100&&l=='A')return'A+';const w=hi-lo;if(w<3)return l;return r<lo+w*0.3?l+'-':r>=hi-w*0.3?l+'+':l}}return m=='abcde'?'E':'F'};
function lgSet(k,v){const c=C();if(!c)return;c[k]=v;save();R();pop('Letter grades updated')}
const _set12371=PG.set;PG.set=function(){const c=C(),h=_set12371();if(!c)return h;const z=Object.assign({},DSC,c.scale||{}),ex=[97,93,90,89.6,87,83,80,79.5,75,71,70,65];
return h+`<div class="box" style="margin-top:16px"><div class="bh">${ic('assess',18,'#1d5fd6')} Letter grades</div><div class="pad2">
<label class="ck" style="gap:10px">Letter style <select data-cd="1" class="cmsel" onchange="lgSet('lmode',this.value)">${Object.keys(LMODES).map(k=>`<option value="${k}" ${lmOf(c)==k?'selected':''}>${LMODES[k]}</option>`).join('')}</select></label>
<label class="ck"><input type="checkbox" ${c.lrnd!==false?'checked':''} onchange="lgSet('lrnd',this.checked)"> Round the percent first, so the letter matches the percent students see (89.6% shows as 90% → ${L(89.6,Object.assign({},c,{lrnd:true}))||'90'})</label>
<p class="mt">Scale: A ${z.A}+, B ${z.B}+, C ${z.C}+, D ${z.D}+, otherwise F. Plus / minus: plus is the top 30% of a letter's range and minus the bottom 30%. Pass / Fail: P at D or above.</p><div class="lgex">${ex.map(v=>`<span><b>${v}%</b> ${L(v,c)}</span>`).join('')}</div></div></div>`};

/* ===== 1.23.8.1: per-class semester (Auto by date, or set S1 / S2 on create and edit) ===== */
function autoSem(){try{return utcOf(today)>=utcOf(semOf('S2').s)?'S2':'S1'}catch(e){return'S1'}}
const classSem=c=>c&&(c.sem=='S1'||c.sem=='S2')?c.sem:autoSem();
const semSel=(id,v)=>`<select id="${id}" data-cd="1" class="semsel"><option value="auto" ${!v||v=='auto'?'selected':''}>Auto (${autoSem()} now)</option><option value="S1" ${v=='S1'?'selected':''}>S1 – Semester 1</option><option value="S2" ${v=='S2'?'selected':''}>S2 – Semester 2</option></select>`;
const _addC12381=addC;addC=function(){const v=(($('#csem')||{}).value)||'auto',n=D.classes.length;_addC12381();if(D.classes.length>n){const c=D.classes[D.classes.length-1];c.sem=v;if(D.mode=='p4'&&C()===c){T=classSem(c);LASTCID=c.id}save();R()}};
const _ce12381=clsEdit;clsEdit=function(id){_ce12381(id);const c=clsOf(id),r=$('#ce_r');if(c&&r)r.closest('label').insertAdjacentHTML('afterend',lab('Semester',semSel('ce_s',c.sem)+'<div class="hint">Auto follows today\'s date and your semester dates.</div>'))};
const _cs12381=clsSave;clsSave=function(){const c=clsOf(CE),v=(($('#ce_s')||{}).value)||'auto';if(c)c.sem=v;_cs12381();if(c&&c.id==(C()||{}).id&&D.mode=='p4'){T=classSem(c);R()}};
let LASTCID=null;
const _R12381=R;R=function(){if(U&&U.role=='t'&&D&&D.mode=='p4'){const c=C();if(c&&c.id!==LASTCID){LASTCID=c.id;T=classSem(c)}}_R12381();if(!U||U.role!='t')return;
if(pg=='cls'){const cr=$('#cr');if(cr&&!$('#csem'))cr.insertAdjacentHTML('afterend',semSel('csem','auto'));document.querySelectorAll('.crow').forEach((row,i)=>{const c=D.classes[i],t=row.querySelector('.ctop');if(c&&t&&!t.querySelector('.semtag'))t.insertAdjacentHTML('beforeend',`<span class="semtag" title="${c.sem=='S1'||c.sem=='S2'?'Set by you':'Automatic from dates'}">${classSem(c)}${c.sem=='S1'||c.sem=='S2'?'':' · Auto'}</span>`)})}
if(pg=='cc')document.querySelectorAll('.tc').forEach((t,i)=>{const c=D.classes[i],m=t.querySelector('.tb .mt');if(c&&m&&!m.querySelector('.semtag'))m.insertAdjacentHTML('beforeend',` <span class="semtag">${classSem(c)}</span>`)})};

/* ===== 1.23.9.1: cloud writes run one at a time, live updates from other devices, longer update history, score history ===== */
/* 1. queue: never two cloud writes at once (stops false "Changed on another device" errors) */
let CWQ=Promise.resolve(),WRITING=0;
const queued=f=>function(){const a=arguments,self=this,run=()=>{WRITING++;return Promise.resolve(f.apply(self,a)).finally(()=>{WRITING--})};const p=CWQ.then(run,run);CWQ=p.catch(()=>{});return p};
cloudSave=queued(cloudSave);cloudUp=queued(cloudUp);
/* 2. live sync: when another device saves a newer version, load it (or warn if this screen has unsaved work) */
let LIVEREF=null,LIVEUID=null,REMWARN=0;
function liveSync(){if(typeof FB=='undefined'||!FB||!FBU||FBU.uid===LIVEUID)return;if(LIVEREF)LIVEREF.off();LIVEUID=FBU.uid;LIVEREF=FB.db.ref(cloudPath()+'/version');
LIVEREF.on('value',snap=>{const v=snap.val()||0;if(WRITING||!U||v<=LASTV)return;if(dirty||NDIRTY||pendN()){if(Date.now()-REMWARN>60000){REMWARN=Date.now();gwWarn('<b>Changed on another device.</b> This screen has unsaved changes. Save them first or reload to get the latest copy.',0)}return}
FB.db.ref(cloudPath()).once('value').then(s=>{const r=s.val();if(!r||!r.data||(r.version||0)<=LASTV||dirty||NDIRTY||pendN())return;const keepT=D.t;D=JSON.parse(r.data);D.t=Object.assign({},D.t||{},keepT||{});LASTV=r.version||0;markSaved();try{pdSync()}catch(e){}R();pop('Updated with the latest changes from another device')}).catch(()=>{})},()=>{})}
/* 3. keep more update history so student notifications and Grade Book Updates are not cut off */
trimUpd=function(){if(D.upd&&D.upd.length>4000)D.upd=D.upd.slice(-4000)};
const _R12391=R;R=function(){_R12391();if(U&&U.role=='t'&&!PREV)liveSync()};

/* ===== 1.23.10.1: per-category "show weight to students" (off by default), any weight incl. 0, recommended setup ===== */
function kSw(id,on){const k=C().cats.find(x=>x.id==id);if(!k)return;k.sw=on;save();R();pop(on?k.name+' weight shown to students':k.name+' weight hidden from students')}
function kRec(){const c=C(),rec=[['Summative',50],['Formative',40],['Final',10]];rec.forEach(([n,w])=>{let k=c.cats.find(x=>x.name.trim().toLowerCase()==n.toLowerCase());if(!k){k={id:uid(),name:n,weight:w,mult:1};c.cats.push(k)}k.weight=w});save();R();pop('Recommended weights applied: Summative 50 · Formative 40 · Final 10')}
const _R123101=R;R=function(){_R123101();if(!U||U.role!='t'||pg!='set')return;const c=C();if(!c)return;const rows=[...document.querySelectorAll('main tr')].filter(tr=>tr.querySelector('input[onchange^="kSet("]'));if(!rows.length)return;const tb=rows[0].closest('table');
if(tb&&!tb.dataset.sw){tb.dataset.sw='1';tb.classList.add('al','catt');const hr=tb.querySelector('tr');if(hr){const th=document.createElement('th');th.textContent='Weight shown to students';hr.insertBefore(th,hr.children[3]||null)}
rows.forEach(tr=>{const id=(tr.querySelector('input[onchange^="kSet("]').getAttribute('onchange').match(/kSet\('([^']+)'/)||[])[1],k=c.cats.find(x=>x.id==id);if(!k)return;const td=document.createElement('td');td.innerHTML=`<label class="swl"><input type="checkbox" class="sw" ${k.sw?'checked':''} onchange="kSw('${id}',this.checked)"><span>${k.sw?'Shown':'Hidden'}</span></label>`;tr.insertBefore(td,tr.children[3]||null);const w=tr.querySelector('input[onchange*="\'weight\'"]');if(w){w.min='0';w.step='any';w.title='Any number, including 0. Weights are relative, so they do not have to add up to 100.'}});
const pa=tb.nextElementSibling;if(pa&&!document.querySelector('.recw'))pa.insertAdjacentHTML('afterend',`<div class="recw"><div><b>Recommended:</b> Summative 50 · Formative 40 · Final 10 <span class="mt">— any weights work (including 0, with no limit); they are relative, so 60/30/10 or 5/3/1 also work. Hidden weights still count toward the grade.</span></div><button class="btn s sm" onclick="cfm('Set Summative 50, Formative 40 and Final 10 (adding any that are missing)?','kRec()')">Apply recommended</button></div>`)}};

/* ===== 1.23.11.1: grade book color style per class: Fill colored (default) / Line colored / No color ===== */
const CMN={fill:'Fill colored (default)',line:'Line colored',none:'No color'};
function cmSet(v){const c=C();if(!c)return;c.cmode=v;c.preset='colored';save();R();pop('Grade Book colors: '+CMN[v].replace(' (default)',''))}
const _R123111=R;R=function(){const c=U&&U.role=='t'&&D&&D.classes.length?C():null;if(c){if(!c.cmode)c.cmode='fill';if(c.preset!='colored')c.preset='colored'}_R123111();const b=document.body;['fill','line','none'].forEach(m=>b.classList.toggle('gbm-'+m,!!c&&c.cmode==m));
if(c&&pg=='gb'){const s=document.querySelector('main select[onchange^="cSet(\'preset\'"]');if(s){const l=s.closest('label');const h=`<select data-cd="1" class="cmsel" onchange="cmSet(this.value)" title="Grade Book colors">${Object.keys(CMN).map(k=>`<option value="${k}" ${c.cmode==k?'selected':''}>${CMN[k]}</option>`).join('')}</select>`;if(l){l.innerHTML='Colors '+h}else s.outerHTML=h}}};

/* ===== 1.23.12.1: close grading per class and semester (manual with 24 h wait to reopen; automatic and permanent 5–7 days after the semester ends) ===== */
const DAY=864e5,semOfA=a=>String((a&&a.term)||'S1').slice(0,2)=='S2'?'S2':'S1';
function locks(c){if(!c)return{};if(c.lock&&!c.locks){c.locks={};if(c.lock.on)c.locks[c.lock.sem||'S1']=c.lock;delete c.lock}return c.locks=c.locks||{}}
const lockOf=(c,sm)=>{const l=locks(c)[sm||classSem(c)];return l&&l.on?l:null};
function acDate(c,sm){sm=sm||classSem(c);c.acOff=c.acOff||{};if(!c.acOff[sm]){c.acOff[sm]=5+Math.floor(Math.random()*3);acDate.dirty=1}let e;try{e=utcOf(semOf(sm).e)}catch(x){return null}return e+c.acOff[sm]*DAY}
const fdt2=t=>new Date(t).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function lockMsg(c,sm){sm=sm||classSem(c);const l=lockOf(c,sm);if(!l)return'';return l.perm?`${sm} grading for ${c.name} closed permanently on ${fdt2(l.at)} (semester ended). Grades are read-only.`:`${sm} grading for ${c.name} is closed (since ${fdt2(l.at)}). Grades are read-only.`}
function lockAsk(id){const c=clsOf(id);if(!c)return;const sm=classSem(c),l=lockOf(c,sm);if(l){if(l.perm)return roadblock(sm+' grading for '+c.name+' closed permanently when the semester ended.');const left=l.at+DAY-Date.now();if(left>0)return roadblock('You can reopen '+c.name+' in '+Math.ceil(left/36e5)+' hour'+(Math.ceil(left/36e5)==1?'':'s')+' (24 hours after closing).');cfm('Reopen '+sm+' grading for <b>'+esc(c.name)+'</b>? Grades can be changed again.',"lockSet('"+id+"',false)");return}
if(pendN())return roadblock('Save or discard your draft grades first.');CE=id;$('#md').innerHTML=`<div class="mb" onclick="if(event.target==this){md();R()}"><div class="mc dsc"><div class="dsh2"><span class="gci" style="background:linear-gradient(135deg,#ef5350,#b71c1c)">${ic('gear',22,'#fff')}</span><div><h2>Close ${sm} grading?</h2><span class="mt">${esc(c.per)} – ${esc(c.name)} · step 1 of 2</span></div></div><p>Closing locks every ${sm} grade and assignment in this class. Students still see their grades. You will not be able to reopen it for <b>24 hours</b>.</p><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md();R()">Keep open</button><button class="btn r" onclick="lockStep2()">Continue</button></div></div></div>`}
function lockStep2(){const c=clsOf(CE);$('#md').innerHTML=`<div class="mb"><div class="mc dsc"><div class="dsh2"><span class="gci" style="background:linear-gradient(135deg,#ef5350,#b71c1c)">${ic('gear',22,'#fff')}</span><div><h2>Are you sure?</h2><span class="mt">${esc(c.name)} · step 2 of 2</span></div></div><p>Type <b>CLOSE</b> to lock grading for this class.</p><input id="lk_t" autocomplete="off" oninput="$('#lk_go').disabled=this.value.trim()!=='CLOSE'" style="width:100%"><div class="ebtn" style="justify-content:flex-end;margin-top:12px"><button class="btn s" onclick="md();R()">Cancel</button><button class="btn r" id="lk_go" disabled onclick="md();lockSet('${c.id}',true)">Close grading</button></div></div></div>`;setTimeout(()=>{const e=$('#lk_t');if(e)e.focus()},50)}
function lockSet(id,on,auto,sm){const c=clsOf(id);if(!c)return;sm=sm||classSem(c);locks(c)[sm]=on?{on:true,at:Date.now(),perm:!!auto,auto:!!auto,sem:sm}:{on:false};save();R();if(!auto)pop(on?sm+' grading closed for '+c.name:sm+' grading reopened for '+c.name)}
const _wv123121=wv;wv=function(c,sid,aid){const a=c&&c.as.find(x=>x.id==aid),sm=a?semOfA(a):classSem(c);if(D.mode=='p4'&&lockOf(c,sm)||D.mode!='p4'&&lockOf(c)){if(!wv.t||Date.now()-wv.t>3000){wv.t=Date.now();roadblock(lockMsg(c,D.mode=='p4'?sm:undefined))}return}return _wv123121.apply(this,arguments)};
const _oA123121=openA;openA=function(id,dup){const c=C(),a=id&&c&&c.as.find(x=>x.id==id),sm=a&&!dup?semOfA(a):SEMC();if(lockOf(c,D.mode=='p4'?sm:undefined))return roadblock(lockMsg(c,D.mode=='p4'?sm:undefined));return _oA123121.apply(this,arguments)};
const _R123121=R;R=function(){if(U&&U.role=='t'&&!PREV&&D&&D.classes){acDate.dirty=0;const fresh=[];D.classes.forEach(c=>['S1','S2'].forEach(sm=>{const a=acDate(c,sm),l=lockOf(c,sm);if(a&&Date.now()>=a&&!(l&&l.perm)){locks(c)[sm]={on:true,at:Date.now(),perm:true,auto:true,sem:sm};fresh.push(sm+' '+c.name)}}));if(fresh.length||acDate.dirty)setTimeout(()=>{save();if(fresh.length)gwWarn('<b>Grading closed automatically</b> because the semester ended: '+esc(fresh.join(', '))+'.',0)},0)}
_R123121();if(!U||U.role!='t')return;
if(pg=='cc')document.querySelectorAll('.tc').forEach((t,i)=>{const c=D.classes[i];if(!c||t.querySelector('.tcl'))return;const sm=classSem(c),l=lockOf(c,sm),a=acDate(c,sm),left=l&&!l.perm?l.at+DAY-Date.now():0;
t.insertAdjacentHTML('beforeend',`<div class="tcl${l?' on':''}"><label class="swl"><input type="checkbox" class="sw red" ${l?'checked':''} ${l&&(l.perm||left>0)?'disabled':''} onchange="this.checked=${l?'true':'false'};lockAsk('${c.id}')"><span><b>${l?sm+' grading closed':'Close '+sm+' grading'}</b><br><small>${l?(l.perm?'Closed permanently '+fdt2(l.at):(left>0?'Reopen available in '+Math.ceil(left/36e5)+'h':'Can be reopened now')):(a?'Closes automatically '+fdt2(a):'Open')}</small></span></label></div>`)});
if(['gb','asg','att','ro','tad'].includes(pg)){const c=C(),h=document.querySelector('main h2');if(!c||!h||document.querySelector('.lkb'))return;const sm=D.mode=='p4'?SEMC():classSem(c),l=lockOf(c,sm),a=acDate(c,sm),days=a?Math.ceil((a-Date.now())/DAY):99;
if(l)h.insertAdjacentHTML('afterend',`<div class="lkb closed">${ic('gear',18,'#555')}<span>${esc(lockMsg(c,sm))}${!l.perm?(l.at+DAY>Date.now()?' You can reopen it after '+new Date(l.at+DAY).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})+'.':' <a class="lk" onclick="lockAsk(\''+c.id+'\')">Reopen</a>'):''}</span></div>`);
else if(days<=14)h.insertAdjacentHTML('afterend',`<div class="lkb soon">${ic('clock',18,'#8d6e00')}<span><b>${sm} grading for ${esc(c.name)} closes ${days<=0?'today':'in '+days+' day'+(days==1?'':'s')}</b> (${fdt2(a)}), after the semester ends. After that it is locked permanently. Finish and save your grades.</span><button class="btn s sm" onclick="lockAsk('${c.id}')">Close early</button></div>`);
if(l&&pg=='gb')document.querySelectorAll('td.c0 input').forEach(i=>{i.readOnly=true;i.parentNode.classList.add('lkd')})}};

/* ===== 1.23.13.1: school-day attendance check, "Mark attendance done", count bubbles and reminders ===== */
const WDN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function schoolDay(ds){ds=ds||today;const d=new Date(ds+'T12:00:00'),w=d.getDay();if(w==0||w==6)return{ok:false,why:'No school today ('+WDN[w]+')'};try{const t=utcOf(ds),s1=semOf('S1'),s2=semOf('S2');if(t<utcOf(s1.s)||t>utcOf(s2.e))return{ok:false,why:'Outside the school year'};if(t>utcOf(s1.e)&&t<utcOf(s2.s))return{ok:false,why:'Semester break'}}catch(e){}return{ok:true}}
const attKey=(c,ds)=>c.id+'|'+(ds||today),attDone=(c,ds)=>(D.attDone||{})[attKey(c,ds)];
function attMark(on,c=C()){if(!c)return;D.attDone=D.attDone||{};const k=attKey(c,dt);const d=D.att[k]=D.att[k]||{};withActive(()=>stu(c).forEach(s=>{const v=d[s.id]=d[s.id]||{};if(!v.s)v.s='P'}));if(on)D.attDone[k]=Date.now();else delete D.attDone[k];save();R();pop(on?'Attendance marked done for '+fd(dt):'Attendance reopened for '+fd(dt))}
function needGrade(c){const ss=withActive(()=>stu(c).map(s=>s.id));return c.as.filter(a=>!a.draft&&a.due&&a.due<=today&&tm(a)==T&&ss.some(sid=>!String(dv(c,sid,a.id)).trim())).length}
const draftsOf=c=>Object.values(c.dr||{}).reduce((n,o)=>n+Object.keys(o||{}).length,0);
const bub=(n,k)=>n?`<i class="bub ${k||''}">${n>99?'99+':n}</i>`:'';
const _nt123131=notes;notes=function(){const r=_nt123131.apply(this,arguments)||[];if(U&&U.role=='t'){const sd=schoolDay();if(sd.ok)D.classes.forEach(c=>{if(!attDone(c))r.unshift('Attendance not marked done today: '+esc(c.name))})}return r};
const _R123131=R;R=function(){_R123131();if(!U||U.role!='t'||PREV)return;const sd=schoolDay();
const nav=k=>[...document.querySelectorAll('nav a')].find(x=>(x.getAttribute('onclick')||'').includes("pg='"+k+"'"));const setB=(k,n,cls)=>{const a=nav(k);if(!a)return;let e=a.querySelector('.bub');if(e)e.remove();if(n)a.insertAdjacentHTML('beforeend',bub(n,cls))};
setB('att',sd.ok?D.classes.filter(c=>!attDone(c)).length:0,'warn');setB('asg',D.classes.reduce((n,c)=>n+needGrade(c),0));setB('gb',D.classes.reduce((n,c)=>n+draftsOf(c),0),'warn');
if(pg=='cc')document.querySelectorAll('.tc').forEach((t,i)=>{const c=D.classes[i];if(!c||t.querySelector('.tca2'))return;const done=attDone(c);
const strip=!sd.ok?`<div class="tca2 off">${ic('cal',16,'#777')}<span>${sd.why}</span></div>`:done?`<div class="tca2 ok">${ic('check',16,'#2e7d32')}<span>Attendance done at ${new Date(done).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}</span></div>`:`<div class="tca2 warn">${ic('clock',16,'#8d6e00')}<span>Attendance not taken today</span><button class="btn s sm" data-quick-att="${c.id}" onclick="classQuick('${c.id}','attendance')">Take attendance</button></div>`;
const tca=t.querySelector('.tca');if(tca)tca.insertAdjacentHTML('beforebegin',strip);
t.querySelectorAll('.tca button').forEach(b=>{const tt=b.title;let n=0,k='';if(tt=='Assignments')n=needGrade(c);else if(tt=='Grade Book'){n=draftsOf(c);k='warn'}else if(tt=='Attendance'&&sd.ok&&!done){n='!';k='warn'}if(n){b.classList.add('hasb');b.insertAdjacentHTML('beforeend',bub(n,k))}})});
if(pg=='att'){const c=C(),h=document.querySelector('main h2');if(c&&h&&!document.querySelector('.atdn')){const s2=schoolDay(dt),done=attDone(c,dt),k=attKey(c,dt);
h.insertAdjacentHTML('afterend',done?`<div class="atdn ok">${ic('check',18,'#2e7d32')}<span><b>Attendance done</b> for ${dLong(dt)} at ${new Date(done).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}.</span><button class="btn s sm" onclick="attMark(false)">Undo</button></div>`:!s2.ok?`<div class="atdn off">${ic('cal',18,'#777')}<span>${s2.why}. You can still record attendance if needed.</span></div>`:`<div class="atdn warn">${ic('clock',18,'#8d6e00')}<span><b>Attendance for ${dLong(dt)} is not marked done.</b> Check each student, then mark it done.</span><button class="btn" onclick="attMark(true)">Mark attendance done</button></div>`)}}};

/* ===== 1.23.14.1: seating chart for several classes at once ===== */
let SEATMC=null;const SGC=['#1d5fd6','#111418','#0f9d58','#f4511e','#8e24aa','#00897b','#e53935','#3949ab'];
function sgIds(){const c=C();let ids=(SEATMC||[]).filter(id=>clsOf(id));if(c&&!ids.includes(c.id))ids.unshift(c.id);return ids.length?ids:c?[c.id]:[]}
function sgEntries(){const ids=sgIds(),multi=ids.length>1,o=[];ids.forEach(id=>{const c=clsOf(id);c.stu.filter(sid=>!isDrop(c,sid)).forEach(sid=>{const s=D.st.find(x=>x.id==sid);if(s)o.push({c,s,sid,v:multi?id+':'+sid:sid})})});return o}
function sgL(){const ids=sgIds();if(ids.length==1)return seatL(clsOf(ids[0]));D.seatG=D.seatG||{};const k=ids.slice().sort().join('+'),L=D.seatG[k]=D.seatG[k]||{r:5,c:6,m:{}},ok=new Set(sgEntries().map(e=>e.v)),seen=new Set();Object.keys(L.m).forEach(x=>{const[r,q]=x.split('-').map(Number),v=L.m[x];if(!ok.has(v)||seen.has(v)||r>=L.r||q>=L.c)delete L.m[x];else seen.add(v)});return L}
const sgRes=v=>{v=String(v);if(v.includes(':')){const[cid,sid]=v.split(':');return{c:clsOf(cid),sid}}return{c:clsOf(sgIds()[0]),sid:v}};
function sgSt(c,sid){const k=c.id+'|'+dt;D.att[k]=D.att[k]||{};const v=D.att[k][sid]=D.att[k][sid]||{};if(!v.s)v.s='P';return v}
seatCyc=function(v){const r=sgRes(v);if(!r.c)return;const x=sgSt(r.c,r.sid);x.s=ATC[(ATC.indexOf(x.s)+1)%4];save();R()};
seatMove=function(src,k){const L=sgL();if(src[0]=='d'&&src.slice(1)==k)return;SEAT_UNDO.delete(seatUndoKey());if(src[0]=='u'){const v=src.slice(1);Object.keys(L.m).forEach(x=>{if(L.m[x]==v)delete L.m[x]});L.m[k]=v}else{const j=src.slice(1);if(j==k)return;const a=L.m[j],b=L.m[k];if(b)L.m[j]=b;else delete L.m[j];if(a)L.m[k]=a}save()};
seatClick=function(k){const v=sgL().m[k];if(SEM=='att'){if(v)seatCyc(v);return}if(!SSEL){if(v){SSEL='d'+k;R()}return}seatMove(SSEL,k);SSEL=null;R()};
seatUn=function(v){if(SEM=='att')return seatCyc(v);SSEL=SSEL=='u'+v?null:'u'+v;R()};
seatDim=function(w,val){const L=sgL(),size=Math.max(1,Math.min(12,parseInt(val)||1));if(size!=L[w])SEAT_UNDO.delete(seatUndoKey());L[w]=size;sgL();save();R()};
const SEAT_ORDERS={az:'A–Z',za:'Z–A',random:'Randomize'};
const SEAT_UNDO=new Map();
const seatUndoKey=()=>sgIds().slice().sort().join('+');
function seatUndo(){
  if(!U||U.role!='t'||pg!='att'||ATV!='seat'||SEM!='edit')return;
  const key=seatUndoKey(),previous=SEAT_UNDO.get(key);
  if(!previous)return;
  Object.assign(sgL(),previous);
  sgL();
  SEAT_UNDO.delete(key);
  SSEL=null;save();R();pop('Previous seating layout restored');
}
seatAuto=function(order='az'){
  if(!U||U.role!='t'||pg!='att'||ATV!='seat'||SEM!='edit'||!Object.prototype.hasOwnProperty.call(SEAT_ORDERS,order))return;
  const entries=sgEntries();
  if(!entries.length)return;
  const layout=sgL();
  SEAT_UNDO.set(seatUndoKey(),{r:layout.r,c:layout.c,m:Object.assign({},layout.m)});
  if(order=='random'){
    for(let i=entries.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [entries[i],entries[j]]=[entries[j],entries[i]];
    }
  }else{
    const last=s=>s.name.trim().split(/\s+/).pop(),direction=order=='za'?-1:1;
    entries.sort((a,b)=>direction*(last(a.s).localeCompare(last(b.s))||a.s.name.localeCompare(b.s.name)));
  }
  layout.r=Math.max(layout.r,Math.ceil(entries.length/layout.c));
  layout.m={};
  entries.forEach((entry,i)=>layout.m[Math.floor(i/layout.c)+'-'+i%layout.c]=entry.v);
  SSEL=null;
  save();R();
  const select=$('.seat-autofill');
  if(select){cdd(select.parentNode);select._b?.focus({preventScroll:true})}
  pop(order=='random'?'Seats randomized':'Seats filled '+SEAT_ORDERS[order]);
};
seatClear=function(){cfm('Clear every seat in this seating chart?','SEAT_UNDO.delete(seatUndoKey());sgL().m={};SSEL=null;save();R()')};
function sgAll(k){sgEntries().forEach(e=>{sgSt(e.c,e.sid).s=k});save();R()}
function sgTog(id,on){let ids=sgIds();if(on){if(!ids.includes(id))ids.push(id)}else ids=ids.filter(x=>x!=id);if(!ids.length)ids=[C().id];SEATMC=ids;if(!ids.includes(C().id))cid=ids[0];SSEL=null;R()}
function sgDone(){const ids=sgIds();D.attDone=D.attDone||{};ids.forEach(id=>{const c=clsOf(id);c.stu.filter(s=>!isDrop(c,s)).forEach(sid=>sgSt(c,sid));D.attDone[id+'|'+dt]=Date.now()});save();R();pop('Attendance marked done for '+ids.length+' class'+(ids.length>1?'es':''))}
seatH=function(tg){const c=C();if(!c)return noC();const ids=sgIds(),multi=ids.length>1,L=sgL(),es=sgEntries(),ed=SEM=='edit',ix=id=>D.classes.findIndex(x=>x.id==id),byV={};es.forEach(e=>byV[e.v]=e);
const st=e=>sgSt(e.c,e.sid).s,seated=new Set(Object.values(L.m)),un=es.filter(e=>!seated.has(e.v)),n=k=>es.filter(e=>st(e)==k).length,dot=e=>multi?`<i class="sgdot" style="background:${SGC[ix(e.c.id)%SGC.length]}" title="${esc(e.c.name)}"></i>`:'',allDone=ids.every(id=>attDone(clsOf(id),dt));let g='';
for(let r=0;r<L.r;r++)for(let q=0;q<L.c;q++){const k=r+'-'+q,e=byV[L.m[k]],dd=`ondragover="event.preventDefault()" ondrop="seatDrop(event,'${k}')" onclick="seatClick('${k}')"`;
g+=e?`<div class="desk s-${st(e)}${SSEL=='d'+k?' pk':''}" ${ed?`draggable="true" ondragstart="seatDrag(event,'d${k}')"`:''} ${dd} title="${esc(e.s.name)}${multi?' · '+esc(e.c.name):''}">${dot(e)}<span class="av">${esc(ini(e.s.name))}</span><span class="dnm">${esc(e.s.name)}</span>${ed?'':`<span class="dst">${ATN[st(e)]}</span>`}</div>`:`<div class="desk emp" ${dd}>${ed?'<span class="mt">Empty</span>':''}</div>`}
const pick=`<div class="sgpick"><span class="mt">Classes on this chart:</span>${D.classes.map((k,i)=>`<label class="sgch${ids.includes(k.id)?' on':''}"><input type="checkbox" ${ids.includes(k.id)?'checked':''} onchange="sgTog('${k.id}',this.checked)"><i class="sgdot" style="background:${SGC[i%SGC.length]}"></i>${esc(k.per)} · ${esc(k.name)}</label>`).join('')}</div>`;
return`<h2>Attendance</h2>${tg}${pick}<div class="tbar"><input type="date" value="${dt}" onchange="dt=this.value||today;R()"><button class="btn s sm" onclick="dt=dAdd(dt,-1);R()">‹ Prev day</button><button class="btn s sm" onclick="dt=dAdd(dt,1);R()">Next day ›</button><button class="btn sv" onclick="saveAsk()">Save</button>${allDone?`<span class="fch f-T">Attendance done</span>`:`<button class="btn" onclick="sgDone()">Mark attendance done${multi?' ('+ids.length+' classes)':''}</button>`}<span class="sp"></span><div class="tabs2"><button class="${ed?'':'on'}" onclick="SEM='att';SSEL=null;R()">Take Attendance</button><button class="${ed?'on':''}" onclick="SEM='edit';SSEL=null;R()">Arrange Seats</button></div></div>
<div class="box"><div class="bh">${multi?ids.map(id=>esc(clsOf(id).per)+' – '+esc(clsOf(id).name)).join(' + '):esc(c.per)+' – '+esc(c.name)} <span class="mt">${fd(dt)} · ${es.length} students · Present ${n('P')} · Absent ${n('A')} · Tardy ${n('T')} · Out ${n('O')}</span></div>
${ed?`<div class="tbar pad">Rows <input type="number" min="1" max="12" value="${L.r}" style="width:70px" onchange="seatDim('r',this.value)"> Columns <input type="number" min="1" max="12" value="${L.c}" style="width:70px" onchange="seatDim('c',this.value)"><select class="seat-autofill" aria-label="Auto-fill seats" onchange="seatAuto(this.value)" ${es.length?'':'disabled'}><option value="" disabled selected>Auto-fill seats</option>${Object.entries(SEAT_ORDERS).map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select><button class="btn s sm" onclick="seatUndo()" ${SEAT_UNDO.has(seatUndoKey())?'':'disabled'}>Undo</button><button class="btn s sm" onclick="seatClear()">Clear chart</button><span class="mt">Drag a student onto a desk, or tap a student then a desk.${multi?' This layout is saved for this combination of classes.':''}</span></div>`:`<div class="tbar pad"><span>Set all:</span>${ATC.map(k=>`<button class="btn sm atb-${k}" onclick="sgAll('${k}')">${ATN[k]}</button>`).join('')}<span class="mt">Tap a desk to cycle Present → Absent → Tardy → Out.${multi?' Each student is saved in their own class.':''}</span></div>`}
<div class="front">Front of room</div><div class="seatg" style="grid-template-columns:repeat(${L.c},minmax(0,1fr))">${g}</div>
${un.length?`<div class="bh2">${seated.size?'Not seated':'No seats assigned yet. Use Arrange Seats or Auto-fill seats.'} (${un.length})</div><div class="uns">${un.map(e=>`<span class="uchip s-${st(e)}${SSEL=='u'+e.v?' pk':''}" draggable="true" ondragstart="seatDrag(event,'u${e.v}')" onclick="seatUn('${e.v}')">${dot(e)}${esc(e.s.name)}${ed?'':' · '+ATN[st(e)]}</span>`).join('')}</div>`:''}</div>`};

/* ===== 1.23.15.1: Restricted mode (view only until the class's semester starts; seating chart stays editable) ===== */
function rmAuto(c){try{return utcOf(today)<utcOf(semOf(classSem(c)).s)}catch(e){return false}}
function rsOn(c){if(!c)return false;const m=c.rmode||'auto';return m=='on'||m=='auto'&&rmAuto(c)}
function rmWhy(c){const sm=classSem(c);let s='';try{s=fdt2(utcOf(semOf(sm).s)+43200000)}catch(e){}return (c.rmode=='on'?'Restricted mode is on':'Restricted mode until '+sm+' starts'+(s?' ('+s+')':''))+'. You can look at everything, but grades, assignments and attendance can’t be changed. The seating chart can still be arranged.'}
function rmG(c){c=c||C();if(!rsOn(c))return false;if(!rmG.t||Date.now()-rmG.t>2500){rmG.t=Date.now();roadblock(esc(c.name)+' is in Restricted mode. '+rmWhy(c))}return true}
function rmTog(id,on){const c=clsOf(id);if(!c)return;c.rmode=on==rmAuto(c)?'auto':on?'on':'off';save();R();pop('Restricted mode '+(on?'on':'off')+' for '+c.name)}
function rmAutoSet(id){const c=clsOf(id);if(c){c.rmode='auto';save();R()}}
['setAt','setAc','setAll','setLu','setEx','attMark'].forEach(f=>{const o=window[f];if(typeof o=='function')window[f]=function(){if(rmG(arguments[f=='setAll'||f=='attMark'?1:2]))return;return o.apply(this,arguments)}});
{const _w=wv;wv=function(c){if(rmG(c))return;return _w.apply(this,arguments)}}
{const _o=openA;openA=function(){if(rmG())return;return _o.apply(this,arguments)}}
{const _c=seatCyc;seatCyc=function(v){const r=sgRes(v);if(rmG(r.c))return;return _c.apply(this,arguments)}}
{const _a=sgAll;sgAll=function(){const b=sgIds().map(clsOf).find(rsOn);if(b)return rmG(b);return _a.apply(this,arguments)}}
{const _d=sgDone;sgDone=function(){const b=sgIds().map(clsOf).find(rsOn);if(b)return rmG(b);return _d.apply(this,arguments)}}
{const _n=notes;notes=function(){const r=_n.apply(this,arguments)||[];return U&&U.role=='t'?r.filter(x=>!D.classes.some(c=>rsOn(c)&&x=='Attendance not marked done today: '+esc(c.name))):r}}
const _R123151=R;R=function(){if(U&&U.role=='t'&&!PREV&&pg=='att'&&ATV=='seat'&&SEM!='edit'&&sgIds().map(clsOf).some(rsOn))SEM='edit';_R123151();if(!U||U.role!='t'||PREV)return;const sd=schoolDay();
const na=[...document.querySelectorAll('nav a')].find(x=>(x.getAttribute('onclick')||'').includes("pg='att'"));if(na){const b=na.querySelector('.bub'),n=sd.ok?D.classes.filter(c=>!attDone(c)&&!rsOn(c)).length:0;if(b)b.remove();if(n)na.insertAdjacentHTML('beforeend',bub(n,'warn'))}
if(pg=='cc')document.querySelectorAll('.tc').forEach((t,i)=>{const c=D.classes[i];if(!c||t.querySelector('.rmr'))return;const on=rsOn(c),m=c.rmode||'auto';
if(on){const s=t.querySelector('.tca2');if(s)s.outerHTML=`<div class="tca2 rm">${ic('gear',16,'#1d5fd6')}<span>Restricted mode · view only</span></div>`;t.querySelectorAll('.tca button[title=Attendance] .bub').forEach(b=>b.remove());t.classList.add('rmc')}
t.insertAdjacentHTML('beforeend',`<div class="tcl rmr${on?' on':''}"><label class="swl"><input type="checkbox" class="sw" ${on?'checked':''} onchange="rmTog('${c.id}',this.checked)"><span><b>Restricted mode</b><br><small>${m=='auto'?(on?'Auto · until '+classSem(c)+' starts':'Auto · turns on before a semester starts'):'Set manually · <a class="lk" onclick="event.preventDefault();event.stopPropagation();rmAutoSet(\''+c.id+'\')">Use automatic</a>'}</small></span></label></div>`)});
if(['gb','asg','att','tad'].includes(pg)){const c=C(),h=document.querySelector('main h2');if(!c||!h||document.querySelector('.rmb'))return;const bad=pg=='att'&&ATV=='seat'?sgIds().map(clsOf).filter(rsOn):rsOn(c)?[c]:[];if(!bad.length)return;
document.querySelectorAll('.atdn').forEach(e=>e.remove());h.insertAdjacentHTML('afterend',`<div class="rmb">${ic('gear',18,'#1d5fd6')}<span><b>${bad.map(x=>esc(x.name)).join(', ')}: Restricted mode.</b> ${rmWhy(bad[0])}</span><button class="btn s sm" onclick="${bad.map(x=>`rmTog('${x.id}',false)`).join(';')}">Turn off</button></div>`);
const mn=document.querySelector('main');mn.classList.add('rmro');if(pg=='att'&&ATV=='seat')mn.querySelectorAll('.tabs2 button')[0]?.setAttribute('disabled','');else mn.querySelectorAll('td.c0 input,.att input,.att select,.att button,.atb-P,.atb-A,.atb-T,.atb-O').forEach(e=>{e.readOnly=true;if(e.tagName!='INPUT')e.disabled=true;(e.closest('td')||e).classList.add('lkd')})}};

/* Grade Book viewport and attendance drawer */
const GB_POSITIONS=new Map();
function gbSyncHeader(){
  const table=$('.gb-grid table'),head=table?.tHead;
  if(!head)return;
  const top=$('.top.hdr')?.getBoundingClientRect().bottom||0;
  const bounds=table.getBoundingClientRect();
  const shift=Math.max(0,Math.min(top-bounds.top,bounds.height-head.offsetHeight));
  head.style.transform=shift?`translateY(${shift}px)`:'';
}
let GB_HEADER_FRAME=0;
function gbQueueHeader(){
  if(!GB_HEADER_FRAME)GB_HEADER_FRAME=requestAnimationFrame(()=>{
    GB_HEADER_FRAME=0;
    gbSyncHeader();
  });
}
window.addEventListener('scroll',gbQueueHeader,{passive:true});
window.addEventListener('resize',gbQueueHeader);
function gbRevealScore(cell){
  const grid=cell.closest('.gb-grid');
  if(!grid)return;
  const bounds=cell.getBoundingClientRect(),viewport=grid.getBoundingClientRect(),head=grid.querySelector('thead');
  const left=cell.parentNode.querySelector('.gb-pinned').getBoundingClientRect().right;
  if(bounds.left<left)grid.scrollLeft+=bounds.left-left;
  else if(bounds.right>viewport.right)grid.scrollLeft+=bounds.right-viewport.right;
  gbSyncHeader();
  const top=head.getBoundingClientRect().bottom;
  if(bounds.top<top)window.scrollBy(0,bounds.top-top);
  else if(bounds.bottom>innerHeight)window.scrollBy(0,bounds.bottom-innerHeight);
}
const renderBeforeGradeBook=R;
R=function(){
  const oldGrid=$('.gb-grid');
  if(oldGrid)GB_POSITIONS.set(oldGrid.dataset.gridKey,{x:oldGrid.scrollLeft,y:window.pageYOffset});
  renderBeforeGradeBook();
  const grid=$('.gb-grid'),position=grid&&GB_POSITIONS.get(grid.dataset.gridKey);
  if(position){
    grid.scrollLeft=position.x;
    hsync();
    window.scrollTo(0,position.y);
  }
  if(grid)gbSyncHeader();
  const drawer=$('#dr');
  if(!drawer?.classList.contains('open')||!drawer.querySelector('.gb-attendance'))return;
  const scope=drawer.querySelector('.gb-attendance').dataset;
  if(scope.page!=pg||!clsOf(scope.classId)||(pg=='gb'&&scope.classId!=C()?.id)){closeDr();return}
  gbAttendanceOpen(true,scope.classId);
};
const drawBeforeGradeBook=fgDraw;
fgDraw=function(){
  const scroll=[...document.querySelectorAll('#md .fgc')].map(pane=>pane.scrollTop);
  drawBeforeGradeBook();
  document.querySelectorAll('#md .fgc').forEach((pane,i)=>{
    pane.scrollTop=scroll[i]||0;
    const item=pane.querySelector('.fgi.on');
    if(!item)return;
    const bounds=pane.getBoundingClientRect(),row=item.getBoundingClientRect();
    if(row.top<bounds.top)pane.scrollTop+=row.top-bounds.top;
    else if(row.bottom>bounds.bottom)pane.scrollTop+=row.bottom-bounds.bottom;
  });
};
const GB_ATTENDANCE={P:'Present',A:'Absent',T:'Tardy',O:'Early release'};
function gbAttendancePick(date){if(!date)return;dt=date;R()}
function gbAttendanceClass(){return clsOf($('#dr .gb-attendance')?.dataset.classId)}
function gbAttendanceClose(){
  const c=gbAttendanceClass();
  closeDr();
  const trigger=pg=='gb'?$('#gb-attendance'):[...document.querySelectorAll('[data-quick-att]')].find(b=>b.dataset.quickAtt==c?.id);
  trigger?.focus({preventScroll:true});
}
function gbAttendancePage(){
  const c=gbAttendanceClass();if(!c)return;
  closeDr();cid=c.id;pg='att';ATV=rsOn(c)?'seat':'list';R();
}
function gbAttendanceOpen(refresh=false,classId=C()?.id){
  const c=clsOf(classId);
  if(!c||!U||U.role!='t'||!['gb','cls','cc'].includes(pg))return;
  const drawer=$('#dr'),scroll=refresh?drawer.scrollTop:0,focused=refresh?document.activeElement?.dataset.attControl:null;
  const records=D.att[attKey(c,dt)]||{},done=attDone(c,dt),readonly=rsOn(c),disabled=readonly?' disabled':'';
  const students=stu(c).filter(s=>!isDrop(c,s.id));
  const rows=students.map(s=>{
    const v=records[s.id]||{};
    const status=Object.entries(GB_ATTENDANCE).map(([key,label])=>`<button type="button" class="btn s sm" aria-label="${esc(s.name+' · '+label)}" aria-pressed="${v.s==key}" data-att-control="${esc(s.id+'-'+key)}" onclick="setAt('${s.id}','${key}',gbAttendanceClass())"${disabled}>${label}</button>`).join('');
    return `<div class="gb-att-row"><b>${esc(s.name)}</b><div class="gb-att-status" role="group" aria-label="${esc(s.name+' attendance')}">${status}</div>
<label class="mt">Comment<input aria-label="${esc(s.name+' attendance comment')}" value="${esc(v.c||'')}" onchange="setAc('${s.id}',this.value,gbAttendanceClass())"${disabled}></label>
${['A','T'].includes(v.s)?`<label class="mt">Excuse status <select data-att-control="${esc(s.id+'-excuse')}" onchange="setEx('${s.id}',this.value,gbAttendanceClass())"${disabled}><option value="">Automatic</option><option value="E" ${v.ex=='E'?'selected':''}>Excused</option><option value="N" ${v.ex=='N'?'selected':''}>Unexcused</option></select></label>`:''}</div>`;
  }).join('');
  dr(`<section class="gb-attendance" data-class-id="${esc(c.id)}" data-page="${pg}" role="dialog" aria-labelledby="gb-att-title">
<div class="svh"><span class="aic">${ic('check',16,'#3f74d6')}</span><div class="f1"><h3 id="gb-att-title">Attendance</h3><div class="mt">${esc(c.name)}</div></div><button class="xb" type="button" onclick="gbAttendanceClose()" aria-label="Close attendance">✕</button></div>
<div class="gb-drawer-body"><div class="bar"><button class="btn s sm" data-att-control="previous" aria-label="Previous attendance day" onclick="gbAttendancePick(dAdd(dt,-1))">‹</button><input type="date" aria-label="Attendance date" data-att-control="date" value="${esc(dt)}" onchange="gbAttendancePick(this.value)"><button class="btn s sm" data-att-control="next" aria-label="Next attendance day" onclick="gbAttendancePick(dAdd(dt,1))">›</button></div>
${readonly?'<div class="ne">Restricted mode · view only</div>':''}
<div class="bar"><button class="btn s" onclick="setAll('P',gbAttendanceClass())"${disabled||(!students.length?' disabled':'')}>Set all present</button><button class="btn" data-att-control="complete" onclick="attMark(${!done},gbAttendanceClass())"${disabled||(!students.length?' disabled':'')}>${done?'Reopen attendance':'Mark attendance done'}</button><button class="btn s" onclick="gbAttendancePage()">Open Attendance</button></div>
<div class="box">${rows||'<div class="ne">No active students in this class.</div>'}</div></div></section>`);
  drawer.scrollTop=scroll;
  const target=focused?[...drawer.querySelectorAll('[data-att-control]')].find(e=>e.dataset.attControl==focused):null;
  (target||(!refresh?drawer.querySelector('.xb'):null))?.focus({preventScroll:true});
}
