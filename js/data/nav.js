// Navigation section. Items starting with "!" are key items (highlighted).
addTopics('navigation', [
{
  id: 'nav-takeover', title: 'Taking over the watch', summary: 'What to check and confirm before you accept the watch.',
  refs: ['STCW Code A-VIII/2, Part 4 (paras 18-31)', 'Master\'s standing orders', 'Company SMS bridge procedures'],
  body: `<p>Do not take over the watch until your eyes are adjusted to the light conditions and you are satisfied with every item below. If a manoeuvre or avoiding action is in progress, <b>the officer being relieved keeps the watch until it is finished</b>.</p>
  <div class="callout warn"><b>Never</b> accept the watch if you think the relieved officer is not fit or the situation is unclear. Ask questions until it is clear, or call the Master.</div>`,
  checklists: [
    { title: 'Before arriving on the bridge', items: ['Arrive 10–15 min early (5 min at night for eyes to adjust)', 'Fit for duty: rested, no alcohol (0.05% BAC limit)', 'Read Master\'s standing orders and night orders, and sign them'] },
    { title: 'Position and plan', items: ['!Ship\'s position confirmed by a fix (not only GPS: cross-check radar/visual)', '!Course steered, course made good, set and drift', 'Speed and engine RPM / pitch', 'Next alter-course point, ETA and planned course', 'Navigational hazards expected during the watch (depths, shoals, traffic schemes)', 'Under-keel clearance and squat where relevant'] },
    { title: 'Traffic and surroundings', items: ['!Every vessel in sight and on radar: their CPA/TCPA and intentions', 'Any vessel being kept clear of / action already taken', 'Fishing vessels, small craft, restricted areas', 'Visibility, weather, sea state, forecast', 'Navigation warnings (NAVTEX / EGC) in force for the area'] },
    { title: 'Equipment', items: ['!Steering mode (auto / hand) and which steering pumps running', 'Gyro and magnetic compass errors (last error taken)', 'Radars: range, mode, gain/sea/rain, guard zones, which is ARPA', 'ECDIS: route loaded, safety contour/depth, alarms ON, XTD limits', 'AIS, echo sounder, VDR, BNWAS on and working', 'Navigation lights / shapes correct and burning', 'Any defects or alarms outstanding'] },
    { title: 'Ship operations', items: ['Engine room status (UMS / manned), any machinery limitations', 'Ongoing work on deck / men aloft / enclosed space entry', 'Cargo or ballast operations affecting stability', 'Lookout posted and briefed'] },
    { title: 'Formal takeover', items: ['!Say clearly "I have the watch" and get acknowledgement', 'Note handover time in the log book'] }
  ]
},
{
  id: 'nav-handover', title: 'Handing over the watch', summary: 'What you must pass on to the relieving officer.',
  refs: ['STCW Code A-VIII/2, Part 4', 'Company SMS'],
  body: `<p>Prepare your handover 15 minutes before the end of the watch. Write key facts down (or use the bridge handover form) so nothing is forgotten.</p>
  <div class="callout warn">Do <b>not</b> hand over during a manoeuvre or collision-avoidance action. Finish it first.</div>`,
  checklists: [
    { title: 'Prepare', items: ['Latest fix plotted on chart / ECDIS and logged', 'Log book entries complete (course, speed, weather, compass error)', 'Note any instructions received from the Master during the watch'] },
    { title: 'Pass on', items: ['!Position, course, speed, next waypoint and ETA', '!Traffic situation and any vessel you are watching', 'Weather and visibility trend', 'Equipment status, defects, alarms', 'Navigation warnings and nearby hazards', 'Master\'s orders and night orders', 'Work going on (deck work, tank entry, drills planned)', 'Communications pending (VHF calls, messages expected)'] },
    { title: 'Confirm', items: ['!Relieving officer\'s eyes adjusted and they are fit for duty', '!Hear "I have the watch" before leaving', 'Sign the log / handover form'] }
  ]
},
{
  id: 'nav-during', title: 'During the watch', summary: 'Routine duties every watch.',
  refs: ['STCW Code A-VIII/2 Part 4-1', 'SOLAS Ch. V', 'IMO Res. A.893(21) Passage planning'],
  body: `<h3>Typical position fix intervals</h3>
  <table><tr><th>Area</th><th>Interval (guide only — follow Master's orders)</th></tr>
  <tr><td>Open ocean</td><td>Every 1 hour</td></tr>
  <tr><td>Coastal</td><td>Every 15–30 min</td></tr>
  <tr><td>Pilotage / restricted waters</td><td>Every 3–6 min</td></tr></table>
  <h3>Compass error</h3><p>Take a gyro error <b>once every watch</b> and after every large course change (azimuth or amplitude, transit or GPS bearing method). Record gyro and magnetic compass errors in the compass error book.</p>
  <h3>Keep in mind</h3><ul><li>The lookout must never be given duties that stop them from keeping a lookout.</li><li>Use radar early, and use more than one range scale.</li><li>Check the course steered against the course set regularly (auto pilot can drift).</li><li>Manual steering must be tested after prolonged use of the auto pilot and before entering areas needing special caution (SOLAS V/24.3). Many companies require it once every watch.</li></ul>`,
  checklists: [
    { title: 'Each watch', items: ['Positions plotted at the required interval', 'Gyro error taken and logged', 'Auto pilot / hand steering check', 'Navigation lights checked (at night)', 'Weather observations logged', 'NAVTEX messages read and plotted if relevant', 'Rounds / fire patrol reports received (if company requires)', 'Log book written up before handover'] }
  ]
},
{
  id: 'nav-callmaster', title: 'When to call the Master', summary: 'STCW situations plus usual standing orders.',
  refs: ['STCW Code A-VIII/2 Part 4-1, para 32'],
  body: `<p>STCW says the officer of the watch shall notify the Master <b>immediately</b> when:</p>
  <ul><li>Restricted visibility is met or expected</li><li>Traffic conditions or other ships' movements cause concern</li><li>It is difficult to maintain course</li><li>Land or a navigation mark is not sighted, or soundings are not obtained, by the expected time</li><li>Land, a navigation mark or a change in soundings is seen unexpectedly</li><li>Main engine, propulsion control, steering gear or any essential navigation equipment, alarm or indicator breaks down</li><li>Radio equipment malfunctions</li><li>Heavy weather is suspected to cause damage</li><li>The ship meets a hazard such as ice or a derelict</li><li>In any other emergency or if in any doubt</li></ul>
  <div class="callout">Calling the Master <b>does not</b> relieve you of your responsibility. Take immediate action for safety of the ship while waiting.</div>
  <div class="callout tip"><b>Tip from experienced officers:</b> "If you are thinking about whether to call the Master, call the Master." No good Master is angry about an early call.</div>`
},
{
  id: 'nav-anchor', title: 'Anchor watch', summary: 'Checklist while at anchor.',
  refs: ['STCW Code A-VIII/2 Part 4-1, para 51'],
  checklists: [{ title: 'At anchor', items: ['!Position fixed and anchor position / swinging circle marked on chart and ECDIS', '!Anchor watch alarm set on ECDIS / GPS', 'Check position at regular intervals by bearings and radar ranges', 'Correct anchor lights / ball shape displayed', 'Weather, tide and sea state monitored', 'Engines on notice as per Master\'s orders', 'Lookout and deck rounds (security, ISPS level)', 'VHF watch on port channel and Ch 16', 'Notify Master and take action if dragging'] }]
},
{
  id: 'nav-passage', title: 'Passage planning', summary: 'Appraisal, planning, execution, monitoring. (2/O normally prepares it; know how to check it.)',
  refs: ['IMO Res. A.893(21) Guidelines for voyage planning', 'SOLAS V/34', 'ICS Bridge Procedures Guide'],
  body: `<p>The Second Officer usually prepares the passage plan, but as 3/O you must <b>understand and follow it</b>, and you may be asked to help or check it.</p>
  <ol><li><b>Appraisal:</b> collect charts, publications (Sailing Directions, ALRS, Tide Tables), weather routing, notices.</li><li><b>Planning:</b> berth to berth: courses, wheel-over points, no-go areas, safety contour, parallel indexes, abort points, contingency anchorages, reporting points.</li><li><b>Execution:</b> ETAs, tides, traffic, briefing all watchkeepers.</li><li><b>Monitoring:</b> fixes, cross-track error, parallel indexing, updates.</li></ol>`,
  checklists: [{ title: 'ECDIS route check', items: ['Route checked with "check route" function, all alarms reviewed', 'Safety contour and safety depth set correctly for draft + UKC', 'XTD and alarm limits set', 'ENCs up to date, permits valid', 'Notes / mariner\'s objects added (reporting points, VHF channels)'] }]
},
{
  id: 'nav-corrections', title: 'Chart and publication corrections', summary: 'Weekly NTM, T&P, ENC updates.',
  refs: ['SOLAS V/27', 'Admiralty Notices to Mariners (weekly)'],
  body: `<ul><li>Apply weekly Notices to Mariners to paper charts and publications (ALRS, ALL, Sailing Directions).</li><li>Keep the chart correction log up to date, and record T&P notices in force.</li><li>Apply ENC updates weekly (or when received); check the update was accepted in ECDIS.</li><li>Plot NAVAREA / NAVTEX warnings affecting the route; remove them when cancelled.</li></ul><div class="callout tip">On many ships the 2/O does corrections; the 3/O usually helps with publications and NAVTEX warnings.</div>`
},
{
  id: 'nav-arrdep', title: 'Arrival and departure checks', summary: 'Pre-arrival and pre-departure bridge checklists, including US port tests.',
  refs: ['SOLAS V/26 (steering gear tests within 12 h before departure)', 'USA: 33 CFR 164.25 (tests within 12 h before entering US waters)', 'Company SMS'],
  checklists: [
    { title: 'Pre-departure', items: ['!Steering gear tested within 12 h before departure (SOLAS V/26)', 'Gyro and repeaters aligned', 'Radars, ECDIS, AIS, echo sounder, VDR checked', 'Navigation lights, whistle, signal lamp', 'Engine telegraph and bridge-engine room communication', 'Clocks synchronised', 'Passage plan ready and briefed', 'Pilot card filled'] },
    { title: 'Pre-arrival', items: ['Pilot boarding details, ladder side and height', 'Port VHF channels and reporting points', 'Anchors cleared away / ready', 'Engine on standby at the agreed time', 'Port information and berth details', 'Pilot card and Master-pilot exchange'] },
    { title: 'Arriving in US waters (33 CFR 164.25)', items: ['!Within 12 h before entering US navigable waters: primary and secondary steering gear tested', 'All internal vessel control communications and alarms tested', 'Standby / emergency generator tested', 'Emergency lighting and power batteries tested', 'Main propulsion ahead and astern tested', 'Test results entered in the log book'] }
  ]
},
{
  id: 'nav-quickref', title: 'Quick references', summary: 'Lights, sound signals, buoyage, phonetic alphabet.',
  refs: ['COLREG 1972 (as amended)', 'IALA Maritime Buoyage System'],
  body: `<h3>Sound signals (Rule 34, 35)</h3>
  <table><tr><th>Signal</th><th>Meaning</th></tr>
  <tr><td>• (1 short)</td><td>Altering to starboard</td></tr><tr><td>•• (2 short)</td><td>Altering to port</td></tr><tr><td>••• (3 short)</td><td>Operating astern propulsion</td></tr><tr><td>••••• (5+ short)</td><td>Doubt about your intentions</td></tr>
  <tr><td>— (1 prolonged) every 2 min</td><td>Power-driven making way, restricted visibility</td></tr><tr><td>— — every 2 min</td><td>Power-driven underway, not making way</td></tr><tr><td>— • • every 2 min</td><td>NUC, RAM, CBD, sailing, fishing, towing</td></tr></table>
  <h3>Day shapes</h3>
  <table><tr><td>●</td><td>At anchor</td></tr><tr><td>● ●</td><td>Not under command</td></tr><tr><td>● ◆ ●</td><td>Restricted in ability to manoeuvre</td></tr><tr><td>▮ (cylinder)</td><td>Constrained by draught</td></tr><tr><td>● ● ●</td><td>Aground</td></tr><tr><td>⧗ (two cones, points together)</td><td>Fishing</td></tr></table>
  <h3>IALA region</h3><p><b>Region A</b>: Europe, Africa, most of Asia, Australia (red to port when entering). <b>Region B</b>: Americas, Japan, Korea, Philippines (red to starboard when entering).</p>
  <h3>Phonetic alphabet</h3><p class="mono">Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu</p>`
},
{
  id: 'nav-emergency', title: 'Emergency first actions (bridge)', summary: 'Man overboard, steering failure, blackout, collision, grounding.',
  refs: ['Company emergency response manual', 'IAMSAR Vol. III'],
  body: `<h3>Man overboard</h3><ol><li>Shout "Man overboard, port/starboard side". Throw lifebuoy (with light and smoke) on that side.</li><li>Press MOB on GPS / ECDIS. Note time and position.</li><li>Sound <b>three prolonged blasts</b> (and general alarm per company).</li><li>Post a lookout to point at the person. Call the Master.</li><li>Start the recovery turn: <b>Williamson</b> (restricted visibility / delayed action), <b>Anderson</b> (person in sight, fastest), <b>Scharnow</b> (delayed, back to wake, not for immediate action).</li><li>Engine on standby, rescue boat ready, broadcast urgency/distress as directed.</li></ol>
  <h3>Steering failure</h3><ol><li>Change to hand steering / other pump / NFU.</li><li>Call Master and engine room. Display NUC lights/shapes if needed.</li><li>Inform nearby vessels, reduce speed, prepare emergency steering.</li></ol>
  <h3>Blackout</h3><ol><li>Call Master and engine room. Display NUC.</li><li>Check emergency generator started, nav lights, steering.</li><li>Warn traffic by VHF, prepare anchors if in shallow water.</li></ol>`
}
]);
