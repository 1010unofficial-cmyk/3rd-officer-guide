// Paperwork, Official Log Book, ISPS, Port Papers, E-Notifications, Survival Guide, Bond info.
addTopics('paperwork', [
{ id: 'paper-placeholder', title: 'Company paperwork (coming soon)', summary: 'This section will be filled in with your company references.',
  body: `<div class="callout">You said you would send your company's paperwork references and requirements. Once you do, this section will contain them: forms, due dates, who receives what, and checklists.</div>
  <p>Meanwhile, use <b>My Notes</b> (in the Survival Guide) to jot down what your company asks for.</p>` }
]);

addTopics('logbook', [
{ id: 'olb-overview', title: 'Official log book: what and when', summary: 'Liberian flag — entries commonly required.',
  refs: ['Liberian Maritime Regulations and Marine Notices', 'Instructions printed in the Liberian Official Log Book', 'SOLAS III/19.5 (drill records)'],
  body: `<div class="callout warn">The <b>printed instructions inside your ship's Liberian Official Log Book</b> are the final word. Read them on your first day and note anything not covered here.</div>
  <p>The Master is legally responsible for the official log book; on many ships the 3/O writes the entries for the Master to sign. Write in ink, never tear out pages, correct mistakes with a single line and initials.</p>`,
  checklists: [{ title: 'Typical entries', items: ['!Drills: abandon ship, fire, enclosed space, with date, time, details (SOLAS III/19.5)', '!LSA / FFA inspections and tests, lifeboat engine runs', 'Crew sign-on and sign-off', 'Births, deaths, illness and injuries on board', 'Disciplinary actions (with the crew member\'s reply)', 'Steering gear tests and emergency steering drills', 'Load line / draft and freeboard on departure', 'Closing of watertight doors and openings before sailing', 'Collisions, groundings, casualties, and any other serious incidents', 'Training given on board'] }]
},
{ id: 'olb-samples', title: 'Sample entries', summary: 'Wording you can adapt.',
  body: `<h3>Fire and abandon ship drill</h3><p class="mono">14 Dec 2026, 1000–1100 LT. Position 01°12'N 103°45'E. Fire drill held: scenario fire in galley. Fire party mustered in 4 min. Fire pump No. 1 started, 2 jets of water. SCBA used by 2 persons. Followed by abandon ship drill: all crew mustered in lifejackets, No. 1 lifeboat lowered to embarkation deck and engine run 5 min. Emergency lighting tested. All crew attended except [name, reason].</p>
  <h3>Weekly LSA check</h3><p class="mono">Weekly inspection of LSA carried out. Lifeboat engines Nos. 1 and 2 run ahead and astern 3 min each. General alarm tested. All found satisfactory.</p>
  <h3>Crew sign-on</h3><p class="mono">[Name], [rank], [nationality], [CDC/seaman book no.], signed on at [port] on [date].</p>
  <h3>Injury</h3><p class="mono">At [time], [name, rank] injured [part of body] while [activity] at [location]. First aid given by [name]. [Treatment / medical advice / landed]. Master informed at [time].</p>` }
]);

addTopics('isps', [
{ id: 'isps-overview', title: 'SSP and the ISPS file', summary: 'What the 3/O typically keeps (as assistant to the SSO).',
  refs: ['SOLAS Chapter XI-2', 'ISPS Code Part A / Part B', 'Company Ship Security Plan (SSP)'],
  body: `<div class="callout warn">The <b>Ship Security Plan is confidential</b>. This app does not store any SSP content: only general procedures and checklists. Never photograph SSP pages to your phone.</div>
  <p>The Master is normally the Ship Security Officer (SSO), or the Chief Officer. The 3/O often maintains the ISPS file and records.</p>`,
  checklists: [{ title: 'Records to keep up to date (ISPS A/10)', items: ['!Last 10 port calls with security level and any special measures (SOLAS XI-2/9.2.3)', 'Security drills and exercises', 'Security threats and incidents, breaches of security', 'Changes in security level', 'Communications relating to security (e.g. threats)', 'Internal audits and reviews', 'Periodic review of the ship security assessment / plan', 'Maintenance, calibration and testing of security equipment, including SSAS test', 'Declarations of Security (DoS)', 'Visitors / gangway log'] }]
},
{ id: 'isps-levels', title: 'Security levels', summary: 'Actions at level 1, 2, 3.',
  refs: ['ISPS Code A/7, B/9'],
  body: `<table><tr><th>Level</th><th>Meaning</th><th>Typical actions</th></tr>
  <tr><td><b>1</b> Normal</td><td>Minimum protective measures at all times</td><td>Gangway watch, ID check, restricted areas locked, search of stores / baggage at random</td></tr>
  <tr><td><b>2</b> Heightened</td><td>Increased risk of an incident</td><td>Extra watch, limit access points, more frequent searches, escort visitors, deck patrols</td></tr>
  <tr><td><b>3</b> Exceptional</td><td>Incident probable or imminent</td><td>Follow instructions from authorities; single access point, possible suspension of cargo ops / evacuation</td></tr></table>`
},
{ id: 'isps-dos', title: 'Declaration of Security (DoS)', summary: 'When it is needed.',
  refs: ['ISPS Code A/5'],
  body: `<p>A DoS may be requested when:</p><ul><li>The ship is at a higher security level than the port or other ship</li><li>Ship-to-ship activity with a ship not covered by ISPS</li><li>The port facility is not ISPS compliant</li><li>There has been a security threat or incident</li><li>Agreed between the governments for certain ports</li></ul><p>Keep DoS copies for the period required by the flag (and at least for the last 10 port calls).</p>`
},
{ id: 'isps-gangway', title: 'Gangway and access control', summary: 'Checklist for port stays.',
  checklists: [{ title: 'In port', items: ['!Gangway watchman posted and briefed, visitors log in place', 'ID of every visitor checked against expected list', 'Visitor passes issued and collected', 'Restricted areas (bridge, ECR, steering gear) locked or controlled', 'Unattended openings secured', 'Lighting of deck and ship side at night', 'Stores and baggage searched as per security level'] }]
},
{ id: 'isps-hra', title: 'High risk areas (piracy)', summary: 'Key points from BMP guidance.',
  refs: ['BMP5 (Best Management Practices)', 'Global Counter Piracy Guidance (BMP Maritime Security)', 'UKMTO / MSCHOA registration'],
  checklists: [{ title: 'Before entering', items: ['Register with UKMTO / MSCHOA as required', 'Ship protection measures fitted (razor wire, locked doors)', 'Citadel prepared and drilled', 'Extra lookouts briefed', 'AIS policy as per company / Master', 'Emergency communication plan ready'] }]
}
]);

addTopics('port', [
{ id: 'port-papers', title: 'Standard port papers', summary: 'IMO FAL forms and other documents agents ask for.',
  refs: ['IMO FAL Convention (Standard forms 1–7)', 'International Health Regulations (Maritime Declaration of Health)'],
  checklists: [
    { title: 'IMO FAL forms', items: ['FAL 1 — General Declaration', 'FAL 2 — Cargo Declaration', '!FAL 3 — Ship\'s Stores Declaration (bond store!)', '!FAL 4 — Crew\'s Effects Declaration', '!FAL 5 — Crew List', 'FAL 6 — Passenger List', 'FAL 7 — Dangerous Goods Manifest'] },
    { title: 'Other common documents', items: ['Maritime Declaration of Health', 'Last 10 ports of call (with ISPS security levels)', 'Vaccination list (yellow fever etc.)', 'Nil lists: arms & ammunition, narcotics, animals, stowaways', 'Ship particulars', 'List of certificates with expiry dates', 'Waste delivery notification (MARPOL)', 'ISPS pre-arrival security information', 'Ballast water reporting form', 'Crew passports / seaman books copies', 'Currency / valuables declaration (some ports)'] }
  ]
},
{ id: 'port-tips', title: 'Tips for preparing port papers', summary: 'How to be fast and avoid mistakes.',
  body: `<ul><li>Keep a master crew list (names exactly as in passports) and update it at every crew change.</li><li>Ask the agent early (5–7 days before arrival) for the exact list and format of documents.</li><li>Keep a folder per port with what was asked last time.</li><li>Check passport and seaman book expiry dates — many ports refuse documents expiring within 6 months.</li><li>Bond quantities in the stores declaration must match the actual count — customs will check.</li><li>Always prepare several signed and stamped copies; Masters prefer stamping all at once.</li></ul>` }
]);

addTopics('enotify', [
{ id: 'en-singapore', title: 'Singapore pre-arrival (PAN / NOA)', summary: 'Security PAN ≥ 24 h before arrival; NOA ≥ 12 h before arrival.',
  refs: ['MPA: Vessels Arriving in Singapore', 'MPA: Verification of Pre-Arrival Notification', 'MPA Port Marine Circular No. 14 of 2024 (changes from 1 Jan 2025)'],
  body: `<div class="callout warn">Rules change. Before each call, confirm the current requirement with the agent and the latest MPA Port Marine Circulars.</div>
  <h3>1. Pre-Arrival Notification (PAN) — security / ISPS</h3><ul><li>Submit <b>at least 24 hours before arrival</b> in Singapore port waters.</li><li>Sent through MPA's online <b>ePAN</b> form, by email to MPA's Port Security Unit, or by the local agent through <b>digitalPORT@SG</b> — follow the agent's instruction.</li><li>Information usually needed: ship particulars (name, IMO, call sign, flag, GT), ISSC details, current security level, last 10 ports and security levels, ETA, purpose of call, persons on board, CSO/SSO contacts, any security incidents.</li></ul>
  <h3>2. Notification of Arrival (NOA)</h3><ul><li>Due <b>at least 12 hours before arrival</b>, or at departure from the last port if the voyage is shorter than 12 hours.</li><li>Usually submitted by the local agent through digitalPORT@SG.</li></ul>
  <h3>3. Dangerous goods / HNS</h3><p>DG and bulk HNS declarations are due <b>24 hours before arrival</b> via digitalPORT@SG.</p>`,
  checklists: [{ title: 'Data to have ready', items: ['!Ship particulars (IMO, call sign, MMSI, GT, flag)', '!ISSC number, issuing authority, expiry', '!Last 10 port calls with dates and security levels', 'ETA (local time) and anchorage / berth', 'Purpose of call (cargo, bunkers, crew change, stores)', 'Number of crew / passengers', 'SSO and CSO names and 24-h contacts', 'Draft on arrival', 'DG / HNS on board (if any)'] }]
},
{ id: 'en-usa', title: 'USA eNOA/D', summary: '96 hours before arrival via NVMC eNOA/D.',
  refs: ['33 CFR 160 Subpart C (§160.206 information, §160.212 timing)', 'NVMC eNOA/D User Guide'],
  body: `<h3>When</h3><ul><li>Voyage <b>96 hours or more</b>: submit at least <b>96 hours before arrival</b> at the US port.</li><li>Voyage <b>less than 96 hours</b>: submit before departure, but at least <b>24 hours before arrival</b>.</li><li>Update when information changes (ETA change > 6 h, crew change, etc.) — check the current rule.</li></ul>
  <h3>How</h3><p>Submit through the NVMC <b>eNOA/D</b> web site, or the eNOA/D Excel workbook / XML (often via the agent or company). Keep the confirmation email in the port file.</p>
  <h3>Information required (Table 160.206) — summary</h3><ul><li>Vessel information: name, IMO, call sign, MMSI, flag, owner, operator, class</li><li>Voyage: last 5 foreign ports, next port, ETA/ETD for each US port, destination</li><li>Cargo: general description, hazardous cargo details</li><li>Crew and persons on board: names, date of birth, nationality, passport details, position on board, where embarked</li><li>Operational condition of equipment (33 CFR 164.35)</li><li>ISSC details and security information</li></ul>
  <div class="callout tip">Common mistakes: names not matching passports, missing passport expiry dates, wrong ETA time zone, forgetting to update after a change.</div>`
},
{ id: 'en-others', title: 'Other e-notifications', summary: 'Add more ports as needed.',
  body: '<p>Tell me which other countries you trade to (EU single windows, Australia, India, Japan, China etc.) and they will be added in the same format.</p>' }
]);

addTopics('guide', [
{ id: 'guide-first30', title: 'First 30 days as 3/O', summary: 'Handover from the outgoing 3/O and settling in.',
  body: `<p>The outgoing 3/O is your best source. Book <b>at least half a day</b> with them before they leave and go round the ship together.</p>`,
  checklists: [
    { title: 'Handover from outgoing 3/O', items: ['!Walk round all LSA and FFA with them — locations, known defects', '!Bond store: count together, sign the balance, get the keys', '!Cash / beer accounts: open balances signed', 'GMDSS log and test routine status', 'Drill records and next due drills', 'ISPS file, last 10 ports, DoS folder', 'Port papers templates on the computer', 'PMS / maintenance status, open jobs', 'Expiry dates: flares, HRUs, liferafts, EPIRB, extinguishers', 'Master\'s preferences (how they like the log, port papers, reports)', 'Passwords / folders for ship\'s computer (company systems)'] },
    { title: 'First week', items: ['Read Master\'s standing orders and company SMS bridge procedures', 'Read the official log book instructions', 'Locate fire plan, muster list, training manual, SOLAS manuals', 'Learn the GMDSS equipment with the manuals', 'Introduce yourself to the Bosun — you will work together on LSA/FFA', 'Make your own list of due dates in the Maintenance planner'] }
  ]
},
{ id: 'guide-psc', title: 'PSC and vetting: questions for the 3/O', summary: 'What inspectors usually ask you.',
  body: `<ul><li>"Show me the lifeboat release — how do you reset the hooks?"</li><li>"Start the emergency fire pump." "Where is the international shore connection?"</li><li>"When was the last abandon ship drill? Show me the record."</li><li>"How do you test the EPIRB / SART?" "Show me the GMDSS log."</li><li>"How many lifebuoys with lights and smoke? Where?"</li><li>"How do you cancel a false distress alert?"</li><li>"What is your duty in the muster list?"</li><li>"Show me the immersion suit monthly checks."</li></ul>
  <div class="callout tip">Answer calmly, show the record, and don't guess. "I will check and confirm" is better than a wrong answer.</div>` },
{ id: 'guide-tips', title: 'Advice from experienced officers', summary: 'Habits that make a good 3/O.',
  body: `<ul><li><b>Keep a notebook</b> (or this app's notes) of everything the Master asks — ships differ.</li><li><b>Plan your week:</b> weekly tests on fixed days (e.g. LSA Mondays, GMDSS Fridays).</li><li><b>Don't sign for what you haven't checked</b> — especially bond counts and LSA reports.</li><li><b>Take photos</b> of equipment labels (expiry dates) to speed up inventory.</li><li><b>Work with the Bosun and the 2/E</b> — LSA engines and fire pumps involve the engine department.</li><li><b>Prepare port papers early</b> — the last day before arrival is always busy.</li><li><b>Ask questions.</b> Everyone expects a new 3/O to ask; nobody forgives a hidden mistake.</li></ul>` },
{ id: 'guide-glossary', title: 'Glossary', summary: 'Common abbreviations.',
  body: `<table>${[['AIS','Automatic Identification System'],['ALRS','Admiralty List of Radio Signals'],['BMP','Best Management Practices (piracy)'],['CSO','Company Security Officer'],['DoS','Declaration of Security'],['DSC','Digital Selective Calling'],['EEBD','Emergency Escape Breathing Device'],['EGC','Enhanced Group Call'],['EPIRB','Emergency Position-Indicating Radio Beacon'],['FAL','IMO Facilitation Convention (forms)'],['FFA','Fire-Fighting Appliances'],['FSS','Fire Safety Systems Code'],['GOC','General Operator\'s Certificate'],['HRU','Hydrostatic Release Unit'],['ISC','International Shore Connection'],['ISPS','International Ship and Port Facility Security Code'],['ISSC','International Ship Security Certificate'],['LSA','Life-Saving Appliances'],['MMSI','Maritime Mobile Service Identity'],['NOA','Notice of Arrival'],['NVMC','National Vessel Movement Center (USCG)'],['PAN','Pre-Arrival Notification'],['PMS','Planned Maintenance System'],['PSC','Port State Control'],['RCC','Rescue Coordination Centre'],['SART','Search and Rescue Transponder'],['SCBA','Self-Contained Breathing Apparatus'],['SMS','Safety Management System'],['SSAS','Ship Security Alert System'],['SSO','Ship Security Officer'],['SSP','Ship Security Plan'],['TPA','Thermal Protective Aid'],['UKMTO','UK Maritime Trade Operations']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table>` },
{ id: 'guide-notes', title: 'My notes', summary: 'Your own notes, saved on this phone.', custom: 'notes' }
]);

addTopics('bond', [
{ id: 'bond-rules', title: 'Bond store and alcohol rules', summary: 'Customs, alcohol limits, good practice.',
  refs: ['STCW Code A-VIII/1 (alcohol limits)', 'Company drug & alcohol policy', 'Port customs regulations'],
  body: `<ul><li><b>Alcohol limit (STCW):</b> not more than <b>0.05% blood alcohol (BAC)</b> or <b>0.25 mg/L in breath</b> for watchkeepers. Many companies are stricter (e.g. 0.04% or zero alcohol).</li><li>No alcohol issue within the company's set hours before a watch or port arrival.</li><li>In port, customs often <b>seal the bond store</b> — record the seal number, never break it, and get it opened officially before departure.</li><li>The Ship's Stores Declaration (FAL 3) and Crew's Effects Declaration (FAL 4) must match actual quantities.</li><li>Some ports (e.g. US, Australia, Middle East) have strict limits — ask the agent.</li></ul>` }
]);
