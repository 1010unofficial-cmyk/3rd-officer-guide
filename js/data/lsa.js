// LSA section. "!" prefix = key item.
// Each topic: rules (carriage/requirements), checklists, psc (common deficiencies).
addTopics('lsa', [
{
  id: 'lsa-overview', title: 'LSA rules at a glance', summary: 'Which regulations apply and what each one covers.',
  refs: ['SOLAS Chapter III', 'LSA Code (MSC.48(66) as amended)', 'MSC.402(96)', 'MSC.1/Circ.1206/Rev.1'],
  body: `<table><tr><th>Source</th><th>What it covers</th></tr>
  <tr><td><b>SOLAS Ch. III</b></td><td>What LSA a ship must carry, readiness, drills (Reg. 19), maintenance and inspections (Reg. 20), muster list (Reg. 8, 37), training manual (Reg. 35), maintenance instructions (Reg. 36)</td></tr>
  <tr><td><b>LSA Code</b></td><td>Technical specification of each appliance (lifeboats, rafts, lifejackets, pyrotechnics…)</td></tr>
  <tr><td><b>MSC.402(96)</b></td><td>Maintenance, thorough examination, operational testing, overhaul and repair of lifeboats, rescue boats, launching appliances and release gear (in force 1 Jan 2020)</td></tr>
  <tr><td><b>MSC.1/Circ.1206/Rev.1</b></td><td>Measures to prevent accidents with lifeboats: safe drills</td></tr>
  <tr><td><b>Flag (Liberia)</b></td><td>Liberian Maritime Regulations and Marine Notices: approvals, record keeping, any extensions to service intervals</td></tr>
  <tr><td><b>USCG (US ports)</b></td><td>For foreign-flag ships, USCG Port State Control checks compliance with SOLAS and the LSA Code, and often asks the crew to demonstrate equipment and drills</td></tr></table>
  <h3>Cargo ship carriage, summary (SOLAS III/31)</h3>
  <ul><li><b>Option 1:</b> lifeboat(s) on each side, total capacity on each side ≥ 100% of persons on board, <b>plus</b> liferaft(s) on either side for 100%.</li><li><b>Option 2 (free-fall):</b> free-fall lifeboat(s) for 100% over the stern, <b>plus</b> liferafts on each side for 100%.</li><li>At least one <b>rescue boat</b> (a lifeboat may serve as rescue boat if it meets the requirements).</li><li><b>Tankers</b> (oil, chemical, gas): lifeboats must be <b>fire-protected</b> (oil/chemical tankers with flashpoint ≤ 60°C) and, for toxic cargo, have a self-contained air support system (SOLAS III/31.1.6–1.8).</li></ul>`
},
{
  id: 'lsa-lifeboat', title: 'Lifeboats', summary: 'Weekly and monthly checks, engine, equipment, release gear.',
  refs: ['SOLAS III/20.6 (weekly), III/20.7 (monthly)', 'LSA Code Ch. IV', 'MSC.402(96)', 'MSC.1/Circ.1206/Rev.1'],
  body: `<h3>Requirements</h3><ul><li>Weekly: visual inspection; engine run ahead and astern for <b>at least 3 minutes total</b>; on cargo ships, move the boat (except free-fall) from its stowed position without persons on board, if weather allows, to show the launching gear works (III/20.6).</li><li>Monthly: inspection of the boat and its equipment using the checklist in the maintenance instructions (III/20.7). Record in the log book.</li><li>Launch with crew and manoeuvre in water at least every <b>3 months</b> (free-fall: every <b>6 months</b>, see Drills).</li><li>Annual thorough examination and operational test, and 5-yearly overhaul and load test of release gear, by an authorised service provider (MSC.402(96)).</li></ul>
  <div class="callout warn">Never stay in the boat while it is hoisted or lowered for maintenance unless it is required by procedure. Always fit <b>maintenance pennants / fall prevention devices</b> when working under or in a boat.</div>`,
  checklists: [
    { title: 'Weekly', items: ['!Visual check: hull, canopy, fittings, no damage', '!Engine run ahead and astern ≥ 3 minutes total', 'Fuel tank level full, no leaks', 'Battery charged (charging connection works)', 'Boat moved from stowed position (not free-fall), if weather allows', 'Gripes, harbour pins / safety pins as per procedure', 'Painter attached and clear', 'Embarkation area clear and lit'] },
    { title: 'Monthly', items: ['!Equipment inventory complete (see "Survival craft equipment")', '!On-load release gear: hooks fully reset, indicator in "closed" position, hydrostatic interlock OK', 'Davit, winch, brake, limit switches visually OK and greased', 'Falls: no corrosion, kinks, broken wires', 'Sprinkler system (tankers) and air supply checked', 'Bilge pump, plugs, drain valves', 'Lights (internal / external) working', 'Rations and water within expiry', 'Pyrotechnics within expiry', 'IMO signs and launching instructions visible'] }
  ],
  psc: ['Engine fails to start or battery flat', 'On-load release hooks not reset properly', 'Missing or expired equipment (flares, rations, first-aid kit)', 'Crew unfamiliar with the release system', 'Falls corroded / not turned end-for-end in time']
},
{
  id: 'lsa-davit', title: 'Davits, winches and falls', summary: 'Launching appliances and falls renewal intervals.',
  refs: ['SOLAS III/20.4 (falls)', 'MSC.402(96)', 'LSA Code Ch. VI'],
  body: `<ul><li>Falls must be <b>turned end-for-end at intervals not exceeding 30 months</b>, and <b>renewed</b> when necessary due to deterioration or at intervals not exceeding <b>5 years</b>, whichever is earlier (III/20.4.1).</li><li>Stainless steel falls may have longer intervals if accepted by the Administration.</li><li>Annual thorough examination and dynamic brake test; 5-yearly operational test with proof load (MSC.402(96)).</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Winch brake and centrifugal brake operate correctly', 'Limit switches working', 'Sheaves free, lubricated', 'Davit arms, tracks, pivots greased and free of corrosion', 'Remote control wire (from inside the boat) free', 'Fall dates recorded (turned / renewed)'] }]
},
{
  id: 'lsa-rescueboat', title: 'Rescue boat', summary: 'Readiness, outboard engine, monthly launching.',
  refs: ['SOLAS III/20, III/19.3.3.6', 'LSA Code 5.1'],
  body: `<ul><li>Launched with its assigned crew and manoeuvred in water <b>every month if reasonable and practicable</b>, and in any case <b>at least once every 3 months</b> (III/19.3.3.6).</li><li>Must be ready for launching within 5 minutes.</li><li>Inflated rescue boats: check pressure, and service as per manufacturer.</li></ul>`,
  checklists: [{ title: 'Weekly / monthly', items: ['!Engine started and run (out of water: flush / water supply per maker)', 'Fuel full, spare fuel container', 'Equipment complete (paddles, bailer, knife, towline, VHF etc.)', 'Painter and quick release', 'Davit / crane, hook and release ready', 'Buoyant tubes and fabric OK (inflated boat)'] }]
},
{
  id: 'lsa-liferaft', title: 'Liferafts and HRUs', summary: 'Servicing every 12 months, HRU expiry, stowage.',
  refs: ['SOLAS III/20.8 (servicing)', 'SOLAS III/13.4 (stowage)', 'LSA Code 4.1–4.3', 'IMO Res. A.761(18)'],
  body: `<ul><li>Inflatable liferafts serviced at an <b>approved station at intervals not exceeding 12 months</b> (may be extended to 17 months where the Administration allows, III/20.8.1).</li><li>Hydrostatic release units: <b>disposable HRUs replaced at their expiry (usually 2 years)</b>; serviceable HRUs serviced every 12 months.</li><li>Painter must be secured to the ship via the weak link of the HRU. Throw-over rafts not fitted with HRU (e.g. forward raft on ships > 100 m, III/31.1.4) must be lightweight and stowed for manual launching.</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Service date on container label not expired', '!HRU expiry date not passed', 'Painter correctly attached to the weak link (not to the ship directly)', 'Container lashings, cradle and gripes in good order; no cradle corrosion', 'Container not damaged, no water inside, drain holes clear', 'IMO signs and launching instructions displayed', 'Davit-launched raft: hook and davit OK'] }],
  psc: ['Painter tied directly to the ship (raft would sink with the ship)', 'HRU expired', 'Service certificate missing', 'Raft stowed where it cannot float free']
},
{
  id: 'lsa-lifebuoy', title: 'Lifebuoys', summary: 'Number by ship length, lights, smoke, lines.',
  refs: ['SOLAS III/7.1, III/32.1', 'LSA Code 2.1'],
  body: `<h3>Minimum number (cargo ships, III/32.1.1)</h3>
  <table><tr><th>Length of ship</th><th>Lifebuoys</th></tr><tr><td>&lt; 100 m</td><td>8</td></tr><tr><td>100 – &lt; 150 m</td><td>10</td></tr><tr><td>150 – &lt; 200 m</td><td>12</td></tr><tr><td>≥ 200 m</td><td>14</td></tr></table>
  <ul><li>At least <b>one on each side</b> with a buoyant lifeline (length ≥ twice the stowage height above the waterline at lightest seagoing condition, or 30 m, whichever is greater).</li><li>At least <b>half</b> with self-igniting lights.</li><li>At least <b>two</b> with self-activating smoke signals and lights, quick-release from the bridge.</li><li>Marked with ship's name and port of registry in block capitals, retro-reflective tape.</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Correct number and positions per fire & safety plan', '!Lights and smoke signals within expiry, lights working (test button)', 'Lifelines in good condition, not tangled, not tied to the rail permanently', 'Brackets: buoy releases freely (not painted / tied in)', 'Name and port of registry marked, retro-reflective tape intact'] }]
},
{
  id: 'lsa-lifejacket', title: 'Lifejackets', summary: 'One per person plus extras, lights, whistles.',
  refs: ['SOLAS III/7.2', 'LSA Code 2.2'],
  body: `<ul><li>One for every person on board, plus enough for persons on watch and for use at remotely located survival craft stations (III/7.2.1).</li><li>Each fitted with a <b>light</b> and a <b>whistle</b>, retro-reflective tape.</li><li>Inflatable lifejackets: serviced at intervals not exceeding 12 months.</li><li>Lifejacket lights: replace at expiry.</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Count matches the plan (cabins, bridge, engine control room, lifeboat stations)', 'Light working / within expiry', 'Whistle attached', 'No tears, straps and buckles OK', 'Donning instructions posted'] }]
},
{
  id: 'lsa-immersion', title: 'Immersion suits and TPAs', summary: 'One per person on cargo ships; monthly checks; pressure test.',
  refs: ['SOLAS III/32.3', 'LSA Code 2.3, 2.5', 'MSC/Circ.1047 (monthly inspection)', 'MSC/Circ.1114 (pressure testing)'],
  body: `<ul><li>Cargo ships: an immersion suit for <b>every person on board</b>, plus additional ones for watch stations / remote survival craft stations (III/32.3).</li><li>Monthly inspection per MSC/Circ.1047 (zip, seams, light, whistle, bag).</li><li>Air pressure test at intervals not exceeding <b>3 years</b> (more often for older suits), per MSC/Circ.1114 — check the manufacturer's instructions.</li><li>Thermal protective aids (TPAs) carried in survival craft.</li></ul>`,
  checklists: [{ title: 'Monthly (MSC/Circ.1047)', items: ['!Zip runs freely and is lubricated with the maker\'s wax', 'No tears, seams OK, face seal OK', 'Light working / within expiry, whistle present', 'Size correct for the crew member', 'Storage bag in good condition, marked', 'Last pressure test date recorded'] }]
},
{
  id: 'lsa-pyro', title: 'Pyrotechnics and line-throwing', summary: 'Bridge flares, survival craft flares, line-throwing apparatus.',
  refs: ['SOLAS III/6.3, III/18', 'LSA Code 3.1–3.3, 4.1.5, 4.4.8, 7.1'],
  body: `<table><tr><th>Location</th><th>Required</th></tr>
  <tr><td>Bridge</td><td>≥ 12 rocket parachute flares (III/6.3)</td></tr>
  <tr><td>Each lifeboat</td><td>4 rocket parachute flares, 6 hand flares, 2 buoyant smoke signals</td></tr>
  <tr><td>Liferaft (SOLAS A pack)</td><td>4 rocket parachute flares, 6 hand flares, 2 buoyant smoke signals</td></tr>
  <tr><td>Line-throwing appliance</td><td>4 projectiles and 4 lines (LSA Code 7.1)</td></tr></table>
  <p>Pyrotechnics usually expire 3 years after manufacture (check the label). Hand expired flares to a shore disposal facility — never throw them overboard.</p>`,
  checklists: [{ title: 'Monthly', items: ['!Count matches the table above', '!All within expiry date', 'Stored dry, in watertight container', 'Instructions readable', 'Line-throwing apparatus complete and within expiry'] }]
},
{
  id: 'lsa-embark', title: 'Muster, embarkation and lighting', summary: 'Muster stations, ladders, emergency lighting, alarms.',
  refs: ['SOLAS III/11, III/12, III/6.4', 'LSA Code 6.1.6 (embarkation ladders)'],
  checklists: [{ title: 'Monthly', items: ['!Embarkation ladders: rungs, side ropes, no rot or damage, secured', 'Muster and embarkation stations clear, marked with IMO signs', '!Emergency lighting at muster/embarkation stations working', 'General emergency alarm and PA audible in all areas (tested weekly)', 'Escape routes clear and marked'] }]
},
{
  id: 'lsa-documents', title: 'Muster list, training manual, maintenance instructions', summary: 'Documents PSC always asks for.',
  refs: ['SOLAS III/8, III/37 (muster list)', 'III/35 (training manual)', 'III/36 (maintenance instructions)'],
  body: `<ul><li><b>Muster list</b>: posted on the bridge, engine room and crew accommodation, updated whenever crew changes. Shows signals, duties of each crew member, who is in charge of each boat, and substitutes.</li><li><b>Emergency instructions</b>: posted in cabins and public spaces, in the working language.</li><li><b>Training manual</b> (III/35): one in each mess room and recreation room or each cabin.</li><li><b>On-board maintenance instructions</b> (III/36): schedule of maintenance for LSA.</li></ul>`,
  checklists: [{ title: 'After every crew change', items: ['!Muster list updated and signed by the Master', 'New crew familiarised (within 2 weeks for LSA training)', 'Cabin cards updated', 'Lifejacket / immersion suit allocated'] }]
},
{
  id: 'lsa-equipment', title: 'Survival craft equipment', summary: 'Lifeboat equipment list (LSA Code 4.4.8) as a checklist.',
  refs: ['LSA Code 4.4.8 (lifeboat equipment)'],
  checklists: [{ title: 'Lifeboat equipment (monthly)', items: ['Buoyant oars / paddles', 'Two boat hooks', 'Buoyant bailer and two buckets', 'Survival manual', 'Compass (illuminated)', 'Sea-anchor with hawser and tripping line', 'Two painters', 'Two hatchets', 'Drinking water (3 L per person) and dipper, graduated drinking vessel', 'Food rations (10,000 kJ per person)', '!4 rocket parachute flares', '!6 hand flares', '!2 buoyant smoke signals', 'Waterproof electric torch with spare batteries and bulb', 'Daylight signalling mirror', 'Life-saving signals table', 'Whistle', 'First-aid outfit', 'Anti-seasickness medicine and sick bags', 'Jack-knife', 'Three tin openers', 'Two buoyant rescue quoits with 30 m line', 'Manual bilge pump', 'Fishing tackle', 'Tools for minor engine adjustments', 'Portable fire extinguisher (foam / dry powder)', 'Searchlight', 'Radar reflector (or SART)', 'Thermal protective aids (10% of capacity, min 2)'] }]
}
]);
