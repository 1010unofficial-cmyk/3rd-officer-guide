// Extra checklists and "how / example" hints shown under checklist items.
// addHints(topicId, [[text to match, hint html]]) – the first match wins.
// Wording follows SOLAS, the LSA/FSS Codes, the related MSC circulars, STCW and the ISPS Code.
// The ship's own PMS, SMS and maker's manuals take priority.
(function () {
  const H = addHints, C = addChecklists;

  // ================= NAVIGATION =================
  H('nav-takeover', [
    ['Arrive 10', 'At night, give your eyes at least 5 minutes in the dark before you take over. Use the red light only.'],
    ['0.05%', 'STCW A-VIII/1: BAC must not exceed 0.05%, or 0.25 mg/l in breath. No alcohol within 4 hours of a watch (most company policies say "zero").'],
    ['standing orders', 'Sign after you have read them. Example: "Read and understood — A. Shah 3/O, 14/01 2355".'],
    ['confirmed by a fix', 'Example: radar range 6.2 nm and bearing 045°T of a charted headland agree with the GPS position to within 0.1 nm.'],
    ['course made good', 'Compare the last two fixes: CMG 233°, 12.9 kn against a course steered of 235°, so the set is about 2° to port.'],
    ['CPA/TCPA', 'Ask, for example: "Target on the port bow, 7 nm, CPA 1.8 nm, TCPA 22 min, overtaking — anything agreed on VHF?"'],
    ['Steering mode', 'Example: "Autopilot, heading mode, No. 1 steering pump running". Check the off-course alarm is ON.'],
    ['compass errors', 'Look in the compass error book: last azimuth at 1730, error 1°E, deviation 2°W on the current heading.'],
    ['safety contour', 'Safety contour is usually draft + UKC + squat margin, set per the company formula. Check the alarm is ON, not just set.'],
    ['BNWAS', 'Check it is ON (usually "Auto" at sea), with the dormant period set per company (≤ 12 min, often 3–6 min).'],
    ['Navigation lights', 'Check the light panel shows no faults and look outside to see the lights yourself.'],
    ['I have the watch', 'Do not take over during a manoeuvre or a collision-avoidance action. Wait until it is finished (STCW A-VIII/2).'],
    ['handover time', 'Example deck log remark: "0000 Took over watch, all nav equipment in order. AS".']
  ]);
  H('nav-during', [
    ['Positions plotted', 'Open sea: every hour (or per the Master\'s orders). Coastal waters: every 15–30 min, or more often if the chart scale needs it.'],
    ['Gyro error', 'At least once per watch, and after every large alteration of course. Log it: "Azimuth of Sun: 1°E".'],
    ['Auto pilot', 'Changeover drill: switch to hand steering, steer 5 min, switch back. Do it before entering coastal waters.'],
    ['Weather observations', 'Write it like this: Wind NE 4, sea slight 3, swell NE low, vis good, baro 1012.4 hPa steady.'],
    ['NAVTEX', 'Initial the printout, plot the relevant warnings on ECDIS or the chart, and file it.'],
    ['Log book written', 'Fill every column before handing over. Correct a mistake with one line and your initials.']
  ]);
  C('nav-callmaster', [{ title: 'Call the Master at once if…', items: [
    '!Restricted visibility is met or expected || Call first, then start the fog routine: sound signals, lookout doubled, engines ready, radar on long and short range.',
    '!Traffic conditions or another vessel\'s movements cause concern || When in doubt, call early. Say: "Captain, target X on the starboard bow, CPA 0.5 nm, not answering VHF".',
    '!Difficulty in keeping the course',
    '!Land, a nav mark or soundings not sighted or obtained when expected',
    '!Land, a nav mark or soundings sighted or obtained unexpectedly',
    '!Main engine, steering gear or essential navigation equipment breaks down, or an alarm or indicator fails',
    'Radio equipment malfunctions',
    'Heavy weather: you suspect possible weather damage',
    'The ship meets a hazard to navigation (ice, derelict)',
    'Any other emergency, or when in any doubt'
  ] }, { title: 'How to call', items: [
    'State what is happening, the position and the action you have already taken',
    'Keep conning the ship until the Master says "I have the con" || STCW A-VIII/2 part 3-1: calling the Master does not take the responsibility off you until they take over.',
    'Write the time you called the Master and when they came to the bridge in the deck log || Example: "0312 Master called due restricted visibility. 0318 Master on bridge, took over conn."'
  ] }]);
  C('nav-corrections', [{ title: 'Weekly chart & publication corrections', items: [
    '!Weekly NtMs received (digital or paper) and recorded as received',
    '!ENC update disc / download applied, and the ECDIS update log checked for rejected or failed cells',
    'Paper charts corrected in ink, with the correction number and year written in the bottom left margin || Example: "2027 – 1234 – 1235".',
    'Chart correction log updated (chart number + NtM number)',
    'T&P notices plotted in pencil and logged; cancelled T&Ps erased',
    'Publications (ALRS, List of Lights, Sailing Directions) corrected or their digital editions updated',
    'ENC permits valid until after the end of the voyage',
    'NAVAREA / NAVTEX warnings for the route checked and plotted || Use the in-force list from the latest weekly NAVAREA bulletin.'
  ] }]);
  C('nav-emergency', [{ title: 'Any emergency — first actions (OOW)', items: [
    '!Raise the alarm (GA or fire alarm as appropriate) and call the Master',
    '!Engines on stand-by, ship in a safe heading / speed; sound signals and lights per COLREGs',
    'Note the time and position (press the VDR save / event button)',
    'Tell the engine room',
    'Broadcast (Urgency/Distress) only on the Master\'s order, unless there is grave and imminent danger to life',
    'Keep a running log of events: time, position, action'
  ] }, { title: 'Man overboard', items: [
    '!Throw a lifebuoy with light and smoke (MOB buoy on the bridge wing) || Throw it as close to the person as possible. Press MOB on the GPS/ECDIS straight away.',
    '!Shout "Man overboard, port/stbd side", sound the MOB signal as per your SMS, hoist flag "O"',
    'Lookout keeps pointing at the person and never loses sight',
    'Start a Williamson turn (person not in sight) or an Anderson turn (person in sight)',
    'Rescue boat crew to stations, VHF message to ships nearby'
  ] }, { title: 'Steering failure', items: [
    '!Switch to the second steering pump / other system, then try hand steering',
    'Hoist NUC signals (two all-round red lights / two balls), warn ships nearby',
    'Emergency steering from the steering gear room, using sound-powered phone communication'
  ] }]);
  H('nav-anchor', [
    ['swinging circle', 'Radius = the length of cable out + the ship\'s length, measured from the anchor\'s position (not the bridge).'],
    ['regular intervals', 'Typical: every 15–30 min. Write the radar range/bearing to two fixed objects and the GPS position.'],
    ['dragging', 'Signs: bearings changing, the ship not swinging with wind or tide, the chain shaking or leading out far. Engines and the Master first.']
  ]);

  // ================= LSA =================
  H('lsa-lifeboat', [
    ['Engine run ahead and astern', 'SOLAS III/20.6.3: engines run for at least 3 minutes total each week, provided the water temperature is above the engine\'s minimum.'],
    ['moved from stowed position', 'SOLAS III/20.6.4: move each boat from its stowed position (except free-fall boats) to show the launching gear works, if weather and sea allow.'],
    ['On-load release', 'Monthly operational test per the maker. Annual and 5-yearly thorough examination by the maker or an authorised firm (MSC.402(96)).'],
    ['Equipment inventory', 'Use the survival craft equipment list (LSA Code 4.1.5 / 4.4.8). Count the rations, water and pyrotechnics against their expiry dates.'],
    ['Falls', 'Falls are turned end for end at intervals not exceeding 30 months, and renewed every 5 years or when worn (SOLAS III/20.4).']
  ]);
  H('lsa-liferaft', [
    ['Service date', 'Every 12 months, at an approved service station (SOLAS III/20.8). It can be extended to 17 months only if the flag allows.'],
    ['HRU', 'Disposable HRUs (e.g. 2-year type) are replaced on their expiry date. Service-type HRUs are serviced every 12 months.'],
    ['weak link', 'Correct: painter → weak link → strong point. The weak link breaks so the raft floats free if the ship sinks. Never shackle the painter to the deck.'],
    ['lashings', 'Lashings must be the slip-hook / HRU arrangement, never wire or rope tied round the container.']
  ]);
  C('lsa-liferaft', [{ title: 'Annual service (raft landed or swapped)', items: [
    '!Service certificate received and filed, with the new date on the container label',
    'Raft re-stowed with the painter attached to the weak link and the HRU',
    'New HRU fitted if the old one expired, and its expiry date written in the register',
    'LSA register and Expiry tracker in this app updated',
    'Log book Part C entry: "Liferaft No. 2 serviced at …, new service due …"'
  ] }]);
  H('lsa-lifebuoy', [
    ['Correct number', 'Minimum by ship length (SOLAS III/32.1.1): under 100 m = 8, 100–150 m = 10, 150–200 m = 12, 200 m and over = 14.'],
    ['Lights and smoke', 'At least half have self-igniting lights. At least two (on the bridge wings) have light + smoke signals with quick release.'],
    ['Lifelines', 'At least one buoy on each side has a buoyant line of at least 30 m, or twice the stowage height above the lightest seagoing waterline.'],
    ['Brackets', 'Paint, rust or a cable tie that stops the buoy coming out is a PSC deficiency. Test it: lift it out of the bracket.']
  ]);
  H('lsa-lifejacket', [
    ['Count matches', 'One per person on board, plus extra for the watch stations (bridge, ECR) and remote stations. Add infant and child jackets if there are passengers.'],
    ['Light', 'Lights must work for 8 hours (LSA Code 2.2.3). Check the battery expiry date.']
  ]);
  H('lsa-pyro', [['Line-throwing', 'LSA Code 7.1: 4 projectiles, each able to carry the line at least 230 m in calm weather.']]);
  C('lsa-davit', [{ title: 'Weekly (with the lifeboat check)', items: [
    '!Davit and winch visually checked: no obstruction, no fallen objects on the tracks',
    'Power supply to the davit motor available (breaker on)',
    'Gripes and lashings correctly set, harbour pins removed at sea per procedure',
    'Embarkation ladder near the davit secured and ready'
  ] }, { title: 'Annual / 5-yearly', items: [
    'Annual thorough examination and operational test by the maker or authorised person (MSC.402(96))',
    'Winch brake dynamic test (annual: load equal to the lifeboat with equipment; 5-yearly: 1.1 × the maximum working load)',
    'Certificates filed, PMS updated'
  ] }]);
  C('lsa-embark', [{ title: 'Pilot ladder (if 3/O checks it)', items: [
    '!Ladder certificate on board, ladder marked, renewed within the maker\'s limit || SOLAS V/23 and IMO A.1045(27). Amended pilot transfer rules apply from 1 January 2028: check the current company / flag guidance.',
    '!Steps evenly spaced, horizontal, no cracks; side ropes not worn',
    'Ladder rigged so the pilot climbs 1.5–9 m; combination with the accommodation ladder above 9 m',
    'Lifebuoy with self-igniting light, heaving line and lighting at the boarding point',
    'Responsible officer in radio contact with the bridge, waiting at the boarding point'
  ] }]);

  // ================= FFA =================
  H('ffa-eebd', [
    ['Count and locations', 'At least 2 in accommodation and the required number in machinery spaces (SOLAS II-2/13.3.4, 13.4.3). Plus spares, as per your fire plan.'],
    ['Pressure gauge', 'Gauge in the green sector. Annual inspection (MSC.1/Circ.1432). Cylinder hydro test as per the maker / flag.']
  ]);
  C('ffa-eebd', [{ title: 'Training use', items: [
    'Training EEBD clearly marked "TRAINING" and kept separate',
    'Crew shown how to don an EEBD during fire / familiarisation drills',
    'Used units reported to the C/O for recharge or replacement'
  ] }]);
  H('ffa-hoses', [
    ['hose and nozzle', 'FSS Code / SOLAS II-2/10.2.3: hoses of non-perishable material; dual-purpose (spray/jet) nozzles with a shut-off.'],
    ['Spanners', 'One hose spanner and the hose box key (if any) at every hose box.']
  ]);
  C('ffa-hoses', [{ title: 'Annual pressure test (per PMS)', items: [
    '!Hose pressure-tested at the fire main working pressure (or as per PMS), no leaks at couplings',
    'Defective hoses removed and replaced; condemned hose cut so it is never used again',
    'Record sheet updated (hose number, date, result)',
    'Hoses rinsed with fresh water, dried and stowed flaked or rolled'
  ] }]);
  H('ffa-extinguisher', [
    ['Pressure gauge', 'Stored-pressure DCP and foam: gauge needle in the green. CO2: no gauge, so check the weight once a year (loss over 10% means recharge).'],
    ['Service label', 'Annual inspection (MSC.1/Circ.1432). Label it with the date and initials.'],
    ['Spare charges', 'SOLAS II-2/10.3.3: 100% spare charges for the first 10 extinguishers of each type, then 50% for the rest (max 60 total).']
  ]);
  C('ffa-liberia', [{ title: 'Quick flag-specific checks (FIR-001)', items: [
    '!Fire extinguishers serviced annually and hydro-tested every 10 years',
    'Fire control plan copies in a weathertight box outside the deckhouse, marked for shore firefighters',
    'Fire drills and training recorded in the Official Log Book Part C',
    'Fireman\'s outfits: 2 two-way portable radios for the fire teams (explosion-proof / intrinsically safe on tankers)',
    'Any equipment out of service reported to the Master; flag/class informed if required'
  ] }]);

  // ================= GMDSS =================
  H('gmdss-tests', [
    ['internal test without transmitting', 'Use the "self-test" or "internal test" menu. Never send a test distress alert.'],
    ['DSC test call', 'MF/HF test call to a coast station that accepts tests (see ALRS Vol. 5 / ITU list). Log: "1015Z DSC test call 8414.5 kHz to 004310000 — ack received".'],
    ['EPIRB: self-test', 'Use the TEST button only: a short press per the maker. Don\'t run long tests that drain the battery.'],
    ['Survival craft portable VHF', 'Test on a working channel, e.g. Ch 6 or 73, between two sets. Check the sealed (primary) battery\'s expiry date.']
  ]);
  C('gmdss-distress', [{ title: 'Own ship distress (Master\'s order)', items: [
    '!Distress alert by DSC (VHF Ch 70 / MF 2187.5 kHz) and/or Inmarsat / EPIRB, with the nature of distress || Press and hold the red DISTRESS button for 5 seconds. Select the nature if time allows.',
    '!Follow with a voice MAYDAY on Ch 16 / 2182 kHz: MAYDAY ×3, this is (name ×3, call sign, MMSI), position, nature, help required, persons on board',
    'Note the time and position in the GMDSS log; switch the SART on when abandoning',
    'Take the portable VHFs, SART and EPIRB to the survival craft'
  ] }, { title: 'Receiving a distress alert', items: [
    '!Inform the Master straight away; note the time, frequency, MMSI and position',
    '!Listen on the associated voice channel (Ch 16 / 2182 kHz) and do not acknowledge by DSC unless told to by the MRCC or the Master || MSC.1/Circ.1657/Rev.1 flow diagrams — see the DSC response topic.',
    'Acknowledge by voice if in the vicinity and able to help; contact the RCC',
    'Record everything in the GMDSS log (Section C) in pink highlight'
  ] }]);
  C('gmdss-false', [{ title: 'False alert — cancel at once', items: [
    '!Reset the equipment (stop the alert repeating)',
    '!VHF: voice on Ch 16 — "ALL STATIONS ×3, this is (name, call sign, MMSI, position). CANCEL my distress alert of (date, time UTC)". Master informed',
    'MF/HF: same on 2182 kHz / the voice frequency of the band used',
    'EPIRB: contact the nearest RCC and give the HEX ID / UIN; switch it off',
    'Inmarsat: send a cancellation to the RCC the alert went to',
    'Record in the GMDSS log; the Master informs the company (no penalty for an honest, properly cancelled alert)'
  ] }]);
  C('gmdss-navtex', [{ title: 'NAVTEX daily', items: [
    '!Correct stations (B1 letters) selected for the area, per ALRS Vol. 5',
    'Message types A, B, D and L never deselected (they can\'t be on most receivers)',
    'Paper and printer OK / display showing messages',
    'Relevant warnings plotted on ECDIS and passed to the next OOW',
    'Printouts initialled and filed'
  ] }]);
  C('gmdss-dsc-response', [{ title: 'Received a DSC distress alert — quick steps', items: [
    '!Master informed, alarm silenced, details written down (time, freq, MMSI, position, nature)',
    '!Listen on the voice channel for 5 min (VHF) or more (MF/HF) for a coast station acknowledgement',
    'VHF, ship in the vicinity: acknowledge by voice on Ch 16; DSC acknowledgement only if the alert keeps repeating and on RCC / Master\'s instruction',
    'MF/HF: do not acknowledge; inform the RCC; relay only on RCC instruction',
    'Logged in the GMDSS log with the action taken'
  ] }]);
  C('olb-gmdss', [{ title: 'GMDSS log — daily routine', items: [
    '!Date and UTC entered at the start of each day, with the noon position',
    '!Daily test entries: DSC internal tests, battery voltages (and battery sheet), printers',
    'MSI received and relevant ones listed (NAVAREA, weather)',
    'Distress, urgency and safety traffic logged and highlighted',
    'Watch periods and equipment switched off (in port, at a tanker berth) recorded',
    'Weekly / monthly tests recorded on their due day',
    'Master\'s signature on each day\'s page'
  ] }]);

  // ================= DRILLS =================
  H('drill-abandon', [
    ['muster', 'SOLAS III/19.3.3: summon crew to muster stations with the alarm, followed by a PA announcement.'],
    ['lifejackets', 'Check that every person wears it correctly: straps tied, light and whistle.'],
    ['lowered', 'SOLAS III/19.3.3.3: each lifeboat launched with its crew and manoeuvred in the water at least once every 3 months.']
  ]);
  C('drill-requirements', [{ title: 'Am I up to date? (monthly check)', items: [
    '!Every crew member did 1 abandon ship drill + 1 fire drill this month (SOLAS III/19.3.4)',
    '!New joiners got safety familiarisation before the voyage (III/19.2.2); if more than 25% of the crew missed last month\'s drills on board, drills held within 24 h of leaving port (III/19.3.2)',
    'Each lifeboat launched with crew every 3 months; free-fall boat launched every 6 months (or simulated launch per III/19.3.3.4)',
    'Rescue boat launched with crew every month, if reasonable and practicable',
    'Enclosed space entry & rescue drill every 2 months (III/19.3.6)',
    'Emergency steering drill every 3 months (V/26.4)',
    'On-board training on LSA/FFA within 2 weeks of joining (III/19.4)',
    'Drills recorded in the OLB Part C and drill evaluation reports filed'
  ] }]);
  C('drill-matrix', [{ title: 'Planning next month\'s drills', items: [
    'Drill dates agreed with the C/O and Master; scenarios rotated (fire location, MOB side)',
    'Port stays, cargo operations and weather taken into account',
    'Training topics linked to each drill (e.g. EEBD donning, SCBA, liferaft launching)',
    'Drill planner in this app updated after each drill'
  ] }]);

  // ================= ISPS =================
  C('isps-dos', [{ title: 'When is a DoS needed? (ISPS A/5)', items: [
    '!The ship is at a higher security level than the port facility, or than another ship it interfaces with',
    'There is an agreement on a DoS between Contracting Governments for certain voyages',
    'There has been a security threat or incident involving the ship or the port facility',
    'The ship is in a port that is not required to have an approved PFSP',
    'The ship is doing ship-to-ship activity with a ship that has no approved SSP'
  ] }, { title: 'Filling and keeping it', items: [
    'Both sides agree and initial the activity table; validity period and contacts filled',
    'Signed by the SSO (Master) and the PFSO / other ship\'s SSO',
    'Kept on board for the period the flag requires (at least the last 10 calls) || Mention it in the last 10 ports list: "DoS completed".'
  ] }]);
  C('isps-levels', [{ title: 'Security level change — actions', items: [
    '!Master and SSO informed; level change recorded with the time',
    '!Measures for the new level applied as per the SSP (access control, restricted areas, monitoring)',
    'Gangway watch briefed; extra ID checks and searches as per level',
    'Port facility / other ships informed where required',
    'Confirmation of the new level sent if requested',
    'Log book entry made (deck log or OLB narrative)'
  ] }]);
  H('isps-search', [
    ['stowaway', 'Search agreed areas in pairs, with radios; mark spaces as searched (e.g. with a sticker or chalk).'],
    ['Gangway', 'Gangway watch keeps the visitor log and checks ID against the expected visitor list.']
  ]);

  // ================= PAPERWORK & PORT =================
  C('bond-rules', [{ title: 'Month end — bond account', items: [
    '!Physical count of every item; closing stock = opening + received − issued',
    '!Any difference explained and signed by the Master',
    'Each crew member\'s total issue agreed and signed by them (or confirmed by app list)',
    'Deductions sent with the wages / portage bill',
    'Bond store locked; keys with the Master or nominated officer',
    'Alcohol issue within company limits; no issue to watchkeepers within 4 h of watch'
  ] }]);
  C('olb-samples', [{ title: 'Before the Master signs each page', items: [
    '!Every entry has the date of the event AND the date of entry',
    'Wording factual and in English; regulation quoted for drills and inspections',
    'Two signatures on Part C, D, F, G entries',
    'No blank lines left between entries; mistakes struck through with one line and initialled',
    'Departure drafts and freeboard entered in Part B for every departure'
  ] }]);
  C('port-generator', [{ title: 'Before you send the pre-arrival documents', items: [
    '!Crew list number matches the people on board (check the sign-on/off of this port)',
    '!No ID document expiring within the stay or within 6 months (the tool flags these)',
    'Same document type used for the whole list',
    'Last 10 ports with dates and security levels complete',
    'Signed by the Master and stamped; copy kept on file',
    'Agent confirms receipt'
  ] }]);
  C('en-usa', [{ title: 'US eNOA/D', items: [
    '!Submitted at least 96 h before arrival (or before departure from the last port if the voyage is under 96 h) || 33 CFR 160.212. Submitted via the NVMC eNOA/D portal or the agent.',
    '!Crew and persons in addition to crew details match passports / visas',
    'Last 5 ports and the security information included',
    'Certain dangerous cargo (CDC) declared if carried',
    'Update sent if ETA changes by more than 6 h, or crew / cargo changes',
    'Receipt confirmation filed',
    'US crew visas (C1/D) checked; CBP crew list (I-418) ready'
  ] }]);
  C('guide-psc', [{ title: 'PSC ready? Quick walk-round', items: [
    '!Fire doors close fully, no wedges, fire dampers operate',
    '!Lifeboat engine starts, on-load hooks reset, lifejackets and immersion suits as per list',
    'Emergency fire pump starts and gives pressure; emergency generator starts',
    'Charts / ENC updated, passage plan berth to berth, nav lights working',
    'Logbooks (deck, OLB, GMDSS, oil record) up to date and signed',
    'Crew familiar with their duties (PSC may ask anyone: "What is your muster station?")',
    'Certificates and documents valid (check the Expiry tracker)',
    'Rest hour records correct and signed'
  ] }]);
})();
