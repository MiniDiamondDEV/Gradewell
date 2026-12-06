const API = 'https://classroom.googleapis.com/v1/';
const DEF_GW = 'https://minidiamonddev.github.io/Gradewell/';
const $ = id => document.getElementById(id);
const status = t => { $('st').textContent = t; };

function getToken(interactive) {
  return new Promise((ok, no) => chrome.identity.getAuthToken({ interactive }, t => {
    if (chrome.runtime.lastError || !t) no(new Error((chrome.runtime.lastError && chrome.runtime.lastError.message) || 'Sign-in failed'));
    else ok(t);
  }));
}

async function api(path, token) {
  const out = []; let page = '';
  do {
    const url = API + path + (path.includes('?') ? '&' : '?') + 'pageSize=100' + (page ? '&pageToken=' + encodeURIComponent(page) : '');
    const r = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
    if (!r.ok) throw new Error('Google Classroom error ' + r.status + ': ' + (await r.text()).slice(0, 200));
    const j = await r.json();
    const key = Object.keys(j).find(k => Array.isArray(j[k]));
    if (key) out.push(...j[key]);
    page = j.nextPageToken || '';
  } while (page);
  return out;
}

const iso = d => d ? d.year + '-' + String(d.month).padStart(2, '0') + '-' + String(d.day).padStart(2, '0') : '';

// Turns one Classroom submission into Gradewell score text: number + flags (L late, T turned in, M missing).
function cell(sub, work) {
  const g = sub.assignedGrade != null ? sub.assignedGrade : sub.draftGrade;
  const turned = sub.state === 'TURNED_IN' || sub.state === 'RETURNED';
  const due = work.dueDate ? new Date(Date.UTC(work.dueDate.year, work.dueDate.month - 1, work.dueDate.day, 23, 59)) : null;
  let v = g != null ? String(g) : '';
  if (sub.late) v += 'L';
  if (turned) v += 'T';
  else if (g == null && due && due < new Date()) v = (sub.late ? 'L' : '') + 'M';
  return v;
}

async function buildPayload(courseId, courseName) {
  const t = await getToken(false);
  status('Reading assignments, students and submissions…');
  const [work, students, subs] = await Promise.all([
    api('courses/' + courseId + '/courseWork', t),
    api('courses/' + courseId + '/students', t),
    api('courses/' + courseId + '/courseWork/-/studentSubmissions', t)
  ]);
  const byWork = {}; work.forEach(w => { byWork[w.id] = w; });
  const assignments = work.map(w => ({ key: 'gc:' + w.id, title: w.title || 'Untitled', pts: w.maxPoints || 0, due: iso(w.dueDate), link: w.alternateLink || '', desc: w.description || '' }));
  const rows = {};
  students.forEach(s => { rows[s.userId] = { name: (s.profile && s.profile.name && s.profile.name.fullName) || 'Student', email: (s.profile && s.profile.emailAddress) || '', scores: {} }; });
  subs.forEach(s => {
    const w = byWork[s.courseWorkId], r = rows[s.userId];
    if (!w || !r) return;
    const v = cell(s, w);
    if (v) r.scores['gc:' + w.id] = v;
  });
  return { course: courseName, assignments, rows: Object.values(rows) };
}

async function loadCourses() {
  const t = await getToken(true);
  status('Loading your courses…');
  const cs = await api('courses?teacherId=me&courseStates=ACTIVE', t);
  $('course').innerHTML = cs.map(c => '<option value="' + c.id + '">' + c.name.replace(/[<&"]/g, '') + (c.section ? ' – ' + c.section.replace(/[<&"]/g, '') : '') + '</option>').join('');
  $('out').classList.add('hid'); $('in').classList.remove('hid');
  status(cs.length ? cs.length + ' course(s) found.' : 'No active courses where you are a teacher.');
}

async function send() {
  const sel = $('course'), id = sel.value;
  if (!id) return;
  const p = await buildPayload(id, sel.options[sel.selectedIndex].text);
  const gw = ($('gw').value || DEF_GW).trim();
  chrome.storage.local.set({ gw });
  const tabs = await chrome.tabs.query({ url: gw.replace(/\/?$/, '/') + '*' });
  if (!tabs.length) { await chrome.tabs.create({ url: gw }); status('Gradewell opened in a new tab. Log in as a teacher, then press Send again.'); return; }
  const tab = tabs[0];
  chrome.tabs.update(tab.id, { active: true });
  chrome.tabs.sendMessage(tab.id, { type: 'GW_IMPORT', data: p }, r => {
    if (chrome.runtime.lastError) status('Could not reach Gradewell. Reload the Gradewell tab and try again.');
    else status((r && r.msg) || (r && r.ok ? 'Sent.' : 'Not sent.'));
  });
}

async function csv() {
  const sel = $('course'), p = await buildPayload(sel.value, sel.options[sel.selectedIndex].text);
  const q = x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
  const lines = [['Name', 'Email Address'].concat(p.assignments.map(a => a.title)), ['Points', ''].concat(p.assignments.map(a => a.pts))]
    .concat(p.rows.map(r => [r.name, r.email].concat(p.assignments.map(a => r.scores[a.key] || ''))));
  const url = URL.createObjectURL(new Blob([lines.map(l => l.map(q).join(',')).join('\n')], { type: 'text/csv' }));
  const a = document.createElement('a'); a.href = url; a.download = p.course.replace(/\W+/g, '_') + '.csv'; a.click();
  status('CSV downloaded. Import it on Gradewell’s SIS Sync page.');
}

const run = f => () => f().catch(e => status(e.message || String(e)));
$('signin').onclick = run(loadCourses);
$('send').onclick = run(send);
$('csv').onclick = run(csv);
$('signout').onclick = run(async () => {
  const t = await getToken(false).catch(() => null);
  if (t) { await new Promise(r => chrome.identity.removeCachedAuthToken({ token: t }, r)); fetch('https://accounts.google.com/o/oauth2/revoke?token=' + t); }
  $('in').classList.add('hid'); $('out').classList.remove('hid'); status('Signed out.');
});
chrome.storage.local.get('gw', v => { $('gw').value = v.gw || DEF_GW; });
getToken(false).then(() => loadCourses()).catch(() => {});
