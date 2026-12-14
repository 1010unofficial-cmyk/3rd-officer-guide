// Paperwork (3/O admin cycle) and Official Log Book.
// Built from typical 3/O task lists, company forms and the Liberian Official Log Book (RLM-112) instructions.
// Generic only: no ship, company or crew data.
addTopics('paperwork', [
{
  id: 'paper-monthly', title: 'Monthly admin calendar', summary: 'What the 3/O usually prepares on the 1st, by the 15th, by the 22nd and at month end.',
  refs: ['Typical company 3/O task list', 'MLC 2006 Reg. 2.2 (wages, allotments)', 'Your company SMS (always check)'],
  body: `<div class="callout">Many companies give the 3/O the Master's paperwork to prepare. The dates below are the <b>usual pattern</b>. Write your company's actual deadlines in <a href="#/t/guide-notes">My notes</a>.</div>
  <h3>Golden rules</h3>
  <ul><li>Prepare everything as a <b>draft for the Master</b>. Never send anything to the office without the Master seeing it.</li>
  <li>Keep one folder per month (paper and on the PC) and file the signed copies the same day.</li>
  <li>When anything about crew money changes (allotment, advance, bond deduction), double-check the totals with the Master. Mistakes are hard to undo once wages are processed.</li></ul>`,
  checklists: [
    { title: '1st of the month', items: ['!Officer matrix updated (ranks, CoC, endorsements, tanker DCs, sea time)', '!Certificate status list updated (ship certificates and expiry dates)', 'Crew flag licences / CRA status checked', 'Crew contract and medical expiry status sent to the Master', 'Off-hire / other monthly reports as per company'] },
    { title: 'By the 15th', items: ['!Allotment sheet collected from all crew and checked', 'Cash advance requests collected first (advance is deducted before allotment)', '!No crew account goes negative: leave a margin for bond deductions (e.g. USD 100)', 'Allotment form signed by Master and sent'] },
    { title: 'By the 22nd (month-end accounts)', items: ["!Master's cash account and cash advance sheet", '!Bonded store account (opening stock + received − issued = closing stock)', 'Provision stock account (with Cook / Chief Cook)', 'Welfare account', 'Other wage deductions (e.g. phone/internet cards, slop chest)', 'Exchange rate for the month taken from the company sheet'] },
    { title: 'Monthly safety meeting package', items: ['KPI / safety statistics report', 'Illness and injury report (even if nil)', 'Drill schedule for next month (rotate locations and scenarios)', 'Training records updated (e-learning / CBT status for each crew)', 'Minutes of last meeting: open actions closed out'] },
    { title: 'Before each port', items: ['!Certificates checked physically against the certificate index', '!Anything expiring within 3 months reported to the Master', 'Port papers prepared (see Port Papers)', 'Crew list and crew documents checked for expiry (passport, CDC, visa)'] }
  ]
},
{
  id: 'paper-crewchange', title: 'Crew change checklist', summary: 'Before, during and after a crew change. The 3/O usually does most of the paperwork.',
  refs: ['MLC 2006 Standard A2.1 (seafarer employment agreements)', 'STCW Reg. I/14 and VI/1 (familiarisation)', 'Liberian Official Log Book, Part III.A (Record of seafarers)'],
  checklists: [
    { title: 'Before the crew change', items: ['!List of on-signers and off-signers with ranks from the office', 'Port papers updated with the new names (crew list, effects, currency)', 'Agent informed of the numbers for launch / gangway / immigration', 'Cabins ready, linen and PPE sizes known'] },
    { title: 'Collect from each on-signer (check originals)', items: ['!Passport (valid > 6 months recommended)', '!Seaman book / CDC', '!Flag (Liberian) licence / endorsement or CRA (confirmation of receipt of application)', '!STCW certificates valid for the rank (incl. tanker DC for tanker ships)', '!Medical certificate (ML 5 / flag-approved)', 'Signed employment contract (SEA) — original for the ship file', 'Vaccination book: yellow fever and others required for the trade', 'Visa(s) required for the trade (e.g. US C1/D)', 'Seafarer Identity Document (SID) if issued'] },
    { title: 'Within 24 hours of joining', items: ['!Safety familiarisation (STCW VI/1) completed and signed before any duty', 'Muster list and cabin cards updated with the new names', 'Personal protective equipment issued', 'Ship-specific familiarisation for officers (bridge/GMDSS, cargo equipment)'] },
    { title: 'After the crew change', items: ['!Articles of Agreement: on-signers signed, off-signers signed off (with the Master)', '!Official Log Book: Part III.A filled; narrative entry for each sign-off', 'Crew change report sent with scans of on-signers\' documents', 'Officer matrix updated', 'Crew list in the bond and port papers tools updated', 'Training systems updated (e-learning / CBT logins)', 'Off-signers: wage account, bond account and balance settled'] }
  ]
},
{
  id: 'paper-familiarisation', title: 'Safety familiarisation (STCW VI/1)', summary: 'Items a new joiner must know before being given duties.',
  refs: ['STCW Reg. VI/1 and Section A-VI/1 para 1', 'SOLAS III/19.4 (on-board training)', 'Company familiarisation form'],
  body: `<p>Must be done <b>before</b> the seafarer is assigned shipboard duties. Many company forms say "not later than 24 hours after joining". The Master files the signed form while the person is on board.</p>`,
  checklists: [
    { title: 'The new joiner can…', items: ['!Communicate on basic safety matters; understand safety signs, symbols and alarm signals', '!Knows what to do if: a person falls overboard; fire or smoke is detected; the fire or general alarm sounds', 'Knows what to do if someone collapses in an enclosed space (no entry without a permit and rescue team)', 'Knows the action for other shipboard emergencies (from the emergency plan)', 'Locate the SOPEP/SMPEP locker', '!Understands abandon ship procedures', '!Identify muster and embarkation stations and emergency escape routes', '!Locate and don a lifejacket; locate LSA and FFA on the safety plan', 'Knows the lifeboat and emergency duties for their rank (muster list)', 'Can raise the alarm and use basic fire and safety equipment'] },
    { title: 'Ship rules explained', items: ['Permit to work system (hot work, enclosed space, work aloft/overside, isolation, cold work)', 'Weather-tight and watertight doors closed at sea', 'Drug and alcohol policy', 'Security: access control, restricted areas, who the SSO is', 'Stop-work authority: any seafarer can stop an unsafe job', 'No mobile phones or non-intrinsically-safe devices on deck (tankers)', 'Personal electronics: safe charging, no overloaded sockets'] },
    { title: 'Ships using LNG as fuel (if applicable)', items: ['Hazards of LNG explained (cryogenic burns, asphyxiation, flammability)', 'Location of emergency shutdown (ESD) push buttons', 'What ESD activation does', 'Gas alarm levels and the response (stop work, no ignition sources, move upwind)', 'Location of cryogenic PPE and nearest SCBA'] }
  ]
},
{
  id: 'paper-certs', title: 'Certificates and crew documents', summary: 'Keeping the certificate index and crew document list right.',
  refs: ['SOLAS I/12 (certificates)', 'FAL Convention (crew documents)', 'Company document control procedure'],
  body: `<ul><li>Check certificates <b>physically</b> against the index before every port. Inspectors and agents ask for them first.</li>
  <li>Tell the Master about anything expiring in the next <b>3 months</b>.</li>
  <li>Do not change the certificate file or index without telling the Master.</li>
  <li>Track equipment service certificates in the app's <a href="#/maintenance?tab=expiry">Expiry tracker</a>: liferafts, immersion suit pressure tests, SCBA/EEBD bottles, extinguishers, BA air quality, foam analysis, CO2 system.</li>
  <li>Crew documents and their expiry dates can be kept in the <a href="#/t/port-generator">Port papers tool</a>. It warns you 6 months ahead.</li></ul>`,
  checklists: [{ title: 'Annual service certificates the 3/O is usually asked for', items: ['Liferaft service certificates + HRU', 'Lifeboat / rescue boat, davit and release gear annual thorough examination (5-yearly load test)', 'Falls: turned (≤ 30 months) / renewed (≤ 5 years) certificates', 'Immersion suit pressure test reports (MSC/Circ.1114)', 'SCBA and EEBD annual inspection; cylinder hydro-test dates', 'BA compressor air quality test (annual)', 'Fixed foam concentrate analysis (first at 3 years, then annually)', 'CO2 system annual inspection / content check', 'Portable extinguisher annual service and hydro-test dates', 'EPIRB annual test and 5-yearly shore-based maintenance', 'Medical oxygen refill/hydro dates'] }]
},
{
  id: 'paper-pms', title: 'Typical 3/O PMS jobs', summary: 'The LSA, FFA and GMDSS jobs a planned maintenance system usually assigns to the 3/O.',
  refs: ['SOLAS III/20 and III/36', 'SOLAS II-2/14 and MSC.1/Circ.1432', 'Liberia Marine Notice FIR-001', 'MSC/Circ.1047 and MSC/Circ.1114 (immersion suits)'],
  body: `<div class="callout">In most PMS software each job has a job order. Many companies want a <b>risk assessment attached</b> before the job and a short report and photos after it. Close the job in the PMS on the day you do it.</div>
  <table><tr><th>Interval</th><th>Typical 3/O jobs</th></tr>
  <tr><td><b>Weekly</b></td><td>Lifeboats and davits (incl. winch gear oil level), liferaft straps/senhouse slip/bands, general alarm (all bells heard, rotate push buttons so all are tested in a month), PA system from all locations, SCBA and EEBD gauges, fireman's outfits, fireman's radios (charged, transmission test)</td></tr>
  <tr><td><b>Monthly</b></td><td>Liferafts (painter, HRU, emergency light, instructions), lifebuoys (retro-tape, line), MOB markers and self-igniting lights, hand flares and line-throwing apparatus, lifejackets (lights, whistles, ship's name), immersion suits, extinguishers, fire blankets, hoses/nozzles/hose boxes, portable foam applicators, SCBA full check, EEBD, fire control plans (crew list and cargo plan in the box), IMO symbols, launching instructions, training manuals, muster list and cabin cards, VHF/Inmarsat-C/NAVTEX/EPIRB cleaning and checks, SART self-test</td></tr>
  <tr><td><b>3-monthly</b></td><td>Fire hoses pressure test (≥ 25% each quarter so all are done in a year), hose lockers, international shore connection, fire doors (self-closing, packing, no hold-backs), fire dampers ("O"/"S" markings), embarkation ladders and lifeboat ladders ranged on deck, foam monitors (operate and grease), paint store sprinkler</td></tr>
  <tr><td><b>6-monthly</b></td><td>Fire control plan against actual equipment, SART test against own radar</td></tr>
  <tr><td><b>Yearly</b></td><td>Extinguisher annual service (MSC.1/Circ.1432), wheeled extinguishers, portable foam applicators, SCBA and EEBD annual check, BA compressor air sample, liferaft painter length (≥ 2 × stowage height)</td></tr>
  <tr><td><b>2–10 yearly</b></td><td>Immersion suit pressure test (every 3 years for suits under 10 years old, then yearly), CO2 extinguishers weighed (every 2 years), EEBD shore inspection (every 2 years), SCBA/EEBD cylinder hydro test (every 5 years), self-igniting light battery (every 5 years), extinguisher hydro test (every 10 years), fire hoses renewed (≤ 10 years)</td></tr></table>
  <h3>Useful numbers from typical PMS job cards</h3>
  <ul><li>Fire hose length: at least 10 m; not more than 15 m in machinery spaces, 20 m elsewhere, 25 m on open decks of ships wider than 30 m.</li>
  <li>Hose couplings seized with copper wire, not clips. Deck nozzles must be dual-purpose (jet/spray).</li>
  <li>Extinguisher spares: 100% spare charges for the first 10 extinguishers and 50% of the rest that can be recharged on board (max 60 in total). Extinguishers that cannot be recharged on board need the same number of spare extinguishers instead (SOLAS II-2/10.3.3). Your company may require more (e.g. 125%).</li>
  <li>SCBA cylinders: normally 180–200 bar or more (check the maker's figure); 2 spare charges per set (FSS Code Ch. 3).</li>
  <li>International shore connection: flange, gasket, 4 bolts (16 mm × 50 mm) with nuts, and 8 washers, in a marked box.</li>
  <li>Fire doors: company job cards often ask that a door closes smartly (e.g. within 10–40 s) and seals fully against its packing. Never wedge or hook a fire door open.</li></ul>`
}
]);

addTopics('logbook', [
{
  id: 'olb-overview', title: 'Liberian Official Log Book: section by section', summary: 'What goes on which pages, who signs, and how to correct mistakes.',
  refs: ['Liberian Maritime Regulations RLM-108, Reg. 10.296', 'Liberian Maritime Law RLM-107, §338, §347, §350', 'Official Log Book RLM-112, Part I instructions', 'Marine Notice MLC-004'],
  body: `<div class="callout warn">The log book is a <b>legal document</b>. Write in ink, in plain language, as soon as possible after the event. Never erase, white-out or tear out pages. Draw <b>one line</b> through a mistake and initial it.</div>
  <p>The Master is responsible for every entry. On most ships the 3/O writes the entries and the Master signs. Entries in most parts are only valid when signed by the <b>Master and one other crew member/officer</b>.</p>
  <table><tr><th>Part III</th><th>Section</th><th>Notes</th></tr>
  <tr><td>A</td><td>Record of seafarers employed</td><td>Same reference number as in the Articles. Fill it in when the seafarer signs the Articles. Column 4 holds the page numbers of any narrative entry about that person.</td></tr>
  <tr><td>B</td><td>Drafts, freeboard and departure dates</td><td>Fill in at every departure: drafts fwd/aft, freeboard port/stbd/mean, FW allowance, load line zone.</td></tr>
  <tr><td>C</td><td>Musters, drills, training, inspections of LSA/FFA</td><td>Every drill, training and inspection. If a drill is <b>not</b> held, write why (e.g. "vessel rolling heavily, unsafe"). Do it at the next opportunity. Record immersion suit annual/3-yearly tests here.</td></tr>
  <tr><td>D</td><td>Steering gear tests and drills</td><td>Tests within 12 h before departure (weekly if several departures a week). Emergency steering drill at least every 3 months.</td></tr>
  <tr><td>E</td><td>Watertight integrity</td><td>Times watertight doors, side ports, etc. are opened/closed <b>in port</b>. If opened at sea, explain in the narrative.</td></tr>
  <tr><td>F</td><td>Accommodation inspections (MLC)</td><td>At least every 7 days, by the Master or designee with one crew member. Large ships may cover areas in rotation.</td></tr>
  <tr><td>G</td><td>Food and drinking water inspections (MLC)</td><td>At least every 7 days, usually with a member of the catering department.</td></tr>
  <tr><td>H</td><td>Deaths of crew</td><td>Signed by the Master and an officer. Follow the instructions on those pages exactly.</td></tr>
  <tr><td>I</td><td>Narrative section</td><td>Everything else (see checklist below). Long items go in an annexed document, referred to in the narrative.</td></tr></table>
  <p>The log book opens on the same day as the Articles of Agreement and closes when the Articles close. If it fills up while the Articles are still open, start a continuation book and say so on its cover and in its narrative section.</p>`,
  checklists: [{ title: 'Narrative section: what must be entered', items: ['!Sign-off of each crew member (sign-on is covered by Part III.A)', 'Accidents and casualties; illness and injuries', 'Offences, disciplinary matters, fines; desertions; crew left behind', 'Complaints and wage disputes', 'Promotions and demotions', 'Births, marriages, deaths and burials at sea', '!Change of command (with the Master\'s statement)', 'Appointment of safety officer/representatives and safety committee meetings', 'Search for stowaways and contraband', 'Rescues at sea; piracy and hostile acts', '!Changes in security level (MARSEC) and high risk area entry/exit', 'Annexing of other documents', 'Closing of the Articles and the log book'] }]
},
{
  id: 'olb-samples', title: 'Sample entries (how experienced officers word them)', summary: 'Wording patterns taken from real Liberian log books, with the details removed.',
  refs: ['RLM-112 Official Log Book', 'SOLAS III/19, III/20, II-2/14, V/26'],
  body: `<p>Use the <a href="#/t/olb-generator">Log entry writer</a> to fill these in automatically.</p>
  <h3>Part C — weekly LSA/FFA inspection</h3><p class="mono">Weekly inspection of all LSA/FFA equipment carried out as per SOLAS Ch. III Reg. 20.6 and Ch. II-2 Reg. 14. Both lifeboats moved from stowed position and engines run ahead and astern. All found satisfactory.</p>
  <h3>Part C — monthly inspection</h3><p class="mono">Monthly inspection of all LSA/FFA equipment carried out as per SOLAS Ch. III Reg. 20.7 and Ch. II-2 Reg. 14, using the ship's checklist. All found satisfactory.</p>
  <h3>Part C — drills</h3><p class="mono">Fire in galley and abandon ship drill carried out as per drill schedule and SOLAS Ch. III Reg. 19. All found satisfactory.</p>
  <p class="mono">Abandon ship drill / 3-monthly lowering of both lifeboats into the water carried out as per SOLAS Ch. III Reg. 19. Boats manoeuvred in water. All found satisfactory.</p>
  <p class="mono">Training carried out on SCBA, EEBD, pyrotechnics and line-throwing apparatus as per drill schedule.</p>
  <h3>Part D — steering gear</h3><p class="mono">Pre-departure [port]. Steering gear alarms and steering gear tests and checks carried out as per SOLAS Ch. V Reg. 26. All found satisfactory.</p>
  <h3>Part F/G — weekly MLC inspections</h3><p class="mono">All accommodation spaces, stores, crew cabins inspected. All found in neat, clean and good hygienic condition.</p>
  <p class="mono">Galley, dry provision store and reefer rooms checked. All found in clean and hygienic condition. Sufficient stock of food and water on board.</p>
  <h3>Part I — narrative</h3><p class="mono">This is to put on record that the crew of Ref. No. [x] signed off at [port].</p>
  <p class="mono">Please note that command of the vessel was handed over to Capt. [name] on [date] at [time] LT (UTC+[n]) while the vessel was safely afloat and securely moored at [place], to his entire satisfaction. (Signed by both Masters.)</p>
  <p class="mono">Vessel entered [area] in posn [lat/long]. MARSEC level raised to level [n]. Notification sent to all parties. Security measures and hardening measures taken as per SSP and BMP. AIS put to silent mode in accordance with applicable security procedures. Position reports sent at regular intervals.</p>
  <p class="mono">Vessel exited [area] in posn [lat/long]. MARSEC level lowered to level 1. Notification sent to all parties.</p>`
},
{
  id: 'olb-generator', title: 'Log entry writer', summary: 'Pick an entry, fill in the blanks, copy the text. Official log, GMDSS log and deck log.',
  custom: 'logGen'
},
{
  id: 'olb-gmdss', title: 'GMDSS Radio Log Book (Liberia)', summary: 'Sections A–D, what to enter daily, weekly and monthly, and how long to keep it.',
  refs: ['Liberian Maritime Regulations 10.296(2)(c)', 'Liberian GMDSS Radio Log Book instructions', 'Marine Notice RAD-001', 'SOLAS IV/15, IV/17'],
  body: `<p>Every Liberian ship keeps an official GMDSS Radio Log Book (or a flag-approved electronic log) <b>at the radio installation</b>. The Master inspects and signs each day's entries. Correct mistakes by striking through, initialling and dating.</p>
  <table><tr><th>Section</th><th>Contents</th></tr>
  <tr><td>A</td><td>Vessel particulars: call sign, MMSI, sea areas, radio certificate and licence expiry, how radio availability is ensured (duplication / shore-based / at-sea maintenance), service company</td></tr>
  <tr><td>B</td><td>Designated radio personnel (name, dates on board, GOC number). Name the person responsible for radio communications in an emergency, and those who do the tests.</td></tr>
  <tr><td>C</td><td>Communications log: distress, urgency and safety traffic (summary), important incidents, false alerts and their cancellation, MSI received (nav warnings, weather), position at least once a day</td></tr>
  <tr><td>D</td><td>Equipment tests and checks log; Appendix A battery log sheet (voltage reading and charging voltage)</td></tr></table>
  <h3>Section D test requirements</h3>
  <ul><li><b>Before a voyage:</b> all radio equipment working and documents/publications on board. Note and fix any defect and tell the Master.</li>
  <li><b>Daily:</b> check the operating condition of the station (DSC self-tests, printers, Inmarsat-C, NAVTEX) and battery charge.</li>
  <li><b>Weekly:</b> VHF DSC test (to own second VHF or another ship) and MF/HF DSC test call to a coast station. If out of range of a DSC coast station for more than a week, make the test at the first opportunity.</li>
  <li><b>Monthly:</b> batteries (physical condition, connections, compartment); EPIRB and SART self-test and expiry dates; aerials and insulators; Inmarsat-C performance verification (PV) test and distress button test.</li>
  <li><b>Survival craft VHF:</b> tested at each boat and fire drill if it has a rechargeable power source. Sealed lithium batteries are used only in an emergency; check their expiry date and seal.</li>
  <li><b>Station out of service more than 30 days:</b> verify within 7 days before the voyage.</li></ul>
  <h3>Retention</h3><p>Keep for at least <b>2 years</b> from the last entry. Logs relating to a distress situation are kept for 3 years. If kept only ashore, the ship keeps a copy for at least 30 days. Make them available to the Administration on request.</p>
  <h3>A common file layout</h3><p>Many ships keep a GMDSS file with index tabs: 1 Daily tests, 2 Weekly tests, 3 Monthly tests (with the signed equipment printouts), and further tabs for distress procedures, coast station lists and NAVTEX/SafetyNET coverage. Highlight distress traffic in one colour and weekly/monthly tests in another, so they are easy to find.</p>`
}
]);
