// GMDSS section.
addTopics('gmdss', [
{
  id: 'gmdss-areas', title: 'Equipment by sea area', summary: 'A1 to A4: what must be carried.',
  refs: ['SOLAS Chapter IV, Regs. 7–11', 'ITU Radio Regulations'],
  body: `<table><tr><th>Area</th><th>Coverage</th><th>Main equipment</th></tr>
  <tr><td><b>A1</b></td><td>Within range of a VHF DSC coast station (~20–30 nm)</td><td>VHF with DSC, EPIRB, SART/AIS-SART, NAVTEX, portable VHFs</td></tr>
  <tr><td><b>A2</b></td><td>Within range of an MF DSC coast station (~100–150 nm)</td><td>A1 + MF with DSC (2187.5 kHz)</td></tr>
  <tr><td><b>A3</b></td><td>Within recognised mobile satellite service coverage (~70°N–70°S)</td><td>A2 + Inmarsat-C / Iridium <i>or</i> MF/HF DSC; EGC receiver</td></tr>
  <tr><td><b>A4</b></td><td>Polar regions outside A3</td><td>MF/HF DSC (or Iridium where recognised)</td></tr></table>
  <h3>Every ship always carries (SOLAS IV/7)</h3><ul><li>VHF radio with DSC on Ch 70 and radiotelephony Ch 6, 13, 16</li><li>SART or AIS-SART (1 each side on ships ≥ 500 GT)</li><li>NAVTEX receiver, EGC receiver if outside NAVTEX coverage</li><li>Float-free satellite EPIRB (406 MHz)</li><li>Portable two-way VHF for survival craft: 3 on ships ≥ 500 GT</li></ul>`
},
{
  id: 'gmdss-tests', title: 'Testing routine', summary: 'Daily, weekly, monthly, annual tests with what to log.',
  refs: ['SOLAS IV/15 (maintenance)', 'GMDSS log book instructions', 'MSC.1/Circ.1040/Rev.1 (EPIRB annual test)', 'MSC/Circ.1039 (EPIRB shore-based maintenance)'],
  body: `<div class="callout warn"><b>Never send a live distress alert to test.</b> Use the "TEST" call format, and only send test calls to coast stations that accept them. If a false alert is sent, cancel it immediately (see "False alert cancellation").</div>
  <p>Follow the instructions printed in your <b>GMDSS radio log book</b> and the equipment manuals. The lists below are the usual routine.</p>`,
  checklists: [
    { title: 'Daily', items: ['!DSC controllers (VHF, MF/HF): internal test without transmitting', '!Batteries (reserve source): voltage checked, charging', 'Printers: paper and ribbon', 'Inmarsat-C: logged in, position updating', 'NAVTEX: correct stations selected, paper OK', 'Clocks synchronised to UTC'] },
    { title: 'Weekly', items: ['!DSC test call with a coast station (MF/HF) — log time, station, result', 'Reserve source of energy test (equipment on battery)', 'VHF radiotelephony check'] },
    { title: 'Monthly', items: ['!EPIRB: self-test, HRU expiry, battery expiry, registration label, lanyard not tied', '!SART / AIS-SART: self-test, battery expiry', '!Survival craft portable VHFs: test on a working channel (not Ch 16), sealed battery expiry', 'Batteries: terminals clean, secure, electrolyte (if wet type)', 'Antennas and insulators: clean, undamaged', 'Inmarsat-C link test / performance verification test'] },
    { title: 'Annual / periodic', items: ['Annual radio survey (Safety Radio / Safety Equipment certificate)', 'EPIRB annual test (MSC.1/Circ.1040/Rev.1)', 'EPIRB shore-based maintenance, at intervals not exceeding 5 years (MSC/Circ.1039)', 'Annual Performance Test of GMDSS where required by flag'] }
  ]
},
{
  id: 'gmdss-freq', title: 'DSC and distress frequencies', summary: 'Test call frequencies and distress traffic frequencies.',
  refs: ['ITU Radio Regulations Appendix 15', 'ALRS Vol. 1 (NP281), Vol. 5 (NP285)'],
  body: `<table><tr><th>Band</th><th>DSC (alert / test call)</th><th>Voice (R/T)</th><th>NBDP (telex)</th></tr>
  <tr><td>VHF</td><td>Ch 70 (156.525 MHz)</td><td>Ch 16 (156.8 MHz)</td><td>—</td></tr>
  <tr><td>MF</td><td>2187.5 kHz</td><td>2182 kHz</td><td>2174.5 kHz</td></tr>
  <tr><td>HF 4</td><td>4207.5 kHz</td><td>4125 kHz</td><td>4177.5 kHz</td></tr>
  <tr><td>HF 6</td><td>6312 kHz</td><td>6215 kHz</td><td>6268 kHz</td></tr>
  <tr><td>HF 8</td><td>8414.5 kHz</td><td>8291 kHz</td><td>8376.5 kHz</td></tr>
  <tr><td>HF 12</td><td>12577 kHz</td><td>12290 kHz</td><td>12520 kHz</td></tr>
  <tr><td>HF 16</td><td>16804.5 kHz</td><td>16420 kHz</td><td>16695 kHz</td></tr></table>
  <p>VHF Ch 6 = SAR on-scene, Ch 13 = bridge-to-bridge safety. SART: 9 GHz (X-band radar). EPIRB: 406 MHz (plus 121.5 MHz homing).</p>`
},
{
  id: 'gmdss-coast', title: 'Finding coast stations', summary: 'Where to find stations and how to choose one for test calls.',
  refs: ['ALRS Vol. 1 (NP281 Parts 1 & 2): Coast radio stations', 'ALRS Vol. 5 (NP285): GMDSS', 'ITU List of Coast Stations (List IV)', 'IMO GISIS / GMDSS Master Plan (COMSAR/Circ)'],
  body: `<ol><li>Open <b>ALRS Vol. 5 (NP285)</b> for the sea area you are in: find MF/HF DSC coast stations and their MMSI, and whether they accept <b>test calls</b>.</li><li>Choose an HF band by time of day and distance: lower bands (4–6 MHz) at night / shorter range, higher bands (12–16 MHz) by day / longer range.</li><li>Use the station's MMSI in the DSC "Test" call. Wait for the acknowledgement (usually within a few minutes).</li><li>Log the station, frequency, time (UTC) and result.</li></ol>
  <div class="callout tip">Add the stations you use often to <b>My coast stations</b> below, so you have them offline for the whole route.</div>`,
  custom: 'coastStations'
},
{
  id: 'gmdss-distress', title: 'Distress, urgency and safety procedures', summary: 'Step-by-step for DSC alert and voice message.',
  refs: ['SOLAS IV', 'IAMSAR Vol. III', 'ITU-R M.541'],
  body: `<h3>Sending a distress alert (on Master's order)</h3><ol><li>Press and hold the DSC DISTRESS button (5 s) — select nature of distress if time allows.</li><li>Wait for acknowledgement (max 5 min on VHF/MF). Set R/T to Ch 16 / 2182 kHz.</li><li>Send the voice message:</li></ol>
  <div class="callout mono">MAYDAY MAYDAY MAYDAY<br>THIS IS [ship name ×3], CALL SIGN [ ], MMSI [ ]<br>MAYDAY [ship name], MMSI, CALL SIGN<br>POSITION [lat/long]<br>NATURE OF DISTRESS [fire / flooding / …]<br>ASSISTANCE REQUIRED<br>[number of persons, other information]<br>OVER</div>
  <h3>Urgency and safety</h3><p><b>PAN PAN</b> ×3 — urgent message about the safety of a ship or person (e.g. MOB, medical). <b>SECURITE</b> ×3 — navigational or weather warning.</p>`
},
{
  id: 'gmdss-false', title: 'False alert cancellation', summary: 'What to do immediately if a false distress alert is sent.',
  refs: ['IMO Res. A.814(19)', 'COMSAR/Circ.25'],
  body: `<div class="callout warn">A false alert is not a crime if it is cancelled correctly. Not cancelling it is.</div>
  <h3>VHF DSC</h3><ol><li>Switch off / reset the equipment immediately (stop repeat transmissions).</li><li>Switch on and set to Ch 16. Broadcast:</li></ol>
  <div class="callout mono">ALL STATIONS ALL STATIONS ALL STATIONS<br>THIS IS [ship name ×3], CALL SIGN, MMSI, POSITION<br>CANCEL MY DISTRESS ALERT OF [date, time UTC]<br>= MASTER [ship name, call sign, MMSI, date, time UTC]</div>
  <h3>MF / HF DSC</h3><p>Same as VHF on 2182 kHz (MF) or the R/T frequency of the band used (e.g. 8291 kHz).</p>
  <h3>EPIRB</h3><p>Switch it off, then contact the nearest coast station or RCC and cancel the alert. Log everything.</p>
  <h3>Inmarsat-C</h3><p>Send a distress priority message to the RCC you were connected to, cancelling the alert.</p>`
},
{
  id: 'gmdss-navtex', title: 'NAVTEX and SafetyNET', summary: 'Station selection and message types you must not deselect.',
  refs: ['IMO NAVTEX Manual', 'ALRS Vol. 5'],
  body: `<p>NAVTEX: 518 kHz (international, English), 490 kHz (national), 4209.5 kHz (HF). Each station has a letter (B1) and transmits every 4 hours.</p>
  <table><tr><th>Code (B2)</th><th>Message type</th></tr>
  <tr><td><b>A</b></td><td>Navigational warnings — <b>cannot be rejected</b></td></tr>
  <tr><td><b>B</b></td><td>Meteorological warnings — <b>cannot be rejected</b></td></tr>
  <tr><td>C</td><td>Ice reports</td></tr>
  <tr><td><b>D</b></td><td>SAR information and piracy attacks — <b>cannot be rejected</b></td></tr>
  <tr><td>E</td><td>Weather forecasts</td></tr>
  <tr><td>F, G</td><td>Pilot / AIS service messages</td></tr>
  <tr><td>J</td><td>GNSS messages</td></tr>
  <tr><td><b>L</b></td><td>Navigational warnings (additional to A) — should not be rejected</td></tr>
  <tr><td>Z</td><td>No messages on hand</td></tr></table>`
},
{
  id: 'gmdss-log', title: 'GMDSS log book', summary: 'What to record.',
  refs: ['SOLAS IV/17', 'ITU Radio Regulations Art. 39 (Service documents)'],
  checklists: [{ title: 'Entries to make', items: ['Daily, weekly, monthly test results', 'Distress, urgency and safety communications (summary)', 'Important incidents connected with radio service', 'Position at least once a day', 'Reserve source checks', 'Name of the GMDSS operator on duty / signature', 'Master\'s signature (as per company)'] }]
},
{
  id: 'gmdss-docs', title: 'Licences and documents', summary: 'Radio station licence, certificates, registrations.',
  refs: ['ITU Radio Regulations', 'Flag (Liberia) radio licensing'],
  checklists: [{ title: 'Keep valid and on board', items: ['Ship Radio Station Licence (flag)', 'Cargo Ship Safety Radio Certificate + Record of Equipment (Form R)', 'GMDSS operator certificates (GOC) for the officers', 'EPIRB registration (with the flag / Cospas-Sarsat registry) — details match current vessel', 'Shore-based maintenance agreement (if used)', 'ALRS volumes / ITU lists up to date', 'MMSI and call sign displayed at the radio station'] }]
}
]);
