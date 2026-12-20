const MEM = { getItem: () => null, setItem: () => {
}, removeItem: () => {
} };
const K = "fanIC3", $ = (s) => document.querySelector(s), esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let D, U = null, pg = "cc", cid = null, sel = null, gt = "g", lr = "t", err = "", T, dirty = false, warned = false, DR = null;
const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), uid = () => Math.random().toString(36).slice(2, 8);
let dt = today;
const fd = (d) => d ? d.slice(5, 7) + "/" + d.slice(8) + "/" + d.slice(0, 4) : "—";
const PER = { sem: [["S1", "18 Week Progress"], ["S2", "18 Week Progress"]], qtr: [["Q1", "9 Week Progress"], ["Q2", "9 Week Progress"], ["Q3", "9 Week Progress"], ["Q4", "9 Week Progress"]], tri: [["T1", "12 Week Progress"], ["T2", "12 Week Progress"], ["T3", "12 Week Progress"]], term: [["Term 1", "Term Progress"], ["Term 2", "Term Progress"], ["Term 3", "Term Progress"], ["Term 4", "Term Progress"]] };
const PD = { S1: "08/05/2026 - 12/18/2026", S2: "01/05/2027 - 05/28/2027", Q1: "08/05/2026 - 10/09/2026", Q2: "10/12/2026 - 12/18/2026", Q3: "01/05/2027 - 03/12/2027", Q4: "03/15/2027 - 05/28/2027", T1: "08/05/2026 - 11/20/2026", T2: "11/23/2026 - 03/05/2027", T3: "03/08/2027 - 05/28/2027", "Term 1": "08/05/2026 - 10/09/2026", "Term 2": "10/12/2026 - 12/18/2026", "Term 3": "01/05/2027 - 03/12/2027", "Term 4": "03/15/2027 - 05/28/2027" };
const MODES = { sem: "Semester mode", qtr: "Quarters", tri: "Trimesters", term: "Terms mode" };
const per = () => PER[D.mode], tm0 = (a) => per().some((p) => p[0] == a.term) ? a.term : per()[0][0], closed = () => !!D.closed[T];
function seed() {
  const st = [["Alex Rivera", "alex", "pass1"], ["Bella Chen", "bella", "pass2"], ["Carlos Diaz", "carlos", "pass3"], ["Dana Smith", "dana", "pass4"]].map((x) => ({ id: uid(), name: x[0], user: x[1], pass: x[2] }));
  const mk = (name, per2, cats, as) => {
    const c = { id: uid(), name, per: per2, cats, show: true, preset: "classic", as: [], sc: {}, stu: st.map((s) => s.id) };
    as.forEach((a, i) => {
      const o = { id: uid(), name: a[0], cat: cats[a[1]].id, pts: a[2], due: a[3], start: a[3], mult: a[4] == null ? 1 : a[4], cm: "", term: "S1" };
      c.as.push(o);
      st.forEach((s, j) => {
        (c.sc[s.id] = c.sc[s.id] || {})[o.id] = (i + j) % 7 == 3 ? "M" : (i + j) % 9 == 5 ? "X" : String(Math.round(a[2] * (0.55 + (i * 7 + j * 3) % 5 / 11)));
      });
    });
    return c;
  };
  const c1 = [{ id: uid(), name: "Formative", weight: 40, mult: 1 }, { id: uid(), name: "Summative", weight: 60, mult: 1 }], c2 = [{ id: uid(), name: "Homework", weight: 0, mult: 1 }, { id: uid(), name: "Tests", weight: 0, mult: 2 }];
  return { t: { u: "teacher", p: "teacher123", name: "Ms. Johnson" }, mode: "sem", cur: "S1", closed: {}, st, att: {}, classes: [mk("Integrated Marketing Comm", "Block 2", c1, [["Basics of Marketing", 0, 100, "2026-08-14"], ["Marketing Rules", 0, 100, "2026-08-14"], ["How to Ace This Class?", 0, 100, "2026-08-21", 0], ["Ethics Quiz", 0, 20, "2026-09-04"], ["7 Functions Exam", 1, 100, "2026-08-14"], ["Goods PPT", 1, 50, "2026-08-10"], ["Bonus Poster", 0, 0, "2026-09-10"]]), mk("Algebra II", "Block 4", c2, [["HW 1", 0, 10, "2026-09-01"], ["HW 2", 0, 10, "2026-09-08"], ["Unit 1 Test", 1, 50, "2026-09-15"]])] };
}
function load() {
  try {
    D = JSON.parse(MEM.getItem(K));
    U = JSON.parse(MEM.getItem(K + "u"));
  } catch (e) {
  }
  if (!D) D = seed();
  T = D.cur;
  if (U) pg = U.role == "t" ? "cc" : "td";
}
const svt = () => dirty ? "● Unsaved changes" : "✓ All changes saved";
function save() {
  dirty = true;
  const t = $("#sv");
  if (t) t.textContent = svt();
}
function commit() {
  try {
    MEM.setItem(K, JSON.stringify(D));
  } catch (e) {
  }
  dirty = false;
  const t = $("#sv");
  if (t) t.textContent = svt();
  pop("✓ Saved");
}
function pop(m) {
  $("#pp").innerHTML = `<div class="pp">${m}</div>`;
  clearTimeout(pop.t);
  pop.t = setTimeout(() => $("#pp").innerHTML = "", 1800);
}
function cfm(m, fn) {
  $("#md").innerHTML = `<div class="mb"><div class="mc"><p>${m}</p><button class="btn r" onclick="md();${fn}">Yes</button> <button class="btn s" onclick="md()">Cancel</button></div></div>`;
}
const md = () => $("#md").innerHTML = "";
function P(v) {
  v = String(v || "").toUpperCase();
  const f = v.match(/[A-Z]+/g) || [], n = parseFloat(v.replace(/[A-Z]+/g, " "));
  return { f, n: isNaN(n) ? null : n, z: f.includes("M") || f.includes("CH"), x: f.includes("X") };
}
const kof = (c, a) => c.cats.find((k) => k.id == a.cat) || { mult: 1, weight: 0, name: "?" }, am = (a) => a.mult == null ? 1 : +a.mult, nc = (c, a) => am(a) == 0 || +kof(c, a).mult == 0 && kof(c, a).mult !== "";
function calc(c, sid, t = T, ids) {
  const r = {};
  c.cats.forEach((k) => r[k.id] = { e: 0, p: 0, k });
  c.as.forEach((a) => {
    if (tm(a) != t || ids && !ids.has(a.id)) return;
    const q = P((c.sc[sid] || {})[a.id]), k = r[a.cat];
    if (!k || q.x) return;
    const km = k.k.mult == null ? 1 : +k.k.mult, m = am(a) * km;
    if (!m) return;
    const e = q.z ? 0 : q.n;
    if (e == null) return;
    k.e += e * m;
    k.p += (+a.pts || 0) * m;
  });
  let ws = 0, wt = 0, E = 0, Tp = 0;
  Object.values(r).forEach((k) => {
    E += k.e;
    Tp += k.p;
    k.pct = k.p > 0 ? k.e / k.p * 100 : null;
    if (k.pct != null) {
      ws += k.k.weight * k.pct;
      wt += +k.k.weight;
    }
  });
  return { pct: wt > 0 ? ws / wt : Tp > 0 ? E / Tp * 100 : null, r, E, T: Tp };
}
const L0 = (p) => p == null ? "—" : p >= 93 ? "A" : p >= 90 ? "A-" : p >= 87 ? "B+" : p >= 83 ? "B" : p >= 80 ? "B-" : p >= 77 ? "C+" : p >= 73 ? "C" : p >= 70 ? "C-" : p >= 67 ? "D+" : p >= 63 ? "D" : p >= 60 ? "D-" : "F", RG = (p) => p == null ? "—" : Math.round(p) + "%", F = (p) => p == null ? "—" : "<b>" + Math.round(p) + "%</b>";
const colr = (c, p) => c.preset == "colored" && p != null ? L(p, c) == "F" ? "f" : "p" : "";
function cellCls(c, a, v) {
  const q = P(v);
  if (q.x) return "x";
  if (q.z) return c.preset == "colored" ? "f" : "m";
  return c.preset == "colored" && q.n != null && a.pts > 0 ? q.n / a.pts * 100 < 60 ? "f" : "p" : "";
}
const FN = { M: "Missing", X: "Exempt", L: "Late", T: "Turned In", I: "Incomplete", CH: "Cheated", DR: "Dropped" }, chips = (v) => P(v).f.map((f) => `<span class="ch ${f}">${FN[f] || f}</span>`).join(" ");
const C = () => D.classes.find((c) => c.id == cid) || (U.role == "t" ? D.classes : mine())[0];
const mine = () => U.role == "t" ? D.classes : D.classes.filter((c) => c.stu.includes(U.id));
const csel = () => `<select onchange="cid=this.value;R()">${mine().map((c) => `<option value="${c.id}" ${c.id == C().id ? "selected" : ""}>${esc(c.per)} – ${esc(c.name)}</option>`).join("")}</select>`;
const psel0 = () => `<select onchange="T=this.value;R()">${per().map((p) => `<option value="${p[0]}" ${p[0] == T ? "selected" : ""}>${p[0]}${D.closed[p[0]] ? " (Closed)" : ""}</option>`).join("")}</select>`;
const stu = (c) => c.stu.map((i) => D.st.find((s) => s.id == i)).filter(Boolean);
const aCount = (c, sid) => {
  let a = 0, t = 0;
  Object.keys(D.att).forEach((k) => {
    if (k.split("|")[0] == c.id) {
      const v = D.att[k][sid];
      if (v && v.s == "A") a++;
      if (v && v.s == "T") t++;
    }
  });
  return [a, t];
};
function login() {
  const u = $("#lu").value.trim().toLowerCase(), p = $("#lp").value;
  U = null;
  if (lr == "t") {
    if (u == D.t.u && p == D.t.p) U = { role: "t" };
  } else {
    const s = D.st.find((x) => x.user.toLowerCase() == u && x.pass == p);
    if (s) U = { role: "s", id: s.id };
  }
  if (!U) {
    err = "Invalid username or password.";
    R();
    return;
  }
  err = "";
  cid = null;
  sel = null;
  T = D.cur;
  pg = U.role == "t" ? "cc" : "td";
  try {
    MEM.setItem(K + "u", JSON.stringify(U));
  } catch (e) {
  }
  R();
}
function out(f) {
  if (dirty && !f) {
    cfm("You have unsaved changes. Log out and discard them?", "out(true)");
    return;
  }
  if (dirty) {
    try {
      D = JSON.parse(MEM.getItem(K)) || seed();
    } catch (e) {
      D = seed();
    }
    dirty = false;
  }
  U = null;
  closeDr();
  try {
    MEM.setItem(K + "u", "null");
  } catch (e) {
  }
  R();
}
function dr(h) {
  $("#dr").innerHTML = h;
  $("#dr").classList.add("open");
  $("#bk").classList.add("open");
}
function closeDr() {
  $("#dr").classList.remove("open");
  $("#bk").classList.remove("open");
}
const lab = (t, h) => `<label><b>${t}</b>${h}</label>`;
function openA(id) {
  if (closed()) return pop("Grading period is closed");
  const c = C(), a = id ? c.as.find((x) => x.id == id) : { name: "", cat: c.cats[0].id, start: today, due: today, pts: 100, mult: 1, cm: "" };
  DR = id || null;
  dr(`<div class="dh"><b>${id ? "Edit" : "Add"} Assignment</b><span class="lnk" onclick="closeDr()">✕</span></div>${lab("Name", `<input id="da_n" value="${esc(a.name)}">`)}${lab("Category", `<select id="da_c">${c.cats.map((k) => `<option value="${k.id}" ${k.id == a.cat ? "selected" : ""}>${esc(k.name)}</option>`).join("")}</select>`)}
${lab("Start Date", `<input id="da_s" type="date" value="${a.start || today}">`)}${lab("Due Date", `<input id="da_d" type="date" value="${a.due || today}">`)}${lab("Total Points", `<input id="da_p" type="number" value="${a.pts}">`)}${lab("Multiplier (0 = not counted in grade)", `<input id="da_m" type="number" step="0.1" value="${am(a)}">`)}${lab("Comment (shown to students)", `<textarea id="da_cm" rows="3">${esc(a.cm)}</textarea>`)}
<button class="btn" onclick="saveA()">${id ? "Save Changes" : "Add Assignment"}</button> ${id ? `<button class="btn r" onclick="cfm('Delete this assignment and all its scores?','delA()')">Delete</button>` : ""}
${id ? `<hr><b>Auto-fill scores</b><p><small class="n">Enter a score or flag (e.g. 100, 0, M, X).</small></p><input id="da_f" placeholder="Value"><button class="btn s" onclick="fillA(false)">Fill blanks</button> <button class="btn s" onclick="fillA(true)">Fill all students</button>` : ""}`);
}
function saveA() {
  const c = C(), n = $("#da_n").value.trim();
  if (!n) return pop("Enter a name");
  const o = { name: n, cat: $("#da_c").value, start: $("#da_s").value, due: $("#da_d").value, pts: +$("#da_p").value || 0, mult: $("#da_m").value === "" ? 1 : +$("#da_m").value, cm: $("#da_cm").value, term: T };
  if (DR) Object.assign(c.as.find((a) => a.id == DR), o);
  else c.as.push(Object.assign({ id: uid() }, o));
  save();
  closeDr();
  R();
  pop(DR ? "Assignment updated" : "Assignment added");
}
function delA() {
  const c = C();
  c.as = c.as.filter((a) => a.id != DR);
  save();
  closeDr();
  R();
  pop("Assignment deleted");
}
function fillA(all) {
  const c = C(), v = $("#da_f").value.trim();
  if (!v) return;
  stu(c).forEach((s) => {
    if (all || !String(dv(c, s.id, DR)).trim()) wv(c, s.id, DR, v);
  });
  save();
  R();
  pop("Scores filled");
}
function openS(sid) {
  const c = C(), s = D.st.find((x) => x.id == sid), g = calc(c, sid), at = aCount(c, sid), rows = c.as.filter((a) => tm(a) == T);
  dr(`<div class="dh"><b>${esc(s.name)} – Student View</b><span class="lnk" onclick="closeDr()">✕</span></div><div class="card ${colr(c, g.pct)}"><b>${esc(c.name)} (${T})</b><div class="big">${F(g.pct)} ${L(g.pct)}</div>Absences: ${at[0]} · Tardies: ${at[1]}</div><h3>Assignments</h3>${rows.map((a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v);
    return `<div class="ar" style="cursor:default"><span class="doc"></span><span><b>${esc(a.name)}</b>${nc(c, a) ? "<small>(not included in the grade calculation)</small>" : ""}<small class="n">Due: ${fd(a.due)}</small></span><span class="sc2">${q.n != null ? q.n + "/" + a.pts : ""} ${chips(v)}</span></div>`;
  }).join("") || "None"}<h3 style="margin-top:14px">Attendance</h3>${Object.keys(D.att).filter((k) => k.split("|")[0] == c.id && D.att[k][sid] && D.att[k][sid].s).sort().reverse().map((k) => `<div class="ar" style="cursor:default">${fd(k.split("|")[1])} <b>${{ P: "Present", A: "Absent", T: "Tardy", O: "Out" }[D.att[k][sid].s]}</b> ${esc(D.att[k][sid].c || "")}</div>`).join("") || "No records"}`);
}
function setSc(aid, sid, el) {
  if (closed()) {
    R();
    return;
  }
  const c = C(), a = c.as.find((x) => x.id == aid);
  (c.sc[sid] = c.sc[sid] || {})[aid] = el.value.trim();
  el.parentNode.className = "c0 " + cellCls(c, a, el.value);
  save();
  const g = calc(c, sid);
  $("#p" + sid).textContent = F(g.pct);
  $("#p" + sid).className = colr(c, g.pct);
  $("#l" + sid).textContent = L(g.pct);
  $("#t" + sid).textContent = g.E.toFixed(1) + "/" + g.T;
}
function setAt(sid, s, c = C()) {
  const k = c.id + "|" + dt;
  (D.att[k] = D.att[k] || {})[sid] = Object.assign(D.att[k][sid] || {}, { s });
  save();
  R();
}
function setAc(sid, v, c = C()) {
  const k = c.id + "|" + dt;
  (D.att[k] = D.att[k] || {})[sid] = Object.assign(D.att[k][sid] || {}, { c: v });
  save();
}
function addSt() {
  const n = $("#nn").value.trim(), u = $("#nu").value.trim(), p = $("#np").value;
  if (!n || !u || !p) {
    err = "Fill in name, username and password.";
    R();
    return;
  }
  if (D.st.some((s2) => s2.user.toLowerCase() == u.toLowerCase())) {
    err = "Username already exists.";
    R();
    return;
  }
  err = "";
  const s = { id: uid(), name: n, user: u, pass: p };
  D.st.push(s);
  C().stu.push(s.id);
  save();
  R();
}
function enr() {
  const v = $("#ex").value;
  if (v) C().stu.push(v);
  save();
  R();
}
function unenr(id) {
  const c = C();
  c.stu = c.stu.filter((i) => i != id);
  save();
  R();
}
function stSet(id, f, v) {
  D.st.find((s) => s.id == id)[f] = v;
  save();
}
function cSet(f, v) {
  const c = C();
  if (f == "fa" && finalMode(c) != v) {
    c.finalModes = c.finalModes || {};
    Object.keys(c.post || {}).filter((code) => /^(?:S[12]-)?FINAL$/.test(code)).forEach((code) => {
      if (!c.finalModes[code]) c.finalModes[code] = finalMode(c);
    });
  }
  c[f] = v;
  save();
  if (f != "name" && f != "per") R();
}
function kSet(id, f, v) {
  const k = C().cats.find((x) => x.id == id);
  k[f] = f == "name" ? v : v === "" ? 0 : +v;
  save();
  R();
}
function addK() {
  C().cats.push({ id: uid(), name: "New Category", weight: 0, mult: 1 });
  save();
  R();
}
function delK(id) {
  const c = C();
  if (c.as.some((a) => a.cat == id)) {
    err = "Delete or move that category’s assignments first.";
    R();
    return;
  }
  c.cats = c.cats.filter((k) => k.id != id);
  err = "";
  save();
  R();
}
function addC() {
  const n = $("#cn").value.trim();
  if (!n) return;
  const c = { id: uid(), name: n, per: $("#cp").value || "Block", cats: [{ id: uid(), name: "Formative", weight: 40, mult: 1 }, { id: uid(), name: "Summative", weight: 50, mult: 1 }, { id: uid(), name: "Final", weight: 10, mult: 1 }], maxPts: 100, show: true, preset: "classic", as: [], sc: {}, stu: [] };
  D.classes.push(c);
  cid = c.id;
  save();
  R();
}
function delC() {
  if (D.classes.length < 2) return;
  D.classes = D.classes.filter((c) => c.id != C().id);
  cid = null;
  save();
  R();
}
function setMode(v) {
  D.mode = v;
  D.cur = v === "p4" ? "S1" : per()[0][0];
  T = D.cur;
  D.closed = {};
  save();
  R();
}
function togP(k) {
  D.closed[k] = !D.closed[k];
  save();
  R();
  pop(D.closed[k] ? "Grading period closed" : "Grading period reopened");
}
function openMd(aid) {
  const c = C(), a = c.as.find((x) => x.id == aid), sid = U.id, v = (c.sc[sid] || {})[aid] || "", q = P(v);
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc"><div style="display:flex;justify-content:space-between"><span class="lnk">Curriculum › ${esc(a.name)}</span><span class="lnk" onclick="md()">✕</span></div><h2 style="font-weight:700;margin-top:12px">${esc(a.name)}</h2><small>Due: ${fd(a.due)}</small><div class="sec" style="margin-top:12px"><div class="hh">Section Settings</div><div class="rr"><b>Class:</b><span>${esc(c.name)}</span></div><div class="rr"><b>Category:</b><span>${esc(kof(c, a).name)}</span></div><div class="rr"><b>Due Date:</b><span>${fd(a.due)}</span></div></div>
<div class="sec"><div class="hh">Grading</div>${flagsH(v) ? `<div class="rr"><b>Flags:</b><span>${flagsH(v)}</span></div>` : ""}${nc(c, a) ? '<div class="nb">This assignment is not included in the grade calculation</div>' : ""}${a.cm ? `<div class="rr"><b>Comment:</b><span>${esc(a.cm)}</span></div>` : ""}<div class="hh" style="font-size:11px">${T} ${(per().find((p) => p[0] == tm(a, a.term)) || ["", "Progress"])[1]}</div><div class="rr"><span><b>Score:</b><br>${scTxt(v)}</span><span><b>Total Points:</b><br>${a.pts == 0 ? "Not Set" : a.pts}</span><span></span></div></div><button class="btn w" onclick="md()">Close</button></div></div>`;
}
const PG = {
  cc() {
    return `<h2>Control Center</h2><div class="card">Grading period: <b>${T}</b> (${MODES[D.mode]}) ${closed() ? "· <b>Closed</b>" : ""}</div><div class="g3">${D.classes.map((c) => {
      const ps = stu(c).map((s) => calc(c, s.id).pct).filter((x) => x != null), av = ps.length ? ps.reduce((a, b) => a + b) / ps.length : null;
      return `<div class="card"><h3>${esc(c.per)} – ${esc(c.name)}</h3><div>${c.stu.length} students · ${c.as.filter((a) => tm(a) == T).length} assignments</div><div class="big">${F(av)}</div><small class="n">Class average</small><p><button class="btn" onclick="cid='${c.id}';pg='gb';R()">Grade Book</button> <button class="btn s" onclick="cid='${c.id}';pg='att';R()">Attendance</button></p></div>`;
    }).join("")}</div>`;
  },
  gb() {
    const c = C(), as = c.as.filter((a) => tm(a) == T), cl = closed();
    return `<h2>Grade Book</h2><div class="bar">${csel()}<label>Period ${psel()}</label>${cl ? '<b style="color:#c0392b">CLOSED</b>' : ""}<label>Preset <select onchange="cSet('preset',this.value)"><option value="classic" ${c.preset == "classic" ? "selected" : ""}>Default Classic</option><option value="colored" ${c.preset == "colored" ? "selected" : ""}>Colored</option></select></label><button class="btn" onclick="openA()">+ Add Assignment</button><button class="btn s" onclick="cfm('${cl ? "Reopen" : "Close"} grading period ${T}?','togP(\\'${T}\\')')">${cl ? "Reopen" : "Close"} Period</button><button class="btn sv" onclick="commit()">Save</button></div>
<div class="ov"><table><tr><th>Student</th><th>Posted %</th><th>Grade</th><th>Total Score</th>${as.map((a) => {
      const k = kof(c, a);
      return `<th style="cursor:pointer" onclick="openA('${a.id}')"><span class="lnk">${esc(a.name)}</span><br><small class="n">${esc(k.name)}${c.show && k.weight ? " (" + k.weight + "%)" : ""} ×${am(a)}<br>Due ${fd(a.due)} · ${a.pts} pts${a.pts == 0 ? " (EC)" : ""}${nc(c, a) ? "<br><b>Not counted</b>" : ""}</small></th>`;
    }).join("")}</tr>
${stu(c).map((s) => {
      const g = calc(c, s.id), at = aCount(c, s.id);
      return `<tr><td><span class="hv" onclick="openS('${s.id}')">${esc(s.name)}<div class="pop">Grade: <b>${F(g.pct)} ${L(g.pct)}</b><br>Absences: ${at[0]} · Tardies: ${at[1]}<br><small class="n">Click for full student view</small></div></span></td><td id="p${s.id}" class="${colr(c, g.pct)}">${F(g.pct)}</td><td id="l${s.id}">${L(g.pct)}</td><td id="t${s.id}">${g.E.toFixed(1)}/${g.T}</td>${as.map((a) => {
        const v = (c.sc[s.id] || {})[a.id] || "";
        return `<td class="c0 ${cellCls(c, a, v)}"><input value="${esc(v)}" ${cl ? "readonly" : ""} onchange="setSc('${a.id}','${s.id}',this)"></td>`;
      }).join("")}</tr>`;
    }).join("")}</table></div>
<p><small class="n"><b>Flags</b>: <b>M</b> Missing=0 · <b>X</b> Exempt (excluded) · <b>L</b> Late (e.g. “85 L”) · <b>T</b> Turned in (no effect until scored) · <b>I</b> Incomplete · <b>CH</b> Cheated=0. <b>/0</b> = extra credit. Multiplier 0 = not counted. Hover a student name for a summary; click it for the student view. Press <b>Save</b> to store changes.</small></p>`;
  },
  att() {
    const c = C(), d = D.att[c.id + "|" + dt] || {};
    const n = (k) => stu(c).filter((s) => (d[s.id] || {}).s == k).length;
    return `<h2>Attendance</h2><div class="bar">${csel()}<input type="date" value="${dt}" onchange="dt=this.value;R()"><button class="btn sv" onclick="commit()">Save</button></div><div class="card"><b>${esc(c.per)} – ${esc(c.name)}</b> · Present ${n("P")} · Absent ${n("A")} · Tardy ${n("T")}</div>
<table><tr><th>Student</th><th>P / A / T</th><th>Comments</th></tr>${stu(c).map((s) => {
      const v = d[s.id] || {};
      return `<tr><td>${esc(s.name)}</td><td class="pa">${["P", "A", "T"].map((k) => `<button class="${v.s == k ? "on" : ""}" onclick="setAt('${s.id}','${k}')">${k}</button>`).join("")}</td><td><input value="${esc(v.c)}" style="width:260px" onchange="setAc('${s.id}',this.value)"></td></tr>`;
    }).join("")}</table>`;
  },
  ro() {
    const c = C(), free = D.st.filter((s) => !c.stu.includes(s.id));
    return `<h2>Roster</h2><div class="bar">${csel()}<button class="btn sv" onclick="commit()">Save</button></div>${err ? `<div class="err">${err}</div>` : ""}
<div class="card"><h3>Add new student (creates their login)</h3><div class="bar"><input id="nn" placeholder="Full name"><input id="nu" placeholder="Username"><input id="np" placeholder="Password"><button class="btn" onclick="addSt()">Add &amp; Enroll</button></div>
${free.length ? `<div class="bar"><select id="ex">${free.map((s) => `<option value="${s.id}">${esc(s.name)}  —  ${gNum(calc(c, s.id).pct)}</option>`).join("")}</select><button class="btn s" onclick="enr()">Enroll existing student</button></div>` : ""}</div>
<table><tr><th>Student</th><th>Username</th><th>Password</th><th>Grade</th><th></th></tr>${stu(c).map((s) => `<tr><td><span class="lnk" onclick="pg='gb';openS('${s.id}');R()">${esc(s.name)}</span></td><td><input value="${esc(s.user)}" onchange="stSet('${s.id}','user',this.value)"></td><td><input value="${esc(s.pass)}" onchange="stSet('${s.id}','pass',this.value)"></td><td>${L(calc(c, s.id).pct)}</td><td><button class="btn s" onclick="askUn('${s.id}')">Remove</button></td></tr>`).join("")}</table>`;
  },
  set() {
    const c = C(), tw = c.cats.reduce((a, k) => a + (+k.weight || 0), 0);
    return `<h2>Class Settings</h2><div class="bar">${csel()}<button class="btn sv" onclick="commit()">Save</button></div>${err ? `<div class="err">${err}</div>` : ""}
<div class="card"><h3>Grading Periods</h3><div class="bar"><label>Type <select onchange="setMode(this.value)">${Object.keys(MODES).map((m) => `<option value="${m}" ${m == D.mode ? "selected" : ""}>${MODES[m]}</option>`).join("")}</select></label><label>Current period <select onchange="D.cur=this.value;T=D.cur;save();R()">${(D.mode === "p4" ? [["S1"], ["S2"]] : per()).map((p) => `<option ${p[0] == D.cur ? "selected" : ""}>${p[0]}</option>`).join("")}</select></label></div>
${per().map((p) => `<div class="bar">${p[0]}: <b>${D.closed[p[0]] ? "Closed" : "Open"}</b> <button class="btn s" onclick="cfm('${D.closed[p[0]] ? "Reopen" : "Close"} grading period ${p[0]}?','togP(\\'${p[0]}\\')')">${D.closed[p[0]] ? "Reopen" : "Close"}</button></div>`).join("")}<small class="n">Changing the type resets closed periods. A closed period locks scores and assignments.</small></div>
<div class="card"><h3>Final Average &amp; Progress Weights</h3><div class="bar"><label><b>Final Avg</b> <select onchange="cSet('fa',this.value)"><option value="current" ${(c.fa || "current") == "current" ? "selected" : ""}>Current Average (default)</option><option value="weighted" ${c.fa == "weighted" ? "selected" : ""}>Weighted (recommended for AP / Honors)</option></select></label></div><div class="bar">${per().map((p) => {
      var _a;
      return `<label>${p[0]} <small class="n">${p[1]}</small><br><input type="number" min="0" step="any" value="${(_a = (c.pw || {})[p[0]]) != null ? _a : 100}" style="width:90px" onchange="pwSet('${p[0]}',this.value)"></label>`;
    }).join(" &nbsp; ")}</div><small class="n">Weighted Final Avg uses submitted checkpoint grades when available. Unsubmitted checkpoints use grades through their cutoff. Blank grades and zero weights are skipped.</small></div><div class="card"><h3>Periods: Show &amp; Include</h3>${per().map((p) => `<div class="bar"><b>${p[0]}</b> ${p[1]} &nbsp; <label><input type="checkbox" ${(c.pv || {})[p[0]] === false ? "" : "checked"} onchange="pfSet('${p[0]}','pv',this.checked)"> Show to student</label> &nbsp; <label><input type="checkbox" ${(c.pi || {})[p[0]] === false ? "" : "checked"} onchange="pfSet('${p[0]}','pi',this.checked)"> Include in Weighted Final Avg</label></div>`).join("")}<small class="n">Hidden periods do not appear in the student view. Include controls which periods count in Weighted Final Avg.</small></div><div class="card"><h3>Auto Save</h3><select onchange="asSet(this.value)"><option value="draft" ${asMode() == "draft" ? "selected" : ""}>Save drafts to the cloud automatically (yellow)</option><option value="gb" ${asMode() == "gb" ? "selected" : ""}>Save straight to gradebook</option><option value="off" ${asMode() == "off" ? "selected" : ""}>Keep drafts until I press Save (yellow) — default</option></select><br><small class="n">Yellow cells are draft grades. Drafts are not counted in grades and are not shown to students until you press Save, which saves them to the gradebook.</small></div><div class="card"><h3>Score Rounding</h3><div class="bar"><span>Status: <b>${rdOf(c).on ? "On · " + rdOf(c).dp + " decimal place(s) · " + { nearest: "nearest", up: "round up", down: "round down", half: "nearest 0.5" }[rdOf(c).m] : "Off (default)"}</b></span> <button class="btn" onclick="rdAsk()">Change rounding…</button></div><small class="n">Scores are not rounded unless you turn rounding on. Rounding applies to scores you enter from now on, unless you use Apply to existing scores.</small></div><div class="card"><h3>Semester Dates</h3><div class="bar"><label><b>S1</b> start <input type="date" value="${semOf("S1").s}" onchange="semSet('S1','s',this.value)"></label> <label>end <input type="date" value="${semOf("S1").e}" onchange="semSet('S1','e',this.value)"></label></div><div class="bar"><label><b>S2</b> start <input type="date" value="${semOf("S2").s}" onchange="semSet('S2','s',this.value)"></label> <label>end <input type="date" value="${semOf("S2").e}" onchange="semSet('S2','e',this.value)"></label></div><table class="al" style="width:100%"><thead><tr><th>Progress period</th><th>Ends</th></tr></thead><tbody>${Object.keys(PW).map((k) => `<tr><td>${esc({ "S1-4.5": "4 1/2 Week Progress", "S1-9": "9 Week Progress", "S1-13.5": "13 1/2 Weeks Progress", "S1-18": "18 Week Progress" }[k])}</td><td>${esc((PD[k] || "").split(" - ")[1] || "")}</td></tr>`).join("")}</tbody></table><small class="n">Progress periods adjust automatically from the semester dates, in the same proportions as 4 1/2, 9, 13 1/2 and 18 weeks. Posted grades use these end dates.</small></div><div class="card"><h3>Letter Grade Scale</h3><div class="bar">${["A", "B", "C", "D"].map((k) => `${k} ≥ <input type="number" value="${(c.scale || DSC)[k]}" style="width:70px" onchange="scSet('${k}',this.value)">`).join(" &nbsp; ")} &nbsp; F = below D</div><small class="n">Defaults: A 90 · B 80 · C 71 · D 70 · F 0. Under these defaults D covers 70 to 70.99 because C starts at 71.</small></div>
<div class="card"><h3>Attendance</h3><label><input type="checkbox" ${c.lunch ? "checked" : ""} onchange="cSet('lunch',this.checked)"> Enable Lunch Count on Attendance</label></div>
<div class="card"><h3>Section</h3><div class="bar"><input value="${esc(c.name)}" onchange="cSet('name',this.value)"><input value="${esc(c.per)}" style="width:90px" onchange="cSet('per',this.value)"><label>Default max points <input type="number" value="${c.maxPts || 100}" style="width:90px" onchange="cSet('maxPts',+this.value||100)"></label><label><input type="checkbox" ${c.show ? "checked" : ""} onchange="cSet('show',this.checked)"> Show category weights in the Grade Book (teacher only)</label></div></div>
<div class="card"><h3>Categories, Weights &amp; Multipliers</h3><table><tr><th>Category</th><th>Weight %</th><th>Multiplier</th><th></th></tr>${c.cats.map((k) => `<tr><td><input value="${esc(k.name)}" onchange="kSet('${k.id}','name',this.value)"></td><td><input type="number" value="${k.weight}" style="width:70px" onchange="kSet('${k.id}','weight',this.value)"></td><td><input type="number" step="0.1" value="${k.mult}" style="width:70px" onchange="kSet('${k.id}','mult',this.value)"></td><td><button class="btn s" title="Move up" onclick="mvK('${k.id}',-1)">▲</button> <button class="btn s" title="Move down" onclick="mvK('${k.id}',1)">▼</button> <button class="btn s" onclick="askDelK('${k.id}')">Delete</button></td></tr>`).join("")}</table>
<p><button class="btn" onclick="addK()">Add Category</button> Total weight: <b>${tw}%</b> <small class="n">${tw > 0 ? "(weighted)" : "(0 = points-based)"} · multiplier 0 = not counted</small></p></div>
<div class="card"><h3>Total score in class (${T})</h3>${stu(c).map((s) => {
      const g = calc(c, s.id);
      return `<div>${esc(s.name)}: <b>${g.E.toFixed(1)} / ${g.T}</b> · ${F(g.pct)} (${L(g.pct)})</div>`;
    }).join("") || "No students."}</div>
<div class="card"><h3>New section</h3><div class="bar"><input id="cn" placeholder="Class name"><input id="cp" placeholder="Block 1" style="width:90px"><button class="btn" onclick="addC()">Create</button></div></div><div class="card"><h3>Remove class</h3><p>Permanently removes this class with its assignments, scores, roster links and attendance records. Student accounts are kept.</p><button class="btn r" onclick="cfm('Remove this class and all its data? This cannot be undone.','delC()')">Remove this class</button></div>`;
  },
  td() {
    const s = D.st.find((x) => x.id == U.id);
    return `<h2>Today</h2><div class="card">Welcome, <b>${esc(s.name)}</b>.</div><div class="g3">${mine().map((c) => {
      const g = calc(c, s.id, D.cur);
      return `<div class="card"><h3>${esc(c.per)} – ${esc(c.name)}</h3><div class="big">${F(g.pct)} ${L(g.pct)}</div><span class="lnk" onclick="cid='${c.id}';sel=1;pg='gr';R()">View grades</span></div>`;
    }).join("")}</div>`;
  },
  gr() {
    const s = D.st.find((x) => x.id == U.id);
    if (!sel) return `<h2>Classes</h2><div class="g3">${mine().map((c2) => {
      const g = calc(c2, s.id, D.cur);
      return `<div class="card"><h3>${esc(c2.name)}</h3><small>${esc(c2.per)}</small><div class="big">${F(g.pct)} ${L(g.pct)}</div><span class="lnk" onclick="cid='${c2.id}';sel=1;R()">Open</span></div>`;
    }).join("")}</div>`;
    const c = C(), row = (a) => {
      const v = (c.sc[s.id] || {})[a.id] || "", q = P(v);
      return `<div class="ar" onclick="openMd('${a.id}')"><span class="doc"></span><span style="flex:1"><b>${esc(a.name)}</b>${am(a) != 1 ? `<br><small class="n">Multiplier: ${am(a)}</small>` : ""}${nc(c, a) ? "<br><small>(not included in the grade calculation)</small>" : ""}</span><span class="d">Due: ${fd(a.due)}</span><span class="sc2">${chips(v)} ${q.n != null ? q.n + "/" + a.pts : ""}</span><span>›</span></div>`;
    };
    return `<div class="stc"><div style="display:flex;justify-content:space-between"><span>Term ${T}</span><span class="lnk" onclick="sel=null;R()">‹ All classes</span></div><div class="ct">${esc(c.name)}</div><div class="st2"><span class="${gt == "g" ? "on" : ""}" onclick="gt='g';R()">Grades</span><span class="${gt == "a" ? "on" : ""}" onclick="gt='a';R()">Assignments</span></div>
${gt == "a" ? c.as.slice().sort(cmpA).map(row).join("") : per().map((p) => {
      const g = calc(c, s.id, p[0]);
      return `<details ${p[0] == T || T == "S1" ? "open" : ""}><summary>(${p[0]}) ${p[1]} <i>i</i></summary>${c.cats.map((k) => {
        const as = c.as.filter((a) => a.cat == k.id && tm(a, p[0]) == p[0]);
        return as.length ? `<div class="ch2">${esc(k.name)}${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""} · ${FU(g.r[k.id].pct)}</div>${as.map(row).join("")}` : "";
      }).join("")}<div class="ch2">Term grade: ${F(g.pct)} ${L(g.pct)}</div></details>`;
    }).join("") + `<details><summary>(${T}) Final Avg <i>i</i></summary><div class="ar" style="cursor:default"><b>${F(calc(c, s.id).pct)} ${L(calc(c, s.id).pct)}</b></div></details>`}</div>`;
  },
  as() {
    const s = D.st.find((x) => x.id == U.id), rows = [];
    mine().forEach((c) => c.as.forEach((a) => rows.push([c, a, (c.sc[s.id] || {})[a.id] || ""])));
    rows.sort((x, y) => cmpA(x[1], y[1]));
    return `<h2>Assignments</h2><table><tr><th>Due</th><th>Assignment</th><th>Class</th><th>Score</th></tr>${rows.map(([c, a, v]) => {
      const q = P(v);
      return `<tr><td>${fd(a.due)}</td><td>${esc(a.name)}${nc(c, a) ? ' <small class="n">(not counted)</small>' : ""}</td><td>${esc(c.name)}</td><td>${q.n != null ? q.n + "/" + a.pts : ""} ${chips(v)}</td></tr>`;
    }).join("")}</table>`;
  },
  at() {
    const s = D.st.find((x) => x.id == U.id), rows = [];
    Object.keys(D.att).forEach((k) => {
      const [ci, d] = k.split("|"), c = D.classes.find((x) => x.id == ci), v = D.att[k][s.id];
      if (c && v && v.s) rows.push([d, c.name, v.s, v.c || ""]);
    });
    rows.sort().reverse();
    return `<h2>Attendance</h2>${rows.length ? `<table><tr><th>Date</th><th>Class</th><th>Status</th><th>Comment</th></tr>${rows.map((r) => `<tr><td>${fd(r[0])}</td><td>${esc(r[1])}</td><td>${{ P: "Present", A: "Absent", T: "Tardy", O: "Out" }[r[2]]}</td><td>${esc(r[3])}</td></tr>`).join("")}</table>` : '<div class="card">No attendance records yet.</div>'}`;
  }
};
const NAV = { t: [["cc", "Control Center"], ["gb", "Grade Book"], ["att", "Attendance"], ["ro", "Roster"], ["set", "Class Settings"]], s: [["td", "Today"], ["gr", "Grades"], ["as", "Assignments"], ["at", "Attendance"]] };
function R() {
  const a = $("#app");
  if (!U) {
    a.innerHTML = `<div class="lg"><div class="logo" style="display:flex;align-items:center;justify-content:center;gap:10px">${LOGO(48)}<span style="font-size:30px"><b>Grade</b><i>well</i></span></div><div class="lb"><div class="rib">Campus ${lr == "t" ? "Teacher" : "Student"}</div><h2 style="margin-top:12px">Gradewell Schools (demo)</h2><div class="tabs"><button class="${lr == "t" ? "on" : ""}" onclick="lr='t';err='';R()">Teacher Login</button><button class="${lr == "s" ? "on" : ""}" onclick="lr='s';err='';R()">Student Login</button></div>
<label><b>${lr == "t" ? "Teacher" : "Student"} Username</b></label><input id="lu" autocomplete="username"><label><b>Password</b></label><input id="lp" type="password" onkeydown="if(event.key=='Enter')login()">${err ? `<div class="err">${err}</div>` : ""}<button class="btn w" onclick="login()">Log In</button><p><small class="n">Demo — teacher: teacher / teacher123 · student: alex / pass1 (bella/pass2, carlos/pass3, dana/pass4)</small></p></div></div>`;
    return;
  }
  const t = U.role == "t", nm = t ? D.t.name : D.st.find((s) => s.id == U.id).name;
  if (!NAV[U.role].some((n) => n[0] == pg)) pg = NAV[U.role][0][0];
  a.innerHTML = `<div class="top"><button onclick="document.body.classList.toggle('c')">☰</button><b class="logo"><i>Infinite</i> Campus</b><small>${t ? "Instruction" : "Student"}</small><span class="sp"></span>${t ? `<span id="sv">${svt()}</span><button class="sv" onclick="commit()">Save</button>` : ""}<span class="lnk" title="My account" onclick="acctOpen()">${esc(nm)}</span><button onclick="out()">${t ? "Close Session" : "Log Out"}</button></div><div class="wrap"><nav>${NAV[U.role].map((n) => `<a class="${n[0] == pg ? "on" : ""}" onclick="pg='${n[0]}';sel=null;err='';R()">${n[1]}</a>`).join("")}</nav><main>${PG[pg]()}</main></div>`;
}
function seed() {
  return { t: null, mode: "sem", cur: "S1", closed: {}, st: [], att: {}, classes: [] };
}
const IP = { menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z", bell: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z", apps: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z", user: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z", check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z", home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z", doc: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z", group: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z", tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" };
const ic = (n, z = 20, c = "currentColor") => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="${c}" style="vertical-align:middle;flex:none"><path d="${IP[n]}"/></svg>`;
const svh0 = () => dirty ? "● Unsaved changes" : ic("check", 16, "#fff") + " All changes saved";
function save() {
  dirty = true;
  const t = $("#sv");
  if (t) t.innerHTML = svh();
}
function commit() {
  try {
    MEM.setItem(K, JSON.stringify(D));
  } catch (e) {
  }
  dirty = false;
  const t = $("#sv");
  if (t) t.innerHTML = svh();
  pop("Saved");
}
function pop(m) {
  $("#pp").innerHTML = `<div class="pp">${ic("check", 44, "#5ee05e")}<br>${m}</div>`;
  clearTimeout(pop.t);
  pop.t = setTimeout(() => $("#pp").innerHTML = "", 1800);
}
function spark(c, sid) {
  const as = c.as.filter((a) => tm(a) == T).sort(cmpA), W = 80, H = 26, pts = [];
  as.forEach((a, i) => {
    const g = calc(c, sid, T, new Set(as.slice(0, i + 1).map((x) => x.id)));
    if (g.pct != null) pts.push(g.pct);
  });
  const n = pts.length, xy = pts.map((p, i) => (n > 1 ? i / (n - 1) * W : W / 2).toFixed(1) + "," + (H - Math.max(0, Math.min(100, p)) / 100 * H).toFixed(1)).join(" ");
  return `<svg width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#cfe6ff"/><rect y="${H * 0.4}" width="${W}" height="${H * 0.6}" fill="#ff8f8f"/>${n > 1 ? `<polyline points="${xy}" fill="none" stroke="#0a2fd0" stroke-width="1.6"/>` : ""}</svg>`;
}
function rowU(c, sid, g) {
  const pinned = document.getElementById("gb-grade-" + sid);
  if (pinned) {
    pinned.textContent = gNum(g.pct);
    pinned.setAttribute("aria-label", "Current grade " + F(g.pct));
  }
  const u = (i, h, cl) => {
    const e = $("#" + i + sid);
    if (e) {
      e.innerHTML = h;
      if (cl != null) e.className = cl;
    }
  };
  u("p", F(g.pct), colr(c, g.pct));
  u("l", L(g.pct, c), colr(c, g.pct));
  u("t", +g.E.toFixed(2));
  u("u", g.T);
  u("sp", spark(c, sid));
  c.cats.forEach((k) => u("k" + k.id + "_", FU(g.r[k.id].pct)));
}
function setSc(aid, sid, el) {
  if (closed()) {
    R();
    return;
  }
  const c = C(), a = c.as.find((x) => x.id == aid);
  (c.sc[sid] = c.sc[sid] || {})[aid] = el.value.trim();
  el.parentNode.className = "c0 " + cellCls(c, a, el.value);
  save();
  rowU(c, sid, calc(c, sid));
}
function postG() {
  const c = C();
  c.post = c.post || {};
  c.post[T] = {};
  stu(c).forEach((s) => c.post[T][s.id] = calc(c, s.id).pct);
  save();
  R();
  pop("Grades posted");
}
PG.gb = function() {
  const c = C(), as = gbAssignments(c), cl = closed(), po = (c.post || {})[T] || {};
  return `<h2>Grade Book</h2><div class="bar">${csel()}<label>Term ${psel()}</label>${cl ? '<b style="color:#c00">CLOSED</b>' : ""}<label>Preset <select onchange="cSet('preset',this.value)"><option value="classic" ${c.preset == "classic" ? "selected" : ""}>Default Classic</option><option value="colored" ${c.preset == "colored" ? "selected" : ""}>Colored</option></select></label><button class="btn s" title="Scroll left" onclick="gScroll(-300)">◀</button> <button class="btn s" title="Scroll right" onclick="gScroll(300)">▶</button> <label>Order <select class="gb-order" onchange="gbSetOrder(this.value)">${Object.entries(GB_ORDERS).map(([value, label]) => `<option value="${value}" ${gbOrder(c) == value ? "selected" : ""}>${label}</option>`).join("")}</select></label> <button class="btn s" id="gb-attendance" onclick="gbAttendanceOpen()">Attendance</button> <button class="btn s" onclick="draftsOpen()">Drafts (${draftCount()})</button> <button class="btn s" onclick="rdAsk()">Rounding</button> <button class="btn" onclick="gbFill()">Fill Grades</button> <button class="btn" onclick="openA()">+ Add</button><button class="btn s" onclick="cfm('${cl ? "Reopen" : "Close"} grading period ${T}?','togP(\\'${T}\\')')">${cl ? "Reopen" : "Close"} Period</button><button class="btn sv" onclick="commit()">Save</button></div>
<div class="ov gb-grid" data-grid-key="${esc(c.id + "|" + T)}" tabindex="0" role="region" aria-label="Grade Book scores"><table><thead><tr><th rowspan="2" class="gh gb-pinned">Students</th><th rowspan="2" class="gh">Trend</th><th colspan="2" class="gh">Posted</th><th colspan="4" class="gh">In Progress</th>${c.cats.length ? `<th colspan="${c.cats.length}" class="gh">Categories</th>` : ""}${as.length ? `<th colspan="${as.length}" class="gh">Assignments</th>` : ""}</tr>
<tr><th>%</th><th>Grade</th><th>Points</th><th>Possible</th><th>%</th><th><button class="btn" style="padding:2px 8px" onclick="askPost()">Post</button><br>Grade</th>${c.cats.map((k) => `<th>${esc(k.name)}${c.show && k.weight ? `<br><small>${k.weight}%</small>` : ""}${(k.mult == null ? 1 : +k.mult) != 1 ? ` ×${k.mult}` : ""}</th>`).join("")}${as.map((a, i) => gbAssignmentHeader(c, a, i, as.length)).join("")}</tr></thead><tbody>
${stu(c).map((s) => {
    const g = calc(c, s.id), pp = po[s.id];
    return `<tr><td class="gb-pinned"><div class="gb-student"><button type="button" class="hv" title="${esc(s.name)}" onclick="openS('${s.id}')">${esc(s.name)}</button><span class="nmg" id="gb-grade-${esc(s.id)}" aria-label="Current grade ${esc(F(g.pct))}">${gNum(g.pct)}</span></div></td><td id="sp${s.id}" style="padding:2px">${spark(c, s.id)}</td><td class="${colr(c, pp)}"><b>${F(pp)}</b></td><td class="${colr(c, pp)}">${pp == null ? "—" : L(pp, c)}</td><td id="t${s.id}">${+g.E.toFixed(2)}</td><td id="u${s.id}">${g.T}</td><td id="p${s.id}" class="${colr(c, g.pct)}">${F(g.pct)}</td><td id="l${s.id}" class="${colr(c, g.pct)}">${L(g.pct, c)}</td>${c.cats.map((k) => `<td id="k${k.id}_${s.id}">${FU(g.r[k.id].pct)}</td>`).join("")}${as.map((a) => {
      const v = (c.sc[s.id] || {})[a.id] || "";
      return `<td class="c0 ${cellCls(c, a, v)}"><input aria-label="${esc(s.name + " · " + a.name)}" inputmode="text" value="${esc(v)}" ${cl ? "readonly" : ""} onchange="setSc('${a.id}','${s.id}',this)"></td>`;
    }).join("")}</tr>`;
  }).join("")}</tbody></table></div>
<p><small class="n"><b>Scores &amp; flags</b>: type a number, a flag, or both (e.g. <b>85T</b> = 85 and Turned In). <b>M</b> Missing=0 · <b>X</b> Exempt · <b>L</b> Late · <b>T</b> Turned in · <b>I</b> Incomplete · <b>CH</b> Cheated=0. /0 = extra credit; multiplier 0 = not counted. The Trend graph shows the running grade over time. Press <b>Post</b> to post current grades, <b>Save</b> to store changes.</small></p>`;
};
const genPw = () => [1 + Math.floor(Math.random() * 12), 1 + Math.floor(Math.random() * 31), Math.floor(Math.random() * 100)].map((x) => String(x).padStart(2, "0")).join("");
function mkU(n) {
  let b = n.toLowerCase().replace(/[^a-z ]/g, "").trim().split(/\s+/);
  b = b.length > 1 ? b[0] + "." + b[b.length - 1] : b[0] || "student";
  let u = b, i = 1;
  while (D.st.some((s) => s.user.toLowerCase() == u)) u = b + ++i;
  return u;
}
function addSt() {
  const ns = $("#bn").value.split("\n").map((x) => x.trim()).filter(Boolean), u1 = $("#nu").value.trim(), p1 = $("#np").value;
  if (!ns.length) {
    err = "Enter at least one name.";
    R();
    return;
  }
  if (ns.length == 1 && u1 && D.st.some((s) => s.user.toLowerCase() == u1.toLowerCase())) {
    err = "Username already exists.";
    R();
    return;
  }
  err = "";
  ns.forEach((n) => {
    const s = { id: uid(), name: n, user: ns.length == 1 && u1 ? u1 : mkU(n), pass: ns.length == 1 && p1 ? p1 : genPw() };
    D.st.push(s);
    C().stu.push(s.id);
  });
  save();
  R();
  pop(ns.length + " student" + (ns.length > 1 ? "s" : "") + " added");
}
function rp(id) {
  stSet(id, "pass", genPw());
  R();
}
PG.ro = function() {
  const c = C(), free = D.st.filter((s) => !c.stu.includes(s.id));
  return `<h2>Roster</h2><div class="bar">${csel()}<button class="btn sv" onclick="commit()">Save</button></div>${err ? `<div class="err">${err}</div>` : ""}
<div class="card"><h3>Add students</h3><small class="n">Type one full name per line to add many at once, or a single name. Usernames (first.last) and passwords are made automatically — passwords are birthdate-style numbers (MMDDYY, 010101–123199).</small><textarea id="bn" rows="4" style="width:100%;padding:6px;margin:8px 0;border:1px solid var(--ln)" placeholder="Jane Doe&#10;John Smith"></textarea><div class="bar"><input id="nu" placeholder="Username (single student, optional)"><input id="np" placeholder="Password (optional)"><button class="btn s" onclick="$('#np').value=genPw()">Generate password</button><button class="btn" onclick="addSt()">Add &amp; Enroll</button></div>
${free.length ? `<div class="bar"><select id="ex">${free.map((s) => `<option value="${s.id}">${esc(s.name)}  —  ${gNum(calc(c, s.id).pct)}</option>`).join("")}</select><button class="btn s" onclick="enr()">Enroll existing student</button></div>` : ""}</div>
<table><tr><th>Student</th><th>Username</th><th>Password</th><th>Grade</th><th></th></tr>${stu(c).map((s) => `<tr><td><span class="lnk" onclick="pg='gb';R();openS('${s.id}')">${esc(s.name)}</span></td><td><input value="${esc(s.user)}" onchange="stSet('${s.id}','user',this.value)"></td><td><input value="${esc(s.pass)}" onchange="stSet('${s.id}','pass',this.value)"></td><td>${RG(calc(c, s.id).pct)}</td><td><button class="btn s" onclick="askRp('${s.id}')">New password</button> <button class="btn s" onclick="askUn('${s.id}')">Remove</button></td></tr>`).join("")}</table>`;
};
const noC = () => `<div class="card"><h3>Create your first class</h3><p>You have no classes yet. Add one to start building your gradebook, roster and attendance.</p><div class="bar"><input id="cn" placeholder="Class name"><input id="cp" placeholder="Block 1" style="width:90px"><button class="btn" onclick="addC()">Create Class</button></div></div>`;
const oc = PG.cc;
PG.cc = () => D.classes.length ? oc() : "<h2>Control Center</h2>" + noC();
PG.td = function() {
  const s = D.st.find((x) => x.id == U.id);
  return `<h2>Today</h2><div class="card">Welcome, <b>${esc(s.name)}</b>.</div>${mine().length ? "" : '<div class="card">You are not enrolled in any classes yet.</div>'}<div class="g3">${mine().map((c) => {
    const g = calc(c, s.id, D.cur);
    return `<div class="card"><h3>${esc(c.per)} – ${esc(c.name)}</h3><div class="big">${gNum(g.pct)}</div><span class="lnk" onclick="cid='${c.id}';sel=1;pg='gr';R()">View grades</span></div>`;
  }).join("")}</div>`;
};
PG.gr = function() {
  const s = D.st.find((x) => x.id == U.id);
  if (!mine().length) return '<div class="card">You are not enrolled in any classes yet.</div>';
  if (!sel) return `<h2>Classes</h2><div class="g3">${mine().map((c2) => {
    const g = calc(c2, s.id, D.cur);
    return `<div class="card"><h3>${esc(c2.name)}</h3><small>${esc(c2.per)}</small><div class="big">${gNum(g.pct)}</div><span class="lnk" onclick="cid='${c2.id}';sel=1;R()">Open</span></div>`;
  }).join("")}</div>`;
  const c = C(), row = (a) => {
    const v = (c.sc[s.id] || {})[a.id] || "", q = P(v);
    return `<div class="ar" onclick="openMd('${a.id}')"><span class="doc"></span><span style="flex:1"><b>${esc(a.name)}</b>${nc(c, a) ? "<small>(not included in the grade calculation)</small>" : ""}</span><span class="d">Due: ${fd(a.due)}</span><span class="sc2">${chips(v)} ${q.n != null ? q.n + "/" + a.pts : ""}</span><span style="font-size:18px">›</span></div>`;
  };
  return `<div class="stc"><div style="display:flex;justify-content:space-between;align-items:center"><span>Term <b>${T}</b> <small class="n">(${PD[T] || ""})</small></span><span>${ic("bell", 18)} &nbsp; Settings ⌄ &nbsp; <span class="lnk" onclick="sel=null;R()">‹ Classes</span></span></div><div class="ct">${esc(c.name)}</div><div class="st2"><span class="${gt == "g" ? "on" : ""}" onclick="gt='g';R()">Grades</span><span class="${gt == "a" ? "on" : ""}" onclick="gt='a';R()">Assignments</span></div>
${gt == "a" ? c.as.slice().sort(cmpA).map(row).join("") : per().map((p) => {
    const g = calc(c, s.id, p[0]);
    return `<details ${p[0] == T || T == "S1" ? "open" : ""}><summary>(${p[0]}) ${p[1]} <i>i</i></summary>${c.cats.map((k) => {
      const as = c.as.filter((a) => a.cat == k.id && tm(a, p[0]) == p[0]);
      return as.length ? `<div class="ch2" style="display:flex;justify-content:space-between"><span>${esc(k.name)}${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span>${g.r[k.id].e.toFixed(1)}/${g.r[k.id].p} (${FU(g.r[k.id].pct)})</span></div>${as.map(row).join("")}` : "";
    }).join("")}</details>`;
  }).join("") + `<details><summary>(${T}) Final Avg <i>i</i></summary><div class="ar" style="cursor:default"><b>${RG(calc(c, s.id).pct)}</b></div></details>`}</div>`;
};
function notes() {
  const n = [];
  if (U.role == "t") {
    if (dirty) n.push("You have unsaved changes.");
    D.classes.forEach((c) => {
      let m = 0;
      stu(c).forEach((s) => c.as.forEach((a) => {
        if (tm(a) == T && P((c.sc[s.id] || {})[a.id]).f.includes("M")) m++;
      }));
      if (m) n.push(m + " missing score(s) in " + esc(c.name));
    });
    if (closed()) n.push("Grading period " + T + " is closed.");
  } else mine().forEach((c) => {
    let m = 0;
    c.as.forEach((a) => {
      if (P((c.sc[U.id] || {})[a.id]).f.includes("M")) m++;
    });
    if (m) n.push(m + " missing assignment(s) in " + esc(c.name));
  });
  return n;
}
function bell() {
  const e = $("#nt");
  e.style.display = e.style.display == "block" ? "none" : "block";
}
function reg() {
  const n = $("#rn").value.trim(), u = $("#ru").value.trim(), p = $("#rp").value;
  if (D.t) {
    err = "A teacher account already exists on this device. Please log in.";
    R();
    return;
  }
  if (!n || !u || p.length < 4) {
    err = "Enter your name, a username and a password (4+ characters).";
    R();
    return;
  }
  if ($("#rp2").value != p) {
    err = "Passwords do not match.";
    R();
    return;
  }
  D.t = { u, p, name: n };
  U = { role: "t" };
  err = "";
  pg = "cc";
  commit();
  try {
    MEM.setItem(K + "u", JSON.stringify(U));
  } catch (e) {
  }
  R();
}
function login() {
  const u = $("#lu").value.trim().toLowerCase(), p = $("#lp").value;
  U = null;
  if (lr == "t") {
    if (!D.t) {
      err = "No teacher account yet. Choose Register to create one.";
      R();
      return;
    }
    if (u == D.t.u.toLowerCase() && p == D.t.p) U = { role: "t" };
  } else {
    const s = D.st.find((x) => x.user.toLowerCase() == u && x.pass == p);
    if (s) U = { role: "s", id: s.id };
  }
  if (!U) {
    err = "Invalid username or password.";
    R();
    return;
  }
  err = "";
  cid = null;
  sel = null;
  T = D.cur;
  pg = U.role == "t" ? "cc" : "td";
  try {
    MEM.setItem(K + "u", JSON.stringify(U));
  } catch (e) {
  }
  R();
}
const NI = { cc: "home", gb: "doc", att: "check", ro: "group", set: "tune", td: "home", gr: "doc", as: "doc", at: "check" };
function R() {
  const a = $("#app");
  if (!U) {
    const reg2 = lr == "r";
    a.innerHTML = `<div class="lg"><div class="logo"><i>Infinite</i> <b>Campus</b> <small>(fanmade)</small></div><div class="lb"><div class="rib">${lr == "s" ? "Student" : "Teacher"} Portal</div><h2 style="margin-top:12px">Fanmade Schools</h2><div class="tabs"><button class="${lr == "t" ? "on" : ""}" onclick="lr='t';err='';R()">Teacher Login</button><button class="${lr == "s" ? "on" : ""}" onclick="lr='s';err='';R()">Student Login</button><button class="${reg2 ? "on" : ""}" onclick="lr='r';err='';R()">Register</button></div>
${reg2 ? `<label><b>Full name</b></label><input id="rn"><label><b>Username</b></label><input id="ru"><label><b>Password</b></label><input id="rp" type="password"><label><b>Confirm password</b></label><input id="rp2" type="password">` : `<label><b>${lr == "t" ? "Teacher" : "Student"} Username</b></label><input id="lu" autocomplete="username"><label><b>Password</b></label><input id="lp" type="password" onkeydown="if(event.key=='Enter')login()">`}${err ? `<div class="err">${err}</div>` : ""}<button class="btn w" onclick="${reg2 ? "reg()" : "login()"}">${reg2 ? "Create Teacher Account" : "Log In"}</button>
<p style="text-align:center"><button class="btn s" disabled style="width:100%;padding:9px;color:#777">Sign in with Google · Email — coming soon</button></p><p><small class="n">${reg2 ? "Create your teacher account here. Student logins are made automatically when you add students on the Roster page." : "Teachers: register first. Students: use the username and password your teacher gave you."}</small></p></div></div>`;
    return;
  }
  const t = U.role == "t", nm = t ? D.t.name : D.st.find((s) => s.id == U.id).name, ns = notes();
  if (!NAV[U.role].some((n) => n[0] == pg)) pg = NAV[U.role][0][0];
  const h = t && !D.classes.length && ["gb", "att", "ro", "set"].includes(pg) ? noC() : PG[pg]();
  a.innerHTML = `<div class="top"><span class="ib" onclick="document.body.classList.toggle('c')">${ic("menu", 24)}</span><span class="lg2" title="Home" onclick="goHome()">${LOGO(34)}</span><span class="sep"></span><b>${t ? "Instruction" : "Student"}</b><span class="sp"></span>${t ? `<span id="sv">${svh()}</span><button class="sv" onclick="commit()">Save</button>` : ""}<span class="lnk" title="My account" onclick="acctOpen()">${esc(nm)}</span><span class="ib" onclick="bell()">${ic("bell", 22)}${ns.length ? `<i class="bd">${ns.length}</i>` : ""}</span><span class="ib" onclick="appsOpen()">${ic("apps", 22)}</span><button onclick="out()">${t ? "Close Session" : "Log Out"}</button><div class="nt" id="nt">${ns.map((x) => `<div>${x}</div>`).join("") || "<div>No new notifications.</div>"}</div></div><div class="wrap"><nav>${NAV[U.role].map((n) => `<a class="${n[0] == pg ? "on" : ""}" onclick="pg='${n[0]}';sel=null;err='';R()">${ic(NI[n[0]], 20)}${n[1]}</a>`).join("")}</nav><main>${h}</main></div>`;
}
function calc(c, sid, t = T, ids) {
  const r = {};
  c.cats.forEach((k) => r[k.id] = { e: 0, p: 0, k });
  c.as.forEach((a) => {
    if (tm(a) != t || ids && !ids.has(a.id)) return;
    const q = P((c.sc[sid] || {})[a.id]), k = r[a.cat];
    if (!k || q.x) return;
    const km = k.k.mult == null || k.k.mult === "" ? 1 : +k.k.mult, m = am(a) * km;
    if (!m) return;
    const e = q.z ? 0 : q.n;
    if (e == null) return;
    k.e += e * m;
    k.p += (+a.pts || 0) * m;
  });
  let ws = 0, wt = 0, E = 0, Tp = 0;
  Object.values(r).forEach((k) => {
    E += k.e;
    Tp += k.p;
    k.pct = k.p > 0 ? k.e / k.p * 100 : null;
    if (k.pct != null) {
      const w = (+k.k.weight || 0) * (k.k.mult == null || k.k.mult === "" ? 1 : +k.k.mult);
      ws += w * k.pct;
      wt += w;
    }
  });
  return { pct: wt > 0 ? ws / wt : Tp > 0 ? E / Tp * 100 : null, r, E, T: Tp };
}
function openA(id, dup) {
  if (closed()) return pop("Grading period is closed");
  const c = C(), src = id ? c.as.find((x) => x.id == id) : null, a = dup ? null : src;
  DR = a ? id : null;
  const DF = D.adef || {}, dfc = DF.catName && c.cats.find((k) => k.name == DF.catName), A = a || (src ? Object.assign({}, src, { name: src.name + " (copy)" }) : { name: "", abbr: DF.abbr || "", cat: dfc ? dfc.id : c.cats[0] && c.cats[0].id, pts: 100, mult: DF.mult == null ? 1 : DF.mult, cm: DF.cm || "", desc: DF.desc || "", res: DF.res || "", draft: !!DF.draft, portal: DF.portal !== false });
  const rows = (a ? [c] : D.classes).map((k) => `<tr><td><input type="checkbox" class="sx" value="${k.id}" ${a || k.id == c.id ? "checked" : ""} ${a ? "disabled" : ""}></td><td>${esc(k.per)} – ${esc(k.name)}</td><td><input type="date" id="as_${k.id}" value="${src ? src.start || today : today}"></td><td><input type="date" id="ad_${k.id}" value="${src ? src.due || today : today}"></td><td><input type="number" id="aq_${k.id}" value="${src ? src.seq || 1 : 1}" style="width:60px"></td></tr>`).join("");
  dr(`<div class="dh"><b>${a ? "Edit" : dup ? "Duplicate" : "Add"} Assignment</b><span class="lnk" onclick="closeDr()">✕</span></div>${lab("Name", `<input id="da_n" value="${esc(A.name)}">`)}${lab("Abbreviation", `<input id="da_b" value="${esc(A.abbr || "")}" style="width:120px">`)}<div class="cbx"><label><input type="checkbox" id="da_dr" ${A.draft ? "checked" : ""}> Draft</label><label><input type="checkbox" id="da_pt" ${A.portal !== false ? "checked" : ""}> Show on Campus Portal</label></div>
${lab("Category", `<select id="da_c">${c.cats.map((k) => `<option value="${k.id}" ${k.id == A.cat ? "selected" : ""}>${esc(k.name)}</option>`).join("")}</select>`)}
${lab("Total Points", `<input id="da_p" type="number" value="${A.pts}">`)}${lab("Multiplier (0 = not counted)", `<input id="da_m" type="number" step="0.1" value="${am(A)}">`)}
<div class="sec"><div class="hh">Section Placement ${a ? "" : "(check every section to add it to)"}</div>${a ? "" : '<div class="rr"><small class="n">Sections are added with the Assigned/Due dates and GB Seq you set per row.</small></div>'}<table style="width:100%"><tr><th></th><th>Section</th><th>Assigned</th><th>Due</th><th>GB Seq</th></tr>${rows}</table></div>
${lab("Description (student view)", `<textarea id="da_ds" rows="2">${esc(A.desc || "")}</textarea>`)}${lab("Resources (one link per line)", `<textarea id="da_rs" rows="2">${esc(A.res || "")}</textarea>`)}${lab("Comment (shown to students)", `<textarea id="da_cm" rows="2">${esc(A.cm)}</textarea>`)}
<button class="btn" onclick="saveA()">${a ? "Save Changes" : dup ? "Add Duplicate" : "Add to Selected Sections"}</button> ${a ? `<button class="btn s" onclick="openA('${a.id}',true)">Duplicate Assignment</button> <button class="btn r" onclick="cfm('Delete this assignment and all its scores?','delA()')">Delete</button>` : ""} <button class="btn s" style="display:block;margin-top:10px" onclick="setAdef()">Set as Default</button> <button class="btn s" onclick="clearAdef()">Clear Default</button>
${a ? `<hr><b>Auto-fill scores</b><p><small class="n">Enter a score or flag (e.g. 100, 0, M, X).</small></p><input id="da_f" placeholder="Value"> <button class="btn s" onclick="fillA(false)">Fill blanks</button> <button class="btn s" onclick="fillA(true)">Fill all students</button>` : ""}`);
}
function clearAdef() {
  delete D.adef;
  save();
  pop("Default cleared");
}
function setAdef() {
  const g = (i) => {
    const e = $("#" + i);
    return e ? e.value : "";
  }, cs = $("#da_c");
  D.adef = { abbr: g("da_b").trim(), catName: cs && cs.selectedOptions[0] ? cs.selectedOptions[0].textContent : "", mult: g("da_m") === "" ? 1 : +g("da_m"), draft: $("#da_dr").checked, portal: $("#da_pt").checked, cm: g("da_cm"), desc: g("da_ds"), res: g("da_rs") };
  save();
  pop("Saved as default for new assignments (points stay 100)");
}
function saveA() {
  const c = C(), n = $("#da_n").value.trim();
  if (!n) return pop("Enter a name");
  const base = { name: n, abbr: $("#da_b").value.trim(), draft: $("#da_dr").checked, portal: $("#da_pt").checked, pts: +$("#da_p").value || 0, mult: $("#da_m").value === "" ? 1 : +$("#da_m").value, cm: $("#da_cm").value, desc: $("#da_ds").value, res: $("#da_rs").value };
  if (DR) {
    const a = c.as.find((x) => x.id == DR);
    if (!a) return;
    if (rsOn(c) || closed() || lockOf(c, D.mode == "p4" ? semOfA(a) : void 0)) return roadblock("This assignment is read-only.");
    Object.assign(a, base, { cat: $("#da_c").value, start: $("#as_" + c.id).value, due: $("#ad_" + c.id).value, seq: +$("#aq_" + c.id).value || 1, term: T });
    aeScoreCommit(c, a);
  } else {
    const picks = [...document.querySelectorAll(".sx:checked")].map((e) => e.value);
    if (!picks.length) return pop("Select at least one section");
    const g = uid(), ct = $("#da_c").selectedOptions[0].textContent;
    let n2 = 0;
    picks.forEach((pid) => {
      const k = D.classes.find((x) => x.id == pid);
      if (!k) return;
      const cat = k.cats.find((x) => x.name == ct) || k.cats[0];
      if (!cat) return;
      k.as.push(Object.assign({ id: uid(), grp: g, cat: cat.id, start: $("#as_" + pid).value, due: $("#ad_" + pid).value, seq: +$("#aq_" + pid).value || 1, term: T }, base));
      n2++;
    });
    if (!n2) return pop("Create a category in that section first");
  }
  save();
  closeDr();
  R();
  pop(DR ? "Assignment updated" : "Assignment added");
}
function openMd(aid) {
  const c = C(), a = c.as.find((x) => x.id == aid), v = (c.sc[U.id] || {})[aid] || "", q = P(v), links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x));
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc"><div style="display:flex;justify-content:space-between"><span class="lnk">Curriculum › ${esc(a.name)}</span><span class="lnk" onclick="md()">✕</span></div><h2 style="font-weight:700;margin-top:12px">${esc(a.name)}</h2><small>Due: ${fd(a.due)}</small>
<div class="sec" style="margin-top:12px"><div class="hh">Section Settings</div><div class="rr"><b>Class:</b><span>${esc(c.name)}</span></div><div class="rr"><b>Category:</b><span>${esc(kof(c, a).name)}</span></div><div class="rr"><b>Due Date:</b><span>${fd(a.due)}</span></div></div>
${a.desc ? `<div class="sec"><div class="hh">Description</div><div class="rr" style="white-space:pre-wrap">${esc(a.desc)}</div></div>` : ""}${links.length ? `<div class="sec"><div class="hh">Resources</div>${links.map((l) => `<div class="rr"><a href="${esc(l)}" target="_blank" rel="noopener" class="lnk">${esc(l)}</a></div>`).join("")}</div>` : ""}
<div class="sec"><div class="hh">Grading</div>${flagsH(v) ? `<div class="rr"><b>Flags:</b><span>${flagsH(v)}</span></div>` : ""}${nc(c, a) ? '<div class="nb">This assignment is not included in the grade calculation</div>' : ""}${a.cm ? `<div class="rr"><b>Comment:</b><span>${esc(a.cm)}</span></div>` : ""}<div class="hh" style="font-size:11px">${T} ${(per().find((p) => p[0] == tm(a, a.term)) || ["", "Progress"])[1]}</div><div class="rr"><span><b>Score:</b><br>${scTxt(v)}</span><span><b>Total Points:</b><br>${a.pts == 0 ? "Not Set" : a.pts}</span><span></span></div></div><button class="btn w" onclick="md()">Close</button></div></div>`;
}
function disc() {
  $("#dz").innerHTML = `<div class="mb"><div class="mc" style="max-width:480px;text-align:left"><h2 style="font-weight:700">Before you continue</h2><p>Gradewell is an <b>unofficial, fan-made</b> gradebook and student portal made for practice and demonstration. It is <b>not</b> Infinite Campus and is not owned by, affiliated with, or endorsed by Infinite Campus, Inc. Infinite Campus is a trademark of its owner.</p><p>Do not use this tool for official grades, records or student data. Everything is stored only in this browser.</p><label><input type="checkbox" id="dk" onchange="$('#dgo').disabled=!this.checked"> I understand this is a fan-made tool and I do not own Infinite Campus.</label><p><label><input type="checkbox" id="dnr"> Don't show this again</label></p><p><button id="dgo" class="btn w" disabled onclick="ack()">I Agree &amp; Continue</button></p></div></div>`;
}
function ack() {
  try {
    MEM.setItem(K + "ack", "1");
  } catch (e) {
  }
  const r = $("#dnr");
  if (r && r.checked) {
    try {
      localStorage.setItem(K + "ack", "1");
    } catch (e) {
    }
  }
  $("#dz").innerHTML = "";
}
NAV.t.splice(2, 0, ["asg", "Assignments"]);
NI.asg = "doc";
PG.asg = function() {
  const c = C(), as = c.as.filter((a) => tm(a) == T).sort(cmpA), ss = stu(c);
  return `<h2>Assignments</h2><div class="bar">${csel()}<label>Term ${psel()}</label><button class="btn" onclick="openA()">+ Add Assignment</button><button class="btn sv" onclick="commit()">Save</button></div>
${as.length ? `<div class="ov"><table style="width:100%"><tr><th>Assignment</th><th>Category</th><th>Assigned</th><th>Due</th><th>Points</th><th>Multiplier</th><th>Average</th><th>Missing</th><th>Students</th></tr>${as.map((a) => {
    const sc = ss.map((s) => (c.sc[s.id] || {})[a.id] || ""), nums = sc.map((v) => {
      const q = P(v);
      return q.x ? null : q.z ? 0 : q.n;
    }).filter((x) => x != null), avg = nums.length && a.pts ? nums.reduce((x, y) => x + y, 0) / nums.length / a.pts * 100 : null, mi = sc.filter((v) => P(v).f.includes("M")).length;
    return `<tr style="cursor:pointer" onclick="openT('${a.id}')"><td><span class="lnk">${esc(a.name)}</span>${a.abbr ? ` <small class="n">(${esc(a.abbr)})</small>` : ""}${a.draft ? ' <small class="n">[Draft]</small>' : ""}</td><td>${esc(kof(c, a).name)}</td><td>${fd(a.start)}</td><td>${fd(a.due)}</td><td>${a.pts}</td><td>${am(a)}${nc(c, a) ? ' <small class="n">(not counted)</small>' : ""}</td><td>${F(avg)}</td><td>${mi}</td><td>${ss.length}</td></tr>`;
  }).join("")}</table></div>` : '<div class="card">No assignments in this term yet. Click + Add Assignment.</div>'}`;
};
function openT(aid) {
  const c = C(), a = c.as.find((x) => x.id == aid), ss = stu(c);
  if (!a) return;
  const rows = ss.map((s) => {
    const v = (c.sc[s.id] || {})[a.id] || "", q = P(v);
    const pc = q.x ? "—" : nc(c, a) ? "Not counted" : a.pts ? F(q.z ? 0 : q.n == null ? null : q.n / a.pts * 100) : "—";
    return `<tr><td>${esc(s.name)}</td><td>${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</td><td>${chips(v) || "—"}</td><td>${pc}</td></tr>`;
  }).join("");
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:720px"><div style="display:flex;justify-content:space-between"><span class="lnk">Curriculum › ${esc(a.name)}</span><span class="lnk" onclick="md()">✕</span></div><h2 style="font-weight:700;margin-top:10px">${esc(a.name)}</h2><small>Due: ${fd(a.due)}</small>
<div class="sec" style="margin-top:12px"><div class="hh">Assignment Info</div><div class="rr"><b>Class:</b><span>${esc(c.name)}</span></div><div class="rr"><b>Category:</b><span>${esc(kof(c, a).name)}</span></div><div class="rr"><b>Assigned / Due:</b><span>${fd(a.start)} / ${fd(a.due)}</span></div><div class="rr"><b>Total Points:</b><span>${a.pts}</span></div><div class="rr"><b>Multiplier:</b><span>${am(a)}${nc(c, a) ? " (not counted)" : ""}</span></div><div class="rr"><b>Abbreviation:</b><span>${esc(a.abbr || "—")}</span></div><div class="rr"><b>Campus Portal:</b><span>${a.portal === false ? "Hidden" : "Visible"}${a.draft ? " · Draft" : ""}</span></div>${a.desc ? `<div class="rr"><b>Description:</b><span>${esc(a.desc)}</span></div>` : ""}${a.cm ? `<div class="rr"><b>Comment:</b><span>${esc(a.cm)}</span></div>` : ""}</div>
<div class="sec"><div class="hh">Students (${ss.length})</div><table style="width:100%"><tr><th>Student</th><th>Score</th><th>Flags</th><th>Percent</th></tr>${rows || "<tr><td colspan=4>No students enrolled</td></tr>"}</table></div>
<button class="btn" onclick="md();openA('${a.id}')">Edit</button> <button class="btn s" onclick="md();openA('${a.id}',true)">Duplicate Assignment</button> <button class="btn s" onclick="md()">Close</button></div></div>`;
}
PG.asg = function() {
  const c = C(), as = c.as.filter((a) => tm(a) == T), ss = stu(c);
  const row = (a) => {
    const sc = ss.map((s) => (c.sc[s.id] || {})[a.id] || ""), nums = sc.map((v) => {
      const q = P(v);
      return q.x ? null : q.z ? 0 : q.n;
    }).filter((x) => x != null), avg = nums.length && a.pts ? nums.reduce((x, y) => x + y, 0) / nums.length / a.pts * 100 : null, mi = sc.filter((v) => P(v).f.includes("M")).length;
    return `<tr style="cursor:pointer" onclick="openT('${a.id}')"><td><span class="lnk">${esc(a.name)}</span>${a.abbr ? ` <small class="n">(${esc(a.abbr)})</small>` : ""}${a.draft ? ' <small class="n">[Draft]</small>' : ""}</td><td>${fd(a.start)}</td><td>${fd(a.due)}</td><td>${a.pts}</td><td>${am(a)}${nc(c, a) ? '<br><small class="n">not counted</small>' : ""}</td><td>${F(avg)}</td><td>${mi}</td><td>${ss.length}</td></tr>`;
  };
  const cats = [...c.cats, { id: "_", name: "Uncategorized" }], grp = cats.map((k) => {
    const xs = as.filter((a) => a.cat == k.id || k.id == "_" && !c.cats.some((x) => x.id == a.cat)).sort(cmpA);
    if (!xs.length) return "";
    return `<tbody><tr class="cg"><td colspan="8">${esc(k.name)}${c.show && k.weight ? ` <small class="n">Weight: ${k.weight}</small>` : ""} <span class="n" style="float:right;font-weight:400">${xs.length} assignment${xs.length > 1 ? "s" : ""}</span></td></tr>${xs.map(row).join("")}</tbody>`;
  }).join("");
  return `<h2>Assignments</h2><div class="bar">${csel()}<label>Term ${psel()}</label><button class="btn" onclick="openA()">+ Add Assignment</button><button class="btn sv" onclick="commit()">Save</button></div>
${as.length ? `<div class="ov"><table class="al"><thead><tr><th>Assignment</th><th>Assigned</th><th>Due</th><th>Points</th><th>Multiplier</th><th>Average</th><th>Missing</th><th>Students</th></tr></thead>${grp}</table></div>` : '<div class="card">No assignments in this term yet. Click + Add Assignment.</div>'}`;
};
function mvK(id, d) {
  const c = C(), i = c.cats.findIndex((k) => k.id == id), j = i + d;
  if (i < 0 || j < 0 || j >= c.cats.length) return;
  [c.cats[i], c.cats[j]] = [c.cats[j], c.cats[i]];
  save();
  R();
}
function delC() {
  const c = C();
  if (!c) return;
  D.classes = D.classes.filter((x) => x.id != c.id);
  Object.keys(D.att).forEach((k) => {
    if (k.split("|")[0] == c.id) delete D.att[k];
  });
  cid = null;
  sel = null;
  save();
  commit();
  R();
  pop("Class removed");
}
const DSC = { A: 90, B: 80, C: 71, D: 70, F: 0 };
function L(p, c) {
  if (p == null) return "—";
  const z = (c || C() || {}).scale || DSC;
  return p >= z.A ? "A" : p >= z.B ? "B" : p >= z.C ? "C" : p >= z.D ? "D" : "F";
}
function scSet(k, v) {
  const c = C();
  if (!c) return;
  c.scale = Object.assign({}, c.scale || DSC);
  c.scale[k] = +v;
  save();
  R();
}
function setAll(k, c = C()) {
  const key = c.id + "|" + dt, m = D.att[key] = D.att[key] || {};
  stu(c).forEach((s) => m[s.id] = Object.assign(m[s.id] || {}, { s: k }));
  save();
  R();
}
function setLu(sid, v) {
  const c = C(), key = c.id + "|" + dt;
  (D.att[key] = D.att[key] || {})[sid] = Object.assign(D.att[key][sid] || {}, { l: v });
  save();
}
PG.att = function() {
  const c = C(), d = D.att[c.id + "|" + dt] || {}, ST = { P: ["#1a6fc4", "#fff"], A: ["#d32f2f", "#fff"], T: ["#f2c200", "#000"], O: ["#9e9e9e", "#000"] };
  const n = (k) => stu(c).filter((s) => (d[s.id] || {}).s == k).length;
  return `<h2>Attendance</h2><div class="bar">${csel()}<input type="date" value="${dt}" onchange="dt=this.value;R()"><button class="btn sv" onclick="commit()">Save</button></div>
<div class="card"><b>${esc(c.per)} – ${esc(c.name)}</b> · Present ${n("P")} · Absent ${n("A")} · Tardy ${n("T")} · Out ${n("O")}</div>
<div class="bar"><b>Set all students:</b> ${Object.keys(ST).map((k) => `<button class="btn" style="background:${ST[k][0]};color:${ST[k][1]}" onclick="setAll('${k}')">${k}</button>`).join(" ")}</div>
<div class="ov"><table class="al"><thead><tr><th>Student</th><th>Status</th>${c.lunch ? "<th>Lunch Count</th>" : ""}<th>Comment</th></tr></thead><tbody>${stu(c).map((s) => {
    const v = d[s.id] || {};
    return `<tr><td style="text-align:left">${esc(s.name)}</td><td>${Object.keys(ST).map((k) => `<button class="pa2" style="${v.s == k ? `background:${ST[k][0]};color:${ST[k][1]};border-color:${ST[k][0]}` : ""}" onclick="setAt('${s.id}','${k}')">${k}</button>`).join("")}</td>${c.lunch ? `<td><input type="number" value="${v.l || ""}" style="width:80px" onchange="setLu('${s.id}',this.value)"></td>` : ""}<td><input value="${esc(v.c || "")}" style="width:260px" onchange="setAc('${s.id}',this.value)" placeholder="Comment"></td></tr>`;
  }).join("")}</tbody></table></div>`;
};
PG.rep = function() {
  if (!D.classes.length) return noC();
  const c = C(), ps = per(), ss = stu(c);
  return `<h2>Progress Reports &amp; Report Cards</h2><div class="bar">${csel()}<button class="btn" onclick="window.print()">Print</button></div>
<div class="ov"><table class="al"><thead><tr><th>Student</th>${ps.map((p) => `<th>${p[0]}<br><small class="n">${p[1]}</small></th>`).join("")}<th>Current (${T})</th><th>Letter</th></tr></thead><tbody>${ss.map((s) => {
    const g = calc(c, s.id, T);
    return `<tr><td style="text-align:left">${esc(s.name)}</td>${ps.map((p) => `<td>${F(calc(c, s.id, p[0]).pct)}</td>`).join("")}<td>${F(g.pct)}</td><td><b>${L(g.pct, c)}</b></td></tr>`;
  }).join("") || "<tr><td colspan=9>No students</td></tr>"}</tbody></table></div><small class="n">Percentages show the rounded value, with the exact value faded beside it.</small>`;
};
NAV.t.push(["rep", "Progress Reports"]);
NI.rep = "doc";
let FG = null, CT = null, CTI = null;
function parseOn(inp) {
  const m = (inp.getAttribute("onchange") || "").match(/setSc\('([^']+)','([^']+)'/);
  return m ? { aid: m[1], sid: m[2] } : null;
}
function fgOpen(sid, aid) {
  const c = C();
  if (!c) return pop("Create a class first");
  if (closed()) return pop("Grading period is closed");
  const ss = stu(c), as = c.as.filter((a) => tm(a) == T).sort(cmpA);
  if (!ss.length || !as.length) return pop("Add students and assignments first");
  FG = { sid: sid || ss[0].id, aid: aid || as[0].id };
  fgDraw();
}
function fgDraw() {
  const c = C(), ss = stu(c), as = c.as.filter((a2) => tm(a2) == T).sort(cmpA);
  if (!ss.length || !as.length) return fgClose();
  if (!FG || !ss.find((x) => x.id == FG.sid) || !as.find((x) => x.id == FG.aid)) FG = { sid: ss[0].id, aid: as[0].id };
  const s = ss.find((x) => x.id == FG.sid), a = as.find((x) => x.id == FG.aid), v = (c.sc[s.id] || {})[a.id] || "", q = P(v), flag = ["M", "X", "CH", "L", "T", "I"].find((f) => q.f.includes(f)) || "", cm = ((c.cm2 || {})[s.id] || {})[a.id] || "", g = calc(c, s.id);
  $("#md").innerHTML = `<div class="mb"><div class="mc fg"><div class="fgh"><b>Fill Grades · ${esc(c.name)} (${T})</b><span class="lnk" onclick="fgClose()">✕ Close</span></div>
<div class="fgb"><div class="fgc"><h3>Students</h3>${ss.map((x) => `<div class="fgi ${x.id == s.id ? "on" : ""}" onclick="FG.sid='${x.id}';fgDraw()"><span>${esc(x.name)}</span><small>${RG(calc(c, x.id).pct)}</small></div>`).join("")}</div>
<div class="fgc"><h3>Assignments</h3>${as.map((x) => `<div class="fgi ${x.id == a.id ? "on" : ""}" onclick="FG.aid='${x.id}';fgDraw()"><span>${esc(x.name)}</span><small>${esc(kof(c, x).name)} · ${fd(x.due)}</small></div>`).join("")}</div>
<div class="fgr"><h3>${esc(s.name)} — ${esc(a.name)}</h3>
<div class="bar"><label>Score <input id="fg_n" type="number" value="${q.n != null ? q.n : ""}" style="width:100px"></label> <span>/ ${a.pts} pts</span></div>
<div class="bar"><label>Status <select id="fg_f">${[["", "None"], ["M", "M · Missing"], ["X", "X · Exempt"], ["L", "L · Late"], ["T", "T · Turned in"], ["I", "I · Incomplete"], ["CH", "CH · Cheated"], ["DR", "DR · Dropped"]].map((o) => `<option value="${o[0]}" ${o[0] == flag ? "selected" : ""}>${o[1]}</option>`).join("")}</select></label></div>
<div><b>Comment</b><br><textarea id="fg_c" rows="6" style="width:100%;padding:6px;border:1px solid var(--ln)">${esc(cm)}</textarea></div>
<div class="bar"><button class="btn sv" onclick="fgSave(0)">Save</button><button class="btn" onclick="fgSave(1)">Save &amp; Next Student</button><button class="btn" onclick="rndOpen()">Random / Quiz Fill</button> <button class="btn s" onclick="fgClose()">Close</button></div>
<p><small class="n">Student average: ${RG(g.pct)} · Multiplier ${am(a)}${nc(c, a) ? " (not counted)" : ""}. Flags: M, X, L, T, I, CH. Late, Turned in and Incomplete add to the number (for example 85L).</small></p></div></div></div></div>`;
}
function fgSave(nx) {
  const c = C(), sid = FG.sid, aid = FG.aid, n = $("#fg_n").value.trim(), f = $("#fg_f").value, cm = $("#fg_c").value;
  const val = ["M", "X", "CH"].includes(f) ? f : (n !== "" ? n : "") + f;
  wv(c, sid, aid, val);
  c.cm2 = c.cm2 || {};
  (c.cm2[sid] = c.cm2[sid] || {})[aid] = cm;
  save();
  if (nx) {
    const ss = stu(c), i = ss.findIndex((x) => x.id == sid);
    FG.sid = ss[(i + 1) % ss.length].id;
  }
  R();
  fgDraw();
  pop("Saved");
}
function fgClose() {
  FG = null;
  $("#md").innerHTML = "";
  R();
}
function ctHide() {
  const e = $("#cx");
  if (e) e.style.display = "none";
}
function ctApply(f) {
  if (!CT || !CTI) return;
  const q = P(CTI.value.trim()), base = q.n != null ? String(q.n) : "";
  CTI.value = f === "" ? "" : ["M", "X", "CH"].includes(f) ? f : base + f;
  setSc(CT.aid, CT.sid, CTI);
  ctHide();
}
document.addEventListener("contextmenu", (e) => {
  const inp = e.target.closest && e.target.closest("td.c0 input");
  if (!inp || inp.readOnly || inp.disabled) return;
  const m = parseOn(inp);
  if (!m) return;
  e.preventDefault();
  CT = m;
  CTI = inp;
  const it = [["M", "Missing (M)"], ["X", "Exempt (X)"], ["L", "Late (L)"], ["T", "Turned In (T)"], ["I", "Incomplete (I)"], ["CH", "Cheated (CH)"], ["DR", "Dropped (DR)"], ["-"], ["", "Clear score"], ["-"], ["OPEN", "Fill Grades window…"]];
  const cx = $("#cx");
  cx.innerHTML = it.map((x) => x[0] == "-" ? '<div class="sep"></div>' : x[0] == "OPEN" ? `<div onclick="ctHide();fgOpen(CT.sid,CT.aid)">${x[1]}</div>` : `<div onclick="ctApply('${x[0]}')">${x[1]}</div>`).join("");
  cx.style.left = Math.min(e.clientX, innerWidth - 200) + "px";
  cx.style.top = Math.min(e.clientY, innerHeight - 240) + "px";
  cx.style.display = "block";
});
document.addEventListener("dblclick", (e) => {
  const inp = e.target.closest && e.target.closest("td.c0 input");
  if (!inp || inp.readOnly || inp.disabled) return;
  const m = parseOn(inp);
  if (m) fgOpen(m.sid, m.aid);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest || !e.target.closest("#cx")) ctHide();
});
const GB_DIRECTIONS = { ArrowUp: [-1, 0], ArrowDown: [1, 0], Enter: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") {
    ctHide();
    if (FG) fgClose();
    return;
  }
  const el = document.activeElement, td = el == null ? void 0 : el.closest("td.c0");
  if (!td || el.tagName != "INPUT" || el.readOnly || el.disabled || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!Object.prototype.hasOwnProperty.call(GB_DIRECTIONS, e.key)) return;
  const [dy, dx] = GB_DIRECTIONS[e.key], rows = td.closest("table").rows;
  let row = td.parentNode.rowIndex + dy, col = td.cellIndex + dx;
  while (rows[row] && rows[row].cells[col]) {
    const cell = rows[row].cells[col];
    if (!cell.classList.contains("c0")) return;
    const target = cell.querySelector("input");
    if (target && !target.readOnly && !target.disabled) {
      e.preventDefault();
      target.focus({ preventScroll: true });
      target.select();
      gbRevealScore(cell);
      return;
    }
    row += dy;
    col += dx;
  }
});
const _att = PG.att;
PG.att = function() {
  if (D.classes.length) {
    const c = C(), key = c.id + "|" + dt;
    D.att[key] = D.att[key] || {};
    stu(c).forEach((s) => {
      const v = D.att[key][s.id] = D.att[key][s.id] || {};
      if (!v.s) v.s = "P";
    });
  }
  return _att();
};
let AM = "t", AS = null;
const _asgT = PG.asg;
PG.asg = function() {
  if (!D.classes.length) return noC();
  const c = C(), seg = `<div class="seg"><span class="${AM == "t" ? "on" : ""}" onclick="AM='t';R()">Teacher</span><span class="${AM == "s" ? "on" : ""}" onclick="AM='s';R()">Student</span></div>`;
  if (AM != "s") return _asgT().replace('<div class="bar">', '<div class="bar">' + seg);
  const ss = stu(c), as = c.as.filter((a) => tm(a) == T).sort(cmpA);
  if (!ss.find((x) => x.id == AS)) AS = ss[0] && ss[0].id;
  const rows = as.map((a) => {
    const v = (c.sc[AS] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[AS] || {})[a.id] || "";
    return `<tr style="cursor:pointer" onclick="asPop('${a.id}')"><td><span class="lnk">${esc(a.name)}</span>${nc(c, a) ? ' <small class="n">(not counted)</small>' : ""}</td><td>${esc(kof(c, a).name)}</td><td>${fd(a.due)}</td><td>${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</td><td>${chips(v) || "—"}</td><td>${cm ? esc(cm.length > 50 ? cm.slice(0, 50) + "…" : cm) : '<span class="n">—</span>'}</td></tr>`;
  }).join("");
  return `<h2>Assignments</h2><div class="bar">${csel()}${seg}<label>Student <select onchange="AS=this.value;R()">${ss.map((x) => `<option value="${x.id}" ${x.id == AS ? "selected" : ""}>${esc(x.name)}  —  ${gNum(calc(c, x.id).pct)}</option>`).join("")}</select></label><label>Term ${psel()}</label></div>
${ss.length ? `<div class="card">${esc(c.name)} · Class score for ${esc((D.st.find((x) => x.id == AS) || {}).name || "")}: <b>${RG(calc(c, AS).pct)}</b></div><div class="ov"><table class="al"><thead><tr><th>Assignment</th><th>Category</th><th>Due</th><th>Score</th><th>Flags</th><th>Comment</th></tr></thead><tbody>${rows || "<tr><td colspan=6>No assignments this term</td></tr>"}</tbody></table></div>` : '<div class="card">No students in this class.</div>'}`;
};
function asPop(aid) {
  studentAssignmentDrawer(aid, AS, false);
}
function FU(p) {
  return p == null ? "—" : p.toFixed(2) + "%";
}
const _calc = calc;
calc = function(c, sid, t, ids) {
  const g = _calc.apply(null, arguments), mx = +c.maxPts || 100;
  if (g.pct != null && g.pct > mx) {
    g.pct = mx;
    g.E = g.T * mx / 100;
  }
  return g;
};
function stBody(c, sid, click) {
  const ps = per().filter((p) => (c.pv || {})[p[0]] !== false);
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "";
    return `<div class="ar" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<span style="flex:1"><b>${esc(a.name)}</b>${am(a) != 1 ? `<br><small class="n">Multiplier: ${am(a)}</small>` : ""}${nc(c, a) ? '<br><small class="n">(not included in the grade calculation)</small>' : ""}${cm ? `<br><small class="n">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small>` : ""}</span><span class="d">Due: ${fd(a.due)}</span><span class="sc2">${chips(v)} ${q.n != null ? q.n + "/" + a.pts : ""}</span><span style="font-size:18px">›</span></div>`;
  };
  const boxes = `<div class="pbx">${ps.map((p) => `<div class="pb"><small>${p[0]} · ${p[1]}</small><b>${RG(calc(c, sid, p[0]).pct)}</b></div>`).join("")}<div class="pb"><small>Final Avg</small><b>${RG(calc(c, sid, T).pct)}</b></div></div>`;
  const panels = ps.map((p) => {
    const g = calc(c, sid, p[0]);
    return `<details class="pn" ${p[0] == T || T == "S1" ? "open" : ""}><summary class="ps"><span>(${p[0]}) ${p[1]}</span><span style="display:flex;align-items:center;gap:14px;margin-left:auto"><span style="text-align:right;line-height:1.15;font-weight:${D.closed[p[0]] ? 700 : 400}">${gNum(g.pct)}${D.closed[p[0]] ? "" : '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>'}</span><span><i style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal">i</i></span></span></summary>${c.cats.map((k) => {
      const as = c.as.filter((a) => a.cat == k.id && tm(a, p[0]) == p[0] && a.portal !== false && !a.draft).sort(cmpA);
      if (!as.length) return "";
      const r = g.r[k.id];
      return `<details class="cd"><summary class="cs"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span>${+r.e.toFixed(1)}/${+r.p.toFixed(1)} (${FU(r.pct)})<b class="sg"></b></span></summary>${as.map(row).join("")}</details>`;
    }).join("") || '<div class="ar" style="cursor:default">No assignments</div>'}</details>`;
  }).join("");
  return boxes + panels;
}
PG.gr = function() {
  const s = D.st.find((x) => x.id == U.id);
  if (!mine().length) return '<div class="card">You are not enrolled in any classes yet.</div>';
  if (!sel) return `<h2>Classes</h2><div class="g3">${mine().map((c2) => {
    const g = calc(c2, s.id, D.cur);
    return `<div class="card"><h3>${esc(c2.name)}</h3><small>${esc(c2.per)}</small><div class="big">${gNum(g.pct)}</div><span class="lnk" onclick="cid='${c2.id}';sel=1;R()">Open</span></div>`;
  }).join("")}</div>`;
  const c = C();
  return `<div class="stc"><div style="display:flex;justify-content:space-between;align-items:center"><span>Term <b>${T}</b> <small class="n">(${PD[T] || ""})</small></span><span class="lnk" onclick="stMenu()">Settings ⌄</span></div><div id="stm" style="display:none;text-align:right;margin:4px 8px;font-size:12px"><span class="lnk" onclick="sel=null;R()">‹ All classes</span> &nbsp;·&nbsp; <span class="lnk" onclick="out()">Log out</span></div><div class="ct">${esc(c.name)}</div>${stBody(c, s.id, "openMd")}</div>`;
};
const _asg2 = PG.asg;
PG.asg = function() {
  if (!D.classes.length || AM != "s") return _asg2();
  const c = C(), ss = stu(c);
  if (!ss.find((x) => x.id == AS)) AS = ss[0] && ss[0].id;
  const seg = `<div class="seg"><span onclick="AM='t';R()">Teacher</span><span class="on">Student</span></div>`;
  return `<h2>Assignments</h2><div class="bar">${csel()}${seg}<label>Student <select onchange="AS=this.value;R()">${ss.map((x) => `<option value="${x.id}" ${x.id == AS ? "selected" : ""}>${esc(x.name)}  —  ${gNum(calc(c, x.id).pct)}</option>`).join("")}</select></label><label>Term ${psel()}</label></div>
${ss.length ? `<div class="stc" style="margin:0"><div>Viewing as <b>${esc(D.st.find((x) => x.id == AS).name)}</b></div><div class="ct">${esc(c.name)}</div>${courseGradesPanel(c, AS, "asPop", gradeTerm())}</div>` : '<div class="card">No students in this class.</div>'}`;
};
document.addEventListener("dragstart", (e) => {
  const t = e.target;
  if (t && t.closest && t.closest("svg,img,a,button,nav,summary,th,.ib")) e.preventDefault();
});
const LOGO0 = (z) => `<svg width="{z}" height="{z}" viewBox="0 0 40 40"><defs><linearGradient id="gw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6dc4a"/><stop offset="1" stop-color="#4f9a1e"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="11" fill="#fff"/><rect x="3.5" y="3.5" width="33" height="33" rx="9" fill="url(#gw)"/><path d="M28 14.5A10.5 10.5 0 1 0 30.5 22H21" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 20.5l3.6 3.6 7.4-8.4" fill="none" stroke="#1a5fa8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>`.replace(/{z}/g, z);
function goHome() {
  if (!U) return;
  sel = null;
  closeDr();
  md();
  pg = U.role == "t" ? "cc" : "td";
  R();
}
(function() {
  const svg = LOGO(64).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  let l = document.querySelector("link[rel=icon]");
  if (!l) {
    l = document.createElement("link");
    l.rel = "icon";
    document.head.appendChild(l);
  }
  l.type = "image/svg+xml";
  l.href = "data:image/svg+xml," + encodeURIComponent(svg);
})();
const GP = { book: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z", star: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z", bars: "M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" };
function LOGO(z) {
  const o = typeof D !== "undefined" && D && D.icon || {};
  if (o.img) return `<img src="${o.img}" width="${z}" height="${z}" draggable="false" style="border-radius:${Math.round(z * 0.27)}px;object-fit:cover;display:block">`;
  const c = o.c || "#6aae2a", t = o.t || "g", gl = t == "g" ? '<path d="M28 14.5A10.5 10.5 0 1 0 30.5 22H21" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' : `<path transform="translate(5 5) scale(1.25)" fill="#fff" d="${GP[t] || IP[t]}"/>`;
  return `<svg width="${z}" height="${z}" viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="11" fill="#fff"/><rect x="3.5" y="3.5" width="33" height="33" rx="9" fill="${c}"/>${gl}</svg>`;
}
function favUp() {
  let l = document.querySelector("link[rel=icon]");
  if (!l) {
    l = document.createElement("link");
    l.rel = "icon";
    document.head.appendChild(l);
  }
  const o = D && D.icon || {};
  if (o.img) {
    l.type = "image/png";
    l.href = o.img;
  } else {
    l.type = "image/svg+xml";
    l.href = "data:image/svg+xml," + encodeURIComponent(LOGO(64).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '));
  }
}
function icSet(f, v) {
  D.icon = Object.assign({ t: "g", c: "#6aae2a" }, D.icon || {});
  D.icon[f] = v;
  if (f == "t") D.icon.img = "";
  save();
  favUp();
  R();
}
function icReset() {
  D.icon = null;
  save();
  favUp();
  R();
  pop("Icon reset");
}
function icUp(inp) {
  const f = inp.files && inp.files[0];
  if (!f) return;
  if (!/^image\//.test(f.type)) return pop("Choose an image file");
  const fr = new FileReader();
  fr.onload = () => {
    const im = new Image();
    im.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 128;
      const x = cv.getContext("2d"), m = Math.min(im.width, im.height), sx = (im.width - m) / 2, sy = (im.height - m) / 2;
      x.drawImage(im, sx, sy, m, m, 0, 0, 128, 128);
      D.icon = Object.assign({ t: "g", c: "#6aae2a" }, D.icon || {});
      D.icon.img = cv.toDataURL("image/png");
      save();
      favUp();
      R();
      pop("Icon updated");
    };
    im.onerror = () => pop("Could not read that image");
    im.src = fr.result;
  };
  fr.readAsDataURL(f);
}
function iconCard() {
  const o = D.icon || { t: "g", c: "#6aae2a" };
  return `<div class="card"><h3>App Icon</h3><div class="bar"><span>Current:</span>${LOGO(44)}</div><p><b>Style</b></p><div>${["g", "check", "book", "star", "bars"].map((t) => `<span class="icp ${!o.img && (o.t || "g") == t ? "on" : ""}" onclick="icSet('t','${t}')">${LOGO0(0) && ""}${(() => {
    const sv = D.icon;
    D.icon = { t, c: o.c || "#6aae2a" };
    const h = LOGO(40);
    D.icon = sv;
    return h;
  })()}</span>`).join("")}</div>
<div class="bar"><label><b>Color</b> <input type="color" value="${o.c || "#6aae2a"}" onchange="icSet('c',this.value)" style="width:50px;height:32px;padding:0"></label><label class="btn s" style="cursor:pointer">Upload custom image<input type="file" accept="image/*" style="display:none" onchange="icUp(this)"></label><button class="btn s" onclick="icReset()">Reset to default</button></div>
<small class="n">Your icon shows in the header, on the login screen and as the browser tab icon. Uploaded images are cropped square and shrunk to 128px. Press Save to keep it.</small></div>`;
}
const _set19 = PG.set;
PG.set = function() {
  const h = _set19(), m = '<div class="card"><h3>Letter Grade Scale</h3>';
  return h.includes(m) ? h.replace(m, iconCard() + m) : h + iconCard();
};
setTimeout(favUp, 0);
function favG(c) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M35.3 12.7A16 16 0 1 0 40 24H26" fill="none" stroke="${c}" stroke-width="6.5" stroke-linejoin="miter"/></svg>`;
}
function favUp() {
  let l = document.querySelector("link[rel=icon]");
  if (!l) {
    l = document.createElement("link");
    l.rel = "icon";
    document.head.appendChild(l);
  }
  const o = D && D.icon || {};
  if (o.img) {
    l.type = "image/png";
    l.href = o.img;
  } else {
    l.type = "image/svg+xml";
    l.href = "data:image/svg+xml," + encodeURIComponent(favG(o.c || "#6aae2a"));
  }
}
function scTxt(v) {
  if (!String(v == null ? "" : v).trim()) return "Not scored yet";
  const q = P(v);
  return q.n != null ? q.n : "—";
}
function flagsH(v) {
  return P(v).f.map((f) => `<span class="ch ${f}">${FN[f] || f}</span>`).join("");
}
function stBody(c, sid, click) {
  const ps = per().filter((p) => (c.pv || {})[p[0]] !== false);
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    const notes2 = (mu != 1 && mu != 0 ? `<small class="n">Multiplier: ${mu}</small>` : "") + (nc(c, a) ? '<small class="n">(not included in the grade calculation)</small>' : "");
    return `<div class="arw" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b>${notes2 ? `<div class="arm">${notes2}</div>` : ""}${cm ? `<div class="arm"><small class="cmp">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small></div>` : ""}</div><span class="ard">Due: ${fd(a.due)}</span><span class="arf">${flagsH(v)}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
  };
  return ps.map((p) => {
    const g = calc(c, sid, p[0]);
    return `<details class="pn" ${p[0] == T || T == "S1" ? "open" : ""}><summary class="ps"><span>(${p[0]}) ${p[1]}</span><span style="display:flex;align-items:center;gap:14px;margin-left:auto"><span style="text-align:right;line-height:1.15;font-weight:${D.closed[p[0]] ? 700 : 400}">${gNum(g.pct)}${D.closed[p[0]] ? "" : '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>'}</span><span><i style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal">i</i></span></span></summary>${c.cats.map((k) => {
      const as = c.as.filter((a) => a.cat == k.id && tm(a, p[0]) == p[0] && a.portal !== false && !a.draft).sort(cmpA);
      if (!as.length) return "";
      return `<details class="cd"><summary class="arh"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span class="sg"></span></summary>${as.map(row).join("")}</details>`;
    }).join("") || '<div class="ar" style="cursor:default">No assignments</div>'}</details>`;
  }).join("");
}
function P(v) {
  v = String(v == null ? "" : v).toUpperCase();
  const f = (v.match(/[A-Z]+/g) || []).map((x) => x === "C" ? "CH" : x);
  const n = parseFloat(v.replace(/[A-Z]+/g, " "));
  return { f, n: isNaN(n) ? null : n, z: f.includes("M") || f.includes("CH"), x: f.includes("X") || f.includes("DR") };
}
function cellCls(c, a, v) {
  const q = P(v);
  if (q.f.includes("DR")) return "score-dropped";
  if (q.x) return "x";
  if (q.z) return c.preset == "colored" ? "f" : "m";
  return c.preset == "colored" && q.n != null && a.pts > 0 ? L(q.n / a.pts * 100, c) == "F" ? "f" : "p" : "";
}
function paint1(inp) {
  const td = inp.parentNode;
  if (!td || !td.classList) return;
  const m = parseOn(inp), c = C(), q = P(inp.value);
  td.querySelectorAll("i.ind").forEach((e) => e.remove());
  const cm = m && c ? ((c.cm2 || {})[m.sid] || {})[m.aid] || "" : "";
  if (q.f.includes("T")) td.insertAdjacentHTML("beforeend", '<i class="ind t" title="Turned In"></i>');
  if (q.f.includes("M")) td.insertAdjacentHTML("beforeend", '<i class="ind m" title="Missing"></i>');
  if (cm) td.insertAdjacentHTML("beforeend", '<i class="ind c" title="Comment"></i>');
  td.classList.toggle("fl-L", q.f.includes("L"));
  td.classList.toggle("fl-DR", q.f.includes("DR"));
}
function paintAll() {
  document.querySelectorAll("td.c0 input").forEach(paint1);
}
const _setSc24 = setSc;
setSc = function(aid, sid, el) {
  _setSc24(aid, sid, el);
  paint1(el);
};
const RBp = R;
R = function() {
  RBp();
  paintAll();
};
window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "You have unsaved changes. Leave this page?";
    return e.returnValue;
  }
});
PER.p4 = [["S1-4.5", "4 1/2 Week Progress"], ["S1-9", "9 Week Progress"], ["S1-13.5", "13 1/2 Weeks Progress"], ["S1-18", "18 Week Progress"]];
MODES.p4 = "4 Progress (4.5 / 9 / 13.5 / 18 wk)";
PD["S1-4.5"] = "08/05/2026 - 09/25/2026";
PD["S1-9"] = "08/05/2026 - 10/23/2026";
PD["S1-13.5"] = "08/05/2026 - 12/04/2026";
PD["S1-18"] = "08/05/2026 - 12/18/2026";
function gradeTerm(term = T) {
  return D.mode == "p4" ? String(term || D.cur).startsWith("S2") ? "S2" : "S1" : term || D.cur;
}
function gradePeriods(term) {
  return D.mode == "p4" ? P4L.map(([week, label]) => [gradeTerm(term) + "-" + week, label]) : per();
}
function progressWeight(c, code) {
  var _a;
  return Number((_a = (c.pw || {})[code]) != null ? _a : 100);
}
function postedGrade(c, sid, code) {
  return ((c.post || {})[code] || {})[sid];
}
const finalMode = (c) => c.fa == "weighted" ? "weighted" : "current";
function legacyFinalTerm(c) {
  if (c.sem == "S1" || c.sem == "S2") return c.sem;
  const terms = new Set(c.as.map(semOfA));
  return terms.size == 1 && terms.has("S2") ? "S2" : "S1";
}
function finalGrade(c, sid, term = T) {
  const code = gradeTerm(term), post = c.post || {};
  const key = D.mode != "p4" ? "FINAL" : post[code + "-FINAL"] ? code + "-FINAL" : legacyFinalTerm(c) == code ? "FINAL" : null;
  const mode = key && (c.finalModes || {})[key];
  const value = key && (!mode || mode == finalMode(c)) ? (post[key] || {})[sid] : null;
  return { value: value != null ? value : finalAvg(c, sid, term), submitted: value != null };
}
function finalAvg(c, sid, term = T) {
  var _a;
  if (c.fa != "weighted") return calc(c, sid, gradeTerm(term)).pct;
  let weighted = 0, totalWeight = 0;
  for (const [code] of gradePeriods(term)) {
    const weight = progressWeight(c, code);
    if ((c.pi || {})[code] === false || !Number.isFinite(weight) || weight <= 0) continue;
    const value = (_a = postedGrade(c, sid, code)) != null ? _a : postCalc(c, sid, code).pct;
    if (value == null) continue;
    weighted += value * weight;
    totalWeight += weight;
  }
  return totalWeight > 0 ? Math.min(weighted / totalWeight, +c.maxPts || 100) : null;
}
function pwSet(code, v) {
  const c = C(), weight = Number(v);
  if (!c || !Number.isFinite(weight) || weight < 0) return;
  c.pw = Object.assign({}, c.pw || {});
  c.pw[code] = weight;
  save();
  R();
}
function giOpen(cid2, sid) {
  const c = D.classes.find((x) => x.id == cid2);
  if (!c) return;
  const fa = c.fa || "current";
  dr(`<div class="dh"><div><b>Grading Information</b><br><small class="n">${esc(T)} · ${esc(c.name)}</small></div><span class="lnk" onclick="closeDr()">✕</span></div>
<div class="sec"><div class="hh">Calculation Setup</div><div class="rr"><span><b>Final Avg</b><br><small class="n">${fa == "weighted" ? "Weighted · recommended for AP / Honors" : "Current Average · follows the current overall gradebook grade"}</small></span><b>${gNum(finalAvg(c, sid))}</b></div></div>
<div class="sec"><div class="hh">Progress Report Weights</div>${per().filter((p) => (c.pv || {})[p[0]] !== false).map((p) => {
    var _a;
    return `<div class="rr"><span><b>(${p[0]}) ${p[1]}</b><br><small class="n">Weight: ${+((_a = (c.pw || {})[p[0]]) != null ? _a : 100)} · ${gNum(calc(c, sid, p[0]).pct)}</small></span></div>`;
  }).join("")}</div></div>`);
}
function finalPanel(c, sid) {
  return `<div class="pn"><div class="ps"><span>(S1) Final Avg</span><span><i onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}')" style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal;cursor:pointer">i</i></span></div></div>`;
}
const _stBody26 = stBody;
stBody = function(c, sid, click) {
  return _stBody26(c, sid, click) + finalPanel(c, sid);
};
function gNum(p) {
  return p == null ? "" : Math.round(p);
}
function pfSet(code, k, v) {
  const c = C();
  if (!c) return;
  c[k] = Object.assign({}, c[k] || {});
  c[k][code] = v;
  save();
  R();
}
function finalPanel(c, sid) {
  const cl = !!D.closed[T], v = finalAvg(c, sid);
  return `<div class="pn"><div class="ps"><span>(S1) Final Avg</span><span style="display:flex;align-items:center;gap:14px"><span style="text-align:right;line-height:1.15;font-weight:${cl ? 700 : 400}">${gNum(v)}${cl ? "" : '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>'}</span><i onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}')" style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal;cursor:pointer">i</i></span></div></div>`;
}
function gScroll(d) {
  const o = document.querySelector("#app .ov");
  if (o) o.scrollBy({ left: d, behavior: "smooth" });
}
function gbFill() {
  var _a;
  const grid = $(".gb-grid");
  const edge = (_a = grid == null ? void 0 : grid.querySelector(".gb-pinned")) == null ? void 0 : _a.getBoundingClientRect().right;
  const header = (grid == null ? void 0 : grid.scrollLeft) > 0 ? [...grid.querySelectorAll(".gb-assignment")].find((th) => th.getBoundingClientRect().right > edge + 2) : null;
  fgOpen(null, header == null ? void 0 : header.dataset.aid);
}
function paint1(inp) {
  const td = inp.parentNode;
  if (!td || !td.classList) return;
  const q = P(inp.value);
  td.querySelectorAll("i.ind").forEach((e) => e.remove());
  td.classList.toggle("fl-L", q.f.includes("L"));
  td.classList.toggle("fl-DR", q.f.includes("DR"));
}
let PR = null, PU = null, PK = null;
function askPost() {
  const ps = per();
  $("#md").innerHTML = `<div class="mb"><div class="mc" style="max-width:460px"><b>Post Grades</b><p><small class="n">Choose what to post. Posted values are saved as the official progress report grades.</small></p>${ps.map((p) => `<label style="display:block;padding:4px 0"><input type="checkbox" class="pst" value="${p[0]}" ${p[0] == T ? "checked" : ""}> ${p[1]} <small class="n">(${p[0]})</small></label>`).join("")}<label style="display:block;padding:4px 0"><input type="checkbox" id="pst_f" checked> Final Avg</label><div class="bar"><button class="btn sv" onclick="postSel()">Post selected</button><button class="btn s" onclick="md()">Cancel</button></div></div></div>`;
}
function postSel() {
  const c = C(), codes = [...document.querySelectorAll(".pst:checked")].map((e) => e.value), fin = $("#pst_f").checked;
  if (!codes.length && !fin) return pop("Choose at least one");
  c.post = c.post || {};
  codes.forEach((code) => {
    c.post[code] = c.post[code] || {};
    stu(c).forEach((s) => c.post[code][s.id] = calc(c, s.id, code).pct);
  });
  if (fin) {
    c.post.FINAL = c.post.FINAL || {};
    stu(c).forEach((s) => c.post.FINAL[s.id] = finalAvg(c, s.id));
  }
  save();
  md();
  R();
  pop("Grades posted");
}
function askRp(id) {
  PR = id;
  cfm("Generate a new password for this student? The old password will stop working.", "rpGo()");
}
function rpGo() {
  if (PR) rp(PR);
  PR = null;
}
function askUn(id) {
  PU = id;
  cfm("Remove this student from the class? Their grades in this class will be kept but hidden.", "unGo()");
}
function unGo() {
  if (PU) unenr(PU);
  PU = null;
}
function askDelK(id) {
  PK = id;
  cfm("Delete this category? It must have no assignments.", "delKGo()");
}
function delKGo() {
  if (PK) delK(PK);
  PK = null;
}
function ntOpen() {
  const ns = notes();
  dr(`<div class="dh"><div><b>Notifications</b><br><small class="n">${ns.length} new</small></div><span class="lnk" onclick="closeDr()">✕</span></div>${ns.length ? ns.map((x) => `<div class="rr"><span>${x}</span></div>`).join("") : '<div class="rr"><span>You are all caught up.</span></div>'}`);
}
function bell() {
  ntOpen();
}
function appsOpen() {
  const t = U && U.role == "t";
  const tiles = t ? [["cc", "Control Center", "home"], ["gb", "Grade Book", "doc"], ["asg", "Assignments", "doc"], ["att", "Attendance", "check"], ["ro", "Roster", "group"], ["rep", "Progress Reports", "doc"], ["set", "Class Settings", "tune"]] : [["td", "Today", "home"], ["gr", "Grades", "doc"], ["as", "Assignments", "doc"], ["at", "Attendance", "check"]];
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:560px"><div style="display:flex;justify-content:space-between"><b>Apps</b><span class="lnk" onclick="md()">✕</span></div><div class="appg">${tiles.map((x) => `<div class="apt" onclick="md();pg='${x[0]}';sel=null;R()">${ic(x[2], 28, "#1a6fc4")}<span>${x[1]}</span></div>`).join("")}<div class="apt" onclick="md();calcOpen()">${ic("tune", 28, "#1a6fc4")}<span>Grade Calculator</span></div><div class="apt" onclick="md();ntOpen()">${ic("bell", 28, "#1a6fc4")}<span>Notifications</span></div></div></div></div>`;
}
function calcOpen() {
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:560px"><div style="display:flex;justify-content:space-between"><b>Grade Calculator</b><span class="lnk" onclick="md()">✕</span></div>
<h3>Percent</h3><div class="bar"><label>Earned <input id="ca_e" type="number" style="width:100px" oninput="calcRun()"></label> / <label>Possible <input id="ca_p" type="number" style="width:100px" oninput="calcRun()"></label></div>
<h3>Score needed</h3><div class="bar"><label>Points so far <input id="ca_s" type="number" style="width:100px" oninput="calcRun()"></label> <label>Possible so far <input id="ca_q" type="number" style="width:100px" oninput="calcRun()"></label> <label>Remaining points <input id="ca_r" type="number" style="width:100px" oninput="calcRun()"></label> <label>Target % <input id="ca_t" type="number" style="width:100px" oninput="calcRun()"></label></div>
<div id="ca_o" class="card"></div></div></div>`;
}
function calcRun() {
  const v = (id) => parseFloat(($("#" + id) || {}).value);
  let o = "";
  const e = v("ca_e"), p = v("ca_p");
  if (p > 0 && !isNaN(e)) {
    const pc = e / p * 100;
    o += `<div>Percent: <b>${pc.toFixed(2)}%</b> · Letter: <b>${L(pc)}</b></div>`;
  }
  const s2 = v("ca_s"), q = v("ca_q"), r = v("ca_r"), t = v("ca_t");
  if (!isNaN(s2) && !isNaN(q) && !isNaN(r) && !isNaN(t) && r >= 0) {
    const need = t / 100 * (q + r) - s2;
    o += need <= 0 ? `<div>Target already reached.</div>` : need > r ? `<div>Target not reachable: you need ${need.toFixed(1)} points but only ${r} remain.</div>` : `<div>You need <b>${need.toFixed(1)}</b> of ${r} remaining points (${(need / r * 100).toFixed(1)}%).</div>`;
  }
  const el = $("#ca_o");
  if (el) el.innerHTML = o || '<small class="n">Enter values to see results.</small>';
}
function hsync() {
  const o = document.querySelector("#app .ov");
  if (!o) return;
  let h = o.nextElementSibling;
  if (!h || !h.classList.contains("hs")) {
    h = document.createElement("div");
    h.className = "hs";
    h.innerHTML = "<div></div>";
    o.insertAdjacentElement("afterend", h);
    h.onscroll = () => {
      o.scrollLeft = h.scrollLeft;
    };
    o.onscroll = () => {
      h.scrollLeft = o.scrollLeft;
    };
  }
  h.firstChild.style.width = o.scrollWidth + "px";
  h.style.display = o.scrollWidth > o.clientWidth ? "block" : "none";
  h.scrollLeft = o.scrollLeft;
}
const RBq = R;
R = function() {
  RBq();
  hsync();
};
setTimeout(() => {
  if (D && !D.v33) {
    D.mode = "p4";
    D.cur = "S1-18";
    T = D.cur;
    D.closed = {};
    D.v33 = 1;
    try {
      MEM.setItem(K, JSON.stringify(D));
    } catch (e) {
    }
    R();
  }
}, 0);
function rndOpen() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  $("#md").innerHTML = `<div class="mb"><div class="mc" style="max-width:560px"><div style="display:flex;justify-content:space-between"><b>Random / Quiz Fill · ${esc(a.name)}</b><span class="lnk" onclick="md()">✕</span></div>
<div class="bar"><label>Min <input id="rn_min" type="number" value="0" style="width:90px"></label> <label>Max <input id="rn_max" type="number" value="${a.pts}" style="width:90px"></label> <label>Step <select id="rn_st"><option value="1">1</option><option value="5" selected>5s (quiz)</option><option value="0.5">0.5</option></select></label></div>
<div class="bar"><label><input type="checkbox" id="rn_b" checked> Only fill blank scores</label></div>
<div class="bar"><button class="btn s" onclick="rnFill('max')">Full credit</button> <button class="btn s" onclick="rnFill('zero')">Zero all</button> <button class="btn s" onclick="rnFill('avg')">Class average</button> <button class="btn s" onclick="rnFill('round')">Round existing</button></div><div class="bar"><button class="btn" onclick="rndRun()">Fill randomly</button><button class="btn s" onclick="md()">Close</button></div><div id="rn_m"></div></div></div>`;
  rndMeter();
}
function rndRun() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), mn = +$("#rn_min").value, mx = +$("#rn_max").value, st = +$("#rn_st").value || 1, bl = $("#rn_b").checked;
  if (!(mx >= mn)) return pop("Max must be at least min");
  stu(c).forEach((s) => {
    const m = c.sc[s.id] = c.sc[s.id] || {};
    if (bl && String(m[a.id] == null ? "" : m[a.id]).trim() !== "") return;
    const k = Math.floor((mx - mn) / st);
    m[a.id] = String(Math.round((mn + st * Math.floor(Math.random() * (k + 1))) * 100) / 100);
  });
  save();
  R();
  rndMeter();
  pop("Filled");
}
function rndMeter() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), el = $("#rn_m");
  if (!el || !a) return;
  const vals = stu(c).map((s) => {
    const q = P((c.sc[s.id] || {})[a.id]);
    return q.x || q.z || q.n == null ? null : q.n;
  }).filter((x) => x != null);
  if (!vals.length) {
    el.innerHTML = '<div class="card"><small class="n">No scores yet.</small></div>';
    return;
  }
  const mn = Math.min(...vals), mx = Math.max(...vals), av = vals.reduce((x, y) => x + y, 0) / vals.length, pass = vals.filter((v) => a.pts && v / a.pts * 100 >= 60).length / vals.length * 100, pos = a.pts ? Math.min(100, Math.max(0, av / a.pts * 100)) : 0;
  el.innerHTML = `<div class="card"><div>Min <b>${mn}</b> · Average <b>${av.toFixed(1)}</b> · Max <b>${mx}</b> · Passed <b>${pass.toFixed(0)}%</b> <small class="n">(of ${a.pts} pts, pass = 60%)</small></div><div style="position:relative;height:14px;margin-top:12px;border-radius:7px;background:linear-gradient(90deg,#e53935,#fbc02d,#43a047)"><div style="position:absolute;left:calc(${pos}% - 2px);top:-4px;width:4px;height:22px;background:#000;border-radius:2px"></div></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px"><span>0</span><span>${a.pts}</span></div></div>`;
}
function gbFinal() {
  const tb = document.querySelector(".gb-grid table");
  if (!tb || !tb.rows || tb.rows.length < 3 || !C()) return;
  const c = C();
  const h0 = tb.rows[0], h1 = tb.rows[1];
  let ip = [...h0.cells].find((x) => /In Progress/.test(x.textContent));
  if (!ip) return;
  ip.colSpan = (+ip.colSpan || 1) + 1;
  const pct = [...h1.cells].filter((x) => x.textContent.trim() == "%");
  if (pct.length < 2) return;
  const th = document.createElement("th");
  th.innerHTML = "Final<br>Avg";
  pct[1].insertAdjacentElement("afterend", th);
  for (let i = 2; i < tb.rows.length; i++) {
    const r = tb.rows[i], hv = r.querySelector(".hv"), m = hv && (hv.getAttribute("onclick") || "").match(/openS\('([^']+)'/);
    if (!m || r.cells.length < 7) continue;
    const td = document.createElement("td");
    td.innerHTML = F(finalAvg(c, m[1]));
    r.cells[6].insertAdjacentElement("afterend", td);
  }
}
const RBr = R;
R = function() {
  RBr();
  gbFinal();
};
function tm(a, t) {
  const tt = t === void 0 ? T : t;
  if (D.mode === "p4" && tt === "S1") return "S1";
  return tm0(a);
}
function calc(c, sid, t = T, ids) {
  const r = {};
  c.cats.forEach((k) => r[k.id] = { e: 0, p: 0, k });
  c.as.forEach((a) => {
    if (tm(a, t) != t || ids && !ids.has(a.id)) return;
    const q = P((c.sc[sid] || {})[a.id]), k = r[a.cat];
    if (!k || q.x) return;
    const km = k.k.mult == null || k.k.mult === "" ? 1 : +k.k.mult, m = am(a) * km;
    if (!m) return;
    const e = q.z ? 0 : q.n;
    if (e == null) return;
    k.e += e * m;
    k.p += (+a.pts || 0) * m;
  });
  let ws = 0, wt = 0, E = 0, Tp = 0;
  Object.values(r).forEach((k) => {
    E += k.e;
    Tp += k.p;
    k.pct = k.p > 0 ? k.e / k.p * 100 : null;
    if (k.pct != null) {
      const w = (+k.k.weight || 0) * (k.k.mult == null || k.k.mult === "" ? 1 : +k.k.mult);
      ws += w * k.pct;
      wt += w;
    }
  });
  return { pct: wt > 0 ? ws / wt : Tp > 0 ? E / Tp * 100 : null, r, E, T: Tp };
}
function psel() {
  const o = (D.mode === "p4" ? [["S1", "S1 · Overall (all 4 periods)"], ["S2", "S2 · Overall (all 4 periods)"]] : []).concat(per().map((p) => [p[0], p[1] + " (" + p[0] + ")"]));
  return `<select onchange="T=this.value;R()">${o.map((p) => `<option value="${p[0]}" ${p[0] == T ? "selected" : ""}>${esc(p[1])}${D.closed[p[0]] ? " (Closed)" : ""}</option>`).join("")}</select>`;
}
function askPost() {
  const o = (D.mode === "p4" ? [["S1", "Overall S1 (all 4 periods)"]] : []).concat(per().map((p) => [p[0], p[1] + " (" + p[0] + ")"]));
  $("#md").innerHTML = `<div class="mb"><div class="mc" style="max-width:460px"><b>Post Grades</b><p><small class="n">Choose what to post as the official grades.</small></p>${o.map((p) => `<label style="display:block;padding:4px 0"><input type="checkbox" class="pst" value="${p[0]}" ${p[0] == T ? "checked" : ""}> ${p[1]}</label>`).join("")}<label style="display:block;padding:4px 0"><input type="checkbox" id="pst_f" checked> Final Avg</label><div class="bar"><button class="btn sv" onclick="postSel()">Post selected</button><button class="btn s" onclick="md()">Cancel</button></div></div></div>`;
}
setTimeout(() => {
  if (D && !D.v34) {
    D.cur = "S1";
    T = "S1";
    D.v34 = 1;
    try {
      MEM.setItem(K, JSON.stringify(D));
    } catch (e) {
    }
    R();
  }
}, 1);
let RDG = false;
const rv = (id) => {
  const e = document.getElementById(id);
  return e ? e.value : "";
};
function rnScale() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  return Math.max(+rv("rn_max") || 0, a && a.pts || 0, 1);
}
function rnSet(e) {
  const bar = document.getElementById("rn_bar");
  if (!bar) return;
  const r = bar.getBoundingClientRect();
  if (!r.width) return;
  const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), sc = rnScale(), st = +rv("rn_st") || 1, v = Math.round(f * sc / st) * st;
  const tg = document.getElementById("rn_tg");
  if (tg) tg.value = String(Math.round(v * 100) / 100);
  rndMeter();
}
document.addEventListener("pointermove", (e) => {
  if (RDG) rnSet(e);
});
document.addEventListener("pointerup", () => {
  RDG = false;
});
function rndOpen() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  $("#md").innerHTML = `<div class="mb"><div class="mc" style="max-width:560px"><div style="display:flex;justify-content:space-between"><b>Random / Quiz Fill · ${esc(a.name)}</b><span class="lnk" onclick="md()">✕</span></div>
<div class="bar"><label>Min <input id="rn_min" type="number" value="0" style="width:90px" oninput="rndMeter()"></label> <label>Max <input id="rn_max" type="number" value="${a.pts || 100}" style="width:90px" oninput="rndMeter()"></label> <label>Step <select id="rn_st" onchange="rndMeter()"><option value="1">1</option><option value="5" selected>5s (quiz)</option><option value="0.5">0.5</option></select></label></div>
<input type="hidden" id="rn_tg" value="">
<div class="bar"><label><input type="checkbox" id="rn_b" checked> Only fill blank scores</label></div>
<div class="bar"><button class="btn s" onclick="rnFill('max')">Full credit</button> <button class="btn s" onclick="rnFill('zero')">Zero all</button> <button class="btn s" onclick="rnFill('avg')">Class average</button> <button class="btn s" onclick="rnFill('round')">Round existing</button></div><div class="bar"><button class="btn" onclick="rndRun()">Fill randomly</button><button class="btn s" onclick="md()">Close</button></div><div id="rn_m"></div></div></div>`;
  rndMeter();
}
function rndRun() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), mn = +rv("rn_min"), mx = +rv("rn_max"), st = +rv("rn_st") || 1, bl = document.getElementById("rn_b").checked, tv = rv("rn_tg"), tg = tv === "" ? null : +tv;
  if (!(mx >= mn)) return pop("Max must be at least min");
  stu(c).forEach((s) => {
    const m = c.sc[s.id] = c.sc[s.id] || {};
    if (bl && String(m[a.id] == null ? "" : m[a.id]).trim() !== "") return;
    let v;
    if (tg == null) {
      const k = Math.floor((mx - mn) / st);
      v = mn + st * Math.floor(Math.random() * (k + 1));
    } else {
      v = tg + (Math.random() * 2 - 1) * ((mx - mn) / 4);
      v = Math.min(mx, Math.max(mn, v));
      v = Math.round(v / st) * st;
      v = Math.min(mx, Math.max(mn, v));
    }
    m[a.id] = String(Math.round(v * 100) / 100);
  });
  save();
  R();
  rndMeter();
  pop("Filled");
}
function rndMeter() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), el = $("#rn_m");
  if (!el || !a) return;
  const sc = rnScale(), tg = rv("rn_tg"), pct = (v) => Math.min(100, Math.max(0, v / sc * 100));
  const vals = stu(c).map((s) => {
    const q = P((c.sc[s.id] || {})[a.id]);
    return q.x || q.z || q.n == null ? null : q.n;
  }).filter((x) => x != null);
  const st = vals.length ? { mn: Math.min(...vals), mx: Math.max(...vals), av: vals.reduce((x, y) => x + y, 0) / vals.length, ps: vals.filter((v) => v / sc * 100 >= 60).length / vals.length * 100 } : null;
  const hasT = tg !== "" && !isNaN(+tg);
  el.innerHTML = `<div class="card"><div>${st ? `Min <b>${st.mn}</b> · Average <b>${st.av.toFixed(1)}</b> · Max <b>${st.mx}</b> · Passed <b>${st.ps.toFixed(0)}%</b> <small class="n">(pass = 60% of ${sc})</small>` : '<small class="n">No scores yet.</small>'}</div>
<div style="margin-top:8px"><small class="n">Drag on the bar to set a target average${hasT ? ` (target ${tg})` : ""}.</small> ${hasT ? `<span class="lnk" onclick="document.getElementById('rn_tg').value='';rndMeter()">clear target</span>` : ""}</div>
<div id="rn_bar" style="position:relative;height:16px;margin-top:14px;border-radius:8px;background:linear-gradient(90deg,#e53935,#fbc02d,#43a047);cursor:pointer;touch-action:none" onpointerdown="RDG=true;rnSet(event)">
${st ? `<div title="Average" style="position:absolute;left:calc(${pct(st.av)}% - 2px);top:-5px;width:4px;height:26px;background:#000;border-radius:2px;pointer-events:none"></div>` : ""}
${hasT ? `<div title="Target" style="position:absolute;left:calc(${pct(+tg)}% - 8px);top:-14px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid #1565c0;pointer-events:none"></div>` : ""}
</div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:6px"><span>0</span><span>${sc}</span></div></div>`;
}
const qzOn = () => !!(document.getElementById("rn_q") && document.getElementById("rn_q").checked);
const qzN = (a) => Math.max(1, Math.floor(+rv("rn_qn") || a.qn || 1));
function rndOpen() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  $("#md").innerHTML = `<div class="mb"><div class="mc" style="max-width:580px"><div style="display:flex;justify-content:space-between"><b>Random / Quiz Fill · ${esc(a.name)}</b><span class="lnk" onclick="md()">✕</span></div>
<div class="bar"><label><input type="checkbox" id="rn_q" onchange="rndMeter()" ${a.qn ? "checked" : ""}> Quiz graded by questions</label></div>
<div class="bar" id="rn_qb" style="display:${a.qn ? "flex" : "none"}"><label>Questions <input id="rn_qn" type="number" min="1" value="${a.qn || 10}" style="width:90px" oninput="rndMeter()"></label> <span>Points per question: <b id="rn_ppq"></b></span></div>
<div class="bar" id="rn_rb" style="display:${a.qn ? "none" : "flex"}"><label>Min <input id="rn_min" type="number" value="0" style="width:90px" oninput="rndMeter()"></label> <label>Max <input id="rn_max" type="number" value="${a.pts || 100}" style="width:90px" oninput="rndMeter()"></label> <label>Step <select id="rn_st" onchange="rndMeter()"><option value="1">1</option><option value="5" selected>5s (quiz)</option><option value="0.5">0.5</option></select></label></div>
<input type="hidden" id="rn_tg" value="">
<div class="bar"><label><input type="checkbox" id="rn_b" checked> Only fill blank scores</label></div>
<div class="bar"><button class="btn s" onclick="rnFill('max')">Full credit</button> <button class="btn s" onclick="rnFill('zero')">Zero all</button> <button class="btn s" onclick="rnFill('avg')">Class average</button> <button class="btn s" onclick="rnFill('round')">Round existing</button></div><div class="bar"><button class="btn" onclick="rndRun()">Fill randomly</button><button class="btn s" onclick="md()">Close</button></div><div id="rn_m"></div></div></div>`;
  document.getElementById("rn_q").addEventListener("change", () => {
    const q = qzOn();
    document.getElementById("rn_qb").style.display = q ? "flex" : "none";
    document.getElementById("rn_rb").style.display = q ? "none" : "flex";
    rndMeter();
  });
  rndMeter();
}
function rndRun() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), bl = document.getElementById("rn_b").checked, tv = rv("rn_tg"), tg = tv === "" ? null : +tv;
  let gen;
  if (qzOn()) {
    const N = qzN(a), ppq = (a.pts || 0) / N;
    a.qn = N;
    gen = () => {
      let k;
      if (tg == null) k = Math.floor(Math.random() * (N + 1));
      else {
        k = Math.round(tg / (ppq || 1) + (Math.random() * 2 - 1) * (N / 4));
        k = Math.min(N, Math.max(0, k));
      }
      return Math.round(k * ppq * 100) / 100;
    };
  } else {
    const mn = +rv("rn_min"), mx = +rv("rn_max"), st = +rv("rn_st") || 1;
    if (!(mx >= mn)) return pop("Max must be at least min");
    gen = () => {
      let v;
      if (tg == null) {
        const k = Math.floor((mx - mn) / st);
        v = mn + st * Math.floor(Math.random() * (k + 1));
      } else {
        v = tg + (Math.random() * 2 - 1) * ((mx - mn) / 4);
        v = Math.min(mx, Math.max(mn, v));
        v = Math.round(v / st) * st;
        v = Math.min(mx, Math.max(mn, v));
      }
      return Math.round(v * 100) / 100;
    };
  }
  targets(c).forEach((s) => {
    if (bl && String(dv(c, s.id, a.id)).trim() !== "") return;
    wv(c, s.id, a.id, String(gen()));
  });
  save();
  R();
  rndMeter();
  pop("Filled");
}
function rndMeter() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid), el = $("#rn_m");
  if (!el || !a) return;
  const q = qzOn(), N = q ? qzN(a) : 0, ppq = q ? (a.pts || 0) / N : 0;
  if (q) {
    const pp = document.getElementById("rn_ppq");
    if (pp) pp.textContent = Math.round(ppq * 100) / 100 + " pts (" + N + " × " + Math.round(ppq * 100) / 100 + " = " + Math.round(N * ppq * 100) / 100 + ")";
  }
  const sc = q ? Math.max(a.pts || 0, 1) : rnScale(), tg = rv("rn_tg"), pct = (v) => Math.min(100, Math.max(0, v / sc * 100));
  const vals = stu(c).map((s) => {
    const r = P((c.sc[s.id] || {})[a.id]);
    return r.x || r.z || r.n == null ? null : r.n;
  }).filter((x) => x != null);
  const st = vals.length ? { mn: Math.min(...vals), mx: Math.max(...vals), av: vals.reduce((x, y) => x + y, 0) / vals.length, ps: vals.filter((v) => v / sc * 100 >= 60).length / vals.length * 100 } : null;
  const hasT = tg !== "" && !isNaN(+tg);
  const fmtQ = (v) => q && ppq ? ` <small class="n">(≈ ${(v / ppq).toFixed(1)} of ${N} correct)</small>` : "";
  el.innerHTML = `<div class="card"><div>${st ? `Min <b>${st.mn}</b> · Average <b>${st.av.toFixed(1)}</b>${fmtQ(st.av)} · Max <b>${st.mx}</b> · Passed <b>${st.ps.toFixed(0)}%</b> <small class="n">(pass = 60% of ${sc})</small>` : '<small class="n">No scores yet.</small>'}</div>
<div style="margin-top:8px"><small class="n">Drag on the bar to set a target average${hasT ? ` (target ${tg})` : ""}.</small> ${hasT ? `<span class="lnk" onclick="document.getElementById('rn_tg').value='';rndMeter()">clear target</span>` : ""}</div>
<div id="rn_bar" style="position:relative;height:16px;margin-top:14px;border-radius:8px;background:linear-gradient(90deg,#e53935,#fbc02d,#43a047);cursor:pointer;touch-action:none" onpointerdown="RDG=true;rnSet(event)">
${st ? `<div title="Average" style="position:absolute;left:calc(${pct(st.av)}% - 2px);top:-5px;width:4px;height:26px;background:#000;border-radius:2px;pointer-events:none"></div>` : ""}
${hasT ? `<div title="Target" style="position:absolute;left:calc(${pct(+tg)}% - 8px);top:-14px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid #1565c0;pointer-events:none"></div>` : ""}
</div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:6px"><span>0</span><span>${sc}</span></div></div>`;
}
function gbFit() {
  const tb = document.querySelector(".gb-grid table");
  if (!tb || !tb.rows || tb.rows.length < 3 || !C()) return;
  const cells = [...tb.rows[2].cells];
  const asg = cells.map((c, i) => c.classList.contains("c0") ? i : -1).filter((i) => i >= 0);
  if (!asg.length) return;
  const avail = tb.parentNode.clientWidth;
  const ws = cells.map((c) => c.getBoundingClientRect().width);
  ws[0] = avail < 560 ? 132 : 170;
  const fixed = ws.reduce((x, w, i) => asg.includes(i) ? x : x + w, 0);
  const wa = Math.max(84, (avail - fixed) / asg.length);
  const widths = ws.map((w, i) => asg.includes(i) ? wa : w);
  const total = widths.reduce((x, y) => x + y, 0);
  let cg = tb.querySelector("colgroup");
  if (cg) cg.remove();
  cg = document.createElement("colgroup");
  widths.forEach((w) => {
    const col = document.createElement("col");
    col.style.width = Math.floor(w) + "px";
    cg.appendChild(col);
  });
  tb.insertBefore(cg, tb.firstChild);
  tb.style.tableLayout = "fixed";
  tb.style.width = Math.max(avail, Math.floor(total)) + "px";
  tb.querySelectorAll("th").forEach((th) => {
    th.style.whiteSpace = "normal";
    th.style.wordBreak = "break-word";
    th.style.overflow = "hidden";
    th.style.padding = "4px 5px";
  });
  tb.querySelectorAll("td.c0").forEach((td) => {
    td.style.overflow = "hidden";
  });
}
const RBs = R;
R = function() {
  RBs();
  gbFit();
  hsync();
};
window.addEventListener("resize", () => {
  gbFit();
  hsync();
});
const asMode = () => D.as || "draft";
function asSet(v) {
  D.as = v;
  save();
  R();
  pop("Auto save: " + (v == "draft" ? "draft grades" : v == "gb" ? "gradebook" : "off"));
}
function dv(c, sid, aid) {
  const d = c.dr && c.dr[sid];
  return d && d[aid] !== void 0 ? d[aid] : (c.sc[sid] || {})[aid] || "";
}
function draftCount() {
  let n = 0;
  D.classes.forEach((c) => Object.keys(c.dr || {}).forEach((sid) => n += Object.keys(c.dr[sid] || {}).length));
  return n;
}
function svh() {
  const n = draftCount();
  if (n) return "● " + n + " draft grade" + (n > 1 ? "s" : "") + " · not saved to gradebook";
  return dirty ? "● Unsaved changes" : ic("check", 16, "#fff") + " All changes saved";
}
function persistNow() {
  try {
    MEM.setItem(K, JSON.stringify(D));
  } catch (e) {
  }
}
function wv(c, sid, aid, v) {
  v = String(v == null ? "" : v).trim();
  if (asMode() == "gb") {
    (c.sc[sid] = c.sc[sid] || {})[aid] = v;
    if (c.dr && c.dr[sid]) delete c.dr[sid][aid];
    persistNow();
    dirty = false;
    return;
  }
  c.dr = c.dr || {};
  c.dr[sid] = c.dr[sid] || {};
  if (v === ((c.sc[sid] || {})[aid] || "")) {
    delete c.dr[sid][aid];
  } else {
    c.dr[sid][aid] = v;
  }
  if (asMode() == "draft") persistNow();
  else dirty = true;
}
function mergeDrafts() {
  D.classes.forEach((c) => {
    Object.keys(c.dr || {}).forEach((sid) => {
      Object.keys(c.dr[sid] || {}).forEach((aid) => {
        (c.sc[sid] = c.sc[sid] || {})[aid] = c.dr[sid][aid];
      });
    });
    delete c.dr;
  });
}
function commit() {
  const n = draftCount();
  mergeDrafts();
  persistNow();
  dirty = false;
  R();
  pop(n ? n + " draft grade" + (n > 1 ? "s" : "") + " saved to gradebook" : "Saved");
}
function setSc(aid, sid, el) {
  const c = C();
  if (!c) return;
  if (closed()) {
    R();
    return;
  }
  wv(c, sid, aid, el.value);
  const a = c.as.find((x) => x.id == aid);
  if (asMode() == "gb" && a) {
    rowU(c, sid, calc(c, sid));
  }
  const v = dv(c, sid, aid);
  if (a) el.parentNode.className = "c0 " + cellCls(c, a, v);
  el.value = v;
  const t = $("#sv");
  if (t) t.innerHTML = svh();
  paint1(el);
}
function paint1(inp) {
  const td = inp.parentNode;
  if (!td || !td.classList) return;
  const m = parseOn(inp), c = C();
  const d = !!(m && c && c.dr && c.dr[m.sid] && c.dr[m.sid][m.aid] !== void 0);
  if (d) inp.value = c.dr[m.sid][m.aid];
  td.classList.toggle("dft", d);
  const q = P(inp.value);
  td.classList.toggle("fl-L", q.f.includes("L"));
  td.classList.toggle("fl-DR", q.f.includes("DR"));
  td.querySelectorAll("i.ind").forEach((e) => e.remove());
}
function rdOf(c) {
  return Object.assign({ on: false, dp: 0, m: "nearest" }, c && c.rd || {});
}
function rdFmt(v, c) {
  const r = rdOf(c);
  if (!r.on) return v;
  const m = String(v == null ? "" : v).match(/^(-?\d+(?:\.\d+)?)(.*)$/);
  if (!m) return v;
  const n = parseFloat(m[1]), f = Math.pow(10, r.dp), st = r.m == "half" ? 0.5 : 1 / f;
  let x;
  if (r.m == "up") x = Math.ceil(n / st - 1e-9) * st;
  else if (r.m == "down") x = Math.floor(n / st + 1e-9) * st;
  else x = Math.round(n / st) * st;
  if (r.m != "half") x = Math.round(x * f) / f;
  return String(x) + m[2];
}
function rdSet(on, dp, m) {
  const c = C();
  if (!c) return;
  const r = rdOf(c);
  c.rd = { on, dp: dp == null ? r.dp : dp, m: m || r.m };
  save();
  rdAsk();
  R();
}
function rdAsk() {
  const c = C();
  if (!c) return;
  const r = rdOf(c);
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:500px"><div style="display:flex;justify-content:space-between"><b>Round scores?</b><span class="lnk" onclick="md();R()">✕</span></div>
<p><small class="n">No by default. Turn it on to round the scores you enter to a set number of decimal places.</small></p>
<div class="bar"><button class="btn ${r.on ? "s" : "sv"}" onclick="rdSet(false)">No (default)</button> <button class="btn ${r.on ? "sv" : "s"}" onclick="rdSet(true)">Yes</button></div>
${r.on ? `<div style="margin-top:12px"><b>Decimal places</b><div class="bar">${[0, 1, 2].map((d) => `<button class="sqb ${r.dp == d ? "on" : ""}" onclick="rdSet(true,${d},null)">${d}</button>`).join("")}</div>
<b>Method</b><div class="bar">${[["nearest", "Nearest"], ["up", "Round up"], ["down", "Round down"], ["half", "Nearest 0.5"]].map((x) => `<button class="btn ${r.m == x[0] ? "sv" : "s"}" onclick="rdSet(true,null,'${x[0]}')">${x[1]}</button>`).join(" ")}</div>
<div class="bar"><button class="btn" onclick="rdApplyAll()">Apply to existing scores in this class</button></div></div>` : ""}
<div class="bar"><button class="btn s" onclick="md();R()">Done</button></div></div></div>`;
}
function rdApplyAll() {
  const c = C();
  if (!c) return;
  let n = 0;
  stu(c).forEach((s) => {
    const row = c.sc[s.id] || {};
    Object.keys(row).forEach((aid) => {
      const v = row[aid], f = rdFmt(v, c);
      if (f !== v) {
        row[aid] = f;
        n++;
      }
    });
  });
  save();
  md();
  R();
  pop(n + " scores rounded");
}
function wv(c, sid, aid, v) {
  v = rdFmt(String(v == null ? "" : v).trim(), c);
  if (asMode() == "gb") {
    (c.sc[sid] = c.sc[sid] || {})[aid] = v;
    if (c.dr && c.dr[sid]) delete c.dr[sid][aid];
    persistNow();
    dirty = false;
    return;
  }
  c.dr = c.dr || {};
  c.dr[sid] = c.dr[sid] || {};
  if (v === ((c.sc[sid] || {})[aid] || "")) {
    delete c.dr[sid][aid];
  } else {
    c.dr[sid][aid] = v;
  }
  if (asMode() == "draft") persistNow();
  else dirty = true;
}
function rnFill(k) {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  const bl = !!(document.getElementById("rn_b") && document.getElementById("rn_b").checked);
  const vals = stu(c).map((s) => P(dv(c, s.id, a.id)).n).filter((v) => v != null);
  const avg = vals.length ? vals.reduce((x, y) => x + y, 0) / vals.length : 0;
  targets(c).forEach((s) => {
    if (k == "round") {
      const v2 = dv(c, s.id, a.id);
      if (v2 !== "") wv(c, s.id, a.id, v2);
      return;
    }
    if (bl && String(dv(c, s.id, a.id)).trim() !== "") return;
    const v = k == "max" ? a.pts || 0 : k == "zero" ? 0 : k == "avg" ? avg : null;
    if (v !== null) wv(c, s.id, a.id, String(Math.round(v * 100) / 100));
  });
  R();
  rndMeter();
  pop("Done");
}
let RSC = "all", RSEL = /* @__PURE__ */ new Set(), RSA = null;
function targets(c) {
  return RSC == "sel" ? stu(c).filter((s) => RSEL.has(s.id)) : stu(c);
}
function rndOpen() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  if (RSA !== a.id) {
    RSA = a.id;
    RSC = "all";
    RSEL = /* @__PURE__ */ new Set();
  }
  const st = stu(c);
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:640px;max-height:88vh;overflow:auto"><div style="display:flex;justify-content:space-between"><b>Auto Fill · ${esc(a.name)}</b><span class="lnk" onclick="md()">✕</span></div>
<h3>Apply to</h3><div class="bar"><label><input type="radio" name="rsc" ${RSC == "all" ? "checked" : ""} onchange="RSC='all';rndOpen()"> All students</label> <label><input type="radio" name="rsc" ${RSC == "sel" ? "checked" : ""} onchange="RSC='sel';rndOpen()"> Selected students only</label></div>
${RSC == "sel" ? `<div class="bar"><span class="lnk" onclick="RSEL=new Set(stu(C()).map(s=>s.id));rndOpen()">Select all</span> · <span class="lnk" onclick="RSEL=new Set();rndOpen()">Select none</span> · <b>${RSEL.size}</b> selected</div><div style="max-height:180px;overflow:auto;border:1px solid var(--ln);padding:6px">${st.map((s) => `<label style="display:block;padding:3px 0"><input type="checkbox" ${RSEL.has(s.id) ? "checked" : ""} onchange="rsToggle('${s.id}',this.checked)"> ${esc(s.name)} <small class="n">${esc(dv(c, s.id, a.id) || "—")}</small></label>`).join("")}</div>` : ""}
<h3 style="margin-top:12px">Quick fill</h3><div class="bar"><button class="btn s" onclick="rnFill('max')">Full credit</button> <button class="btn s" onclick="rnFill('zero')">Zero</button> <button class="btn s" onclick="rnFill('avg')">Class average</button> <button class="btn s" onclick="rnFill('round')">Round existing</button> <button class="btn s" onclick="rnFill('clear')">Clear</button></div>
<h3 style="margin-top:12px">Rounding</h3><div class="bar"><span>Decimal places</span> ${[0, 1, 2].map((d) => `<button class="sqb ${rdOf(c).on && rdOf(c).dp == d ? "on" : ""}" onclick="afRound(${d},null)">${d}</button>`).join("")}</div><div class="bar"><span>Method</span> ${[["nearest", "Nearest"], ["up", "Round up"], ["down", "Round down"], ["half", "Nearest 0.5"]].map((x) => `<button class="btn ${rdOf(c).on && rdOf(c).m == x[0] ? "sv" : "s"}" onclick="afRound(null,'${x[0]}')">${x[1]}</button>`).join(" ")}</div><div class="bar"><button class="btn s" onclick="afRoundOff()">Rounding off</button> <button class="btn s" onclick="afRoundNow()">Round targets now</button> <small class="n">${rdOf(c).on ? "On · " + rdOf(c).dp + " decimal place(s) · " + { nearest: "nearest", up: "round up", down: "round down", half: "nearest 0.5" }[rdOf(c).m] + ". New scores are rounded as they are entered or filled." : "Off (default). Turn on to round scores."}</small></div><h3 style="margin-top:12px">Random / Quiz</h3>
<div class="bar"><label><input type="checkbox" id="rn_q" onchange="rndMeter()" ${a.qn ? "checked" : ""}> Quiz graded by questions</label></div>
<div class="bar" id="rn_qb" style="display:${a.qn ? "flex" : "none"}"><label>Questions <input id="rn_qn" type="number" min="1" value="${a.qn || 10}" style="width:90px" oninput="rndMeter()"></label> <span>Points per question: <b id="rn_ppq"></b></span></div>
<div class="bar" id="rn_rb" style="display:${a.qn ? "none" : "flex"}"><label>Min <input id="rn_min" type="number" value="0" style="width:90px" oninput="rndMeter()"></label> <label>Max <input id="rn_max" type="number" value="${a.pts || 100}" style="width:90px" oninput="rndMeter()"></label> <label>Step <select id="rn_st" onchange="rndMeter()"><option value="1">1</option><option value="5" selected>5s (quiz)</option><option value="0.5">0.5</option></select></label></div>
<input type="hidden" id="rn_tg" value="">
<div class="bar"><label><input type="checkbox" id="rn_b" checked> Only fill blank scores</label></div>
<div class="bar"><button class="btn" onclick="rndRun()">Fill randomly</button><button class="btn s" onclick="md()">Close</button></div><div id="rn_m"></div></div></div>`;
  document.getElementById("rn_q").addEventListener("change", () => {
    const q = qzOn();
    document.getElementById("rn_qb").style.display = q ? "flex" : "none";
    document.getElementById("rn_rb").style.display = q ? "none" : "flex";
    rndMeter();
  });
  rndMeter();
}
function rsToggle(id, on) {
  if (on) RSEL.add(id);
  else RSEL.delete(id);
  rndOpen();
}
function rnFill(k) {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  const bl = !!(document.getElementById("rn_b") && document.getElementById("rn_b").checked);
  const vals = stu(c).map((s) => P(dv(c, s.id, a.id)).n).filter((v) => v != null);
  const avg = vals.length ? vals.reduce((x, y) => x + y, 0) / vals.length : 0;
  targets(c).forEach((s) => {
    if (k == "round") {
      const v2 = dv(c, s.id, a.id);
      if (v2 !== "") wv(c, s.id, a.id, v2);
      return;
    }
    if (k == "clear") {
      wv(c, s.id, a.id, "");
      return;
    }
    if (bl && String(dv(c, s.id, a.id)).trim() !== "") return;
    const v = k == "max" ? a.pts || 0 : k == "zero" ? 0 : k == "avg" ? avg : null;
    if (v !== null) wv(c, s.id, a.id, String(Math.round(v * 100) / 100));
  });
  R();
  rndMeter();
  pop("Done");
}
function projPaint() {
  const c = C();
  if (!c || !c.dr) return;
  Object.keys(c.dr).forEach((sid) => {
    if (!Object.keys(c.dr[sid] || {}).length) return;
    const sc2 = Object.assign({}, c.sc);
    sc2[sid] = Object.assign({}, c.sc[sid] || {}, c.dr[sid]);
    const cp = Object.assign({}, c, { sc: sc2 });
    const g = calc(cp, sid);
    [["p", "proj", F(g.pct)], ["l", "proj", L(g.pct, c)], ["t", "proj", +g.E.toFixed(2)], ["u", "proj", g.T]].forEach((x) => {
      const e = document.getElementById(x[0] + sid);
      if (e) {
        e.innerHTML = x[2];
        e.classList.add("proj");
      }
    });
  });
}
const RBt = R;
R = function() {
  RBt();
  projPaint();
};
function draftsOpen() {
  const c = C();
  if (!c) return;
  const rows = [];
  stu(c).forEach((s) => {
    const d = (c.dr || {})[s.id] || {};
    Object.keys(d).forEach((aid) => {
      const a = c.as.find((x) => x.id == aid);
      if (a) rows.push([s, a, (c.sc[s.id] || {})[aid] || "—", d[aid]]);
    });
  });
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:620px;max-height:85vh;overflow:auto"><div style="display:flex;justify-content:space-between"><b>Draft grades · ${esc(c.name)}</b><span class="lnk" onclick="md()">✕</span></div>
<p><small class="n">Drafts are yellow in the Grade Book and are not counted until you save. Projected grades show what the grade would be.</small></p>
${rows.length ? `<table class="al" style="width:100%"><thead><tr><th>Student</th><th>Assignment</th><th>Saved</th><th>Draft</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r[0].name)}</td><td>${esc(r[1].name)}</td><td>${esc(r[2])}</td><td><b>${esc(r[3])}</b></td><td><button class="btn s" onclick="dfDiscard('${r[0].id}','${r[1].id}')">Discard</button></td></tr>`).join("")}</tbody></table>
<div class="bar" style="margin-top:12px"><button class="btn sv" onclick="md();commit()">Save all drafts to gradebook</button><button class="btn r" onclick="cfm('Discard all ${rows.length} draft grade(s)?','dfDiscardAll()')">Discard all</button></div>` : '<div class="card">No draft grades in this class.</div>'}
</div></div>`;
}
function dfDiscard(sid, aid) {
  const c = C();
  if (c.dr && c.dr[sid]) {
    delete c.dr[sid][aid];
    if (!Object.keys(c.dr[sid]).length) delete c.dr[sid];
  }
  persistNow();
  draftsOpen();
  R();
  pop("Draft discarded");
}
function dfDiscardAll() {
  const c = C();
  if (c) c.dr = {};
  persistNow();
  md();
  R();
  pop("Drafts discarded");
}
function autoCmp(x, y, ascending = D.so == "old") {
  const dx = x.due || "", dy = y.due || "", nx = x.name || "", ny = y.name || "";
  if (ascending) return dx.localeCompare(dy) || nx.localeCompare(ny);
  return dy.localeCompare(dx) || ny.localeCompare(nx);
}
function soToggle() {
  D.so = D.so == "old" ? "new" : "old";
  save();
  R();
  pop("Order: " + (D.so == "old" ? "oldest first" : "newest first"));
}
const GB_ORDERS = { auto: "Automatic", manual: "Manual", az: "A–Z", za: "Z–A", addedFirst: "Assignment Added First to Last", addedLast: "Assignment Added Last to First" };
const GB_ABBR_LIMIT = 12;
function gbOrder(c) {
  return c && Object.prototype.hasOwnProperty.call(GB_ORDERS, c.ao) ? c.ao : "auto";
}
function ordEnsure(c) {
  const ids = new Set(c.as.map((a) => a.id));
  c.ord = [...new Set((c.ord || []).filter((id) => ids.has(id)).concat([...ids]))];
}
function compareAssignments(c, x, y, oldest) {
  const order = gbOrder(c);
  if (order == "auto") return autoCmp(x, y, oldest);
  if (order == "manual") {
    const left = (c.ord || []).indexOf(x.id), right = (c.ord || []).indexOf(y.id);
    const leftPos = left < 0 ? (c.ord || []).length + c.as.indexOf(x) : left;
    const rightPos = right < 0 ? (c.ord || []).length + c.as.indexOf(y) : right;
    return leftPos - rightPos;
  }
  const cmp = order == "az" || order == "za" ? x.name.localeCompare(y.name, void 0, { sensitivity: "base", numeric: true }) : c.as.indexOf(x) - c.as.indexOf(y);
  return order == "za" || order == "addedLast" ? -cmp : cmp;
}
function cmpA(x, y) {
  return compareAssignments(C(), x, y);
}
function gbAssignments(c) {
  return c.as.filter((a) => tm(a) == T).sort((x, y) => compareAssignments(c, x, y, true));
}
function gbSetOrder(order) {
  var _a, _b;
  const c = C();
  if (!c || !Object.prototype.hasOwnProperty.call(GB_ORDERS, order)) return;
  if (order == "manual" && !((_a = c.ord) == null ? void 0 : _a.length)) c.ord = c.as.slice().sort((x, y) => compareAssignments(c, x, y, true)).map((a) => a.id);
  c.ao = order;
  save();
  R();
  (_b = $(".gb-order")) == null ? void 0 : _b.focus({ preventScroll: true });
}
function moveCol(aid, d) {
  const c = C();
  if (gbOrder(c) != "manual") return;
  ordEnsure(c);
  const visible = gbAssignments(c), i = visible.findIndex((a) => a.id == aid), target = visible[i + d];
  if (i < 0 || !target) return;
  const p = c.ord.indexOf(aid), q = c.ord.indexOf(target.id);
  [c.ord[p], c.ord[q]] = [c.ord[q], c.ord[p]];
  save();
  R();
  const header = [...document.querySelectorAll(".gb-assignment")].find((th) => th.dataset.aid == aid);
  const button = (header == null ? void 0 : header.querySelector('[data-move="' + d + '"]:not(:disabled)')) || (header == null ? void 0 : header.querySelector(".gb-assignment-name"));
  button == null ? void 0 : button.focus({ preventScroll: true });
}
function gbAssignmentHeader(c, a, index, count) {
  const category = kof(c, a), abbr = Array.from(String(a.abbr || "").trim() || a.name);
  const text = abbr.length > GB_ABBR_LIMIT ? abbr.slice(0, GB_ABBR_LIMIT - 1).join("") + "…" : abbr.join("");
  const moves = gbOrder(c) == "manual" ? `<div class="gb-move">
    <button type="button" class="btn s" data-move="-1" aria-label="Move ${esc(a.name)} left" ${index == 0 ? "disabled" : ""} onclick="moveCol('${a.id}',-1)">◀</button>
    <button type="button" class="btn s" data-move="1" aria-label="Move ${esc(a.name)} right" ${index == count - 1 ? "disabled" : ""} onclick="moveCol('${a.id}',1)">▶</button></div>` : "";
  return `<th class="gb-assignment" data-aid="${esc(a.id)}">${moves}<button type="button" class="gb-assignment-name lnk" title="${esc(a.name)}" aria-label="${esc(a.name)}" onclick="openA('${a.id}')">${esc(text)}</button>
<small><span title="${esc(category.name)}">${esc(category.name)}</span> ${c.show && category.weight ? "(" + category.weight + "%) " : ""}×${am(a)}<br><time datetime="${esc(a.due || "")}">${fd(a.due)}</time><br>${a.pts} pts${a.pts == 0 ? " (EC)" : ""}${nc(c, a) ? "<br><b>Not counted</b>" : ""}</small></th>`;
}
function stBody(c, sid, click) {
  const ps = per().filter((p) => (c.pv || {})[p[0]] !== false);
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    const notes2 = (mu != 1 && mu != 0 ? `<small class="n">Multiplier: ${mu}</small>` : "") + (nc(c, a) ? '<small class="n">(not included in the grade calculation)</small>' : "");
    return `<div class="arw" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b>${notes2 ? `<div class="arm">${notes2}</div>` : ""}${cm ? `<div class="arm"><small class="cmp">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small></div>` : ""}</div><span class="ard">Due: ${fd(a.due)}</span><span class="arf">${flagsH(v)}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
  };
  const postV = (code) => {
    const v = ((c.post || {})[code] || {})[sid];
    return v == null ? "" : gNum(v);
  };
  const strip = `<div class="pst">${per().map((p) => `<div><small>${esc(p[1])}</small><b>${postV(p[0])}</b></div>`).join("")}</div>`;
  const body = ps.map((p) => {
    var _a;
    const top = p[0] == "S1-18";
    const list = (top ? c.as.filter((a) => a.portal !== false && !a.draft) : c.as.filter((a) => tm(a, p[0]) == p[0] && a.portal !== false && !a.draft)).sort(cmpA);
    if (!list.length || +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) === 0) return "";
    const num = top ? gNum(calc(c, sid, "S1").pct) : postV(p[0]);
    const cats = c.cats.map((k) => {
      const as = list.filter((a) => a.cat == k.id);
      if (!as.length) return "";
      return `<details class="cd"><summary class="arh"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span class="sg"></span></summary>${as.map(row).join("")}</details>`;
    }).join("");
    return `<details class="pn" ${top ? "open" : ""}><summary class="ps"><span>(S1) ${esc(p[1])}</span><span style="display:flex;align-items:center;gap:14px"><span style="text-align:right;line-height:1.15;font-weight:${top ? 400 : 700}">${num}${top && num !== "" ? '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>' : ""}</span><i style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal">i</i></span></summary>${cats || '<div class="ar" style="cursor:default">No assignments</div>'}</details>`;
  }).join("");
  return strip + body;
}
function stBody(c, sid, click) {
  const ps = per().filter((p) => {
    var _a;
    return (c.pv || {})[p[0]] !== false && +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) !== 0;
  });
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    const notes2 = (mu != 1 && mu != 0 ? `<small class="n">Multiplier: ${mu}</small>` : "") + (nc(c, a) ? '<small class="n">(not included in the grade calculation)</small>' : "");
    return `<div class="arw" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b>${notes2 ? `<div class="arm">${notes2}</div>` : ""}${cm ? `<div class="arm"><small class="cmp">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small></div>` : ""}</div><span class="ard">Due: ${fd(a.due)}</span><span class="arf">${flagsH(v)}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
  };
  const postV = (code) => {
    const v = ((c.post || {})[code] || {})[sid];
    return v == null ? "" : gNum(v);
  };
  const strip = `<div class="pst">${per().map((p) => `<div><small>${esc(p[1])}</small><b>${postV(p[0])}</b></div>`).join("")}</div>`;
  const icon = '<i style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal">i</i>';
  const body = ps.map((p) => {
    const top = p[0] == "S1-18";
    if (!top) {
      return `<div class="pn"><div class="ps"><span>(S1) ${esc(p[1])}</span><span class="pright"><span class="pnum"><b>${postV(p[0])}</b></span>${icon}</span></div></div>`;
    }
    const list = c.as.filter((a) => a.portal !== false && !a.draft).sort(cmpA);
    const num = gNum(calc(c, sid, "S1").pct);
    const head = `<span>(S1) ${esc(p[1])}</span><span class="pright"><span class="pnum">${num}${num !== "" ? "<small>In-progress</small>" : ""}</span>${icon}</span>`;
    if (!list.length) return `<div class="pn"><div class="ps">${head}</div></div>`;
    const cats = c.cats.map((k) => {
      const as = list.filter((a) => a.cat == k.id);
      if (!as.length) return "";
      return `<details class="cd"><summary class="arh"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span class="sg"></span></summary>${as.map(row).join("")}</details>`;
    }).join("");
    return `<details class="pn" open><summary class="ps">${head}</summary>${cats}</details>`;
  }).join("");
  return strip + body;
}
function stMenu() {
  const e = document.getElementById("stm");
  if (e) e.style.display = e.style.display == "block" ? "none" : "block";
}
function giOpen(cid2, sid, term = SEMV()) {
  const c = clsOf(cid2);
  if (!c) return;
  const weighted = c.fa == "weighted", z = c.scale || DSC, final = finalGrade(c, sid, term);
  const key = [["A", z.A], ["B", z.B], ["C", z.C], ["D", z.D], ["F", 0]];
  const show = U.role == "t" && $("#dr").classList.contains("sv") ? dr2 : dr;
  const close = show === dr2 ? "dr2X()" : "closeDr()";
  show(`<div class="dh"><div><b>Grading Information</b><br><small class="n">${esc(term)} · ${esc(c.name)}</small></div><button class="xb" aria-label="Close grading information" onclick="${close}">✕</button></div>
<div class="sec"><div class="hh">Grading Key</div><table style="width:100%;border-collapse:collapse"><tr><th style="text-align:left;padding:8px 12px">Grade</th><th style="text-align:left;padding:8px 12px">Min percent</th></tr>${key.map((k) => `<tr><td style="padding:8px 12px;border-top:1px solid var(--ln)">${k[0]}</td><td style="padding:8px 12px;border-top:1px solid var(--ln)">${k[1]}</td></tr>`).join("")}</table></div>
<div class="sec"><div class="hh">Calculation Setup</div><div class="rr"><span><b>Final Avg</b><br><small class="n">${weighted ? "Weighted average of included progress periods" : "Overall gradebook average"}</small></span><span class="pnv">${gv(final.value, final.submitted)}</span></div></div>
${weighted ? `<div class="sec"><div class="hh">Progress Report Weights</div>${gradePeriods(term).filter(([code]) => (c.pv || {})[code] !== false).map(([code, label]) => {
    const saved = postedGrade(c, sid, code), value = saved != null ? saved : postCalc(c, sid, code).pct;
    const included = (c.pi || {})[code] !== false && progressWeight(c, code) > 0;
    return `<div class="rr"><span><b>${esc(label)}</b><br><small class="n">${included ? "Weight " + progressWeight(c, code) : "Excluded"}</small></span><span class="pnv">${gv(value, saved != null)}</span></div>`;
  }).join("")}</div>` : ""}`);
}
function stBody(c, sid, click) {
  const ps = per().filter((p) => {
    var _a;
    return (c.pv || {})[p[0]] !== false && +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) !== 0;
  });
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    const notes2 = (mu != 1 && mu != 0 ? `<small class="n">Multiplier: ${mu}</small>` : "") + (nc(c, a) ? '<small class="n">(not included in the grade calculation)</small>' : "");
    return `<div class="arw" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b>${notes2 ? `<div class="arm">${notes2}</div>` : ""}${cm ? `<div class="arm"><small class="cmp">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small></div>` : ""}</div><span class="ard">Due: ${fd(a.due)}</span><span class="arf">${flagsH(v)}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
  };
  const postV = (code) => {
    const v = ((c.post || {})[code] || {})[sid];
    return v == null ? "" : gNum(v);
  };
  const strip = `<div class="pst">${per().map((p) => `<div><small>${esc(p[1])}</small><b>${postV(p[0])}</b></div>`).join("")}</div>`;
  const hr = (title, val, inprog) => `<span>${title}</span><span style="display:flex;align-items:center;gap:14px"><span style="text-align:right;line-height:1.15;font-weight:${inprog ? 400 : 700}">${val}${inprog && val !== "" ? '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>' : ""}</span><i onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}')" style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal;cursor:pointer">i</i></span>`;
  const body = ps.map((p) => {
    const top = p[0] == "S1-18";
    if (!top) return `<div class="pn"><div class="ps">${hr("(S1) " + esc(p[1]), postV(p[0]), false)}</div></div>`;
    const list = c.as.filter((a) => a.portal !== false && !a.draft).sort(cmpA);
    const num = gNum(calc(c, sid, "S1").pct);
    if (!list.length) return `<div class="pn"><div class="ps">${hr("(S1) " + esc(p[1]), num, true)}</div></div>`;
    const cats = c.cats.map((k) => {
      const as = list.filter((a) => a.cat == k.id);
      if (!as.length) return "";
      return `<details class="cd"><summary class="arh"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span class="sg"></span></summary>${as.map(row).join("")}</details>`;
    }).join("");
    return `<details class="pn" open><summary class="ps">${hr("(S1) " + esc(p[1]), num, true)}</summary>${cats}</details>`;
  }).join("");
  return strip + body;
}
const DST = {};
function dtog(el) {
  DST[el.dataset.k] = el.open;
}
function stBody(c, sid, click) {
  const ps = per().filter((p) => {
    var _a;
    return (c.pv || {})[p[0]] !== false && +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) !== 0;
  });
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    const notes2 = (mu != 1 && mu != 0 ? `<small class="n">Multiplier: ${mu}</small>` : "") + (nc(c, a) ? '<small class="n">(not included in the grade calculation)</small>' : "");
    return `<div class="arw" onclick="${click}('${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b>${notes2 ? `<div class="arm">${notes2}</div>` : ""}${cm ? `<div class="arm"><small class="cmp">${CMI}${esc(cm.length > 60 ? cm.slice(0, 60) + "…" : cm)}</small></div>` : ""}</div><span class="ard">Due: ${fd(a.due)}</span><span class="arf">${flagsH(v)}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
  };
  const postV = (code) => {
    const v = ((c.post || {})[code] || {})[sid];
    return v == null ? "" : gNum(v);
  };
  const strip = `<div class="pst">${per().map((p) => `<div><small>${esc(p[1])}</small><b>${postV(p[0])}</b></div>`).join("")}</div>`;
  const info = `<i title="Grading information" onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}')" style="background:#1271b8;color:#fff;border-radius:50%;width:16px;height:16px;display:inline-block;text-align:center;font-size:11px;font-style:normal;cursor:pointer">i</i>`;
  const hr = (title, val, inprog) => `<span>${title}</span><span style="display:flex;align-items:center;gap:14px"><span style="text-align:right;line-height:1.15;font-weight:${inprog ? 400 : 700}">${val}${inprog && val !== "" ? '<small style="display:block;text-align:right;font-size:9px;font-weight:400;opacity:.75">In-progress</small>' : ""}</span>${info}</span>`;
  const body = ps.map((p) => {
    const top = p[0] == "S1-18";
    if (!top) return `<div class="pn"><div class="ps">${hr("(S1) " + esc(p[1]), postV(p[0]), false)}</div></div>`;
    const list = c.as.filter((a) => a.portal !== false && !a.draft).sort(cmpA);
    const num = gNum(calc(c, sid, "S1").pct);
    if (!list.length) return `<div class="pn"><div class="ps">${hr("(S1) " + esc(p[1]), num, true)}</div></div>`;
    const pk = "p-" + p[0], pOpen = DST[pk] === void 0 ? true : DST[pk];
    const cats = c.cats.map((k) => {
      const as = list.filter((a) => a.cat == k.id);
      if (!as.length) return "";
      const ck = "c-" + p[0] + "-" + k.id;
      return `<details class="cd" data-k="${ck}" ${DST[ck] ? "open" : ""} ontoggle="dtog(this)"><summary class="arh"><span><b>${esc(k.name)}</b>${c.show ? `<br><span style="font-weight:400">Weight: ${k.weight}</span>` : ""}</span><span class="sg"></span></summary>${as.map(row).join("")}</details>`;
    }).join("");
    return `<details class="pn" data-k="${pk}" ${pOpen ? "open" : ""} ontoggle="dtog(this)"><summary class="ps">${hr("(S1) " + esc(p[1]), num, true)}</summary>${cats}</details>`;
  }).join("");
  return strip + body;
}
let FGS = /* @__PURE__ */ new Set(), FGA = /* @__PURE__ */ new Set();
const FGFLAGS = [["", "None"], ["M", "M · Missing"], ["X", "X · Exempt"], ["L", "L · Late"], ["T", "T · Turned in"], ["I", "I · Incomplete"], ["CH", "CH · Cheated"], ["DR", "DR · Dropped"]];
function fgOpen(sid, aid) {
  const c = C();
  if (!c) return pop("Create a class first");
  if (closed()) return pop("Grading period is closed");
  const ss = stu(c), as = pg == "gb" ? gbAssignments(c) : c.as.filter((a) => tm(a) == T).sort(cmpA);
  if (!ss.length || !as.length) return pop("Add students and assignments first");
  if (sid && !ss.some((s) => s.id == sid)) return pop("This student is not available for grading");
  if (aid && !as.some((a) => a.id == aid)) return pop("This assignment is outside the current grading view");
  FG = { sid: sid || ss[0].id, aid: aid || as[0].id };
  FGS = /* @__PURE__ */ new Set([FG.sid]);
  FGA = /* @__PURE__ */ new Set([FG.aid]);
  fgDraw();
}
function fgTog(kind, id, on) {
  const set = kind == "S" ? FGS : FGA;
  if (on) set.add(id);
  else set.delete(id);
  fgDraw();
}
function fgAllS(on) {
  const c = C();
  FGS = on ? new Set(stu(c).map((x) => x.id)) : /* @__PURE__ */ new Set([FG.sid]);
  fgDraw();
}
function fgAllA(on) {
  const c = C();
  FGA = on ? new Set(c.as.filter((a) => tm(a) == T).map((a) => a.id)) : /* @__PURE__ */ new Set([FG.aid]);
  fgDraw();
}
function fgDraw() {
  const c = C(), ss = stu(c), as = pg == "gb" ? gbAssignments(c) : c.as.filter((a2) => tm(a2) == T).sort(cmpA);
  if (!ss.length || !as.length) return fgClose();
  if (!FG || !ss.find((x) => x.id == FG.sid) || !as.find((x) => x.id == FG.aid)) FG = { sid: ss[0].id, aid: as[0].id };
  FGS = new Set([...FGS].filter((id) => ss.some((x) => x.id == id)));
  FGA = new Set([...FGA].filter((id) => as.some((x) => x.id == id)));
  if (!FGS.size) FGS.add(FG.sid);
  if (!FGA.size) FGA.add(FG.aid);
  const s = ss.find((x) => x.id == FG.sid), a = as.find((x) => x.id == FG.aid), v = dv(c, s.id, a.id), q = P(v), flag = ["M", "X", "CH", "L", "T", "I", "DR"].find((f) => q.f.includes(f)) || "", cm = ((c.cm2 || {})[s.id] || {})[a.id] || "";
  const n = FGS.size, m = FGA.size, multi = n * m > 1;
  const sameScore = (() => {
    const vals = [...FGS].flatMap((sid) => [...FGA].map((aid) => dv(c, sid, aid)));
    return vals.every((x) => x === vals[0]) ? vals[0] : null;
  })();
  const shownScore = multi ? sameScore == null ? "" : P(sameScore).n != null && !P(sameScore).f.length ? P(sameScore).n : "" : q.n != null ? q.n : "";
  $("#md").innerHTML = `<div class="mb"><div class="mc fg"><div class="fgh"><b>Fill Grades · ${esc(c.name)} (${T})</b><span class="lnk" onclick="fgClose()">✕ Close</span></div>
<div class="fgb">
<div class="fgc"><div class="fgt"><h3>Students</h3><small><span class="lnk" onclick="fgAllS(true)">All</span> · <span class="lnk" onclick="fgAllS(false)">None</span></small></div>
${ss.map((x) => `<div class="fgi ${x.id == s.id ? "on" : ""}"><input type="checkbox" ${FGS.has(x.id) ? "checked" : ""} onchange="fgTog('S','${x.id}',this.checked)"><span class="fgn" onclick="FG.sid='${x.id}';fgDraw()">${esc(x.name)}</span><small>${gNum(calc(c, x.id).pct)}</small></div>`).join("")}</div>
<div class="fgc"><div class="fgt"><h3>Assignments</h3><small><span class="lnk" onclick="fgAllA(true)">All</span> · <span class="lnk" onclick="fgAllA(false)">None</span></small></div>
${as.map((x) => `<div class="fgi ${x.id == a.id ? "on" : ""}"><input type="checkbox" ${FGA.has(x.id) ? "checked" : ""} onchange="fgTog('A','${x.id}',this.checked)"><span class="fgn" onclick="FG.aid='${x.id}';fgDraw()">${esc(x.name)}</span><small>${esc(kof(c, x).name)} · ${fd(x.due)}</small></div>`).join("")}</div>
<div class="fgr"><h3>${multi ? `${n} student${n > 1 ? "s" : ""} × ${m} assignment${m > 1 ? "s" : ""} selected` : `${esc(s.name)} — ${esc(a.name)}`}</h3>
${multi ? '<p><small class="n">Every selected student and assignment gets these values. A blank box keeps each entry as it is.</small></p>' : ""}
<div class="bar"><label>Score <input id="fg_n" type="number" value="${esc(shownScore)}" style="width:100px"></label> <span>/ ${a.pts} pts</span></div>
<div class="bar"><label>Status <select id="fg_f">${FGFLAGS.map((o) => `<option value="${o[0]}" ${o[0] == flag ? "selected" : ""}>${o[1]}</option>`).join("")}</select></label></div>
<div><b>Comment</b><br><textarea id="fg_c" rows="6" style="width:100%;padding:6px;border:1px solid var(--ln)">${esc(multi ? "" : cm)}</textarea></div>
<div class="bar"><button class="btn sv" onclick="fgSave(0)">${multi ? "Save selected" : "Save"}</button>${multi ? "" : ' <button class="btn" onclick="fgSave(1)">Save &amp; Next Student</button>'} <button class="btn s" onclick="rndOpen()">Random / Quiz Fill</button> <button class="btn s" onclick="fgClose()">Close</button></div>
<p><small class="n">${multi ? "Random / Quiz Fill works on the assignment shown above." : `Student average: ${gNum(calc(c, s.id).pct)} · Multiplier ${am(a)}${nc(c, a) ? " (not counted)" : ""}.`} Flags: M, X, L, T, I, CH, DR. Late, Turned in and Incomplete add to the number (for example 85L).</small></p></div></div></div></div>`;
}
function fgSave(nx) {
  const c = C(), multi = FGS.size * FGA.size > 1, nv = (document.getElementById("fg_n").value || "").trim(), f = document.getElementById("fg_f").value, cm = (document.getElementById("fg_c").value || "").trim();
  let count = 0;
  [...FGS].forEach((sid) => [...FGA].forEach((aid) => {
    let val = null;
    if (f) {
      if (["M", "X", "CH"].includes(f)) val = f;
      else {
        const base = nv !== "" ? nv : P(dv(c, sid, aid)).n != null ? String(P(dv(c, sid, aid)).n) : "";
        val = base + f;
      }
    } else if (nv !== "") val = nv;
    else if (!multi) val = "";
    if (val !== null) {
      wv(c, sid, aid, val);
      count++;
    }
    if (cm !== "" || !multi) {
      c.cm2 = c.cm2 || {};
      (c.cm2[sid] = c.cm2[sid] || {})[aid] = cm;
    }
  }));
  save();
  if (nx && !multi) {
    const ss = stu(c), i = ss.findIndex((x) => x.id == FG.sid);
    FG.sid = ss[(i + 1) % ss.length].id;
    FGS = /* @__PURE__ */ new Set([FG.sid]);
  }
  R();
  fgDraw();
  pop(count + " entr" + (count == 1 ? "y" : "ies") + " saved");
}
function afSnap() {
  const q = document.getElementById("rn_q"), b = document.getElementById("rn_b");
  return { min: rv("rn_min"), max: rv("rn_max"), st: rv("rn_st"), qn: rv("rn_qn"), tg: rv("rn_tg"), q: q ? q.checked : void 0, b: b ? b.checked : void 0 };
}
function afRestore(z) {
  const set = (id, v) => {
    const e = document.getElementById(id);
    if (e && v !== void 0) e.value = v;
  };
  set("rn_min", z.min);
  set("rn_max", z.max);
  set("rn_st", z.st);
  set("rn_qn", z.qn);
  set("rn_tg", z.tg);
  const q = document.getElementById("rn_q"), b = document.getElementById("rn_b");
  if (q && z.q !== void 0) q.checked = z.q;
  if (b && z.b !== void 0) b.checked = z.b;
  if (q && document.getElementById("rn_qb")) {
    const on = q.checked;
    document.getElementById("rn_qb").style.display = on ? "flex" : "none";
    document.getElementById("rn_rb").style.display = on ? "none" : "flex";
  }
  rndMeter();
}
function afRound(dp, m) {
  const c = C();
  if (!c) return;
  const z = afSnap(), r = rdOf(c);
  c.rd = { on: true, dp: dp == null ? r.dp : dp, m: m || r.m };
  save();
  rndOpen();
  afRestore(z);
}
function afRoundOff() {
  const c = C();
  if (!c) return;
  const z = afSnap(), r = rdOf(c);
  c.rd = Object.assign({}, r, { on: false });
  save();
  rndOpen();
  afRestore(z);
}
function afRoundNow() {
  const c = C(), a = c.as.find((x) => x.id == FG.aid);
  if (!a) return;
  if (!rdOf(c).on) return pop("Turn rounding on first");
  targets(c).forEach((s) => {
    const v = dv(c, s.id, a.id);
    if (v !== "") wv(c, s.id, a.id, v);
  });
  R();
  rndMeter();
  pop("Rounded");
}
function perEnd(code) {
  const e = (PD[code] || "").split(" - ")[1] || "";
  const m = e.match(/(\d\d)\/(\d\d)\/(\d{4})/);
  return m ? m[3] + "-" + m[1] + "-" + m[2] : "9999-12-31";
}
function postCalc(c, sid, code) {
  if (D.mode != "p4" || code == gradeTerm(code)) return calc(c, sid, code);
  const end = perEnd(code);
  const ids = new Set(c.as.filter((a) => !a.draft && (a.due || a.start || "") <= end).map((a) => a.id));
  return calc(c, sid, gradeTerm(code), ids);
}
function postOptions(term) {
  const overall = D.mode == "p4" ? [[gradeTerm(term), gradeTerm(term) + " overall"]] : [];
  return overall.concat(gradePeriods(term));
}
function canPost(c, term) {
  if (!c || !U || U.role != "t" || rmG(c)) return false;
  const semester = D.mode == "p4" ? gradeTerm(term) : classSem(c);
  if (lockOf(c, semester)) {
    roadblock(lockMsg(c, semester));
    return false;
  }
  return true;
}
function askPost() {
  const c = C(), term = T;
  if (!canPost(c, term)) return;
  const o = postOptions(term);
  const endOf = (code) => (PD[code] || "").split(" - ")[1] || "end of term";
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:520px"><div style="display:flex;justify-content:space-between"><b>Post Grades</b><span class="lnk" onclick="md()">✕</span></div>
<p><small class="n">Each progress grade counts the assignments due on or before that period's end date. Tick every period you want to post.</small></p>
<div class="bar"><span class="lnk" onclick="document.querySelectorAll('.pcb').forEach(e=>e.checked=true)">Select all</span> · <span class="lnk" onclick="document.querySelectorAll('.pcb').forEach(e=>e.checked=false)">Select none</span></div>
${o.map((p) => `<label style="display:block;padding:6px 0;border-bottom:1px solid var(--ln)"><input type="checkbox" class="pcb" value="${p[0]}" ${p[0] == T ? "checked" : ""}> <b>${esc(p[1])}</b> <small class="n">ends ${esc(endOf(p[0]))}</small></label>`).join("")}
<label style="display:block;padding:6px 0"><input type="checkbox" id="pst_f" checked> Final Avg</label>
<div class="bar"><button class="btn sv" onclick="postSel('${c.id}','${esc(term)}')">Post selected</button><button class="btn s" onclick="md()">Cancel</button></div></div></div>`;
}
function postSel(classId, term) {
  const c = clsOf(classId);
  if (!canPost(c, term)) return;
  const selected = new Set([...document.querySelectorAll(".pcb:checked")].map((e) => e.value));
  const options = postOptions(term).filter(([code]) => selected.has(code));
  const fin = !!(document.getElementById("pst_f") || {}).checked;
  if (!options.length && !fin) return pop("Choose at least one");
  const students = stu(c), timestamp = Date.now();
  c.post = c.post || {};
  const submit = (code, label, calculate) => {
    const grades = c.post[code] = c.post[code] || {};
    students.forEach(({ id }) => {
      const value = calculate(id);
      if (value != null && value !== grades[id]) {
        UPD().push({ id: uid(), t: timestamp, cid: c.id, sid: id, kind: "post", code, term: gradeTerm(term), label, v: value });
      }
      grades[id] = value;
    });
  };
  options.forEach(([code, label]) => submit(code, label, (id) => postCalc(c, id, code).pct));
  if (fin) {
    const code = D.mode == "p4" ? gradeTerm(term) + "-FINAL" : "FINAL";
    c.finalModes = c.finalModes || {};
    c.finalModes[code] = finalMode(c);
    submit(code, "Final Avg", (id) => finalAvg(c, id, term));
  }
  trimUpd();
  save();
  md();
  R();
  pop("Grades submitted");
}
const DSEM0 = { S1: { s: "2026-08-05", e: "2026-12-18" }, S2: { s: "2027-01-05", e: "2027-05-28" } };
const PW = { "S1-4.5": 4.5, "S1-9": 9, "S1-13.5": 13.5, "S1-18": 18 };
function semOf(k) {
  return Object.assign({}, DSEM0[k], (D && D.sem || {})[k] || {});
}
function utcOf(str) {
  const [y, m, d] = str.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}
function dstr(ms) {
  const d = new Date(ms);
  return String(d.getUTCMonth() + 1).padStart(2, "0") + "/" + String(d.getUTCDate()).padStart(2, "0") + "/" + d.getUTCFullYear();
}
function pdSync() {
  if (!D) return;
  ["S1", "S2"].forEach((k) => {
    const sm2 = semOf(k);
    PD[k] = dstr(utcOf(sm2.s)) + " - " + dstr(utcOf(sm2.e));
  });
  const sm = semOf("S1"), st = utcOf(sm.s), en = utcOf(sm.e), total = Math.round((en - st) / 864e5) + 1;
  Object.keys(PW).forEach((code) => {
    const L2 = Math.max(1, Math.round(total * PW[code] / 18)), e = code == "S1-18" ? en : st + (L2 - 1) * 864e5;
    PD[code] = dstr(st) + " - " + dstr(e);
  });
}
function semSet(k, f, v) {
  if (!v) return;
  const dates = Object.assign(semOf(k), { [f]: v });
  if (utcOf(dates.e) <= utcOf(dates.s)) {
    R();
    return pop("End date must be after the start date");
  }
  D.sem = D.sem || {};
  D.sem[k] = dates;
  save();
  pdSync();
  R();
  pop(k + " dates updated");
}
const _perEnd53 = perEnd;
perEnd = function(code) {
  pdSync();
  return _perEnd53(code);
};
const RBx = R;
R = function() {
  pdSync();
  RBx();
};
pdSync();
function tm(a, t) {
  const tt = t === void 0 ? T : t;
  if (D.mode === "p4") {
    if (tt === "S1") return "S1";
    if (tt === "S1-18") return tt;
    if (PW[tt] !== void 0) return (a.due || "") <= perEnd(tt) ? tt : "_later";
    return "S1";
  }
  return tm0(a);
}
function scTxt(v) {
  if (!String(v == null ? "" : v).trim()) return "Not scored yet";
  const q = P(v);
  return q.z ? 0 : q.n != null ? q.n : "—";
}
const FBCFG = { apiKey: "AIzaSyBrMZ_E8mThJezaRIIf3AgQjgnvG7duCEE", authDomain: "minidiamond-34d40.firebaseapp.com", databaseURL: "https://minidiamond-34d40-default-rtdb.firebaseio.com", projectId: "minidiamond-34d40", storageBucket: "minidiamond-34d40.firebasestorage.app", messagingSenderId: "526380855251", appId: "1:526380855251:web:5807dcc1c6e245aaffc926" };
let FB = null, FBU = null, FBE = null, LASTV = 0, CLOUDST = "", CONN = true, CQT = null;
const FBMAP = {
  "auth/user-not-found": ["AUTH-404", "Account not found", "No Gradewell account uses this email address.", "Check the spelling, or register first."],
  "auth/wrong-password": ["AUTH-401", "Wrong password", "The password does not match this account.", "Check your password and caps lock, then try again."],
  "auth/invalid-credential": ["AUTH-401", "Email or password is wrong", "Firebase could not match this email and password.", "Check both fields and try again."],
  "auth/invalid-email": ["AUTH-400", "Invalid email", "The email address is not in a valid format.", "Enter a full address such as name@example.com."],
  "auth/email-already-in-use": ["AUTH-409", "Email already registered", "An account already uses this email address.", "Log in instead, or use a different email."],
  "auth/weak-password": ["AUTH-411", "Password too short", "Firebase needs at least 6 characters.", "Choose a longer password."],
  "auth/too-many-requests": ["AUTH-429", "Too many attempts", "Sign-in is paused after repeated failures.", "Wait a few minutes, then try again."],
  "auth/network-request-failed": ["NET-503", "Network error", "The browser could not reach Firebase.", "Check your internet connection, then try again."],
  "auth/operation-not-allowed": ["AUTH-501", "Email sign-in is off", "The Email/Password provider is not enabled in the Firebase console.", "Enable Email/Password under Authentication > Sign-in method."],
  "EMAIL-UNVERIFIED": ["AUTH-403", "Email not verified", "This account has not confirmed its email address yet.", "Open the verification email, click the link, then log in again."],
  "PERMISSION_DENIED": ["DB-403", "Database rules blocked this request", "The signed-in account is not allowed to read or write this gradebook.", "Check that the email is verified and that the Grade well rules are published."],
  "SDK-LOAD": ["SDK-500", "Firebase did not load", "The Firebase scripts were blocked or could not be downloaded.", "Open the downloaded file in a normal browser with internet access."],
  "SYNC-409": ["SYNC-409", "Changed on another device", "The cloud copy is newer than the copy on this screen, so saving was stopped to protect it.", "Reload the page to get the latest copy, then make your change again."],
  "STU-001": ["STU-001", "Student sign-in not connected", "Student accounts are not linked to the cloud gradebook yet.", "Sign in with the teacher account, or ask your teacher for access."]
};
function fbMap(e) {
  const k = e && (e.code || e.message) || "";
  const h = FBMAP[k];
  if (h) return { code: h[0], title: h[1], why: h[2], fix: h[3], raw: String(k) + (e && e.message && e.message !== k ? " — " + e.message : "") };
  return { code: "ERR-000", title: "Unexpected error", why: e && e.message || "Something went wrong.", fix: "Try again. If it keeps happening, copy the technical details below.", raw: String(k || e) };
}
function fbInit() {
  if (typeof firebase === "undefined") throw { code: "SDK-LOAD" };
  if (!firebase.apps.length) firebase.initializeApp(FBCFG);
  FB = { auth: firebase.auth(), db: firebase.database() };
  FB.db.ref(".info/connected").on("value", (s) => {
    CONN = !!s.val();
    stat();
  });
}
try {
  fbInit();
} catch (e) {
  FBE = fbMap(e);
}
function cloudPath() {
  return "Grade well/Users/" + FBU.uid;
}
function stat() {
  const t = $("#sv");
  if (t) t.innerHTML = svh();
}
function svh() {
  const n = draftCount();
  if (n) return "● " + n + " draft grade" + (n > 1 ? "s" : "") + " · not saved to gradebook";
  if (FBU && !CONN) return "● Offline · will save when reconnected";
  if (CLOUDST) return CLOUDST;
  return dirty ? "● Unsaved changes" : ic("check", 16, "#fff") + " All changes saved";
}
function cloudQueue() {
  if (!FBU || asMode() == "off") return;
  clearTimeout(CQT);
  CQT = setTimeout(cloudSave, 900);
}
function cloudSave() {
  if (!FBU || !FB) return Promise.resolve();
  clearTimeout(CQT);
  const ref = FB.db.ref(cloudPath());
  CLOUDST = "Saving to cloud…";
  stat();
  return ref.once("value").then((snap) => {
    const r = snap.val() || {};
    if ((r.version || 0) !== LASTV) throw { code: "SYNC-409" };
    const next = LASTV + 1, obj = { name: D.t && D.t.name || FBU.email || "Teacher", email: FBU.email || "", provider: ((FBU.providerData || [])[0] || {}).providerId || "password", emailVerified: true, version: next, updatedAt: Date.now(), data: JSON.stringify(D) };
    return ref.set(obj).then(() => {
      LASTV = next;
      dirty = false;
      CLOUDST = "✓ Saved to cloud " + (/* @__PURE__ */ new Date()).toLocaleTimeString();
    });
  }).catch((e) => {
    const f = fbMap(e);
    CLOUDST = "● Not saved · " + f.code;
    dirty = true;
    fbErrModal(f);
  }).then(stat);
}
function cloudLoad() {
  return FB.db.ref(cloudPath()).once("value").then((snap) => {
    const r = snap.val();
    const found = !!(r && r.data);
    if (found) {
      D = JSON.parse(r.data);
      LASTV = r.version || 0;
    } else {
      D = seed();
      D.mode = "p4";
      D.cur = "S1";
      D.v33 = 1;
      D.v34 = 1;
      LASTV = 0;
    }
    D.t = { name: D.t && D.t.name || FBU.displayName || FBU.email || "Teacher", u: FBU.email || "", p: "" };
    D.mode = D.mode || "p4";
    D.cur = D.cur || "S1";
    return !found;
  });
}
function fbCard(f) {
  return `<div class="fbc"><span class="fbcode">${esc(f.code)}</span><h2 style="color:#c62828;margin:10px 0 4px">Error</h2><h3>${esc(f.title)}</h3><p><b>Reason:</b> ${esc(f.why)}</p><p><b>What to do:</b> ${esc(f.fix)}</p><details><summary>Technical details</summary><pre>${esc(f.raw || "")}</pre></details></div>`;
}
function fbErrModal(f) {
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="lb" style="max-width:480px;margin:0">${fbCard(f)}<div class="bar"><button class="btn" onclick="md()">Close</button> <button class="btn s" onclick="location.reload()">Reload page</button></div></div></div>`;
}
function fbSet(f) {
  FBE = f;
  R();
}
function fbLogin() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  const em = ((document.getElementById("fbE") || {}).value || "").trim(), pw = (document.getElementById("fbP") || {}).value || "";
  FB.auth.signInWithEmailAndPassword(em, pw).then((cr) => {
    const u = cr.user;
    if (!u.emailVerified) return FB.auth.signOut().then(() => {
      throw { code: "EMAIL-UNVERIFIED" };
    });
    FBU = u;
    return cloudLoad().then((created) => {
      U = { role: "t" };
      T = D.cur;
      pg = "cc";
      FBE = null;
      R();
      if (created) cloudSave();
      pop(created ? "Gradebook created" : "Signed in");
    });
  }).catch((e) => {
    FBU = null;
    if (FB) FB.auth.signOut().catch(() => {
    });
    fbSet(fbMap(e));
  });
}
function fbRegister() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  const n = ((document.getElementById("fbN") || {}).value || "").trim(), em = ((document.getElementById("fbE") || {}).value || "").trim(), pw = (document.getElementById("fbP") || {}).value || "", p2 = (document.getElementById("fbP2") || {}).value || "";
  if (!n) return fbSet({ code: "FORM-001", title: "Name missing", why: "Enter your full name to create the account.", fix: "Type your name, then try again.", raw: "FORM-001" });
  if (pw !== p2) return fbSet({ code: "FORM-002", title: "Passwords do not match", why: "The two password boxes are different.", fix: "Type the same password in both boxes.", raw: "FORM-002" });
  FB.auth.createUserWithEmailAndPassword(em, pw).then((cr) => cr.user.updateProfile({ displayName: n }).then(() => cr.user.sendEmailVerification()).then(() => FB.auth.signOut()).then(() => {
    FBE = { ok: true, msg: "Account created. We sent a verification link to " + em + ". Click it, then log in." };
    R();
  })).catch((e) => fbSet(fbMap(e)));
}
function fbLoginScreen() {
  const a = $("#app");
  let inner;
  if (FBE && FBE.ok) inner = `<div class="card"><h3>Account created</h3><p>${esc(FBE.msg)}</p></div><div class="bar"><button class="btn" onclick="FBE=null;lr='t';R()">Go to log in</button></div>`;
  else if (FBE) inner = fbCard(FBE) + `<div class="bar"><button class="btn" onclick="FBE=null;R()">Try again</button> <button class="btn s" onclick="FBE=null;lr='t';R()">Back to log in</button></div>`;
  else if (lr == "s") inner = fbCard(fbMap({ code: "STU-001" })) + `<div class="bar"><button class="btn s" onclick="lr='t';R()">Back to teacher log in</button></div>`;
  else {
    const isR = lr == "r";
    inner = `${isR ? '<label><b>Full name</b></label><input id="fbN">' : ""}<label><b>Email</b></label><input id="fbE" type="email" autocomplete="username"><label><b>Password</b></label><input id="fbP" type="password" autocomplete="current-password" onkeydown="if(event.key=='Enter')${isR ? "fbRegister()" : "fbLogin()"}">${isR ? '<label><b>Confirm password</b></label><input id="fbP2" type="password">' : ""}<button class="btn w" onclick="${isR ? "fbRegister()" : "fbLogin()"}">${isR ? "Create teacher account" : "Log In"}</button><p><small class="n">Email and password. A verification email is required before the gradebook opens. Google sign-in: coming soon.</small></p>`;
  }
  a.innerHTML = `<div class="lg"><div class="logo" style="display:flex;align-items:center;justify-content:center;gap:10px">${LOGO(48)}<span style="font-size:30px"><b>Grade</b><i>well</i></span></div><div class="lb"><div class="rib">${lr == "s" ? "Student" : lr == "r" ? "Register" : "Teacher"} Portal</div><div class="tabs" style="margin-top:8px"><button class="${lr == "t" ? "on" : ""}" onclick="lr='t';FBE=null;R()">Log In</button><button class="${lr == "r" ? "on" : ""}" onclick="lr='r';FBE=null;R()">Register</button><button class="${lr == "s" ? "on" : ""}" onclick="lr='s';FBE=null;R()">Student</button></div>${inner}</div></div>`;
}
function persistNow() {
  cloudQueue();
}
function save() {
  dirty = true;
  if (asMode() != "off") cloudQueue();
  stat();
}
function commit() {
  const n = draftCount();
  mergeDrafts();
  dirty = false;
  cloudSave();
  R();
  pop(n ? n + " draft grade" + (n > 1 ? "s" : "") + " saved to the cloud gradebook" : "Saving to cloud");
}
function out(f) {
  if (dirty && !f) {
    cfm("You have unsaved changes. Log out anyway? Changes not yet saved to the cloud will be lost.", "out(true)");
    return;
  }
  const done = () => {
    clearTimeout(CQT);
    U = null;
    FBU = null;
    D = seed();
    dirty = false;
    CLOUDST = "";
    LASTV = 0;
    closeDr();
    R();
  };
  if (FB && FBU) FB.auth.signOut().then(done, done);
  else done();
}
const RBfb = R;
R = function() {
  if (!U) {
    fbLoginScreen();
    return;
  }
  RBfb();
};
FBMAP["auth/operation-not-allowed"] = ["AUTH-501", "Sign-in method is off", "That sign-in method is not enabled in the Firebase console.", "Enable it under Authentication > Sign-in method (Email/Password or Google)."];
FBMAP["auth/popup-closed-by-user"] = ["AUTH-499", "Google window was closed", "The Google sign-in window closed before it finished.", "Click the Google button again and finish signing in."];
FBMAP["auth/popup-blocked"] = ["AUTH-498", "Pop-up blocked", "The browser blocked the Google sign-in window.", "Allow pop-ups for this page, then click the Google button again."];
const GOOGLE_G = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path d="M36 12A17 17 0 1 0 41 24H24" fill="none" stroke="#dd4b39" stroke-width="6"/></svg>';
function fbGoogle() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  FB.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).then((cr) => {
    FBU = cr.user;
    return cloudLoad().then((created) => {
      U = { role: "t" };
      T = D.cur;
      pg = "cc";
      FBE = null;
      R();
      if (created) cloudSave();
      pop(created ? "Gradebook created with Google" : "Signed in with Google");
    });
  }).catch((e) => {
    FBU = null;
    fbSet(fbMap(e));
  });
}
function fbLoginScreen() {
  const a = $("#app");
  let inner;
  if (FBE && FBE.ok) inner = `<div class="card"><h3>Account created</h3><p>${esc(FBE.msg)}</p></div><div class="bar"><button class="g2010" style="width:auto;padding:8px 16px" onclick="FBE=null;lr='t';R()">Go to log in</button></div>`;
  else if (FBE) inner = fbCard(FBE) + `<div class="bar"><button class="g2010" style="width:auto;padding:8px 16px" onclick="FBE=null;R()">Try again</button> <button class="g2010" style="width:auto;padding:8px 16px" onclick="FBE=null;lr='t';R()">Back to log in</button></div>`;
  else if (lr == "s") inner = fbCard(fbMap({ code: "STU-001" })) + `<div class="bar"><button class="g2010" style="width:auto;padding:8px 16px" onclick="lr='t';R()">Back to teacher log in</button></div>`;
  else {
    const isR = lr == "r";
    inner = `${isR ? '<label><b>Full name</b></label><input id="fbN">' : ""}<label><b>Email</b></label><input id="fbE" type="email" autocomplete="username"><label><b>Password</b></label><input id="fbP" type="password" autocomplete="current-password" onkeydown="if(event.key=='Enter')${isR ? "fbRegister()" : "fbLogin()"}">${isR ? '<label><b>Confirm password</b></label><input id="fbP2" type="password">' : ""}
<button class="g2010 pri" onclick="${isR ? "fbRegister()" : "fbLogin()"}">${isR ? "Create teacher account" : "Log In"}</button>
<button class="g2010" onclick="fbGoogle()">${GOOGLE_G}<span>${isR ? "Sign up" : "Sign in"} with Google</span></button>
<p><small class="n">Email and password, or Google. An email account must confirm its address before the gradebook opens.</small></p>`;
  }
  a.innerHTML = `<div class="lg"><div class="logo" style="display:flex;align-items:center;justify-content:center;gap:10px">${LOGO(48)}<span style="font-size:30px"><b>Grade</b><i>well</i></span></div><div class="lb"><div class="rib">${lr == "s" ? "Student" : lr == "r" ? "Register" : "Teacher"} Portal</div><div class="tabs" style="margin-top:8px"><button class="${lr == "t" ? "on" : ""}" onclick="lr='t';FBE=null;R()">Log In</button><button class="${lr == "r" ? "on" : ""}" onclick="lr='r';FBE=null;R()">Register</button><button class="${lr == "s" ? "on" : ""}" onclick="lr='s';FBE=null;R()">Student</button></div>${inner}</div></div>`;
}
const USER_RE = /^[A-Za-z0-9_][A-Za-z0-9_.]{2,19}$/;
function acctOpen() {
  if (!U || U.role != "t") return;
  const t = D.t || {};
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:460px"><div style="display:flex;justify-content:space-between"><b>My account</b><span class="lnk" onclick="md()">✕</span></div>
<label style="display:block;margin-top:12px"><b>Name</b><input id="ac_n" value="${esc(t.name || "")}" style="width:100%;padding:8px;border:1px solid var(--ln);margin-top:4px"></label>
<label style="display:block;margin-top:12px"><b>Username</b><input id="ac_u" value="${esc(t.u || "")}" style="width:100%;padding:8px;border:1px solid var(--ln);margin-top:4px"></label>
<small class="n">3 to 20 letters, numbers, dots or underscores. The username is shown in your header.</small>
<label style="display:block;margin-top:12px"><b>Email</b><input value="${esc(FBU && FBU.email || "")}" disabled style="width:100%;padding:8px;border:1px solid var(--ln);margin-top:4px;background:#f3f3f3"></label>
<div class="bar" style="margin-top:14px"><button class="g2010" style="width:auto;padding:8px 16px" onclick="acctSave()">Save changes</button> <button class="g2010" style="width:auto;padding:8px 16px" onclick="md()">Cancel</button></div></div></div>`;
}
function acctSave() {
  const n = (document.getElementById("ac_n").value || "").trim(), u = (document.getElementById("ac_u").value || "").trim();
  if (!n) return pop("Enter your name");
  if (!USER_RE.test(u)) return pop("Username: 3 to 20 letters, numbers, dots or underscores");
  D.t = Object.assign({}, D.t || {}, { name: n, u });
  if (FBU && FBU.updateProfile) FBU.updateProfile({ displayName: n }).catch(() => {
  });
  md();
  commit();
  pop("Account updated");
}
Object.assign(IP, { mail: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z", list: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z", trend: "M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z", clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z", school: "M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" });
NAV.t.length = 0;
NAV.t.push(["cc", "Control Center"], ["cls", "Classes"], ["gb", "Grade Book"], ["asg", "Assignments"], ["att", "Attendance"], ["ro", "Roster"], ["rep", "Progress Reports"], ["tmg", "Messages"], ["set", "Class Settings"]);
NAV.s.length = 0;
NAV.s.push(["td", "Today"], ["cl", "Classes"], ["as", "Assignments"], ["gr", "Grades"], ["gu", "Grade Updates"], ["at", "Attendance"], ["sch", "Schedule"], ["msg", "Message Center"]);
Object.assign(NI, { cls: "school", tmg: "mail", cl: "school", gu: "trend", sch: "clock", msg: "mail", as: "list" });
let AF = "all", AC = "*", NF = "all", NC = "*", GC = "*", SCH = "S1", PREV = false, PRD = {}, PCID = null, PT = null, CE = null, CDUP = null, CDEL = null, MDEL = null, MG = { classIds: null, semester: null, scope: "all", sel: /* @__PURE__ */ new Set(), type: "announcement", subject: "", body: "" };
let RESTORING = !!FB, ENTERING = false, NOSAVE = false;
const CTYPES = ["Core", "Elective", "AP / Honors", "Advisory", "Lab", "Other"];
const NTT = { announcement: ["Announcement", "#1565c0"], class: ["Class", "#2e7d32"], reminder: ["Reminder", "#e08600"], assignment: ["Assignment", "#00838f"], grade: ["Grade update", "#6a1b9a"], missing: ["Missing", "#d32f2f"], attendance: ["Attendance", "#555"], general: ["General", "#555"] };
const isS = () => !!U && U.role == "s", UPD = () => D.upd = D.upd || [], MSGS = () => D.msgs = D.msgs || [], RDS = (sid) => {
  if (PREV) return PRD;
  D.rd = D.rd || {};
  return D.rd[sid] = D.rd[sid] || {};
};
const tchr = () => D.t && D.t.name || "Teacher", clsOf = (id) => D.classes.find((x) => x.id == id), clsTag = (id) => {
  const c = clsOf(id);
  return c ? c.name + (c.type ? " · " + c.type : "") : "";
};
const dayMs = (s) => Date.parse((s || "") + "T12:00:00"), fdt = (t) => new Date(t).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
const ago = (t) => {
  const s = (Date.now() - t) / 1e3;
  if (s < 60) return "just now";
  if (s < 3600) return Math.floor(s / 60) + " min ago";
  if (s < 86400) return Math.floor(s / 3600) + " hr ago";
  if (s < 604800) {
    const d = Math.floor(s / 86400);
    return d + " day" + (d > 1 ? "s" : "") + " ago";
  }
  return fdt(t);
};
const ntTag = (t) => {
  const x = NTT[t] || NTT.general;
  return `<span class="tg" style="color:${x[1]};border-color:${x[1]}">${x[0]}</span>`;
};
function aStat(a, v, q) {
  if (q.x) return "exempt";
  if (q.f.includes("M")) return "missing";
  if (q.z || q.n != null) return q.f.includes("L") ? "late" : "graded";
  return (a.due || "") < today ? "overdue" : "upcoming";
}
function sAsg(sid) {
  const o = [];
  mine().forEach((c) => c.as.forEach((a) => {
    if (a.portal === false || a.draft) return;
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v);
    o.push({ c, a, v, q, st: aStat(a, v, q) });
  }));
  return o;
}
function scLine(a, v) {
  if (v === "" || v == null) return "Score cleared";
  const q = P(v);
  let s = q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : "";
  if (q.n != null && !q.z && a.pts > 0) s += " (" + Math.round(q.n / a.pts * 100) + "%)";
  const fl = q.f.map((f) => FN[f] || f).join(", ");
  return (s + (fl ? (s ? " · " : "") + fl : "")).trim() || "Updated";
}
function logUpd(c, sid, aid, nv, old) {
  UPD().push({ id: uid(), t: Date.now(), cid: c.id, sid, aid, v: nv, old, kind: "score" });
  trimUpd();
}
function trimUpd() {
  if (D.upd && D.upd.length > 600) D.upd = D.upd.slice(-600);
}
const _wv59 = wv;
wv = function(c, sid, aid, v) {
  if (asMode() == "gb" && c.stu.includes(sid)) {
    const nv = rdFmt(String(v == null ? "" : v).trim(), c), old = (c.sc[sid] || {})[aid] || "";
    if (nv !== old) logUpd(c, sid, aid, nv, old);
  }
  return _wv59.apply(this, arguments);
};
const _mg59 = mergeDrafts;
mergeDrafts = function() {
  D.classes.forEach((c) => Object.keys(c.dr || {}).forEach((sid) => Object.keys(c.dr[sid] || {}).forEach((aid) => {
    const nv = c.dr[sid][aid], old = (c.sc[sid] || {})[aid] || "";
    if (nv !== old && c.stu.includes(sid)) logUpd(c, sid, aid, nv, old);
  })));
  _mg59();
};
const _sa59 = saveA;
saveA = function() {
  const seen = /* @__PURE__ */ new Set();
  D.classes.forEach((c) => c.as.forEach((a) => seen.add(a.id)));
  _sa59();
  D.classes.forEach((c) => c.as.forEach((a) => {
    if (!seen.has(a.id) && !a.cr) a.cr = Date.now();
  }));
};
function notifFor(sid) {
  const o = [], cls = mine(), ids = new Set(cls.map((c) => c.id));
  MSGS().forEach((m) => {
    const scope = messageClassIds(m), match = scope == null ? void 0 : scope.filter((id) => ids.has(id));
    if (scope ? !match.length : !cls.length) return;
    if (m.to != "all" && !(m.to || []).includes(sid)) return;
    o.push({ id: m.id, t: m.t, type: m.type || "general", title: m.subject, body: m.body, cid: m.cid || (match == null ? void 0 : match[0]), cids: match, from: m.from, msg: 1 });
  });
  UPD().forEach((u) => {
    if (u.sid != sid || !ids.has(u.cid)) return;
    const c = clsOf(u.cid);
    if (u.kind == "post") {
      o.push({ id: "u" + u.id, t: u.t, type: "grade", title: "Grade submitted: " + u.label, body: (u.v == null ? "—" : Math.round(u.v) + "%") + " in " + c.name, cid: c.id });
      return;
    }
    const a = c.as.find((x) => x.id == u.aid);
    if (!a || a.portal === false || a.draft) return;
    o.push({ id: "u" + u.id, t: u.t, type: "grade", title: a.name + " was graded", body: scLine(a, u.v) + (u.old ? " (was " + u.old + ")" : ""), cid: c.id, aid: a.id });
  });
  cls.forEach((c) => c.as.forEach((a) => {
    if (!a.cr || a.portal === false || a.draft || Date.now() - a.cr > 14 * 864e5) return;
    o.push({ id: "n:" + a.id, t: a.cr, type: "assignment", title: "New assignment: " + a.name, body: "Due " + fd(a.due) + " · " + a.pts + " pts · " + c.name, cid: c.id, aid: a.id });
  }));
  sAsg(sid).forEach((r) => {
    const dm = dayMs(r.a.due);
    if (r.st == "missing") o.push({ id: "m:" + r.a.id, t: Math.min(dm || 0, Date.now()), type: "missing", title: r.a.name + " is missing", body: "Due " + fd(r.a.due) + " · " + r.c.name, cid: r.c.id, aid: r.a.id });
    else if (r.st == "upcoming" && dm) {
      const k = Math.round((dm - dayMs(today)) / 864e5);
      if (k >= 0 && k <= 3) o.push({ id: "d:" + r.a.id, t: Math.min(dm, Date.now()), type: "reminder", title: r.a.name + " is due " + (k == 0 ? "today" : k == 1 ? "tomorrow" : "in " + k + " days"), body: r.c.name + " · " + r.a.pts + " pts", cid: r.c.id, aid: r.a.id });
    }
  });
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), v = D.att[k][sid], c = clsOf(ci);
    if (!c || !ids.has(ci) || !v || v.s != "A" && v.s != "T") return;
    const t = dayMs(d);
    if (Date.now() - t > 30 * 864e5) return;
    o.push({ id: "a:" + k, t, type: "attendance", title: (v.s == "A" ? "Marked absent" : "Marked tardy") + " – " + c.name, body: fd(d) + (v.c ? " · " + v.c : ""), cid: c.id });
  });
  return o.sort((x, y) => y.t - x.t);
}
const unread = (sid) => {
  const r = RDS(sid);
  return notifFor(sid).filter((n) => !r[n.id]);
};
function nRead(id, on) {
  if (!isS()) return;
  const r = RDS(U.id);
  if (on) r[id] = 1;
  else delete r[id];
  if (!PREV) save();
  R();
  if ($("#dr").classList.contains("open")) ntOpen();
}
function nAll() {
  if (!isS()) return;
  const r = RDS(U.id);
  notifFor(U.id).forEach((n) => r[n.id] = 1);
  if (!PREV) save();
  R();
  if ($("#dr").classList.contains("open")) ntOpen();
  pop("All marked as read");
}
const nrowH = (n, r) => `<div class="nrow ${r[n.id] ? "" : "un"}" onclick="closeDr();ntView('${n.id}')"><span class="dot"></span><div class="nb2"><b>${esc(n.title)}</b><div class="nbd">${esc(String(n.body || "").slice(0, 140))}</div><div>${ntTag(n.type)}${n.cid ? `<span class="tg2">${esc(clsTag(n.cid))}</span>` : ""}${n.from ? `<small class="n">from ${esc(n.from)}</small>` : ""}</div></div><div class="nt2"><small class="n">${ago(n.t)}</small><br><span class="lnk" onclick="event.stopPropagation();nRead('${n.id}',${r[n.id] ? "false" : "true"})">${r[n.id] ? "Mark unread" : "Mark read"}</span></div></div>`;
function ntView(id) {
  const n = notifFor(U.id).find((x) => x.id == id);
  if (!n) return;
  const r = RDS(U.id);
  if (!r[id]) {
    r[id] = 1;
    if (!PREV) save();
    R();
  }
  const c = n.cid && clsOf(n.cid);
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc"><div style="display:flex;justify-content:space-between;gap:8px"><span>${ntTag(n.type)} ${c ? `<span class="tg2">${esc(clsTag(c.id))}</span>` : ""}</span><span class="lnk" onclick="md()">✕</span></div><h2 style="font-weight:700;margin:12px 0 4px">${esc(n.title)}</h2><small class="n">${n.from ? "From " + esc(n.from) + " · " : ""}${esc(new Date(n.t).toLocaleString())}</small><div class="card" style="margin-top:12px">${mdh(n.body)}</div><div class="bar">${n.aid && c ? `<button class="btn" onclick="md();openMdC('${c.id}','${n.aid}')">View assignment</button>` : ""}${c ? `<button class="btn s" onclick="md();cid='${c.id}';sel=1;pg='gr';R()">Class grades</button>` : ""}<button class="btn s" onclick="md();nRead('${n.id}',false)">Mark unread</button><button class="btn s" onclick="md()">Close</button></div></div></div>`;
}
const _nt59 = ntOpen;
ntOpen = function() {
  if (!isS()) return _nt59();
  const r = RDS(U.id), all = notifFor(U.id), un = all.filter((n) => !r[n.id]).length;
  dr(`<div class="dh"><div><b>Notifications</b><br><small class="n">${un} unread</small></div><span class="lnk" onclick="closeDr()">✕</span></div><div class="bar"><button class="btn s" ${un ? "" : "disabled"} onclick="nAll()">Mark all as read</button><button class="btn s" onclick="closeDr();pg='msg';sel=null;R()">Message Center</button></div><div class="nlist">${all.slice(0, 12).map((n) => nrowH(n, r)).join("") || '<div class="rr"><span>You are all caught up.</span></div>'}</div>`);
};
const _notes59 = notes;
notes = function() {
  return isS() ? unread(U.id).map((n) => n.title) : _notes59();
};
function openMdC(c, a) {
  cid = c;
  openMd(a);
}
function appsOpen() {
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:560px"><div style="display:flex;justify-content:space-between"><b>Apps</b><span class="lnk" onclick="md()">✕</span></div><div class="appg">${NAV[U.role].map((n) => `<div class="apt" onclick="md();pg='${n[0]}';sel=null;R()">${ic(NI[n[0]] || "doc", 28, "#1a6fc4")}<span>${n[1]}</span></div>`).join("")}<div class="apt" onclick="md();calcOpen()">${ic("tune", 28, "#1a6fc4")}<span>Grade Calculator</span></div><div class="apt" onclick="md();ntOpen()">${ic("bell", 28, "#1a6fc4")}<span>Notifications</span></div></div></div></div>`;
}
function classCard(c, full) {
  const sid = U.id, g = calc(c, sid, D.cur).pct, rs = sAsg(sid).filter((r) => r.c.id == c.id), mi = rs.filter((r) => r.st == "missing" || r.st == "overdue").length, nx = rs.filter((r) => r.st == "upcoming").sort((x, y) => (x.a.due || "").localeCompare(y.a.due || ""))[0];
  return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><div><h3 style="margin:0 0 4px">${esc(c.name)}</h3><div>${c.type ? `<span class="tg2">${esc(c.type)}</span>` : ""}<small class="n">${esc(c.per)}${c.room ? " · Rm " + esc(c.room) : ""}${c.time ? " · " + esc(c.time) : ""}</small></div><small class="n">${esc(tchr())}</small></div><div style="text-align:right"><div class="big">${gNum(g)}</div><b>${g == null ? "" : L(g, c)}</b></div></div>${full ? `<div style="margin-top:8px"><small class="n">${rs.length} assignments · ${nx ? "Next due: " + esc(nx.a.name) + " (" + fd(nx.a.due) + ")" : "Nothing upcoming"}</small></div>` : ""}<div class="bar" style="margin:10px 0 0"><span class="lnk" onclick="cid='${c.id}';sel=1;pg='gr';R()">Grades</span><span class="lnk" onclick="AC='${c.id}';AF='all';pg='as';R()">Assignments</span>${mi ? `<span class="tg" style="color:#d32f2f;border-color:#d32f2f">${mi} missing</span>` : ""}</div></div>`;
}
const srw = (r) => {
  const { c, a, v, q } = r, cm = ((c.cm2 || {})[U.id] || {})[a.id] || "";
  return `<div class="srw" onclick="openMdC('${c.id}','${a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(a.name)}</b><div><small class="n">${esc(c.name)} · ${esc(kof(c, a).name)}${nc(c, a) ? " · not counted" : ""}</small>${cm ? `<br><small class="n">${CMI}${esc(cm.slice(0, 70))}</small>` : ""}</div></div><span class="ard">Due ${fd(a.due)}</span><span class="arf">${flagsH(v)}${r.st == "overdue" ? '<span class="ch L">Not scored yet</span>' : ""}${r.st == "upcoming" ? '<span class="ch I">Upcoming</span>' : ""}</span><span class="ars">${q.z ? "0/" + a.pts : q.n != null ? q.n + "/" + a.pts : ""}</span><span class="arc">›</span></div>`;
};
const FFS = { all: () => 1, attn: (r) => r.st == "missing" || r.st == "overdue", upcoming: (r) => r.st == "upcoming", graded: (r) => r.st == "graded" || r.st == "late" };
const dAsc = (x, y) => (x.a.due || "").localeCompare(y.a.due || ""), dDesc = (x, y) => dAsc(y, x);
PG.td = function() {
  const sid = U.id, s = D.st.find((x) => x.id == sid), all = sAsg(sid), r = RDS(sid), wk = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  const due = all.filter((x) => x.st == "upcoming" && x.a.due <= wk).sort(dAsc), mi = all.filter(FFS.attn), up = UPD().filter((u) => u.sid == sid && u.kind != "post" && Date.now() - u.t < 7 * 864e5).length, un = unread(sid).length;
  return `<h2>Today</h2><div class="card">Welcome, <b>${esc(s.name)}</b>. <small class="n">${fd(today)}</small></div>
<div class="kpis"><div class="kp" onclick="pg='msg';R()"><b>${un}</b><small>Unread notifications</small></div><div class="kp" onclick="AF='upcoming';AC='*';pg='as';R()"><b>${due.length}</b><small>Due in 7 days</small></div><div class="kp ${mi.length ? "bad" : ""}" onclick="AF='attn';AC='*';pg='as';R()"><b>${mi.length}</b><small>Missing / overdue</small></div><div class="kp" onclick="pg='gu';R()"><b>${up}</b><small>Grade updates (7 days)</small></div></div>
<div class="g2c"><div><h3>My classes</h3>${mine().length ? mine().map((c) => classCard(c)).join("") : '<div class="card">You are not enrolled in any classes yet.</div>'}</div>
<div><h3>Due soon</h3><div class="nlist">${due.slice(0, 5).map((x) => `<div class="urow" onclick="openMdC('${x.c.id}','${x.a.id}')">${ic("doc", 18, "#3d7ccf")}<div><b>${esc(x.a.name)}</b><br><small class="n">${esc(x.c.name)}</small></div><div>${fd(x.a.due)}</div></div>`).join("") || '<div class="card" style="margin:0;border:0">Nothing due in the next 7 days.</div>'}</div>
<h3 style="margin-top:14px">Latest notifications <span class="lnk" style="font-size:12px;font-weight:400" onclick="pg='msg';R()">Open Message Center</span></h3><div class="nlist">${notifFor(sid).slice(0, 4).map((n) => nrowH(n, r)).join("") || '<div class="card" style="margin:0;border:0">No notifications yet.</div>'}</div></div></div>`;
};
PG.cl = function() {
  const cls = mine();
  return `<h2>Classes</h2>${cls.length ? `<div class="g3">${cls.map((c) => classCard(c, 1)).join("")}</div>` : '<div class="card">You are not enrolled in any classes yet.</div>'}`;
};
PG.as = function() {
  let rs = sAsg(U.id);
  if (AC != "*" && !mine().some((c) => c.id == AC)) AC = "*";
  if (AC != "*") rs = rs.filter((r) => r.c.id == AC);
  const chip = (k, t) => `<span class="${AF == k ? "on" : ""}" onclick="AF='${k}';R()">${t} (${rs.filter(FFS[k]).length})</span>`, sh = rs.filter(FFS[AF]), grp = (t, x) => x.length ? `<div class="gh3">${t} <small class="n">(${x.length})</small></div>${x.map(srw).join("")}` : "";
  return `<h2>Assignments</h2><div class="bar"><div class="seg" style="margin:0">${chip("all", "All")}${chip("attn", "Needs attention")}${chip("upcoming", "Upcoming")}${chip("graded", "Graded")}</div><label>Class <select onchange="AC=this.value;R()"><option value="*">All classes</option>${mine().map((c) => `<option value="${c.id}" ${c.id == AC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label></div>
<div class="stc2"><div class="ov2">${sh.length ? grp("Needs attention", sh.filter(FFS.attn).sort(dAsc)) + grp("Upcoming", sh.filter(FFS.upcoming).sort(dAsc)) + grp("Graded & past", sh.filter((r) => !FFS.attn(r) && !FFS.upcoming(r)).sort(dDesc)) : '<div class="card" style="margin:0">Nothing to show here.</div>'}</div></div>`;
};
PG.gu = function() {
  const sid = U.id, cls = mine();
  if (GC != "*" && !cls.some((c) => c.id == GC)) GC = "*";
  const rows = UPD().filter((u) => u.sid == sid && cls.some((c) => c.id == u.cid) && (GC == "*" || u.cid == GC)).sort((x, y) => y.t - x.t).map((u) => {
    const c = clsOf(u.cid);
    if (u.kind == "post") return { t: u.t, h: "<b>Progress grade posted</b> · " + esc(u.label), s: u.v == null ? "—" : Math.round(u.v) + "%", c };
    const a = c.as.find((x) => x.id == u.aid);
    if (!a || a.portal === false || a.draft) return null;
    return { t: u.t, h: "<b>" + esc(a.name) + "</b>", s: esc(scLine(a, u.v)) + (u.old ? ` <small class="n">(was ${esc(u.old)})</small>` : ""), c, a };
  }).filter(Boolean), days = {};
  rows.forEach((r) => {
    const k = new Date(r.t).toDateString();
    (days[k] = days[k] || []).push(r);
  });
  return `<h2>Grade Updates</h2><div class="bar"><label>Class <select onchange="GC=this.value;R()"><option value="*">All classes</option>${cls.map((c) => `<option value="${c.id}" ${c.id == GC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label><small class="n">${rows.length} update${rows.length == 1 ? "" : "s"}</small></div>
<div class="nlist">${rows.length ? Object.keys(days).map((k) => `<div class="gh3">${esc(fdt(days[k][0].t))}</div>${days[k].map((r) => `<div class="urow" ${r.a ? `onclick="openMdC('${r.c.id}','${r.a.id}')"` : ""}>${ic("trend", 18, "#6a1b9a")}<div>${r.h}<br><small class="n">${esc(r.c.name)}</small></div><div>${r.s}<br><small class="n">${ago(r.t)}</small></div></div>`).join("")}`).join("") : '<div class="card" style="margin:0;border:0">No grade updates yet. They appear when your teacher saves or posts grades.</div>'}</div>`;
};
PG.at = function() {
  const sid = U.id, rows = [], N = { P: "Present", A: "Absent", T: "Tardy", O: "Out" }, col = { P: "#1a6fc4", A: "#d32f2f", T: "#b26a00", O: "#555" };
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), c = clsOf(ci), v = D.att[k][sid];
    if (c && c.stu.includes(sid) && v && v.s) rows.push([d, c.name, v.s, v.c || ""]);
  });
  rows.sort((x, y) => y[0].localeCompare(x[0]));
  const n = (k) => rows.filter((r) => r[2] == k).length;
  return `<h2>Attendance</h2><div class="kpis">${["P", "A", "T", "O"].map((k) => `<div class="kp" style="cursor:default;border-top-color:${col[k]}"><b>${n(k)}</b><small>${N[k]}</small></div>`).join("")}</div>${rows.length ? `<div class="ov2"><table class="al"><thead><tr><th>Date</th><th>Class</th><th>Status</th><th>Comment</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${fd(r[0])}</td><td style="text-align:left">${esc(r[1])}</td><td><span class="tg" style="color:${col[r[2]]};border-color:${col[r[2]]}">${N[r[2]]}</span></td><td style="text-align:left">${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>` : '<div class="card">No attendance records yet.</div>'}`;
};
PG.sch = function() {
  const pd = (PD[SCH] || "").split(" - "), cls = mine();
  return `<h2>Schedule</h2><div class="stc2"><div class="seg" style="margin:0">${["S1", "S2"].map((k) => `<span class="${SCH == k ? "on" : ""}" onclick="SCH='${k}';R()">${k}</span>`).join("")}</div><div style="margin:12px 0 6px"><b>Term ${SCH}</b> <small class="n">(${esc(pd[0] || "")} - ${esc(pd[1] || "")})</small></div>${cls.length ? cls.map((c) => `<div class="sch"><div class="sp1">${esc(c.per)}</div><div><span class="lnk" style="font-size:14px" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</span><br><small class="n">${esc(c.time || "")}</small>${c.type ? `<div style="margin-top:4px"><span class="tg2">${esc(c.type)}</span></div>` : ""}</div><div class="sp3">${esc(tchr().toUpperCase())}<br>Rm: ${esc(c.room || "-")}<br>Start: ${esc(pd[0] || "")}<br>Drop: ${esc(pd[1] || "")}</div></div>`).join("") : '<div class="card">You are not enrolled in any classes yet.</div>'}</div>`;
};
PG.msg = function() {
  const sid = U.id, r = RDS(sid), cls = mine();
  if (NC != "*" && !cls.some((c) => c.id == NC)) NC = "*";
  const l = notifFor(sid).filter((n) => NC == "*" || n.cid == NC), un = l.filter((n) => !r[n.id]).length;
  const FM = { all: () => 1, unread: (n) => !r[n.id], msgs: (n) => n.msg, assign: (n) => ["assignment", "missing", "reminder"].includes(n.type), grades: (n) => n.type == "grade", att: (n) => n.type == "attendance" }, chip = (k, t) => `<span class="${NF == k ? "on" : ""}" onclick="NF='${k}';R()">${t} (${l.filter(FM[k]).length})</span>`, sh = l.filter(FM[NF]);
  return `<h2>Message Center</h2><div class="bar"><button class="btn" ${un ? "" : "disabled"} onclick="nAll()">Mark all as read${un ? " (" + un + ")" : ""}</button><label>Class <select onchange="NC=this.value;R()"><option value="*">All classes</option>${cls.map((c) => `<option value="${c.id}" ${c.id == NC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label></div>
<div class="bar"><div class="seg" style="margin:0">${chip("all", "All")}${chip("unread", "Unread")}${chip("msgs", "Messages")}${chip("assign", "Assignments")}${chip("grades", "Grades")}${chip("att", "Attendance")}</div></div>
<div class="nlist">${sh.length ? sh.map((n) => nrowH(n, r)).join("") : '<div class="card" style="margin:0;border:0">No notifications here.</div>'}</div>`;
};
function addC() {
  const g = (id) => {
    const e = document.getElementById(id);
    return e ? e.value.trim() : "";
  }, n = g("cn");
  if (!n) return pop("Enter a class name");
  const tpl = g("cf") || "classic", src = clsOf(tpl);
  let cats = [{ id: uid(), name: "Formative", weight: 40, mult: 1 }, { id: uid(), name: "Summative", weight: 50, mult: 1 }, { id: uid(), name: "Final", weight: 10, mult: 1 }];
  if (tpl == "points") cats = [{ id: uid(), name: "Assignments", weight: 0, mult: 1 }];
  else if (src) cats = src.cats.map((k) => Object.assign({}, k, { id: uid() }));
  const c = { id: uid(), name: n, per: g("cp") || "Block", type: g("ct") || "Core", room: g("cr"), time: g("ctm"), cats, maxPts: src ? src.maxPts || 100 : 100, show: src ? src.show !== false : true, preset: src ? src.preset || "classic" : "classic", as: [], sc: {}, stu: [] };
  if (src) {
    if (src.scale) c.scale = Object.assign({}, src.scale);
    if (src.rd) c.rd = Object.assign({}, src.rd);
    if (src.fa) c.fa = src.fa;
  }
  D.classes.push(c);
  cid = c.id;
  save();
  R();
  pop("Class created");
}
function clsEdit(id) {
  const c = clsOf(id);
  if (!c) return;
  CE = id;
  dr(`<div class="dh"><b>Edit class</b><span class="lnk" onclick="closeDr()">✕</span></div>${lab("Class name", `<input id="ce_n" value="${esc(c.name)}">`)}${lab("Block / period", `<input id="ce_p" value="${esc(c.per)}">`)}${lab("Class type", `<select id="ce_t">${CTYPES.map((t) => `<option ${c.type == t ? "selected" : ""}>${t}</option>`).join("")}</select>`)}${lab("Room", `<input id="ce_r" value="${esc(c.room || "")}">`)}${lab("Class time", `<input id="ce_m" value="${esc(c.time || "")}" placeholder="7:30 AM - 10:30 AM">`)}<button class="btn sv" onclick="clsSave()">Save changes</button> <button class="btn s" onclick="closeDr()">Cancel</button>`);
}
function clsSave() {
  const c = clsOf(CE);
  if (!c) return;
  const n = $("#ce_n").value.trim();
  if (!n) return pop("Enter a class name");
  Object.assign(c, { name: n, per: $("#ce_p").value.trim() || "Block", type: $("#ce_t").value, room: $("#ce_r").value.trim(), time: $("#ce_m").value.trim() });
  save();
  closeDr();
  R();
  pop("Class updated");
}
function clsDup(id) {
  const c = clsOf(id);
  if (!c) return;
  CDUP = id;
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:440px"><b>Duplicate class</b><label style="display:block;margin-top:10px"><b>New class name</b><input id="cd_n" value="${esc(c.name)} (copy)" style="width:100%;padding:8px;margin-top:4px"></label><p><label><input type="checkbox" id="cd_a" checked> Copy assignments (without scores)</label><br><label><input type="checkbox" id="cd_s"> Copy student roster</label></p><div class="bar"><button class="btn" onclick="clsDupGo()">Duplicate</button><button class="btn s" onclick="md()">Cancel</button></div></div></div>`;
}
function clsDupGo() {
  const c = clsOf(CDUP);
  if (!c) return;
  const n = $("#cd_n").value.trim() || c.name + " (copy)", wa = $("#cd_a").checked, ws = $("#cd_s").checked, k2 = JSON.parse(JSON.stringify(c)), map = {};
  k2.id = uid();
  k2.name = n;
  k2.cats = k2.cats.map((k) => {
    const id = uid();
    map[k.id] = id;
    return Object.assign(k, { id });
  });
  k2.as = wa ? k2.as.map((a) => {
    delete a.grp;
    delete a.cr;
    return Object.assign(a, { id: uid(), cat: map[a.cat] || k2.cats[0].id });
  }) : [];
  k2.sc = {};
  k2.cm2 = {};
  k2.post = {};
  k2.ord = [];
  delete k2.dr;
  k2.stu = ws ? c.stu.slice() : [];
  D.classes.push(k2);
  cid = k2.id;
  save();
  md();
  R();
  pop("Class duplicated");
}
function mvC(id, d) {
  const i = D.classes.findIndex((c) => c.id == id), j = i + d;
  if (i < 0 || j < 0 || j >= D.classes.length) return;
  [D.classes[i], D.classes[j]] = [D.classes[j], D.classes[i]];
  save();
  R();
}
function askDelC(id) {
  CDEL = id;
  const c = clsOf(id);
  cfm("Remove <b>" + esc(c ? c.name : "this class") + "</b> with all its assignments, scores, attendance and messages? Student accounts are kept. This cannot be undone.", "delClass(CDEL)");
}
function delClass(id) {
  D.classes = D.classes.filter((c) => c.id != id);
  Object.keys(D.att).forEach((k) => {
    if (k.split("|")[0] == id) delete D.att[k];
  });
  D.msgs = MSGS().filter((m) => m.cid != id);
  D.upd = UPD().filter((u) => u.cid != id);
  if (cid == id) cid = null;
  save();
  R();
  pop("Class removed");
}
PG.cls = function() {
  const cur = C() && C().id, n = D.classes.length;
  const rows = D.classes.map((c, i) => {
    const ss = stu(c), ps = ss.map((s) => calc(c, s.id).pct).filter((x) => x != null), av = ps.length ? ps.reduce((x, y) => x + y) / ps.length : null, na = c.as.filter((a) => tm(a) == T).length, b = (t, f, x) => `<button class="btn s sm" ${x || ""} onclick="${f}">${t}</button>`;
    return `<tr><td style="white-space:normal;min-width:240px"><span class="lnk" onclick="cid='${c.id}';R()"><b>${esc(c.name)}</b></span> ${c.id == cur ? '<span class="tg" style="color:#2e7d32;border-color:#2e7d32">Current</span>' : ""}<br><small class="n">${esc(c.per)}${c.room ? " · Rm " + esc(c.room) : ""}${c.time ? " · " + esc(c.time) : ""}</small>${c.type ? `<br><span class="tg2">${esc(c.type)}</span>` : ""}</td><td>${ss.length}</td><td>${c.as.length}<br><small class="n">${na} this term</small></td><td>${av == null ? "—" : Math.round(av) + "%"}</td><td style="text-align:left;white-space:normal;min-width:300px"><div class="bar" style="margin:0;gap:4px">${b("Grade Book", `cid='${c.id}';pg='gb';R()`)}${b("Attendance", `cid='${c.id}';pg='att';R()`)}${b("Roster", `cid='${c.id}';pg='ro';R()`)}${b("Message", `mgComposeFrom('${c.id}')`)}${b("Edit", `clsEdit('${c.id}')`)}${b("Duplicate", `clsDup('${c.id}')`)}${b("▲", `mvC('${c.id}',-1)`, i == 0 ? "disabled" : "")}${b("▼", `mvC('${c.id}',1)`, i == n - 1 ? "disabled" : "")}${b("Remove", `askDelC('${c.id}')`)}</div></td></tr>`;
  }).join("");
  return `<h2>Classes</h2><div class="card"><h3>Add a class</h3><div class="bar"><input id="cn" placeholder="Class name (e.g. Algebra II)" style="min-width:220px"><input id="cp" placeholder="Block / period" style="width:130px"><select id="ct">${CTYPES.map((t) => `<option>${t}</option>`).join("")}</select><input id="cr" placeholder="Room" style="width:90px"><input id="ctm" placeholder="Time (7:30 AM - 10:30 AM)" style="width:210px"></div><div class="bar"><label>Start from <select id="cf"><option value="classic">Classic (Formative 40 · Summative 50 · Final 10)</option><option value="points">Points-based (no weights)</option>${D.classes.map((c) => `<option value="${c.id}">Copy settings from ${esc(c.name)}</option>`).join("")}</select></label><button class="btn" onclick="addC()">Create class</button></div></div>
${n ? `<div class="ov2"><table class="al"><thead><tr><th>Class</th><th>Students</th><th>Assignments</th><th>Average</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table></div><p><small class="n">Click a class name to make it current. The current class is the one the Grade Book, Attendance, Roster and Settings pages show; you can also switch it from the sidebar.</small></p>` : '<div class="card">No classes yet. Add your first class above.</div>'}`;
};
function messageClassIds(m) {
  return Array.isArray(m.cids) ? m.cids : m.cid ? [m.cid] : null;
}
function messageClassLabel(ids, missing = "No class selected") {
  if (ids == null) return "All classes";
  return ids.map((id) => clsOf(id)).filter(Boolean).map((c) => [c.per, c.name].filter(Boolean).join(" – ")).join(", ") || missing;
}
function msgTargets(m) {
  if (m.to != "all") return m.to || [];
  const ids = messageClassIds(m), targets2 = /* @__PURE__ */ new Set();
  D.classes.filter((c) => !ids || ids.includes(c.id)).forEach((c) => c.stu.forEach((id) => targets2.add(id)));
  return [...targets2];
}
function mgComposeFrom(classId) {
  const c = clsOf(classId);
  if (!c) return;
  MG.semester = classSem(c);
  MG.classIds = /* @__PURE__ */ new Set([c.id]);
  MG.sel.clear();
  pg = "tmg";
  R();
}
function mgClassIds() {
  return D.classes.filter((c) => {
    var _a;
    return (_a = MG.classIds) == null ? void 0 : _a.has(c.id);
  }).map((c) => c.id);
}
function mgStudents() {
  const ids = /* @__PURE__ */ new Set();
  mgClassIds().forEach((cid2) => {
    const c = clsOf(cid2);
    c.stu.forEach((id) => {
      if (!isDrop(c, id)) ids.add(id);
    });
  });
  return D.st.filter((s) => ids.has(s.id));
}
function mgPickClass(input) {
  if (input.checked) MG.classIds.add(input.value);
  else MG.classIds.delete(input.value);
  const pool = mgStudents(), ids = new Set(pool.map((s) => s.id));
  MG.sel.forEach((id) => {
    if (!ids.has(id)) MG.sel.delete(id);
  });
  $("#mg-class-label").textContent = messageClassLabel(mgClassIds(), "Select classes");
  $("#mg-count").textContent = pool.length;
  $("#mg-students").innerHTML = mgStudentChoices(pool);
  mgPrev();
}
function mgStudentChoices(pool) {
  if (MG.scope != "sel") return "";
  return `<div class="mg-student-options">${pool.map((s) => `<label><input type="checkbox" value="${esc(s.id)}" ${MG.sel.has(s.id) ? "checked" : ""} onchange="this.checked?MG.sel.add(this.value):MG.sel.delete(this.value)"> ${esc(s.name)}</label>`).join("") || "No students."}</div>`;
}
function mgSend() {
  if (!U || U.role != "t") return;
  const sub = MG.subject.trim(), body = MG.body.trim(), cids = mgClassIds();
  if (!sub || !body) return pop("Enter a subject and a message");
  if (!cids.length) return pop("Select at least one class");
  const to = mgStudents().filter((s) => MG.scope == "all" || MG.sel.has(s.id)).map((s) => s.id);
  if (!to.length) return pop(MG.scope == "sel" ? "Select at least one student" : "No students in the selected classes");
  const m = { id: "g" + uid(), t: Date.now(), cids, to, type: MG.type, subject: sub, body, from: tchr(), n: to.length };
  MSGS().push(m);
  MG.subject = "";
  MG.body = "";
  MG.sel.clear();
  save();
  R();
  pop("Message sent to " + to.length + " student" + (to.length == 1 ? "" : "s"));
}
function askDelMsg(id) {
  MDEL = id;
  cfm("Delete this message? Students will no longer see it.", "D.msgs=MSGS().filter(m=>m.id!=MDEL);save();R()");
}
PG.tmg = function() {
  if (!D.classes.length) return noC();
  if (!MG.semester) MG.semester = autoSem();
  if (!MG.classIds) {
    const c = C();
    MG.classIds = new Set(c && classSem(c) == MG.semester ? [c.id] : []);
  }
  const classes = D.classes.filter((c) => classSem(c) == MG.semester), pool = mgStudents(), sent = MSGS().slice().sort((x, y) => y.t - x.t);
  return `<h2>Messages</h2><div class="card"><h3>New message to students</h3><div class="bar"><label>Semester <select onchange="MG.semester=this.value;R()">${["S1", "S2"].map((term) => `<option value="${term}" ${term == MG.semester ? "selected" : ""}>${term}${term == autoSem() ? " · Current" : ""}</option>`).join("")}</select></label>
<div class="mg-classes"><span id="mg-classes-text">Classes</span><details class="mg-class-picker"><summary aria-labelledby="mg-classes-text mg-class-label"><span id="mg-class-label">${esc(messageClassLabel(mgClassIds(), "Select classes"))}</span></summary><div class="mg-class-options">${classes.map((c) => `<label><input type="checkbox" value="${esc(c.id)}" ${MG.classIds.has(c.id) ? "checked" : ""} onchange="mgPickClass(this)"> ${esc(messageClassLabel([c.id]))}</label>`).join("") || '<div class="ne">No classes in this semester.</div>'}</div></details></div>
<label>Type <select onchange="MG.type=this.value">${["announcement", "class", "reminder", "assignment", "general", "district"].map((k) => `<option value="${k}" ${k == MG.type ? "selected" : ""}>${NTT[k][0]}</option>`).join("")}</select></label></div>
<div class="bar"><label><input type="radio" name="mgs" ${MG.scope == "all" ? "checked" : ""} onchange="MG.scope='all';R()"> All students in selected classes (<span id="mg-count">${pool.length}</span>)</label><label><input type="radio" name="mgs" ${MG.scope == "sel" ? "checked" : ""} onchange="MG.scope='sel';R()"> Selected students</label></div>
<div id="mg-students">${mgStudentChoices(pool)}</div>
<input placeholder="Subject" value="${esc(MG.subject)}" oninput="MG.subject=this.value" style="width:100%;margin-bottom:8px"><textarea rows="5" placeholder="Message" oninput="MG.body=this.value" style="width:100%;padding:6px;border:1px solid var(--ln)">${esc(MG.body)}</textarea><div class="bar" style="margin-top:8px"><button class="btn" onclick="mgSend()">Send message</button></div></div>
<div class="card"><h3>Sent messages</h3>${sent.length ? `<div class="ov2"><table class="al"><thead><tr><th>Sent</th><th>Class</th><th>Type</th><th>Subject</th><th>Students</th><th>Read</th><th></th></tr></thead><tbody>${sent.map((m) => {
    const tg = msgTargets(m), rd = tg.filter((id) => ((D.rd || {})[id] || {})[m.id]).length;
    return `<tr><td>${esc(fdt(m.t))}</td><td>${esc(messageClassLabel(messageClassIds(m), "Removed classes"))}</td><td>${ntTag(m.type)}</td><td style="text-align:left;white-space:normal">${esc(m.subject)}</td><td>${tg.length}</td><td>${rd}/${tg.length}</td><td><button class="btn s sm" onclick="askDelMsg('${m.id}')">Delete</button></td></tr>`;
  }).join("")}</tbody></table></div>` : '<small class="n">No messages sent yet. Students see them in their Message Center and bell, tagged with the class and type.</small>'}</div>`;
};
const _ro59 = PG.ro;
PG.ro = function() {
  let h = _ro59();
  const o = D.classes.filter((c) => c.id != C().id);
  h = h.replace(/<button class="btn s" onclick="askUn\('([^']+)'\)">Remove<\/button>/g, (m, id) => `<button class="btn s" onclick="viewAs('${id}')">View as student</button> ${m}`);
  if (o.length) h = h.replace('<div class="bar"><input id="nu"', () => `<div class="bar"><b>Also enroll in:</b> ${o.map((c) => `<label><input type="checkbox" class="xcl" value="${c.id}"> ${esc(c.name)}</label>`).join(" ")}</div><div class="bar"><input id="nu"`);
  return h;
};
const _as59 = addSt;
addSt = function() {
  const n0 = D.st.length, xs = [...document.querySelectorAll(".xcl:checked")].map((e) => e.value);
  _as59();
  const ns = D.st.slice(n0);
  if (ns.length && xs.length) {
    xs.forEach((id) => {
      const k = clsOf(id);
      if (k) ns.forEach((s) => k.stu.push(s.id));
    });
    save();
    R();
  }
};
function viewAs(sid) {
  if (!U || U.role != "t") return;
  PREV = true;
  PRD = {};
  PCID = cid;
  PT = T;
  T = D.cur;
  U = { role: "s", id: sid };
  closeDr();
  md();
  sel = null;
  cid = null;
  pg = "td";
  R();
}
function exitPrev() {
  PREV = false;
  U = { role: "t" };
  cid = PCID;
  T = PT || D.cur;
  pg = "ro";
  sel = null;
  closeDr();
  md();
  R();
}
const _out59 = out;
out = function(f) {
  if (PREV) {
    exitPrev();
    return;
  }
  return _out59(f);
};
const _R59 = R;
R = function() {
  _R59();
  if (!U) return;
  const a = $("#app");
  if (U.role == "t" && D.classes.length) {
    const nav = a.querySelector("nav"), cur = C();
    if (nav) nav.insertAdjacentHTML("afterbegin", `<div class="ncs"><small>Current class</small><select onchange="cid=this.value;R()">${D.classes.map((c) => `<option value="${c.id}" ${cur && c.id == cur.id ? "selected" : ""}>${esc(c.per)} – ${esc(c.name)}</option>`).join("")}</select></div>`);
  }
  if (U.role == "s") {
    const n = unread(U.id).length;
    if (n) {
      const l = [...a.querySelectorAll("nav a")].find((x) => /Message Center/.test(x.textContent));
      if (l) l.insertAdjacentHTML("beforeend", `<i class="bd2">${n}</i>`);
    }
    if (PREV) {
      const s = D.st.find((x) => x.id == U.id), m = a.querySelector("main"), b = [...a.querySelectorAll(".top button")].pop();
      if (m) m.insertAdjacentHTML("afterbegin", `<div class="pv"><span><b>Student preview</b> · you are seeing ${esc(s ? s.name : "")}'s view. Read-state here is not saved.</span><button class="btn s" onclick="exitPrev()">Exit preview</button></div>`);
      if (b) {
        b.textContent = "Exit Preview";
        b.setAttribute("onclick", "exitPrev()");
      }
    }
  }
};
const RM_K = "gw_remember", RE_K = "gw_email", lsGet = (k) => {
  try {
    return localStorage.getItem(k);
  } catch (e) {
    return null;
  }
}, lsSet = (k, v) => {
  try {
    v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
  } catch (e) {
  }
};
const PERS = (on) => firebase.auth.Auth.Persistence[on ? "LOCAL" : "SESSION"];
const rmOn = () => {
  const e = document.getElementById("fbR");
  return e ? e.checked : lsGet(RM_K) !== "0";
};
function rmChange(on) {
  lsSet(RM_K, on ? "1" : "0");
  if (FB) FB.auth.setPersistence(PERS(on)).catch(() => {
  });
}
Object.assign(FBMAP, { "auth/requires-recent-login": ["AUTH-460", "Please sign in again", "Deleting an account needs a recent sign-in.", "Log out, log in again, then retry."], "auth/missing-email": ["AUTH-402", "Email missing", "Enter your email address first.", "Type your email, then try again."], "auth/user-mismatch": ["AUTH-405", "Wrong account", "The credentials belong to a different account.", "Use the account you are signed in with."], "auth/cancelled-popup-request": ["AUTH-497", "Google window cancelled", "Another sign-in window replaced this one.", "Click the Google button once and finish signing in."], "STU-001": ["STU-001", "Student sign-in is not connected yet", "Student logins are not linked to the cloud gradebook, so students cannot sign in on their own yet.", "Teachers can open Roster and press View as student to see exactly what each student sees."] });
function enter(u, msg) {
  if (ENTERING) return Promise.resolve();
  ENTERING = true;
  FBU = u;
  return cloudLoad().then((created) => {
    U = { role: "t" };
    T = D.cur;
    pg = "cc";
    FBE = null;
    RESTORING = false;
    R();
    if (created) cloudSave();
    pop(created ? "Gradebook created" : msg);
  }).catch((e) => {
    FBU = null;
    RESTORING = false;
    if (FB) FB.auth.signOut().catch(() => {
    });
    fbSet(fbMap(e));
  }).then(() => {
    ENTERING = false;
  });
}
function fbLogin() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  const em = ((document.getElementById("fbE") || {}).value || "").trim(), pw = (document.getElementById("fbP") || {}).value || "", rm = rmOn();
  if (!em || !pw) return fbSet({ code: "FORM-003", title: "Missing details", why: "Enter your email and password.", fix: "Fill in both boxes, then log in.", raw: "FORM-003" });
  lsSet(RM_K, rm ? "1" : "0");
  lsSet(RE_K, rm ? em : null);
  FB.auth.setPersistence(PERS(rm)).then(() => FB.auth.signInWithEmailAndPassword(em, pw)).then((cr) => {
    if (!cr.user.emailVerified) return FB.auth.signOut().then(() => {
      throw { code: "EMAIL-UNVERIFIED" };
    });
    return enter(cr.user, "Signed in");
  }).catch((e) => {
    FBU = null;
    fbSet(fbMap(e));
  });
}
function fbGoogle() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  const rm = rmOn();
  lsSet(RM_K, rm ? "1" : "0");
  FB.auth.setPersistence(PERS(rm)).catch(() => {
  });
  FB.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).then((cr) => enter(cr.user, "Signed in with Google")).catch((e) => {
    FBU = null;
    fbSet(fbMap(e));
  });
}
function fbReset() {
  if (!FB) return fbSet(fbMap({ code: "SDK-LOAD" }));
  const em = ((document.getElementById("fbE") || {}).value || "").trim();
  if (!em) return fbSet(fbMap({ code: "auth/missing-email" }));
  FB.auth.sendPasswordResetEmail(em).then(() => {
    FBE = { ok: true, h: "Check your email", msg: "If an account exists for " + em + ", a password reset link was sent." };
    R();
  }).catch((e) => fbSet(fbMap(e)));
}
function fbLoginScreen() {
  const a = $("#app"), bt = 'style="width:auto;padding:8px 16px"';
  let inner;
  if (RESTORING && !FBE) inner = '<p style="text-align:center;margin:30px 0">Checking saved sign-in…</p>';
  else if (FBE && FBE.ok) inner = `<div class="card"><h3>${esc(FBE.h || "Account created")}</h3><p>${esc(FBE.msg)}</p></div><div class="bar"><button class="g2010" ${bt} onclick="FBE=null;lr='t';R()">Go to log in</button></div>`;
  else if (FBE) inner = fbCard(FBE) + `<div class="bar"><button class="g2010" ${bt} onclick="FBE=null;R()">Try again</button> <button class="g2010" ${bt} onclick="FBE=null;lr='t';R()">Back to log in</button></div>`;
  else if (lr == "s") inner = fbCard(fbMap({ code: "STU-001" })) + `<div class="bar"><button class="g2010" ${bt} onclick="lr='t';R()">Back to teacher log in</button></div>`;
  else {
    const isR = lr == "r", go = isR ? "fbRegister()" : "fbLogin()";
    inner = `${isR ? '<label><b>Full name</b></label><input id="fbN">' : ""}<label><b>Email</b></label><input id="fbE" type="email" autocomplete="username" value="${isR ? "" : esc(lsGet(RE_K) || "")}"><label><b>Password</b></label><input id="fbP" type="password" autocomplete="current-password" onkeydown="if(event.key=='Enter')${go}">${isR ? '<label><b>Confirm password</b></label><input id="fbP2" type="password">' : `<div class="rmrow"><label><input type="checkbox" id="fbR" ${lsGet(RM_K) !== "0" ? "checked" : ""} onchange="rmChange(this.checked)"> Remember me</label><span class="lnk" onclick="fbReset()">Forgot password?</span></div>`}
<button class="g2010 pri" onclick="${go}">${isR ? "Create teacher account" : "Log In"}</button><button class="g2010" onclick="fbGoogle()">${GOOGLE_G}<span>${isR ? "Sign up" : "Sign in"} with Google</span></button><p><small class="n">Remember me keeps you signed in on this device. Leave it off on shared computers. An email account must confirm its address before the gradebook opens.</small></p>`;
  }
  a.innerHTML = `<div class="lg"><div class="logo" style="display:flex;align-items:center;justify-content:center;gap:10px">${LOGO(48)}<span style="font-size:30px"><b>Grade</b><i>well</i></span></div><div class="lb"><div class="rib">${lr == "s" ? "Student" : lr == "r" ? "Register" : "Teacher"} Portal</div><div class="tabs" style="margin-top:8px"><button class="${lr == "t" ? "on" : ""}" onclick="lr='t';FBE=null;R()">Log In</button><button class="${lr == "r" ? "on" : ""}" onclick="lr='r';FBE=null;R()">Register</button><button class="${lr == "s" ? "on" : ""}" onclick="lr='s';FBE=null;R()">Student</button></div>${inner}</div></div>`;
}
if (FB) {
  if (lsGet(RM_K) === "0") FB.auth.setPersistence(PERS(false)).catch(() => {
  });
  FB.auth.onAuthStateChanged((u) => {
    const first = RESTORING;
    RESTORING = false;
    if (u && !U && !ENTERING && !NOSAVE && (u.emailVerified || (u.providerData || []).some((p) => p.providerId == "google.com"))) enter(u, "Welcome back");
    else if (first && !U) R();
  });
  setTimeout(() => {
    if (RESTORING) {
      RESTORING = false;
      if (!U) R();
    }
  }, 7e3);
}
const _cs59 = cloudSave;
cloudSave = function() {
  return NOSAVE ? Promise.resolve() : _cs59();
};
function acctOpen() {
  if (!U || U.role != "t") return;
  const t = D.t || {}, ib = 'style="width:100%;padding:8px;border:1px solid var(--ln);margin-top:4px"';
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:460px"><div style="display:flex;justify-content:space-between"><b>My account</b><span class="lnk" onclick="md()">✕</span></div>
<label style="display:block;margin-top:12px"><b>Name</b><input id="ac_n" value="${esc(t.name || "")}" ${ib}></label><label style="display:block;margin-top:12px"><b>Username</b><input id="ac_u" value="${esc(t.u || "")}" ${ib}></label><small class="n">3 to 20 letters, numbers, dots or underscores. The username is shown in your header.</small>
<label style="display:block;margin-top:12px"><b>Email</b><input value="${esc(FBU && FBU.email || "")}" disabled ${ib}></label>
<div class="bar" style="margin-top:14px"><button class="g2010 pri" style="width:auto;padding:8px 16px" onclick="acctSave()">Save changes</button> <button class="g2010" style="width:auto;padding:8px 16px" onclick="md()">Cancel</button></div>
<div class="dz"><b>Danger zone</b><p><small>Permanently delete your account and everything in it: classes, students, grades and messages.</small></p><button class="btn r" onclick="delStep(1)">Delete account…</button></div></div></div>`;
}
function delStep(n) {
  const em = FBU && FBU.email || "", pw = !!FBU && (FBU.providerData || []).some((p) => p.providerId == "password"), w = (h) => `<div class="mb"><div class="mc" style="max-width:480px"><div style="display:flex;justify-content:space-between"><b style="color:#c62828">Delete account · step ${n} of 3</b><span class="lnk" onclick="md()">✕</span></div>${h}</div></div>`;
  if (n == 1) $("#md").innerHTML = w(`<h3 style="margin-top:12px">Delete your account permanently?</h3><p>This erases from the cloud:</p><ul><li>${D.classes.length} class(es), with all assignments and scores</li><li>${D.st.length} student record(s) and their logins</li><li>attendance, messages and settings</li><li>your teacher login (${esc(em)})</li></ul><p><b>This cannot be undone.</b></p><div class="bar"><button class="btn s" onclick="md()">Keep my account</button><button class="btn r" onclick="delStep(2)">Continue</button></div>`);
  else if (n == 2) $("#md").innerHTML = w(`<h3 style="margin-top:12px">Are you absolutely sure?</h3><p>Type <b>DELETE</b> in capital letters to continue.</p><input id="dl_t" autocomplete="off" style="width:100%;padding:8px;border:1px solid var(--ln)" oninput="$('#dl_go').disabled=this.value.trim()!=='DELETE'"><div class="bar" style="margin-top:12px"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" id="dl_go" disabled onclick="delStep(3)">Continue</button></div>`);
  else $("#md").innerHTML = w(`<h3 style="margin-top:12px">Final confirmation</h3><p>${pw ? "Enter your password to confirm it is really you." : "You will be asked to sign in with Google again to confirm."}</p>${pw ? '<input id="dl_p" type="password" placeholder="Password" autocomplete="current-password" style="width:100%;padding:8px;border:1px solid var(--ln);margin-bottom:10px">' : ""}<label><input type="checkbox" id="dl_ok" onchange="$('#dl_fin').disabled=!this.checked"> I understand my data cannot be recovered.</label><div class="bar" style="margin-top:12px"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" id="dl_fin" disabled onclick="delFinal()">Permanently delete my account</button></div>`);
}
function delFinal() {
  const u = FBU;
  if (!u || !FB) return;
  const pw = (u.providerData || []).some((p) => p.providerId == "password"), pv = (document.getElementById("dl_p") || {}).value || "";
  if (pw && !pv) return pop("Enter your password");
  clearTimeout(CQT);
  NOSAVE = true;
  pop("Deleting…");
  (pw ? u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pv)) : u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider())).then(() => FB.db.ref(cloudPath()).remove()).then(() => u.delete()).then(() => {
    lsSet(RE_K, null);
    lsSet(RM_K, null);
    clearTimeout(CQT);
    dirty = false;
    U = null;
    FBU = null;
    D = seed();
    LASTV = 0;
    CLOUDST = "";
    NOSAVE = false;
    lr = "t";
    FBE = { ok: true, h: "Account deleted", msg: "Your account and all its data were permanently deleted." };
    md();
    closeDr();
    R();
  }).catch((e) => {
    NOSAVE = false;
    md();
    fbErrModal(fbMap(e));
  });
}
const _set59 = PG.set;
PG.set = function() {
  return _set59() + '<div class="dz"><b>Delete account</b><p><small>Permanently removes your account, every class and all student data from the cloud. You will confirm three times.</small></p><button class="btn r" onclick="delStep(1)">Delete account…</button></div>';
};
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape" && !FG) {
    md();
    closeDr();
  }
});
(function() {
  const _saV = saveA;
  saveA = function() {
    const p = $("#da_p"), n = $("#da_n");
    if (!p || !n) return _saV();
    if (+p.value < 0) return pop("Total points cannot be negative");
    const bad = [...document.querySelectorAll('[id^="as_"]')].some((e) => {
      const id = e.id.slice(3), d = $("#ad_" + id), k = document.querySelector('.sx[value="' + id + '"]');
      return d && e.value && d.value && d.value < e.value && (!k || k.checked);
    });
    if (bad) return pop("Due date cannot be before the assigned date");
    return _saV();
  };
  document.addEventListener("keydown", function(e) {
    if (e.key !== "Escape" || document.querySelector("#dz .mb")) return;
    try {
      closeDr();
    } catch (x) {
    }
    try {
      md();
    } catch (x) {
    }
  });
})();
function askUnAll() {
  const n = C().stu.length;
  if (!n) return pop("No students in this class");
  cfm("Remove all <b>" + n + "</b> student" + (n > 1 ? "s" : "") + " from <b>" + esc(C().name) + "</b>? Their grades in this class will be kept but hidden. Student accounts are not deleted.", "unAllGo()");
}
function unAllGo() {
  const c = C();
  c.stu = [];
  save();
  R();
  pop("All students removed from class");
}
(function() {
  const _roX = PG.ro;
  PG.ro = function() {
    let h = _roX();
    const n = C().stu.length;
    return n ? h.replace('<button class="btn sv" onclick="commit()">Save</button>', '<button class="btn sv" onclick="commit()">Save</button><button class="btn r" onclick="askUnAll()">Remove All Students (' + n + ")</button>") : h;
  };
})();
const GW_VER = "1.23.21.1";
Object.assign(IP, { cal: "M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM7 11h5v5H7z", out: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.89 2 2 2h8v-2H4V5z" });
Object.assign(NI, { cal: "cal", doc: "doc", more: "apps" });
NAV.s.length = 0;
NAV.s.push(["td", "Today"], ["cal", "Calendar"], ["as", "Assignments"], ["gr", "Grades"], ["gu", "Grade Book Updates"], ["at", "Attendance"], ["sch", "Schedule"], ["doc", "Documents"], ["msg", "Message Center"], ["more", "More"], ["cl", "Classes"]);
const FL2 = ["CH", "DR", "EX"], FL1 = ["T", "L", "I", "M", "X", "D"], FLC = (f) => f == "D" ? "DR" : f == "EX" ? "X" : f;
function fAll(s) {
  const o = [];
  let i = 0;
  while (i < s.length) {
    const t = s.substr(i, 2);
    if (FL2.includes(t)) {
      o.push(t);
      i += 2;
    } else if (FL1.includes(s[i])) {
      o.push(s[i]);
      i++;
    } else return null;
  }
  return o;
}
P = function(v) {
  const raw = String(v == null ? "" : v).trim(), f = [];
  let n = null, lv = "";
  (raw.toUpperCase().match(/[A-Z]+[+-]?|\d+(?:\.\d+)?|\.\d+/g) || []).forEach((t) => {
    if (/^[\d.]/.test(t)) {
      if (n == null) n = parseFloat(t);
      return;
    }
    if (t == "C" || t == "INC") {
      f.push(t == "C" ? "CH" : "I");
      return;
    }
    const all = fAll(t);
    if (all) {
      f.push(...all);
      return;
    }
    let s = t;
    const pre = [], post = [];
    while (s.length > 1) {
      const e2 = s.slice(-2), e1 = s.slice(-1);
      if (s.length > 2 && FL2.includes(e2)) {
        post.unshift(e2);
        s = s.slice(0, -2);
      } else if (FL1.includes(e1)) {
        post.unshift(e1);
        s = s.slice(0, -1);
      } else break;
    }
    while (s.length > 1) {
      const b2 = s.slice(0, 2);
      if (s.length > 2 && FL2.includes(b2)) {
        pre.push(b2);
        s = s.slice(2);
      } else if (FL1.includes(s[0])) {
        pre.push(s[0]);
        s = s.slice(1);
      } else break;
    }
    f.push(...pre, ...post);
    lv += s;
  });
  const fl = [...new Set(f.map(FLC))];
  return { f: fl, n: isNaN(n) ? null : n, lv, raw, z: fl.includes("M") || fl.includes("CH"), x: fl.includes("X") || fl.includes("DR") };
};
FN.D = "Dropped";
const sVal = (q) => q.z ? "0" : q.n != null ? String(+q.n) : q.lv || "", sOut = (a, v) => {
  const s = sVal(P(v));
  return s === "" ? "" : s + "/" + a.pts;
};
const pctOf = (a, q) => q.x ? null : q.z ? 0 : q.n != null && +a.pts > 0 ? q.n / a.pts * 100 : null, fmtP = (p) => p == null ? "—" : +(+p).toFixed(2) + "%";
const fdS = (t) => new Date(t).toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric", year: "2-digit" });
const dLong = (s) => (/* @__PURE__ */ new Date(s + "T12:00:00")).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
const dHead = (s) => (/* @__PURE__ */ new Date(s + "T12:00:00")).toLocaleDateString("en-US", { weekday: "short", month: "2-digit", day: "2-digit", year: "2-digit" });
const dAdd = (s, n) => {
  const d = /* @__PURE__ */ new Date((s || today) + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
flagsH = function(v) {
  return P(v).f.map((f) => `<span class="fch f-${f}">${FN[f] || f}</span>`).join("");
};
scTxt = function(v) {
  if (!String(v == null ? "" : v).trim()) return "Not scored yet";
  const s = sVal(P(v));
  return s === "" ? "—" : s;
};
scLine = function(a, v) {
  if (v === "" || v == null) return "Score cleared";
  const q = P(v), s = sOut(a, v), p = pctOf(a, q), fl = q.f.map((f) => FN[f] || f).join(", ");
  return ((s ? s + (p != null && q.n != null && !q.z ? " (" + Math.round(p) + "%)" : "") : "") + (fl ? (s ? " · " : "") + fl : "")).trim() || "Updated";
};
const scoreH = (a, q) => {
  const s = sVal(q), p = pctOf(a, q);
  return s === "" ? "" : `<b>${esc(s)}/${a.pts}</b>${p != null ? `<small>${fmtP(p)}</small>` : ""}`;
};
function gcell(inp, c, m) {
  const raw = dv(c, m.sid, m.aid), q = P(raw), td = inp.parentNode;
  inp.dataset.raw = raw;
  inp.value = raw === "" ? "" : sVal(q);
  const o = td.querySelector(".gfl");
  if (o) o.remove();
  if (q.f.length) td.insertAdjacentHTML("beforeend", `<span class="gfl">${q.f.map((f) => `<i class="f-${f}" title="${FN[f] || f}">${f == "CH" ? "Ch" : f == "DR" ? "D" : f}</i>`).join("")}</span>`);
}
const _p1g = paint1;
paint1 = function(inp) {
  const m = parseOn(inp), c = C();
  if (!m || !c) return _p1g(inp);
  const foc = document.activeElement === inp;
  if (!foc) inp.value = dv(c, m.sid, m.aid);
  _p1g(inp);
  if (!foc) gcell(inp, c, m);
};
document.addEventListener("focusin", (e) => {
  const i = e.target;
  if (i.matches && i.matches("td.c0 input") && i.dataset.raw != null && i.value !== i.dataset.raw) i.value = i.dataset.raw;
});
document.addEventListener("focusout", (e) => {
  const i = e.target;
  if (i.matches && i.matches("td.c0 input")) setTimeout(() => {
    if (document.activeElement === i || !i.isConnected) return;
    const m = parseOn(i), c = C();
    if (m && c) gcell(i, c, m);
  }, 0);
});
ctApply = function(f) {
  if (!CT || !CTI) return;
  const c = C(), q = P(dv(c, CT.sid, CT.aid));
  let v = "";
  if (f !== "") {
    const fl = q.f.includes(f) ? q.f.filter((x) => x != f) : q.f.concat(f);
    v = (q.lv || "") + (q.n != null ? String(q.n) : "") + fl.join("");
  }
  CTI.value = v;
  setSc(CT.aid, CT.sid, CTI);
  ctHide();
};
const _nf120 = notifFor;
notifFor = function(sid) {
  const st = D.st.find((x) => x.id == sid), fn = st ? st.name.split(" ")[0] : "You", um = {};
  UPD().forEach((u) => um["u" + u.id] = u);
  return _nf120(sid).map((n) => {
    n.txt = n.title;
    const u = um[n.id], c = u && clsOf(u.cid);
    if (c) {
      if (u.kind == "post") n.txt = `${fn} has an updated grade of ${u.v == null ? "—" : gNum(u.v)} in ${c.name}: ${u.label}`;
      else {
        const a = c.as.find((x) => x.id == u.aid);
        if (a) {
          const q = P(u.v), s = sVal(q), fl = q.f.map((f) => FN[f] || f).join(", ");
          n.txt = !String(u.v || "").trim() ? `${fn}'s score on ${a.name} in ${c.name} was cleared` : s !== "" ? `${fn} received a score of ${s} out of ${a.pts} on ${a.name} in ${c.name}${fl ? " (" + fl + ")" : ""}` : `${a.name} in ${c.name} was marked ${fl}`;
        }
      }
    }
    return n;
  });
};
const nrow = (n, r) => `<div class="ni ${r[n.id] ? "" : "un"}" onclick="ntView('${n.id}')"><span class="nd"></span><div class="f1"><a class="nt3">${esc(n.txt || n.title)}</a><div class="mt">${fdR(n.t)}${n.cid ? " · " + esc(clsTag(n.cid)) : ""}</div></div><span class="lk sm2" onclick="event.stopPropagation();nRead('${n.id}',${r[n.id] ? "false" : "true"})">${r[n.id] ? "Mark unread" : "Mark read"}</span></div>`;
function hdrH() {
  const t = U.role == "t", s = !t && D.st.find((x) => x.id == U.id), n = t ? notes().length : unread(U.id).length;
  return `<div class="top hdr"><button class="hb" title="Menu" aria-label="Menu" onclick="navT()">${ic("menu", 24)}</button><span class="lg2" title="Home" onclick="goHome()">${LOGO(30)}<span class="bnm">Gradewell</span></span><span class="hsep"></span><span class="hct">${t ? "Instruction" : "Student"}</span><span class="sp"></span>${t ? `<span id="sv" class="hm">${svh()}</span><button class="hsave" onclick="commit()">Save</button>` : ""}${PREV ? '<button class="hpv" onclick="exitPrev()">Exit Preview</button>' : ""}<button class="hb" title="Notifications" aria-label="Notifications" onclick="event.stopPropagation();bell()">${ic("bell", 24)}${n ? `<i class="bd">${n > 99 ? "99+" : n}</i>` : ""}</button>${t ? `<button class="hb hm" title="Apps" aria-label="Apps" onclick="appsOpen()">${ic("apps", 22)}</button>` : ""}<button class="hb" title="${esc(t ? tchr() : s ? s.name : "")}" aria-label="Account" onclick="event.stopPropagation();umOpen()">${ic("user", 26)}</button></div>`;
}
function hddShow(k, h) {
  let e = $("#hdd");
  if (!e) {
    e = document.createElement("div");
    e.id = "hdd";
    e.addEventListener("click", (ev) => ev.stopPropagation());
    document.body.appendChild(e);
  }
  if (e.dataset.k == k && e.style.display == "block") return hddHide();
  cdClose();
  e.dataset.k = k;
  e.className = k;
  e.innerHTML = h;
  e.style.display = "block";
}
function hddHide() {
  const e = $("#hdd");
  if (e) {
    e.style.display = "none";
    e.dataset.k = "";
  }
}
function bellH() {
  if (!U) return "";
  if (U.role == "t") {
    const ns = notes();
    return `<div class="hh2">Messages</div><a class="hl" onclick="hddHide();pg='tmg';sel=null;R()">Messages</a><div class="hh2">Notifications</div><div class="nl">${ns.map((x) => `<div class="ni un"><span class="nd"></span><div class="f1">${x}<div class="mt">${fdS(Date.now())}</div></div></div>`).join("") || '<div class="ne">You are all caught up.</div>'}</div>`;
  }
  const r = RDS(U.id), all = notifFor(U.id), un = all.filter((n) => !r[n.id]).length;
  return `<div class="hh2">Messages</div><a class="hl" onclick="hddHide();pg='msg';sel=null;R()">Message Center</a><div class="hh2"><span>Notifications</span><button class="mbtn" ${un ? "" : "disabled"} onclick="nAll()">Mark All As Read</button></div><div class="nl">${all.slice(0, 50).map((n) => `<div class="ni ${r[n.id] ? "" : "un"}" onclick="hddHide();ntView('${n.id}')"><span class="nd"></span><div class="f1"><a class="nt3">${esc(n.txt || n.title)}</a><div class="mt">${fdR(n.t)}</div></div></div>`).join("") || '<div class="ne">No notifications yet.</div>'}</div>`;
}
bell = function() {
  hddShow("bell", bellH());
};
function umOpen() {
  const t = U.role == "t", s = !t && D.st.find((x) => x.id == U.id), it = (i, l, a) => `<div class="umi" onclick="hddHide();${a}">${ic(i, 20, "#555")}<span>${l}</span></div>`;
  hddShow("um", `<div class="umh"><b>${esc(t ? tchr() : s ? s.name : "")}</b><span class="mt">${t ? "Teacher" : "Student"}${!t && s ? " · " + esc(s.user) : ""}${PREV ? " · Preview" : ""}</span></div>${t ? it("user", "My Account", "acctOpen()") + it("apps", "Apps", "appsOpen()") : it("apps", "More", "pg='more';sel=null;R()")}${it("out", PREV ? "Exit Preview" : t ? "Close Session" : "Log Out", PREV ? "exitPrev()" : "out()")}<div class="umf mt">Gradewell ${GW_VER}</div>`);
}
function navT() {
  if (innerWidth <= 900) document.body.classList.toggle("mo");
  else document.body.classList.toggle("c");
}
function navX() {
  document.body.classList.remove("mo");
}
document.addEventListener("click", (e) => {
  if (e.target.closest && e.target.closest("nav a")) navX();
}, true);
document.addEventListener("click", () => hddHide());
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") {
    hddHide();
    navX();
  }
});
const CHV = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg>';
let CDS = null, CDI = -1;
function cdl2(s) {
  const o = s.options[s.selectedIndex];
  if (s._b) s._b.innerHTML = `<span>${esc(o ? o.textContent : "")}</span>${CHV}`;
}
function cdd(root) {
  root.querySelectorAll("select:not([multiple]):not([size]):not([data-cd])").forEach((s) => {
    if (s.style.display == "none" || s.hidden) return;
    const w = s.offsetWidth;
    s.dataset.cd = "1";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cdb";
    b.disabled = s.disabled;
    b.setAttribute("aria-haspopup", "listbox");
    b.setAttribute("aria-expanded", "false");
    const label = s.getAttribute("aria-label");
    if (label) {
      b.setAttribute("aria-label", label);
      s.setAttribute("aria-hidden", "true");
    }
    if (w > 40 && !s.closest(".dr,.ncs,.fr")) b.style.minWidth = w + "px";
    s.after(b);
    s.classList.add("cdh");
    s.tabIndex = -1;
    s._b = b;
    cdl2(s);
    s.addEventListener("change", () => cdl2(s));
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      cdOpen(s);
    });
    b.addEventListener("keydown", (e) => cdKey(e, s));
  });
}
function cdReveal(list, item) {
  if (!item) return;
  const view = list.getBoundingClientRect(), row = item.getBoundingClientRect();
  if (row.top < view.top) list.scrollTop += row.top - view.top;
  else if (row.bottom > view.bottom) list.scrollTop += row.bottom - view.bottom;
}
function cdPosition(s, l) {
  const b = s._b, r = b.getBoundingClientRect();
  if (!b.isConnected || r.bottom <= 0 || r.top >= innerHeight) {
    cdClose();
    return;
  }
  l.style.minWidth = r.width + "px";
  const height = Math.min(l.scrollHeight, 280), below = innerHeight - r.bottom;
  l.style.top = (below < height + 10 && r.top > below ? Math.max(6, r.top - height - 2) : r.bottom + 2) + "px";
  l.style.left = Math.max(6, Math.min(r.left, innerWidth - l.offsetWidth - 6)) + "px";
}
function cdOpen(s) {
  if (CDS === s) return cdClose();
  cdClose();
  CDS = s;
  CDI = s.selectedIndex;
  let l = $("#cdl");
  if (!l) {
    l = document.createElement("div");
    l.id = "cdl";
    l.setAttribute("role", "listbox");
    document.body.appendChild(l);
  }
  let h = "", lg = null;
  [...s.options].forEach((o, i) => {
    const g = o.parentNode.tagName == "OPTGROUP" ? o.parentNode : null;
    if (g && g !== lg) h += `<div class="og">${esc(g.label)}</div>`;
    lg = g;
    h += `<div data-i="${i}" role="option" class="${i == s.selectedIndex ? "on ac" : ""}${o.disabled ? " dis" : ""}">${esc(o.textContent)}</div>`;
  });
  l.innerHTML = h;
  l.style.display = "block";
  cdPosition(s, l);
  if (CDS === s) {
    s._b.classList.add("op");
    s._b.setAttribute("aria-expanded", "true");
    cdReveal(l, l.querySelector(".on"));
  }
}
function cdClose() {
  const l = $("#cdl");
  if (l) l.style.display = "none";
  if (CDS && CDS._b) {
    CDS._b.classList.remove("op");
    CDS._b.setAttribute("aria-expanded", "false");
  }
  CDS = null;
}
function cdPick(i) {
  const s = CDS;
  if (!s) return;
  cdClose();
  if (i < 0 || !s.options[i] || s.options[i].disabled) return;
  if (s.selectedIndex !== i) {
    s.selectedIndex = i;
    cdl2(s);
    s.dispatchEvent(new Event("input", { bubbles: true }));
    s.dispatchEvent(new Event("change", { bubbles: true }));
  }
  if (s._b && s._b.isConnected) s._b.focus();
}
function cdKey(e, s) {
  const k = e.key, op = CDS === s, n = s.options.length;
  if (k == "ArrowDown" || k == "ArrowUp") {
    e.preventDefault();
    if (!op) return cdOpen(s);
    let i = CDI;
    do {
      i += k == "ArrowDown" ? 1 : -1;
    } while (i >= 0 && i < n && s.options[i].disabled);
    if (i < 0 || i >= n) return;
    CDI = i;
    $("#cdl").querySelectorAll("div[data-i]").forEach((d) => d.classList.toggle("ac", +d.dataset.i == i));
    cdReveal($("#cdl"), $("#cdl .ac"));
  } else if (k == "Enter" || k == " ") {
    e.preventDefault();
    op ? cdPick(CDI) : cdOpen(s);
  } else if (k == "Escape" && op) {
    e.preventDefault();
    e.stopPropagation();
    cdClose();
  } else if (k == "Tab" && op) cdClose();
}
document.addEventListener("click", (e) => {
  const d = e.target.closest && e.target.closest("#cdl div[data-i]");
  if (d) return cdPick(+d.dataset.i);
  if (CDS && !(e.target.closest && e.target.closest("#cdl"))) cdClose();
});
addEventListener("resize", cdClose);
document.addEventListener("scroll", (e) => {
  var _a, _b;
  if (CDS && !((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "#cdl"))) cdPosition(CDS, $("#cdl"));
}, true);
new MutationObserver(() => {
  if (cdd.q) return;
  cdd.q = requestAnimationFrame(() => {
    cdd.q = 0;
    cdd(document);
  });
}).observe(document.body, { childList: true, subtree: true });
const _R120 = R;
R = function() {
  const b = document.body;
  b.classList.toggle("s", !!U && U.role == "s");
  b.classList.toggle("t", !!U && U.role == "t");
  cdClose();
  _R120();
  if (!U) {
    hddHide();
    return;
  }
  const a = $("#app"), tp = a.querySelector(".top");
  if (tp) tp.outerHTML = hdrH();
  const w = a.querySelector(".wrap");
  if (w && !w.querySelector(".nbk")) w.insertAdjacentHTML("beforeend", '<div class="nbk" onclick="navX()"></div>');
  const d = $("#hdd"), rk = U.role + pg + (U.id || "");
  if (R.k !== rk) {
    R.k = rk;
    hddHide();
  } else if (d && d.style.display == "block") {
    if (d.dataset.k == "bell") d.innerHTML = bellH();
    else hddHide();
  }
};
function arow(r, showC) {
  const { c, a, v, q } = r;
  return `<div class="arow" onclick="openMdC('${c.id}','${a.id}')"><div class="f1"><a class="lk">${esc(a.name)}</a><div class="mt">${showC === false ? "" : esc(c.name) + " · "}Due ${fd(a.due)}${nc(c, a) ? " · Not counted" : ""}</div></div><div class="afl">${flagsH(v)}</div><div class="asc">${scoreH(a, q)}</div></div>`;
}
const sec = (t, n, body) => `<div class="box"><div class="bh">${t}${n != null ? ` <span class="cnt">${n}</span>` : ""}</div>${body}</div>`;
PG.td = function() {
  const sid = U.id, s = D.st.find((x) => x.id == sid) || {}, all = sAsg(sid), wk = dAdd(today, 7), cls = mine(), r = RDS(sid);
  const dT = all.filter((x) => x.a.due == today && x.st != "exempt"), dW = all.filter((x) => x.st == "upcoming" && x.a.due > today && x.a.due <= wk).sort(dAsc), mi = all.filter(FFS.attn).sort(dDesc);
  return `<div class="ph"><h2>Today</h2><span class="mt">${dLong(today)}</span></div><p class="hi">Hi, ${esc((s.name || "").split(" ")[0])}!</p><div class="tgrid"><div>
${sec("Today's Schedule", null, cls.map((c) => {
    const g = calc(c, sid, D.cur).pct;
    return `<div class="srow" onclick="cid='${c.id}';sel=1;pg='gr';R()"><span class="spd">${esc(c.per)}</span><div class="f1"><a class="lk">${esc(c.name)}</a><div class="mt">${[c.time, c.room ? "Rm " + c.room : "", tchr()].filter(Boolean).map(esc).join(" · ")}</div></div><span class="sgr">${g == null ? "" : gNum(g) + "% " + L(g, c)}</span></div>`;
  }).join("") || '<div class="ne">No classes scheduled.</div>')}
${sec("Recent Notifications", null, notifFor(sid).slice(0, 5).map((n) => nrow(n, r)).join("") || '<div class="ne">No notifications yet.</div>')}</div><div>
${sec("Due Today", dT.length, dT.map((x) => arow(x)).join("") || '<div class="ne">Nothing due today.</div>')}
${sec("Due This Week", dW.length, dW.map((x) => arow(x)).join("") || '<div class="ne">Nothing else due in the next 7 days.</div>')}
${mi.length ? sec("Needs Attention", mi.length, mi.slice(0, 6).map((x) => arow(x)).join("") + (mi.length > 6 ? `<div class="ne"><a class="lk" onclick="AF='attn';AC='*';pg='as';R()">View all ${mi.length}</a></div>` : "")) : ""}</div></div>`;
};
let CALM = today.slice(0, 7), CALD = today;
function calNav(d) {
  let [y, m] = CALM.split("-").map(Number);
  m += d;
  if (m < 1) {
    m = 12;
    y--;
  }
  if (m > 12) {
    m = 1;
    y++;
  }
  CALM = y + "-" + String(m).padStart(2, "0");
  R();
}
PG.cal = function() {
  const sid = U.id, by = {}, at = {}, [y, m] = CALM.split("-").map(Number), st = new Date(y, m - 1, 1).getDay(), nd = new Date(y, m, 0).getDate();
  sAsg(sid).forEach((r) => {
    if (r.a.due) (by[r.a.due] = by[r.a.due] || []).push(r);
  });
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), v = D.att[k][sid], c = clsOf(ci);
    if (c && c.stu.includes(sid) && v && v.s && v.s != "P") (at[d] = at[d] || []).push({ c, s: v.s, cm: v.c || "" });
  });
  let g = "";
  for (let i = 0; i < st; i++) g += '<div class="cd0"></div>';
  for (let d = 1; d <= nd; d++) {
    const ds = CALM + "-" + String(d).padStart(2, "0"), it = by[ds] || [], aa = at[ds] || [];
    g += `<div class="cday${ds == today ? " tdy" : ""}${ds == CALD ? " sel" : ""}" onclick="CALD='${ds}';R()"><span class="dn">${d}</span>${it.slice(0, 3).map((r) => `<span class="cev ${r.st}" title="${esc(r.a.name)}">${esc(r.a.name)}</span>`).join("")}${it.length > 3 ? `<span class="cmore">+${it.length - 3} more</span>` : ""}${aa.map((x) => `<span class="cev at">${ATN[x.s] || x.s}</span>`).join("")}</div>`;
  }
  const li = (by[CALD] || []).sort((a, b) => a.c.name.localeCompare(b.c.name)), la = at[CALD] || [];
  return `<h2>Calendar</h2><div class="box"><div class="calh"><button class="btn s sm" onclick="calNav(-1)" aria-label="Previous month">‹</button><span class="ttl">${new Date(y, m - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span><button class="btn s sm" onclick="calNav(1)" aria-label="Next month">›</button><button class="btn s sm" onclick="CALM=today.slice(0,7);CALD=today;R()">Today</button></div><div class="calg">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x) => `<div class="cwh">${x}</div>`).join("")}${g}</div></div>
<div class="box"><div class="bh">${dLong(CALD)}</div>${li.map((r) => arow(r)).join("")}${la.map((x) => `<div class="arow" style="cursor:default"><div class="f1">${esc(x.c.name)}<div class="mt">Attendance${x.cm ? " · " + esc(x.cm) : ""}</div></div><span class="fch at-${x.s}">${ATN[x.s]}</span></div>`).join("")}${li.length || la.length ? "" : '<div class="ne">Nothing on this day.</div>'}</div>`;
};
PG.as = function() {
  let rs = sAsg(U.id);
  if (AC != "*" && !mine().some((c) => c.id == AC)) AC = "*";
  if (AC != "*") rs = rs.filter((r) => r.c.id == AC);
  const F2 = { all: ["All", FFS.all], attn: ["Needs Attention", FFS.attn], upcoming: ["Upcoming", FFS.upcoming], graded: ["Scored", FFS.graded] };
  if (!F2[AF]) AF = "all";
  const sh = rs.filter(F2[AF][1]).sort(AF == "upcoming" ? dAsc : dDesc), g = {}, ord = [];
  sh.forEach((r) => {
    const k = r.a.due || "";
    if (!g[k]) {
      g[k] = [];
      ord.push(k);
    }
    g[k].push(r);
  });
  return `<h2>Assignments</h2><div class="tbar"><div class="tabs2">${Object.keys(F2).map((k) => `<button class="${AF == k ? "on" : ""}" onclick="AF='${k}';R()">${F2[k][0]} <span>${rs.filter(F2[k][1]).length}</span></button>`).join("")}</div><select onchange="AC=this.value;R()"><option value="*">All Courses</option>${mine().map((c) => `<option value="${c.id}" ${c.id == AC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
<div class="box">${ord.map((k) => `<div class="dgh">${k ? dHead(k) : "No due date"}</div>${g[k].map((r) => arow(r)).join("")}`).join("") || '<div class="ne">No assignments to show.</div>'}</div>`;
};
stBody = function(c, sid, click) {
  const p4 = D.mode == "p4", ps = per().filter((p) => {
    var _a;
    return (c.pv || {})[p[0]] !== false && +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) !== 0;
  }), ks = ps.map((p) => p[0]), top = p4 ? ks.includes("S1-18") ? "S1-18" : ks[ks.length - 1] : ks.includes(D.cur) ? D.cur : ks[ks.length - 1];
  const info = `<button class="ib2" title="Grading information" onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}')">i</button>`;
  const hd = (t, k, v, ip) => `<span class="pnt">${esc(t)} <small>(${esc(k)})</small></span><span class="pnv">${v == null ? '<span class="mt">—</span>' : `${gNum(v)}% <span class="mt">${L(v, c)}</span>`}${ip && v != null ? "<small>In-progress</small>" : ""}</span>${info}`;
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    return `<div class="arow" onclick="${click}('${a.id}')"><div class="f1"><a class="lk">${esc(a.name)}</a><div class="mt">Due ${fd(a.due)}${mu != 1 && mu != 0 ? " · Multiplier: " + mu : ""}${nc(c, a) ? " · Not included in grade" : ""}</div>${cm ? `<div class="mt cmt">${CMI}${esc(cm.length > 90 ? cm.slice(0, 90) + "…" : cm)}</div>` : ""}</div><div class="afl">${flagsH(v)}</div><div class="asc">${scoreH(a, q)}</div></div>`;
  };
  const h = ps.map((p) => {
    if (p[0] != top) {
      const v = ((c.post || {})[p[0]] || {})[sid];
      return `<div class="pnl"><div class="pnh">${hd(p[1], p[0], v == null ? null : v, false)}</div></div>`;
    }
    const g = calc(c, sid, p4 ? "S1" : p[0]), list = c.as.filter((a) => a.portal !== false && !a.draft && !P((c.sc[sid] || {})[a.id]).f.includes("X") && (p4 || tm(a, p[0]) == p[0])).sort(cmpA), pk = "p-" + p[0], op = DST[pk] === void 0 ? true : DST[pk];
    const cats = c.cats.map((k) => {
      const as = list.filter((a) => a.cat == k.id);
      if (!as.length) return "";
      const r = g.r[k.id] || {}, ck = "c-" + p[0] + "-" + k.id;
      return `<details class="ctg" data-k="${ck}" ${DST[ck] === false ? "" : "open"} ontoggle="dtog(this)"><summary><span><span class="ctn">${esc(k.name)}</span>${k.sw ? ` <small class="mt">Weight: ${k.weight}</small>` : ""}</span><span>${r.pct != null ? fmtP(r.pct) : ""}${r.p ? ` <small class="mt">(${+(+r.e).toFixed(2)}/${+(+r.p).toFixed(2)})</small>` : ""}</span></summary>${as.map(row).join("")}</details>`;
    }).join("");
    return `<details class="pnl" data-k="${pk}" ${op ? "open" : ""} ontoggle="dtog(this)"><summary class="pnh">${hd(p[1], p[0], g.pct, true)}</summary>${cats || '<div class="ne">No assignments yet.</div>'}</details>`;
  }).join("");
  let fa = null;
  try {
    fa = finalAvg(c, sid);
  } catch (e) {
  }
  return h + `<div class="pnl"><div class="pnh">${hd("Final Avg", D.cur, fa, !D.closed[T])}</div></div>`;
};
function gcard(c, sid) {
  const g = calc(c, sid, D.cur).pct, post = c.post || {}, ps = per().filter((p) => (c.pv || {})[p[0]] !== false);
  return `<div class="box"><div class="gch" onclick="cid='${c.id}';sel=1;R()"><div class="f1"><a class="lk">${esc(c.name)}</a><div class="mt">${esc(c.per)} · ${esc(tchr())}${c.room ? " · Rm " + esc(c.room) : ""}</div></div><span class="chev">›</span></div>${ps.map((p) => {
    const v = (post[p[0]] || {})[sid];
    return `<div class="gt"><span>${esc(p[1])} <span class="mt">(${esc(p[0])})</span></span><b>${v == null ? '<span class="mt">—</span>' : gNum(v) + "% " + L(v, c)}</b></div>`;
  }).join("")}<div class="gt cur"><span>Current Grade <span class="mt">In-progress</span></span><b>${g == null ? "—" : gNum(g) + "% " + L(g, c)}</b></div></div>`;
}
PG.gr = function() {
  const sid = U.id, cls = mine();
  if (!cls.length) return '<h2>Grades</h2><div class="box"><div class="ne">You are not enrolled in any classes yet.</div></div>';
  const c = C(), tl = `<span class="mt">Term ${esc(D.cur)} (${esc(PD[D.cur] || "")})</span>`;
  if (sel && c && cls.includes(c)) {
    const g = calc(c, sid, D.cur).pct;
    return `<div class="bc"><a class="lk" onclick="sel=null;R()">Grades</a> › ${esc(c.name)}</div><div class="crsh"><div><h2>${esc(c.name)}</h2><div class="mt">${esc(c.per)} · ${esc(tchr())}${c.room ? " · Rm " + esc(c.room) : ""}${c.time ? " · " + esc(c.time) : ""}</div></div><div class="crsg"><span class="mt">Current Grade</span><b>${g == null ? "—" : gNum(g) + "%"}</b> ${g == null ? "" : L(g, c)}</div></div><div class="tbar">${tl}<span class="sp"></span></div><div class="box">${stBody(c, sid, "openMd")}</div>`;
  }
  return `<h2>Grades</h2><div class="tbar">${tl}</div>${cls.map((k) => gcard(k, sid)).join("")}`;
};
openMd = function(aid) {
  const c = C(), a = c && c.as.find((x) => x.id == aid);
  if (!a) return;
  const sid = U.id, v = (c.sc[sid] || {})[aid] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[aid] || "", pc = pctOf(a, q), links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x)), sx = (t, h) => `<div class="asec"><h4>${t}</h4><div>${h}</div></div>`;
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc amd" role="dialog" aria-label="${esc(a.name)}"><div class="amh"><div><div class="mt">${esc(c.name)}</div><h2>${esc(a.name)}</h2></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div>
<div class="amg"><div class="kv"><span>Assigned</span><b>${fd(a.start)}</b></div><div class="kv"><span>Due</span><b>${fd(a.due)}</b></div><div class="kv"><span>Category</span><b>${esc(kof(c, a).name)}</b></div><div class="kv"><span>Total Points</span><b>${a.pts}</b></div>${am(a) != 1 ? `<div class="kv"><span>Multiplier</span><b>${am(a)}</b></div>` : ""}</div>
<div class="ams"><div><span class="mt">Score</span><div class="big2">${esc(sOut(a, v)) || "—"}</div>${pc != null ? `<span class="mt">${fmtP(pc)}</span>` : ""}</div><div class="afl">${flagsH(v) || '<span class="mt">No flags</span>'}</div></div>
${nc(c, a) ? '<div class="nb3">This assignment is not included in the grade calculation.</div>' : ""}${cm ? sx("Teacher Comment", esc(cm)) : ""}${a.cm ? sx("Comments", esc(a.cm)) : ""}${a.desc ? sx("Instructions", esc(a.desc)) : ""}${links.length ? sx("Resources", links.map((l) => `<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("<br>")) : ""}
<div class="mf"><button class="btn" onclick="md()">Close</button></div></div></div>`;
};
const ATN = { P: "Present", A: "Absent", T: "Tardy", O: "Out" }, ATC = ["P", "A", "T", "O"];
PG.at = function() {
  const sid = U.id, rows = [];
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), c = clsOf(ci), v = D.att[k][sid];
    if (c && c.stu.includes(sid) && v && v.s) rows.push({ d, c, s: v.s, cm: v.c || "" });
  });
  rows.sort((x, y) => y.d.localeCompare(x.d));
  const n = (k) => rows.filter((r) => r.s == k).length, ev = rows.filter((r) => r.s != "P");
  return `<h2>Attendance</h2><div class="kpis">${ATC.map((k) => `<div class="kp at-${k}"><b>${n(k)}</b><small>${ATN[k]}</small></div>`).join("")}</div>
<div class="box"><div class="bh">Summary by Course</div><div class="ov2"><table class="al"><thead><tr><th>Course</th><th>Absences</th><th>Tardies</th><th>Out</th><th>Present Rate</th></tr></thead><tbody>${mine().map((c) => {
    const r = rows.filter((x) => x.c.id == c.id), k = (s) => r.filter((x) => x.s == s).length;
    return `<tr><td>${esc(c.name)}<div class="mt">${esc(c.per)}</div></td><td>${k("A")}</td><td>${k("T")}</td><td>${k("O")}</td><td>${r.length ? Math.round((k("P") + k("T")) / r.length * 100) + "%" : "—"}</td></tr>`;
  }).join("")}</tbody></table></div></div>
<div class="box"><div class="bh">Absences &amp; Tardies</div>${ev.map((r) => `<div class="arow" style="cursor:default"><div class="f1">${esc(r.c.name)}<div class="mt">${dLong(r.d)}${r.cm ? " · " + esc(r.cm) : ""}</div></div><span class="fch at-${r.s}">${ATN[r.s] || r.s}</span></div>`).join("") || '<div class="ne">No absences or tardies.</div>'}</div>`;
};
PG.doc = function() {
  const sid = U.id, cls = mine(), it = [["CUR", "Current Grade Report", "In-progress grades for every course"]];
  per().forEach((p) => {
    if (cls.some((c) => ((c.post || {})[p[0]] || {})[sid] != null)) it.push([p[0], p[1] + " Report", "Posted " + p[0] + " grades"]);
  });
  return `<h2>Documents</h2><div class="box">${it.map((x) => `<div class="arow" onclick="docOpen('${esc(x[0])}')"><div class="f1"><a class="lk">${esc(x[1])}</a><div class="mt">${esc(x[2])}</div></div><span class="chev">›</span></div>`).join("")}</div>`;
};
function docOpen(k) {
  const sid = U.id, s = D.st.find((x) => x.id == sid) || {}, lb = k == "CUR" ? "Current Grade Report" : (per().find((p) => p[0] == k) || [0, k])[1] + " Report";
  const rows = mine().map((c) => {
    const v = k == "CUR" ? calc(c, sid, D.cur).pct : ((c.post || {})[k] || {})[sid];
    return `<tr><td>${esc(c.per)}</td><td>${esc(c.name)}</td><td>${esc(tchr())}</td><td>${v == null ? "—" : gNum(v) + "%"}</td><td>${v == null ? "" : L(v, c)}</td></tr>`;
  }).join("");
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc amd" id="prt"><div class="amh"><div><div class="mt">Gradewell · ${esc(lb)}</div><h2>${esc(s.name || "")}</h2><div class="mt">Term ${esc(D.cur)} · Generated ${fd(today)}</div></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div><div class="ov2" style="padding:14px 20px"><table class="al"><thead><tr><th>Period</th><th>Course</th><th>Teacher</th><th>Grade</th><th>Mark</th></tr></thead><tbody>${rows}</tbody></table></div><div class="mf"><button class="btn" onclick="docPrint()">Print</button><button class="btn s" onclick="md()">Close</button></div></div></div>`;
}
function docPrint() {
  document.body.classList.add("prm");
  window.print();
  setTimeout(() => document.body.classList.remove("prm"), 800);
}
PG.more = function() {
  const s = D.st.find((x) => x.id == U.id) || {}, t = (i, l, a) => `<div class="mtile" onclick="${a}">${ic(i, 28, "#1565c0")}<span>${l}</span></div>`;
  return `<h2>More</h2><div class="mgrid">${t("school", "Classes", "pg='cl';R()")}${t("clock", "Schedule", "pg='sch';R()")}${t("doc", "Documents", "pg='doc';R()")}${t("mail", "Message Center", "pg='msg';R()")}${t("out", PREV ? "Exit Preview" : "Log Out", PREV ? "exitPrev()" : "out()")}</div><div class="box"><div class="bh">Account</div><div class="kvr"><span>Name</span><span>${esc(s.name || "")}</span></div><div class="kvr"><span>Username</span><span>${esc(s.user || "")}</span></div><div class="kvr"><span>Version</span><span>Gradewell ${GW_VER}</span></div></div>`;
};
PG.msg = function() {
  const sid = U.id, r = RDS(sid), cls = mine();
  if (NC != "*" && !cls.some((c) => c.id == NC)) NC = "*";
  const l = notifFor(sid).filter((n) => NC == "*" || n.cid == NC), un = l.filter((n) => !r[n.id]).length;
  const FM = { all: ["All", () => 1], unread: ["Unread", (n) => !r[n.id]], msgs: ["Announcements", (n) => n.msg], assign: ["Assignments", (n) => ["assignment", "missing", "reminder"].includes(n.type)], grades: ["Grades", (n) => n.type == "grade"], att: ["Attendance", (n) => n.type == "attendance"] };
  if (!FM[NF]) NF = "all";
  return `<h2>Message Center</h2><div class="tbar"><div class="tabs2">${Object.keys(FM).map((k) => `<button class="${NF == k ? "on" : ""}" onclick="NF='${k}';R()">${FM[k][0]} <span>${l.filter(FM[k][1]).length}</span></button>`).join("")}</div><select onchange="NC=this.value;R()"><option value="*">All Courses</option>${cls.map((c) => `<option value="${c.id}" ${c.id == NC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><button class="btn s" ${un ? "" : "disabled"} onclick="nAll()">Mark All As Read</button></div>
<div class="box">${l.filter(FM[NF][1]).map((n) => nrow(n, r)).join("") || '<div class="ne">No messages here.</div>'}</div>`;
};
let ATV = "list", SEM = "att", SSEL = null;
const ini = (n) => String(n || "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
function seatL(c) {
  const L2 = c.seat = c.seat || { r: 5, c: 6, m: {} }, ok = new Set(c.stu), seen = /* @__PURE__ */ new Set();
  Object.keys(L2.m).forEach((k) => {
    const [r, q] = k.split("-").map(Number), s = L2.m[k];
    if (!ok.has(s) || seen.has(s) || r >= L2.r || q >= L2.c) delete L2.m[k];
    else seen.add(s);
  });
  return L2;
}
function seatCyc(sid) {
  const k = C().id + "|" + dt, cur = ((D.att[k] || {})[sid] || {}).s || "P";
  setAt(sid, ATC[(ATC.indexOf(cur) + 1) % 4]);
}
function seatMove(src, k) {
  const L2 = seatL(C());
  if (src[0] == "u") {
    const sid = src.slice(1);
    Object.keys(L2.m).forEach((x) => {
      if (L2.m[x] == sid) delete L2.m[x];
    });
    L2.m[k] = sid;
  } else {
    const j = src.slice(1);
    if (j == k) return;
    const a = L2.m[j], b = L2.m[k];
    if (b) L2.m[j] = b;
    else delete L2.m[j];
    if (a) L2.m[k] = a;
  }
  save();
}
function seatClick(k) {
  const sid = seatL(C()).m[k];
  if (SEM == "att") {
    if (sid) seatCyc(sid);
    return;
  }
  if (!SSEL) {
    if (sid) {
      SSEL = "d" + k;
      R();
    }
    return;
  }
  seatMove(SSEL, k);
  SSEL = null;
  R();
}
function seatUn(sid) {
  if (SEM == "att") return seatCyc(sid);
  SSEL = SSEL == "u" + sid ? null : "u" + sid;
  R();
}
function seatDrag(e, src) {
  e.dataTransfer.setData("text/plain", src);
  e.dataTransfer.effectAllowed = "move";
}
function seatDrop(e, k) {
  e.preventDefault();
  const s = e.dataTransfer.getData("text/plain");
  if (s) {
    seatMove(s, k);
    SSEL = null;
    R();
  }
}
function seatDim(w, v) {
  const L2 = seatL(C());
  L2[w] = Math.max(1, Math.min(12, parseInt(v) || 1));
  seatL(C());
  save();
  R();
}
function seatAuto() {
  const c = C(), L2 = seatL(c), ln = (s) => s.name.split(" ").slice(-1)[0], ss = stu(c).slice().sort((x, y) => ln(x).localeCompare(ln(y)) || x.name.localeCompare(y.name));
  while (L2.r * L2.c < ss.length) L2.r++;
  L2.m = {};
  ss.forEach((s, i) => L2.m[Math.floor(i / L2.c) + "-" + i % L2.c] = s.id);
  save();
  R();
  pop("Seats filled A–Z");
}
function seatClear() {
  cfm("Clear every seat in this seating chart?", "seatL(C()).m={};save();R()");
}
function seatH(tg) {
  const c = C();
  if (!c) return noC();
  const L2 = seatL(c), key = c.id + "|" + dt, ss = stu(c), ed = SEM == "edit";
  D.att[key] = D.att[key] || {};
  ss.forEach((s) => {
    const v = D.att[key][s.id] = D.att[key][s.id] || {};
    if (!v.s) v.s = "P";
  });
  const d = D.att[key], seated = new Set(Object.values(L2.m)), un = ss.filter((s) => !seated.has(s.id)), n = (k) => ss.filter((s) => d[s.id].s == k).length;
  let g = "";
  for (let r = 0; r < L2.r; r++) for (let q = 0; q < L2.c; q++) {
    const k = r + "-" + q, sid = L2.m[k], s = sid && D.st.find((x) => x.id == sid), dd = `ondragover="event.preventDefault()" ondrop="seatDrop(event,'${k}')" onclick="seatClick('${k}')"`;
    g += s ? `<div class="desk s-${d[sid].s}${SSEL == "d" + k ? " pk" : ""}" ${ed ? `draggable="true" ondragstart="seatDrag(event,'d${k}')"` : ""} ${dd} title="${esc(s.name)}"><span class="av">${esc(ini(s.name))}</span><span class="dnm">${esc(s.name)}</span>${ed ? "" : `<span class="dst">${ATN[d[sid].s]}</span>`}</div>` : `<div class="desk emp" ${dd}>${ed ? '<span class="mt">Empty</span>' : ""}</div>`;
  }
  return `<h2>Attendance</h2>${tg}<div class="tbar"><input type="date" value="${dt}" onchange="dt=this.value||today;R()"><button class="btn s sm" onclick="dt=dAdd(dt,-1);R()">‹ Prev day</button><button class="btn s sm" onclick="dt=dAdd(dt,1);R()">Next day ›</button><button class="btn sv" onclick="commit()">Save</button><span class="sp"></span><div class="tabs2"><button class="${ed ? "" : "on"}" onclick="SEM='att';SSEL=null;R()">Take Attendance</button><button class="${ed ? "on" : ""}" onclick="SEM='edit';SSEL=null;R()">Arrange Seats</button></div></div>
<div class="box"><div class="bh">${esc(c.per)} – ${esc(c.name)} <span class="mt">${fd(dt)} · Present ${n("P")} · Absent ${n("A")} · Tardy ${n("T")} · Out ${n("O")}</span></div>
${ed ? `<div class="tbar pad">Rows <input type="number" min="1" max="12" value="${L2.r}" style="width:64px" onchange="seatDim('r',this.value)"> Columns <input type="number" min="1" max="12" value="${L2.c}" style="width:64px" onchange="seatDim('c',this.value)"><button class="btn s sm" onclick="seatAuto()">Auto-fill A–Z</button><button class="btn s sm" onclick="seatClear()">Clear chart</button><span class="mt">Drag a student onto a desk, or tap a student then a desk. Tap two desks to swap them.</span></div>` : `<div class="tbar pad"><span>Set all:</span>${ATC.map((k) => `<button class="btn sm atb-${k}" onclick="setAll('${k}')">${ATN[k]}</button>`).join("")}<span class="mt">Tap a desk to cycle Present → Absent → Tardy → Out.</span></div>`}
<div class="front">Front of room</div><div class="seatg" style="grid-template-columns:repeat(${L2.c},minmax(0,1fr))">${g}</div>
${un.length ? `<div class="bh2">${seated.size ? "Not seated" : "No seats assigned yet. Use Arrange Seats or Auto-fill A–Z."} (${un.length})</div><div class="uns">${un.map((s) => `<span class="uchip s-${d[s.id].s}${SSEL == "u" + s.id ? " pk" : ""}" draggable="true" ondragstart="seatDrag(event,'u${s.id}')" onclick="seatUn('${s.id}')">${esc(s.name)}${ed ? "" : " · " + ATN[d[s.id].s]}</span>`).join("")}</div>` : ""}</div>`;
}
const _att120 = PG.att;
PG.att = function() {
  const tg = `<div class="tbar"><div class="tabs2"><button class="${ATV == "list" ? "on" : ""}" onclick="ATV='list';R()">List</button><button class="${ATV == "seat" ? "on" : ""}" onclick="ATV='seat';SSEL=null;R()">Seating Chart</button></div></div>`;
  if (ATV == "seat" && D.classes.length) return seatH(tg);
  const h = _att120(), i = h.indexOf("</h2>");
  return i < 0 ? tg + h : h.slice(0, i + 5) + tg + h.slice(i + 5);
};
const _dr120 = dr;
dr = function(h) {
  $("#dr").classList.remove("ae");
  _dr120(h);
};
const _cd120 = closeDr;
closeDr = function() {
  _cd120();
  $("#dr").classList.remove("ae");
  AE_SCORE = null;
};
let AE_SCORE = null;
function aeGradeStudents(c) {
  return stu(c).filter((s) => !isDrop(c, s.id));
}
function aeScorePanel(c, a, stats) {
  const students = aeGradeStudents(c);
  return `<aside class="fsec ae-score" aria-labelledby="ae-score-title">
<h4 class="fh" id="ae-score-title" tabindex="-1">Score students</h4><div class="fb">${stats}
<div class="ae-roster-tools"><b>Students</b><button type="button" class="btn s sm" onclick="aeScoreSelect(true)">Select all</button><button type="button" class="btn s sm" onclick="aeScoreSelect(false)">Clear selection</button><span class="mt" id="ae-score-count" aria-live="polite">0 selected</span></div>
<div class="ae-score-roster">${students.map((s) => `<label><input type="checkbox" value="${esc(s.id)}" onchange="if(!this.checked)AE_SCORE.pending.delete(this.value);aeScoreRefresh()"><span>${esc(s.name)}</span><small data-ae-score="${esc(s.id)}">${esc(dv(c, s.id, a.id) || "—")}</small></label>`).join("") || '<div class="ne">No active students.</div>'}</div>
<div class="ae-score-options">
<label>Method <select id="ae-score-mode" onchange="aeScoreMode()"><option value="random">Random range</option><option value="fixed">Same score or flag</option></select></label>
<div class="ae-score-range"><label>Minimum <input id="ae-score-min" type="number" min="0" max="9999" step="any" value="0"></label><label>Maximum <input id="ae-score-max" type="number" min="0" max="9999" step="any" value="${+a.pts || 100}"></label><label>Step <input id="ae-score-step" type="number" min="0.000001" step="any" value="1"></label></div>
<div class="ae-score-fixed" hidden><label>Score or flag <input id="ae-score-fixed" placeholder="85, M, X, 90LT"></label></div>
<label class="ck"><input type="checkbox" id="ae-score-blanks" checked> Only fill blank scores</label>
<div class="bar"><button type="button" class="btn s sm" id="ae-score-prepare" onclick="aeScorePrepare()" disabled>Prepare scores</button><button type="button" class="btn s sm" id="ae-score-clear" onclick="aeScoreClear()" disabled>Clear prepared scores</button></div>
<div class="mt" id="ae-score-ready" aria-live="polite">Prepared scores apply when you save the assignment.</div></div></div></aside>`;
}
function aeScoreMode() {
  const random = $("#ae-score-mode").value == "random";
  $(".ae-score-range").hidden = !random;
  $(".ae-score-fixed").hidden = random;
}
function aeScoreRefresh() {
  const c = C(), batch = AE_SCORE;
  if (!c || !batch || !$("#ae-score-count")) return;
  const selected = document.querySelectorAll(".ae-score-roster input:checked").length;
  $("#ae-score-count").textContent = selected + " selected";
  $("#ae-score-prepare").disabled = !selected;
  $("#ae-score-clear").disabled = !batch.pending.size;
  $("#ae-score-ready").textContent = batch.pending.size ? batch.pending.size + " prepared. Save the assignment to apply." : "Prepared scores apply when you save the assignment.";
  document.querySelectorAll("[data-ae-score]").forEach((node) => {
    const sid = node.dataset.aeScore, prepared = batch.pending.has(sid);
    node.textContent = (prepared ? batch.pending.get(sid).value : dv(c, sid, batch.aid)) || "—";
    node.classList.toggle("prepared", prepared);
  });
}
function aeScoreSelect(on) {
  document.querySelectorAll(".ae-score-roster input").forEach((input) => {
    input.checked = on;
  });
  if (!on) AE_SCORE == null ? void 0 : AE_SCORE.pending.clear();
  aeScoreRefresh();
}
function aeScoreClear() {
  AE_SCORE == null ? void 0 : AE_SCORE.pending.clear();
  aeScoreRefresh();
}
function aeScorePrepare() {
  const c = C(), batch = AE_SCORE, a = c == null ? void 0 : c.as.find((x) => x.id == (batch == null ? void 0 : batch.aid));
  if (!a || c.id != batch.cid) return;
  const selected = [...document.querySelectorAll(".ae-score-roster input:checked")].map((input) => input.value);
  const active = new Set(aeGradeStudents(c).map((s) => s.id)), onlyBlank = $("#ae-score-blanks").checked;
  const ids = selected.filter((id) => active.has(id) && (!onlyBlank || !String(dv(c, id, a.id)).trim()));
  if (!ids.length) return pop("No selected students match the score options");
  let generate;
  if ($("#ae-score-mode").value == "fixed") {
    const value = $("#ae-score-fixed").value.trim();
    if (!value) return pop("Enter a score or flag");
    const { e } = scoreCheck(value, a);
    if (e) return roadblock(e);
    generate = () => value;
  } else {
    const [min, max, step] = ["min", "max", "step"].map((id) => $("#ae-score-" + id).valueAsNumber);
    if (![min, max, step].every(Number.isFinite) || min < 0 || max > 9999 || min > max || step < 1e-6) return pop("Enter a valid range and a positive step");
    const count = Math.floor((max - min) / step + 1e-9) + 1;
    generate = () => String(+Math.min(max, min + Math.floor(Math.random() * count) * step).toFixed(6));
  }
  ids.forEach((id) => batch.pending.set(id, { value: generate(), onlyBlank }));
  aeScoreRefresh();
}
function aeScoreCommit(c, a) {
  const batch = AE_SCORE;
  if (!batch || batch.cid != c.id || batch.aid != a.id || !$("#dr").classList.contains("ae")) return;
  const active = new Set(aeGradeStudents(c).map((s) => s.id));
  batch.pending.forEach(({ value, onlyBlank }, id) => {
    if (active.has(id) && (!onlyBlank || !String(dv(c, id, a.id)).trim())) wv(c, id, a.id, value);
  });
}
openA = function(id, dup) {
  if (closed()) return pop("Grading period is closed");
  const c = C();
  if (!c) return pop("Create a class first");
  const src = id ? c.as.find((x) => x.id == id) : null, a = dup ? null : src;
  DR = a ? id : null;
  AE_SCORE = a ? { cid: c.id, aid: a.id, pending: /* @__PURE__ */ new Map() } : null;
  const DF = D.adef || {}, dfc = DF.catName && c.cats.find((k) => k.name == DF.catName), A = a || (src ? Object.assign({}, src, { name: src.name + " (copy)" }) : { name: "", abbr: DF.abbr || "", cat: dfc ? dfc.id : c.cats[0] && c.cats[0].id, pts: 100, mult: DF.mult == null ? 1 : DF.mult, cm: DF.cm || "", desc: DF.desc || "", res: DF.res || "", draft: !!DF.draft, portal: DF.portal !== false });
  const rows = (a ? [c] : D.classes).map((k) => `<tr><td><input type="checkbox" class="sx" value="${k.id}" ${a || k.id == c.id ? "checked" : ""} ${a ? "disabled" : ""}></td><td>${esc(k.per)} – ${esc(k.name)}</td><td><input type="date" id="as_${k.id}" value="${src ? src.start || today : today}"></td><td><input type="date" id="ad_${k.id}" value="${src ? src.due || today : today}"></td><td><input type="number" min="1" id="aq_${k.id}" value="${src ? src.seq || 1 : 1}"></td></tr>`).join("");
  const fr = (l, h, r) => `<div class="fr"><label class="${r ? "req" : ""}">${l}</label><div>${h}</div></div>`;
  let stats = "";
  if (a) {
    const ss = stu(c), vs = ss.map((s) => dv(c, s.id, a.id)), qs = vs.map(P), nums = qs.filter((q) => !q.x && (q.z || q.n != null)).map((q) => q.z ? 0 : q.n), av = nums.length && +a.pts ? nums.reduce((x, y) => x + y, 0) / nums.length / a.pts * 100 : null;
    stats = `<div class="stt"><div><span class="mt">Scored</span><b>${vs.filter((v) => String(v).trim()).length}/${ss.length}</b></div><div><span class="mt">Missing</span><b>${qs.filter((q) => q.f.includes("M")).length}</b></div><div><span class="mt">Average</span><b>${av == null ? "—" : fmtP(av)}</b></div></div>`;
  }
  dr(`<div class="aeh"><h3>${a ? "Edit Assignment" : dup ? "Duplicate Assignment" : "Add Assignment"}</h3><button class="btn" onclick="saveA()">Save</button>${a ? `<button class="btn s" onclick="aeScoreFocus()">Score students</button>` : ""}<button class="btn s" onclick="closeDr()">Cancel</button>${a ? `<button class="btn s" onclick="openA('${a.id}',true)">Duplicate</button><button class="btn r" onclick="cfm('Delete this assignment and all its scores?','delA()')">Delete</button>` : ""}<button class="xb" onclick="closeDr()" aria-label="Close">✕</button></div>
<div class="aeb"><div class="aeg"><div><div class="fsec"><div class="fh">Assignment Detail</div><div class="fb">
${fr("Name", `<input id="da_n" value="${esc(A.name)}" maxlength="120" placeholder="e.g. Unit 3 Test">`, 1)}${fr("Abbreviation", `<input id="da_b" value="${esc(A.abbr || "")}" maxlength="10" style="max-width:140px">`)}
${fr("Category", `<select id="da_c">${c.cats.map((k) => `<option value="${k.id}" ${k.id == A.cat ? "selected" : ""}>${esc(k.name)}${c.show !== false && +k.weight ? " (" + k.weight + "%)" : ""}</option>`).join("")}</select>`, 1)}
${fr("Grading Task", `<span>${esc(T)} – ${esc((per().find((p) => p[0] == T) || [])[1] || "Progress")}</span>`)}${fr("Scoring Type", "<span>Points</span>")}
${fr("Total Points", `<input id="da_p" type="number" min="0" step="any" value="${A.pts}" style="max-width:140px">`, 1)}${fr("Multiplier", `<input id="da_m" type="number" min="0" step="0.1" value="${am(A)}" style="max-width:140px"><div class="hint">0 = not counted in the grade</div>`)}</div></div>
<div class="fsec"><div class="fh">Options</div><div class="fb"><label class="ck"><input type="checkbox" id="da_dr" ${A.draft ? "checked" : ""}> Unpublished draft <span class="hint">(hidden from students and grade calculations)</span></label><label class="ck"><input type="checkbox" id="da_pt" ${A.portal !== false ? "checked" : ""}> Show on Student Portal</label><div class="bar" style="margin-top:10px"><button class="btn s sm" onclick="setAdef()">Set as Default</button><button class="btn s sm" onclick="clearAdef()">Clear Default</button></div></div></div></div>
<div><div class="fsec"><div class="fh">Section Placement</div><div class="fb">${a ? "" : '<div class="hint" style="margin-bottom:8px">Check every section to add this assignment to.</div>'}<div class="ov2"><table class="al aet"><thead><tr><th></th><th>Section</th><th>Assigned</th><th>Due</th><th>Seq</th></tr></thead><tbody>${rows}</tbody></table></div><div class="bar" style="margin-top:8px"><button class="btn s sm" onclick="aeDue(0)">Due today</button><button class="btn s sm" onclick="aeDue(1)">Due tomorrow</button><button class="btn s sm" onclick="aeDue(7)">Due in 1 week</button></div></div></div>
${a ? aeScorePanel(c, a, stats) : ""}</div></div>
<div class="fsec"><div class="fh">Instructions &amp; Resources</div><div class="fb">${fr("Instructions", `<textarea id="da_ds" rows="4" placeholder="What students should do">${esc(A.desc || "")}</textarea>`)}${fr("Resources", `<textarea id="da_rs" rows="2" placeholder="One link per line (https://…)">${esc(A.res || "")}</textarea>`)}${fr("Comment", `<textarea id="da_cm" rows="2" placeholder="Shown to students">${esc(A.cm || "")}</textarea>`)}</div></div></div>`);
  $("#dr").classList.add("ae");
  if (!a) setTimeout(() => {
    const n = $("#da_n");
    if (n) n.focus();
  }, 60);
};
function aeDue(d) {
  const v = dAdd(today, d);
  document.querySelectorAll('[id^="ad_"]').forEach((e) => e.value = v);
}
function aeScoreFocus() {
  const panel = $("#ae-score-title");
  if (panel) {
    panel.scrollIntoView({ block: "nearest" });
    panel.focus({ preventScroll: true });
  }
}
(function() {
  const f = $("#ft");
  if (f) f.textContent = "Gradewell " + GW_VER + " · an unofficial fan-made project. It is not owned by, affiliated with, or endorsed by Infinite Campus, Inc.";
})();
const FO = ["L", "T", "I", "M", "CH", "X", "DR"];
const _P121 = P;
P = function(v) {
  const q = _P121(v);
  q.f.sort((a, b) => FO.indexOf(a) - FO.indexOf(b));
  return q;
};
const _LG121 = LOGO;
LOGO = function(z) {
  const o = typeof D !== "undefined" && D && D.icon || {};
  if (o.img || o.c && o.c != "#6aae2a" || o.t && o.t != "g") return _LG121(z);
  return `<svg width="${z}" height="${z}" viewBox="0 0 40 40" aria-label="Gradewell" style="display:block"><defs><linearGradient id="gwb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="10" fill="#fff"/><rect x="3" y="3" width="34" height="34" rx="8.5" fill="url(#gwb)"/><path d="M28.5 14.2A10 10 0 1 0 30.4 22H20.6" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30.4" cy="22" r="2.6" fill="#93c5fd"/></svg>`;
};
try {
  favUp();
} catch (e) {
}
Object.assign(IP, { sync: "M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z", back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z", chev: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z", seat: "M4 18v3h3v-3h10v3h3v-6H4v3zm15-8h3v3h-3v-3zM2 10h3v3H2v-3zm15 3H7V5c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v8z" });
Object.assign(NI, { sis: "sync", asd: "doc" });
NAV.s[0][1] = "Home";
NAV.s.push(["asd", "Assignment"]);
NAV.t.splice(Math.max(0, NAV.t.findIndex((n) => n[0] == "set")), 0, ["sis", "SIS Sync"]);
const SCHOOL = "Gradewell Simulation School", aic = () => `<span class="aic">${ic("list", 16, "#3f74d6")}</span>`, chv = () => ic("chev", 18, "#666"), bk = (a) => `<button class="bk2" aria-label="Back" onclick="${a}">${ic("back", 22, "#333")}</button>`;
const syLab = () => {
  const y = +today.slice(0, 4), m = +today.slice(5, 7), s = m >= 7 ? y : y - 1;
  return String(s % 100).padStart(2, "0") + "-" + String((s + 1) % 100).padStart(2, "0");
};
function irow(o) {
  return `<div class="irow ${o.k || ""}" onclick="${o.on || ""}">${o.lead || `<span class="ic0">${aic()}</span>`}<div class="nm0"><div class="nm">${o.t}</div>${o.s ? `<div class="sub">${o.s}</div>` : ""}</div><div class="co">${o.c || ""}</div><div class="fl0">${o.f || ""}</div><div class="sc">${o.v || ""}</div><span class="cv">${chv()}</span></div>`;
}
const gv = (v, submitted) => v == null ? "" : submitted ? `<b>${gNum(v)}</b>` : `${gNum(v)}<small>In progress</small>`;
function topK(c) {
  const ks = per().filter((p) => {
    var _a;
    return (c.pv || {})[p[0]] !== false && +((_a = (c.pw || {})[p[0]]) != null ? _a : 100) !== 0;
  }).map((p) => p[0]);
  return D.mode == "p4" ? ks.includes("S1-18") ? "S1-18" : ks[ks.length - 1] : ks.includes(D.cur) ? D.cur : ks[ks.length - 1];
}
const _R121 = R;
R = function() {
  _R121();
  if (!U) return;
  document.querySelectorAll(".hdr .bd,nav .bd2").forEach((e) => {
    if (parseInt(e.textContent) > 9) e.textContent = "9+";
  });
};
let AD = null;
function goA(c, a) {
  AD = { cid: c, aid: a, back: pg == "asd" ? AD && AD.back || "td" : pg, bs: sel };
  cid = c;
  pg = "asd";
  R();
  scrollTo(0, 0);
}
openMd = function(aid) {
  const c = C();
  if (c) goA(c.id, aid);
};
function adBack() {
  const b = AD && AD.back || "td";
  sel = AD ? AD.bs : null;
  pg = b;
  R();
}
PG.asd = function() {
  const c = AD && clsOf(AD.cid), a = c && c.as.find((x) => x.id == AD.aid);
  if (!a || !mine().includes(c)) {
    AD = null;
    pg = "td";
    return PG.td();
  }
  const sid = U.id, v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", pc = pctOf(a, q), links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x)), nums = stu(c).map((s) => P((c.sc[s.id] || {})[a.id])).filter((x) => !x.x && (x.z || x.n != null)).map((x) => x.z ? 0 : x.n), avg = nums.length ? +(nums.reduce((x, y) => x + y, 0) / nums.length).toFixed(1) : null, pl = (per().find((p) => p[0] == (D.mode == "p4" ? topK(c) : tm(a, a.term))) || [0, "Progress"])[1], bl = { gr: "Grades", as: "Assignments", cal: "Calendar", gu: "Grade Book Updates", td: "Home", msg: "Message Center" }[AD.back] || "Back";
  return `<div class="ich">${bk("adBack()")}<h2>${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="adBack()">${bl}</a> › ${esc(a.name)}</div><div class="adc"><div class="adh">${aic()}<div><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${fd(a.start)} &nbsp; End: ${fd(a.due)}</div></div></div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span><a class="lk" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a></div><div class="r"><span>Category:</span><span>${esc(kof(c, a).name)}</span></div><div class="r"><span>Start Date:</span><span>${fd(a.start)}</span></div><div class="r"><span>End Date:</span><span>${fd(a.due)}</span></div>${am(a) != 1 ? `<div class="r"><span>Multiplier:</span><span>${am(a)}</span></div>` : ""}</div>
<div class="ads"><div class="h">Grading</div>${nc(c, a) ? '<div class="nb4">This assignment is not included in the grade calculation</div>' : ""}<div class="h2">${esc(pl)}</div><div class="gg"><div><span>Score:</span><b>${esc(sVal(q)) || "—"}</b></div><div><span>Total Points:</span><b>${a.pts}</b></div>${pc != null ? `<div><span>Percent:</span><b>${fmtP(pc)}</b></div>` : ""}${avg != null ? `<div><span>Average Score:</span><b>${avg}</b></div>` : ""}</div>${q.f.length ? `<div class="gfr">${flagsH(v)}</div>` : ""}${cm ? `<div class="gcmt"><span>Comments:</span><div>${esc(cm)}</div></div>` : ""}</div>
${a.desc || a.cm ? `<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc || "")}${a.desc && a.cm ? "\n\n" : ""}${esc(a.cm || "")}</div></div>` : ""}${links.length ? `<div class="ads"><div class="h">Resources</div><div class="pw">${links.map((l) => `<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("\n")}</div></div>` : ""}</div>`;
};
let TDT = "mi", TDU = "sc";
function scoreUps(sid, since) {
  const cls = mine(), seen = /* @__PURE__ */ new Set(), o = [];
  UPD().filter((u) => u.sid == sid && u.kind != "post" && u.kind != "grd" && u.kind != "asgu" && (!since || u.t >= since)).sort((x, y) => y.t - x.t).forEach((u) => {
    const key = u.cid + "|" + u.aid;
    if (seen.has(key)) return;
    const c = clsOf(u.cid);
    if (!c || !cls.includes(c)) return;
    const a = c.as.find((x) => x.id == u.aid);
    if (!a || a.portal === false || a.draft || P((c.sc[sid] || {})[a.id]).x) return;
    seen.add(key);
    o.push({ u, c, a, v: (c.sc[sid] || {})[a.id] || "" });
  });
  return o;
}
const whenT = (t) => {
  const d = new Date(t);
  return String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0") + "/" + d.getFullYear() + " at " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
};
const arow2 = (r, k) => irow({ k, t: esc(r.a.name), s: esc(r.c.name) + (k && r.q && r.q.f.length ? `<div class="fl1">${flagsH(r.v)}</div>` : ""), c: esc(r.c.name), f: flagsH(r.v), v: esc(sOut(r.a, r.v)), on: `goA('${r.c.id}','${r.a.id}')` });
const tabs = (cur, o, set) => `<div class="utab">${o.map((x) => `<button class="${cur == x[0] ? "on" : ""}" onclick="${set}='${x[0]}';R()">${x[1]}</button>`).join("")}</div>`;
PG.td = function() {
  const sid = U.id, s = D.st.find((x) => x.id == sid) || {}, all = sAsg(sid), tmr = dAdd(today, 1), cls = mine(), r = RDS(sid), two = Date.now() - 14 * 864e5, nt = notifFor(sid).filter((n) => !r["x:" + n.id]);
  const TT = { mi: ["Missing", all.filter((x) => x.st == "missing")], dt: ["Due Today", all.filter((x) => x.a.due == today && x.st != "exempt")], dm: ["Due Tomorrow", all.filter((x) => x.a.due == tmr && x.st != "exempt")] };
  const su = scoreUps(sid, two), gp = UPD().filter((u) => u.sid == sid && (u.kind == "post" || u.kind == "grd") && u.t >= two && clsOf(u.cid) && cls.includes(clsOf(u.cid))).sort((x, y) => y.t - x.t), at = [];
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), v = D.att[k][sid], c = clsOf(ci);
    if (c && cls.includes(c) && v && v.s && v.s != "P" && dayMs(d) >= two) at.push({ c, d, s: v.s });
  });
  at.sort((x, y) => y.d.localeCompare(x.d));
  const UU = { sc: [`Assignment Scores (${su.length})`, su.map((x) => irow({ k: "cmp", t: esc(x.a.name), s: esc(x.c.name) + "<br>Updated: " + whenT(x.u.t) + (P(x.v).f.length ? `<div class="fl1">${flagsH(x.v)}</div>` : ""), v: esc(sOut(x.a, x.v)), on: `goA('${x.c.id}','${x.a.id}')` })).join("")], gr: [`Grades (${gp.length})`, gp.map((u) => {
    const c = clsOf(u.cid);
    return irow({ k: "cmp", t: esc(c.name), s: esc(u.label) + "<br>Updated: " + whenT(u.t), v: u.v == null ? "" : `<b>${gNum(u.v)}</b>`, on: `cid='${c.id}';sel=1;pg='gr';R()` });
  }).join("")], at: [`Attendance (${at.length})`, at.map((x) => irow({ k: "cmp", t: esc(x.c.name), s: fd(x.d), v: `<span class="fch at-${x.s}">${ATN[x.s]}</span>`, on: "pg='at';R()" })).join("")] };
  const box = (t, b) => `<div class="box"><div class="bh">${t}</div>${b}</div>`, ann = nt.filter((n) => n.msg && n.type == "announcement"), inb = nt.filter((n) => n.msg && n.type != "announcement");
  return `<h2>Student Profile</h2><div class="hgrid"><div><div class="box prof"><div class="av2">${esc(ini(s.name))}</div><div><div class="pn2">${esc(s.name || "")}</div><div class="sub">Student · ${SCHOOL}</div><div class="sub">${dLong(today)} · Term ${esc(SEMV())}</div></div></div>
${box("Today's Schedule", cls.length ? cls.map((c) => `<div class="srow2"><span class="pc">${esc(/^\d$/.test(c.per) ? "0" + c.per : c.per)}</span><div><a class="lk" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a><div class="sub">${esc(c.time || "")}${c.room ? " · Rm " + esc(c.room) : ""}</div></div></div>`).join("") : '<div class="ne">No schedule information available.</div>')}
${box("Assignments: To-Do", tabs(TDT, Object.keys(TT).map((k) => [k, TT[k][0] + (k == "mi" ? ` (${TT[k][1].length})` : "")]), "TDT") + (TT[TDT][1].map((x) => arow2(x, "cmp")).join("") || '<div class="ne">No assignments.</div>'))}
${box("Recent Updates: Last Two Weeks", tabs(TDU, Object.keys(UU).map((k) => [k, UU[k][0]]), "TDU") + (UU[TDU][1] || '<div class="ne">No updates in the last two weeks.</div>'))}</div>
<div>${box("Announcements", `<div class="annl">${ann.map((n) => `<div class="ann"><h3>${esc(n.title)}</h3><div class="sub">${fdR(n.t)}${n.from ? " · " + esc(n.from) : ""}</div><div style="padding:6px 0 0">${mdh(n.body)}</div></div>`).join("") || '<div class="ne">No announcements.</div>'}</div>`)}
${box("Inbox", inb.slice(0, 3).map((n) => irow({ k: "cmp", t: esc(n.title), s: (n.cid ? esc(clsOf(n.cid) ? clsOf(n.cid).name : "") + " - " : "") + esc(n.from || "") + "<br>" + fd(new Date(n.t).toISOString().slice(0, 10)), on: `ntView('${n.id}')` })).join("") + `<div class="ne"><a class="lk" onclick="MCT='inb';pg='msg';R()">View more Inbox messages in the Message Center</a></div>`)}
${box("Quick Links", `<div class="pad2">${[["gr", "Grades"], ["as", "Assignments"], ["cal", "Calendar"], ["doc", "Documents"]].map((x) => `<div style="padding:4px 0"><a class="lk" onclick="pg='${x[0]}';sel=null;R()">${x[1]}</a></div>`).join("")}</div>`)}</div></div>`;
};
let ASM = false;
PG.as = function() {
  let rs = sAsg(U.id);
  if (AC != "*" && !mine().some((c) => c.id == AC)) AC = "*";
  if (AC != "*") rs = rs.filter((r) => r.c.id == AC);
  if (ASM) rs = rs.filter((r) => r.st == "missing");
  const g = {};
  rs.forEach((r) => {
    const k = r.a.due || "";
    (g[k] = g[k] || []).push(r);
  });
  if (!ASM) g[today] = g[today] || [];
  const ks = Object.keys(g).sort();
  return `<h2>Assignments</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi"><button class="${ASM ? "on" : ""}" onclick="ASM=true;R()">Missing</button><button class="${ASM ? "" : "on"}" onclick="ASM=false;R()">Current Term</button></div><select onchange="AC=this.value;R()"><option value="*">All Courses</option>${mine().map((c) => `<option value="${c.id}" ${c.id == AC ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><span class="sp"></span><a class="lk" onclick="const e=document.getElementById('asToday');if(e)e.scrollIntoView({block:'center',behavior:'smooth'})">Today</a></div>
${ks.map((k) => `<div class="dgh2" ${k == today ? 'id="asToday"' : ""}>${k ? (/* @__PURE__ */ new Date(k + "T12:00:00")).toLocaleDateString("en-US", { weekday: "long" }) + " " + fd(k) : "No due date"}${k == today ? '<span class="tdp">TODAY</span>' : ""}</div>${g[k].map((r) => arow2(r)).join("") || '<div class="ne">No assignments.</div>'}`).join("") || '<div class="ne">No assignments.</div>'}</div>`;
};
let GRH = false, GRX = {}, GRS = false;
function courseGradeRows(c, sid, term, hasAssignments = courseAssignments(c, sid, term).length > 0) {
  const top = topK(c, term);
  const rows = gradePeriods(term).filter(([code]) => (c.pv || {})[code] !== false).map(([code, label]) => {
    const saved = postedGrade(c, sid, code), current = code == top;
    return { code, label, current, value: saved != null ? saved : current && hasAssignments ? postCalc(c, sid, code).pct : null, submitted: saved != null };
  });
  const final = finalGrade(c, sid, term);
  rows.push({ code: "FINAL", label: "Final Avg", value: hasAssignments || final.submitted ? final.value : null, submitted: final.submitted });
  return rows;
}
function studentAssignmentVisible(c, a, sid) {
  return !!a && a.portal !== false && !a.draft && !P((c.sc[sid] || {})[a.id]).x;
}
function courseAssignments(c, sid, code) {
  return c.as.filter((a) => tm(a, code) == code && studentAssignmentVisible(c, a, sid)).sort(autoCmp);
}
const COURSE_EMPTY = '<div class="ne">No grades or assignments yet.</div>';
function gcard2(c, sid) {
  const term = studentGradeTerm(), op = GRX[c.id] !== false, go = crsGo(c, "gr");
  const hasAssignments = courseAssignments(c, sid, term).length > 0, grades = courseGradeRows(c, sid, term, hasAssignments);
  if (!hasAssignments && !grades.some((r) => r.submitted)) return `<div class="cc2"><div class="cc2h course-static"><span class="lk2">${esc(c.name)}</span></div>${COURSE_EMPTY}</div>`;
  const rows = grades.filter((r) => hasAssignments && !GRH || r.value != null || r.current && courseAssignments(c, sid, r.code).length);
  const title = hasAssignments ? `<a class="lk2" onclick="event.stopPropagation();${go}">${esc(c.name)}</a>` : `<span class="lk2">${esc(c.name)}</span>`;
  return `<div class="cc2"><div class="cc2h" onclick="GRX['${c.id}']=${op ? "false" : "true"};R()">${title}<span class="pm">${op ? "&minus;" : "+"}</span></div>${op ? rows.map((r) => {
    const link = r.current && courseAssignments(c, sid, r.code).length > 0 || r.code == "FINAL" && hasAssignments && r.value != null;
    return `<div class="tk${link ? " cl" : ""}" ${link ? `onclick="${go}"` : ""}><span>${esc(r.label)}</span><span class="v2">${gv(r.value, r.submitted)}</span><span class="cv2">${link ? chv() : ""}</span></div>`;
  }).join("") : ""}</div>`;
}
PG.gr = function() {
  const sid = U.id, term = studentGradeTerm(), cls = studentClassesFor(term), c = C();
  if (sel && c && cls.includes(c)) return `<div class="ich">${bk("sel=null;R()")}<h2>${esc(c.name)}</h2><span class="sp"></span></div><div class="box icb">${stBody(c, sid, "openMd")}</div>`;
  return `<h2>Grades</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi"><button class="on">${esc(SEMV())}</button></div><span class="sp"></span><a class="lk" onclick="GRS=!GRS;R()">Settings ${GRS ? "&#9652;" : "&#9662;"}</a></div><div class="pad2">Term ${esc(term)} <small class="mt">(${esc(PD[term] || "")})</small></div>
${GRS ? `<div class="gset"><b>Grades Settings</b><label><input type="checkbox" ${GRH ? "checked" : ""} onchange="GRH=this.checked;R()"> Hide rows without grades or assignments</label><div class="bar"><button class="btn s sm" onclick="mine().forEach(c=>GRX[c.id]=true);R()">Expand All</button><button class="btn s sm" onclick="mine().forEach(c=>GRX[c.id]=false);R()">Collapse All</button></div></div>` : ""}
${cls.map((k) => gcard2(k, sid)).join("") || '<div class="ne">You are not enrolled in any classes yet.</div>'}</div>`;
};
stBody = function(c, sid, click, term = SEMV()) {
  const hasAssignments = courseAssignments(c, sid, term).length > 0, rows = courseGradeRows(c, sid, term, hasAssignments);
  if (!hasAssignments && !rows.some((r) => r.submitted)) return COURSE_EMPTY;
  const key = c.id + "-" + sid + "-" + term;
  const info = `<button class="ib2" aria-label="Grading information" onclick="event.preventDefault();event.stopPropagation();giOpen('${c.id}','${sid}','${esc(term)}')">i</button>`;
  const row = (a) => {
    const v = (c.sc[sid] || {})[a.id] || "", cm = ((c.cm2 || {})[sid] || {})[a.id] || "", mu = am(a);
    return `<button type="button" class="grow grade-assignment" onclick="${click}('${a.id}')"><span class="ic0">${aic()}</span><span class="nm0"><span class="nm">${esc(a.name)}</span>${nc(c, a) ? '<small class="sub">Excluded from grade</small>' : ""}${mu != 1 && mu != 0 ? `<small class="sub">Multiplier ${mu}</small>` : ""}</span><span class="du">Due ${fd(a.due)}</span><span class="cm0" title="${esc(cm)}">${cm ? CMI + esc(cm) : ""}</span><span class="fl0">${flagsH(v)}</span><span class="sc">${esc(sOut(a, v))}</span><span class="cv">${chv()}</span></button>`;
  };
  return rows.map((r) => {
    const list = r.current ? courseAssignments(c, sid, r.code) : [];
    if ((!hasAssignments || GRH && U.role == "s") && r.value == null && !list.length) return "";
    const head = `<span class="pnt">${esc(r.label)}</span><span class="pnv">${gv(r.value, r.submitted)}</span>${r.code == "FINAL" && hasAssignments && r.value != null ? info : ""}`;
    const label = `<div class="pnl"><div class="pnh">${head}</div></div>`;
    if (!list.length) return label;
    const pk = key + "-" + r.code;
    const cats = c.cats.map((k) => {
      const assignments = list.filter((a) => a.cat == k.id);
      if (!assignments.length) return "";
      const ck = pk + "-" + k.id;
      return `<details class="ctg" data-k="${ck}" ${DST[ck] === false ? "" : "open"} ontoggle="dtog(this)"><summary><span><span class="ctn">${esc(k.name)}</span>${k.sw ? `<br><small class="mt">Weight ${k.weight}</small>` : ""}</span><span class="pm"></span></summary>${assignments.map(row).join("")}</details>`;
    }).join("");
    return cats ? `<details class="pnl" data-k="${pk}" ${DST[pk] === false ? "" : "open"} ontoggle="dtog(this)"><summary class="pnh">${head}</summary>${cats}</details>` : label;
  }).join("");
};
function courseGradesPanel(c, sid, click, term) {
  return `<div class="box icb gdet course-grades"><div class="tbar pad"><strong>Term ${esc(term)}</strong><span class="mt">${esc(PD[term] || "")}</span></div>${stBody(c, sid, click, term) || COURSE_EMPTY}</div>`;
}
PG.gu = function() {
  const su = scoreUps(U.id);
  return `<h2>Grade Book Updates</h2><div class="box icb"><div class="bh">Recent Assignment Scores</div>${su.map((x) => irow({ t: esc(x.a.name), s: "Updated: " + whenT(x.u.t), c: esc(x.c.name), f: flagsH(x.v), v: esc(sOut(x.a, x.v)), on: `goA('${x.c.id}','${x.a.id}')` })).join("") || '<div class="ne">No assignment scores yet.</div>'}</div>`;
};
PG.at = function() {
  const sid = U.id, cls = mine(), rows = [];
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), c = clsOf(ci), v = D.att[k][sid];
    if (c && cls.includes(c) && v && v.s) rows.push({ d, c, s: v.s, cm: v.c || "" });
  });
  rows.sort((x, y) => y.d.localeCompare(x.d));
  const n = (c, s) => rows.filter((r) => (!c || r.c == c) && r.s == s).length, ev = rows.filter((r) => r.s != "P");
  return `<h2>Attendance</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi"><button class="on">${esc(SEMV())}</button></div></div><div class="pad2">Term ${esc(SEMV())} <small class="mt">(${esc(PD[SEMV()] || "")})</small></div><div class="ov2"><table class="al"><thead><tr><th>COURSE</th><th>ABSENT</th><th>TARDY</th><th>EARLY RELEASE</th></tr></thead><tbody>${cls.map((c) => `<tr><td><a class="lk" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a></td><td>${n(c, "A")}</td><td>${n(c, "T")}</td><td>${n(c, "O")}</td></tr>`).join("")}<tr><td><b>Totals</b></td><td><b>${n(0, "A")}</b></td><td><b>${n(0, "T")}</b></td><td><b>${n(0, "O")}</b></td></tr></tbody></table></div></div>
<div class="box icb"><div class="bh">Absences, Tardies &amp; Early Releases</div>${ev.map((r) => `<div class="srow2"><div style="flex:1">${esc(r.c.name)}<div class="sub">${dLong(r.d)}${r.cm ? " · " + esc(r.cm) : ""}</div></div><span class="fch at-${r.s}">${r.s == "O" ? "Early Release" : ATN[r.s]}</span></div>`).join("") || '<div class="ne">No absences or tardies.</div>'}</div>`;
};
PG.sch = function() {
  const cls = mine();
  return `<h2>Schedule</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi">${["S1", "S2"].map((k) => `<button class="${SCH == k ? "on" : ""}" onclick="SCH='${k}';R()">${k}</button>`).join("")}</div></div><div class="pad2">Term ${SCH} <small class="mt">(${esc(PD[SCH] || "")})</small></div>${cls.map((c) => `<div class="srow2"><span class="pc">${esc(/^\d$/.test(c.per) ? "0" + c.per : c.per)}</span><div><a class="lk2" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a><div class="sub">${esc(c.time || "")}${c.room ? " · Rm " + esc(c.room) : ""}${" · " + esc(tchr())}</div></div></div>`).join("") || '<div class="ne">No schedule information available.</div>'}</div>`;
};
PG.doc = function() {
  const sid = U.id, cls = mine(), rc = [["CUR", "Current Progress Report " + D.cur]];
  per().forEach((p) => {
    if (cls.some((c) => ((c.post || {})[p[0]] || {})[sid] != null)) rc.push([p[0], p[1] + " Report " + D.cur]);
  });
  const r = (x) => irow({ k: "cmp", t: esc(x[1]), s: syLab() + " " + SCHOOL, on: `docOpen('${esc(x[0])}')` });
  return `<h2>Documents</h2><div class="box icb"><div class="pad2"><b>School Year</b><br><select><option>${syLab()}</option></select></div><div class="dsh">Report Card</div>${rc.map(r).join("")}<div class="dsh">Transcript</div>${r(["TR", "Unofficial Transcript"])}</div>`;
};
docOpen = function(k) {
  const sid = U.id, s = D.st.find((x) => x.id == sid) || {}, lb = k == "CUR" ? "Current Progress Report" : k == "TR" ? "Unofficial Transcript" : (per().find((p) => p[0] == k) || [0, k])[1] + " Report";
  const rows = mine().map((c) => {
    let v;
    if (k == "CUR") v = calc(c, sid, SEMV()).pct;
    else if (k == "TR") {
      try {
        v = finalAvg(c, sid);
      } catch (e) {
        v = null;
      }
    } else v = ((c.post || {})[k] || {})[sid];
    return `<tr><td>${esc(c.per)}</td><td>${esc(c.name)}</td><td>${esc(tchr())}</td><td>${v == null ? "—" : gNum(v)}</td></tr>`;
  }).join("");
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc amd" id="prt"><div class="amh"><div><div class="mt">${SCHOOL} · ${esc(lb)}</div><h2>${esc(s.name || "")}</h2><div class="mt">School year ${syLab()} · Term ${esc(SEMV())} · Generated ${fd(today)} · Simulation document, not an official record</div></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div><div class="ov2" style="padding:14px 20px"><table class="al"><thead><tr><th>Period</th><th>Course</th><th>Teacher</th><th>Grade</th></tr></thead><tbody>${rows}</tbody></table></div><div class="mf"><button class="btn" onclick="docPrint()">Print</button><button class="btn s" onclick="md()">Close</button></div></div></div>`;
};
let MCT = "ann";
function mcDel() {
  const r = RDS(U.id), ids = [...document.querySelectorAll(".mck:checked")].map((e) => e.value);
  if (!ids.length) return pop("Select messages first");
  ids.forEach((i) => r["x:" + i] = 1);
  if (!PREV) save();
  R();
  pop("Deleted");
}
PG.msg = function() {
  const sid = U.id, r = RDS(sid), all = notifFor(sid).filter((n) => !r["x:" + n.id]), ann = all.filter((n) => n.msg && n.type == "announcement"), inb = all.filter((n) => n.msg && n.type != "announcement"), nts = all.filter((n) => !n.msg), un = nts.filter((n) => !r[n.id]).length;
  const T3 = { ann: "Announcements", inb: `Inbox${inb.filter((n) => !r[n.id]).length ? " (" + inb.filter((n) => !r[n.id]).length + ")" : ""}` };
  if (!T3[MCT]) MCT = "ann";
  const body = MCT == "ann" ? ann.map((n) => `<div class="ann"><h3>${esc(n.title)}</h3><div class="sub">${new Date(n.t).toLocaleDateString("en-US", { weekday: "long", month: "2-digit", day: "2-digit", year: "numeric" })}${n.from ? " · " + esc(n.from) : ""}</div><div class="pw" style="padding:8px 0 0">${esc(n.body || "")}</div></div>`).join("") || '<div class="ne">No announcements.</div>' : MCT == "inb" ? (inb.map((n) => irow({ k: "inb", lead: `<input type="checkbox" class="mck ic0" value="${n.id}" onclick="event.stopPropagation()">`, t: `<span class="nm${r[n.id] ? "" : " unr"}">${esc(n.title)}</span>`, s: (n.cid && clsOf(n.cid) ? esc(clsOf(n.cid).name) + " - " : "") + esc(n.from || "") + "<br>" + fdR(n.t), on: `ntView('${n.id}')` })).join("") || '<div class="ne">Your inbox is empty.</div>') + (inb.length ? `<div class="tbar pad" style="border-top:1px solid #eee;border-bottom:0"><button class="btn s sm" onclick="document.querySelectorAll('.mck').forEach(e=>e.checked=true)">Select All</button><button class="btn r sm" onclick="mcDel()">Delete</button></div>` : "") : "";
  return `<h2>Message Center</h2><div class="box icb">${tabs(MCT, Object.keys(T3).map((k) => [k, T3[k]]), "MCT")}${body}</div>`;
};
umOpen = function() {
  const t = U.role == "t", s = !t && D.st.find((x) => x.id == U.id);
  hddShow("um", `<div class="umh"><b>${esc(t ? tchr() : s ? s.name : "")}</b><span class="mt">${t ? "Teacher" : "Student"}${!t && s ? " · " + esc(s.user) : ""}${PREV ? " · Preview" : ""}</span></div><div class="ums">Profile Options</div><a class="uml" onclick="hddHide();${t ? "acctOpen()" : "pg='more';sel=null;R()"}">Settings</a>${t ? `<a class="uml" onclick="hddHide();appsOpen()">Apps</a><a class="uml" onclick="hddHide();pg='sis';R()">SIS Sync</a>` : `<a class="uml" onclick="hddHide();setTimeout(bell,0)">Notifications</a>`}<div class="umr"><span>About Gradewell</span><button class="mbtn" onclick="hddHide();aboutGW()">Open</button></div><div class="umf2"><button class="mbtn" style="padding:6px 14px" onclick="hddHide();${PREV ? "exitPrev()" : "out()"}">${PREV ? "Exit Preview" : "Log Off"}</button></div>`);
};
function aboutGW() {
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:440px"><div style="display:flex;gap:12px;align-items:center">${LOGO(48)}<div><h2 style="margin:0">Gradewell</h2><span class="mt">Version ${GW_VER}</span></div></div><p>Gradewell is a simulated gradebook and student portal for practice. It is not connected to any real school, district or student information system, and it is not affiliated with any SIS company.</p><div class="mf" style="padding:0;border:0"><button class="btn" onclick="md()">Close</button></div></div></div>`;
}
const _cc121 = PG.cc;
PG.cc = function() {
  if (!D.classes.length) return _cc121();
  const cols = ["#1d5fd6", "#111418", "#0f9d58", "#f4511e", "#8e24aa", "#00897b", "#e53935", "#3949ab"];
  return `<div class="ph"><h2>Teaching Center</h2><span class="mt">${esc(T)} · ${dLong(today)}</span></div><div class="tcg">${D.classes.map((c, i) => {
    const ss = stu(c), ps = ss.map((s) => calc(c, s.id).pct).filter((x) => x != null), av = ps.length ? ps.reduce((x, y) => x + y) / ps.length : null, as = c.as.filter((a) => tm(a) == T), mi = ss.reduce((n, s) => n + as.filter((a) => P(dv(c, s.id, a.id)).f.includes("M")).length, 0), go = (p) => `cid='${c.id}';${p}R()`;
    return `<div class="tc"><div class="bar1" style="background:${cols[i % cols.length]}"></div><div class="tb"><div class="tt" onclick="${go("pg='gb';")}">${esc(c.per)} · ${esc(c.name)}</div><div class="mt">${esc(c.type || "Core")}${c.room ? " · Rm " + esc(c.room) : ""}${c.time ? " · " + esc(c.time) : ""}</div><div class="ts"><div><b>${ss.length}</b><span class="mt">Students</span></div><div><b>${av == null ? "—" : Math.round(av) + "%"}</b><span class="mt">Average</span></div><div><b>${as.length}</b><span class="mt">Assignments</span></div><div><b class="${mi ? "red" : ""}">${mi}</b><span class="mt">Missing</span></div></div></div>
<div class="tca">${Object.keys(CLASS_SHORTCUTS).map((key) => classShortcut(c, key, true)).join("")}</div></div>`;
  }).join("")}</div>`;
};
const abbrOf = (n) => String(n || "").trim().replace(/\s+/g, "-").slice(0, 40);
function aePv() {
  const e = $("#aepv");
  if (!e) return;
  const g = (i) => (document.getElementById(i) || {}).value || "", c = C(), cs = $("#da_c"), cat = cs && cs.selectedOptions[0] ? cs.selectedOptions[0].textContent.replace(/\s*\([^)]*\)$/, "") : "", due = (document.querySelector('[id^="ad_"]') || {}).value, st = (document.querySelector('[id^="as_"]') || {}).value, dr3 = !!($("#da_dr") || {}).checked, pt = !!($("#da_pt") || {}).checked, links = g("da_rs").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x));
  e.innerHTML = `<div class="pvc">${dr3 || !pt ? `<div class="fl1" style="margin:0 0 8px">${dr3 ? '<span class="fch f-I">Draft</span>' : ""}${!pt ? '<span class="fch f-X">Hidden from portal</span>' : ""}</div>` : ""}<div class="adh">${aic()}<div><div class="adt">${esc(g("da_n") || "Untitled assignment")}</div><div class="sub">${esc(c ? c.name : "")} · Start: ${fd(st)} End: ${fd(due)}</div></div></div><div class="gg"><div><span>Category:</span><b>${esc(cat)}</b></div><div><span>Score:</span><b>—</b></div><div><span>Total Points:</span><b>${esc(g("da_p") || "0")}</b></div><div><span>Abbreviation:</span><b>${esc(g("da_b") || "—")}</b></div></div>${g("da_ds") ? `<div class="pw pvd">${esc(g("da_ds"))}</div>` : ""}${links.map((l) => `<div><a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a></div>`).join("")}${g("da_cm") ? `<div class="sub">Comment: ${esc(g("da_cm"))}</div>` : ""}${dr3 ? '<div class="hint" style="margin-top:6px">Students will not see this until it is no longer a draft.</div>' : ""}</div>`;
}
const _oa121 = openA;
openA = function(id, dup) {
  _oa121(id, dup);
  const d = $("#dr"), n = $("#da_n"), b = $("#da_b");
  if (!d.classList.contains("ae") || !n || !b) return;
  b.maxLength = 40;
  b.style.maxWidth = "";
  const lb = b.closest(".fr") && b.closest(".fr").querySelector("label");
  if (lb) lb.className = "req";
  if (!b.value && n.value) b.value = abbrOf(n.value);
  b.dataset.man = b.value && b.value !== abbrOf(n.value) ? "1" : "";
  b.insertAdjacentHTML("afterend", '<div class="hint">Required. Fills in from the name (spaces become dashes) until you edit it yourself.</div>');
  n.addEventListener("input", () => {
    if (!b.dataset.man) b.value = abbrOf(n.value);
  });
  b.addEventListener("input", () => {
    const p = b.selectionStart, v = b.value.replace(/\s/g, "-");
    if (v !== b.value) {
      b.value = v;
      try {
        b.setSelectionRange(p, p);
      } catch (e) {
      }
    }
    b.dataset.man = b.value && b.value !== abbrOf(n.value) ? "1" : "";
  });
  const col = d.querySelector(".aeg>div:last-child");
  if (col) col.insertAdjacentHTML("afterbegin", '<div class="fsec"><div class="fh">Student Preview <span class="hint">· what students will see</span></div><div class="fb" id="aepv"></div></div>');
  d.oninput = aePv;
  d.onchange = aePv;
  aePv();
};
const _sa121 = saveA;
saveA = function() {
  const n = $("#da_n"), b = $("#da_b");
  if (n && b && $("#dr").classList.contains("ae")) {
    if (!b.value.trim()) b.value = abbrOf(n.value);
    b.value = b.value.trim().replace(/\s+/g, "-");
    if (n.value.trim() && !b.value) return pop("Enter an abbreviation");
  }
  return _sa121();
};
function fgFl() {
  const h = $("#fg_f");
  if (h) h.value = [...document.querySelectorAll(".fpk input:checked")].map((e) => e.value).join("");
}
const _fgd121 = fgDraw;
fgDraw = function() {
  _fgd121();
  const s = $("#fg_f");
  if (!s || s.tagName != "SELECT") return;
  const c = C(), cur = FG ? P(dv(c, FG.sid, FG.aid)).f : [], lb = s.closest("label") || s;
  lb.outerHTML = `<div class="fgfl"><span>Flags</span>${FO.map((f) => `<label class="fpk"><input type="checkbox" value="${f}" ${cur.includes(f) ? "checked" : ""} onchange="fgFl()"><span class="fch f-${f}">${FN[f]}</span></label>`).join("")}<input type="hidden" id="fg_f" value="${cur.join("")}"></div>`;
};
let SISP = null;
const SISO = { add: true, cat: "" };
function csvParse(t) {
  const rows = [];
  let r = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) {
      if (ch == '"') {
        if (t[i + 1] == '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += ch;
    } else if (ch == '"') q = true;
    else if (ch == ",") {
      r.push(f);
      f = "";
    } else if (ch == "\n" || ch == "\r") {
      if (ch == "\r" && t[i + 1] == "\n") i++;
      r.push(f);
      rows.push(r);
      r = [];
      f = "";
    } else f += ch;
  }
  if (f || r.length) {
    r.push(f);
    rows.push(r);
  }
  return rows.filter((x) => x.some((y) => String(y).trim()));
}
function gcCell(v) {
  v = String(v || "").trim();
  if (!v || /^_+\s*\//.test(v)) return "";
  const l = v.toLowerCase();
  if (/^missing/.test(l)) return "M";
  if (/excused|exempt/.test(l)) return "X";
  const n = (v.match(/\d+(\.\d+)?/) || [])[0];
  let o = n != null ? n : "";
  if (/late/.test(l)) o += "L";
  if (/turned in|resubmitted|done/.test(l) && !/not turned/.test(l)) o += "T";
  return o;
}
const isoD = (t) => {
  const d = new Date(t);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
function gcCSV(text, name) {
  const rows = csvParse(text), hi = rows.findIndex((r) => r.some((x) => /first name|last name|^name$|^student|email/i.test(String(x).trim())));
  if (hi < 0) throw new Error("No header row with student names was found in this CSV.");
  const H = rows[hi].map((x) => String(x).trim()), fi = H.findIndex((x) => /first name/i.test(x)), li = H.findIndex((x) => /last name/i.test(x)), ni = H.findIndex((x) => /^(name|student|student name)$/i.test(x)), ei = H.findIndex((x) => /email/i.test(x)), skip = new Set([fi, li, ni, ei].filter((i) => i >= 0));
  H.forEach((x, i) => {
    if (!x || /overall|average|total|^grade$|^grade %$/i.test(x)) skip.add(i);
  });
  const cols = H.map((x, i) => i).filter((i) => !skip.has(i)), as = cols.map((i) => ({ key: "csv:" + H[i], title: H[i], pts: 100, due: "" })), out2 = [];
  const nm = (r) => {
    const n = ni >= 0 ? String(r[ni] || "").trim() : "";
    return n || ((fi >= 0 ? String(r[fi] || "").trim() : "") + " " + (li >= 0 ? String(r[li] || "").trim() : "")).trim();
  };
  rows.slice(hi + 1).forEach((r) => {
    const all = r.join(" "), em = ei >= 0 ? String(r[ei] || "").trim() : "", n = nm(r);
    if (em.includes("@") || n && !/point|average/i.test(all)) {
      const sc = {};
      cols.forEach((i, j) => {
        const v = gcCell(r[i]);
        if (v !== "") sc[as[j].key] = v;
      });
      out2.push({ name: n || em, email: em, scores: sc });
      return;
    }
    if (/point/i.test(all)) {
      cols.forEach((i, j) => {
        const x = parseFloat(r[i]);
        if (!isNaN(x)) as[j].pts = x;
      });
      return;
    }
    if (/average/i.test(all)) return;
    cols.forEach((i, j) => {
      const s = String(r[i] || "").trim();
      if (!s || !/[a-z]{3}|\//i.test(s)) return;
      const d = Date.parse(/\d{4}/.test(s) ? s : s + " " + today.slice(0, 4));
      if (!isNaN(d)) as[j].due = isoD(d);
    });
  });
  if (!out2.length) throw new Error("No student rows were found in this CSV.");
  return { course: name || "Google Classroom", source: "csv", assignments: as, rows: out2 };
}
function matchSt(r) {
  const em = String(r.email || "").toLowerCase(), nn = String(r.name || "").trim().toLowerCase();
  return D.st.find((x) => em && String(x.email || "").toLowerCase() == em) || D.st.find((x) => x.name.trim().toLowerCase() == nn);
}
function sisFile(inp) {
  const f = inp.files && inp.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      SISP = gcCSV(String(rd.result), f.name.replace(/\.csv$/i, ""));
      R();
    } catch (e) {
      pop(esc(e.message || String(e)));
    }
  };
  rd.readAsText(f);
}
function sisImport() {
  const X = SISP, c = C();
  if (!X || !c) return;
  if (closed()) return pop("Grading period is closed");
  const cat = c.cats.find((k) => k.id == SISO.cat) || c.cats[0];
  if (!cat) return pop("Create a category first");
  let na = 0, ns = 0, nv = 0;
  const am2 = {};
  X.assignments.forEach((x) => {
    const t = String(x.title || "Untitled").trim();
    let a = c.as.find((y) => y.sis == x.key) || c.as.find((y) => y.name.trim().toLowerCase() == t.toLowerCase());
    if (!a) {
      a = { id: uid(), name: t, abbr: abbrOf(t), cat: cat.id, start: x.due || today, due: x.due || today, pts: +x.pts || 0, mult: 1, term: T, seq: 1, cr: Date.now(), sis: x.key, cm: "", desc: String(x.desc || ""), res: x.link ? String(x.link) : "" };
      c.as.push(a);
      na++;
    } else {
      a.sis = x.key;
      if (x.pts != null && !isNaN(+x.pts)) a.pts = +x.pts;
    }
    am2[x.key] = a;
  });
  X.rows.forEach((r) => {
    let s = matchSt(r);
    if (!s) {
      if (!SISO.add || !r.name) return;
      s = { id: uid(), name: String(r.name), user: mkU(String(r.name)), pass: genPw(), email: String(r.email || "") };
      D.st.push(s);
      ns++;
    } else if (r.email && !s.email) s.email = String(r.email);
    if (!c.stu.includes(s.id)) c.stu.push(s.id);
    Object.keys(r.scores || {}).forEach((k) => {
      const a = am2[k];
      if (a) {
        wv(c, s.id, a.id, String(r.scores[k]));
        nv++;
      }
    });
  });
  SISP = null;
  save();
  R();
  pop(`Imported ${nv} score${nv == 1 ? "" : "s"}${na ? ` · ${na} new assignment${na > 1 ? "s" : ""}` : ""}${ns ? ` · ${ns} new student${ns > 1 ? "s" : ""}` : ""}`);
}
function sisExport() {
  const c = C();
  if (!c) return;
  const as = c.as.filter((a) => tm(a) == T).sort(cmpA), q = (x) => '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"', L2 = [["Student", "Username", "Email", "Grade %"].concat(as.map((a) => a.name)), ["Points", "", "", ""].concat(as.map((a) => a.pts))].concat(stu(c).map((s) => {
    const g = calc(c, s.id).pct;
    return [s.name, s.user, s.email || "", g == null ? "" : +g.toFixed(2)].concat(as.map((a) => dv(c, s.id, a.id)));
  }));
  const u = URL.createObjectURL(new Blob([L2.map((r) => r.map(q).join(",")).join("\n")], { type: "text/csv" })), e = document.createElement("a");
  e.href = u;
  e.download = (c.name || "gradebook").replace(/\W+/g, "_") + "_" + T + ".csv";
  document.body.appendChild(e);
  e.click();
  e.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}
PG.sis = function() {
  const c = C();
  if (!c) return noC();
  const ext = document.documentElement.dataset.gwExt === "1", X = SISP;
  if (!SISO.cat || !c.cats.some((k) => k.id == SISO.cat)) SISO.cat = (c.cats[0] || {}).id || "";
  let pv = "";
  if (X) {
    const ex = new Set(c.as.map((a) => a.name.trim().toLowerCase()));
    pv = `<div class="box"><div class="bh">Ready to import: ${esc(X.course)} <span class="mt">${X.source == "ext" ? "from the Chrome extension" : "from a CSV file"} · ${X.rows.length} students · ${X.assignments.length} assignments</span></div><div class="tbar pad"><label>Category for new assignments <select onchange="SISO.cat=this.value">${c.cats.map((k) => `<option value="${k.id}" ${k.id == SISO.cat ? "selected" : ""}>${esc(k.name)}</option>`).join("")}</select></label><label class="ck"><input type="checkbox" ${SISO.add ? "checked" : ""} onchange="SISO.add=this.checked"> Add students who are not on the roster</label><span class="sp"></span><button class="btn s" onclick="SISP=null;R()">Discard</button><button class="btn" onclick="sisImport()">Import into ${esc(c.per)} – ${esc(c.name)}</button></div>
<div class="ov2"><table class="al"><thead><tr><th>Student</th><th>Match</th>${X.assignments.map((a) => `<th>${esc(a.title)}<br><small class="mt">${esc(a.pts)} pts · ${ex.has(String(a.title).trim().toLowerCase()) ? "updates existing" : "new"}</small></th>`).join("")}</tr></thead><tbody>${X.rows.map((r) => {
      const s = matchSt(r);
      return `<tr><td>${esc(r.name)}<div class="mt">${esc(r.email || "")}</div></td><td>${s ? c.stu.includes(s.id) ? "On roster" : "Will enroll" : '<span class="mt">New student</span>'}</td>${X.assignments.map((a) => {
        const v = (r.scores || {})[a.key] || "", q = P(v);
        return `<td>${esc(sVal(q))} ${q.f.map((f) => `<i class="fch f-${f}">${FN[f]}</i>`).join(" ")}</td>`;
      }).join("")}</tr>`;
    }).join("")}</tbody></table></div></div>`;
  }
  return `<h2>SIS Sync</h2>${pv}<div class="tcg2"><div class="box"><div class="bh">${ic("sync", 20, "#1d5fd6")} Google Classroom extension</div><div class="pad2"><p>Status: ${ext ? '<span class="fch f-T">Connected</span>' : '<span class="fch f-X">Not detected</span>'}</p><p>Install the <b>Gradewell SIS Export</b> Chrome extension (the <code>extension</code> folder in the Gradewell project). In its popup, sign in with Google, pick a course and press <b>Send to Gradewell</b>. Scores, Turned In, Late and Missing come across as flags, and you review them here before anything is imported.</p></div></div>
<div class="box"><div class="bh">Import a Google Classroom CSV</div><div class="pad2"><p>In Google Classroom open <b>Grades</b>, then Settings ${ic("tune", 14, "#555")} → <b>Download these grades as CSV</b>, and choose the file. Imports go into the current class: ${esc(c.per)} – ${esc(c.name)}.</p><input type="file" accept=".csv,text/csv" onchange="sisFile(this)"></div></div>
<div class="box"><div class="bh">Export</div><div class="pad2"><p>Download this class's grade book for ${esc(T)} as a CSV file.</p><button class="btn s" onclick="sisExport()">Export CSV</button></div></div></div>`;
};
window.addEventListener("message", (e) => {
  const d = e.data;
  if (e.source !== window || !d || d.source !== "gw-ext") return;
  if (d.type == "GW_PING") {
    document.documentElement.dataset.gwExt = "1";
    if (U && pg == "sis") R();
    return;
  }
  if (d.type != "GW_IMPORT") return;
  const reply = (ok, msg) => window.postMessage({ source: "gw-app", type: "GW_RESULT", ok, msg }, location.origin == "null" ? "*" : location.origin);
  if (!U || U.role != "t" || PREV) return reply(false, "Log in to Gradewell as a teacher first.");
  const x = d.data || {};
  if (!Array.isArray(x.assignments) || !Array.isArray(x.rows)) return reply(false, "The data from the extension was not in the expected format.");
  SISP = { course: String(x.course || "Google Classroom"), source: "ext", assignments: x.assignments, rows: x.rows };
  pg = "sis";
  closeDr();
  md();
  R();
  reply(true, "Sent. Review and import it in Gradewell.");
  pop("Grades received from Google Classroom");
});
(function() {
  const f = $("#ft");
  if (f) f.textContent = "Gradewell " + GW_VER + " · a simulated gradebook for practice. Not affiliated with any school, district or SIS company.";
})();
const UPI = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg>';
function fileUI(root) {
  root.querySelectorAll("input[type=file]:not([data-fu])").forEach((inp) => {
    inp.dataset.fu = "1";
    if (inp.style.display == "none") return;
    const w = document.createElement("span");
    w.className = "fpick";
    w.innerHTML = `<button type="button" class="fbtn">${UPI}<span>Choose file</span></button><span class="fnm">No file chosen</span>`;
    inp.after(w);
    inp.classList.add("fhid");
    w.querySelector("button").onclick = () => inp.click();
    inp.addEventListener("change", () => {
      const f = inp.files && inp.files[0];
      w.querySelector(".fnm").textContent = f ? f.name : "No file chosen";
      w.classList.toggle("has", !!f);
    });
  });
}
new MutationObserver(() => {
  if (fileUI.q) return;
  fileUI.q = requestAnimationFrame(() => {
    fileUI.q = 0;
    fileUI(document);
  });
}).observe(document.body, { childList: true, subtree: true });
let ERRSHOWN = false;
function gwWarn(msg, ms) {
  let e = document.getElementById("gwwarn");
  if (!e) {
    e = document.createElement("div");
    e.id = "gwwarn";
    e.setAttribute("role", "status");
    document.body.appendChild(e);
  }
  e.innerHTML = `<span class="wi">!</span><span>${msg}</span><button aria-label="Dismiss" onclick="this.parentNode.classList.remove('on')">✕</button>`;
  e.classList.add("on");
  clearTimeout(gwWarn.t);
  if (ms !== 0) gwWarn.t = setTimeout(() => e.classList.remove("on"), ms || 6e3);
}
function gwError(code, title, detail) {
  if (ERRSHOWN) return;
  ERRSHOWN = true;
  const info = `Gradewell ${GW_VER}
Code: ${code}
${detail || ""}
Page: ${location.href}
Browser: ${navigator.userAgent}
Time: ${(/* @__PURE__ */ new Date()).toISOString()}`;
  gwError.info = info;
  let e = document.getElementById("gwerr");
  if (!e) {
    e = document.createElement("div");
    e.id = "gwerr";
    document.body.appendChild(e);
  }
  e.innerHTML = `<div class="ebox" role="alertdialog" aria-labelledby="eh"><div class="eic">!</div><div class="ecode">${esc(code)}</div><h2 id="eh">${esc(title)}</h2><p>Gradewell ran into a problem. Your saved work is safe. Unsaved changes on this screen may be lost if you reload.</p><details><summary>Technical details</summary><pre>${esc(info)}</pre></details><div class="ebtn"><button class="btn" onclick="location.reload()">Reload</button><button class="btn s" onclick="navigator.clipboard&&navigator.clipboard.writeText(gwError.info).then(()=>pop('Copied'))">Copy details</button><button class="btn s" onclick="ERRSHOWN=false;document.getElementById('gwerr').remove()">Keep working</button><a class="btn s" href="help.html#errors" target="_blank" rel="noopener">Help</a></div></div>`;
}
window.addEventListener("error", (e) => {
  if (!e.filename || !/\/js\//.test(e.filename) || /^Script error/.test(e.message || "")) return;
  gwError("GW-JS-500", "Something went wrong", `${e.message}
${(e.filename || "").split("/").pop()}:${e.lineno}:${e.colno}`);
});
window.addEventListener("unhandledrejection", (e) => {
  const r = e.reason || {};
  const m = String(r.message || r.code || r);
  if (/auth\/|network|PERMISSION_DENIED|popup/i.test(m)) return;
  gwError("GW-ASYNC-501", "A background task failed", m);
});
addEventListener("offline", () => gwWarn("You are offline. Changes are kept and saved when you reconnect.", 0));
addEventListener("online", () => gwWarn("Back online.", 3e3));
(function() {
  try {
    localStorage.setItem("gw_t", "1");
    localStorage.removeItem("gw_t");
  } catch (e) {
    setTimeout(() => gwWarn("This browser is blocking storage, so “Remember me” and settings will not be kept."), 1500);
  }
})();
if (typeof FB !== "undefined" && !FB) setTimeout(() => gwWarn("Could not reach the sign-in service. Check your connection or ad blocker, then reload.", 0), 2500);
const IDLE_K = "gw_idle", idleMin = () => {
  const v = lsGet(IDLE_K);
  return v == null ? 30 : +v || 0;
};
let LAST = Date.now(), IDLEW = false;
["mousemove", "mousedown", "keydown", "touchstart", "scroll", "wheel"].forEach((t) => addEventListener(t, () => {
  if (Date.now() - LAST > 1e3) {
    LAST = Date.now();
    if (IDLEW) idleHide();
  }
}, { passive: true, capture: true }));
function idleHide() {
  IDLEW = false;
  const e = document.getElementById("gwidle");
  if (e) e.remove();
}
function idleSet(v) {
  lsSet(IDLE_K, String(v));
  LAST = Date.now();
  pop(+v ? "Auto log out after " + v + " minutes" : "Auto log out is off");
}
function idleOut() {
  const m = idleMin();
  idleHide();
  try {
    md();
    closeDr();
    hddHide();
  } catch (e) {
  }
  try {
    if (U && U.role == "t" && dirty) persistNow();
  } catch (e) {
  }
  if (PREV) {
    exitPrev();
    return;
  }
  try {
    out(true);
  } catch (e) {
    U = null;
  }
  setTimeout(() => {
    if (typeof FBE !== "undefined") {
      FBE = { ok: true, h: "Signed out for inactivity", msg: "You were logged out after " + m + " minute" + (m == 1 ? "" : "s") + " with no activity. Your saved work is safe. Log in again to continue." };
      R();
    }
  }, 300);
}
setInterval(() => {
  const m = idleMin();
  if (!U || !m) return;
  const left = m * 6e4 - (Date.now() - LAST);
  if (left <= 0) return idleOut();
  if (left <= 6e4) {
    IDLEW = true;
    let e = document.getElementById("gwidle");
    if (!e) {
      e = document.createElement("div");
      e.id = "gwidle";
      document.body.appendChild(e);
    }
    e.innerHTML = `<div class="ebox"><div class="eic wa">${ic("clock", 28, "#1d5fd6")}</div><h2>Are you still there?</h2><p>For your security you will be logged out in <b>${Math.ceil(left / 1e3)}</b> seconds.</p><div class="ebtn"><button class="btn" onclick="LAST=Date.now();idleHide()">Stay signed in</button><button class="btn s" onclick="idleOut()">Log out now</button></div></div>`;
  }
}, 1e3);
const _R122 = R;
R = function() {
  _R122();
  const n = document.querySelector("#app nav");
  if (n && !n.querySelector(".nvf")) n.insertAdjacentHTML("beforeend", `<div class="nvf"><a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><span>v${GW_VER}</span></div>`);
  if (U && !PREV && lsGet("gw_seen_ver") !== GW_VER) {
    lsSet("gw_seen_ver", GW_VER);
    setTimeout(wnOpen, 600);
  }
};
function wnOpen() {
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc" style="max-width:520px"><div style="display:flex;gap:12px;align-items:center">${LOGO(44)}<div><h2 style="margin:0">What's New</h2><span class="mt">Gradewell ${GW_VER}</span></div></div><ul class="wnl"><li>Undo a seating auto-fill to restore the previous arrangement</li><li>Prepare scores for selected students directly in Edit Assignment</li><li>Account links are grouped, and class shortcuts open quick attendance</li></ul><div class="mf" style="padding:12px 0 0;border:0"><a class="btn s" href="whats-new.html" target="_blank" rel="noopener">See all updates</a><button class="btn" onclick="md()">Got it</button></div></div></div>`;
}
(function() {
  const f = $("#ft");
  if (f) f.innerHTML = "Gradewell " + GW_VER + ` · a simulated gradebook for practice · <a href="help.html" target="_blank" rel="noopener">Help</a> · <a href="whats-new.html" target="_blank" rel="noopener">What's New</a>`;
})();
const _bell1222 = bell;
bell = function() {
  _bell1222();
  const d = document.getElementById("hdd");
  if (!d || d.style.display != "block" || !U || U.role != "s") return;
  const r = RDS(U.id);
  let ch = 0;
  notifFor(U.id).forEach((n) => {
    if (!r[n.id]) {
      r[n.id] = 1;
      ch++;
    }
  });
  if (!ch) return;
  if (!PREV) save();
  document.querySelectorAll(".hdr .bd,nav .bd2").forEach((e) => e.remove());
  const b = d.querySelector(".mbtn");
  if (b) b.disabled = true;
};
NAV.t.push(["tad", "Assignment"]);
const ptsTxt = (a) => +a.pts > 0 ? a.pts : "Not Set", mulRow = (a) => {
  const m = +am(a);
  return m !== 1 && m !== 0 ? `<div class="mlr"><span>Multiplier:</span> ${m}</div>` : "";
};
function adCard(c, a, grading, extra) {
  const links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x)), pl = (per().find((p) => p[0] == (D.mode == "p4" ? topK(c) : tm(a, a.term))) || [0, "Progress"])[1];
  return `<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${fd(a.start)} &nbsp; End: ${fd(a.due)}</div></div>${extra || ""}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span><span>${esc(c.name)}</span></div><div class="r"><span>Category:</span><span>${esc(kof(c, a).name)}</span></div><div class="r"><span>Start Date:</span><span>${fd(a.start)}</span></div><div class="r"><span>End Date:</span><span>${fd(a.due)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c, a) ? '<div class="nb4">This assignment is not included in the grade calculation</div>' : ""}<div class="h2">${esc(pl)}</div>${grading}${mulRow(a)}</div>
${a.desc || a.cm ? `<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc || "")}${a.desc && a.cm ? "\n\n" : ""}${esc(a.cm || "")}</div></div>` : ""}${links.length ? `<div class="ads"><div class="h">Resources</div><div class="pw">${links.map((l) => `<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("\n")}</div></div>` : ""}</div>`;
}
const clsAvg = (c, a, includeDrafts = U && U.role == "t") => {
  const n = stu(c).map((s) => P(includeDrafts ? dv(c, s.id, a.id) : (c.sc[s.id] || {})[a.id])).filter((x) => !x.x && (x.z || x.n != null)).map((x) => x.z ? 0 : x.n);
  return n.length ? +(n.reduce((x, y) => x + y, 0) / n.length).toFixed(1) : null;
};
PG.asd = function() {
  const c = AD && clsOf(AD.cid), a = c && c.as.find((x) => x.id == AD.aid);
  if (!a || !mine().includes(c)) {
    AD = null;
    pg = "td";
    return PG.td();
  }
  const sid = U.id, v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", s = sVal(q), pc = pctOf(a, q), avg = clsAvg(c, a), bl = { gr: "Grades", as: "Assignments", cal: "Calendar", gu: "Grade Book Updates", td: "Home", msg: "Message Center" }[AD.back] || "Back";
  const g = `<div class="gg"><div><span>Score:</span><b>${String(v).trim() ? s === "" ? "—" : esc(s) : "Not scored yet"}</b></div><div><span>Total Points:</span><b>${ptsTxt(a)}</b></div>${pc != null && +a.pts > 0 ? `<div><span>Percent:</span><b>${fmtP(pc)}</b></div>` : ""}${avg != null ? `<div><span>Average Score:</span><b>${avg}</b></div>` : ""}</div>${q.f.length ? `<div class="gfr">${flagsH(v)}</div>` : ""}${cm ? `<div class="gcmt"><span>Comments:</span><div>${esc(cm)}</div></div>` : ""}`;
  return `<div class="ich">${bk("adBack()")}<h2>${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="adBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c, a, g)}`;
};
let TAD = null;
openT = function(aid) {
  const c = C();
  if (!c || !c.as.some((x) => x.id == aid)) return;
  TAD = { cid: c.id, aid, back: pg == "tad" ? TAD && TAD.back || "asg" : pg };
  pg = "tad";
  closeDr();
  R();
  scrollTo(0, 0);
};
function tadBack() {
  pg = TAD && TAD.back || "asg";
  R();
}
function tadPrev() {
  const c = clsOf(TAD.cid), s = stu(c)[0];
  if (!s) return pop("Add a student first");
  const a = TAD.aid;
  viewAs(s.id);
  goA(c.id, a);
}
PG.tad = function() {
  const c = TAD && clsOf(TAD.cid), a = c && c.as.find((x) => x.id == TAD.aid);
  if (!a) {
    pg = "asg";
    return PG.asg();
  }
  cid = c.id;
  const ss = stu(c), vs = ss.map((s) => dv(c, s.id, a.id)), qs = vs.map(P), avg = clsAvg(c, a), sc = vs.filter((v) => String(v).trim()).length, mi = qs.filter((q) => q.f.includes("M")).length, bl = { asg: "Assignments", gb: "Grade Book", cc: "Teaching Center" }[TAD.back] || "Back";
  const btns = `<div class="bar" style="margin:0"><button class="btn" onclick="openA('${a.id}')">Edit</button><button class="btn s" onclick="${ss.length ? `fgOpen('${ss[0].id}','${a.id}')` : "pop('Add a student first')"}">Score</button><button class="btn s" onclick="tadPrev()">View as student</button></div>`;
  const g = `<div class="gg"><div><span>Average Score:</span><b>${avg == null ? "Not scored yet" : avg}</b></div><div><span>Total Points:</span><b>${ptsTxt(a)}</b></div><div><span>Scored:</span><b>${sc}/${ss.length}</b></div><div><span>Missing:</span><b>${mi}</b></div>${a.draft ? "<div><span>Status:</span><b>Draft</b></div>" : ""}${a.portal === false ? "<div><span>Portal:</span><b>Hidden</b></div>" : ""}</div>`;
  const rows = ss.map((s, i) => {
    const v = vs[i], q = qs[i], cm = ((c.cm2 || {})[s.id] || {})[a.id] || "", p = pctOf(a, q);
    return `<div class="grow" onclick="fgOpen('${s.id}','${a.id}')"><span class="ic0"><span class="aic" style="font-size:11px;color:#3f74d6">${esc(ini(s.name))}</span></span><div class="nm0"><div class="nm">${esc(s.name)}</div></div><div class="du">${p != null && +a.pts > 0 ? fmtP(p) : ""}</div><div class="cm0" title="${esc(cm)}">${cm ? CMI + esc(cm) : ""}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${String(v).trim() ? esc(sOut(a, v)) || "—" : '<span class="mt">Not scored yet</span>'}</div><span class="cv">${chv()}</span></div>`;
  }).join("");
  return `<div class="ich">${bk("tadBack()")}<h2>${esc(c.per)} – ${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="tadBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c, a, g, btns)}<div class="adc" style="margin-top:16px;padding:0"><div class="ads" style="margin:0;border:0"><div class="h">Student Scores <span class="mt">· ${sc}/${ss.length} scored</span></div>${rows || '<div class="ne">No students in this class.</div>'}</div></div>`;
};
const _sa1223 = saveA;
saveA = function() {
  const c = C(), was = DR && c ? c.as.find((x) => x.id == DR) : null, old = was ? { name: was.name, due: was.due, pts: was.pts } : null, id = DR;
  _sa1223();
  if (!old || $("#dr").classList.contains("open")) return;
  const a = c.as.find((x) => x.id == id);
  if (!a) return;
  const ch = [];
  if (a.name !== old.name) ch.push("renamed to " + a.name);
  if (a.due !== old.due) ch.push("due date changed to " + fd(a.due));
  if (+a.pts !== +old.pts) ch.push("total points changed to " + ptsTxt(a));
  if (ch.length) {
    UPD().push({ id: uid(), t: Date.now(), cid: c.id, sid: "*", aid: a.id, kind: "asgu", label: ch.join(", ") });
    trimUpd();
    save();
  }
  if (pg == "tad") R();
};
const GPEND = /* @__PURE__ */ new Map();
const gpct = (c, sid, term) => {
  var _a;
  const rows = courseGradeRows(c, sid, term);
  return [(_a = rows.find((r) => r.current)) == null ? void 0 : _a.value, rows.find((r) => r.code == "FINAL").value];
};
const _lu1223 = logUpd;
logUpd = function(c, sid, aid) {
  _lu1223.apply(this, arguments);
  const a = c.as.find((x) => x.id == aid), term = a ? D.mode == "p4" ? semOfA(a) : tm0(a) : gradeTerm();
  const key = c.id + "|" + sid + "|" + term;
  if (GPEND.has(key)) return;
  GPEND.set(key, gpct(c, sid, term));
  setTimeout(() => {
    var _a;
    const before = GPEND.get(key);
    GPEND.delete(key);
    if (clsOf(c.id) !== c) return;
    const labels = [((_a = gradePeriods(term).find(([code]) => code == topK(c, term))) == null ? void 0 : _a[1]) || "Progress", "Final Avg"];
    const changes = [];
    gpct(c, sid, term).forEach((value, i) => {
      if (value != null && gNum(value) !== gNum(before[i])) changes.push({ id: uid(), t: Date.now() + i, cid: c.id, sid, kind: "grd", term, label: labels[i], v: value });
    });
    if (changes.length) {
      UPD().push(...changes);
      trimUpd();
      persistNow();
    }
  }, 0);
};
const _nf1223 = notifFor;
notifFor = function(sid) {
  const st = D.st.find((x) => x.id == sid), fn = st ? st.name.split(" ")[0] : "You", o = _nf1223(sid), inC = (c) => c && c.stu.includes(sid);
  o.forEach((n) => {
    const c = n.cid && clsOf(n.cid), a = c && n.aid && c.as.find((x) => x.id == n.aid);
    if (!c) return;
    if (n.id.startsWith("m:") && a) n.txt = `${fn} has a missing assignment: ${a.name} in ${c.name}`;
    else if (n.id.startsWith("a:")) {
      const k = n.id.slice(2), v = (D.att[k] || {})[sid] || {}, d = k.split("|")[1];
      n.txt = `${fn} was marked ${v.s == "A" ? "absent" : v.s == "T" ? "tardy" : "out"} in ${c.name} on ${fd(d)}`;
    } else if (n.id.startsWith("n:") && a) n.txt = `New assignment in ${c.name}: ${a.name}, due ${fd(a.due)}`;
  });
  UPD().forEach((u) => {
    const c = clsOf(u.cid);
    if (!inC(c)) return;
    if (u.kind == "grd" && u.sid == sid) o.push({ id: "u" + u.id, t: u.t, type: "grade", title: "Updated grade: " + c.name + ": " + u.label, txt: `${fn} has an updated grade of ${gNum(u.v)} in ${c.name}: ${u.label}`, body: `${u.label}: ${gNum(u.v)} in ${c.name}`, cid: c.id });
    else if (u.kind == "asgu") {
      const a = c.as.find((x) => x.id == u.aid);
      if (a && a.portal !== false && !a.draft) o.push({ id: "u" + u.id, t: u.t, type: "assignment", title: a.name + " was updated", txt: `${a.name} in ${c.name} was updated: ${u.label}`, body: u.label, cid: c.id, aid: a.id });
    }
  });
  return o.sort((x, y) => y.t - x.t);
};
const CMI = '<svg class="ici" width="14" height="14" viewBox="0 0 24 24" aria-label="Comment"><path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
calcOpen = function() {
  if (!U || U.role != "t") return;
  const f = (id, l) => `<label class="cf"><span>${l}</span><input id="${id}" type="number" inputmode="decimal" oninput="calcRun()"></label>`;
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc gcal"><div class="gch2"><span class="gci">${ic("tune", 22, "#fff")}</span><div style="flex:1"><h2>Grade Calculator</h2><span class="mt">Work out a percent, or the score a student needs.</span></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div>
<div class="gcb"><div class="fsec"><div class="fh">Percent</div><div class="fb cgrid">${f("ca_e", "Points earned")}${f("ca_p", "Points possible")}</div></div><div class="fsec"><div class="fh">Score needed</div><div class="fb cgrid">${f("ca_s", "Points so far")}${f("ca_q", "Possible so far")}${f("ca_r", "Remaining points")}${f("ca_t", "Target %")}</div></div><div id="ca_o" class="cout"><span class="mt">Enter numbers to see results.</span></div></div></div></div>`;
  setTimeout(() => {
    const e = $("#ca_e");
    if (e) e.focus();
  }, 50);
};
const _R1224 = R;
R = function() {
  document.body.classList.toggle("li", !U);
  _R1224();
  if (U) return;
  const g = document.querySelector("#app .lg");
  if (!g || g.querySelector(".lgi")) return;
  const it = (i, t) => `<li><i>${ic(i, 16, "#fff")}</i>${t}</li>`;
  g.insertAdjacentHTML("beforeend", `<div class="lgi"><h1>Your class, all in one place.</h1><p>A simulated gradebook and student portal for practice: grade books, attendance, assignments and messages, on any device.</p><ul>${it("doc", "Grade book with flags, drafts and posting")}${it("check", "Attendance by list or seating chart")}${it("sync", "Import grades from Google Classroom")}${it("bell", "Notifications when grades change")}</ul><div class="ll"><a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><a>v${GW_VER}</a></div></div>`);
};
const MYSITE = "https://minidiamonddev.github.io/", COPY = "© 2026 MiniDiamond. All Rights Reserved.";
const _fav12210 = favUp;
favUp = function() {
  const o = typeof D !== "undefined" && D && D.icon || {};
  if (o.img || o.c && o.c != "#6aae2a" || o.t && o.t != "g") return _fav12210();
  let l = document.querySelector("link[rel=icon]");
  if (!l) {
    l = document.createElement("link");
    l.rel = "icon";
    document.head.appendChild(l);
  }
  l.type = "image/svg+xml";
  l.href = "favicon.svg";
};
try {
  favUp();
} catch (e) {
}
document.addEventListener("dragstart", (e) => {
  const t = e.target;
  if (!(t && t.closest && t.closest('[draggable="true"]'))) e.preventDefault();
});
disc = function() {
  $("#dz").innerHTML = `<div class="mb"><div class="mc dsc"><div class="dsh2">${LOGO(40)}<div><h2>Before you continue</h2><span class="mt">Gradewell ${GW_VER}</span></div></div><p>Gradewell is an <b>independent classroom simulation</b> for practice and demonstration. It is not associated with, endorsed by or connected to any school, district or student information system company. Product names belong to their owners.</p><p>Do not use it for official grades, records or real student data.</p><label class="ck"><input type="checkbox" id="dk" onchange="$('#dgo').disabled=!this.checked"> I understand Gradewell is a simulation and accept the <a href="terms.html" target="_blank" rel="noopener">Terms</a> and <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</label><label class="ck"><input type="checkbox" id="dnr"> Don't show this again</label><button id="dgo" class="btn w" disabled onclick="ack()">I Agree &amp; Continue</button><div class="mt dcp">${COPY}</div></div></div>`;
};
const TOURS = {
  t: [["school", "Welcome to Gradewell", "A quick tour of the teacher side. You can reopen it any time from the account menu."], ["school", "Create your classes", "Add a class with its period, room and time, or copy the setup of another class.", "cls"], ["group", "Add students", "Paste one name per line on the Roster. Usernames and passwords are made for you. Use View as student to see their view.", "ro"], ["list", "Add assignments", "Press + Add Assignment. Name, abbreviation, category and points are required, and the Student Preview shows what students will see.", "asg"], ["doc", "Grade with flags", "Type scores like 90LT (Late, Turned In) or M (Missing). Right-click a cell to toggle flags, then press Save to publish drafts.", "gb"], ["check", "Take attendance", "Use the list or the seating chart. Tap a desk to cycle Present, Absent, Tardy and Out.", "att"], ["sync", "Bring in Google Classroom grades", "SIS Sync imports a Classroom CSV or grades sent from the Gradewell Chrome extension.", "sis"], ["check", "You're all set", "Help and What's New are at the bottom of the menu. Have fun teaching!"]],
  s: [["school", "Welcome to Gradewell", "A quick look around your student portal."], ["home", "Home", "Your schedule, missing and due work, recent updates, announcements and inbox.", "td"], ["doc", "Grades", "Each course shows its progress grades. Posted grades are bold. Open a course to see every assignment.", "gr"], ["list", "Assignments", "Everything by due date. Use Missing to see what needs attention.", "as"], ["bell", "Notifications", "The bell shows new scores, grade changes and messages. Opening it marks them as read."], ["mail", "Message Center", "Announcements and inbox messages from your teacher.", "msg"], ["check", "You're all set", "Help is at the bottom of the menu. Good luck!"]]
};
let TS = 0, TOURQ = false;
const tourK = () => "gw_tour_" + (U ? U.role : "s");
function tourHl(p) {
  document.querySelectorAll("nav a.thl").forEach((e) => e.classList.remove("thl"));
  if (!p) return;
  const a = [...document.querySelectorAll("nav a")].find((x) => (x.getAttribute("onclick") || "").includes("pg='" + p + "'"));
  if (a) a.classList.add("thl");
}
function tourOpen() {
  if (!U) return;
  hddHide();
  TS = 0;
  tourDraw();
}
function tourDraw() {
  const L2 = TOURS[U.role] || TOURS.s, s = L2[TS];
  tourHl(s[3]);
  const last = TS == L2.length - 1;
  $("#md").innerHTML = `<div class="mb"><div class="mc tour" role="dialog" aria-label="Tour"><div class="tic">${ic(s[0], 30, "#fff")}</div><div class="mt">Step ${TS + 1} of ${L2.length}</div><h2>${esc(s[1])}</h2><p>${esc(s[2])}</p><div class="tdots">${L2.map((x, i) => `<i class="${i == TS ? "on" : ""}"></i>`).join("")}</div><div class="tbtn"><button class="btn s" onclick="tourEnd()">Skip tour</button><span class="sp"></span>${TS ? '<button class="btn s" onclick="TS--;tourDraw()">Back</button>' : ""}${s[3] ? `<button class="btn s" onclick="tourGo('${s[3]}')">Show me</button>` : ""}<button class="btn" onclick="${last ? "tourEnd()" : "TS++;tourDraw()"}">${last ? "Finish" : "Next"}</button></div></div></div>`;
}
function tourGo(p) {
  const k = TS;
  md();
  pg = p;
  sel = null;
  R();
  TS = k;
  tourDraw();
}
function tourEnd() {
  lsSet(tourK(), "1");
  tourHl(null);
  md();
}
const CLASSROOM = `<svg class="clsa" viewBox="0 0 460 230" role="img" aria-label="Animated classroom"><rect x="58" y="12" width="300" height="118" rx="4" fill="#0e2a5c" stroke="#cfe0ff" stroke-width="4"/><path class="chk c1" d="M82 44h130"/><path class="chk c2" d="M82 70h190"/><path class="chk c3" d="M82 96h96"/><text class="ap" x="268" y="104">A+</text>
<g class="tch"><circle cx="400" cy="92" r="13" fill="#ffd8b8"/><path d="M384 140v-26a16 16 0 0 1 32 0v26z" fill="#93c5fd"/><path class="ptr" d="M386 112l-30-20" stroke="#ffd8b8" stroke-width="5" stroke-linecap="round"/></g>
${[110, 220, 330].map((x, i) => `<g><circle cx="${x}" cy="158" r="13" fill="${["#f1c7a3", "#c99a76", "#f5d0b5"][i]}"/><path d="M${x - 17} 192v-12a17 17 0 0 1 34 0v12z" fill="${["#60a5fa", "#f472b6", "#34d399"][i]}"/>${i == 1 ? `<path class="hand" d="M${x + 12} 176l14-30" stroke="#c99a76" stroke-width="5" stroke-linecap="round"/>` : ""}<rect x="${x - 44}" y="190" width="88" height="10" rx="2" fill="#cbd5e1"/><rect x="${x - 34}" y="200" width="6" height="22" fill="#94a3b8"/><rect x="${x + 28}" y="200" width="6" height="22" fill="#94a3b8"/><rect class="pap p${i}" x="${x - 18}" y="184" width="22" height="6" rx="1" fill="#fff"/></g>`).join("")}
<g class="fl f1"><circle cx="40" cy="170" r="10" fill="#22c55e"/><path d="M35 170l4 4 7-8" stroke="#fff" stroke-width="2.4" fill="none"/></g><g class="fl f2"><circle cx="430" cy="190" r="10" fill="#3b82f6"/><text x="430" y="194" text-anchor="middle" font-size="11" fill="#fff" font-family="Arial">93</text></g></svg>`;
const legalL = () => `<a href="help.html" target="_blank" rel="noopener">Help</a><a href="whats-new.html" target="_blank" rel="noopener">What's New</a><a href="terms.html" target="_blank" rel="noopener">Terms</a><a href="privacy.html" target="_blank" rel="noopener">Privacy</a><a href="${MYSITE}" target="_blank" rel="noopener">MiniDiamond</a>`;
const _R12210 = R;
R = function() {
  if (U && !PREV && !lsGet(tourK()) && !TOURQ) {
    TOURQ = true;
    lsSet("gw_seen_ver", GW_VER);
    setTimeout(() => {
      if (U && !document.querySelector("#md .mb,#dz .mb")) tourOpen();
      else TOURQ = false;
    }, 800);
  }
  _R12210();
  if (!U) {
    const g = document.querySelector("#app .lgi");
    if (g && !g.dataset.v) {
      g.dataset.v = "1";
      g.innerHTML = `${CLASSROOM}<h1>Learn by doing.</h1><p>Gradewell is a classroom simulation engine for everyone: practice grading, attendance and assignments, or explore what a student portal feels like. It is not associated with any school, district or company.</p><div class="lft">${[["doc", "Grade book"], ["check", "Attendance"], ["sync", "Classroom sync"], ["bell", "Alerts"]].map((x) => `<span>${ic(x[0], 15, "#fff")}${x[1]}</span>`).join("")}</div><div class="ll">${legalL()}</div><div class="lcp">${COPY} · v${GW_VER}</div>`;
    }
    return;
  }
  const f = document.querySelector("#app nav .nvf");
  if (f && !f.dataset.v) {
    f.dataset.v = "1";
    f.innerHTML = `${legalL()}<span>v${GW_VER} · ${COPY}</span>`;
  }
};
umOpen = function() {
  const teacher = U.role == "t", student = !teacher && D.st.find((s) => s.id == U.id), idle = idleMin();
  const action = (label, call) => `<button type="button" class="uml" onclick="hddHide();${call}">${label}</button>`;
  const link = (label, url) => `<a class="uml" href="${url}" target="_blank" rel="noopener">${label}</a>`;
  const group = (label, items) => `<section class="um-group"><h3 class="ums">${label}</h3>${items}</section>`;
  const account = action("Settings", teacher ? "acctOpen()" : "pg='more';sel=null;R()") + (teacher ? action("Apps", "appsOpen()") + action("SIS Sync", "pg='sis';R()") : action("Notifications", "setTimeout(bell,0)"));
  const timeout = `<label class="umr"><span>Auto log out</span><select aria-label="Auto log out" onchange="idleSet(this.value)">${[[0, "Off"], [5, "5 min"], [15, "15 min"], [30, "30 min"], [60, "1 hour"], [120, "2 hours"]].map(([value, label]) => `<option value="${value}" ${value == idle ? "selected" : ""}>${label}</option>`).join("")}</select></label>`;
  hddShow("um", `<div class="umh"><b>${esc(teacher ? tchr() : (student == null ? void 0 : student.name) || "")}</b><span class="mt">${teacher ? "Teacher" : "Student"}${student ? " · " + esc(student.user) : ""}${PREV ? " · Preview" : ""}</span></div>
${group("Account", account + timeout)}
${group("Help &amp; updates", link("Help", "help.html") + link("What's New", "whats-new.html") + action("Take the tour", "tourOpen()") + action("About Gradewell", "aboutGW()"))}
${group("Policies &amp; links", link("Terms of Service", "terms.html") + link("Privacy Policy", "privacy.html") + link("MiniDiamond site", MYSITE))}
<div class="umf2"><button type="button" class="mbtn" onclick="hddHide();${PREV ? "exitPrev()" : "out()"}">${PREV ? "Exit Preview" : "Log Off"}</button><div class="mt">${COPY}</div></div>`);
};
const CLASS_SHORTCUTS = {
  gradebook: ["doc", "Grade Book", "gb"],
  assignments: ["list", "Assignments", "asg"],
  attendance: ["check", "Attendance", "att"],
  seating: ["seat", "Seating", "att"],
  roster: ["group", "Roster", "ro"],
  message: ["mail", "Message", "tmg"]
};
function classShortcut(c, key, tile = false) {
  const [icon, label] = CLASS_SHORTCUTS[key];
  return `<button type="button" ${tile ? "" : 'class="btn s sm ibt"'} title="${label}" ${key == "attendance" ? `data-quick-att="${esc(c.id)}"` : ""} onclick="classQuick('${c.id}','${key}')">${ic(icon, tile ? 20 : 16, tile ? "#1d5fd6" : "currentColor")}<span>${label}</span></button>`;
}
function classQuick(id, key) {
  const c = clsOf(id), action = CLASS_SHORTCUTS[key];
  if (!c || !action || !U || U.role != "t") return;
  if (key == "attendance") {
    dt = today;
    gbAttendanceOpen(false, id);
    return;
  }
  if (key == "message") {
    mgComposeFrom(id);
    return;
  }
  cid = id;
  pg = action[2];
  if (key == "seating") ATV = "seat";
  R();
}
PG.cls = function() {
  const cur = C() && C().id, cols = ["#1d5fd6", "#111418", "#0f9d58", "#f4511e", "#8e24aa", "#00897b", "#e53935", "#3949ab"], n = D.classes.length, B = (i, t, a, k) => `<button class="btn ${k || "s"} sm ibt" onclick="${a}">${i ? ic(i, 16, "currentColor") : ""}<span>${t}</span></button>`;
  const add = `<div class="box"><div class="bh">${ic("school", 18, "#1d5fd6")} Add a class</div><div class="pad2"><div class="bar"><input id="cn" placeholder="Class name (e.g. Algebra II)" style="min-width:220px"><input id="cp" placeholder="Block / period" style="width:130px"><select id="ct">${CTYPES.map((t) => `<option>${t}</option>`).join("")}</select><input id="cr" placeholder="Room" style="width:90px"><input id="ctm" placeholder="Time (7:30 AM - 10:30 AM)" style="width:210px"></div><div class="bar"><label>Start from <select id="cf"><option value="classic">Classic (Formative 40 · Summative 50 · Final 10)</option><option value="points">Points-based (no weights)</option>${D.classes.map((c) => `<option value="${c.id}">Copy settings from ${esc(c.name)}</option>`).join("")}</select></label><button class="btn" onclick="addC()">Create class</button></div></div></div>`;
  const rows = D.classes.map((c, i) => {
    const ss = stu(c), ps = ss.map((s) => calc(c, s.id).pct).filter((x) => x != null), av = ps.length ? ps.reduce((x, y) => x + y) / ps.length : null, na = c.as.filter((a) => tm(a) == T).length, go = (p) => `cid='${c.id}';${p}R()`;
    return `<div class="crow${c.id == cur ? " cur" : ""}"><span class="cbar" style="background:${cols[i % cols.length]}"></span><div class="cmain"><div class="ctop"><a class="lk2" onclick="${go("")}">${esc(c.per)} · ${esc(c.name)}</a>${c.id == cur ? '<span class="ctag">Current</span>' : ""}</div><div class="sub">${esc(c.type || "Core")}${c.room ? " · Rm " + esc(c.room) : ""}${c.time ? " · " + esc(c.time) : ""}</div></div>
<div class="cst"><div><b>${ss.length}</b><span>Students</span></div><div><b>${c.as.length}</b><span>Assignments</span><small>${na} this term</small></div><div><b>${av == null ? "—" : Math.round(av) + "%"}</b><span>Average</span></div></div>
<div class="cact"><div class="class-quick-tools">${["gradebook", "assignments", "attendance", "seating", "roster", "message"].map((key) => classShortcut(c, key)).join("")}</div><div class="class-settings-tools">${B("tune", "Edit", `clsEdit('${c.id}')`)}${B("list", "Duplicate", `clsDup('${c.id}')`)}${c.id != cur ? B("", "Make current", go("")) : ""}</div></div>
<div class="cord"><button class="btn s sm" title="Move up" ${i ? "" : "disabled"} onclick="mvC('${c.id}',-1)">&#9650;</button><button class="btn s sm" title="Move down" ${i < n - 1 ? "" : "disabled"} onclick="mvC('${c.id}',1)">&#9660;</button><button class="btn r sm" onclick="askDelC('${c.id}')">Remove</button></div></div>`;
  }).join("");
  return `<h2>Classes</h2>${add}${n ? `<div class="clist">${rows}</div><p class="mt">The current class is the one the Grade Book, Attendance, Roster and Settings pages show. You can also switch it from the sidebar.</p>` : '<div class="box"><div class="ne">No classes yet. Add your first class above.</div></div>'}`;
};
const _sis12210 = PG.sis;
PG.sis = function() {
  return _sis12210() + `<div class="box"><div class="bh">${ic("sync", 18, "#1d5fd6")} Install the Chrome extension</div><div class="pad2"><div class="bar"><a class="btn ibt" href="extension.zip" download>${ic("doc", 16, "#fff")}<span>Download extension (.zip)</span></a><a class="btn s ibt" href="https://github.com/MiniDiamondDEV/Gradewell/tree/main/extension" target="_blank" rel="noopener"><span>View the files on GitHub</span></a></div>
<ol class="steps"><li><b>Unzip</b> the download into a folder you will keep (for example Documents/Gradewell-extension).</li><li>Open <code>chrome://extensions</code>, turn on <b>Developer mode</b> (top right) and click <b>Load unpacked</b>. Choose the unzipped folder, then copy the extension <b>ID</b> shown on its card.</li>
<li>Go to <a class="lk" href="https://console.cloud.google.com/" target="_blank" rel="noopener">Google Cloud Console</a>, create a project and enable the <b>Google Classroom API</b>.</li><li>Under <b>OAuth consent screen</b>, choose External and add your Google account as a test user.</li>
<li>Under <b>Credentials</b> → <b>Create credentials</b> → <b>OAuth client ID</b>, pick <b>Chrome extension</b> and paste the extension ID.</li><li>Open <code>manifest.json</code> in the folder and replace <code>YOUR_OAUTH_CLIENT_ID.apps.googleusercontent.com</code> with your client ID. Press the reload button on the extension card.</li>
<li><b>Customize (optional):</b> change <code>name</code> and <code>description</code> in <code>manifest.json</code>. If Gradewell runs at a different address, add it to <code>content_scripts</code> → <code>matches</code> and type it in the popup's <i>Gradewell address</i> box.</li><li>Open this page, click the extension, <b>Sign in with Google</b>, pick a course and press <b>Send to Gradewell</b>. Review the preview here and press <b>Import</b>.</li></ol></div></div>`;
};
const _R12210b = R;
R = function() {
  _R12210b();
  const l = document.querySelector("link[rel~=icon]");
  if (l && l.getAttribute("href") !== "favicon.svg") try {
    favUp();
  } catch (e) {
  }
};
const ADT = (d, end) => d ? fd(d) + (end ? " 11:59 PM" : " 12:00 AM") : "—";
const kvc = (l, v) => `<div><span>${l}</span><b>${v}</b></div>`;
adCard = function(c, a, grading, extra, flags, cls) {
  const links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x)), pl = (per().find((p) => p[0] == (D.mode == "p4" ? topK(c) : tm(a, a.term))) || [0, "Progress"])[1];
  return `<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${ADT(a.start)} &nbsp; End: ${ADT(a.due, 1)}</div></div>${extra || ""}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span>${cls || `<span>${esc(c.name)}</span>`}</div><div class="r"><span>Category:</span><span>${esc(kof(c, a).name)}</span></div><div class="r"><span>Start Date:</span><span>${ADT(a.start)}</span></div><div class="r"><span>End Date:</span><span>${ADT(a.due, 1)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c, a) ? '<div class="nb4">This assignment is not included in the grade calculation</div>' : ""}${flags ? `<div class="gfr2">${flags}</div>` : ""}<div class="h2">${esc(pl)}</div>${grading}</div>
${a.desc || a.cm ? `<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc || "")}${a.desc && a.cm ? "\n\n" : ""}${esc(a.cm || "")}</div></div>` : ""}${links.length ? `<div class="ads"><div class="h">Resources</div><div class="pw">${links.map((l) => `<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("\n")}</div></div>` : ""}</div>`;
};
const mulC = (a) => {
  const m = +am(a);
  return m !== 1 ? kvc("Multiplier:", m) : "";
};
PG.asd = function() {
  const c = AD && clsOf(AD.cid), a = c && c.as.find((x) => x.id == AD.aid);
  if (!a || !mine().includes(c)) {
    AD = null;
    pg = "td";
    return PG.td();
  }
  const sid = U.id, v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", s = sVal(q), avg = clsAvg(c, a), bl = { gr: "Grades", as: "Assignments", cal: "Calendar", gu: "Grade Book Updates", td: "Home", msg: "Message Center" }[AD.back] || "Back";
  const g = `<div class="gg2">${kvc("Score:", String(v).trim() ? s === "" ? "—" : esc(s) : "Not scored yet")}${kvc("Total Points:", ptsTxt(a))}${avg != null ? kvc("Average Score:", avg) : ""}${mulC(a)}</div>${cm ? `<div class="gcmt"><span>Comments:</span><div>${esc(cm)}</div></div>` : ""}`;
  return `<div class="ich">${bk("adBack()")}<h2>${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="adBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c, a, g, "", q.f.length ? flagsH(v) : "", `<a class="lk" onclick="cid='${c.id}';sel=1;pg='gr';R()">${esc(c.name)}</a>`)}`;
};
PG.tad = function() {
  const c = TAD && clsOf(TAD.cid), a = c && c.as.find((x) => x.id == TAD.aid);
  if (!a) {
    pg = "asg";
    return PG.asg();
  }
  cid = c.id;
  const ss = stu(c), vs = ss.map((s) => dv(c, s.id, a.id)), qs = vs.map(P), avg = clsAvg(c, a), sc = vs.filter((v) => String(v).trim()).length, mi = qs.filter((q) => q.f.includes("M")).length, bl = { asg: "Assignments", gb: "Grade Book", cc: "Teaching Center" }[TAD.back] || "Back";
  const btns = `<div class="bar" style="margin:0"><button class="btn" onclick="openA('${a.id}')">Edit</button><button class="btn s" onclick="${ss.length ? `fgOpen('${ss[0].id}','${a.id}')` : "pop('Add a student first')"}">Score</button><button class="btn s" onclick="tadPrev()">View as student</button></div>`;
  const g = `<div class="gg2">${kvc("Scored:", sc + "/" + ss.length)}${kvc("Total Points:", ptsTxt(a))}${kvc("Average Score:", avg == null ? "Not scored yet" : avg)}${mulC(a)}${kvc("Missing:", mi)}${a.draft ? kvc("Status:", "Draft") : ""}${a.portal === false ? kvc("Portal:", "Hidden") : ""}</div>`;
  const rows = ss.map((s, i) => {
    const v = vs[i], cm = ((c.cm2 || {})[s.id] || {})[a.id] || "";
    return `<div class="grow" onclick="fgOpen('${s.id}','${a.id}')"><span class="ic0"><span class="aic" style="font-size:11px;color:#3f74d6">${esc(ini(s.name))}</span></span><div class="nm0"><div class="nm">${esc(s.name)}</div></div><div class="du"></div><div class="cm0" title="${esc(cm)}">${cm ? CMI + esc(cm) : ""}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${String(v).trim() ? esc(sOut(a, v)) || "—" : '<span class="mt">Not scored yet</span>'}</div><span class="cv">${chv()}</span></div>`;
  }).join("");
  return `<div class="ich">${bk("tadBack()")}<h2>${esc(c.per)} – ${esc(c.name)}</h2></div><div class="bc2"><a class="lk" onclick="tadBack()">${bl}</a> › ${esc(a.name)}</div>${adCard(c, a, g, btns)}<div class="adc" style="margin-top:16px;padding:0"><div class="ads" style="margin:0;border:0"><div class="h">Student Scores <span class="mt">· ${sc}/${ss.length} scored</span></div>${rows || '<div class="ne">No students in this class.</div>'}</div></div>`;
};
let CTB = "gr";
const crsGo = (c, t) => `CTB='${t}';cid='${c.id}';sel=1;pg='gr';R()`;
function crsHdr(c, act, back) {
  return `<div class="ich">${bk(back)}<h2>${esc(c.name)}</h2></div><div class="ctabs">${[["cls", "Classroom"], ["cur", "Curriculum"], ["gr", "Grades"]].map((t) => `<button class="${act == t[0] ? "on" : ""}" onclick="${crsGo(c, t[0])}">${t[1]}</button>`).join("")}</div>`;
}
adCard = function(c, a, grading, extra, pre, cls) {
  var _a;
  const links = (a.res || "").split("\n").map((x) => x.trim()).filter((x) => /^https?:\/\//.test(x));
  const term = D.mode == "p4" ? semOfA(a) : tm(a, a.term), code = D.mode == "p4" ? topK(c, term) : term;
  const pl = ((_a = gradePeriods(term).find((p) => p[0] == code)) == null ? void 0 : _a[1]) || "Progress";
  return `<div class="adc"><div class="adh">${aic()}<div style="flex:1"><div class="adt">${esc(a.name)}</div><div class="sub">Start: ${ADT(a.start)} &nbsp; End: ${ADT(a.due, 1)}</div></div>${extra || ""}</div>
<div class="ads"><div class="h">Section Settings</div><div class="r"><span>Class:</span>${cls || `<span>${esc(c.name)}</span>`}</div><div class="r"><span>Start Date:</span><span>${ADT(a.start)}</span></div><div class="r"><span>End Date:</span><span>${ADT(a.due, 1)}</span></div></div>
<div class="ads"><div class="h">Grading</div>${nc(c, a) ? '<div class="nb4">This assignment is not included in the grade calculation</div>' : ""}${pre || ""}<div class="h2">${esc(pl)}</div>${grading}</div>
${a.desc || a.cm ? `<div class="ads"><div class="h">Description</div><div class="pw">${esc(a.desc || "")}${a.desc && a.cm ? "\n\n" : ""}${esc(a.cm || "")}</div></div>` : ""}${links.length ? `<div class="ads"><div class="h">Resources</div><div class="pw">${links.map((l) => `<a class="lk" href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join("\n")}</div></div>` : ""}</div>`;
};
const kv2 = (l, v, k) => `<div class="${k || ""}"><span>${l}</span><b>${v}</b></div>`;
function studentAssignmentCard(c, a, sid, cls) {
  const v = (c.sc[sid] || {})[a.id] || "", q = P(v), cm = ((c.cm2 || {})[sid] || {})[a.id] || "", s = sVal(q), avg = clsAvg(c, a, false), m = +am(a);
  const pre = (q.f.length ? `<div class="gfr2">${flagsH(v)}</div>` : "") + (cm ? `<div class="gcm2"><span>Teacher Comments:</span><div>${esc(cm)}</div></div>` : "");
  const g = `<div class="gg2">${kv2("Score:", String(v).trim() ? s === "" ? "—" : esc(s) : "Not scored yet")}${kv2("Total Points:", ptsTxt(a))}${m !== 1 ? kv2("Multiplier:", m) : ""}${avg != null ? kv2("Average Score:", avg, "r2") : ""}</div>`;
  return adCard(c, a, g, "", pre, cls);
}
PG.asd = function() {
  const c = AD && clsOf(AD.cid), a = c && c.as.find((x) => x.id == AD.aid);
  if (!c || !mine().includes(c)) {
    AD = null;
    pg = "td";
    return PG.td();
  }
  if (!studentAssignmentVisible(c, a, U.id)) {
    AD = null;
    cid = c.id;
    sel = 1;
    CTB = "gr";
    pg = "gr";
    return PG.gr();
  }
  return crsHdr(c, "cur", "adBack()") + `<div class="bc2"><a class="lk" onclick="${crsGo(c, "cur")}">Curriculum</a> <span class="bcs">›</span> ${esc(a.name)}</div>${studentAssignmentCard(c, a, U.id, `<a class="lk" onclick="${crsGo(c, "cls")}">${esc(c.name)}</a>`)}`;
};
const _gr12202 = PG.gr;
PG.gr = function() {
  const sid = U.id, c = C();
  if (!(sel && c && mine().includes(c))) return _gr12202();
  const back = "sel=null;CTB='gr';R()", session = studentGradeTerm(c), term = `<span>Term ${esc(session)} <small class="mt">(${esc(PD[session] || "")})</small></span>`;
  let body;
  if (CTB == "cur") {
    const list = courseAssignments(c, sid, session);
    body = `<div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad">${term}</div>${list.map((a) => {
      const v = (c.sc[sid] || {})[a.id] || "", mu = +am(a);
      return `<div class="grow" onclick="goA('${c.id}','${a.id}')"><span class="ic0">${aic()}</span><div class="nm0"><div class="nm">${esc(a.name)}</div>${mu !== 1 && mu !== 0 ? `<div class="sub">Multiplier: ${mu}</div>` : ""}</div><div class="du">Due: ${fd(a.due)}</div><div class="cm0">${esc(kof(c, a).name)}</div><div class="fl0">${flagsH(v)}</div><div class="sc">${esc(sOut(a, v))}</div><span class="cv">${chv()}</span></div>`;
    }).join("") || '<div class="ne">No assignments yet.</div>'}</div>`;
  } else if (CTB == "cls") {
    const read = RDS(sid), ann = MSGS().filter((x) => {
      var _a;
      return ((_a = messageClassIds(x)) == null ? void 0 : _a.includes(c.id)) && !read["x:" + x.id] && (x.to == "all" || (x.to || []).includes(sid));
    }).sort((x, y) => y.t - x.t);
    body = `<div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="bh">Class Information</div>${[["Teacher", tchr()], ["Period", c.per], ["Room", c.room || "—"], ["Time", c.time || "—"], ["Type", c.type || "Core"], ["Term", session + " (" + (PD[session] || "") + ")"]].map((r) => `<div class="kvr"><span>${r[0]}</span><span>${esc(r[1])}</span></div>`).join("")}</div>
<div class="box icb"><div class="bh">Class Messages</div>${ann.map((n) => `<div class="ann"><h3>${esc(n.subject)}</h3><div class="sub">${fdR(n.t)} · ${esc(n.from || "")}</div><div style="padding:6px 0 0">${mdh(n.body)}</div></div>`).join("") || '<div class="ne">No messages for this class.</div>'}</div>`;
  } else body = `<div class="sch0">${syLab()} ${SCHOOL}</div>${courseGradesPanel(c, sid, "openMd", session)}`;
  return crsHdr(c, CTB, back) + body;
};
const _tad12202 = PG.tad;
PG.tad = function() {
  const c = TAD && clsOf(TAD.cid), a = c && c.as.find((x) => x.id == TAD.aid);
  if (!a) return _tad12202();
  const ss = stu(c), vs = ss.map((s) => dv(c, s.id, a.id)), sc = vs.filter((v) => String(v).trim()).length, mi = vs.map(P).filter((q) => q.f.includes("M")).length, avg = clsAvg(c, a), m = +am(a);
  const g = `<div class="gg2">${kv2("Scored:", sc + "/" + ss.length)}${kv2("Total Points:", ptsTxt(a))}${m !== 1 ? kv2("Multiplier:", m) : ""}${kv2("Average Score:", avg == null ? "Not scored yet" : avg, "r2")}${kv2("Missing:", mi)}${a.draft ? kv2("Status:", "Draft") : ""}${a.portal === false ? kv2("Portal:", "Hidden") : ""}</div>`;
  const h = _tad12202(), i = h.indexOf('<div class="gg2">');
  if (i < 0) return h;
  let j = i, d = 0;
  const re = /<\/?div\b/g;
  re.lastIndex = i;
  let mt;
  while (mt = re.exec(h)) {
    d += mt[0] == "<div" ? 1 : -1;
    if (!d) {
      j = h.indexOf(">", mt.index) + 1;
      break;
    }
  }
  return h.slice(0, i) + g + h.slice(j);
};
const RK = "gw-route-1.22", rnum = (x) => {
  let h = 2166136261;
  for (const ch of String(x || "")) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return String(1e5 + (h >>> 0) % 9e5);
};
const b64u = (s) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), ub64 = (s) => atob(s.replace(/-/g, "+").replace(/_/g, "/"));
function rEnc(o) {
  const j = unescape(encodeURIComponent(JSON.stringify(o)));
  let x = "";
  for (let i = 0; i < j.length; i++) x += String.fromCharCode(j.charCodeAt(i) ^ RK.charCodeAt(i % RK.length) ^ i * 31 & 255);
  return b64u(String.fromCharCode(...Array.from({ length: 6 }, () => Math.random() * 256 | 0)) + x);
}
function rDec(t) {
  try {
    const r = ub64(t).slice(6);
    let j = "";
    for (let i = 0; i < r.length; i++) j += String.fromCharCode(r.charCodeAt(i) ^ RK.charCodeAt(i % RK.length) ^ i * 31 & 255);
    return JSON.parse(decodeURIComponent(escape(j)));
  } catch (e) {
    return null;
  }
}
const RPATH = {
  td: "student/home",
  cal: "student/calendar",
  as: "student/assignment-list",
  gr: "student/grades",
  gu: "student/gradebook-updates",
  at: "student/attendance",
  sch: "student/schedule",
  doc: "student/documents",
  msg: "student/message-center",
  more: "student/more",
  cl: "student/classes",
  asd: "student/classroom/curriculum/resource",
  cc: "instruction/teaching-center",
  cls: "instruction/classes",
  gb: "instruction/grade-book",
  asg: "instruction/assignments",
  att: "instruction/attendance",
  ro: "instruction/roster",
  rep: "instruction/progress-reports",
  tmg: "instruction/messages",
  sis: "instruction/sis-sync",
  set: "instruction/class-settings",
  tad: "instruction/curriculum/resource"
};
let RLAST = "", RPEND = null, RSKIP = false;
function rState() {
  return { r: U.role, p: pg, s: sel ? 1 : 0, c: cid || null, ct: CTB, a: pg == "asd" && AD ? [AD.cid, AD.aid, AD.back] : pg == "tad" && TAD ? [TAD.cid, TAD.aid, TAD.back] : null, v: PREV ? 1 : 0 };
}
function rUrl(o) {
  let path = RPATH[o.p] || (o.r == "t" ? "instruction/" : "student/") + o.p;
  if (o.p == "gr" && o.s) path = "student/classroom/" + ({ cls: "home", cur: "curriculum", gr: "grades" }[o.ct] || "grades");
  const a = o.a;
  if (a) path += "/" + rnum(a[1]) + "/view";
  return `#/campus/nav-wrapper/${path}?selectedTermID=${rnum(D.cur)}&selectedTaskID=${rnum(T)}${o.c ? "&classroomSectionID=" + rnum(o.c) : ""}&appName=gradewell&k=${rEnc(o)}`;
}
function rApply(o) {
  if (!o || !U || o.r != U.role || !PG[o.p]) return false;
  pg = o.p;
  sel = o.s ? 1 : null;
  if (o.c && D.classes.some((c) => c.id == o.c)) cid = o.c;
  CTB = o.ct || "gr";
  if (o.a && o.p == "asd") AD = { cid: o.a[0], aid: o.a[1], back: o.a[2] || "gr", bs: 1 };
  if (o.a && o.p == "tad") TAD = { cid: o.a[0], aid: o.a[1], back: o.a[2] || "asg" };
  return true;
}
const rFromHash = () => {
  const m = location.hash.match(/[?&]k=([A-Za-z0-9_-]+)/);
  return m ? rDec(m[1]) : null;
};
RPEND = rFromHash();
const _R12202r = R;
R = function() {
  if (U && RPEND) {
    const o = RPEND;
    RPEND = null;
    rApply(o);
  }
  _R12202r();
  if (!U || RSKIP) return;
  const st = rState(), key = JSON.stringify(st);
  if (key === RLAST) return;
  const prevPg = RLAST && JSON.parse(RLAST);
  RLAST = key;
  const url = rUrl(st);
  try {
    if (prevPg && (prevPg.p !== st.p || prevPg.s !== st.s || prevPg.ct !== st.ct || JSON.stringify(prevPg.a) !== JSON.stringify(st.a))) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  } catch (e) {
  }
};
addEventListener("popstate", () => {
  const o = rFromHash();
  if (o && rApply(o)) {
    RLAST = JSON.stringify(rState());
    RSKIP = true;
    try {
      md();
      closeDr();
      hddHide();
    } catch (e) {
    }
    R();
    RSKIP = false;
  }
});
const pendN = () => {
  try {
    return draftCount();
  } catch (e) {
    return 0;
  }
};
function saveAsk() {
  const n = pendN();
  if (!n && !dirty) {
    commit();
    return;
  }
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic("doc", 22, "#fff")}</span><div><h2>Save changes?</h2><span class="mt">${n ? n + " draft grade" + (n > 1 ? "s" : "") : "Unsaved changes"}</span></div></div><p>${n ? "Draft grades (yellow) will be saved to the gradebook. Students will see the new scores and get notified." : "Your changes will be saved to your account."}</p><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md()">Keep editing</button><button class="btn" onclick="md();commit()">Save${n ? " " + n + " grade" + (n > 1 ? "s" : "") : ""}</button></div></div></div>`;
}
const _R12211 = R;
R = function() {
  if (D && (!D.as || D.as == "draft" && D.asv !== 2)) {
    D.as = "off";
    D.asv = 2;
  }
  _R12211();
  document.querySelectorAll('[onclick="commit()"]').forEach((e) => e.setAttribute("onclick", "saveAsk()"));
};
addEventListener("beforeunload", (e) => {
  if (U && (pendN() || dirty)) {
    e.preventDefault();
    e.returnValue = "You have unsaved draft grades. Leave without saving?";
    return e.returnValue;
  }
});
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == "s" && U && U.role == "t") {
    e.preventDefault();
    saveAsk();
  }
});
const _ss12211 = setSc;
setSc = function() {
  const r = _ss12211.apply(this, arguments);
  const n = pendN();
  document.querySelectorAll("main button").forEach((b) => {
    if (/^Drafts \(\d+\)$/.test(b.textContent.trim())) b.textContent = "Drafts (" + n + ")";
  });
  return r;
};
let NDIRTY = false;
const _sv12212 = save;
save = function() {
  NDIRTY = true;
  return _sv12212.apply(this, arguments);
};
const _cm12212 = commit;
commit = function() {
  NDIRTY = false;
  return _cm12212.apply(this, arguments);
};
const canon = (v) => {
  const s = String(v == null ? "" : v).trim();
  if (!s) return "";
  const q = P(s);
  return [q.lv || "", q.n == null ? "" : +q.n, q.f.join("")].join("|");
};
const _wv12212 = wv;
wv = function(c, sid, aid, v) {
  const saved = (c.sc[sid] || {})[aid] || "", was = dirty;
  if (canon(v) === canon(saved)) {
    v = saved;
    _wv12212(c, sid, aid, v);
    if (!pendN() && !NDIRTY) dirty = false;
    const t = $("#sv");
    if (t) t.innerHTML = svh();
    return;
  }
  return _wv12212.apply(this, arguments);
};
function revertCell(sid, aid) {
  const c = C();
  if (!c || !c.dr || !c.dr[sid] || c.dr[sid][aid] === void 0) return pop("This grade is not a draft");
  delete c.dr[sid][aid];
  if (!pendN() && !NDIRTY) dirty = false;
  R();
  pop("Reverted to the saved grade");
}
function discardDrafts() {
  D.classes.forEach((c) => {
    delete c.dr;
  });
  if (!NDIRTY) dirty = false;
  md();
  R();
  pop("Drafts discarded");
}
saveAsk = /* @__PURE__ */ (function(f) {
  return function() {
    f();
    const n = pendN(), b = document.querySelector("#md .ebtn");
    if (n && b) b.insertAdjacentHTML("afterbegin", `<button class="btn r" style="margin-right:auto" onclick="cfm('Discard all ` + n + " draft grade" + (n > 1 ? "s" : "") + ` and go back to the saved grades?','discardDrafts()')">Discard drafts</button>`);
  };
})(saveAsk);
document.addEventListener("contextmenu", (e) => {
  const inp = e.target.closest && e.target.closest("td.c0 input");
  if (!inp) return;
  setTimeout(() => {
    const cx = $("#cx"), m = parseOn(inp), c = C();
    if (!cx || !m || !c || !c.dr || !c.dr[m.sid] || c.dr[m.sid][m.aid] === void 0 || cx.querySelector(".rvt")) return;
    cx.insertAdjacentHTML("afterbegin", `<div class="rvt" onclick="ctHide();revertCell('${m.sid}','${m.aid}')">Revert to saved (${esc((c.sc[m.sid] || {})[m.aid] || "blank")})</div><div class="sep"></div>`);
  }, 0);
});
const hidX = (c, aid, sid) => !!c && P((c.sc[sid] || {})[aid]).f.includes("X");
const _sA12221 = sAsg;
sAsg = function(sid) {
  return _sA12221(sid).filter((r) => !r.q.f.includes("X"));
};
const _nf12221 = notifFor;
notifFor = function(sid) {
  return _nf12221(sid).filter((n) => !(n.aid && n.cid && hidX(clsOf(n.cid), n.aid, sid)));
};
const isDrop = (c, sid) => !!(c && c.drop && c.drop[sid]);
function withActive(fn) {
  const saved = [];
  D.classes.forEach((c) => {
    if (c.drop && Object.keys(c.drop).length) {
      saved.push([c, c.stu]);
      c.stu = c.stu.filter((id) => !c.drop[id]);
    }
  });
  try {
    return fn();
  } finally {
    saved.forEach(([c, s]) => {
      const add = c.stu.filter((id) => !s.includes(id));
      c.stu = s.filter((id) => c.stu.includes(id) || c.drop[id]).concat(add);
    });
  }
}
const wAct = (f) => function() {
  return withActive(() => f.apply(this, arguments));
};
["att", "cc", "cls", "tmg", "tad", "asg", "set"].forEach((k) => {
  if (PG[k]) PG[k] = wAct(PG[k]);
});
notes = wAct(notes);
fgOpen = wAct(fgOpen);
fgDraw = wAct(fgDraw);
fgSave = wAct(fgSave);
setAll = wAct(setAll);
seatAuto = wAct(seatAuto);
mgSend = wAct(mgSend);
const _gw12301 = gwWarn;
gwWarn = function() {
  const r = _gw12301.apply(this, arguments), e = document.getElementById("gwwarn");
  if (e) e.classList.remove("err");
  return r;
};
function roadblock(msg) {
  gwWarn("<b>Sorry, can’t do that.</b> " + esc(msg), 5e3);
  const e = document.getElementById("gwwarn");
  if (e) e.classList.add("err");
}
function scoreCheck(v, a) {
  v = String(v || "").trim();
  if (!v) return {};
  if (/[^A-Za-z0-9.+\- ]/.test(v)) return { e: "Only numbers, letters and flags can go in a score." };
  if (/(^|[^A-Za-z])-\s*\d/.test(v)) return { e: "Scores cannot be negative." };
  if ((v.match(/\d+(\.\d+)?/g) || []).length > 1) return { e: "Enter one number per score." };
  const q = P(v);
  if (q.lv && q.lv.replace(/[+-]/g, "").length > 3) return { e: "“" + q.lv + "” is not a score or a flag. Flags are T, L, I, M, Ch, X and D." };
  if (q.n != null && q.n > 9999) return { e: "That score is too large." };
  const w = [];
  if (q.n != null && +a.pts > 0 && q.n > +a.pts) w.push("Higher than the " + a.pts + " total points (counts as extra credit).");
  if (q.n != null && !(+a.pts > 0)) w.push("This assignment has no total points set.");
  if (q.lv && q.n != null) w.push("Has both a number and letters.");
  return { w: w.join(" ") };
}
function markCell(td, k, msg) {
  if (!td || !td.classList) return;
  td.classList.toggle("cerr", k == "e");
  td.classList.toggle("cwarn", k == "w");
  td.title = msg || "";
}
const _ss12301 = setSc;
setSc = function(aid, sid, el) {
  const c = C(), a = c && c.as.find((x) => x.id == aid), td = el && el.parentNode;
  if (isDrop(c, sid)) {
    el.value = dv(c, sid, aid);
    const s = D.st.find((x) => x.id == sid);
    roadblock((s ? s.name : "This student") + " was dropped from this class on " + fd(c.drop[sid].d) + ". Their grades are locked.");
    markCell(td, "e", "Dropped student: grades are locked");
    return;
  }
  const r = a ? scoreCheck(el.value, a) : {};
  if (r.e) {
    el.value = dv(c, sid, aid);
    roadblock(r.e);
    markCell(td, "e", r.e);
    return;
  }
  const out2 = _ss12301.apply(this, arguments);
  markCell(td, r.w ? "w" : "", r.w);
  return out2;
};
askUn = function(id) {
  PU = id;
  const s = D.st.find((x) => x.id == id), c = C();
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic("group", 22, "#fff")}</span><div><h2>Drop ${esc(s ? s.name : "student")}?</h2><span class="mt">${esc(c.per)} – ${esc(c.name)}</span></div></div><p>They become a <b>former student</b>: existing grades stay but are locked, blank cells are marked, and they see this course as <b>DROPPED</b> with its old grades.</p><label class="cf"><span>Reason (optional)</span><input id="dr_r" maxlength="80" placeholder="e.g. Schedule change"></label><div class="ebtn" style="justify-content:flex-end;margin-top:14px"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" onclick="md();unGo()">Remove completely</button><button class="btn" onclick="dropGo()">Drop student</button></div></div></div>`;
  setTimeout(() => {
    const e = $("#dr_r");
    if (e) e.focus();
  }, 50);
};
function dropGo() {
  const c = C(), r = (($("#dr_r") || {}).value || "").trim();
  if (!c || !PU) return;
  c.drop = c.drop || {};
  c.drop[PU] = { d: today, r };
  PU = null;
  md();
  save();
  R();
  pop("Student dropped and marked as a former student");
}
function reEnroll(sid) {
  const c = C();
  if (c && c.drop) {
    delete c.drop[sid];
    save();
    R();
    pop("Student re-enrolled");
  }
}
function askRm(sid) {
  PU = sid;
  cfm("Remove this former student from the class completely? Their grades here will be hidden.", "unGo()");
}
askUnAll = function() {
  const c = C(), n = c.stu.filter((id) => !isDrop(c, id)).length;
  if (!n) return pop("No active students in this class");
  cfm("Drop all <b>" + n + "</b> student" + (n > 1 ? "s" : "") + " from <b>" + esc(c.name) + "</b>? They become former students with their grades locked.", "unAllGo()");
};
unAllGo = function() {
  const c = C();
  c.drop = c.drop || {};
  c.stu.forEach((id) => {
    if (!c.drop[id]) c.drop[id] = { d: today, r: "All students removed" };
  });
  save();
  R();
  pop("All students dropped");
};
const _ro12301 = PG.ro;
PG.ro = function() {
  const c = C(), h = withActive(_ro12301);
  if (!c || !c.drop) return h;
  const fs = c.stu.filter((id) => c.drop[id]).map((id) => D.st.find((s) => s.id == id)).filter(Boolean);
  if (!fs.length) return h;
  return h + `<div class="box" style="margin-top:16px"><div class="bh">Former students <span class="cnt">${fs.length}</span></div><div class="ov2"><table class="al"><thead><tr><th>Student</th><th>Dropped</th><th>Reason</th><th>Grade</th><th></th></tr></thead><tbody>${fs.map((s) => {
    const g = calc(c, s.id).pct;
    return `<tr><td>${esc(s.name)} <span class="fch f-DR">Dropped</span></td><td>${fd(c.drop[s.id].d)}</td><td>${esc(c.drop[s.id].r || "—")}</td><td>${g == null ? "—" : Math.round(g) + "%"}</td><td><button class="btn s sm" onclick="reEnroll('${s.id}')">Re-enroll</button> <button class="btn r sm" onclick="askRm('${s.id}')">Remove completely</button></td></tr>`;
  }).join("")}</tbody></table></div></div>`;
};
function gbLock() {
  const c = C();
  if (!c || !c.drop) return;
  const done = /* @__PURE__ */ new Set();
  document.querySelectorAll("td.c0 input").forEach((inp) => {
    const m = parseOn(inp);
    if (!m || !isDrop(c, m.sid)) return;
    inp.readOnly = true;
    inp.tabIndex = -1;
    const td = inp.parentNode;
    td.classList.add("dlock");
    if (!String(dv(c, m.sid, m.aid)).trim()) td.classList.add("dblank");
    const tr = td.closest("tr");
    if (tr && !done.has(tr)) {
      done.add(tr);
      tr.classList.add("drow");
      const f = tr.querySelector("td");
      if (f && !f.querySelector(".dtag")) {
        const d = c.drop[m.sid];
        f.insertAdjacentHTML("beforeend", `<div class="dtag" title="${esc(d.r || "")}">DROPPED: ${fd(d.d)}${d.r ? " · " + esc(d.r) : ""}</div>`);
      }
    }
  });
}
const _sA12301 = sAsg;
sAsg = function(sid) {
  return _sA12301(sid).filter((r) => !isDrop(r.c, sid));
};
const _gc12301 = gcard2;
gcard2 = function(c, sid) {
  const h = _gc12301(c, sid);
  if (!isDrop(c, sid)) return h;
  return h.replace('<span class="pm">', `<span class="dpill">Dropped: ${fd(c.drop[sid].d)}</span><span class="pm">`);
};
const _R12301 = R;
R = function() {
  if (U && U.role == "s" && !["gr", "asd", "doc"].includes(pg)) {
    withActive(() => _R12301());
  } else _R12301();
  if (U && U.role == "t" && pg == "gb") gbLock();
  if (U && U.role == "s" && pg == "gr" && sel) {
    const c = C();
    if (isDrop(c, U.id)) {
      const t = document.querySelector(".ctabs");
      if (t && !document.querySelector(".dban")) t.insertAdjacentHTML("afterend", `<div class="nb4 dban">You were dropped from this course on ${fd(c.drop[U.id].d)}${c.drop[U.id].r ? " (" + esc(c.drop[U.id].r) + ")" : ""}. Your grades are kept here for your records.</div>`);
    }
  }
};
function trData(sid) {
  const yrs = {}, add = (y, r) => (yrs[y] = yrs[y] || []).push(r);
  D.classes.filter((c) => c.stu.includes(sid)).forEach((c) => {
    const t = {};
    per().forEach((p) => {
      const v = ((c.post || {})[p[0]] || {})[sid];
      if (v != null) t[p[0]] = Math.round(v);
    });
    let f = null;
    try {
      f = finalAvg(c, sid);
    } catch (e) {
    }
    add(syLab(), { course: c.name, per: c.per, teacher: tchr(), terms: t, final: f == null ? null : Math.round(f), drop: isDrop(c, sid) ? c.drop[sid].d : null, cur: 1 });
  });
  ((D.tr || {})[sid] || []).forEach((r) => add(r.y, r));
  return Object.keys(yrs).sort().reverse().map((y) => ({ y, rows: yrs[y] }));
}
const _doc12301 = docOpen;
docOpen = function(k) {
  if (k != "TR") return _doc12301(k);
  const sid = U.id, s = D.st.find((x) => x.id == sid) || {}, Y = trData(sid);
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc amd" id="prt" style="max-width:860px"><div class="amh"><div><div class="mt">${SCHOOL} · Unofficial Transcript</div><h2>${esc(s.name || "")}</h2><div class="mt">Generated ${fd(today)} · Simulation document, not an official record</div></div><button class="xb" onclick="md()" aria-label="Close">✕</button></div><div style="padding:14px 20px">
${Y.map((g) => {
    const codes = [];
    g.rows.forEach((r) => Object.keys(r.terms || {}).forEach((k2) => {
      if (!codes.includes(k2)) codes.push(k2);
    }));
    return `<h3 style="margin:8px 0">School Year ${esc(g.y)}${g.rows.some((r) => r.cur) ? ' <span class="mt">(in progress)</span>' : ""}</h3><div class="ov2"><table class="al"><thead><tr><th>Course</th><th>Period</th><th>Teacher</th>${codes.map((k2) => `<th>${esc(k2)}</th>`).join("")}<th>Final</th></tr></thead><tbody>${g.rows.map((r) => `<tr><td>${esc(r.course)}${r.drop ? ` <span class="fch f-DR">Dropped ${fd(r.drop)}</span>` : ""}</td><td>${esc(r.per || "")}</td><td>${esc(r.teacher || "")}</td>${codes.map((k2) => `<td>${r.terms && r.terms[k2] != null ? "<b>" + r.terms[k2] + "</b>" : ""}</td>`).join("")}<td>${r.final == null ? "" : r.cur ? r.final + '<br><small class="mt">In-progress</small>' : "<b>" + r.final + "</b>"}</td></tr>`).join("")}</tbody></table></div>`;
  }).join("") || '<div class="ne">No courses yet.</div>'}
</div><div class="mf"><button class="btn" onclick="docPrint()">Print</button><button class="btn s" onclick="md()">Close</button></div></div></div>`;
};
function eoyOpen() {
  if (pendN()) return roadblock("Save or discard your draft grades first.");
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this)md()"><div class="mc dsc"><div class="dsh2"><span class="gci">${ic("school", 22, "#fff")}</span><div><h2>End school year ${syLab()}?</h2><span class="mt">${D.classes.length} classes</span></div></div><p>Every student's posted term grades (each quarter, trimester, semester or progress period) and final average are saved to their <b>transcript</b> under ${syLab()}. Then last year's assignments, scores, attendance and rosters are cleared.</p>
<label class="ck"><input type="radio" name="eoy" id="eoy_k" checked> Keep my classes as empty copies for the new year</label><label class="ck"><input type="radio" name="eoy"> Remove last year's classes completely</label><label class="ck"><input type="checkbox" id="eoy_ok" onchange="$('#eoy_go').disabled=!this.checked"> I understand this cannot be undone.</label><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md()">Cancel</button><button class="btn r" id="eoy_go" disabled onclick="eoyGo()">End school year</button></div></div></div>`;
}
function eoyGo() {
  const keep = $("#eoy_k").checked, y = syLab();
  D.tr = D.tr || {};
  let n = 0;
  D.classes.forEach((c) => c.stu.forEach((sid) => {
    const t = {};
    per().forEach((p) => {
      const v = ((c.post || {})[p[0]] || {})[sid];
      if (v != null) t[p[0]] = Math.round(v);
    });
    let f = null;
    try {
      f = finalAvg(c, sid);
    } catch (e) {
    }
    (D.tr[sid] = D.tr[sid] || []).push({ y, course: c.name, per: c.per, teacher: tchr(), terms: t, final: f == null ? null : Math.round(f), drop: isDrop(c, sid) ? c.drop[sid].d : null });
    n++;
  }));
  if (keep) D.classes.forEach((c) => {
    c.as = [];
    c.sc = {};
    c.cm2 = {};
    c.post = {};
    delete c.dr;
    c.drop = {};
    c.stu = [];
    if (c.seat) c.seat.m = {};
  });
  else {
    D.classes = [];
    cid = null;
  }
  D.att = {};
  D.upd = [];
  D.closed = {};
  md();
  save();
  commit();
  pop(n + " transcript entr" + (n == 1 ? "y" : "ies") + " saved for " + y);
}
const _set12301 = PG.set;
PG.set = function() {
  return _set12301() + `<div class="box" style="margin-top:16px"><div class="bh">${ic("school", 18, "#1d5fd6")} End of school year</div><div class="pad2"><p>At the end of the year, save every student's term grades and final averages to their transcript, then start fresh. Students keep last year's grades on their Unofficial Transcript (Documents).</p><button class="btn r" onclick="eoyOpen()">End school year…</button></div></div>`;
};
document.addEventListener("mousedown", (e) => {
  const td = e.target.closest && e.target.closest("td.c0.dlock");
  if (!td) return;
  const inp = td.querySelector("input"), m = inp && parseOn(inp), c = C();
  if (m && isDrop(c, m.sid)) {
    e.preventDefault();
    const s = D.st.find((x) => x.id == m.sid);
    roadblock((s ? s.name : "This student") + " was dropped on " + fd(c.drop[m.sid].d) + ". Grades for former students are locked. Re-enroll them on the Roster to change grades.");
  }
}, true);
function projRow(c, sid) {
  if (!c) return;
  const d = (c.dr || {})[sid] || {}, has = Object.keys(d).length > 0, cp = has ? Object.assign({}, c, { sc: Object.assign({}, c.sc, { [sid]: Object.assign({}, c.sc[sid] || {}, d) }) }) : c;
  try {
    rowU(cp, sid, calc(cp, sid));
  } catch (e) {
  }
  ["p", "l", "t", "u"].concat(c.cats.map((k) => "k" + k.id + "_")).forEach((i) => {
    const e = document.getElementById(i + sid);
    if (e) e.classList.toggle("proj", has);
  });
}
const _ss12302 = setSc;
setSc = function(aid, sid) {
  const r = _ss12302.apply(this, arguments);
  if (pg == "gb") projRow(C(), sid);
  return r;
};
const _wv12303 = wv;
wv = function(c, sid, aid, v) {
  return _wv12303.call(this, c, sid, aid, String(v == null ? "" : v).toUpperCase());
};
Object.assign(IP, {
  list: "M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z",
  dash: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  table: "M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z",
  howreg: "M9 17l3-2.94c-.39-.04-.68-.06-1-.06-2.67 0-8 1.34-8 4v2h9l-3-3zm2-5c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm4.47 8.5L12 17l1.4-1.41 2.07 2.08 5.13-5.17 1.4 1.41-6.53 6.59z",
  assess: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z",
  gear: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"
});
Object.assign(NI, { cc: "dash", cls: "school", gb: "table", asg: "list", att: "howreg", ro: "group", rep: "assess", tmg: "mail", sis: "sync", set: "gear", td: "home", cal: "cal", as: "list", gr: "assess", gu: "trend", at: "howreg", sch: "clock", doc: "doc", msg: "mail", more: "apps", cl: "school" });
openS = function(sid) {
  const c = C(), s = D.st.find((x) => x.id == sid);
  if (!c || !s) return;
  const term = gradeTerm(), at = aCount(c, sid), dp = isDrop(c, sid);
  const current = courseGradeRows(c, sid, term).find((r) => r.current);
  dr(`<div class="svh"><div class="av2" style="width:48px;height:48px;font-size:17px">${esc(ini(s.name))}</div><div style="flex:1"><h3>${esc(s.name)}</h3><div class="mt">Student view · ${esc(c.per)} – ${esc(c.name)}${dp ? ' · <span class="dtag">DROPPED</span>' : ""}</div></div><button class="xb" onclick="closeDr()" aria-label="Close student view">✕</button></div>
<div class="svg"><div><span>Current grade</span><b>${current && current.value != null ? gNum(current.value) : "—"}</b>${current && current.value != null && !current.submitted ? "<small>In progress</small>" : ""}</div><div><span>Absences</span><b>${at[0]}</b></div><div><span>Tardies</span><b>${at[1]}</b></div></div>
<div class="bar" style="margin:0 16px 12px"><button class="btn" onclick="viewClassGrades('${c.id}','${sid}','${esc(term)}')">Open full student view</button><button class="btn s" onclick="closeDr();pg='ro';R()">Roster</button></div>
<div class="sv-grades">${courseGradesPanel(c, sid, "svA", term)}</div>`);
  $("#dr").classList.add("sv");
};
function viewClassGrades(classId, sid, term) {
  viewAs(sid);
  if (!PREV) return;
  VSEM = term;
  cid = classId;
  sel = 1;
  CTB = "gr";
  pg = "gr";
  R();
}
const _dr12311 = dr;
dr = function(h) {
  $("#dr").classList.remove("sv");
  _dr12311(h);
};
const _cd12311 = closeDr;
closeDr = function() {
  _cd12311();
  $("#dr").classList.remove("sv");
};
NTT.district = ["District Announcement", "#163fa3"];
function dr2(h, label) {
  let e = $("#dr2");
  if (!e) {
    e = document.createElement("div");
    e.id = "dr2";
    e.setAttribute("role", "dialog");
    document.body.appendChild(e);
  }
  const d = $("#dr"), w = d && d.classList.contains("open") && innerWidth > d.offsetWidth + 420 ? d.offsetWidth : 0;
  e.style.right = w + "px";
  e.innerHTML = h;
  if (label) e.setAttribute("aria-label", label);
  else e.removeAttribute("aria-label");
  requestAnimationFrame(() => e.classList.add("open"));
  $("#bk").classList.add("open");
}
function dr2X() {
  const e = $("#dr2");
  if (e) {
    e.classList.remove("open");
    e.style.right = "0px";
  }
  if (!$("#dr").classList.contains("open")) $("#bk").classList.remove("open");
}
const _cd12321 = closeDr;
closeDr = function() {
  dr2X();
  _cd12321();
};
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") dr2X();
});
let SVS = null;
const _oS12321 = openS;
openS = function(sid) {
  SVS = sid;
  _oS12321(sid);
};
function svA(aid) {
  studentAssignmentDrawer(aid, SVS, true);
}
function studentAssignmentDrawer(aid, sid, actions) {
  var _a;
  const c = C(), a = c && c.as.find((x) => x.id == aid), student = D.st.find((s) => s.id == sid);
  if (!student || !c || !c.stu.includes(sid) || !studentAssignmentVisible(c, a, sid)) return;
  const canScore = actions && !closed() && !lockOf(c, semOfA(a)) && !rsOn(c) && !isDrop(c, sid);
  const score = canScore ? `<button class="btn" onclick="dr2X();fgOpen('${sid}','${a.id}')">Score</button>` : "";
  const link = actions ? `<button class="btn s" onclick="closeDr();openT('${a.id}')">Open assignment page</button>` : "";
  dr2(`<div class="svh"><span class="aic">${ic("list", 16, "#3f74d6")}</span><div style="flex:1"><h3>${esc(a.name)}</h3><div class="mt">${esc(student.name)} · ${esc(c.name)}</div></div><button class="xb" onclick="dr2X()" aria-label="Close">✕</button></div><div class="gb-drawer-body">${studentAssignmentCard(c, a, sid)}${actions ? `<div class="bar">${score}${link}</div>` : ""}</div>`, "Assignment details");
  const drawer = $("#dr2");
  drawer.scrollTop = 0;
  (_a = drawer.querySelector(".xb")) == null ? void 0 : _a.focus({ preventScroll: true });
}
const isMsg = (n) => !!n.msg, isDist = (n) => n.msg && n.type == "district";
function msgUnread(sid) {
  const r = RDS(sid);
  return notifFor(sid).filter((n) => n.msg && !r[n.id] && !r["x:" + n.id]).length;
}
function ntUnread(sid) {
  const r = RDS(sid);
  return notifFor(sid).filter((n) => !n.msg && !r[n.id]).length;
}
bellH = function() {
  if (!U) return "";
  if (U.role == "t") {
    const ns = notes();
    return `<div class="hh2">Messages</div><a class="hl" onclick="hddHide();pg='tmg';sel=null;R()">Messages</a><div class="hh2">Notifications</div><div class="nl">${ns.map((x) => `<div class="ni un"><span class="nd"></span><div class="f1">${x}<div class="mt">${fdS(Date.now())}</div></div></div>`).join("") || '<div class="ne">You are all caught up.</div>'}</div>`;
  }
  const r = RDS(U.id), all = notifFor(U.id).filter((n) => !n.msg), mu = msgUnread(U.id);
  return `<div class="hh2">Messages</div><a class="hl" onclick="hddHide();MCT='inb';pg='msg';sel=null;R()">Message Center${mu ? ` <span class="bd3">${mu > 9 ? "9+" : mu}</span>` : ""}</a><div class="hh2"><span>Notifications</span></div><div class="nl">${all.slice(0, 50).map((n) => `<div class="ni ${r[n.id] ? "" : "un"}" onclick="hddHide();ntView('${n.id}')"><span class="nd"></span><div class="f1"><a class="nt3">${esc(n.txt || n.title)}</a><div class="mt">${fdR(n.t)}</div></div></div>`).join("") || '<div class="ne">No notifications yet.</div>'}</div>`;
};
bell = function() {
  hddShow("bell", bellH());
  const d = $("#hdd");
  if (!d || d.style.display != "block" || !U || U.role != "s") return;
  const r = RDS(U.id);
  let ch = 0;
  notifFor(U.id).forEach((n) => {
    if (!n.msg && !r[n.id]) {
      r[n.id] = 1;
      ch++;
    }
  });
  if (ch && !PREV) save();
  badges();
};
function badges() {
  if (!U || U.role != "s") return;
  const n = ntUnread(U.id), m = msgUnread(U.id), b = document.querySelector('.hdr .hb[title="Notifications"]');
  if (b) {
    let e = b.querySelector(".bd");
    if (!n) {
      if (e) e.remove();
    } else {
      if (!e) {
        b.insertAdjacentHTML("beforeend", '<i class="bd"></i>');
        e = b.querySelector(".bd");
      }
      e.textContent = n > 9 ? "9+" : n;
    }
  }
  const l = [...document.querySelectorAll("nav a")].find((x) => (x.getAttribute("onclick") || "").includes("pg='msg'"));
  if (l) {
    let e = l.querySelector(".bd2");
    if (!m) {
      if (e) e.remove();
    } else {
      if (!e) {
        l.insertAdjacentHTML("beforeend", '<i class="bd2"></i>');
        e = l.querySelector(".bd2");
      }
      e.textContent = m > 9 ? "9+" : m;
    }
  }
}
MCT = "inb";
let MSEL = /* @__PURE__ */ new Set(), MSELKEY = "";
function mcRead(on) {
  const r = RDS(U.id);
  [...MSEL].forEach((id) => {
    if (on) r[id] = 1;
    else delete r[id];
  });
  MSEL.clear();
  if (!PREV) save();
  R();
}
function mcDelSel() {
  if (!MSEL.size) return pop("Select messages first");
  const r = RDS(U.id);
  MSEL.forEach((id) => r["x:" + id] = 1);
  MSEL.clear();
  if (!PREV) save();
  dr2X();
  R();
  pop("Deleted");
}
function mcOpen(id) {
  const n = notifFor(U.id).find((x) => x.id == id);
  if (!n) return;
  const r = RDS(U.id);
  if (!r[id]) {
    r[id] = 1;
    if (!PREV) save();
    R();
  }
  dr2(`<div class="svh"><span class="aic">${ic("mail", 16, "#3f74d6")}</span><div style="flex:1"><h3>${esc(n.title)}</h3><div class="mt">${isDist(n) ? "District Announcement · " : ""}${esc(messageClassLabel(messageClassIds(n)))}</div></div><button class="xb" onclick="dr2X()" aria-label="Close">✕</button></div><div class="mread"><div class="mhd"><div><span class="mt">From</span> ${esc(n.from || tchr())}</div><div><span class="mt">To</span> ${esc((D.st.find((x) => x.id == U.id) || {}).name || "")}</div><div><span class="mt">Sent</span> ${new Date(n.t).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</div><div>${ntTag(n.type)}</div></div><div class="mbody">${mdh(n.body)}</div><div class="bar"><button class="btn s" onclick="RDS(U.id)['${id}']=0;delete RDS(U.id)['${id}'];${PREV ? "" : "save();"}dr2X();R()">Mark unread</button><button class="btn r" onclick="MSEL=new Set(['${id}']);mcDelSel()">Delete</button><button class="btn s" onclick="dr2X()">Close</button></div></div>`);
}
PG.msg = function() {
  const sid = U.id, r = RDS(sid), all = notifFor(sid).filter((n) => n.msg && !r["x:" + n.id]), dist = all.filter(isDist), inb = all.filter((n) => !isDist(n));
  if (!["inb", "ann"].includes(MCT)) MCT = "inb";
  const key = sid + "|" + MCT;
  if (key !== MSELKEY) {
    MSELKEY = key;
    MSEL.clear();
  }
  const L2 = MCT == "ann" ? dist : inb, ui = (x) => x.filter((n) => !r[n.id]).length;
  const row = (n) => `<div class="mrow${r[n.id] ? "" : " un"}" onclick="mcOpen('${n.id}')"><input type="checkbox" ${MSEL.has(n.id) ? "checked" : ""} onclick="event.stopPropagation();this.checked?MSEL.add('${n.id}'):MSEL.delete('${n.id}')" aria-label="Select"><span class="nd"></span><div class="mfrom">${esc(n.from || tchr())}<div class="sub">${esc(messageClassLabel(messageClassIds(n)))}</div></div><div class="msub"><b>${esc(n.title)}</b> <span class="mt">– ${esc(mdPlain(n.body).slice(0, 90))}</span></div><div class="mdate">${fdR(n.t)}</div></div>`;
  return `<h2>Message Center</h2><div class="box icb">${tabs(MCT, [["inb", "Inbox" + (ui(inb) ? " (" + ui(inb) + ")" : "")], ["ann", "Announcements" + (ui(dist) ? " (" + ui(dist) + ")" : "")]], "MCT")}<div class="tbar pad"><button class="btn s sm" onclick="document.querySelectorAll('.mrow input').forEach(e=>e.checked=true);MSEL=new Set([${L2.map((n) => `'${n.id}'`).join(",")}])">Select all</button><button class="btn s sm" onclick="mcRead(true)">Mark read</button><button class="btn s sm" onclick="mcRead(false)">Mark unread</button><button class="btn r sm" onclick="mcDelSel()">Delete</button><span class="sp"></span><span class="mt">${L2.length} message${L2.length == 1 ? "" : "s"}</span></div>${L2.map(row).join("") || `<div class="ne">${MCT == "ann" ? "No district announcements." : "Your inbox is empty."}</div>`}</div>`;
};
const EXN = { E: "Excused", N: "Unexcused", U: "Unknown" };
function exOf(d, v) {
  if (!v || !["A", "T"].includes(v.s)) return null;
  if (v.ex == "E" || v.ex == "N") return v.ex;
  return d < today ? "N" : "U";
}
function setEx(sid, val, c = C()) {
  const k = c.id + "|" + dt;
  (D.att[k] = D.att[k] || {})[sid] = Object.assign(D.att[k][sid] || {}, { ex: val });
  save();
  R();
}
const _R12321 = R;
R = function() {
  _R12321();
  badges();
  if (U && U.role == "t" && pg == "att" && ATV != "seat") {
    const c = C(), d = D.att[c.id + "|" + dt] || {};
    document.querySelectorAll("main table.al tbody tr").forEach((tr) => {
      const b = tr.querySelector('button[onclick^="setAt("]');
      if (!b) return;
      const sid = (b.getAttribute("onclick").match(/setAt\('([^']+)'/) || [])[1], v = d[sid];
      const td = b.parentNode, x = exOf(dt, v), ci = tr.querySelector('input[onchange^="setAc("]');
      if (ci) ci.placeholder = "Reason / comment";
      if (!x) return;
      td.insertAdjacentHTML("beforeend", `<select data-cd="1" class="exsel ex-${x}" onchange="setEx('${sid}',this.value)" title="Excuse status"><option value="" ${!v.ex ? "selected" : ""}>${dt < today ? "Unexcused (auto)" : "Unknown"}</option><option value="E" ${v.ex == "E" ? "selected" : ""}>Excused</option><option value="N" ${v.ex == "N" ? "selected" : ""}>Unexcused</option></select>`);
    });
  }
};
const exPill = (s, x) => `<span class="fch ex-${x || "P"}">${s == "O" ? "Early Release" : ATN[s]}${x ? " · " + EXN[x] : ""}</span>`;
PG.at = function() {
  const sid = U.id, term = studentGradeTerm(), cls = studentClassesFor(term), dates = D.mode == "p4" ? semOf(term) : null, rows = [];
  Object.keys(D.att).forEach((k) => {
    const [ci, d] = k.split("|"), c = clsOf(ci), v = D.att[k][sid];
    if (c && cls.includes(c) && v && v.s && (!dates || dates.s <= d && d <= dates.e)) rows.push({ d, c, s: v.s, x: exOf(d, v), cm: v.c || "" });
  });
  rows.sort((a, b) => b.d.localeCompare(a.d));
  const n = (c, s, x) => rows.filter((r) => (!c || r.c == c) && r.s == s && (!x || r.x == x)).length, ev = rows.filter((r) => r.s != "P");
  const cell = (c, s) => {
    const t = n(c, s);
    if (!t || s == "O") return t;
    return `${t}<div class="exb">${["E", "N", "U"].filter((x) => n(c, s, x)).map((x) => `<i class="ex-${x}">${n(c, s, x)} ${EXN[x]}</i>`).join("")}</div>`;
  };
  return `<h2>Attendance</h2><div class="sch0">${syLab()} ${SCHOOL}</div><div class="box icb"><div class="tbar pad"><div class="segi"><button class="on">${esc(term)}</button></div><span class="sp"></span><span class="exk"><i class="ex-E"></i>Excused <i class="ex-N"></i>Unexcused <i class="ex-U"></i>Unknown</span></div><div class="pad2">Term ${esc(term)} <small class="mt">(${esc(PD[term] || "")})</small></div><div class="ov2"><table class="al"><thead><tr><th>COURSE</th><th>ABSENT</th><th>TARDY</th><th>EARLY RELEASE</th></tr></thead><tbody>${cls.map((c) => `<tr><td><a class="lk" onclick="cid='${c.id}';sel=1;CTB='gr';pg='gr';R()">${esc(c.name)}</a></td><td>${cell(c, "A")}</td><td>${cell(c, "T")}</td><td>${cell(c, "O")}</td></tr>`).join("")}<tr><td><b>Totals</b></td><td><b>${cell(0, "A")}</b></td><td><b>${cell(0, "T")}</b></td><td><b>${n(0, "O")}</b></td></tr></tbody></table></div></div>
<div class="box icb"><div class="bh">Absences, Tardies &amp; Early Releases</div>${ev.map((r) => `<div class="srow2"><div style="flex:1">${esc(r.c.name)}<div class="sub">${dLong(r.d)}${r.cm ? " · Reason: " + esc(r.cm) : ""}</div></div>${exPill(r.s, r.x)}</div>`).join("") || '<div class="ne">No absences or tardies.</div>'}</div>`;
};
function fdR(t) {
  const d = new Date(t), k = (x) => x.getFullYear() + "-" + x.getMonth() + "-" + x.getDate(), now = /* @__PURE__ */ new Date(), y = new Date(now);
  y.setDate(now.getDate() - 1);
  const tm2 = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return k(d) == k(now) ? "Today · " + tm2 : k(d) == k(y) ? "Yesterday · " + tm2 : fdS(t);
}
const _nf12322 = notifFor;
notifFor = function(sid) {
  const um = {};
  UPD().forEach((u) => um["u" + u.id] = u);
  return _nf12322(sid).filter((n) => {
    const u = um[n.id];
    return !(u && u.kind == "score" && P(u.v).f.includes("X"));
  });
};
let PRDK = "";
const _va12323 = viewAs;
viewAs = function(sid) {
  if (!U || U.role != "t") return;
  const c = C();
  VSEM = D.mode == "p4" && c ? classSem(c) : null;
  _va12323(sid);
  if (!PREV) return;
  D.rd = D.rd || {};
  PRD = D.rd[sid] = D.rd[sid] || {};
  PRDK = JSON.stringify(PRD);
  R();
};
const _R12323 = R;
R = function() {
  _R12323();
  if (!PREV) return;
  const k = JSON.stringify(PRD);
  if (k !== PRDK) {
    PRDK = k;
    save();
  }
  const b = document.querySelector("main .pv span");
  if (b && /not saved/.test(b.innerHTML)) b.innerHTML = b.innerHTML.replace("Read-state here is not saved.", "Read and deleted messages are saved for this student.");
};
function mdh(src) {
  const L2 = esc(String(src || "")).split("\n");
  let o = "", list = null;
  const close = () => {
    if (list) {
      o += "</" + list + ">";
      list = null;
    }
  };
  const inl = (s) => s.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/__([^_]+)__/g, "<u>$1</u>").replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>").replace(/~~([^~]+)~~/g, "<s>$1</s>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a class="lk" href="$2" target="_blank" rel="noopener">$1</a>').replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a class="lk" href="$2" target="_blank" rel="noopener">$2</a>');
  L2.forEach((l) => {
    let m;
    if (m = l.match(/^(#{1,3})\s+(.*)/)) {
      close();
      o += `<div class="mdh${m[1].length}">${inl(m[2])}</div>`;
    } else if (m = l.match(/^\s*[-*•]\s+(.*)/)) {
      if (list != "ul") {
        close();
        o += "<ul>";
        list = "ul";
      }
      o += "<li>" + inl(m[1]) + "</li>";
    } else if (m = l.match(/^\s*\d+[.)]\s+(.*)/)) {
      if (list != "ol") {
        close();
        o += "<ol>";
        list = "ol";
      }
      o += "<li>" + inl(m[1]) + "</li>";
    } else if (m = l.match(/^&gt;\s?(.*)/)) {
      close();
      o += "<blockquote>" + inl(m[1]) + "</blockquote>";
    } else if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) {
      close();
      o += "<hr>";
    } else if (!l.trim()) {
      close();
      o += '<div class="mdsp"></div>';
    } else {
      close();
      o += "<div>" + inl(l) + "</div>";
    }
  });
  close();
  return '<div class="mdx">' + o + "</div>";
}
const mdPlain = (s) => String(s || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^\s*(#{1,3}|>|[-*•]|\d+[.)])\s+/gm, "").replace(/[*_`~]/g, "").replace(/\s+/g, " ").trim();
const MDT = { Announcement: "# Big news\nHello everyone,\n\n**What:** \n**When:** \n\nThank you!", Reminder: "## Reminder\n- **Due:** \n- Bring: \n\nSee you in class.", Assignment: "## New assignment: \n**Due:** \n\n1. Read the instructions\n2. Complete the work\n3. Turn it in on time\n\n[Open the resource](https://)", Welcome: "# Welcome to class!\nI am excited to work with you this year.\n\n> Ask questions any time." };
function mdIns(b, a, ph) {
  const t = $("#mgta");
  if (!t) return;
  const s = t.selectionStart, e = t.selectionEnd, sel2 = t.value.slice(s, e) || ph || "";
  t.value = t.value.slice(0, s) + b + sel2 + (a || "") + t.value.slice(e);
  t.focus();
  t.setSelectionRange(s + b.length, s + b.length + sel2.length);
  t.dispatchEvent(new Event("input", { bubbles: true }));
}
function mdLine(pre) {
  const t = $("#mgta");
  if (!t) return;
  const s = t.selectionStart, ls = t.value.lastIndexOf("\n", s - 1) + 1;
  t.value = t.value.slice(0, ls) + pre + t.value.slice(ls);
  t.focus();
  t.setSelectionRange(s + pre.length, s + pre.length);
  t.dispatchEvent(new Event("input", { bubbles: true }));
}
function mdTpl(k) {
  const t = $("#mgta");
  if (!t) return;
  if (t.value.trim() && !confirm("Replace the message with the " + k + " template?")) return;
  t.value = MDT[k];
  t.dispatchEvent(new Event("input", { bubbles: true }));
}
function mgPrev() {
  const p = $("#mgpv");
  if (!p) return;
  const sub = (MG.subject || "").trim(), body = MG.body || "", nt = NTT[MG.type] || NTT.general;
  p.innerHTML = `<div class="mgph"><span class="tg" style="color:${nt[1]};border-color:${nt[1]}">${nt[0]}</span> <b>${esc(sub || "(No subject)")}</b><div class="mt">From ${esc(tchr())} · ${esc(messageClassLabel(mgClassIds()))}</div></div>${body.trim() ? mdh(body) : '<div class="mt">Your message preview appears here.</div>'}`;
  const c = $("#mgcc");
  if (c) c.textContent = body.length + " characters";
}
const _R12331 = R;
R = function() {
  _R12331();
  if (!U || U.role != "t" || pg != "tmg") return;
  const ta = document.querySelector('main textarea[oninput*="MG.body"]');
  if (!ta || ta.id == "mgta") return;
  ta.id = "mgta";
  ta.rows = 9;
  ta.placeholder = "Write your message. Markdown works: **bold**, *italic*, # Heading, - list, 1. list, > quote, [link](https://…)";
  ta.addEventListener("input", mgPrev);
  const sub = document.querySelector('main input[oninput*="MG.subject"]');
  if (sub) sub.addEventListener("input", mgPrev);
  const ty = document.querySelector('main select[onchange*="MG.type"]');
  if (ty) ty.addEventListener("change", mgPrev);
  const B = (t, h, a) => `<button type="button" class="mdb" title="${t}" onclick="${a}">${h}</button>`;
  ta.insertAdjacentHTML("beforebegin", `<div class="mdtb">${B("Bold", "<b>B</b>", "mdIns('**','**','bold text')")}${B("Italic", "<i>I</i>", "mdIns('*','*','italic text')")}${B("Underline", "<u>U</u>", "mdIns('__','__','underlined')")}${B("Strikethrough", "<s>S</s>", "mdIns('~~','~~','text')")}<span class="mdsep"></span>${B("Heading", "H1", "mdLine('# ')")}${B("Subheading", "H2", "mdLine('## ')")}${B("Bulleted list", "• List", "mdLine('- ')")}${B("Numbered list", "1. List", "mdLine('1. ')")}${B("Quote", "❝", "mdLine('> ')")}${B("Divider", "―", "mdIns('\\n---\\n','','')")}<span class="mdsep"></span>${B("Link", "Link", "mdIns('[','](https://)','link text')")}${B("Code", "&lt;/&gt;", "mdIns('`','`','code')")}<span class="sp"></span><select class="mdtpl" data-cd="1" onchange="if(this.value){mdTpl(this.value);this.value=''}"><option value="">Templates…</option>${Object.keys(MDT).map((k) => `<option>${k}</option>`).join("")}</select></div>`);
  ta.insertAdjacentHTML("afterend", `<div class="mdfoot"><span class="mt" id="mgcc"></span><span class="mt">Markdown supported</span></div><div class="mgpvw"><div class="mdpl">Preview · what students will see</div><div id="mgpv" class="mgpv"></div></div>`);
  mgPrev();
};
const MDK = [["b", 0, 0, "mdIns('**','**','bold text')", "Bold"], ["i", 0, 0, "mdIns('*','*','italic text')", "Italic"], ["u", 0, 0, "mdIns('__','__','underlined')", "Underline"], ["x", 1, 0, "mdIns('~~','~~','text')", "Strikethrough"], ["1", 0, 1, "mdLine('# ')", "Heading"], ["2", 0, 1, "mdLine('## ')", "Subheading"], ["8", 1, 0, "mdLine('- ')", "Bulleted list"], ["7", 1, 0, "mdLine('1. ')", "Numbered list"], ["9", 1, 0, "mdLine('> ')", "Quote"], ["k", 0, 0, "mdIns('[','](https://)','link text')", "Link"], ["e", 0, 0, "mdIns('`','`','code')", "Code"]];
const isMac = /Mac|iP(hone|ad)/.test(navigator.platform), MOD = isMac ? "⌘" : "Ctrl", kTxt = (k) => [MOD, k[1] ? "Shift" : "", k[2] ? isMac ? "⌥" : "Alt" : "", k[0].toUpperCase()].filter(Boolean).join("+");
document.addEventListener("keydown", (e) => {
  const t = e.target;
  if (!t || t.id != "mgta") return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key == "Enter") {
    e.preventDefault();
    mgSend();
    return;
  }
  if (mod) {
    const k = MDK.find((x) => x[0] == e.key.toLowerCase() && !!x[1] == e.shiftKey && !!x[2] == e.altKey) || MDK.find((x) => e.code == "Digit" + x[0] && !!x[1] == e.shiftKey && !!x[2] == e.altKey);
    if (k) {
      e.preventDefault();
      Function(k[3])();
      return;
    }
  }
  if (e.key == "Enter" && !e.shiftKey && !mod) {
    const s = t.selectionStart, ls = t.value.lastIndexOf("\n", s - 1) + 1, line = t.value.slice(ls, s), m = line.match(/^(\s*)([-*•]|\d+[.)]|>)\s+(.*)$/);
    if (!m) return;
    e.preventDefault();
    if (!m[3].trim()) {
      t.value = t.value.slice(0, ls) + t.value.slice(s);
      t.setSelectionRange(ls, ls);
    } else {
      let b = m[2];
      const n = b.match(/^(\d+)([.)])$/);
      if (n) b = +n[1] + 1 + n[2];
      const ins = "\n" + m[1] + b + " ";
      t.value = t.value.slice(0, s) + ins + t.value.slice(t.selectionEnd);
      t.setSelectionRange(s + ins.length, s + ins.length);
    }
    t.dispatchEvent(new Event("input", { bubbles: true }));
  }
});
const _R12332 = R;
R = function() {
  _R12332();
  if (!U || U.role != "t" || pg != "tmg") return;
  document.querySelectorAll(".mdtb .mdb").forEach((b) => {
    const k = MDK.find((x) => x[4] == b.title.split(" (")[0]);
    if (k && !b.title.includes("(")) b.title = k[4] + " (" + kTxt(k) + ")";
  });
  const f = document.querySelector(".mdfoot");
  if (f && !f.querySelector(".mdks")) f.insertAdjacentHTML("afterbegin", `<details class="mdks"><summary>Keyboard shortcuts</summary><div>${MDK.map((k) => `<span><kbd>${kTxt(k)}</kbd> ${k[4]}</span>`).join("")}<span><kbd>Enter</kbd> Continue list</span><span><kbd>${MOD}+Enter</kbd> Send</span></div></details>`);
};
let SAVEDM = null, AUT = null;
const markSaved = () => {
  SAVEDM = new Set(MSGS().map((m) => m.id));
};
const _cl12341 = cloudLoad;
cloudLoad = function() {
  return _cl12341.apply(this, arguments).then((r) => {
    markSaved();
    return r;
  });
};
const _cs12341 = cloudSave;
cloudSave = function() {
  return _cs12341.apply(this, arguments).then((r) => {
    if (/^✓/.test(CLOUDST || "")) {
      markSaved();
      NDIRTY = false;
    }
    if (U && pg == "tmg") R();
    return r;
  });
};
function cloudUp() {
  if (typeof FB == "undefined" || !FB || !FBU || NOSAVE) return Promise.resolve("local");
  clearTimeout(AUT);
  const ref = FB.db.ref(cloudPath());
  CLOUDST = "Saving to cloud…";
  try {
    stat();
  } catch (e) {
  }
  return ref.once("value").then((snap) => {
    const r = snap.val() || {};
    if ((r.version || 0) !== LASTV) throw { code: "SYNC-409" };
    const copy = JSON.parse(JSON.stringify(D));
    (copy.classes || []).forEach((c) => delete c.dr);
    const next = LASTV + 1;
    return ref.set({ name: D.t && D.t.name || FBU.email || "Teacher", email: FBU.email || "", provider: ((FBU.providerData || [])[0] || {}).providerId || "password", emailVerified: true, version: next, updatedAt: Date.now(), data: JSON.stringify(copy) }).then(() => {
      LASTV = next;
      NDIRTY = false;
      if (!pendN()) dirty = false;
      CLOUDST = "✓ Saved to cloud " + (/* @__PURE__ */ new Date()).toLocaleTimeString();
      markSaved();
      return true;
    });
  }).catch((e) => {
    const f = fbMap(e);
    CLOUDST = "● Not saved · " + f.code;
    return f;
  }).then((r) => {
    try {
      stat();
      const t = $("#sv");
      if (t) t.innerHTML = svh();
    } catch (e) {
    }
    if (U && pg == "tmg") R();
    return r;
  });
}
function cloudFail(f, what) {
  gwWarn(`<b>${esc(what)} not saved to the cloud.</b> ${esc(f.title || f.code || "Error")} (${esc(f.code || "")}). ${esc(f.fix || "Check your connection.")} Your changes are kept on this device; press <b>Save</b> to try again.`, 0);
}
const _sv12341 = save;
save = function() {
  const r = _sv12341.apply(this, arguments);
  if (U && U.role == "t" && !PREV && asMode() == "off") {
    clearTimeout(AUT);
    AUT = setTimeout(() => cloudUp().then((x) => {
      if (x && x !== true && x !== "local") cloudFail(x, "Your changes were");
    }), 1200);
  }
  return r;
};
const _mg12341 = mgSend;
mgSend = function() {
  const n = MSGS().length;
  _mg12341.apply(this, arguments);
  if (MSGS().length === n) return;
  const m = MSGS()[MSGS().length - 1], who = (m.n || 0) + " student" + (m.n == 1 ? "" : "s");
  cloudUp().then((x) => {
    if (x === true) pop("Message sent to " + who + " and saved to the cloud");
    else if (x === "local") pop("Message sent to " + who);
    else cloudFail(x, "The message “" + m.subject + "” was sent here but is");
  });
};
askDelMsg = function(id) {
  MDEL = id;
  const m = MSGS().find((x) => x.id == id);
  cfm("Delete the message <b>" + esc(m ? m.subject : "") + "</b>? Students will no longer see it.", "msgDelGo()");
};
function msgDelGo() {
  const m = MSGS().find((x) => x.id == MDEL);
  D.msgs = MSGS().filter((x) => x.id != MDEL);
  _sv12341();
  R();
  cloudUp().then((x) => {
    if (x === true) pop("Message deleted and saved to the cloud");
    else if (x === "local") pop("Message deleted");
    else cloudFail(x, "Deleting “" + (m ? m.subject : "message") + "” was");
  });
}
function cloudRetry() {
  cloudUp().then((x) => {
    if (x === true) pop("Saved to the cloud");
    else if (x !== "local") cloudFail(x, "Your messages were");
  });
}
const _R12341 = R;
R = function() {
  _R12341();
  if (!U || U.role != "t" || pg != "tmg" || !SAVEDM || typeof FB == "undefined" || !FB) return;
  const th = document.querySelector("main .card table.al thead tr");
  if (th && !th.querySelector(".csh")) th.insertAdjacentHTML("beforeend", '<th class="csh">Cloud</th>');
  document.querySelectorAll('main button[onclick^="askDelMsg("]').forEach((b) => {
    const id = (b.getAttribute("onclick").match(/askDelMsg\('([^']+)'/) || [])[1], tr = b.closest("tr");
    if (!tr || tr.querySelector(".csc")) return;
    const ok = SAVEDM.has(id);
    tr.insertAdjacentHTML("beforeend", `<td class="csc">${ok ? '<span class="fch f-T">Saved</span>' : `<span class="fch ex-U">Not saved</span> <button class="btn s sm" onclick="cloudRetry()">Retry</button>`}</td>`);
  });
};
const _R12341b = R;
R = function() {
  const before = PRDK;
  _R12341b();
  if (PREV && PRDK !== before && asMode() == "off") {
    clearTimeout(AUT);
    AUT = setTimeout(() => cloudUp(), 1200);
  }
};
let VSEM = null;
function SEMC() {
  const v = (U && U.role == "t" ? T : VSEM) || D && D.cur || "S1";
  return String(v).slice(0, 2) == "S2" ? "S2" : "S1";
}
function SEMV() {
  return D && D.mode == "p4" ? SEMC() : VSEM || D.cur;
}
const P4L = [["4.5", "4 1/2 Week Progress"], ["9", "9 Week Progress"], ["13.5", "13 1/2 Weeks Progress"], ["18", "18 Week Progress"]];
Object.defineProperty(PER, "p4", { configurable: true, get() {
  const s = SEMC();
  return P4L.map((x) => [s + "-" + x[0], x[1]]);
}, set() {
} });
tm = function(a, t = T) {
  if (D.mode != "p4") return tm0(a);
  const semester = semOfA(a);
  if (t != gradeTerm(t) && semester == gradeTerm(t) && (a.due || a.start || "") <= perEnd(t)) return t;
  return semester;
};
topK = function(c, term = SEMV()) {
  const codes = gradePeriods(term).map(([code]) => code).filter((code) => (c.pv || {})[code] !== false);
  if (D.mode != "p4") return codes.includes(term) ? term : void 0;
  return codes[codes.length - 1];
};
const _pd12351 = pdSync;
pdSync = function() {
  _pd12351();
  if (!D) return;
  try {
    const sm = semOf("S2"), st = utcOf(sm.s), en = utcOf(sm.e), total = Math.round((en - st) / 864e5) + 1;
    Object.keys(PW).forEach((code) => {
      const L2 = Math.max(1, Math.round(total * PW[code] / 18)), e = /-18$/.test(code) ? en : st + (L2 - 1) * 864e5;
      PD["S2" + code.slice(2)] = dstr(st) + " - " + dstr(e);
    });
  } catch (e) {
  }
};
function studentClassTerms(c, sid) {
  const terms = /* @__PURE__ */ new Set();
  if (c.sem == "S1" || c.sem == "S2") terms.add(c.sem);
  c.as.forEach((a) => {
    if (!a.draft && a.portal !== false && !P((c.sc[sid] || {})[a.id]).x) terms.add(semOfA(a));
  });
  Object.keys(c.post || {}).forEach((code) => {
    if (/^S[12](?:$|-)/.test(code) && postedGrade(c, sid, code) != null) terms.add(gradeTerm(code));
  });
  if (!terms.size) terms.add(classSem(c));
  return terms;
}
function studentClassesFor(term) {
  return D.mode == "p4" ? mine().filter((c) => studentClassTerms(c, U.id).has(term)) : mine();
}
function studentGradeTerms() {
  const terms = /* @__PURE__ */ new Set();
  mine().forEach((c) => studentClassTerms(c, U.id).forEach((term) => terms.add(term)));
  return ["S1", "S2"].filter((term) => terms.has(term));
}
function studentGradeTerm(c) {
  if (D.mode != "p4") return SEMV();
  const current = VSEM || autoSem();
  const terms = c ? [...studentClassTerms(c, U.id)] : studentGradeTerms();
  return terms.includes(current) ? current : terms[0] || current;
}
function semPick(k) {
  VSEM = k;
  R();
}
const _R12351 = R;
R = function() {
  try {
    pdSync();
  } catch (e) {
  }
  if (U && U.role == "s" && D && D.mode == "p4") {
    T = SEMC();
  }
  _R12351();
  if (!U) return;
  if (U.role == "s" && D.mode == "p4" && ["gr", "at"].includes(pg)) {
    const sg = document.querySelector("main .segi");
    if (sg && !sg.dataset.sem) {
      sg.dataset.sem = "1";
      const current = autoSem(), selected = studentGradeTerm(), terms = studentGradeTerms();
      sg.innerHTML = (terms.length ? terms : [selected]).map((k) => `<button class="${selected == k ? "on" : ""}" aria-pressed="${selected == k}" onclick="semPick('${k}')">${k}${k == current ? " · Current" : ""}</button>`).join("");
    }
  }
  if (U.role == "t" && pg == "tmg") {
    const su = document.querySelector('main input[oninput*="MG.subject"]');
    if (su && !su.dataset.sbj) {
      su.dataset.sbj = "1";
      su.maxLength = 120;
      su.placeholder = "e.g. Field trip on Friday";
      su.id = "mgsub";
      su.removeAttribute("style");
      su.insertAdjacentHTML("beforebegin", '<label class="sbjl" for="mgsub">Subject <span class="req"></span></label>');
      su.insertAdjacentHTML("afterend", `<div class="sbjc"><span class="mt" id="mgsc">${su.value.length}/120</span></div>`);
      su.addEventListener("input", () => {
        const c = $("#mgsc");
        if (c) {
          c.textContent = su.value.length + "/120";
          c.classList.toggle("warn", su.value.length > 100);
        }
      });
      su.addEventListener("keydown", (e) => {
        if (e.key == "Enter") {
          e.preventDefault();
          const t = $("#mgta");
          if (t) t.focus();
        }
      });
      const w = document.createElement("div");
      w.className = "sbjw";
      su.parentNode.insertBefore(w, su.previousSibling);
      w.append(su.previousSibling.nextSibling === su ? su.previousSibling : document.querySelector(".sbjl"), su, su.nextSibling);
    }
  }
};
NI.tad = "list";
NI.asd = "list";
["t", "s"].forEach((r) => NAV[r].forEach((n) => {
  if (!IP[NI[n[0]]]) NI[n[0]] = "doc";
}));
const LMODES = { plain: "A B C D F (default)", pm: "Plus / minus (A+, A, A−, B+ …)", abcde: "A B C D E (E instead of F)", pf: "Pass / Fail", none: "No letter (numbers only)" };
const lmOf = (c) => c.lmode || (c.lpm === true ? "pm" : "plain");
L = function(p, c) {
  if (p == null) return "—";
  c = c || C() || {};
  const m = lmOf(c), z = Object.assign({}, DSC, c.scale || {}), r = c.lrnd === false ? p : Math.round(p), bands = [["A", z.A, Math.max(100, z.A + 10)], ["B", z.B, z.A], ["C", z.C, z.B], ["D", z.D, z.C]];
  if (m == "none") return "";
  if (m == "pf") return r >= z.D ? "P" : "F";
  for (const [l, lo, hi] of bands) {
    if (r >= lo) {
      if (m != "pm") return l;
      if (r >= 100 && l == "A") return "A+";
      const w = hi - lo;
      if (w < 3) return l;
      return r < lo + w * 0.3 ? l + "-" : r >= hi - w * 0.3 ? l + "+" : l;
    }
  }
  return m == "abcde" ? "E" : "F";
};
function lgSet(k, v) {
  const c = C();
  if (!c) return;
  c[k] = v;
  save();
  R();
  pop("Letter grades updated");
}
const _set12371 = PG.set;
PG.set = function() {
  const c = C(), h = _set12371();
  if (!c) return h;
  const z = Object.assign({}, DSC, c.scale || {}), ex = [97, 93, 90, 89.6, 87, 83, 80, 79.5, 75, 71, 70, 65];
  return h + `<div class="box" style="margin-top:16px"><div class="bh">${ic("assess", 18, "#1d5fd6")} Letter grades</div><div class="pad2">
<label class="ck" style="gap:10px">Letter style <select data-cd="1" class="cmsel" onchange="lgSet('lmode',this.value)">${Object.keys(LMODES).map((k) => `<option value="${k}" ${lmOf(c) == k ? "selected" : ""}>${LMODES[k]}</option>`).join("")}</select></label>
<label class="ck"><input type="checkbox" ${c.lrnd !== false ? "checked" : ""} onchange="lgSet('lrnd',this.checked)"> Round the percent first, so the letter matches the percent students see (89.6% shows as 90% → ${L(89.6, Object.assign({}, c, { lrnd: true })) || "90"})</label>
<p class="mt">Scale: A ${z.A}+, B ${z.B}+, C ${z.C}+, D ${z.D}+, otherwise F. Plus / minus: plus is the top 30% of a letter's range and minus the bottom 30%. Pass / Fail: P at D or above.</p><div class="lgex">${ex.map((v) => `<span><b>${v}%</b> ${L(v, c)}</span>`).join("")}</div></div></div>`;
};
function autoSem() {
  try {
    return utcOf(today) >= utcOf(semOf("S2").s) ? "S2" : "S1";
  } catch (e) {
    return "S1";
  }
}
const classSem = (c) => c && (c.sem == "S1" || c.sem == "S2") ? c.sem : autoSem();
const semSel = (id, v) => `<select id="${id}" data-cd="1" class="semsel"><option value="auto" ${!v || v == "auto" ? "selected" : ""}>Auto (${autoSem()} now)</option><option value="S1" ${v == "S1" ? "selected" : ""}>S1 – Semester 1</option><option value="S2" ${v == "S2" ? "selected" : ""}>S2 – Semester 2</option></select>`;
const _addC12381 = addC;
addC = function() {
  const v = ($("#csem") || {}).value || "auto", n = D.classes.length;
  _addC12381();
  if (D.classes.length > n) {
    const c = D.classes[D.classes.length - 1];
    c.sem = v;
    if (D.mode == "p4" && C() === c) {
      T = classSem(c);
      LASTCID = c.id;
    }
    save();
    R();
  }
};
const _ce12381 = clsEdit;
clsEdit = function(id) {
  _ce12381(id);
  const c = clsOf(id), r = $("#ce_r");
  if (c && r) r.closest("label").insertAdjacentHTML("afterend", lab("Semester", semSel("ce_s", c.sem) + `<div class="hint">Auto follows today's date and your semester dates.</div>`));
};
const _cs12381 = clsSave;
clsSave = function() {
  const c = clsOf(CE), v = ($("#ce_s") || {}).value || "auto";
  if (c) c.sem = v;
  _cs12381();
  if (c && c.id == (C() || {}).id && D.mode == "p4") {
    T = classSem(c);
    R();
  }
};
let LASTCID = null;
const _R12381 = R;
R = function() {
  if (U && U.role == "t" && D && D.mode == "p4") {
    const c = C();
    if (c && c.id !== LASTCID) {
      LASTCID = c.id;
      T = classSem(c);
    }
  }
  _R12381();
  if (!U || U.role != "t") return;
  if (pg == "cls") {
    const cr = $("#cr");
    if (cr && !$("#csem")) cr.insertAdjacentHTML("afterend", semSel("csem", "auto"));
    document.querySelectorAll(".crow").forEach((row, i) => {
      const c = D.classes[i], t = row.querySelector(".ctop");
      if (c && t && !t.querySelector(".semtag")) t.insertAdjacentHTML("beforeend", `<span class="semtag" title="${c.sem == "S1" || c.sem == "S2" ? "Set by you" : "Automatic from dates"}">${classSem(c)}${c.sem == "S1" || c.sem == "S2" ? "" : " · Auto"}</span>`);
    });
  }
  if (pg == "cc") document.querySelectorAll(".tc").forEach((t, i) => {
    const c = D.classes[i], m = t.querySelector(".tb .mt");
    if (c && m && !m.querySelector(".semtag")) m.insertAdjacentHTML("beforeend", ` <span class="semtag">${classSem(c)}</span>`);
  });
};
let CWQ = Promise.resolve(), WRITING = 0;
const queued = (f) => function() {
  const a = arguments, self = this, run = () => {
    WRITING++;
    return Promise.resolve(f.apply(self, a)).finally(() => {
      WRITING--;
    });
  };
  const p = CWQ.then(run, run);
  CWQ = p.catch(() => {
  });
  return p;
};
cloudSave = queued(cloudSave);
cloudUp = queued(cloudUp);
let LIVEREF = null, LIVEUID = null, REMWARN = 0;
function liveSync() {
  if (typeof FB == "undefined" || !FB || !FBU || FBU.uid === LIVEUID) return;
  if (LIVEREF) LIVEREF.off();
  LIVEUID = FBU.uid;
  LIVEREF = FB.db.ref(cloudPath() + "/version");
  LIVEREF.on("value", (snap) => {
    const v = snap.val() || 0;
    if (WRITING || !U || v <= LASTV) return;
    if (dirty || NDIRTY || pendN()) {
      if (Date.now() - REMWARN > 6e4) {
        REMWARN = Date.now();
        gwWarn("<b>Changed on another device.</b> This screen has unsaved changes. Save them first or reload to get the latest copy.", 0);
      }
      return;
    }
    FB.db.ref(cloudPath()).once("value").then((s) => {
      const r = s.val();
      if (!r || !r.data || (r.version || 0) <= LASTV || dirty || NDIRTY || pendN()) return;
      const keepT = D.t;
      D = JSON.parse(r.data);
      D.t = Object.assign({}, D.t || {}, keepT || {});
      LASTV = r.version || 0;
      markSaved();
      try {
        pdSync();
      } catch (e) {
      }
      R();
      pop("Updated with the latest changes from another device");
    }).catch(() => {
    });
  }, () => {
  });
}
trimUpd = function() {
  if (D.upd && D.upd.length > 4e3) D.upd = D.upd.slice(-4e3);
};
const _R12391 = R;
R = function() {
  _R12391();
  if (U && U.role == "t" && !PREV) liveSync();
};
function kSw(id, on) {
  const k = C().cats.find((x) => x.id == id);
  if (!k) return;
  k.sw = on;
  save();
  R();
  pop(on ? k.name + " weight shown to students" : k.name + " weight hidden from students");
}
function kRec() {
  const c = C(), rec = [["Summative", 50], ["Formative", 40], ["Final", 10]];
  rec.forEach(([n, w]) => {
    let k = c.cats.find((x) => x.name.trim().toLowerCase() == n.toLowerCase());
    if (!k) {
      k = { id: uid(), name: n, weight: w, mult: 1 };
      c.cats.push(k);
    }
    k.weight = w;
  });
  save();
  R();
  pop("Recommended weights applied: Summative 50 · Formative 40 · Final 10");
}
const _R123101 = R;
R = function() {
  _R123101();
  if (!U || U.role != "t" || pg != "set") return;
  const c = C();
  if (!c) return;
  const rows = [...document.querySelectorAll("main tr")].filter((tr) => tr.querySelector('input[onchange^="kSet("]'));
  if (!rows.length) return;
  const tb = rows[0].closest("table");
  if (tb && !tb.dataset.sw) {
    tb.dataset.sw = "1";
    tb.classList.add("al", "catt");
    const hr = tb.querySelector("tr");
    if (hr) {
      const th = document.createElement("th");
      th.textContent = "Weight shown to students";
      hr.insertBefore(th, hr.children[3] || null);
    }
    rows.forEach((tr) => {
      const id = (tr.querySelector('input[onchange^="kSet("]').getAttribute("onchange").match(/kSet\('([^']+)'/) || [])[1], k = c.cats.find((x) => x.id == id);
      if (!k) return;
      const td = document.createElement("td");
      td.innerHTML = `<label class="swl"><input type="checkbox" class="sw" ${k.sw ? "checked" : ""} onchange="kSw('${id}',this.checked)"><span>${k.sw ? "Shown" : "Hidden"}</span></label>`;
      tr.insertBefore(td, tr.children[3] || null);
      const w = tr.querySelector(`input[onchange*="'weight'"]`);
      if (w) {
        w.min = "0";
        w.step = "any";
        w.title = "Any number, including 0. Weights are relative, so they do not have to add up to 100.";
      }
    });
    const pa = tb.nextElementSibling;
    if (pa && !document.querySelector(".recw")) pa.insertAdjacentHTML("afterend", `<div class="recw"><div><b>Recommended:</b> Summative 50 · Formative 40 · Final 10 <span class="mt">— any weights work (including 0, with no limit); they are relative, so 60/30/10 or 5/3/1 also work. Hidden weights still count toward the grade.</span></div><button class="btn s sm" onclick="cfm('Set Summative 50, Formative 40 and Final 10 (adding any that are missing)?','kRec()')">Apply recommended</button></div>`);
  }
};
const CMN = { fill: "Fill colored (default)", line: "Line colored", none: "No color" };
function cmSet(v) {
  const c = C();
  if (!c) return;
  c.cmode = v;
  c.preset = "colored";
  save();
  R();
  pop("Grade Book colors: " + CMN[v].replace(" (default)", ""));
}
const _R123111 = R;
R = function() {
  const c = U && U.role == "t" && D && D.classes.length ? C() : null;
  if (c) {
    if (!c.cmode) c.cmode = "fill";
    if (c.preset != "colored") c.preset = "colored";
  }
  _R123111();
  const b = document.body;
  ["fill", "line", "none"].forEach((m) => b.classList.toggle("gbm-" + m, !!c && c.cmode == m));
  if (c && pg == "gb") {
    const s = document.querySelector(`main select[onchange^="cSet('preset'"]`);
    if (s) {
      const l = s.closest("label");
      const h = `<select data-cd="1" class="cmsel" onchange="cmSet(this.value)" title="Grade Book colors">${Object.keys(CMN).map((k) => `<option value="${k}" ${c.cmode == k ? "selected" : ""}>${CMN[k]}</option>`).join("")}</select>`;
      if (l) {
        l.innerHTML = "Colors " + h;
      } else s.outerHTML = h;
    }
  }
};
const DAY = 864e5, semOfA = (a) => String(a && a.term || "S1").slice(0, 2) == "S2" ? "S2" : "S1";
function locks(c) {
  if (!c) return {};
  if (c.lock && !c.locks) {
    c.locks = {};
    if (c.lock.on) c.locks[c.lock.sem || "S1"] = c.lock;
    delete c.lock;
  }
  return c.locks = c.locks || {};
}
const lockOf = (c, sm) => {
  const l = locks(c)[sm || classSem(c)];
  return l && l.on ? l : null;
};
function acDate(c, sm) {
  sm = sm || classSem(c);
  c.acOff = c.acOff || {};
  if (!c.acOff[sm]) {
    c.acOff[sm] = 5 + Math.floor(Math.random() * 3);
    acDate.dirty = 1;
  }
  let e;
  try {
    e = utcOf(semOf(sm).e);
  } catch (x) {
    return null;
  }
  return e + c.acOff[sm] * DAY;
}
const fdt2 = (t) => new Date(t).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
function lockMsg(c, sm) {
  sm = sm || classSem(c);
  const l = lockOf(c, sm);
  if (!l) return "";
  return l.perm ? `${sm} grading for ${c.name} closed permanently on ${fdt2(l.at)} (semester ended). Grades are read-only.` : `${sm} grading for ${c.name} is closed (since ${fdt2(l.at)}). Grades are read-only.`;
}
function lockAsk(id) {
  const c = clsOf(id);
  if (!c) return;
  const sm = classSem(c), l = lockOf(c, sm);
  if (l) {
    if (l.perm) return roadblock(sm + " grading for " + c.name + " closed permanently when the semester ended.");
    const left = l.at + DAY - Date.now();
    if (left > 0) return roadblock("You can reopen " + c.name + " in " + Math.ceil(left / 36e5) + " hour" + (Math.ceil(left / 36e5) == 1 ? "" : "s") + " (24 hours after closing).");
    cfm("Reopen " + sm + " grading for <b>" + esc(c.name) + "</b>? Grades can be changed again.", "lockSet('" + id + "',false)");
    return;
  }
  if (pendN()) return roadblock("Save or discard your draft grades first.");
  CE = id;
  $("#md").innerHTML = `<div class="mb" onclick="if(event.target==this){md();R()}"><div class="mc dsc"><div class="dsh2"><span class="gci" style="background:linear-gradient(135deg,#ef5350,#b71c1c)">${ic("gear", 22, "#fff")}</span><div><h2>Close ${sm} grading?</h2><span class="mt">${esc(c.per)} – ${esc(c.name)} · step 1 of 2</span></div></div><p>Closing locks every ${sm} grade and assignment in this class. Students still see their grades. You will not be able to reopen it for <b>24 hours</b>.</p><div class="ebtn" style="justify-content:flex-end"><button class="btn s" onclick="md();R()">Keep open</button><button class="btn r" onclick="lockStep2()">Continue</button></div></div></div>`;
}
function lockStep2() {
  const c = clsOf(CE);
  $("#md").innerHTML = `<div class="mb"><div class="mc dsc"><div class="dsh2"><span class="gci" style="background:linear-gradient(135deg,#ef5350,#b71c1c)">${ic("gear", 22, "#fff")}</span><div><h2>Are you sure?</h2><span class="mt">${esc(c.name)} · step 2 of 2</span></div></div><p>Type <b>CLOSE</b> to lock grading for this class.</p><input id="lk_t" autocomplete="off" oninput="$('#lk_go').disabled=this.value.trim()!=='CLOSE'" style="width:100%"><div class="ebtn" style="justify-content:flex-end;margin-top:12px"><button class="btn s" onclick="md();R()">Cancel</button><button class="btn r" id="lk_go" disabled onclick="md();lockSet('${c.id}',true)">Close grading</button></div></div></div>`;
  setTimeout(() => {
    const e = $("#lk_t");
    if (e) e.focus();
  }, 50);
}
function lockSet(id, on, auto, sm) {
  const c = clsOf(id);
  if (!c) return;
  sm = sm || classSem(c);
  locks(c)[sm] = on ? { on: true, at: Date.now(), perm: !!auto, auto: !!auto, sem: sm } : { on: false };
  save();
  R();
  if (!auto) pop(on ? sm + " grading closed for " + c.name : sm + " grading reopened for " + c.name);
}
const _wv123121 = wv;
wv = function(c, sid, aid) {
  const a = c && c.as.find((x) => x.id == aid), sm = a ? semOfA(a) : classSem(c);
  if (D.mode == "p4" && lockOf(c, sm) || D.mode != "p4" && lockOf(c)) {
    if (!wv.t || Date.now() - wv.t > 3e3) {
      wv.t = Date.now();
      roadblock(lockMsg(c, D.mode == "p4" ? sm : void 0));
    }
    return;
  }
  return _wv123121.apply(this, arguments);
};
const _oA123121 = openA;
openA = function(id, dup) {
  const c = C(), a = id && c && c.as.find((x) => x.id == id), sm = a && !dup ? semOfA(a) : SEMC();
  if (lockOf(c, D.mode == "p4" ? sm : void 0)) return roadblock(lockMsg(c, D.mode == "p4" ? sm : void 0));
  return _oA123121.apply(this, arguments);
};
const _R123121 = R;
R = function() {
  if (U && U.role == "t" && !PREV && D && D.classes) {
    acDate.dirty = 0;
    const fresh = [];
    D.classes.forEach((c) => ["S1", "S2"].forEach((sm) => {
      const a = acDate(c, sm), l = lockOf(c, sm);
      if (a && Date.now() >= a && !(l && l.perm)) {
        locks(c)[sm] = { on: true, at: Date.now(), perm: true, auto: true, sem: sm };
        fresh.push(sm + " " + c.name);
      }
    }));
    if (fresh.length || acDate.dirty) setTimeout(() => {
      save();
      if (fresh.length) gwWarn("<b>Grading closed automatically</b> because the semester ended: " + esc(fresh.join(", ")) + ".", 0);
    }, 0);
  }
  _R123121();
  if (!U || U.role != "t") return;
  if (pg == "cc") document.querySelectorAll(".tc").forEach((t, i) => {
    const c = D.classes[i];
    if (!c || t.querySelector(".tcl")) return;
    const sm = classSem(c), l = lockOf(c, sm), a = acDate(c, sm), left = l && !l.perm ? l.at + DAY - Date.now() : 0;
    t.insertAdjacentHTML("beforeend", `<div class="tcl${l ? " on" : ""}"><label class="swl"><input type="checkbox" class="sw red" ${l ? "checked" : ""} ${l && (l.perm || left > 0) ? "disabled" : ""} onchange="this.checked=${l ? "true" : "false"};lockAsk('${c.id}')"><span><b>${l ? sm + " grading closed" : "Close " + sm + " grading"}</b><br><small>${l ? l.perm ? "Closed permanently " + fdt2(l.at) : left > 0 ? "Reopen available in " + Math.ceil(left / 36e5) + "h" : "Can be reopened now" : a ? "Closes automatically " + fdt2(a) : "Open"}</small></span></label></div>`);
  });
  if (["gb", "asg", "att", "ro", "tad"].includes(pg)) {
    const c = C(), h = document.querySelector("main h2");
    if (!c || !h || document.querySelector(".lkb")) return;
    const sm = D.mode == "p4" ? SEMC() : classSem(c), l = lockOf(c, sm), a = acDate(c, sm), days = a ? Math.ceil((a - Date.now()) / DAY) : 99;
    if (l) h.insertAdjacentHTML("afterend", `<div class="lkb closed">${ic("gear", 18, "#555")}<span>${esc(lockMsg(c, sm))}${!l.perm ? l.at + DAY > Date.now() ? " You can reopen it after " + new Date(l.at + DAY).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) + "." : ` <a class="lk" onclick="lockAsk('` + c.id + `')">Reopen</a>` : ""}</span></div>`);
    else if (days <= 14) h.insertAdjacentHTML("afterend", `<div class="lkb soon">${ic("clock", 18, "#8d6e00")}<span><b>${sm} grading for ${esc(c.name)} closes ${days <= 0 ? "today" : "in " + days + " day" + (days == 1 ? "" : "s")}</b> (${fdt2(a)}), after the semester ends. After that it is locked permanently. Finish and save your grades.</span><button class="btn s sm" onclick="lockAsk('${c.id}')">Close early</button></div>`);
    if (l && pg == "gb") document.querySelectorAll("td.c0 input").forEach((i) => {
      i.readOnly = true;
      i.parentNode.classList.add("lkd");
    });
  }
};
const WDN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function schoolDay(ds) {
  ds = ds || today;
  const d = /* @__PURE__ */ new Date(ds + "T12:00:00"), w = d.getDay();
  if (w == 0 || w == 6) return { ok: false, why: "No school today (" + WDN[w] + ")" };
  try {
    const t = utcOf(ds), s1 = semOf("S1"), s2 = semOf("S2");
    if (t < utcOf(s1.s) || t > utcOf(s2.e)) return { ok: false, why: "Outside the school year" };
    if (t > utcOf(s1.e) && t < utcOf(s2.s)) return { ok: false, why: "Semester break" };
  } catch (e) {
  }
  return { ok: true };
}
const attKey = (c, ds) => c.id + "|" + (ds || today), attDone = (c, ds) => (D.attDone || {})[attKey(c, ds)];
function attMark(on, c = C()) {
  if (!c) return;
  D.attDone = D.attDone || {};
  const k = attKey(c, dt);
  const d = D.att[k] = D.att[k] || {};
  withActive(() => stu(c).forEach((s) => {
    const v = d[s.id] = d[s.id] || {};
    if (!v.s) v.s = "P";
  }));
  if (on) D.attDone[k] = Date.now();
  else delete D.attDone[k];
  save();
  R();
  pop(on ? "Attendance marked done for " + fd(dt) : "Attendance reopened for " + fd(dt));
}
function needGrade(c) {
  const ss = withActive(() => stu(c).map((s) => s.id));
  return c.as.filter((a) => !a.draft && a.due && a.due <= today && tm(a) == T && ss.some((sid) => !String(dv(c, sid, a.id)).trim())).length;
}
const draftsOf = (c) => Object.values(c.dr || {}).reduce((n, o) => n + Object.keys(o || {}).length, 0);
const bub = (n, k) => n ? `<i class="bub ${k || ""}">${n > 99 ? "99+" : n}</i>` : "";
const _nt123131 = notes;
notes = function() {
  const r = _nt123131.apply(this, arguments) || [];
  if (U && U.role == "t") {
    const sd = schoolDay();
    if (sd.ok) D.classes.forEach((c) => {
      if (!attDone(c)) r.unshift("Attendance not marked done today: " + esc(c.name));
    });
  }
  return r;
};
const _R123131 = R;
R = function() {
  _R123131();
  if (!U || U.role != "t" || PREV) return;
  const sd = schoolDay();
  const nav = (k) => [...document.querySelectorAll("nav a")].find((x) => (x.getAttribute("onclick") || "").includes("pg='" + k + "'"));
  const setB = (k, n, cls) => {
    const a = nav(k);
    if (!a) return;
    let e = a.querySelector(".bub");
    if (e) e.remove();
    if (n) a.insertAdjacentHTML("beforeend", bub(n, cls));
  };
  setB("att", sd.ok ? D.classes.filter((c) => !attDone(c)).length : 0, "warn");
  setB("asg", D.classes.reduce((n, c) => n + needGrade(c), 0));
  setB("gb", D.classes.reduce((n, c) => n + draftsOf(c), 0), "warn");
  if (pg == "cc") document.querySelectorAll(".tc").forEach((t, i) => {
    const c = D.classes[i];
    if (!c || t.querySelector(".tca2")) return;
    const done = attDone(c);
    const strip = !sd.ok ? `<div class="tca2 off">${ic("cal", 16, "#777")}<span>${sd.why}</span></div>` : done ? `<div class="tca2 ok">${ic("check", 16, "#2e7d32")}<span>Attendance done at ${new Date(done).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</span></div>` : `<div class="tca2 warn">${ic("clock", 16, "#8d6e00")}<span>Attendance not taken today</span><button class="btn s sm" data-quick-att="${c.id}" onclick="classQuick('${c.id}','attendance')">Take attendance</button></div>`;
    const tca = t.querySelector(".tca");
    if (tca) tca.insertAdjacentHTML("beforebegin", strip);
    t.querySelectorAll(".tca button").forEach((b) => {
      const tt = b.title;
      let n = 0, k = "";
      if (tt == "Assignments") n = needGrade(c);
      else if (tt == "Grade Book") {
        n = draftsOf(c);
        k = "warn";
      } else if (tt == "Attendance" && sd.ok && !done) {
        n = "!";
        k = "warn";
      }
      if (n) {
        b.classList.add("hasb");
        b.insertAdjacentHTML("beforeend", bub(n, k));
      }
    });
  });
  if (pg == "att") {
    const c = C(), h = document.querySelector("main h2");
    if (c && h && !document.querySelector(".atdn")) {
      const s2 = schoolDay(dt), done = attDone(c, dt), k = attKey(c, dt);
      h.insertAdjacentHTML("afterend", done ? `<div class="atdn ok">${ic("check", 18, "#2e7d32")}<span><b>Attendance done</b> for ${dLong(dt)} at ${new Date(done).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}.</span><button class="btn s sm" onclick="attMark(false)">Undo</button></div>` : !s2.ok ? `<div class="atdn off">${ic("cal", 18, "#777")}<span>${s2.why}. You can still record attendance if needed.</span></div>` : `<div class="atdn warn">${ic("clock", 18, "#8d6e00")}<span><b>Attendance for ${dLong(dt)} is not marked done.</b> Check each student, then mark it done.</span><button class="btn" onclick="attMark(true)">Mark attendance done</button></div>`);
    }
  }
};
let SEATMC = null;
const SGC = ["#1d5fd6", "#111418", "#0f9d58", "#f4511e", "#8e24aa", "#00897b", "#e53935", "#3949ab"];
function sgIds() {
  const c = C();
  let ids = (SEATMC || []).filter((id) => clsOf(id));
  if (c && !ids.includes(c.id)) ids.unshift(c.id);
  return ids.length ? ids : c ? [c.id] : [];
}
function sgEntries() {
  const ids = sgIds(), multi = ids.length > 1, o = [];
  ids.forEach((id) => {
    const c = clsOf(id);
    c.stu.filter((sid) => !isDrop(c, sid)).forEach((sid) => {
      const s = D.st.find((x) => x.id == sid);
      if (s) o.push({ c, s, sid, v: multi ? id + ":" + sid : sid });
    });
  });
  return o;
}
function sgL() {
  const ids = sgIds();
  if (ids.length == 1) return seatL(clsOf(ids[0]));
  D.seatG = D.seatG || {};
  const k = ids.slice().sort().join("+"), L2 = D.seatG[k] = D.seatG[k] || { r: 5, c: 6, m: {} }, ok = new Set(sgEntries().map((e) => e.v)), seen = /* @__PURE__ */ new Set();
  Object.keys(L2.m).forEach((x) => {
    const [r, q] = x.split("-").map(Number), v = L2.m[x];
    if (!ok.has(v) || seen.has(v) || r >= L2.r || q >= L2.c) delete L2.m[x];
    else seen.add(v);
  });
  return L2;
}
const sgRes = (v) => {
  v = String(v);
  if (v.includes(":")) {
    const [cid2, sid] = v.split(":");
    return { c: clsOf(cid2), sid };
  }
  return { c: clsOf(sgIds()[0]), sid: v };
};
function sgSt(c, sid) {
  const k = c.id + "|" + dt;
  D.att[k] = D.att[k] || {};
  const v = D.att[k][sid] = D.att[k][sid] || {};
  if (!v.s) v.s = "P";
  return v;
}
seatCyc = function(v) {
  const r = sgRes(v);
  if (!r.c) return;
  const x = sgSt(r.c, r.sid);
  x.s = ATC[(ATC.indexOf(x.s) + 1) % 4];
  save();
  R();
};
seatMove = function(src, k) {
  const L2 = sgL();
  if (src[0] == "d" && src.slice(1) == k) return;
  SEAT_UNDO.delete(seatUndoKey());
  if (src[0] == "u") {
    const v = src.slice(1);
    Object.keys(L2.m).forEach((x) => {
      if (L2.m[x] == v) delete L2.m[x];
    });
    L2.m[k] = v;
  } else {
    const j = src.slice(1);
    if (j == k) return;
    const a = L2.m[j], b = L2.m[k];
    if (b) L2.m[j] = b;
    else delete L2.m[j];
    if (a) L2.m[k] = a;
  }
  save();
};
seatClick = function(k) {
  const v = sgL().m[k];
  if (SEM == "att") {
    if (v) seatCyc(v);
    return;
  }
  if (!SSEL) {
    if (v) {
      SSEL = "d" + k;
      R();
    }
    return;
  }
  seatMove(SSEL, k);
  SSEL = null;
  R();
};
seatUn = function(v) {
  if (SEM == "att") return seatCyc(v);
  SSEL = SSEL == "u" + v ? null : "u" + v;
  R();
};
seatDim = function(w, val) {
  const L2 = sgL(), size = Math.max(1, Math.min(12, parseInt(val) || 1));
  if (size != L2[w]) SEAT_UNDO.delete(seatUndoKey());
  L2[w] = size;
  sgL();
  save();
  R();
};
const SEAT_ORDERS = { az: "A–Z", za: "Z–A", random: "Randomize" };
const SEAT_UNDO = /* @__PURE__ */ new Map();
const seatUndoKey = () => sgIds().slice().sort().join("+");
function seatUndo() {
  if (!U || U.role != "t" || pg != "att" || ATV != "seat" || SEM != "edit") return;
  const key = seatUndoKey(), previous = SEAT_UNDO.get(key);
  if (!previous) return;
  Object.assign(sgL(), previous);
  sgL();
  SEAT_UNDO.delete(key);
  SSEL = null;
  save();
  R();
  pop("Previous seating layout restored");
}
seatAuto = function(order = "az") {
  var _a;
  if (!U || U.role != "t" || pg != "att" || ATV != "seat" || SEM != "edit" || !Object.prototype.hasOwnProperty.call(SEAT_ORDERS, order)) return;
  const entries = sgEntries();
  if (!entries.length) return;
  const layout = sgL();
  SEAT_UNDO.set(seatUndoKey(), { r: layout.r, c: layout.c, m: Object.assign({}, layout.m) });
  if (order == "random") {
    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }
  } else {
    const last = (s) => s.name.trim().split(/\s+/).pop(), direction = order == "za" ? -1 : 1;
    entries.sort((a, b) => direction * (last(a.s).localeCompare(last(b.s)) || a.s.name.localeCompare(b.s.name)));
  }
  layout.r = Math.max(layout.r, Math.ceil(entries.length / layout.c));
  layout.m = {};
  entries.forEach((entry, i) => layout.m[Math.floor(i / layout.c) + "-" + i % layout.c] = entry.v);
  SSEL = null;
  save();
  R();
  const select = $(".seat-autofill");
  if (select) {
    cdd(select.parentNode);
    (_a = select._b) == null ? void 0 : _a.focus({ preventScroll: true });
  }
  pop(order == "random" ? "Seats randomized" : "Seats filled " + SEAT_ORDERS[order]);
};
seatClear = function() {
  cfm("Clear every seat in this seating chart?", "SEAT_UNDO.delete(seatUndoKey());sgL().m={};SSEL=null;save();R()");
};
function sgAll(k) {
  sgEntries().forEach((e) => {
    sgSt(e.c, e.sid).s = k;
  });
  save();
  R();
}
function sgTog(id, on) {
  let ids = sgIds();
  if (on) {
    if (!ids.includes(id)) ids.push(id);
  } else ids = ids.filter((x) => x != id);
  if (!ids.length) ids = [C().id];
  SEATMC = ids;
  if (!ids.includes(C().id)) cid = ids[0];
  SSEL = null;
  R();
}
function sgDone() {
  const ids = sgIds();
  D.attDone = D.attDone || {};
  ids.forEach((id) => {
    const c = clsOf(id);
    c.stu.filter((s) => !isDrop(c, s)).forEach((sid) => sgSt(c, sid));
    D.attDone[id + "|" + dt] = Date.now();
  });
  save();
  R();
  pop("Attendance marked done for " + ids.length + " class" + (ids.length > 1 ? "es" : ""));
}
seatH = function(tg) {
  const c = C();
  if (!c) return noC();
  const ids = sgIds(), multi = ids.length > 1, L2 = sgL(), es = sgEntries(), ed = SEM == "edit", ix = (id) => D.classes.findIndex((x) => x.id == id), byV = {};
  es.forEach((e) => byV[e.v] = e);
  const st = (e) => sgSt(e.c, e.sid).s, seated = new Set(Object.values(L2.m)), un = es.filter((e) => !seated.has(e.v)), n = (k) => es.filter((e) => st(e) == k).length, dot = (e) => multi ? `<i class="sgdot" style="background:${SGC[ix(e.c.id) % SGC.length]}" title="${esc(e.c.name)}"></i>` : "", allDone = ids.every((id) => attDone(clsOf(id), dt));
  let g = "";
  for (let r = 0; r < L2.r; r++) for (let q = 0; q < L2.c; q++) {
    const k = r + "-" + q, e = byV[L2.m[k]], dd = `ondragover="event.preventDefault()" ondrop="seatDrop(event,'${k}')" onclick="seatClick('${k}')"`;
    g += e ? `<div class="desk s-${st(e)}${SSEL == "d" + k ? " pk" : ""}" ${ed ? `draggable="true" ondragstart="seatDrag(event,'d${k}')"` : ""} ${dd} title="${esc(e.s.name)}${multi ? " · " + esc(e.c.name) : ""}">${dot(e)}<span class="av">${esc(ini(e.s.name))}</span><span class="dnm">${esc(e.s.name)}</span>${ed ? "" : `<span class="dst">${ATN[st(e)]}</span>`}</div>` : `<div class="desk emp" ${dd}>${ed ? '<span class="mt">Empty</span>' : ""}</div>`;
  }
  const pick = `<div class="sgpick"><span class="mt">Classes on this chart:</span>${D.classes.map((k, i) => `<label class="sgch${ids.includes(k.id) ? " on" : ""}"><input type="checkbox" ${ids.includes(k.id) ? "checked" : ""} onchange="sgTog('${k.id}',this.checked)"><i class="sgdot" style="background:${SGC[i % SGC.length]}"></i>${esc(k.per)} · ${esc(k.name)}</label>`).join("")}</div>`;
  return `<h2>Attendance</h2>${tg}${pick}<div class="tbar"><input type="date" value="${dt}" onchange="dt=this.value||today;R()"><button class="btn s sm" onclick="dt=dAdd(dt,-1);R()">‹ Prev day</button><button class="btn s sm" onclick="dt=dAdd(dt,1);R()">Next day ›</button><button class="btn sv" onclick="saveAsk()">Save</button>${allDone ? `<span class="fch f-T">Attendance done</span>` : `<button class="btn" onclick="sgDone()">Mark attendance done${multi ? " (" + ids.length + " classes)" : ""}</button>`}<span class="sp"></span><div class="tabs2"><button class="${ed ? "" : "on"}" onclick="SEM='att';SSEL=null;R()">Take Attendance</button><button class="${ed ? "on" : ""}" onclick="SEM='edit';SSEL=null;R()">Arrange Seats</button></div></div>
<div class="box"><div class="bh">${multi ? ids.map((id) => esc(clsOf(id).per) + " – " + esc(clsOf(id).name)).join(" + ") : esc(c.per) + " – " + esc(c.name)} <span class="mt">${fd(dt)} · ${es.length} students · Present ${n("P")} · Absent ${n("A")} · Tardy ${n("T")} · Out ${n("O")}</span></div>
${ed ? `<div class="tbar pad">Rows <input type="number" min="1" max="12" value="${L2.r}" style="width:70px" onchange="seatDim('r',this.value)"> Columns <input type="number" min="1" max="12" value="${L2.c}" style="width:70px" onchange="seatDim('c',this.value)"><select class="seat-autofill" aria-label="Auto-fill seats" onchange="seatAuto(this.value)" ${es.length ? "" : "disabled"}><option value="" disabled selected>Auto-fill seats</option>${Object.entries(SEAT_ORDERS).map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select><button class="btn s sm" onclick="seatUndo()" ${SEAT_UNDO.has(seatUndoKey()) ? "" : "disabled"}>Undo</button><button class="btn s sm" onclick="seatClear()">Clear chart</button><span class="mt">Drag a student onto a desk, or tap a student then a desk.${multi ? " This layout is saved for this combination of classes." : ""}</span></div>` : `<div class="tbar pad"><span>Set all:</span>${ATC.map((k) => `<button class="btn sm atb-${k}" onclick="sgAll('${k}')">${ATN[k]}</button>`).join("")}<span class="mt">Tap a desk to cycle Present → Absent → Tardy → Out.${multi ? " Each student is saved in their own class." : ""}</span></div>`}
<div class="front">Front of room</div><div class="seatg" style="grid-template-columns:repeat(${L2.c},minmax(0,1fr))">${g}</div>
${un.length ? `<div class="bh2">${seated.size ? "Not seated" : "No seats assigned yet. Use Arrange Seats or Auto-fill seats."} (${un.length})</div><div class="uns">${un.map((e) => `<span class="uchip s-${st(e)}${SSEL == "u" + e.v ? " pk" : ""}" draggable="true" ondragstart="seatDrag(event,'u${e.v}')" onclick="seatUn('${e.v}')">${dot(e)}${esc(e.s.name)}${ed ? "" : " · " + ATN[st(e)]}</span>`).join("")}</div>` : ""}</div>`;
};
function rmAuto(c) {
  try {
    return utcOf(today) < utcOf(semOf(classSem(c)).s);
  } catch (e) {
    return false;
  }
}
function rsOn(c) {
  if (!c) return false;
  const m = c.rmode || "auto";
  return m == "on" || m == "auto" && rmAuto(c);
}
function rmWhy(c) {
  const sm = classSem(c);
  let s = "";
  try {
    s = fdt2(utcOf(semOf(sm).s) + 432e5);
  } catch (e) {
  }
  return (c.rmode == "on" ? "Restricted mode is on" : "Restricted mode until " + sm + " starts" + (s ? " (" + s + ")" : "")) + ". You can look at everything, but grades, assignments and attendance can’t be changed. The seating chart can still be arranged.";
}
function rmG(c) {
  c = c || C();
  if (!rsOn(c)) return false;
  if (!rmG.t || Date.now() - rmG.t > 2500) {
    rmG.t = Date.now();
    roadblock(esc(c.name) + " is in Restricted mode. " + rmWhy(c));
  }
  return true;
}
function rmTog(id, on) {
  const c = clsOf(id);
  if (!c) return;
  c.rmode = on == rmAuto(c) ? "auto" : on ? "on" : "off";
  save();
  R();
  pop("Restricted mode " + (on ? "on" : "off") + " for " + c.name);
}
function rmAutoSet(id) {
  const c = clsOf(id);
  if (c) {
    c.rmode = "auto";
    save();
    R();
  }
}
["setAt", "setAc", "setAll", "setLu", "setEx", "attMark"].forEach((f) => {
  const o = window[f];
  if (typeof o == "function") window[f] = function() {
    if (rmG(arguments[f == "setAll" || f == "attMark" ? 1 : 2])) return;
    return o.apply(this, arguments);
  };
});
{
  const _w = wv;
  wv = function(c) {
    if (rmG(c)) return;
    return _w.apply(this, arguments);
  };
}
{
  const _o = openA;
  openA = function() {
    if (rmG()) return;
    return _o.apply(this, arguments);
  };
}
{
  const _c = seatCyc;
  seatCyc = function(v) {
    const r = sgRes(v);
    if (rmG(r.c)) return;
    return _c.apply(this, arguments);
  };
}
{
  const _a = sgAll;
  sgAll = function() {
    const b = sgIds().map(clsOf).find(rsOn);
    if (b) return rmG(b);
    return _a.apply(this, arguments);
  };
}
{
  const _d = sgDone;
  sgDone = function() {
    const b = sgIds().map(clsOf).find(rsOn);
    if (b) return rmG(b);
    return _d.apply(this, arguments);
  };
}
{
  const _n = notes;
  notes = function() {
    const r = _n.apply(this, arguments) || [];
    return U && U.role == "t" ? r.filter((x) => !D.classes.some((c) => rsOn(c) && x == "Attendance not marked done today: " + esc(c.name))) : r;
  };
}
const _R123151 = R;
R = function() {
  var _a;
  if (U && U.role == "t" && !PREV && pg == "att" && ATV == "seat" && SEM != "edit" && sgIds().map(clsOf).some(rsOn)) SEM = "edit";
  _R123151();
  if (!U || U.role != "t" || PREV) return;
  const sd = schoolDay();
  const na = [...document.querySelectorAll("nav a")].find((x) => (x.getAttribute("onclick") || "").includes("pg='att'"));
  if (na) {
    const b = na.querySelector(".bub"), n = sd.ok ? D.classes.filter((c) => !attDone(c) && !rsOn(c)).length : 0;
    if (b) b.remove();
    if (n) na.insertAdjacentHTML("beforeend", bub(n, "warn"));
  }
  if (pg == "cc") document.querySelectorAll(".tc").forEach((t, i) => {
    const c = D.classes[i];
    if (!c || t.querySelector(".rmr")) return;
    const on = rsOn(c), m = c.rmode || "auto";
    if (on) {
      const s = t.querySelector(".tca2");
      if (s) s.outerHTML = `<div class="tca2 rm">${ic("gear", 16, "#1d5fd6")}<span>Restricted mode · view only</span></div>`;
      t.querySelectorAll(".tca button[title=Attendance] .bub").forEach((b) => b.remove());
      t.classList.add("rmc");
    }
    t.insertAdjacentHTML("beforeend", `<div class="tcl rmr${on ? " on" : ""}"><label class="swl"><input type="checkbox" class="sw" ${on ? "checked" : ""} onchange="rmTog('${c.id}',this.checked)"><span><b>Restricted mode</b><br><small>${m == "auto" ? on ? "Auto · until " + classSem(c) + " starts" : "Auto · turns on before a semester starts" : `Set manually · <a class="lk" onclick="event.preventDefault();event.stopPropagation();rmAutoSet('` + c.id + `')">Use automatic</a>`}</small></span></label></div>`);
  });
  if (["gb", "asg", "att", "tad"].includes(pg)) {
    const c = C(), h = document.querySelector("main h2");
    if (!c || !h || document.querySelector(".rmb")) return;
    const bad = pg == "att" && ATV == "seat" ? sgIds().map(clsOf).filter(rsOn) : rsOn(c) ? [c] : [];
    if (!bad.length) return;
    document.querySelectorAll(".atdn").forEach((e) => e.remove());
    h.insertAdjacentHTML("afterend", `<div class="rmb">${ic("gear", 18, "#1d5fd6")}<span><b>${bad.map((x) => esc(x.name)).join(", ")}: Restricted mode.</b> ${rmWhy(bad[0])}</span><button class="btn s sm" onclick="${bad.map((x) => `rmTog('${x.id}',false)`).join(";")}">Turn off</button></div>`);
    const mn = document.querySelector("main");
    mn.classList.add("rmro");
    if (pg == "att" && ATV == "seat") (_a = mn.querySelectorAll(".tabs2 button")[0]) == null ? void 0 : _a.setAttribute("disabled", "");
    else mn.querySelectorAll("td.c0 input,.att input,.att select,.att button,.atb-P,.atb-A,.atb-T,.atb-O").forEach((e) => {
      e.readOnly = true;
      if (e.tagName != "INPUT") e.disabled = true;
      (e.closest("td") || e).classList.add("lkd");
    });
  }
};
const GB_POSITIONS = /* @__PURE__ */ new Map();
function gbSyncHeader() {
  var _a;
  const table = $(".gb-grid table"), head = table == null ? void 0 : table.tHead;
  if (!head) return;
  const top = ((_a = $(".top.hdr")) == null ? void 0 : _a.getBoundingClientRect().bottom) || 0;
  const bounds = table.getBoundingClientRect();
  const shift = Math.max(0, Math.min(top - bounds.top, bounds.height - head.offsetHeight));
  head.style.transform = shift ? `translateY(${shift}px)` : "";
}
let GB_HEADER_FRAME = 0;
function gbQueueHeader() {
  if (!GB_HEADER_FRAME) GB_HEADER_FRAME = requestAnimationFrame(() => {
    GB_HEADER_FRAME = 0;
    gbSyncHeader();
  });
}
window.addEventListener("scroll", gbQueueHeader, { passive: true });
window.addEventListener("resize", gbQueueHeader);
function gbRevealScore(cell) {
  const grid = cell.closest(".gb-grid");
  if (!grid) return;
  const bounds = cell.getBoundingClientRect(), viewport = grid.getBoundingClientRect(), head = grid.querySelector("thead");
  const left = cell.parentNode.querySelector(".gb-pinned").getBoundingClientRect().right;
  if (bounds.left < left) grid.scrollLeft += bounds.left - left;
  else if (bounds.right > viewport.right) grid.scrollLeft += bounds.right - viewport.right;
  gbSyncHeader();
  const top = head.getBoundingClientRect().bottom;
  if (bounds.top < top) window.scrollBy(0, bounds.top - top);
  else if (bounds.bottom > innerHeight) window.scrollBy(0, bounds.bottom - innerHeight);
}
const renderBeforeGradeBook = R;
R = function() {
  var _a;
  const oldGrid = $(".gb-grid");
  if (oldGrid) GB_POSITIONS.set(oldGrid.dataset.gridKey, { x: oldGrid.scrollLeft, y: window.pageYOffset });
  renderBeforeGradeBook();
  const grid = $(".gb-grid"), position = grid && GB_POSITIONS.get(grid.dataset.gridKey);
  if (position) {
    grid.scrollLeft = position.x;
    hsync();
    window.scrollTo(0, position.y);
  }
  if (grid) gbSyncHeader();
  const drawer = $("#dr");
  if (!(drawer == null ? void 0 : drawer.classList.contains("open")) || !drawer.querySelector(".gb-attendance")) return;
  const scope = drawer.querySelector(".gb-attendance").dataset;
  if (scope.page != pg || !clsOf(scope.classId) || pg == "gb" && scope.classId != ((_a = C()) == null ? void 0 : _a.id)) {
    closeDr();
    return;
  }
  gbAttendanceOpen(true, scope.classId);
};
const drawBeforeGradeBook = fgDraw;
fgDraw = function() {
  const scroll = [...document.querySelectorAll("#md .fgc")].map((pane) => pane.scrollTop);
  drawBeforeGradeBook();
  document.querySelectorAll("#md .fgc").forEach((pane, i) => {
    pane.scrollTop = scroll[i] || 0;
    const item = pane.querySelector(".fgi.on");
    if (!item) return;
    const bounds = pane.getBoundingClientRect(), row = item.getBoundingClientRect();
    if (row.top < bounds.top) pane.scrollTop += row.top - bounds.top;
    else if (row.bottom > bounds.bottom) pane.scrollTop += row.bottom - bounds.bottom;
  });
};
const GB_ATTENDANCE = { P: "Present", A: "Absent", T: "Tardy", O: "Early release" };
function gbAttendancePick(date) {
  if (!date) return;
  dt = date;
  R();
}
function gbAttendanceClass() {
  var _a;
  return clsOf((_a = $("#dr .gb-attendance")) == null ? void 0 : _a.dataset.classId);
}
function gbAttendanceClose() {
  const c = gbAttendanceClass();
  closeDr();
  const trigger = pg == "gb" ? $("#gb-attendance") : [...document.querySelectorAll("[data-quick-att]")].find((b) => b.dataset.quickAtt == (c == null ? void 0 : c.id));
  trigger == null ? void 0 : trigger.focus({ preventScroll: true });
}
function gbAttendancePage() {
  const c = gbAttendanceClass();
  if (!c) return;
  closeDr();
  cid = c.id;
  pg = "att";
  ATV = rsOn(c) ? "seat" : "list";
  R();
}
function gbAttendanceOpen(refresh = false, classId = ((_a) => (_a = C()) == null ? void 0 : _a.id)()) {
  var _a2, _b;
  const c = clsOf(classId);
  if (!c || !U || U.role != "t" || !["gb", "cls", "cc"].includes(pg)) return;
  const drawer = $("#dr"), scroll = refresh ? drawer.scrollTop : 0, focused = refresh ? (_a2 = document.activeElement) == null ? void 0 : _a2.dataset.attControl : null;
  const records = D.att[attKey(c, dt)] || {}, done = attDone(c, dt), readonly = rsOn(c), disabled = readonly ? " disabled" : "";
  const students = stu(c).filter((s) => !isDrop(c, s.id));
  const rows = students.map((s) => {
    const v = records[s.id] || {};
    const status = Object.entries(GB_ATTENDANCE).map(([key, label]) => `<button type="button" class="btn s sm" aria-label="${esc(s.name + " · " + label)}" aria-pressed="${v.s == key}" data-att-control="${esc(s.id + "-" + key)}" onclick="setAt('${s.id}','${key}',gbAttendanceClass())"${disabled}>${label}</button>`).join("");
    return `<div class="gb-att-row"><b>${esc(s.name)}</b><div class="gb-att-status" role="group" aria-label="${esc(s.name + " attendance")}">${status}</div>
<label class="mt">Comment<input aria-label="${esc(s.name + " attendance comment")}" value="${esc(v.c || "")}" onchange="setAc('${s.id}',this.value,gbAttendanceClass())"${disabled}></label>
${["A", "T"].includes(v.s) ? `<label class="mt">Excuse status <select data-att-control="${esc(s.id + "-excuse")}" onchange="setEx('${s.id}',this.value,gbAttendanceClass())"${disabled}><option value="">Automatic</option><option value="E" ${v.ex == "E" ? "selected" : ""}>Excused</option><option value="N" ${v.ex == "N" ? "selected" : ""}>Unexcused</option></select></label>` : ""}</div>`;
  }).join("");
  dr(`<section class="gb-attendance" data-class-id="${esc(c.id)}" data-page="${pg}" role="dialog" aria-labelledby="gb-att-title">
<div class="svh"><span class="aic">${ic("check", 16, "#3f74d6")}</span><div class="f1"><h3 id="gb-att-title">Attendance</h3><div class="mt">${esc(c.name)}</div></div><button class="xb" type="button" onclick="gbAttendanceClose()" aria-label="Close attendance">✕</button></div>
<div class="gb-drawer-body"><div class="bar"><button class="btn s sm" data-att-control="previous" aria-label="Previous attendance day" onclick="gbAttendancePick(dAdd(dt,-1))">‹</button><input type="date" aria-label="Attendance date" data-att-control="date" value="${esc(dt)}" onchange="gbAttendancePick(this.value)"><button class="btn s sm" data-att-control="next" aria-label="Next attendance day" onclick="gbAttendancePick(dAdd(dt,1))">›</button></div>
${readonly ? '<div class="ne">Restricted mode · view only</div>' : ""}
<div class="bar"><button class="btn s" onclick="setAll('P',gbAttendanceClass())"${disabled || (!students.length ? " disabled" : "")}>Set all present</button><button class="btn" data-att-control="complete" onclick="attMark(${!done},gbAttendanceClass())"${disabled || (!students.length ? " disabled" : "")}>${done ? "Reopen attendance" : "Mark attendance done"}</button><button class="btn s" onclick="gbAttendancePage()">Open Attendance</button></div>
<div class="box">${rows || '<div class="ne">No active students in this class.</div>'}</div></div></section>`);
  drawer.scrollTop = scroll;
  const target = focused ? [...drawer.querySelectorAll("[data-att-control]")].find((e) => e.dataset.attControl == focused) : null;
  (_b = target || (!refresh ? drawer.querySelector(".xb") : null)) == null ? void 0 : _b.focus({ preventScroll: true });
}
load();
R();
let _ok = 0;
try {
  _ok = MEM.getItem(K + "ack");
} catch (e) {
}
try {
  _ok = _ok || localStorage.getItem(K + "ack");
} catch (e) {
}
if (!_ok) disc();
