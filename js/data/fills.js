// "How to fill it in" examples: drawn sample pages with numbered pins.
// All names, ships and numbers are FICTIONAL examples. Cells: plain string = handwriting;
// {t, cls:'p'} = printed text; {t, cls:'sig'} = signature; [n] in text = red numbered pin.
(function () {
  const P = t => ({ t, cls: 'p' });
  const SIG = t => ({ t, cls: 'sig' });

  // ---------------- Official Log Book ----------------
  addFill('olb-overview', {
    title: 'Part C — drills and inspections', form: 'Official Log Book (RLM-112)', page: 'Part III.C',
    heading: 'Record of musters, abandon ship drills, fire drills, enclosed-space entry and rescue drills, training of crew and inspections of LSA/FFA',
    cols: ['Date of muster, drill, training or inspection', 'Nature of muster, drill, training or inspection (incl. condition of LSA/FFA)', 'Date of entry', 'Signatures of Master and member of crew'],
    rows: [
      ['[1] 09/01/2027', '[2] Weekly inspection of all LSA/FFA equipment carried out as per SOLAS Ch. III Reg. 20.6 & Ch. II-2 Reg. 14. Both L/B moved from stowed position, engines run ahead & astern. All found satisfactory.', '[3] 09/01/2027', SIG('[4] R. Menon / A. Shah 3/O')],
      ['12/01/2027', 'Fire in galley & abandon ship drill carried out as per drill schedule & SOLAS Ch. III Reg. 19. All crew mustered in 4 min. Emcy fire pump started, 2 jets. Both L/B lowered to embarkation deck. All found satisfactory.', '12/01/2027', SIG('R. Menon / A. Shah')],
      ['15/01/2027', '[5] Abandon ship drill not carried out as scheduled: vessel rolling and pitching heavily, unsafe. To be carried out at next suitable opportunity.', '15/01/2027', SIG('R. Menon / A. Shah')]
    ],
    pins: ['Date the drill or inspection actually happened (dd/mm/yyyy).', 'Say what was done and the regulation. For drills, give the scenario and the result. Keep to facts.', 'Date you wrote the entry. Write it the same day if you can.', '<b>Both</b> signatures are needed: Master + one crew member. Without both, the entry is not valid proof.', 'If a drill could not be held, write the reason here. It must then be held at the next opportunity.'],
    note: 'Correct a mistake with one straight line and your initials. Never use correction fluid.'
  });
  addFill('olb-overview', {
    title: 'Part I — narrative entries', form: 'Official Log Book (RLM-112)', page: 'Part III.I',
    heading: 'Narrative entries',
    cols: ['Date and hour of occurrence', 'Place or lat/long at sea', 'Date of entry', 'Entries required by the Official Log Book Regulations'],
    rows: [
      ['[1] 18/01/2027 1230 UTC', '[2] 12°10.0\'N 045°20.0\'E', '18/01/2027', '[3] Vessel entered the high risk area. MARSEC level raised from 1 to 3. Notification sent to all parties. Security and hardening measures taken as per SSP and BMP. Position reports sent at regular intervals.<br>' + '<span class="sig">R. Menon, Master</span>'],
      ['22/01/2027', 'Port of Fujairah', '22/01/2027', '[4] This is to put on record that the crew of Ref. No. 12 & 14 signed off at Fujairah.<br><span class="sig">R. Menon, Master</span> &nbsp; <span class="sig">A. Shah 3/O</span>']
    ],
    pins: ['Date and time of the event (state UTC or LT).', 'Where it happened: port, berth or lat/long at sea.', 'Write it like a statement of fact. Long matters go in an annexed document, referred to here.', 'Sign-offs go here. Use the Ref. No. from Part III.A, and put this page number in column 4 of Part III.A.']
  });
  addFill('olb-samples', {
    title: 'Part D — steering gear tests', form: 'Official Log Book (RLM-112)', page: 'Part III.D',
    heading: 'Record of tests, drills and inspections of the ship\'s steering gear system',
    cols: ['Date, time and place of test or pre-sea check', 'Nature of inspection, testing or drills of steering gear', 'Date of entry', 'Signature of Master and officer'],
    rows: [['[1] 21/01/2027 0700–0730 LT Fujairah anch.', '[2] Pre-departure Fujairah: steering gear alarms, tests and checks carried out as per SOLAS Ch. V Reg. 26. All found satisfactory and in good working order.', '21/01/2027', SIG('R. Menon / A. Shah')],
      ['[3] 02/02/2027 1000–1040 LT at sea', 'Emergency steering drill carried out as per SOLAS Ch. V Reg. 26.4. Direct control from steering gear room, communication with bridge and gyro repeater checked. All found satisfactory.', '02/02/2027', SIG('R. Menon / A. Shah')]],
    pins: ['Tests are done within 12 hours before departure. Write the time span and the port.', 'Quote SOLAS V/26 and give the result.', 'Emergency steering drill at least every 3 months. Many companies also want it in the deck log.']
  });
  addFill('olb-samples', {
    title: 'Part B — drafts and freeboard on departure', form: 'Official Log Book (RLM-112)', page: 'Part III.B',
    cols: ['Port of departure', 'Date of departure', 'Draft FWD', 'Draft AFT', 'Freeboard PORT', 'Freeboard STBD', 'Mean', 'FW allowance', 'Governing load line', 'Master\'s signature'],
    rows: [['[1] Singapore', '18/01/2027', '[2] 8.00', '11.60', '[3] 17450', '17450', '17450', '—', '[4] Tropical', SIG('R. Menon')],
      ['Fujairah, U.A.E.', '22/01/2027', '20.50', '20.80', '5950', '5950', '5950', '—', 'Summer', SIG('R. Menon')]],
    pins: ['One line for every departure port.', 'Drafts in metres, read on departure (or from the final cargo figures).', 'Freeboard in millimetres, port and starboard, then the mean.', 'The load line zone that applies to the voyage (Tropical, Summer, Winter…).']
  });
  addFill('olb-samples', {
    title: 'Parts F & G — weekly MLC inspections', form: 'Official Log Book (RLM-112)', page: 'Parts III.F and III.G',
    cols: ['Date & time of inspection', 'Names and ranks making the inspection', 'Particulars (accommodation / food and water)', 'Date of entry', 'Signature of Master and a seafarer'],
    rows: [['[1] 10/01/2027 1030 LT', '[2] Capt. R. Menon, C/O K. Das', '[3] All accommodation spaces, stores and crew cabins inspected. All found in neat, clean and good hygienic condition.', '10/01/2027', SIG('R. Menon / K. Das')],
      ['10/01/2027 1100 LT', 'Capt. R. Menon, Ch. Cook L. Cruz', 'Galley, dry provision store and reefer rooms checked. All found clean and hygienic. Sufficient stock of food and water on board.', '10/01/2027', SIG('R. Menon / L. Cruz')]],
    pins: ['At least once every 7 days.', 'The Master (or designee) and the crew member who goes round with them.', 'If something is not in order, say what it is and what was done about it.']
  });

  // ---------------- GMDSS logs ----------------
  addFill('olb-gmdss', {
    title: 'Section D — daily test entry', form: 'GMDSS/Radio Equipment Test and Checks Log', page: 'Section D',
    cols: ['Date & time UTC', 'Equipment tested / checked', 'Operator\'s actions or remarks', 'Operational Y/N', 'Master\'s signature'],
    rows: [['[1] 14/01/2027 0600Z', '<span class="hl">[2] Daily test</span>', 'Posn: 21°31.9\'N 065°13.2\'E', '', ''],
      ['', 'VHF, MF/HF, Sat-C 1&2, AIS, NAVTEX', '[3] Self-test carried out. All found satisfactory.', 'Y', ''],
      ['', 'Sat-C No. 1 & 2', 'NAVAREA "IX" and Ocean Region "IOR" selected. Found in order.', 'Y', ''],
      ['', 'GMDSS battery', '[4] Off/on-load tested 26.0 V / 25.9 V. Found in order.', 'Y', ''],
      ['', 'All GMDSS equipment & printers', 'Found in good working order with sufficient paper. <span class="sig">AS 3/O</span>', 'Y', SIG('[5] R.M.')]],
    pins: ['Always UTC in the GMDSS log.', 'Many ships highlight daily/weekly/monthly tests in yellow and distress traffic in pink, so they are easy to find.', 'One line per piece of equipment, with Y/N in the "operational" column.', 'Write the battery voltages you actually read. Battery readings also go on the Appendix A battery sheet.', 'The Master inspects and signs each day\'s entries.']
  });
  addFill('olb-gmdss', {
    title: 'Section C — communications log', form: 'GMDSS/Radio Communication Log', page: 'Section C',
    cols: ['Date & time UTC', 'Station from', 'Station to', 'Operator\'s actions or remarks', 'Freq / channel / system', 'Master\'s sign.'],
    rows: [['[1] 1410Z', '312', 'CQ', 'Rcvd NAVAREA IX nav warning 473/26. Plotted on ECDIS.', 'EGC / Sat-C', ''],
      ['1900Z', 'PMO', 'CQ', 'Rcvd Wx forecast for METAREA IX. Noted.', 'Sat-C', ''],
      ['<span class="hlp">[2] 1907Z</span>', '<span class="hlp">MMSI 563xxxxxx</span>', 'All ships', '<span class="hlp">Rcvd DSC distress alert, posn 21°33\'N 064°17\'E, undesignated. Ack by coast station. Master & all OOW informed. Listening watch Ch 16.</span>', 'VHF Ch 70', SIG('R.M.')],
      ['[3] 0300Z–0700Z', '', '', 'GMDSS watch maintained (vessel at anchor).', 'VHF 16/70', '']],
    pins: ['Every MSI message you receive and act on: number, area and action ("plotted", "noted").', 'Distress traffic: who, where, what you heard, who acknowledged, and who you informed. Highlight it.', 'In port or at anchor, log the watch periods and any equipment switched off (e.g. MF/HF off at a tanker berth).']
  });
  addFill('olb-gmdss', {
    title: 'Appendix A — battery log sheet', form: 'Reserve source of energy — battery log', page: 'Appendix A', narrow: true,
    cols: ['Battery #', 'Reading voltage', 'Charging supply voltage', 'Remarks & date'],
    rows: [['[1] Set #1', '[2] 26.0 V', '[3] 27.0 V', 'Satisfactory 14/01'], ['Set #1', '25.9 V', '27.0 V', 'Satisfactory 15/01'], ['Set #1', '25.8 V', '27.0 V', '[4] Satisfactory 16/01']],
    pins: ['Battery type, maker, in-service date and number of batteries go in the header of the sheet.', 'Voltage with the charger off (on battery).', 'Charger output voltage.', 'If a reading drops, say so, tell the ETO and the Master, and record what was done.']
  });

  // ---------------- Port papers ----------------
  addFill('port-generator', {
    title: 'Crew list — IMO FAL Form 5', form: 'IMO FAL Form 5', page: 'Arrival ☑ Departure ☐',
    heading: 'CREW LIST',
    cols: ['No.', 'Family name, given names', 'Rank or rating', 'Nationality', 'Date & place of birth', 'Nature & no. of identity document', 'Expiry'],
    rows: [[P('1'), 'MENON, Rahul', 'Master', 'Indian', '01/01/1980 Kochi', '[1] CDC MUM123456', '[2] 30/06/2030'],
      [P('2'), 'DAS, Kiran', 'Chief Officer', 'Indian', '05/05/1986 Kolkata', 'CDC KOL654321', '12/03/2029'],
      [P('3'), 'SHAH, Arjun', '3rd Officer', 'Indian', '02/02/1998 Pune', 'CDC MUM111222', '05/06/2032'],
      [P('4'), 'CRUZ, Luis', 'Chief Cook', 'Filipino', '03/03/1985 Manila', '[3] PP P1234567A', '20/11/2030']],
    after: '[4] Name of ship: MV EXAMPLE STAR &nbsp; IMO: 9000001 &nbsp; Call sign: D5XX0 &nbsp; Flag: Liberia &nbsp; Port of arrival: Singapore &nbsp; Date: 18/01/2027 &nbsp;&nbsp; <span class="sig">R. Menon, Master</span> <span class="stamp">SHIP\'S STAMP</span>',
    pins: ['Use the same document for each person on every list. Usually the seaman\'s book (CDC); some ports want the passport.', 'Check every expiry date before sending. Agents and immigration reject lists with expired documents.', 'If you use a passport, write "PP". If you use a seaman\'s book, write "CDC" or "SB".', 'Header: ship details, port, arrival or departure, date, the Master\'s signature and the ship\'s stamp.'],
    note: 'The Port papers tool on this page prints this list from the crew you enter.'
  });
  addFill('port-set', {
    title: 'Crew\'s effects declaration — FAL Form 4', form: 'IMO FAL Form 4', page: 'Arrival',
    cols: ['No.', 'Family name, given names', 'Rank', 'Effects ineligible for relief from customs duties and taxes or subject to prohibitions or restrictions', 'Signature'],
    rows: [[P('1'), 'MENON, Rahul', 'Master', '[1] 1 bottle whisky (1 L), 1 carton cigarettes', SIG('R. Menon')], [P('2'), 'DAS, Kiran', 'C/O', '[2] NIL', SIG('K. Das')], [P('3'), 'SHAH, Arjun', '3/O', '1 laptop (personal use), 6 cans beer', SIG('A. Shah')]],
    pins: ['Spirits, beer, cigarettes and dutiable or valuable items each person holds. Collect the figures from each crew member before arrival.', 'Write "NIL" rather than leaving a blank. Each person signs their own line.']
  });
  addFill('port-set', {
    title: 'Ship\'s stores declaration — FAL Form 3 (bonded stores part)', form: 'IMO FAL Form 3', page: 'Arrival',
    cols: ['Name of article', 'Quantity', 'Location on board', 'Official use'],
    rows: [['[1] Beer (330 ml cans)', '[2] 412 cans', '[3] Bonded store (sealed)', ''], ['Cigarettes', '38 cartons', 'Bonded store (sealed)', ''], ['Whisky 1 L', '12 bottles', 'Bonded store (sealed)', ''], ['Fuel oil (VLSFO)', '1,850 MT', 'FO tanks', '']],
    pins: ['List items by type, the same way as the bond stock sheet.', 'Use the closing stock from your bond account the day before arrival. The figures must agree with the FAL 4 and the physical count.', 'Customs may seal the bonded store. Note the seal number and do not open it until customs allow.']
  });
  addFill('port-set', {
    title: 'Last 10 ports of call (security information)', form: 'Pre-arrival security information', page: 'SOLAS XI-2/9',
    cols: ['No.', 'Port', 'UN/LOCODE', 'Arrival', 'Departure', 'Security level', 'Special / additional security measures'],
    rows: [[P('1'), 'Fujairah', '[1] AEFJR', '20/01/2027', '22/01/2027', '[2] 1', '[3] NIL'], [P('2'), 'Singapore', 'SGSIN', '15/01/2027', '18/01/2027', '1', 'NIL'], [P('3'), 'Ulsan', 'KRUSN', '28/12/2026', '01/01/2027', '1', 'DoS with port facility (ship at level 2)']],
    pins: ['UN/LOCODE: 2-letter country code + 3-letter place code.', 'The level the <b>ship</b> was operating at during the call.', 'Any extra measures: a DoS, a higher level, a security incident, or an STS with a non-ISPS ship.']
  });

  // ---------------- Bond ----------------
  addFill('bond-rules', {
    title: 'Monthly bonded store account', form: 'Bond account', page: 'January 2027',
    cols: ['Item', 'Opening stock', 'Received', 'Issued', 'Closing stock', 'Unit price (USD)', 'Value issued (USD)'],
    rows: [['Beer 330 ml (can)', '[1] 300', '[2] 240', '[3] 128', '[4] 412', '0.90', '115.20'], ['Soft drinks (can)', '180', '120', '64', '236', '0.50', '32.00'], ['Cigarettes (carton)', '40', '10', '12', '38', '18.00', '216.00']],
    pins: ['Opening stock = last month\'s closing stock.', 'Received: from the supply delivery note or invoice. Check the physical count when it comes on board.', 'Issued: the total of all individual issues to crew this month. Each crew member\'s total goes to their wage deduction.', 'Closing = opening + received − issued. Count it physically. Any difference must be explained to the Master.'],
    note: 'The Bond & Beer screen works out the issues per crew member for you (Month tab).'
  });

  // ---------------- ISPS ----------------
  addFill('isps-dos', {
    title: 'Declaration of Security (ship/port) — activity table', form: 'Declaration of Security', page: 'ISPS Code Part B, Appendix 1',
    cols: ['Activity', 'The port facility', 'The ship'],
    rows: [[P('Ensuring the performance of all security duties'), '[1] JT', '[2] RM'], [P('Monitoring restricted areas'), 'JT', 'RM'], [P('Controlling access to the ship'), '[3] —', 'RM'], [P('Monitoring of the ship, incl. berthing areas'), 'JT', 'RM'], [P('Handling of cargo'), 'JT', 'RM'], [P('Delivery of ship\'s stores'), 'JT', 'RM'], [P('Ensuring security communication is available'), 'JT', 'RM']],
    after: '[4] Valid from 20/01/2027 to 22/01/2027 for cargo operations at berth 3. Ship security level: 2; port facility level: 1. Contact: VHF Ch 74.',
    pins: ['The PFSO initials the activities the port facility will do.', 'The SSO (usually the Master) initials the activities the ship will do.', 'A dash means that party does not do it. Agree this before signing.', 'Fill in the period, activities, security levels and how to contact each other. Both sign. Keep it in the ISPS file for the period your flag requires.']
  });
  addFill('isps-search', {
    title: 'Pre-departure security check', form: 'Pre-departure security check (SSP appendix)', page: 'Dep. Singapore', narrow: true,
    cols: ['Area / item', 'Checked'],
    rows: [[P('Forecastle: all doors closed and locked'), '[1] ✓'], [P('Anchors checked and up and secure'), '✓'], [P('No loose ropes or ladders hanging over the side'), '✓'], [P('Lifeboats secured and searched'), '✓'], [P('All crew on board and accounted for'), '[2] ✓ 24/24'], [P('Gangway manned and ready to be recovered'), '✓']],
    after: '[3] Conducted at: Singapore, 18/01/2027, 1420 LT. By: A. Shah, 3/O. <span class="sig">A. Shah</span>',
    pins: ['Tick only what you actually checked yourself.', 'Write the head count against the crew list.', 'Place, date, time, name and rank. Then make a log book entry saying the check was done.']
  });

  // ---------------- LSA / FFA registers ----------------
  addFill('lsa-lifebuoy', {
    title: 'Lifebuoy monthly inspection register', form: 'LSA register', page: 'Lifebuoys',
    cols: ['No.', 'Location', 'Attachment', 'Light expiry', 'Smoke expiry', 'Retro-tape / ship\'s name', 'Condition', 'Checked'],
    rows: [['1', 'Bridge wing P', '[1] Light + smoke (MOB)', '[2] 05/2029', '05/2029', '[3] OK', 'Good', '14/01'], ['2', 'Bridge wing S', 'Light + smoke (MOB)', '05/2029', '05/2029', 'OK', 'Good', '14/01'], ['3', 'Main deck P midship', '[4] Line 30 m', '—', '—', 'OK', 'Good', '14/01'], ['4', 'Poop deck S', 'Light', '11/2028', '—', 'Tape faded', '[5] Tape renewed', '14/01']],
    pins: ['What is attached: self-igniting light, smoke signal, buoyant line.', 'Expiry dates from the label. Put them in the app\'s Expiry tracker too.', 'Retro-reflective tape and ship\'s name / port of registry in capitals.', 'At least one buoy on each side has a buoyant line (at least 30 m, or twice the stowage height above the waterline).', 'Write the defect and the action taken. Don\'t just write "Good".']
  });
  addFill('lsa-pyro', {
    title: 'Pyrotechnics inventory', form: 'LSA register', page: 'Pyrotechnics & LTA', narrow: true,
    cols: ['Item', 'Location', 'Qty', 'Expiry'],
    rows: [['Rocket parachute flares', 'Bridge', '[1] 12', '[2] 05/2029'], ['Hand flares', 'Lifeboat No. 1', '6', '03/2028'], ['Buoyant smoke signals', 'Lifeboat No. 1', '2', '03/2028'], ['Line-throwing appliance', 'Bridge', '[3] 4 rockets + 4 lines', '08/2030']],
    pins: ['Bridge: at least 12 rocket parachute flares (SOLAS III/6.3).', 'Order replacements well before expiry. Expired pyros are landed only to an approved facility, never thrown overboard.', 'Line-throwing appliance: 4 projectiles and 4 lines (LSA Code 7.1).']
  });
  addFill('lsa-immersion', {
    title: 'Immersion suit inventory', form: 'LSA register', page: 'Immersion suits',
    cols: ['No.', 'Location', 'Maker / model', 'Size', 'Mfg date', 'Light expiry', 'Last pressure test', 'Next due', 'Condition'],
    rows: [['1', 'Bridge', 'Brand-A Mk2', 'Adult', '01/2020', '[1] 05/2029', '[2] 22/10/2026', '[3] 22/10/2029', 'Good'], ['2', 'Cabin 3/O', 'Brand-A Mk2', 'Adult', '01/2020', '05/2029', '22/10/2026', '22/10/2029', '[4] Zip waxed']],
    pins: ['The suit\'s light battery has its own expiry date.', 'Air pressure test as per MSC/Circ.1114, usually done on board with the maker\'s kit, supervised by the C/O.', 'Every 3 years for suits up to 10 years old; every year after that.', 'Monthly: zip lubricated with the maker\'s wax, whistle and tape checked (MSC/Circ.1047).']
  });
  addFill('ffa-extinguisher', {
    title: 'Portable fire extinguisher list / monthly check', form: 'FFA register', page: 'Fire extinguishers',
    cols: ['No.', 'Type', 'Location', 'Serial no.', 'Last annual service', 'Next hydro test', 'Monthly check'],
    rows: [['[1] F01', '9 L foam', 'E-deck alleyway P', 'FZ92266542', '[2] 06/2026', '[3] 06/2036', '[4] ✓ pin/seal, gauge green'], ['D07', '6 kg DCP', 'Galley', 'FZ71234098', '06/2026', '06/2036', '✓ inverted, hose clear'], ['C03', '5 kg CO2', 'ECR', 'FZ55512077', '06/2026', '06/2036', '✓ weight on label']],
    pins: ['Use the number marked on the extinguisher and on the fire control plan. The colour code shows the type (foam yellow, DCP blue, CO2 black).', 'Annual inspection and service as per MSC.1/Circ.1432.', 'Hydro test every 10 years (FIR-001 1.9.5).', 'Monthly: in place, safety pin and seal intact, gauge in the green, hose clear, instructions readable, bracket secure.']
  });
  addFill('ffa-hoses', {
    title: 'Fire hose pressure test record', form: 'FFA register', page: 'Fire & foam hoses',
    cols: ['No.', 'Location', 'Length', 'Diameter', 'Last pressure test', 'Next test', 'Result'],
    rows: [['1', 'Bosun store fwd', '[1] 20 m', '50 mm', '[2] 10/01/2027', '10/01/2028', 'Satisfactory'], ['2', 'Main deck P, hydrant 4', '20 m', '50 mm', '10/01/2027', '10/01/2028', '[3] Pinhole leak — condemned, renewed']],
    pins: ['Maximum 15 m in machinery spaces, 20 m elsewhere, 25 m on open decks of ships wider than 30 m (minimum 10 m).', 'Test as per your PMS. Many ships test about a quarter of the hoses each quarter, so every hose is done within the year. Note which hoses each time.', 'A hose that leaks under pressure is replaced. Write what was done. Rinse hoses in fresh water after testing.']
  });

  // ---------------- Drills ----------------
  addFill('drill-abandon', {
    title: 'Drill evaluation report', form: 'Drill / training evaluation report', page: 'Drill No. 03/2027',
    cols: ['Field', 'Entry'],
    rows: [[P('Date / position'), '[1] 12/01/2027 · 14°22\'N 062°10\'E'], [P('Type / scenario'), '[2] Fire in galley → abandon ship'], [P('Start / end'), '1000 / 1045 LT'], [P('Time to muster'), '[3] 4 min, head count 24/24'], [P('Absentees'), '[4] AB J. Reyes (on watch)'], [P('Sequence of events'), '[5] 1000 GA sounded · 1002 fire party ready · 1006 boundary cooling · 1015 fire out · 1018 abandon ship order · 1025 L/B No.1 lowered to embarkation deck'], [P('Evaluation'), '[6] Radio comms weak in galley alleyway — use relay at stairway'], [P('Debrief'), 'Held in mess room 1050, all crew']],
    pins: ['Date and position (or port).', 'Name the scenario and location. Rotate them over the year.', 'Time from the alarm until everyone has been counted.', 'Give the reason. The same person must not miss two drills in a row.', 'Use the Drill report writer\'s "Add event now" button to log times as they happen.', 'Be honest: an evaluation with something to improve is more believable to an inspector than "all satisfactory".'],
    note: 'The Drill report writer (Drills section) produces this report and the log book entry for you.'
  });

  // ---------------- Navigation ----------------
  addFill('nav-during', {
    title: 'Deck log book — watch entries', form: 'Deck log book', page: '0000–0400 watch',
    cols: ['Time', 'Course (gyro)', 'Gyro error', 'Speed', 'Position', 'Wind / sea / weather', 'Remarks'],
    rows: [['[1] 0000', '235°', '[2] 1°E', '13.2', '[3] 21°10.4\'N 063°02.1\'E (GPS)', '[4] NE 4 / 3 / bc', 'Took over watch. Nav lights burning bright.'], ['0200', '235°', '', '13.1', '20°59.0\'N 062°45.3\'E', 'NE 4 / 3 / bc', '[5] Course & speed maintained. Lookout posted.'], ['0400', '235°', '1°E (azimuth)', '13.2', '20°47.7\'N 062°28.2\'E', 'NE 4 / 3 / bc', 'Handed over watch to 2/O. <span class="sig">AS</span>']],
    pins: ['At least hourly, or as your company requires; more often in coastal waters.', 'Find the gyro error at least once a watch (azimuth or amplitude) and log it.', 'Say how the position was obtained (GPS, radar range and bearing, visual).', 'Wind direction and Beaufort force, sea state, Beaufort weather letters (b = blue sky, c = cloudy…).', 'Remarks: course alterations, traffic, equipment tests, anything unusual. Sign when you hand over.']
  });

  // ---------------- Paperwork ----------------
  addFill('paper-monthly', {
    title: 'Cash advance and allotment request (monthly)', form: 'Wages', page: 'January 2027',
    cols: ['Rank', 'Name', 'Cash advance (USD)', 'Allotment (USD)', 'Bond deductions (USD)', 'Balance check', 'Signature'],
    rows: [['Master', 'R. Menon', '0', '3000', '35.00', '[1] OK', SIG('R. Menon')], ['3/O', 'A. Shah', '[2] 200', '1500', '18.40', 'OK', SIG('A. Shah')], ['AB', 'J. Reyes', '100', '[3] 900', '42.60', '[4] Keep 100 margin', SIG('J. Reyes')]],
    pins: ['Make sure no account goes negative after the advance, the allotment and the deductions.', 'Cash advances are usually processed first. Check them against the Master\'s cash.', 'The allotment goes to the seafarer\'s family or bank. The details must match the allotment form exactly.', 'Leave a margin (e.g. USD 100) for bond issues still to come this month.']
  });
  addFill('paper-crewchange', {
    title: 'Articles of Agreement — crew list part', form: 'Articles of Agreement (Liberia)', page: 'Crew list',
    cols: ['Ref. No.', 'Full name / date & place of birth', 'Seafarer\'s book no.', 'Next of kin', 'Wages commence / capacity', 'Signed ON (date, place)', 'Signed OFF (date, place)'],
    rows: [['[1] 27', 'SHAH, Arjun / 02 Feb 1998, Pune', '[2] 2156627', 'Same as home address', '[3] 07/01/2027 · 3rd Officer', '[4] 07/01/2027 Singapore ' + '<span class="sig">A. Shah</span>', '[5]']],
    pins: ['The next free reference number. The same number is used in log book Part III.A and in the sign-off narrative entry.', 'Liberian seafarer\'s book / licence number.', 'Date wages begin and capacity (rank).', 'The seafarer and the Master both sign on joining.', 'Filled in at sign-off, also signed by both. Then make the narrative entry in the log book.']
  });
})();
