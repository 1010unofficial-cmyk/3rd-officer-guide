/* Third Officer's Guide — app engine. Everything is stored on the device (localStorage). */
(function () {
  'use strict';
  const KEY = 'tog.v1';
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const DAY = 86400000;
  const parse = d => new Date(d + 'T00:00:00');
  const addDays = (iso, n) => new Date(parse(iso).getTime() + n * DAY).toISOString().slice(0, 10);
  const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
  const fmt = iso => iso ? parse(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  // ---------- Android app bridge (present only inside the APK) ----------
  const NATIVE = window.TOGAndroid || null;
  window.togCopy = text => NATIVE ? (NATIVE.copy(text), Promise.resolve()) : navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  if (NATIVE) { window.print = () => NATIVE.print(); document.documentElement.classList.add('in-app'); }

  // ---------- State ----------
  const defaults = () => ({
    ship: { name: '', imo: '', callsign: '', mmsi: '', flag: 'Liberia', type: 'bulk', areas: 'A1+A2+A3' },
    user: { name: 'Kartik' },
    theme: 'dark', checks: {}, history: {}, maint: {}, expiry: [], notes: [], coast: [],
    bond: { items: [
      { id: 'beer', name: 'Beer (can 330 ml)', unit: 'can', stock: 0, price: 0 },
      { id: 'soft', name: 'Soft drinks (can)', unit: 'can', stock: 0, price: 0 },
      { id: 'cig', name: 'Cigarettes (carton)', unit: 'carton', stock: 0, price: 0 }
    ], crew: [], issues: [], beerLimit: 2 }
  });
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save: phone storage is full'); } };
  if (!S.user || typeof S.user !== 'object') { S.user = { name: 'Kartik' }; save(); }
  if (!S.ui3) { if (S.theme === 'light') S.theme = 'dark'; S.ui3 = true; save(); }

  const userName = () => ((S.user && S.user.name) || '').trim() || 'Third Officer';
  const greeting = (d = new Date()) => { const h = d.getHours();
    return h < 4 ? { text: 'Good night', emoji: '🌙' } : h < 12 ? { text: 'Good morning', emoji: '🌅' } : h < 17 ? { text: 'Good afternoon', emoji: '☀️' } : h < 21 ? { text: 'Good evening', emoji: '🌇' } : { text: 'Good night', emoji: '🌙' }; };

  // ---------- UI helpers ----------
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200); };
  const section = id => SECTIONS.find(s => s.id === id);
  const topic = id => TOPICS.find(t => t.id === id);
  const isTanker = () => /tanker/.test(S.ship.type);
  const topicsOf = sid => TOPICS.filter(t => t.section === sid && (!t.tanker || isTanker()));

  function applyTheme() {
    if (!['light', 'dark', 'night'].includes(S.theme)) S.theme = 'dark';
    document.documentElement.dataset.theme = S.theme;
    const next = { dark: 'eye', night: 'sun', light: 'moon' }[S.theme];
    $('#themeBtn').innerHTML = icon(next);
    $('#themeBtn').title = $('#themeBtn').ariaLabel = { dark: 'Switch to night (red) mode', night: 'Switch to light mode', light: 'Switch to dark mode' }[S.theme];
    const bar = { dark: '#070c18', night: '#000000', light: '#f2f4fb' }[S.theme];
    const mc = document.querySelector('meta[name="theme-color"]'); if (mc) mc.content = bar;
    if (NATIVE) try { NATIVE.setBars(bar, S.theme === 'light'); } catch (e) {}
  }
  $('#themeBtn').onclick = () => { S.theme = { dark: 'night', night: 'light', light: 'dark' }[S.theme] || 'dark'; save(); applyTheme(); toast({ light: 'Light mode', dark: 'Dark mode', night: 'Night mode (bridge)' }[S.theme]); };
  $('#backBtn').innerHTML = icon('back');
  $('#backBtn').onclick = () => history.length > 1 ? history.back() : (location.hash = '#/');

  const tabs = { home: ['home', 'Home'], maintenance: ['wrench', 'Planner'], search: ['search', 'Search'], settings: ['gear', 'Settings'] };
  document.querySelectorAll('#tabbar a').forEach(a => { const [ic, label] = tabs[a.dataset.tab]; a.innerHTML = icon(ic) + `<span>${label}</span>`; });

  // ---------- API for tools (js/tools.js) ----------
  const A = {
    get S() { return S; }, save, esc, uid, fmt, todayISO, icon: (n, c) => icon(n, c), toast: m => toast(m), render: () => render(),
    print(html) { const pa = $('#printArea'); pa.innerHTML = html; document.body.classList.add('printing'); setTimeout(() => { window.print(); }, 50); },
    showText(title, text) { $('#modalTitle').textContent = title; $('#modalText').value = text; $('#modal').hidden = false; }
  };
  window.addEventListener('afterprint', () => { document.body.classList.remove('printing'); $('#printArea').innerHTML = ''; });
  $('#modalClose').onclick = () => { $('#modal').hidden = true; };
  $('#modalCopy').onclick = () => { const t = $('#modalText'); t.select(); togCopy(t.value).then(() => toast('Copied'), () => { document.execCommand('copy'); toast('Copied'); }); };
  const tool = t => t && t.custom && window.TOOLS && TOOLS[t.custom];

  // ---------- Maintenance status ----------
  function taskStatus(t) {
    const rec = S.maint[t.id];
    if (!rec || !rec.last) return { state: 'none', label: 'Not recorded', days: null };
    const due = addDays(rec.last, t.days);
    const left = daysBetween(todayISO(), due);
    if (left < 0) return { state: 'over', label: `Overdue ${-left} d`, due, days: left };
    if (left <= Math.min(7, Math.ceil(t.days / 4))) return { state: 'soon', label: left === 0 ? 'Due today' : `Due in ${left} d`, due, days: left };
    return { state: 'ok', label: `Due ${fmt(due)}`, due, days: left };
  }
  function expiryStatus(e) {
    const left = daysBetween(todayISO(), e.date);
    if (left < 0) return { state: 'over', label: `Expired ${-left} d ago`, days: left };
    if (left <= 30) return { state: 'soon', label: `Expires in ${left} d`, days: left };
    return { state: 'ok', label: fmt(e.date), days: left };
  }
  const chip = st => `<span class="chip ${st.state}">${esc(st.label)}</span>`;

  // ---------- Views ----------
  function setHeader(title, back) {
    $('#pageTitle').textContent = title;
    $('#backBtn').hidden = !back;
    $('#brand img').style.display = back ? 'none' : '';
  }
  function setTab(name) { document.querySelectorAll('#tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === name)); }

  function viewHome() {
    setHeader("Third Officer's Guide", false); setTab('home');
    const all = MAINT_TASKS.map(t => ({ t, st: taskStatus(t) }));
    const due = all.filter(x => x.st.state === 'over' || x.st.state === 'soon').sort((a, b) => a.st.days - b.st.days);
    const cnt = { over: 0, soon: 0, ok: 0, none: 0 }; all.forEach(x => cnt[x.st.state]++);
    const recorded = all.length - cnt.none;
    const pct = recorded ? Math.round(cnt.ok / recorded * 100) : 0;
    const exp = S.expiry.map(e => ({ e, st: expiryStatus(e) })).filter(x => x.st.state !== 'ok').sort((a, b) => a.st.days - b.st.days);
    const nm = (S.ship.name || '').trim();
    const ship = nm ? esc(/^(m\.?\s?[vt]|s\.?s|m\.?y)\b/i.test(nm) ? nm : (isTanker() ? 'MT ' : 'MV ') + nm) : '';
    const subBits = [S.ship.flag ? esc(S.ship.flag) + ' flag' : '', S.ship.type ? esc(shipTypeLabel(S.ship.type)) : ''].filter(Boolean);
    const sub = nm ? (subBits.join(' · ') || `<a href="#/settings">Add flag and ship type →</a>`) : `<a href="#/settings">Set up your ship profile →</a>`;
    const g = greeting();
    const qa = (href, ic, label, c, c2) => `<a href="${href}" class="qa" style="--c:${c};--c2:${c2}"><span class="qa-ico">${icon(ic)}</span><span>${label}</span></a>`;
    return `
    <section class="hero">
      <div class="hero-row">
        <div class="hero-text"><div class="hello">Hello ${esc(userName())},</div><div class="hello2">${g.text} <span aria-hidden="true">${g.emoji}</span></div>${ship ? `<div class="hero-ship">${ship}</div>` : ''}<div class="hero-sub">${sub}</div>
        <div class="hero-sub">${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div></div>
        <div class="ring" style="--p:${pct}" role="img" aria-label="${recorded ? pct + '% of recorded routines up to date' : 'No routines recorded yet'}"><b>${recorded ? pct + '%' : '—'}<small>${recorded ? 'UP TO DATE' : 'NO RECORDS'}</small></b></div>
      </div>
      <div class="hero-stats">
        <a class="hs" href="#/maintenance"><i style="background:#ff6b81"></i>${cnt.over} overdue</a>
        <a class="hs" href="#/maintenance"><i style="background:#ffc15e"></i>${cnt.soon} due soon</a>
        <a class="hs" href="#/maintenance"><i style="background:#3ee0a1"></i>${cnt.ok} on track</a>
        ${cnt.none ? `<a class="hs" href="#/maintenance"><i style="background:#cbd5e1"></i>${cnt.none} not recorded</a>` : ''}
      </div>
    </section>
    <section class="quick">
      ${qa('#/t/nav-takeover', 'compass', 'Take over watch', '#3b82f6', '#22d3ee')}
      ${qa('#/t/nav-handover', 'send', 'Hand over watch', '#06b6d4', '#14b8a6')}
      ${qa('#/t/olb-generator', 'book', 'Log entry', '#0ea5e9', '#6366f1')}
      ${qa('#/t/drill-report', 'bell', 'Drill report', '#eab308', '#f97316')}
      ${qa('#/t/port-generator', 'anchor', 'Crew list', '#8b5cf6', '#ec4899')}
      ${qa('#/bond?tab=issue', 'bottle', 'Issue beer', '#d97706', '#facc15')}
    </section>
    <section class="card">
      <div class="card-head"><h2>${icon('clock')} Due &amp; overdue</h2><a class="small" href="#/maintenance">Planner →</a></div>
      ${due.length ? `<ul class="list">${due.slice(0, 6).map(x => `<li><a href="#/maintenance"><span>${esc(x.t.title)}<br><span class="muted small">${esc(x.t.cat)}</span></span>${chip(x.st)}</a></li>`).join('')}</ul>` : `<p class="muted small">${recorded ? 'Nothing overdue or due this week. Well done.' : 'Record when you last did each routine in the <a href="#/maintenance">Planner</a> and this card will remind you.'}</p>`}
      ${exp.length ? `<ul class="list">${exp.slice(0, 4).map(x => `<li><a href="#/maintenance?tab=expiry"><span>${esc(x.e.label || x.e.type)}<br><span class="muted small">Expiry</span></span>${chip(x.st)}</a></li>`).join('')}</ul>` : ''}
    </section>
    <h2 class="sect-title">Sections</h2>
    <section class="grid">
      ${SECTIONS.map(s => { const n = s.route ? '' : topicsOf(s.id).length; return `<a class="tile" href="${s.route || '#/s/' + s.id}" style="--c:${s.color};--c2:${s.c2 || s.color}">
        <span class="tile-ico">${icon(s.icon)}</span><span class="tile-title">${esc(s.title)}</span><span class="tile-desc">${esc(s.desc)}</span>${n ? `<span class="tile-count">${n} topics</span>` : ''}</a>`; }).join('')}
    </section>
    <p class="disclaimer">A working aid. Your ship's SMS, PMS, manufacturers' manuals and Liberian flag requirements always take precedence.</p>`;
  }

  function viewSection(sid) {
    const s = section(sid); if (!s) return viewHome();
    setHeader(s.title, true); setTab('');
    const list = topicsOf(sid);
    return `<section class="sect-hero" style="--c:${s.color};--c2:${s.c2 || s.color}"><span class="tile-ico big">${icon(s.icon)}</span><div><h1>${esc(s.title)}</h1><p class="muted">${esc(s.desc)}</p></div></section>
    <ul class="list topics" style="--c:${s.color};--c2:${s.c2 || s.color}">${list.map((t, i) => {
      const cl = checklistProgress(t);
      const badge = t.custom && t.custom !== 'notes' && t.custom !== 'coastStations' ? '<span class="chip plain">Tool</span>' : t.fill ? '<span class="chip plain">Example</span>' : '';
      return `<li><a href="#/t/${t.id}"><span class="num">${i + 1}</span><span class="grow"><b>${esc(t.title)}</b><br><span class="muted small">${esc(t.summary || '')}</span></span>
      ${cl ? `<span class="chip ${cl.done ? (cl.done === cl.total ? 'done' : 'soon') : 'plain'}">${cl.done}/${cl.total}</span>` : badge || icon('chevron', 'dim')}</a></li>`;
    }).join('')}</ul>`;
  }

  function checklistProgress(t) {
    if (!t.checklists) return null;
    const total = t.checklists.reduce((n, g) => n + g.items.length, 0);
    const c = S.checks[t.id] || {};
    const done = t.checklists.reduce((n, g, gi) => n + g.items.filter((_, ii) => c[gi + '-' + ii]).length, 0);
    return { total, done };
  }

  const hintFor = (t, text) => { const H = window.HINTS && HINTS[t.id]; if (!H) return ''; const low = text.toLowerCase(); const h = H.find(([m]) => low.includes(m.toLowerCase())); return h ? h[1] : ''; };
  function renderFill(f) {
    const cell = c => String(c).replace(/\[(\d+)\]/g, '<i class="pin">$1</i>');
    const rows = f.rows.map(r => `<tr>${r.map(c => typeof c === 'object' && c ? `<td class="${c.cls || ''}" ${c.span ? `colspan="${c.span}"` : ''}>${cell(c.t)}</td>` : `<td>${cell(c)}</td>`).join('')}</tr>`).join('');
    return `<div class="fill"><div class="fill-title"><span class="tag">Example</span>${esc(f.title)}</div>
      <div class="paper ${f.narrow ? 'narrow' : ''}">${f.form ? `<div class="paper-head"><span>${esc(f.form)}</span><span>${esc(f.page || '')}</span></div>` : ''}${f.heading ? `<h4>${esc(f.heading)}</h4>` : ''}
      <table>${f.cols ? `<tr>${f.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>` : ''}${rows}</table>${f.after ? `<div style="margin-top:.5rem">${cell(f.after)}</div>` : ''}</div>
      ${f.narrow ? '' : '<div class="swipe-hint">Swipe sideways to see the whole page →</div>'}
      ${f.pins ? `<ol class="pins">${f.pins.map(p => `<li><span>${p}</span></li>`).join('')}</ol>` : ''}${f.note ? `<div class="fill-note">${f.note}</div>` : ''}</div>`;
  }
  function viewTopic(tid) {
    const t = topic(tid); if (!t) return viewHome();
    const s = section(t.section);
    setHeader(s.title, true); setTab('');
    const checks = S.checks[t.id] || {};
    const prog = checklistProgress(t);
    const hist = (S.history[t.id] || []).slice(-5).reverse();
    const jumps = [t.fill ? ['#fillSec', 'How to fill it in'] : null, t.checklists ? ['#clSec', 'Checklist'] : null].filter(Boolean);
    let html = `<article class="topic" style="--c:${s.color};--c2:${s.c2 || s.color}">
      <header class="topic-head"><div class="crumb"><a href="#/s/${s.id}">${icon(s.icon)} ${esc(s.title)}</a></div>
      <h1>${esc(t.title)}</h1>${t.summary ? `<p class="lead">${esc(t.summary)}</p>` : ''}
      ${t.refs ? `<div class="refs">${t.refs.map(r => `<span class="ref">${esc(r)}</span>`).join('')}</div>` : ''}</header>
      ${jumps.length && (t.body || t.fill) ? `<nav class="tool-chips">${jumps.map(([h, l]) => `<a href="javascript:void 0" data-jump="${h}">↓ ${l}</a>`).join('')}</nav>` : ''}
      ${t.body ? `<div class="body">${t.body}</div>` : ''}`;
    if (t.fill) html += `<h2 class="sect-title" id="fillSec">How to fill it in</h2>` + t.fill.map(renderFill).join('');
    if (t.checklists) {
      html += `<section class="cl-wrap"><div class="cl-head" id="clSec"><h2>${icon('check')} Checklist</h2><span class="cl-count" id="clCount">${prog.done}/${prog.total}</span></div>
      <div class="progress"><span id="clBar" style="width:${prog.total ? prog.done / prog.total * 100 : 0}%"></span></div>`;
      t.checklists.forEach((g, gi) => {
        html += `<h3 class="cl-group">${esc(g.title)}</h3><ul class="checklist">`;
        g.items.forEach((it, ii) => {
          const key = it.startsWith('!'); let text = key ? it.slice(1) : it; let hint = '';
          if (text.includes(' || ')) [text, hint] = text.split(' || ');
          hint = hint || hintFor(t, text);
          const k = gi + '-' + ii;
          html += `<li class="${key ? 'key' : ''}"><label><input type="checkbox" data-k="${k}" ${checks[k] ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="cl-text"><span class="cl-main">${esc(text)}${key ? '<span class="keytag">KEY</span>' : ''}</span>${hint ? `<span class="hint">${hint}</span>` : ''}</span></label></li>`;
        });
        html += `</ul>`;
      });
      html += `<textarea id="clNote" placeholder="Remarks / defects found (optional)"></textarea>
      <div class="cl-actions"><button class="btn primary" id="clSave">${icon('check')} Save as completed</button><button class="btn" id="clReset">Clear ticks</button></div></section>
      ${hist.length ? `<h3 class="cl-group">Recent records</h3><ul class="list compact">${hist.map(h => `<li><span>${fmt(h.date)} — ${h.done}/${h.total} items${h.note ? `<br><span class="muted small">${esc(h.note)}</span>` : ''}</span></li>`).join('')}</ul>` : ''}`;
    }
    if (t.psc) html += `<div class="callout warn"><b>Common PSC deficiencies</b><ul>${t.psc.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`;
    if (t.custom === 'notes') html += customNotes();
    if (t.custom === 'coastStations') html += customCoast();
    if (tool(t)) html += tool(t).view(A, t);
    html += `</article>`;
    return html;
  }

  function bindTopic(tid) {
    const t = topic(tid); if (!t) return;
    document.querySelectorAll('.checklist input').forEach(cb => cb.onchange = () => {
      S.checks[t.id] = S.checks[t.id] || {}; S.checks[t.id][cb.dataset.k] = cb.checked; save();
      const p = checklistProgress(t); $('#clCount').textContent = `${p.done}/${p.total}`; $('#clBar').style.width = (p.done / p.total * 100) + '%';
    });
    document.querySelectorAll('[data-jump]').forEach(a => a.onclick = () => { const el = $(a.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    if ($('#clSave')) $('#clSave').onclick = () => {
      const p = checklistProgress(t);
      if (!p.done && !confirm('No items are ticked. Save an empty record anyway?')) return;
      (S.history[t.id] = S.history[t.id] || []).push({ date: todayISO(), done: p.done, total: p.total, note: $('#clNote').value.trim() });
      // Mark linked planner tasks as done today (only for checklist groups that were ticked).
      const ticked = new Set(Object.keys(S.checks[t.id] || {}).filter(k => S.checks[t.id][k]).map(k => (t.checklists[+k.split('-')[0]] || {}).title));
      MAINT_TASKS.filter(m => m.topic === t.id && (!m.group || ticked.has(m.group))).forEach(m => { S.maint[m.id] = { last: todayISO() }; });
      S.checks[t.id] = {}; save(); toast('Saved. Planner updated.'); render();
    };
    if ($('#clReset')) $('#clReset').onclick = () => { S.checks[t.id] = {}; save(); render(); };
    bindNotes(); bindCoast();
    if (tool(t)) tool(t).bind(A, t);
  }

  // Notes
  function customNotes() {
    return `<h2>My notes</h2><textarea id="noteText" placeholder="Write a note (e.g. what the Master prefers in port papers)"></textarea>
    <button class="btn primary" id="noteAdd">${icon('plus')} Add note</button>
    <ul class="list compact">${S.notes.slice().reverse().map(n => `<li><span>${esc(n.text)}<br><span class="muted small">${fmt(n.date)}</span></span><button class="link danger" data-del-note="${n.id}">Delete</button></li>`).join('') || '<li class="muted small">No notes yet.</li>'}</ul>`;
  }
  function bindNotes() {
    if (!$('#noteAdd')) return;
    $('#noteAdd').onclick = () => { const v = $('#noteText').value.trim(); if (!v) return; S.notes.push({ id: uid(), date: todayISO(), text: v }); save(); render(); };
    document.querySelectorAll('[data-del-note]').forEach(b => b.onclick = () => { S.notes = S.notes.filter(n => n.id !== b.dataset.delNote); save(); render(); });
  }
  // Coast stations
  function customCoast() {
    return `<h2>My coast stations</h2>
    <div class="form grid2"><input id="csName" placeholder="Station name"><input id="csMmsi" placeholder="MMSI"><input id="csFreq" placeholder="Frequencies (kHz)"><input id="csNote" placeholder="Notes (accepts test calls?)"></div>
    <button class="btn primary" id="csAdd">${icon('plus')} Add station</button>
    <ul class="list compact">${S.coast.map(c => `<li><span><b>${esc(c.name)}</b> · MMSI ${esc(c.mmsi)}<br><span class="muted small">${esc(c.freq)} ${esc(c.note)}</span></span><button class="link danger" data-del-cs="${c.id}">Delete</button></li>`).join('') || '<li class="muted small">No stations saved yet.</li>'}</ul>`;
  }
  function bindCoast() {
    if (!$('#csAdd')) return;
    $('#csAdd').onclick = () => { const name = $('#csName').value.trim(); if (!name) return toast('Enter a station name');
      S.coast.push({ id: uid(), name, mmsi: $('#csMmsi').value.trim(), freq: $('#csFreq').value.trim(), note: $('#csNote').value.trim() }); save(); render(); };
    document.querySelectorAll('[data-del-cs]').forEach(b => b.onclick = () => { S.coast = S.coast.filter(c => c.id !== b.dataset.delCs); save(); render(); });
  }

  // ---------- Maintenance planner ----------
  function viewMaint(params) {
    setHeader('Maintenance', true); setTab('maintenance');
    const tab = params.get('tab') || 'planner';
    let html = `<div class="seg"><a href="#/maintenance" class="${tab === 'planner' ? 'on' : ''}">Planner</a><a href="#/maintenance?tab=expiry" class="${tab === 'expiry' ? 'on' : ''}">Expiry tracker</a></div>`;
    if (tab === 'planner') {
      const cats = [...new Set(MAINT_TASKS.map(t => t.cat))];
      const counts = { over: 0, soon: 0 }; MAINT_TASKS.forEach(t => { const s = taskStatus(t).state; if (counts[s] != null) counts[s]++; });
      html += `<div class="stats"><div class="stat over"><b>${counts.over}</b><span>Overdue</span></div><div class="stat soon"><b>${counts.soon}</b><span>Due soon</span></div><div class="stat"><b>${MAINT_TASKS.length}</b><span>Routines</span></div></div>`;
      cats.forEach(c => {
        html += `<h2 class="sect-title">${esc(c)}</h2><ul class="list maint">`;
        MAINT_TASKS.filter(t => t.cat === c).forEach(t => {
          const st = taskStatus(t); const rec = S.maint[t.id];
          html += `<li><div class="grow"><a href="#/t/${t.topic}"><b>${esc(t.title)}</b></a><br><span class="muted small">Every ${intervalLabel(t.days)}${t.ref ? ' · ' + esc(t.ref) : ''} · Last: ${rec ? fmt(rec.last) : '—'}</span></div>
          <div class="maint-act">${chip(st)}<button class="btn sm" data-done="${t.id}">Done today</button><input type="date" class="sm" data-date="${t.id}" value="${rec ? rec.last : ''}" aria-label="Last done date"></div></li>`;
        });
        html += `</ul>`;
      });
    } else {
      const list = S.expiry.map(e => ({ e, st: expiryStatus(e) })).sort((a, b) => a.st.days - b.st.days);
      html += `<div class="card"><h2>Add item</h2><div class="form grid2">
        <select id="exType">${EXPIRY_TYPES.map(x => `<option>${esc(x)}</option>`).join('')}</select>
        <input id="exLabel" placeholder="Label (e.g. Liferaft No. 2 stbd)"><input id="exDate" type="date"><button class="btn primary" id="exAdd">${icon('plus')} Add</button></div></div>
        <ul class="list maint">${list.map(x => `<li><div class="grow"><b>${esc(x.e.label || x.e.type)}</b><br><span class="muted small">${esc(x.e.type)} · ${fmt(x.e.date)}</span></div><div class="maint-act">${chip(x.st)}<button class="link danger" data-del-ex="${x.e.id}">Delete</button></div></li>`).join('') || '<li class="muted small">No items yet. Add flares, HRUs, liferaft service dates, EPIRB battery etc.</li>'}</ul>`;
    }
    return html;
  }
  const intervalLabel = d => d === 1 ? 'day' : d === 7 ? 'week' : d === 30 ? 'month' : d === 61 ? '2 months' : d === 91 ? '3 months' : d === 182 ? '6 months' : d + ' days';
  function bindMaint() {
    document.querySelectorAll('[data-done]').forEach(b => b.onclick = () => { S.maint[b.dataset.done] = { last: todayISO() }; save(); toast('Recorded as done today'); render(); });
    document.querySelectorAll('[data-date]').forEach(i => i.onchange = () => { if (i.value) { S.maint[i.dataset.date] = { last: i.value }; save(); render(); } });
    if ($('#exAdd')) $('#exAdd').onclick = () => { const d = $('#exDate').value; if (!d) return toast('Choose the expiry date');
      S.expiry.push({ id: uid(), type: $('#exType').value, label: $('#exLabel').value.trim(), date: d }); save(); render(); };
    document.querySelectorAll('[data-del-ex]').forEach(b => b.onclick = () => { S.expiry = S.expiry.filter(e => e.id !== b.dataset.delEx); save(); render(); });
  }

  // ---------- Bond & Beer ----------
  function viewBond(params) {
    setHeader('Bond & Beer', true); setTab('');
    const tab = params.get('tab') || 'issue'; const B = S.bond;
    const month = todayISO().slice(0, 7);
    let html = `<div class="seg"><a href="#/bond?tab=issue" class="${tab === 'issue' ? 'on' : ''}">Issue</a><a href="#/bond?tab=stock" class="${tab === 'stock' ? 'on' : ''}">Stock</a><a href="#/bond?tab=crew" class="${tab === 'crew' ? 'on' : ''}">Crew</a><a href="#/bond?tab=month" class="${tab === 'month' ? 'on' : ''}">Month</a></div>`;
    if (tab === 'issue') {
      const todays = B.issues.filter(x => x.date === todayISO());
      html += `<div class="card"><div class="card-head"><h2>Quick issue</h2><span class="small muted">Today: ${todays.reduce((n, x) => n + x.qty, 0)} items</span></div>
      ${B.crew.length && B.items.length ? `<div class="issue-form"><select id="isCrew">${B.crew.map(c => `<option value="${c.id}">${esc(c.rank)} — ${esc(c.name)}</option>`).join('')}</select>
      <select id="isItem">${B.items.map(i => `<option value="${i.id}">${esc(i.name)} (stock ${i.stock})</option>`).join('')}</select>
      <input id="isQty" type="number" min="1" value="1" inputmode="numeric"><button class="btn primary" id="isGo">${icon('check')} Issue</button></div>
      <p class="small muted">Company beer limit set to ${B.beerLimit} per person per day. Change it under Stock.</p>` : `<p>${B.crew.length ? 'Add a stock item first in the <a href="#/bond?tab=stock">Stock</a> tab.' : 'Add crew first in the <a href="#/bond?tab=crew">Crew</a> tab.'}</p>`}</div>
      <h2 class="sect-title">Today's issues</h2><ul class="list compact">${todays.slice().reverse().map(x => `<li><span>${esc(crewName(x.crew))} — ${x.qty} × ${esc(itemName(x.item))}</span><button class="link danger" data-undo="${x.id}">Undo</button></li>`).join('') || '<li class="muted small">None yet today.</li>'}</ul>
      <a class="card link-card" href="#/t/bond-rules">${icon('book')} Bond store and alcohol rules (STCW limits, customs)</a>`;
    } else if (tab === 'stock') {
      html += `<ul class="list maint">${B.items.map(i => `<li><div class="grow"><b>${esc(i.name)}</b><br><span class="muted small">Unit: ${esc(i.unit)}</span></div><div class="maint-act"><input type="number" class="sm" data-stock="${i.id}" value="${i.stock}" aria-label="Stock"><button class="link danger" data-del-item="${i.id}">Delete</button></div></li>`).join('')}</ul>
      <div class="card"><h2>Add item</h2><div class="form grid2"><input id="itName" placeholder="Item (e.g. Whisky 1 L)"><input id="itUnit" placeholder="Unit (bottle)"><input id="itStock" type="number" placeholder="Opening stock"><button class="btn primary" id="itAdd">${icon('plus')} Add</button></div></div>
      <div class="card"><h2>Beer limit per person per day</h2><div class="form grid2"><input id="beerLimit" type="number" min="0" value="${B.beerLimit}"><button class="btn" id="beerLimitSave">Save</button></div></div>`;
    } else if (tab === 'crew') {
      html += `<div class="card"><h2>Add crew member</h2><div class="form grid2"><input id="crName" placeholder="Name (as in passport)"><input id="crRank" placeholder="Rank (e.g. AB)"><button class="btn primary" id="crAdd">${icon('plus')} Add</button></div></div>
      <ul class="list compact">${B.crew.map(c => `<li><span><b>${esc(c.rank)}</b> — ${esc(c.name)}</span><button class="link danger" data-del-crew="${c.id}">Remove</button></li>`).join('') || '<li class="muted small">No crew yet.</li>'}</ul>`;
    } else {
      const rows = B.crew.map(c => { const m = B.issues.filter(x => x.crew === c.id && x.date.startsWith(month)); return { c, by: B.items.map(i => m.filter(x => x.item === i.id).reduce((n, x) => n + x.qty, 0)) }; });
      html += `<h2 class="sect-title">${new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} — issues per crew</h2>
      <div class="tablewrap"><table><tr><th>Crew</th>${B.items.map(i => `<th>${esc(i.name)}</th>`).join('')}</tr>${rows.map(r => `<tr><td>${esc(r.c.rank)} ${esc(r.c.name)}</td>${r.by.map(n => `<td>${n}</td>`).join('')}</tr>`).join('')}</table></div>
      <button class="btn" onclick="window.print()">Print / save as PDF</button>`;
    }
    return html;
  }
  const crewName = id => { const c = S.bond.crew.find(x => x.id === id); return c ? `${c.rank} ${c.name}` : '?'; };
  const itemName = id => { const i = S.bond.items.find(x => x.id === id); return i ? i.name : '?'; };
  function bindBond() {
    const B = S.bond;
    if ($('#isGo')) $('#isGo').onclick = () => {
      const crew = $('#isCrew').value, item = $('#isItem').value, qty = Math.max(1, parseInt($('#isQty').value, 10) || 1);
      const it = B.items.find(i => i.id === item);
      if (!it) return toast('Add a stock item first (Stock tab)');
      if (item === 'beer') { const today = B.issues.filter(x => x.crew === crew && x.item === 'beer' && x.date === todayISO()).reduce((n, x) => n + x.qty, 0);
        if (today + qty > B.beerLimit && !confirm(`This exceeds the beer limit (${B.beerLimit}/day). Issue anyway?`)) return; }
      if (it.stock < qty && !confirm('Stock would go below zero. Issue anyway?')) return;
      it.stock -= qty; B.issues.push({ id: uid(), date: todayISO(), crew, item, qty }); save(); toast(`Issued ${qty} × ${it.name}`); render();
    };
    document.querySelectorAll('[data-undo]').forEach(b => b.onclick = () => { const x = B.issues.find(i => i.id === b.dataset.undo); const it = B.items.find(i => i.id === x.item); if (it) it.stock += x.qty; B.issues = B.issues.filter(i => i !== x); save(); render(); });
    document.querySelectorAll('[data-stock]').forEach(i => i.onchange = () => { B.items.find(x => x.id === i.dataset.stock).stock = parseInt(i.value, 10) || 0; save(); toast('Stock updated'); });
    document.querySelectorAll('[data-del-item]').forEach(b => b.onclick = () => { if (confirm('Delete this item?')) { B.items = B.items.filter(x => x.id !== b.dataset.delItem); save(); render(); } });
    if ($('#itAdd')) $('#itAdd').onclick = () => { const n = $('#itName').value.trim(); if (!n) return; B.items.push({ id: uid(), name: n, unit: $('#itUnit').value.trim() || 'pc', stock: parseInt($('#itStock').value, 10) || 0 }); save(); render(); };
    if ($('#beerLimitSave')) $('#beerLimitSave').onclick = () => { B.beerLimit = parseInt($('#beerLimit').value, 10) || 0; save(); toast('Saved'); };
    if ($('#crAdd')) $('#crAdd').onclick = () => { const n = $('#crName').value.trim(); if (!n) return; B.crew.push({ id: uid(), name: n, rank: $('#crRank').value.trim() || '—' }); save(); render(); };
    document.querySelectorAll('[data-del-crew]').forEach(b => b.onclick = () => { B.crew = B.crew.filter(c => c.id !== b.dataset.delCrew); save(); render(); });
  }

  // ---------- Search ----------
  function viewSearch(params) {
    setHeader('Search', true); setTab('search');
    const q = (params.get('q') || '').trim();
    let html = `<form id="searchForm" class="searchbar">${icon('search')}<input id="q" type="search" placeholder="Search e.g. liferaft, CO2, NAVTEX, FAL 5" value="${esc(q)}" autofocus></form>`;
    if (q) {
      const words = q.toLowerCase().split(/\s+/);
      const strip = h => (h || '').replace(/<[^>]+>/g, ' ');
      const hits = TOPICS.filter(t => !t.tanker || isTanker()).map(t => {
        const hay = [t.title, t.summary, strip(t.body), (t.refs || []).join(' '), (t.checklists || []).map(g => g.items.join(' ')).join(' ')].join(' ').toLowerCase();
        const score = words.every(w => hay.includes(w)) ? words.reduce((n, w) => n + (t.title.toLowerCase().includes(w) ? 5 : 1), 0) : 0;
        return { t, score };
      }).filter(x => x.score).sort((a, b) => b.score - a.score);
      html += `<p class="small muted">${hits.length} result${hits.length === 1 ? '' : 's'}</p><ul class="list topics">${hits.map(x => `<li><a href="#/t/${x.t.id}"><span class="grow"><b>${esc(x.t.title)}</b><br><span class="muted small">${esc(section(x.t.section).title)} · ${esc(x.t.summary || '')}</span></span>${icon('chevron', 'dim')}</a></li>`).join('')}</ul>`;
    } else {
      html += `<div class="suggest">${['Lifeboat', 'Liferaft', 'Immersion suit', 'SCBA', 'EPIRB', 'DSC distress', 'NAVTEX', 'Log book', 'Drill report', 'FAL', 'Crew change', 'Allotment', 'Piracy', 'Singapore', 'eNOA'].map(w => `<a class="chip plain" href="#/search?q=${encodeURIComponent(w)}">${w}</a>`).join('')}</div>`;
    }
    return html;
  }
  function bindSearch() { const f = $('#searchForm'); if (f) f.onsubmit = e => { e.preventDefault(); location.hash = '#/search?q=' + encodeURIComponent($('#q').value); }; }

  // ---------- Settings ----------
  const SHIP_TYPES = { bulk: 'Bulk carrier', container: 'Container ship', general: 'General cargo', oiltanker: 'Oil tanker', chemtanker: 'Chemical tanker', gastanker: 'Gas tanker', other: 'Other' };
  const shipTypeLabel = k => SHIP_TYPES[k] || k;
  function viewSettings() {
    setHeader('Settings', true); setTab('settings');
    const sh = S.ship;
    return `<div class="card"><h2>${icon('user')} Your name</h2><div class="form grid2"><input id="usName" value="${esc((S.user && S.user.name) || '')}" placeholder="e.g. Kartik" maxlength="30" aria-label="Your name"><button class="btn primary" id="usSave">${icon('check')} Save</button></div><p class="small muted">Shown on the home screen: “Hello ${esc(userName())}, ${greeting().text.toLowerCase()}”.</p></div>
    <div class="card"><h2>${icon('ship')} Ship profile</h2><div class="form">
      <label>Ship name<input id="shName" value="${esc(sh.name)}" placeholder="e.g. OCEAN STAR"></label>
      <div class="grid2"><label>IMO no.<input id="shImo" value="${esc(sh.imo)}" inputmode="numeric"></label><label>Call sign<input id="shCs" value="${esc(sh.callsign)}"></label></div>
      <div class="grid2"><label>MMSI<input id="shMmsi" value="${esc(sh.mmsi)}" inputmode="numeric"></label><label>Flag<input id="shFlag" value="${esc(sh.flag)}"></label></div>
      <div class="grid2"><label>Ship type<select id="shType">${Object.entries(SHIP_TYPES).map(([k, v]) => `<option value="${k}" ${sh.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>GMDSS sea areas<input id="shAreas" value="${esc(sh.areas)}"></label></div>
      <button class="btn primary" id="shSave">${icon('check')} Save profile</button></div>
      <p class="small muted">Tanker types show extra tanker-only topics (deck foam, inert gas, pump room).</p></div>
    <div class="card"><h2>Backup</h2><p class="small muted">All your data is stored only on this phone. Export a backup file regularly and keep it safe (e.g. email it to yourself when in port).</p>
      <div class="row"><button class="btn" id="bkExport">Export backup</button><label class="btn">Import backup<input type="file" id="bkImport" accept="application/json" hidden></label></div></div>
    <div class="card"><h2>About</h2><p class="small">Third Officer's Guide v0.4 — works fully offline once installed.<br>Content is based on SOLAS, the LSA and FSS Codes, IMO circulars, STCW, ISPS, MPA Singapore and USCG (33 CFR) public sources. Always follow your ship's SMS, PMS, manufacturers' manuals and Liberian flag requirements.</p>
      <button class="btn danger" id="wipe">Erase all data on this phone</button></div>`;
  }
  function bindSettings() {
    if (!$('#shSave')) return;
    $('#usSave').onclick = () => { S.user = { name: $('#usName').value.trim().slice(0, 30) }; save(); toast(`Hello ${userName()}! Name saved`); render(); };
    $('#shSave').onclick = () => { Object.assign(S.ship, { name: $('#shName').value.trim(), imo: $('#shImo').value.trim(), callsign: $('#shCs').value.trim(), mmsi: $('#shMmsi').value.trim(), flag: $('#shFlag').value.trim(), type: $('#shType').value, areas: $('#shAreas').value.trim() }); save(); toast('Ship profile saved'); };
    $('#bkExport').onclick = () => { if (NATIVE) { NATIVE.saveFile(`third-officer-backup-${todayISO()}.json`, 'application/json', JSON.stringify(S, null, 1)); return; } const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `third-officer-backup-${todayISO()}.json`; a.click(); };
    $('#bkImport').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(txt => { try { const d = JSON.parse(txt); if (!d || typeof d !== 'object' || Array.isArray(d) || !('checks' in d || 'bond' in d || 'maint' in d)) throw new Error('bad'); if (!confirm('Replace all data on this phone with the backup?')) return; S = Object.assign(defaults(), d); save(); applyTheme(); toast('Backup restored'); render(); } catch (err) { alert('This file is not a valid backup.'); } }); };
    $('#wipe').onclick = () => { if (confirm('Erase ALL data (ticks, records, bond, notes)? This cannot be undone.')) { localStorage.removeItem(KEY); S = defaults(); applyTheme(); render(); } };
  }

  // ---------- Router ----------
  function render() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?'); const params = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const v = $('#view'); let html, bind = () => {};
    if (!parts.length) html = viewHome();
    else if (parts[0] === 's') html = viewSection(parts[1]);
    else if (parts[0] === 't') { html = viewTopic(parts[1]); bind = () => bindTopic(parts[1]); }
    else if (parts[0] === 'maintenance') { html = viewMaint(params); bind = bindMaint; }
    else if (parts[0] === 'bond') { html = viewBond(params); bind = bindBond; }
    else if (parts[0] === 'search') { html = viewSearch(params); bind = bindSearch; }
    else if (parts[0] === 'settings') { html = viewSettings(); bind = bindSettings; }
    else html = viewHome();
    v.innerHTML = html; bind();
  }
  let lastHash = '';
  window.addEventListener('hashchange', () => { render(); if (location.hash.split('?')[0] !== lastHash) window.scrollTo(0, 0); lastHash = location.hash.split('?')[0]; });
  applyTheme(); render(); splash();
  function splash() {
    if (sessionStorage.getItem('tog.splash') || /[?&]nosplash/.test(location.search)) return;
    sessionStorage.setItem('tog.splash', '1');
    const g = greeting(); const el = document.createElement('div'); el.id = 'splash'; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="sp-in"><img src="icons/icon.svg" alt="" width="96" height="96"><div class="sp-hello">Hello ${esc(userName())},</div><div class="sp-greet">${g.text} <span aria-hidden="true">${g.emoji}</span></div><div class="sp-sub">Third Officer's Guide · ready offline</div></div>`;
    document.body.appendChild(el);
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 450); };
    el.onclick = close; setTimeout(close, 1900);
  }

  // Offline support
  if (!NATIVE && 'serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
