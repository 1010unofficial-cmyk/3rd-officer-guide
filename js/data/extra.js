// Additional topics built from the 3/O reference material (generic, no ship/company data).
addTopics('gmdss', [
{
  id: 'gmdss-dsc-response', title: 'Receiving a DSC distress alert (MSC.1/Circ.1657/Rev.1)', summary: 'What to do when another ship\'s distress alert comes in on VHF, MF or HF. New 2026 procedure.',
  refs: ['MSC.1/Circ.1657/Rev.1 (6 July 2026, supersedes Circ.1657)', 'ITU-R M.541', 'IAMSAR Manual Vol. III'],
  body: `<div class="callout warn"><b>Distress alerts, acknowledgements and relays may only be sent with the Master's permission.</b> Call the Master first.</div>
  <h3>VHF (Ch 70) or MF (2187.5 kHz) alert — Flow diagram 1</h3>
  <ol><li>Listen on <b>VHF Ch 16 / 2182 kHz</b> for 5 minutes.</li>
  <li>Has a coast station or RCC acknowledged it? <b>Yes:</b> reset the DSC and enter the details in the log.</li>
  <li><b>No</b> acknowledgement, but distress traffic is going on: reset, log, and be ready to help.</li>
  <li>No acknowledgement and no traffic, but the alert keeps repeating: <b>acknowledge by voice</b> (radiotelephony) to the ship in distress on Ch 16 / 2182 kHz, and inform a coast station or RCC.</li>
  <li>Can your ship help? Inform the coast station or RCC either way.</li></ol>
  <p><b>Never</b> send an "all ships" DSC distress relay after receiving a VHF or MF alert. Send a DSC acknowledgement only if a coast station or RCC tells you to.</p>
  <h3>HF alert — Flow diagram 2</h3>
  <ol><li>Listen on the associated HF voice channel for 5 minutes.</li>
  <li>Acknowledged or relayed by a coast station/RCC, or distress traffic in progress? Reset, log, and contact the RCC if your ship can help.</li>
  <li>Not acknowledged after 5 min: <b>inform a coast station or RCC</b> by the best available means. Send a DSC distress relay (manually, addressed to that station) <b>only if they tell you to</b>.</li></ol>
  <table><tr><th>HF band</th><th>DSC (kHz)</th><th>Voice (kHz)</th></tr>
  <tr><td>4 MHz</td><td>4207.5</td><td>4125</td></tr><tr><td>6 MHz</td><td>6312</td><td>6215</td></tr><tr><td>8 MHz</td><td>8414.5</td><td>8291</td></tr><tr><td>12 MHz</td><td>12577</td><td>12290</td></tr><tr><td>16 MHz</td><td>16804.5</td><td>16420</td></tr></table>
  <h3>Only two cases where a ship sends a distress relay</h3>
  <ul><li>An HF alert not acknowledged by a coast station within 5 minutes, <b>and</b> a coast station or RCC tells you to relay.</li>
  <li>You learn that a ship in distress cannot send its own alert, and the Master thinks more help is needed. Send it to an individual coast station or RCC if possible.</li></ul>
  <div class="callout">The circular recommends posting flow diagrams 1 and 2 on the bridge as A4 posters. Check that your bridge has the 2026 revision.</div>
  <h3>Your own ship in distress (IAMSAR Vol. III summary)</h3>
  <ul><li>Sinking or to be abandoned: send the distress alert (VHF/MF/HF DSC or Inmarsat), take the VHF, SART and EPIRB into the survival craft. The EPIRB should float free and activate automatically if it cannot be taken.</li>
  <li>Immediate help needed: send the distress alert, then communicate with RCC and ships.</li>
  <li>A potential problem: notify the RCC by VHF/MF/HF or Inmarsat early. Do not wait until it becomes a distress.</li></ul>`
},
{
  id: 'gmdss-howto', title: 'How to do the tests on common sets', summary: 'Example menu paths for common VHF, MF/HF, Inmarsat-C, EPIRB and AIS-SART models.',
  refs: ['Manufacturers\' operator manuals', 'Ship GMDSS file / Master\'s instructions'],
  body: `<div class="callout warn">Menus change with model and software version. Use the <b>quick reference card next to each set</b> or the manual. The paths below are examples from common bridge sets, for orientation only.</div>
  <h3>VHF DSC (example: Furuno FM-8900S)</h3>
  <ul><li><b>Daily self-test:</b> MENU → Maintenance → Self diagnosis. Check the result on screen.</li>
  <li><b>Weekly DSC test:</b> individual TEST call on Ch 70 to your own second VHF (VHF 1 → 2 and 2 → 1), or to a ship that agrees. Log: "VHF DSC test call VHF 1 → 2 and 2 → 1 on Ch 70, found satisfactory".</li>
  <li><b>Monthly operating check:</b> antenna and connectors secure; squelch works (turn fully anticlockwise: noise; clockwise: quiet); PTT gives TX on screen; normal conversation possible.</li></ul>
  <h3>MF/HF DSC (example: Furuno FS-1575/2575)</h3>
  <ul><li><b>Daily:</b> DIAGNOSTICS → Daily test (RX, DSC, watch receiver OK/NG); TX self-test into the antenna. Many sets print the result: sign it and file it.</li>
  <li><b>Weekly:</b> MENU → Test call to a coast station MMSI that accepts tests, on 2187.5 / 8414.5 kHz or another DSC frequency. Wait for the test acknowledgement. Log the station, MMSI, frequency and "ack received / no ack".</li></ul>
  <h3>Inmarsat-C (example: Furuno Felcom 18/19)</h3>
  <ul><li><b>PV test (performance verification):</b> Test menu → PV test. It is queued at the LES and the result is printed.</li>
  <li><b>Distress button test:</b> Test menu → Distress button test, then press and hold the button about 4 s. This does <b>not</b> transmit.</li>
  <li><b>Monthly test message:</b> send a short email/telex to the company or Master and confirm delivery.</li>
  <li>Check the correct NAVAREA/METAREA and ocean region are selected (log it daily).</li></ul>
  <h3>EPIRB (example: Jotron Tron 60AIS)</h3>
  <ul><li>Self-test: hold the switch to TEST. A pass is shown by the light code in the manual. Failure codes cover battery, transmitter, no GNSS position, and too many extended tests.</li>
  <li>The extended GNSS test is limited in number. Use it only as the manual says.</li>
  <li>Check HRU expiry, battery expiry, and that the ship's details on the label match. <b>Never tie the lanyard</b> to the ship.</li>
  <li>If activated by mistake: switch off, then report to the nearest RCC with the beacon ID, times and positions.</li></ul>
  <h3>AIS-SART / radar SART</h3>
  <ul><li>Test outdoors where possible. Switch to TEST: the indicator shows OK; error codes include low battery and transmitter faults.</li>
  <li>AIS-SART test: own AIS shows "SART TEST" (or "ACTIVE" if it is real!). Radar SART test: 12 dots on your X-band (3 cm) radar.</li>
  <li>Limit self-tests to once a month: each test uses the battery.</li></ul>
  <h3>NAVTEX</h3><ul><li>Monthly: clean the panel, check screws/connectors, look at the antenna. Self-test from MENU → Diagnostics on most sets.</li>
  <li>Message header format: <span class="mono">ZCZC B1 B2 B3B4</span>. B1 = station letter, B2 = message type (A–Z), B3B4 = serial number ("00" = emergency, always printed).</li></ul>
  <h3>Portable (survival craft) VHF</h3><ul><li>Test on a working channel (e.g. Ch 6, 13 or 16 for a short check only), using the rechargeable battery. Do not break the seal of the emergency lithium battery: check its expiry and seal only.</li></ul>`
}
]);

addTopics('ffa', [
{
  id: 'ffa-liberia', title: 'Liberian FFA maintenance schedule (FIR-001)', summary: 'Weekly to 10-yearly fire-protection checks required by the Liberian flag.',
  refs: ['Liberia Marine Notice FIR-001 (Rev. 02/26)', 'MSC.1/Circ.1432 and 1516', 'MSC.1/Circ.1318/Rev.1 (CO2)', 'MSC.1/Circ.1312 (foam)', 'MSC.532(107) / MSC.537(107) (PFOS ban)'],
  body: `<div class="callout warn">Liberia: <b>ship's officers do the monthly and quarterly examinations and record them in the Official Log Book.</b> Any fire system under repair before sailing needs a flag dispensation.</div>
  <p>Since 1 January 2026, foams containing <b>PFOS are prohibited</b>. Check that foam certificates say PFOS-free.</p>
  <table><tr><th>Interval</th><th>What</th></tr>
  <tr><td><b>Weekly</b></td><td>Fire detection, fixed gas system and fire door panels: lamp/indicator test. Fixed gas system valves in the correct position. PA and general alarm working. All BA and EEBD gauges in range. Low-location lighting (switch off normal lights in places). Water mist/sprinkler panels, pump unit and valves.</td></tr>
  <tr><td><b>Monthly</b></td><td>Extinguishers, fire pumps, hydrants, hoses and nozzles in place and in order. Fire pumps run to confirm pressure. Emergency fire pump fuel and heating. Fixed gas system: no leaks, stop valves closed, releases in position, piping and cylinders secure, alarms intact. Foam and DCP system valves and gauges. Sprinkler tanks, pressures, pump auto-start, a sample of section valves (all within a year). Firefighter's outfit lockers complete. Portable foam applicators and wheeled extinguishers. A sample of detectors and call points (all within 5 years).</td></tr>
  <tr><td><b>Quarterly</b></td><td>International shore connection. Foam concentrate quantity. Fire dampers (local operation). Fire doors in main vertical zone bulkheads. Water mist/sprinkler water quality.</td></tr>
  <tr><td><b>Annual</b> (with surveyor)</td><td>Fire pump flow tests; all hydrant valves; a sample of hoses pressure-tested at maximum fire main pressure (all within 5 years); detection test incl. emergency power change-over; fixed gas alarms, hoses, pilot lines; foam system flow test and foam samples (MSC.1/Circ.1312; first test at 3 years); fire dampers remote; galley duct grease; BA air quality, masks and demand valves; EEBDs; DCP agitation; foam applicator ratio and sealed containers; wheeled extinguishers (invert DCP).</td></tr>
  <tr><td><b>2-yearly / intermediate</b></td><td>Fixed gas cylinders weighed: refill if below the limit (FIR-001: 95% for HP cylinders in general, 90% for CO2). Discharge piping blown through.</td></tr>
  <tr><td><b>5-yearly</b></td><td>Internal inspection of control valves. Foam proportioners within +30/−10%. Steel SCBA cylinders hydro-tested. Low-location lighting luminance (A.752(18)). One extinguisher of each type and year examined.</td></tr>
  <tr><td><b>10-yearly</b></td><td>10% of gas cylinders hydro-tested (50%, then all if any fail). Flexible hoses renewed (≤ 10 years). All extinguishers and propellant cartridges hydro-tested.</td></tr></table>`
},
{
  id: 'ffa-helicopter', title: 'Helicopter operations: equipment and checks', summary: 'Fire-fighting and rescue equipment near the landing or winching area.',
  refs: ['ICS Guide to Helicopter/Ship Operations (Figure 2.9)', 'SOLAS II-2/18 (helicopter facilities)'],
  checklists: [
    { title: 'Fire-fighting (ready before the helicopter arrives)', items: ['!At least 2 dry powder extinguishers, total ≥ 45 kg', '!CO2 extinguishers, total ≥ 18 kg', '!Foam monitors or foam branch pipes able to reach all of the operating area (250/500/800 L/min for helicopters <15 m / 15–24 m / 24–35 m long, for at least 5 min)', '!At least 2 dual-purpose nozzles and hoses that reach every part; hoses primed and fire pumps running', 'At least 2 complete firefighter\'s outfits'] },
    { title: 'Rescue tools (kept together, protected from weather)', items: ['Red emergency signalling lamp', 'Large axe', 'Crowbar', 'Adjustable wrench', 'Fire-resistant blanket', 'Bolt cutters (60 cm)', 'Grab or salving hook', 'Heavy-duty hacksaw + 6 spare blades', 'Ladder', 'Lift line (5 mm, 15 m)', 'Side-cutting pliers', 'Set of screwdrivers', 'Harness knife with sheath', 'First aid kit'] },
    { title: 'Operation', items: ['Wind sock flying, marshalling batons ready', 'Area clear of loose objects; aerials/rails lowered as per checklist', 'Rescue boat ready; MOB/rescue team briefed', 'Radio contact with the pilot on the agreed channel', 'ICS helicopter/ship checklist completed and signed'] }
  ]
}
]);

addTopics('isps', [
{
  id: 'isps-piracy-checks', title: 'High risk area: pre-transit and in-transit checks', summary: 'Registration, reporting, hardening and the Liberian anti-piracy checklist.',
  refs: ['BMP Maritime Security (BMP MS, 2025) — replaces BMP5', 'Global Counter Piracy Guidance', 'Liberia Marine Security Advisory and Anti-Piracy Checklist (form SEC-004)', 'Ship Security Plan'],
  body: `<div class="callout">Liberian ships send the flag's <b>Anti-Piracy Checklist</b> with the notice of entering a high risk area, as the current Liberian Marine Security Advisory says. Most companies also have their own pre-transit assessment form for the office.</div>`,
  checklists: [
    { title: 'Before entering', items: ['!Vessel Movement Registration Form to MSCHOA (and UKMTO initial report) before entering the area', '!Voyage risk assessment and route plan done, with the latest MSCHOA/UKMTO information', '!Security level set as required (often level 2 or 3), notifications sent (flag, company, CSO)', 'Crew briefed and security/citadel drill carried out', 'All communications, SSAS, internal communications and PA tested', 'UKMTO/MSCHOA numbers posted in the wheelhouse and citadel', 'Citadel / safe muster point ready: water, food, first aid, satellite phone, toilet', 'Single controlled access to bridge and engine room', 'Lighting plan agreed', 'Extra lookouts arranged, binoculars and night optics ready'] },
    { title: 'Hardening', items: ['Razor wire rigged and secured (2 rows on low freeboard, photos for the office)', 'Fire hoses / water cannons rigged and tested', 'External doors and hatches secured from inside', 'Loose tools and equipment stowed so attackers cannot use them', 'Ladders and ropes removed from the ship\'s side', 'Warning signs posted; additional barriers aft if required', 'CCTV and radars working', 'Armed guards (if any): identity checked, flag approval, weapons and ammunition recorded'] },
    { title: 'During transit', items: ['!Position reports to UKMTO/MSCHOA at the required intervals', 'AIS policy as per the current guidance and Master\'s decision', 'Continuous deck patrols / watch, strict vigilance', '!Log book narrative entry on entering and leaving the area, with positions and MARSEC changes'] }
  ]
},
{
  id: 'isps-search', title: 'Security search and pre-departure security check', summary: 'Stowaway/contraband search areas and the pre-departure check.',
  refs: ['ISPS Code A/9, B/9', 'Ship Security Plan (search list and pre-departure check appendix)'],
  body: `<p>The SSP has the ship's own search list. The areas below are the usual ones. After each search and pre-departure check, <b>make an entry in the log book</b> (narrative or deck log as per company).</p>`,
  checklists: [
    { title: 'Typical search areas', items: ['Bridge deck: wheelhouse, chart space, radio, battery room, lockers', 'Accommodation: all decks, empty cabins, lockers, toilets, laundries, stairways, elevator trunk and recesses, cable/pipe ducts', 'Galley, provision stores, cold rooms, garbage store', 'Deck stores, paint and chemical store, bonded store, safety store', 'Exterior: monkey island, funnel casing, lifeboats and lifejacket boxes, emergency generator room', 'Engine room: workshops, stores, steering gear, emergency escape, purifier and machinery spaces', 'Forecastle: bosun store, chain lockers, hawse pipes, forward pump room', 'Cargo area: pump room, midship stores, deck shelters, foam room'] },
    { title: 'Pre-departure security check', items: ['Forecastle: doors locked, hatches battened, anchors secured, no ropes/ladders over the side', 'Cranes secured, cabins locked', 'Main deck: doors locked, hatches battened, sounding pipe covers secure, manifolds secured', 'Lifeboats secured and searched', 'Poop deck: doors locked, hatches battened, no ropes over the side', '!All crew and passengers on board and accounted for', '!Security search completed', 'Gangway manned and ready to be recovered; outdoor lighting on', 'Pilot ladder monitored if rigged'] }
  ]
},
{
  id: 'isps-visitor', title: 'Visitor briefing and alarm signals', summary: 'What to tell visitors, contractors and riding teams when they board.',
  refs: ['SOLAS III/6.4.2 (general emergency alarm)', 'LSA Code 7.2.1', 'Ship muster list (actual signals)'],
  body: `<table><tr><th>Alarm</th><th>Common signal (check your muster list)</th></tr>
  <tr><td><b>General emergency</b></td><td>7 or more short blasts + 1 long blast on whistle and alarm bells (SOLAS/LSA Code)</td></tr>
  <tr><td>Abandon ship</td><td>General alarm followed by the Master's verbal order on the PA</td></tr>
  <tr><td>Fire</td><td>Continuous / intermittent ringing on the fire alarm or PA (ship-specific)</td></tr>
  <tr><td>Man overboard</td><td>Often general alarm + 3 long blasts, "MAN OVERBOARD" on PA (ship-specific)</td></tr>
  <tr><td>Oil spill</td><td>Often general alarm + "OIL SPILL" announced on PA (ship-specific)</td></tr></table>`,
  checklists: [{ title: 'Visitor familiarisation', items: ['!Alarm signals and what to do', '!Muster station and escape routes', 'Lifejacket location and donning', 'Smoking areas, no-smoking areas, no naked lights', 'Restricted areas and need for escort', 'PPE required on deck', 'Visitor recorded in the gangway log with ID checked', 'Familiarisation form signed by visitor and officer'] }]
}
]);

addTopics('drills', [
{
  id: 'drill-report', title: 'Drill report writer', summary: 'Record a drill as it happens (timed events), evaluate it, print the report and get the log book wording.',
  custom: 'drillReport'
},
{
  id: 'drill-matrix', title: 'Annual drill matrix (tankers and dual-fuel)', summary: 'Drills most tanker companies schedule over a year, beyond the SOLAS minimum.',
  refs: ['SOLAS III/19, II-2/15', 'ISPS Code B/13', 'IGF Code (ships using gas fuel)', 'OCIMF SIRE 2.0 expectations', 'Company drill matrix'],
  tanker: false,
  body: `<p>Use this to plan a monthly schedule. Rotate <b>locations</b> and <b>scenarios</b> so that over a year every space and every emergency in the shipboard emergency plan is covered. The same person should not be absent from consecutive drills.</p>
  <table><tr><th>Drill</th><th>Typical frequency / note</th></tr>
  <tr><td>Fire (rotate: accommodation, galley, stores, cargo deck, pump room, engine room with EEBD escape)</td><td>Monthly</td></tr>
  <tr><td>Abandon ship (boats moved from stowage weekly; lowered and manoeuvred in water every 3 months)</td><td>Monthly</td></tr>
  <tr><td>Enclosed space entry and rescue (alternate spaces)</td><td>Every 2 months</td></tr>
  <tr><td>Oil spill / SOPEP; VRP exercise (US trade)</td><td>Quarterly / as per plan</td></tr>
  <tr><td>Steering gear failure (emergency steering)</td><td>Quarterly</td></tr>
  <tr><td>Security drills (stowaway, bomb threat, piracy, hijack, evacuation); SSAS test</td><td>Quarterly; all scenarios once a year; SSAS yearly and before high risk areas</td></tr>
  <tr><td>Flooding (all spaces over a year), collision, grounding, blackout, towing</td><td>Rotating, usually every 3–6 months</td></tr>
  <tr><td>Man overboard; medical emergency / CPR; helicopter operations</td><td>Every 3–6 months</td></tr>
  <tr><td>Navigation equipment failure (ECDIS, gyro), VDR data save/playback</td><td>Every 3 months</td></tr>
  <tr><td>GMDSS use and emergency communications; cyber incident</td><td>Every 3–6 months</td></tr>
  <tr><td>STS emergency (if doing STS)</td><td>Before the operation (often within 7 days)</td></tr>
  <tr><td><b>Dual-fuel / LNG:</b> gas leak, ESD test before each bunkering, LNG spill, blackout in gas mode, fire in the fuel gas supply area, cryogenic (cold) burn response, annual table-top exercise</td><td>As per IGF Code manual and company matrix</td></tr></table>
  <div class="callout">Within 24 h of leaving port, hold abandon ship and fire drills if more than 25% of the crew did not take part in one on this ship last month. Drills can be brought forward when a port stay or weather will prevent them; if one cannot be held, record why in the log.</div>`
}
]);

addTopics('port', [
{
  id: 'port-generator', title: 'Port papers tool (crew list, last 10 ports, nil list)', summary: 'Keep crew and port call data on your phone and print FAL-style lists in seconds.',
  refs: ['IMO FAL Convention: FAL 4 (crew effects), FAL 5 (crew list)', 'SOLAS XI-2/9.2.3 (last 10 port calls)'],
  custom: 'portPapers'
},
{
  id: 'port-set', title: 'Standard arrival/departure set', summary: 'The papers most agents ask for, in the usual order.',
  refs: ['IMO FAL Convention Standard 2.1', 'Port and agent requirements'],
  checklists: [{ title: 'Usual set (check the agent\'s list for each port)', items: ['!Ship\'s particulars', '!Crew list (FAL 5) — arrival and departure', '!Ship\'s stores declaration (FAL 3): bunkers, provisions, bonded stores, deck/engine stores', '!Crew\'s effects declaration (FAL 4): spirits, beer, cigarettes and dutiable personal effects', '!Maritime Declaration of Health, with ship sanitation certificate (last ports within 30 days)', 'Currency declaration per crew member and ship\'s cash', 'Nil list: arms and ammunition, animals, passengers, stowaways, narcotics', 'Controlled medicines / narcotic list (kept in the Master\'s safe)', 'Crew vaccination list (yellow fever)', '!Last 10 ports with UN/LOCODE, dates and security level', 'Port calls in the last 2 years (some countries)', 'Crew visa status (e.g. US)', 'ISSC, ISPS details and pre-arrival security information', 'Certificates list / copies as requested'] }]
}
]);

addTopics('guide', [
{
  id: 'guide-refs', title: 'Where this content comes from', summary: 'How the reference material you collected was used in the app.',
  body: `<p>In version 0.2, content was added from a real 3/O working folder and photographs of Official Log Books. Personal data, company names, ship details and confidential Ship Security Plan content were <b>not</b> copied. Only procedures, wording patterns and checklists were used.</p>
  <table><tr><th>Source type</th><th>Used in</th></tr>
  <tr><td>Liberian Official Log Book (RLM-112) instructions and filled-in pages</td><td>Official Log Book → section-by-section guide, sample entries, Log entry writer</td></tr>
  <tr><td>Liberian GMDSS Radio Log Book instructions and filled-in pages</td><td>Official Log Book → GMDSS Radio Log Book; GMDSS entries in the Log entry writer</td></tr>
  <tr><td>3/O task list and "things to do" notes</td><td>Paperwork → Monthly admin calendar, Crew change, Certificates</td></tr>
  <tr><td>Standard PMS job list (3/O jobs)</td><td>Paperwork → Typical 3/O PMS jobs; new Planner routines</td></tr>
  <tr><td>LSA/FFA maintenance manuals, inventories and certificate lists</td><td>Expiry tracker types; LSA/FFA checklists</td></tr>
  <tr><td>Liberia Marine Notice FIR-001 (fire protection maintenance)</td><td>FFA → Liberian FFA maintenance schedule</td></tr>
  <tr><td>GMDSS plan, equipment manuals, distress guidance, MSC.1/Circ.1657/Rev.1</td><td>GMDSS → Receiving a DSC distress alert; How to do the tests</td></tr>
  <tr><td>Drill matrix and drill evaluation report forms</td><td>Drills → Annual drill matrix; Drill report writer</td></tr>
  <tr><td>Port paper templates and checklists</td><td>Port Papers → Port papers tool; Standard set</td></tr>
  <tr><td>Anti-piracy checklist, transit assessment, security search and pre-departure forms</td><td>ISPS → High risk area checks; Security search</td></tr>
  <tr><td>Familiarisation forms</td><td>Paperwork → Safety familiarisation</td></tr>
  <tr><td>Helicopter guide extract and equipment list</td><td>FFA → Helicopter operations</td></tr></table>
  <p class="small muted">Not used: personal photos and IDs, crew lists and contracts, signatures and stamps, password files, a password-protected beer record, and newspaper articles.</p>`
}
]);
