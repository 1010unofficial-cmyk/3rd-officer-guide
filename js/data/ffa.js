// FFA section.
addTopics('ffa', [
{
  id: 'ffa-overview', title: 'FFA rules at a glance', summary: 'SOLAS II-2, FSS Code, maintenance circulars.',
  refs: ['SOLAS Chapter II-2', 'FSS Code (MSC.98(73) as amended)', 'MSC.1/Circ.1432 as amended (maintenance & inspection)', 'MSC.1/Circ.1318 (fixed CO2)', 'IMO Res. A.951(23) (portable extinguishers)'],
  body: `<table><tr><th>Source</th><th>What it covers</th></tr>
  <tr><td><b>SOLAS II-2</b></td><td>What fire protection is required: detection (Reg. 7), containment, suppression (Reg. 10), means of escape (Reg. 13), operational readiness and maintenance (Reg. 14), training and drills (Reg. 15)</td></tr>
  <tr><td><b>FSS Code</b></td><td>Technical specs: international shore connection (Ch. 2), firefighter's outfit (Ch. 3), extinguishers (Ch. 4), fixed gas (Ch. 5), foam (Ch. 6), detection (Ch. 9), deck foam on tankers (Ch. 14), inert gas (Ch. 15)</td></tr>
  <tr><td><b>MSC.1/Circ.1432</b></td><td>Weekly, monthly, quarterly, annual, 2-, 5- and 10-yearly maintenance and inspection of fire protection systems</td></tr>
  <tr><td><b>Fire safety operational booklet</b></td><td>Ship-specific (SOLAS II-2/16). Must be on board</td></tr>
  <tr><td><b>USCG (US ports)</b></td><td>Checks SOLAS compliance; commonly asks for a fire drill, tests fire pumps / emergency fire pump, checks fire doors, SCBA and EEBDs</td></tr></table>
  <div class="callout">Your ship's <b>PMS</b> and the <b>fire safety systems maintenance plan</b> (SOLAS II-2/14.2.2) take precedence. Intervals in this app follow MSC.1/Circ.1432 as a guide.</div>`
},
{
  id: 'ffa-plan', title: 'Fire control plan', summary: 'Plans on board and in the box outside the accommodation.',
  refs: ['SOLAS II-2/15.2.4', 'IMO Res. A.952(23) (graphical symbols)'],
  checklists: [{ title: 'Monthly', items: ['!Fire control plans posted (bridge, ECR, alleys) and up to date', '!Duplicate set in weathertight box outside the deckhouse, marked', 'Crew list for fire parties in the box (as per company)', 'Equipment on plan matches equipment on board'] }]
},
{
  id: 'ffa-detection', title: 'Fire detection and alarm', summary: 'Panel lamp tests weekly; detector testing.',
  refs: ['SOLAS II-2/7', 'FSS Code Ch. 9', 'MSC.1/Circ.1432'],
  checklists: [
    { title: 'Weekly', items: ['!Fire detection control panel: lamp/indicator test', 'No faults or disabled loops (if disabled, logged and Master informed)', 'Manual call points not obstructed'] },
    { title: 'Annual (per PMS / Circ.1432)', items: ['Test detectors and manual call points as per plan (all detectors tested within the cycle in the PMS)', 'Audible alarms heard in all spaces including ECR and cabins'] }
  ]
},
{
  id: 'ffa-firemain', title: 'Fire main, pumps and shore connection', summary: 'Fire pumps, emergency fire pump, hydrants, ISC.',
  refs: ['SOLAS II-2/10.2', 'FSS Code Ch. 2 (international shore connection)', 'MSC.1/Circ.1432'],
  body: `<ul><li>Cargo ships ≥ 1,000 GT: at least <b>two independently driven fire pumps</b>; an <b>emergency fire pump</b> where a fire in one compartment could put all pumps out of action.</li><li>Ships ≥ 500 GT: at least one <b>international shore connection</b>, usable on either side.</li><li>Isolating valve between machinery spaces and the rest of the fire main.</li></ul>`,
  checklists: [
    { title: 'Monthly', items: ['!All fire pumps operated and deliver pressure', '!Emergency fire pump started (and run), fuel tank full, priming works', 'Fire main isolating valves operate', 'Hydrants: valves turn freely, caps / gaskets OK, no leaks'] },
    { title: 'Quarterly', items: ['International shore connection: complete with bolts, nuts, gasket; stowed and marked', 'Fire main tested (as per PMS)'] }
  ],
  psc: ['Emergency fire pump fails to start or lose suction', 'Hydrant valves seized', 'Fire main leaking / patched with tape', 'ISC missing bolts']
},
{
  id: 'ffa-hoses', title: 'Fire hoses and nozzles', summary: 'Number, length, nozzles, couplings.',
  refs: ['SOLAS II-2/10.2.3'],
  body: `<ul><li>Cargo ships: one fire hose for each 30 m of ship length plus one spare, <b>minimum 5</b> (not counting engine/boiler room hoses).</li><li>Hose length ≤ 15 m in machinery spaces, ≤ 20 m in other spaces and open decks (≤ 25 m on open decks of ships with breadth ≥ 30 m).</li><li>Dual-purpose (spray / jet) nozzles with shut-off. Standard sizes 12, 16 and 19 mm.</li><li>Hose and nozzle kept connected to the hydrant / in a box near it (interior locations).</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Every hydrant has its hose and nozzle in place', 'Hoses not damaged, couplings OK, gaskets present', 'Nozzles: spray/jet/shut-off operate', 'Hose boxes marked and not locked', 'Spanners present'] }]
},
{
  id: 'ffa-extinguisher', title: 'Portable extinguishers', summary: 'Placement, spare charges, annual service, 10-year pressure test.',
  refs: ['SOLAS II-2/10.3', 'FSS Code Ch. 4', 'IMO Res. A.951(23)', 'MSC.1/Circ.1432'],
  body: `<ul><li><b>Spare charges</b>: 100% for the first 10 extinguishers of each type, 50% for the rest (not more than 60 in total). Where they can't be recharged on board, extra extinguishers instead (II-2/10.3.3).</li><li>Extinguishers serviced annually by a competent person; shells and cartridges hydraulically tested at least every 10 years (A.951(23)).</li><li>At least one extinguisher of each type and year is test-discharged every 5 years, e.g. during a fire drill (MSC.1/Circ.1432).</li><li>CO2 extinguishers must not be placed in accommodation spaces.</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!All in place as per fire plan', '!Pressure gauge in green (stored-pressure types)', 'Safety pin and seal intact', 'No corrosion / damage to shell, hose, nozzle', 'Service label within date', 'Spare charges count correct'] }]
},
{
  id: 'ffa-fixed', title: 'Fixed fire-extinguishing systems', summary: 'CO2, foam, water mist, local application.',
  refs: ['SOLAS II-2/10.4, 10.5', 'FSS Code Ch. 5, 6, 7', 'MSC.1/Circ.1318 (CO2)', 'MSC.1/Circ.1312 (foam concentrate)'],
  body: `<ul><li>CO2 system: release controls in a locked box, alarm before release, two separate controls (one to open the cylinder valves, one for the main valve).</li><li>Annual and 2-yearly inspections by an approved service company (MSC.1/Circ.1318); level checking of cylinders and hydrostatic testing per the circular.</li><li>Foam concentrate: first sample after 3 years, then annually (MSC.1/Circ.1312).</li></ul>`,
  checklists: [{ title: 'Weekly / monthly', items: ['!Control panel indicators OK (weekly)', '!Release box key in place (glass-fronted box), box closes', 'All valves in correct open/closed position (monthly)', 'CO2 room: ventilation working, no leaks, cylinders secured', 'Pre-discharge alarm signs and instructions posted', 'Local application (water mist) pump / pressure OK'] }]
},
{
  id: 'ffa-galley', title: 'Galley and deep fat fryers', summary: 'Hood, ducts, fryer extinguishing.',
  refs: ['SOLAS II-2/9.7.5, II-2/10.6.4'],
  checklists: [{ title: 'Monthly', items: ['!Galley hood filters clean, no grease buildup', 'Galley exhaust duct fire damper works', 'Deep fat fryer automatic/manual extinguishing system ready', 'Fire blanket in place', 'Fryer thermostat and alarm working'] }]
},
{
  id: 'ffa-outfit', title: "Fireman's outfits and SCBA", summary: 'Number of outfits, spare cylinders, air quality.',
  refs: ['SOLAS II-2/10.10', 'FSS Code Ch. 3', 'MSC.1/Circ.1432'],
  body: `<ul><li>Cargo ships: at least <b>2 firefighter's outfits</b>. <b>Tankers: 2 additional</b> (4 in total).</li><li>Each outfit: protective clothing, boots, helmet, safety lamp (≥3 h), axe, SCBA, fireproof lifeline.</li><li><b>2 spare charges</b> for each breathing apparatus (II-2/10.10.2.5).</li><li>Two-way portable radios for fire teams (at least 2 per team, intrinsically safe on tankers).</li><li>Breathing air compressor: air quality checked at least <b>annually</b> (MSC.1/Circ.1432).</li><li>Cylinder hydrostatic test as per manufacturer / flag (often 5 years; composite cylinders have a life limit).</li></ul>`,
  checklists: [{ title: 'Monthly', items: ['!Outfits complete and stored in at least two widely separated places', '!SCBA cylinder pressure full, face mask seal, demand valve OK', 'Low-pressure warning whistle works', 'Spare cylinders count and pressure', 'Lamp charged and working', 'Lifeline and axe present'] }]
},
{
  id: 'ffa-eebd', title: 'EEBDs', summary: 'Emergency escape breathing devices.',
  refs: ['SOLAS II-2/13.3.4, 13.4.3', 'FSS Code Ch. 3'],
  body: '<p>Cargo ships carry at least <b>2 EEBDs in accommodation</b>, plus EEBDs in machinery spaces at positions shown on the fire plan. Training EEBD kept separately. Check expiry and pressure gauges.</p>',
  checklists: [{ title: 'Monthly', items: ['!Count and locations match fire plan', '!Pressure gauge in green / within expiry', 'Seal intact, instructions readable'] }]
},
{
  id: 'ffa-doors', title: 'Fire doors, dampers and remote stops', summary: 'Closing devices, quick-closing valves, ventilation stops.',
  refs: ['SOLAS II-2/9.4, II-2/5.2', 'MSC.1/Circ.1432'],
  checklists: [{ title: 'Quarterly / annual (per PMS)', items: ['!Fire doors close fully, no wedges or hooks holding them open', 'Fire dampers operate and are marked open/closed', 'Ventilation fan remote stops work', 'Fuel oil quick-closing valves operate (with engineers)', 'Skylights / openings close'] }]
},
{
  id: 'ffa-tanker', title: 'Tanker extras', summary: 'Deck foam, inert gas, pump room, gas detection.', tanker: true,
  refs: ['SOLAS II-2/10.8 (cargo tank protection)', 'FSS Code Ch. 14 (deck foam), Ch. 15 (inert gas)', 'ISGOTT'],
  checklists: [{ title: 'Monthly', items: ['!Deck foam monitors and applicators: free to move, nozzles clear, valves operate', 'Foam concentrate tank level and sample date', 'Inert gas plant: O2 analyser calibrated, deck seal water level, P/V breaker', 'Pump room: gas detection system and ventilation working', 'Portable gas detectors calibrated', 'Additional 2 firefighter\'s outfits present (4 total)'] }]
}
]);
