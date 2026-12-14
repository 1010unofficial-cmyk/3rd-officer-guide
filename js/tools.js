/* Interactive tools used inside topics: log entry writer, drill report writer, port papers.
   Each tool: { view(A, t) -> html, bind(A, t) }. A is the small API passed by app.js. */
(function () {
  'use strict';
  const T = window.TOOLS = {};
  const val = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const nowHM = () => new Date().toTimeString().slice(0, 5);
  const dmy = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };

  // ======================= Log entry writer =======================
  const OK = 'All found satisfactory';
  const LOG = [
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'lsa-weekly', title: 'Weekly LSA/FFA inspection',
      f: [['date', 'Date', 'date'], ['boats', 'Boats', 'Both lifeboats moved from stowed position and engines run ahead and astern'], ['rem', 'Result', OK]],
      t: v => `${dmy(v.date)}: Weekly inspection of all LSA/FFA equipment carried out as per SOLAS Ch. III Reg. 20.6 and Ch. II-2 Reg. 14. ${v.boats}. General emergency alarm tested. ${v.rem}.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'lsa-monthly', title: 'Monthly LSA/FFA inspection',
      f: [['date', 'Date', 'date'], ['rem', 'Result', OK]],
      t: v => `${dmy(v.date)}: Monthly inspection of all LSA/FFA equipment carried out as per SOLAS Ch. III Reg. 20.7 and Ch. II-2 Reg. 14, using the ship's checklist. ${v.rem}.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'drill', title: 'Drill (fire / abandon ship / other)',
      f: [['date', 'Date', 'date'], ['from', 'Start (LT)', '1000'], ['to', 'End (LT)', '1100'], ['pos', 'Position / place', 'at sea, posn 12°34\'N 056°07\'E'], ['type', 'Drill(s)', 'Fire in galley and abandon ship drill'], ['muster', 'Muster time (min)', '4'], ['det', 'Details', 'Emergency fire pump started, 2 jets of water. SCBA used by 2 persons. Lifeboats lowered to embarkation deck, engines run, emergency lighting tested'], ['rem', 'Result', OK]],
      t: v => `${dmy(v.date)} ${v.from}–${v.to} LT, ${v.pos}: ${v.type} carried out as per drill schedule and SOLAS Ch. III Reg. 19. All crew mustered in ${v.muster} min. ${v.det}. ${v.rem}.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'lowering', title: 'Lifeboats lowered & manoeuvred in water',
      f: [['date', 'Date', 'date'], ['place', 'Place', 'at anchor, [port] anchorage'], ['boats', 'Boats', 'both lifeboats'], ['rem', 'Result', OK]],
      t: v => `${dmy(v.date)}, ${v.place}: Abandon ship drill and 3-monthly lowering of ${v.boats} into the water carried out as per SOLAS Ch. III Reg. 19.3.3. Boats manoeuvred in the water with assigned operating crew. ${v.rem}.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'enclosed', title: 'Enclosed space entry & rescue drill',
      f: [['date', 'Date', 'date'], ['space', 'Space', 'forepeak store'], ['eq', 'Equipment used', 'gas detector, SCBA, EEBD, rescue tripod and stretcher'], ['rem', 'Result', OK]],
      t: v => `${dmy(v.date)}: Enclosed space entry and rescue drill carried out in ${v.space} as per SOLAS Ch. III Reg. 19.3.6. Equipment used: ${v.eq}. ${v.rem}.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'training', title: 'On-board training',
      f: [['date', 'Date', 'date'], ['topic', 'Training on', 'SCBA, EEBD, pyrotechnics and line-throwing apparatus']],
      t: v => `${dmy(v.date)}: Training carried out on ${v.topic} as per drill schedule and SOLAS Ch. III Reg. 19.4.` },
    { g: 'Official Log Book — Part C (drills & inspections)', id: 'nodrill', title: 'Drill not held (reason)',
      f: [['date', 'Date', 'date'], ['type', 'Drill', 'Abandon ship drill'], ['why', 'Reason', 'vessel rolling and pitching heavily, unsafe to carry out drill']],
      t: v => `${dmy(v.date)}: ${v.type} not carried out as scheduled: ${v.why}. Drill will be carried out at the next suitable opportunity.` },
    { g: 'Official Log Book — Part D (steering gear)', id: 'steer', title: 'Pre-departure steering gear test',
      f: [['date', 'Date', 'date'], ['port', 'Port', ''], ['from', 'From (LT)', ''], ['to', 'To (LT)', '']],
      t: v => `${dmy(v.date)}, ${v.from}–${v.to} LT, pre-departure ${v.port}: Steering gear alarms, tests and checks carried out as per SOLAS Ch. V Reg. 26. All found satisfactory and in good working order.` },
    { g: 'Official Log Book — Part D (steering gear)', id: 'emsteer', title: 'Emergency steering drill',
      f: [['date', 'Date', 'date'], ['from', 'From (LT)', ''], ['to', 'To (LT)', '']],
      t: v => `${dmy(v.date)}, ${v.from}–${v.to} LT: Emergency steering drill carried out as per SOLAS Ch. V Reg. 26.4: direct control from the steering gear compartment, communication with the bridge, gyro repeater reading and change-over of power units checked. All found satisfactory.` },
    { g: 'Official Log Book — Parts F & G (MLC weekly)', id: 'accom', title: 'Weekly accommodation inspection',
      f: [['date', 'Date', 'date'], ['time', 'Time', '1030'], ['by', 'Inspected by', 'Master / Chief Officer']],
      t: v => `${dmy(v.date)} ${v.time} LT (${v.by}): All accommodation spaces, stores and crew cabins inspected. All found in neat, clean and good hygienic condition.` },
    { g: 'Official Log Book — Parts F & G (MLC weekly)', id: 'food', title: 'Weekly food & water inspection',
      f: [['date', 'Date', 'date'], ['by', 'Inspected by', 'Master / Chief Cook']],
      t: v => `${dmy(v.date)} (${v.by}): Galley, dry provision store and refrigerated rooms checked. All found clean and in hygienic condition. Sufficient stock of food and drinking water on board.` },
    { g: 'Official Log Book — Part I (narrative)', id: 'signoff', title: 'Crew signed off',
      f: [['date', 'Date', 'date'], ['refs', 'Ref. no(s). (from Part III.A)', '27 & 28'], ['port', 'Port', '']],
      t: v => `${dmy(v.date)}, ${v.port}: This is to put on record that the crew of Ref. No. ${v.refs} signed off at ${v.port}.` },
    { g: 'Official Log Book — Part I (narrative)', id: 'command', title: 'Change of command',
      f: [['date', 'Date', 'date'], ['time', 'Time (LT)', '0830'], ['utc', 'Zone (e.g. UTC+9)', 'UTC+8'], ['place', 'Place', 'securely moored at [berth], [port]'], ['name', 'Incoming Master', 'Capt. ']],
      t: v => `${dmy(v.date)}: Please note that command of the vessel was handed over to ${v.name} on ${dmy(v.date)} at ${v.time} LT (${v.utc}) while the vessel was safely afloat and ${v.place}, to his/her entire satisfaction. (Signed by the off-signing and incoming Masters.)` },
    { g: 'Official Log Book — Part I (narrative)', id: 'marsec', title: 'MARSEC level change / high risk area',
      f: [['date', 'Date', 'date'], ['time', 'Time', '1230 UTC'], ['pos', 'Position', ''], ['event', 'Event', 'Vessel entered the high risk area'], ['from', 'From level', '1'], ['to', 'To level', '3']],
      t: v => `${dmy(v.date)} ${v.time}, posn ${v.pos}: ${v.event}. MARSEC level changed from level ${v.from} to level ${v.to}. Notification sent to all parties (flag, company/CSO). Security and hardening measures taken as per SSP and BMP. Position reports sent at regular intervals.` },
    { g: 'Official Log Book — Part I (narrative)', id: 'search', title: 'Security search / pre-departure check',
      f: [['date', 'Date', 'date'], ['time', 'Time', ''], ['port', 'Port', ''], ['what', 'Check', 'Stowaway and contraband search and pre-departure security check']],
      t: v => `${dmy(v.date)} ${v.time} LT, ${v.port}: ${v.what} carried out as per SSP. No stowaways or unauthorised items found. All crew on board and accounted for.` },
    { g: 'Official Log Book — Part B (departure)', id: 'draft', title: 'Draft & freeboard on departure',
      f: [['date', 'Date', 'date'], ['port', 'Port', ''], ['fwd', 'Draft fwd (m)', ''], ['aft', 'Draft aft (m)', ''], ['fb', 'Mean freeboard (mm)', ''], ['zone', 'Load line zone', 'Tropical']],
      t: v => `Port of departure: ${v.port}; date ${dmy(v.date)}; draft FWD ${v.fwd} m, AFT ${v.aft} m; mean freeboard ${v.fb} mm; governing load line: ${v.zone}.` },
    { g: 'GMDSS Radio Log', id: 'gm-daily', title: 'Daily test',
      f: [['date', 'Date', 'date'], ['utc', 'Time (UTC)', '0600'], ['pos', 'Position', ''], ['navarea', 'NAVAREA / METAREA', 'IX'], ['or', 'Ocean region', 'IOR'], ['von', 'Battery off-load (V)', '26.0'], ['voff', 'Battery on-load (V)', '25.9']],
      t: v => `${dmy(v.date)} ${v.utc}Z  Daily test. Posn: ${v.pos}.\n→ Self-test of VHF, MF/HF, Sat-C No. 1 & 2, AIS and NAVTEX carried out. All found satisfactory.\n→ Sat-C No. 1 & 2: NAVAREA "${v.navarea}" and Ocean Region "${v.or}" selected. Found in order.\n→ GMDSS battery off/on-load tested ${v.von} V / ${v.voff} V. Found in good working order.\n→ All GMDSS equipment and printers found in good working order with sufficient paper.` },
    { g: 'GMDSS Radio Log', id: 'gm-vhf', title: 'Weekly VHF DSC test',
      f: [['date', 'Date', 'date'], ['utc', 'Time (UTC)', '']],
      t: v => `${dmy(v.date)} ${v.utc}Z  VHF DSC test carried out by sending test call to own vessel VHF No. 1 → No. 2 and VHF No. 2 → No. 1 on DSC Ch 70. Found satisfactory.` },
    { g: 'GMDSS Radio Log', id: 'gm-mfhf', title: 'Weekly MF/HF DSC test call',
      f: [['date', 'Date', 'date'], ['utc', 'Time (UTC)', ''], ['stn', 'Coast station', ''], ['mmsi', 'MMSI', '00'], ['freq', 'Frequency (kHz)', '8414.5'], ['ack', 'Acknowledged?', 'select:Ack received|No ack received']],
      t: v => `${dmy(v.date)} ${v.utc}Z  MF/HF DSC test call sent to coast station "${v.stn}" MMSI ${v.mmsi} on ${v.freq} kHz. ${v.ack}.` },
    { g: 'GMDSS Radio Log', id: 'gm-port', title: 'Portable survival craft VHF test',
      f: [['date', 'Date', 'date'], ['n', 'Number of sets', '3'], ['ch', 'Channels', '6, 13 & 16']],
      t: v => `${dmy(v.date)}  All ${v.n} portable survival craft VHF tested on Ch ${v.ch}. Spare (lithium) batteries expiry and seal checked, seal intact. Wear line checked. All found in order.` },
    { g: 'GMDSS Radio Log', id: 'gm-monthly', title: 'Monthly tests',
      f: [['date', 'Date', 'date'], ['utc', 'Time (UTC)', ''], ['epirb', 'EPIRB battery / HRU expiry', ''], ['sart', 'SART battery expiry', '']],
      t: v => `${dmy(v.date)} ${v.utc}Z  Monthly test.\n→ Sat-C No. 1 & 2: PV test carried out, distress button test carried out, test message sent and delivered. All found satisfactory.\n→ EPIRB: self-test carried out; HRU, mounting and expiry dates checked (${v.epirb}). Found in good order.\n→ SART/AIS-SART: visually checked, self-test carried out; battery expiry ${v.sart}. Found in good order.\n→ GMDSS batteries: physical condition, connections and compartment checked. Aerials, antennas and insulators inspected. All found in good condition.` },
    { g: 'GMDSS Radio Log', id: 'gm-msi', title: 'MSI received (nav warning / weather)',
      f: [['utc', 'Time (UTC)', ''], ['stn', 'From (LES / NAVTEX stn)', ''], ['kind', 'Type', 'select:NAVAREA nav warning|Coastal nav warning (NAVTEX)|Weather forecast|Gale warning|SAR / piracy information'], ['no', 'Number / area', ''], ['act', 'Action', 'Plotted on ECDIS / noted']],
      t: v => `${v.utc}Z  ${v.stn} → CQ: Rcvd ${v.kind} ${v.no}. ${v.act}.` },
    { g: 'GMDSS Radio Log', id: 'gm-distress', title: 'Distress alert received',
      f: [['utc', 'Time (UTC)', ''], ['freq', 'Received on', 'VHF Ch 70'], ['from', 'From (ship / MMSI)', ''], ['pos', 'Position given', ''], ['nat', 'Nature', 'undesignated'], ['ack', 'Acknowledged by', 'coast station']],
      t: v => `${v.utc}Z  Rcvd DSC distress alert on ${v.freq} from ${v.from}, posn ${v.pos}, nature: ${v.nat}. Alert acknowledged by ${v.ack}. Listening watch kept on the associated voice channel. Master and OOW informed.` },
    { g: 'GMDSS Radio Log', id: 'gm-portwatch', title: 'In port / alongside status',
      f: [['date', 'Date', 'date'], ['utc', 'Time (UTC)', ''], ['what', 'Situation', 'Vessel all fast alongside'], ['status', 'Equipment status', 'MF/HF switched off. AIS and VHF on low power. GMDSS station unmanned.']],
      t: v => `${dmy(v.date)} ${v.utc}Z  ${v.what}. ${v.status}` }
  ];
  const memo = {};
  T.logGen = {
    view(A) {
      const cur = memo._sel || LOG[0].id; const tp = LOG.find(x => x.id === cur) || LOG[0];
      const groups = [...new Set(LOG.map(x => x.g))];
      const v = memo[tp.id] || {};
      const field = ([k, label, ph]) => {
        const id = 'lg_' + k; const value = v[k] != null ? v[k] : (ph === 'date' ? A.todayISO() : (ph && ph.length > 12 && !ph.startsWith('select:') && !/^\[|^at |^posn/.test(ph) ? ph : ''));
        if (ph === 'date') return `<label>${A.esc(label)}<input type="date" id="${id}" data-k="${k}" value="${A.esc(value)}"></label>`;
        if (ph && ph.startsWith('select:')) return `<label>${A.esc(label)}<select id="${id}" data-k="${k}">${ph.slice(7).split('|').map(o => `<option ${o === value ? 'selected' : ''}>${A.esc(o)}</option>`).join('')}</select></label>`;
        return `<label>${A.esc(label)}<input id="${id}" data-k="${k}" value="${A.esc(value)}" placeholder="${A.esc(ph || '')}"></label>`;
      };
      return `<div class="card"><label>Entry<select id="lgSel">${groups.map(g => `<optgroup label="${A.esc(g)}">${LOG.filter(x => x.g === g).map(x => `<option value="${x.id}" ${x.id === tp.id ? 'selected' : ''}>${A.esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <div class="form grid2 lg-fields">${tp.f.map(field).join('')}</div>
        <label>Text to copy into the log<textarea id="lgOut" class="mono" rows="6"></textarea></label>
        <div class="row"><button class="btn primary" id="lgCopy">${A.icon('check')} Copy text</button><button class="btn" id="lgCaps">CAPITALS</button><button class="btn" id="lgReset">Reset fields</button></div>
        <p class="small muted">Check every fact before you write it in ink. The Master signs, and in most parts one other officer or crew member signs too.</p></div>`;
    },
    bind(A) {
      const sel = document.getElementById('lgSel'); if (!sel) return;
      const tp = LOG.find(x => x.id === sel.value);
      const update = () => { const v = {}, o = {}; tp.f.forEach(([k]) => { v[k] = val('lg_' + k); o[k] = v[k] || '____'; }); memo[tp.id] = v; document.getElementById('lgOut').value = tp.t(o); };
      document.querySelectorAll('.lg-fields [data-k]').forEach(el => { el.oninput = update; el.onchange = update; });
      sel.onchange = () => { memo._sel = sel.value; A.render(); };
      document.getElementById('lgCopy').onclick = () => { const o = document.getElementById('lgOut'); o.select(); (navigator.clipboard ? navigator.clipboard.writeText(o.value) : Promise.reject()).then(() => A.toast('Copied'), () => { document.execCommand('copy'); A.toast('Copied'); }); };
      document.getElementById('lgCaps').onclick = () => { const o = document.getElementById('lgOut'); o.value = o.value.toUpperCase(); };
      document.getElementById('lgReset').onclick = () => { delete memo[tp.id]; A.render(); };
      update();
    }
  };

  // ======================= Drill report writer =======================
  const DRILL_TYPES = [['Abandon ship', 'm-dr-abandon'], ['Fire', 'm-dr-fire'], ['Enclosed space entry & rescue', 'm-dr-enclosed'], ['Lifeboat launched in water', 'm-dr-lifeboat'], ['Rescue boat', 'm-dr-rescue'], ['Emergency steering', 'm-dr-steering'], ['Security (ISPS)', 'm-dr-isps'], ['Oil spill / SOPEP'], ['Man overboard'], ['Medical / CPR'], ['Flooding'], ['Collision / grounding'], ['Blackout'], ['Piracy / citadel'], ['Helicopter'], ['Gas leak / ESD (LNG fuel)'], ['Other']];
  const EVAL = ['Alarm heard in all spaces', 'All crew mustered in time; head count correct', 'Lifejackets / PPE worn correctly', 'Communications (radios, PA) effective', 'Equipment worked as intended', 'Team leaders knew their duties', 'Emergency lighting tested (abandon ship)', 'Lessons from last drill applied'];
  let draft = null;
  const blank = A => ({ id: A.uid(), no: '', date: A.todayISO(), pos: '', types: [], scenario: '', start: '', end: '', muster: '', total: '', absent: '', safety: '', equip: '', events: '', eval: {}, good: '', improve: '', debrief: '' });
  const drillText = d => `${dmy(d.date)} ${d.start}–${d.end} LT${d.pos ? ', ' + d.pos : ''}: ${d.types.join(' and ') || 'Drill'} drill carried out as per drill schedule${d.scenario ? ' (scenario: ' + d.scenario + ')' : ''}. ${d.muster ? 'All crew mustered in ' + d.muster + ' min. ' : ''}${d.equip ? 'Equipment used: ' + d.equip + '. ' : ''}Debriefing held. All found satisfactory.`;
  const drillPrint = (A, d) => `<h1>Drill / training evaluation report</h1>
    <table class="pt"><tr><th>Drill no.</th><td>${A.esc(d.no)}</td><th>Date</th><td>${dmy(d.date)}</td></tr>
    <tr><th>Ship</th><td>${A.esc(A.S.ship.name)}</td><th>Position / place</th><td>${A.esc(d.pos)}</td></tr>
    <tr><th>Type</th><td colspan="3">${A.esc(d.types.join(', '))}</td></tr>
    <tr><th>Scenario / location</th><td colspan="3">${A.esc(d.scenario)}</td></tr>
    <tr><th>Start</th><td>${A.esc(d.start)}</td><th>End</th><td>${A.esc(d.end)}</td></tr>
    <tr><th>Time to muster (min)</th><td>${A.esc(d.muster)}</td><th>Participants</th><td>${A.esc(d.total)}</td></tr>
    <tr><th>Absentees (reason)</th><td colspan="3">${A.esc(d.absent)}</td></tr>
    <tr><th>Safety precautions</th><td colspan="3">${A.esc(d.safety)}</td></tr>
    <tr><th>Equipment used</th><td colspan="3">${A.esc(d.equip)}</td></tr></table>
    <h2>Sequence of events</h2><pre>${A.esc(d.events)}</pre>
    <h2>Evaluation</h2><table class="pt">${EVAL.map((q, i) => `<tr><td>${A.esc(q)}</td><td>${d.eval[i] === 'y' ? 'Yes' : d.eval[i] === 'n' ? 'No' : '—'}</td></tr>`).join('')}</table>
    <h2>What went well</h2><p>${A.esc(d.good)}</p><h2>To improve / actions</h2><p>${A.esc(d.improve)}</p><h2>Debriefing</h2><p>${A.esc(d.debrief)}</p>
    <p style="margin-top:40px">Drill conducted by: ____________________ &nbsp;&nbsp; Master: ____________________</p>`;
  T.drillReport = {
    view(A) {
      const S = A.S; S.drills = S.drills || [];
      const d = draft = draft || blank(A);
      const inp = (k, label, ph, type) => `<label>${A.esc(label)}<input id="dr_${k}" ${type ? `type="${type}"` : ''} value="${A.esc(d[k])}" placeholder="${A.esc(ph || '')}"></label>`;
      const ta = (k, label, ph, rows) => `<label>${A.esc(label)}<textarea id="dr_${k}" rows="${rows || 3}" placeholder="${A.esc(ph || '')}">${A.esc(d[k])}</textarea></label>`;
      return `<div class="card"><h2>New drill report</h2>
      <div class="form grid2">${inp('no', 'Drill no.', 'e.g. 12/2026')}${inp('date', 'Date', '', 'date')}${inp('pos', 'Position / place', 'at sea / port')}${inp('scenario', 'Scenario / location', 'e.g. fire in paint store')}${inp('start', 'Start (LT)', '1000')}${inp('end', 'End (LT)', '1100')}${inp('muster', 'Time to muster (min)', '4')}${inp('total', 'No. of participants', '')}</div>
      <h3 class="cl-group">Type of drill</h3><div class="chips">${DRILL_TYPES.map(([n]) => `<label class="chipcheck"><input type="checkbox" data-type="${A.esc(n)}" ${d.types.includes(n) ? 'checked' : ''}><span>${A.esc(n)}</span></label>`).join('')}</div>
      <div class="form">${inp('absent', 'Absentees and reason', 'nobody should miss two drills in a row')}${ta('safety', 'Safety precautions', 'e.g. permit, gas test, weather checked, bridge informed')}${inp('equip', 'Equipment used', 'e.g. emergency fire pump, 2 hoses, 2 SCBA, EEBD')}
      ${ta('events', 'Sequence of events (tap the button to stamp the time)', '1000 — General alarm sounded…', 6)}</div>
      <button class="btn" id="drStamp">${A.icon('clock')} Add event now</button>
      <h3 class="cl-group">Evaluation</h3><ul class="list compact">${EVAL.map((q, i) => `<li><span>${A.esc(q)}</span><span class="yn"><button class="btn sm ${d.eval[i] === 'y' ? 'primary' : ''}" data-ev="${i}" data-v="y">Yes</button><button class="btn sm ${d.eval[i] === 'n' ? 'danger' : ''}" data-ev="${i}" data-v="n">No</button></span></li>`).join('')}</ul>
      <div class="form">${ta('good', 'What went well', '')}${ta('improve', 'To improve / actions', '')}${ta('debrief', 'Debriefing points', '')}</div>
      <div class="row"><button class="btn primary" id="drSave">${A.icon('check')} Save report</button><button class="btn" id="drPrint">Print</button><button class="btn" id="drNew">New blank</button></div>
      <p class="small muted">Saving also records the drill in the Planner (for drill types that have a planner routine).</p></div>
      <h2 class="sect-title">Saved reports</h2><ul class="list compact">${S.drills.slice().reverse().map(r => `<li><span class="grow"><b>${dmy(r.date)}</b> — ${A.esc(r.types.join(', ') || 'Drill')}${r.scenario ? '<br><span class="muted small">' + A.esc(r.scenario) + '</span>' : ''}</span><span class="yn"><button class="link" data-dr-open="${r.id}">Open</button> <button class="link danger" data-dr-del="${r.id}">Delete</button></span></li>`).join('') || '<li class="muted small">No reports yet.</li>'}</ul>`;
    },
    bind(A) {
      if (!document.getElementById('drSave')) return;
      const S = A.S; const d = draft;
      const pull = () => { ['no', 'date', 'pos', 'scenario', 'start', 'end', 'muster', 'total', 'absent', 'safety', 'equip', 'events', 'good', 'improve', 'debrief'].forEach(k => { const el = document.getElementById('dr_' + k); if (el) d[k] = el.value; }); d.types = [...document.querySelectorAll('[data-type]:checked')].map(c => c.dataset.type); };
      document.querySelectorAll('[id^="dr_"],[data-type]').forEach(el => el.onchange = pull);
      document.getElementById('drStamp').onclick = () => { const ta = document.getElementById('dr_events'); ta.value += (ta.value && !ta.value.endsWith('\n') ? '\n' : '') + nowHM() + ' — '; ta.focus(); pull(); };
      document.querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { pull(); d.eval[b.dataset.ev] = d.eval[b.dataset.ev] === b.dataset.v ? '' : b.dataset.v; A.render(); });
      document.getElementById('drSave').onclick = () => {
        pull(); if (!d.types.length) return A.toast('Tick the type of drill');
        S.drills = S.drills.filter(r => r.id !== d.id); S.drills.push(JSON.parse(JSON.stringify(d)));
        DRILL_TYPES.filter(([n, m]) => m && d.types.includes(n)).forEach(([, m]) => { const prev = S.maint[m]; if (!prev || !prev.last || prev.last < d.date) S.maint[m] = { last: d.date }; });
        A.save(); A.toast('Report saved. Planner updated.');
        A.showText('Log book wording', drillText(d));
      };
      document.getElementById('drPrint').onclick = () => { pull(); A.print(drillPrint(A, d)); };
      document.getElementById('drNew').onclick = () => { draft = null; A.render(); };
      document.querySelectorAll('[data-dr-open]').forEach(b => b.onclick = () => { draft = JSON.parse(JSON.stringify(S.drills.find(r => r.id === b.dataset.drOpen))); A.render(); window.scrollTo(0, 0); });
      document.querySelectorAll('[data-dr-del]').forEach(b => b.onclick = () => { if (confirm('Delete this report?')) { S.drills = S.drills.filter(r => r.id !== b.dataset.drDel); A.save(); A.render(); } });
    }
  };

  // ======================= Port papers =======================
  let ppTab = 'crew', editId = null;
  const CF = [['no', 'No.', 'number'], ['rank', 'Rank'], ['family', 'Family name'], ['given', 'Given names'], ['nat', 'Nationality'], ['dob', 'Date of birth', 'date'], ['pob', 'Place of birth'], ['pp', 'Passport no.'], ['ppExp', 'Passport expiry', 'date'], ['cdc', 'Seaman book / CDC no.'], ['cdcExp', 'CDC expiry', 'date'], ['signOn', 'Sign-on date', 'date'], ['signOnPort', 'Sign-on port'], ['yf', 'Yellow fever vacc. date', 'date']];
  const PF = [['port', 'Port'], ['locode', 'UN/LOCODE'], ['arr', 'Arrival', 'date'], ['dep', 'Departure', 'date'], ['sec', 'Security level', 'select:1|2|3'], ['measures', 'Special / additional security measures']];
  const docState = (A, iso) => { if (!iso) return null; const left = Math.round((new Date(iso + 'T00:00:00') - new Date(A.todayISO() + 'T00:00:00')) / 86400000); return left < 0 ? { state: 'over', label: 'Expired' } : left <= 180 ? { state: 'soon', label: `${Math.ceil(left / 30)} mo left` } : null; };
  const crewSorted = S => S.pp.crew.slice().sort((a, b) => (+a.no || 999) - (+b.no || 999));
  const head = (A, title, o) => { const s = A.S.ship; return `<h1>${A.esc(title)}</h1><table class="pt"><tr><th>Name of ship</th><td>${A.esc(s.name)}</td><th>IMO no.</th><td>${A.esc(s.imo)}</td></tr><tr><th>Call sign</th><td>${A.esc(s.callsign)}</td><th>Flag</th><td>${A.esc(s.flag)}</td></tr>${o ? `<tr><th>Port</th><td>${A.esc(o.port)}</td><th>${A.esc(o.ad)} date</th><td>${dmy(o.date)}</td></tr>` : ''}</table>`; };
  const sign = '<p style="margin-top:40px">Date and signature by Master: ____________________</p>';
  const PRINTS = {
    fal5: (A, o) => head(A, 'Crew list (IMO FAL Form 5) — ' + o.ad, o) + `<table class="pt"><tr><th>No.</th><th>Family name</th><th>Given names</th><th>Rank</th><th>Nationality</th><th>Date & place of birth</th><th>ID document (type, no.)</th><th>Expiry</th></tr>${crewSorted(A.S).map((c, i) => `<tr><td>${A.esc(c.no || i + 1)}</td><td>${A.esc(c.family)}</td><td>${A.esc(c.given)}</td><td>${A.esc(c.rank)}</td><td>${A.esc(c.nat)}</td><td>${dmy(c.dob)} ${A.esc(c.pob)}</td><td>${c.cdc ? 'CDC ' + A.esc(c.cdc) : 'PP ' + A.esc(c.pp)}</td><td>${dmy(c.cdc ? c.cdcExp : c.ppExp)}</td></tr>`).join('')}</table>` + sign,
    fal4: (A, o) => head(A, "Crew's effects declaration (IMO FAL Form 4)", o) + `<table class="pt"><tr><th>No.</th><th>Family name, given names</th><th>Rank</th><th>Effects ineligible for relief from duties / prohibited or restricted</th><th>Signature</th></tr>${crewSorted(A.S).map((c, i) => `<tr><td>${A.esc(c.no || i + 1)}</td><td>${A.esc(c.family)}, ${A.esc(c.given)}</td><td>${A.esc(c.rank)}</td><td style="height:28px"></td><td></td></tr>`).join('')}</table>` + sign,
    ports: (A, o) => head(A, 'Last 10 ports of call', o) + `<table class="pt"><tr><th>No.</th><th>Port</th><th>UN/LOCODE</th><th>Arrival</th><th>Departure</th><th>Security level</th><th>Special / additional measures</th></tr>${A.S.pp.ports.slice().sort((a, b) => (b.arr || '').localeCompare(a.arr || '')).slice(0, 10).map((p, i) => `<tr><td>${i + 1}</td><td>${A.esc(p.port)}</td><td>${A.esc(p.locode)}</td><td>${dmy(p.arr)}</td><td>${dmy(p.dep)}</td><td>${A.esc(p.sec)}</td><td>${A.esc(p.measures)}</td></tr>`).join('')}</table>` + sign,
    nil: (A, o) => head(A, 'Nil list', o) + `<p>This is to certify that on arrival/departure there are NO:</p><table class="pt">${['Arms and ammunition', 'Animals / pets', 'Passengers', 'Stowaways', 'Narcotics (other than in the medical stores)', 'Infectious disease or illness on board', 'Postal items'].map(x => `<tr><td>${x}</td><td>NIL</td></tr>`).join('')}</table>` + sign,
    vacc: (A, o) => head(A, 'Crew vaccination list (yellow fever)', o) + `<table class="pt"><tr><th>No.</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Yellow fever vaccination date</th></tr>${crewSorted(A.S).map((c, i) => `<tr><td>${A.esc(c.no || i + 1)}</td><td>${A.esc(c.family)}, ${A.esc(c.given)}</td><td>${A.esc(c.rank)}</td><td>${A.esc(c.nat)}</td><td>${dmy(c.yf)}</td></tr>`).join('')}</table>` + sign
  };
  T.portPapers = {
    view(A) {
      const S = A.S; S.pp = S.pp || { crew: [], ports: [] };
      const seg = `<div class="seg">${[['crew', 'Crew'], ['ports', 'Ports'], ['print', 'Print']].map(([k, l]) => `<a href="javascript:void 0" data-pptab="${k}" class="${ppTab === k ? 'on' : ''}">${l}</a>`).join('')}</div>`;
      const fld = (pre, obj) => ([k, label, type]) => {
        const v = obj ? obj[k] || '' : '';
        if (type && type.startsWith('select:')) return `<label>${label}<select id="${pre + k}">${type.slice(7).split('|').map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
        return `<label>${label}<input id="${pre + k}" ${type ? `type="${type}"` : ''} value="${A.esc(v)}"></label>`;
      };
      let h = `<div class="callout">Crew personal data stays <b>only on this phone</b> (and in backups you export). Do not share screenshots of it. Delete crew who have signed off.</div>` + seg;
      if (ppTab === 'crew') {
        const ed = S.pp.crew.find(c => c.id === editId);
        const warn = S.pp.crew.filter(c => docState(A, c.ppExp) || docState(A, c.cdcExp));
        h += `${warn.length ? `<div class="callout warn"><b>${warn.length} crew document(s) expire within 6 months or have expired.</b></div>` : ''}
        <ul class="list compact">${crewSorted(S).map(c => { const a = docState(A, c.ppExp), b = docState(A, c.cdcExp); return `<li><span class="grow"><b>${A.esc(c.no)} ${A.esc(c.rank)}</b> — ${A.esc(c.family)}, ${A.esc(c.given)}<br><span class="muted small">${A.esc(c.nat)} · PP ${dmy(c.ppExp) || '—'} · CDC ${dmy(c.cdcExp) || '—'}</span><br>${a ? `<span class="chip ${a.state}">PP ${a.label}</span>` : ''} ${b ? `<span class="chip ${b.state}">CDC ${b.label}</span>` : ''}</span><span class="yn"><button class="link" data-pp-edit="${c.id}">Edit</button> <button class="link danger" data-pp-del="${c.id}">Delete</button></span></li>`; }).join('') || '<li class="muted small">No crew yet.</li>'}</ul>
        <div class="card"><h2>${ed ? 'Edit crew member' : 'Add crew member'}</h2><div class="form grid2">${CF.map(fld('pc_', ed)).join('')}</div>
        <div class="row"><button class="btn primary" id="ppSave">${A.icon('check')} ${ed ? 'Save changes' : 'Add'}</button>${ed ? '<button class="btn" id="ppCancel">Cancel</button>' : ''}<button class="btn" id="ppToBond">Copy names to Bond crew list</button></div></div>`;
      } else if (ppTab === 'ports') {
        h += `<ul class="list compact">${S.pp.ports.slice().sort((a, b) => (b.arr || '').localeCompare(a.arr || '')).map((p, i) => `<li><span class="grow"><b>${i + 1}. ${A.esc(p.port)}</b> ${A.esc(p.locode)}<br><span class="muted small">${dmy(p.arr)} – ${dmy(p.dep)} · Security level ${A.esc(p.sec)}${p.measures ? ' · ' + A.esc(p.measures) : ''}</span></span><button class="link danger" data-port-del="${p.id}">Delete</button></li>`).join('') || '<li class="muted small">No port calls yet.</li>'}</ul>
        <div class="card"><h2>Add port call</h2><div class="form grid2">${PF.map(fld('po_', null)).join('')}</div><button class="btn primary" id="portAdd">${A.icon('plus')} Add</button></div>`;
      } else {
        h += `<div class="card"><h2>Print / save as PDF</h2><div class="form grid2"><label>Port<input id="prPort"></label><label>Arrival / departure<select id="prAD"><option>Arrival</option><option>Departure</option></select></label><label>Date<input id="prDate" type="date" value="${A.todayISO()}"></label></div>
        <div class="row wrap">${[['fal5', 'Crew list (FAL 5)'], ['fal4', 'Crew effects (FAL 4)'], ['ports', 'Last 10 ports'], ['nil', 'Nil list'], ['vacc', 'Vaccination list']].map(([k, l]) => `<button class="btn" data-print="${k}">${l}</button>`).join('')}</div>
        <p class="small muted">Ship name, IMO, call sign and flag come from Settings → Ship profile. Most agents want their own formats: use these as your master copy to fill them in fast.</p></div>`;
      }
      return h;
    },
    bind(A) {
      const S = A.S; if (!S.pp) return;
      document.querySelectorAll('[data-pptab]').forEach(a => a.onclick = () => { ppTab = a.dataset.pptab; editId = null; A.render(); });
      const save = document.getElementById('ppSave');
      if (save) save.onclick = () => {
        const o = {}; CF.forEach(([k]) => { o[k] = val('pc_' + k); });
        if (!o.family && !o.given) return A.toast('Enter a name');
        if (editId) Object.assign(S.pp.crew.find(c => c.id === editId), o); else S.pp.crew.push(Object.assign({ id: A.uid() }, o));
        editId = null; A.save(); A.toast('Saved'); A.render();
      };
      const cancel = document.getElementById('ppCancel'); if (cancel) cancel.onclick = () => { editId = null; A.render(); };
      const toBond = document.getElementById('ppToBond');
      if (toBond) toBond.onclick = () => { let n = 0; S.pp.crew.forEach(c => { const name = `${c.given} ${c.family}`.trim(); if (!S.bond.crew.some(b => b.name === name)) { S.bond.crew.push({ id: A.uid(), name, rank: c.rank || '—' }); n++; } }); A.save(); A.toast(`${n} added to Bond crew list`); };
      document.querySelectorAll('[data-pp-edit]').forEach(b => b.onclick = () => { editId = b.dataset.ppEdit; A.render(); document.querySelector('.card h2') && document.querySelector('.card').scrollIntoView(); });
      document.querySelectorAll('[data-pp-del]').forEach(b => b.onclick = () => { if (confirm('Delete this crew member?')) { S.pp.crew = S.pp.crew.filter(c => c.id !== b.dataset.ppDel); A.save(); A.render(); } });
      const add = document.getElementById('portAdd');
      if (add) add.onclick = () => { const o = { id: A.uid() }; PF.forEach(([k]) => { o[k] = val('po_' + k); }); if (!o.port) return A.toast('Enter the port'); S.pp.ports.push(o); A.save(); A.render(); };
      document.querySelectorAll('[data-port-del]').forEach(b => b.onclick = () => { S.pp.ports = S.pp.ports.filter(p => p.id !== b.dataset.portDel); A.save(); A.render(); });
      document.querySelectorAll('[data-print]').forEach(b => b.onclick = () => A.print(PRINTS[b.dataset.print](A, { port: val('prPort'), ad: val('prAD'), date: val('prDate') })));
    }
  };
})();
