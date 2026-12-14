// Drills section.
addTopics('drills', [
{
  id: 'drill-requirements', title: 'Drill frequencies', summary: 'What SOLAS, ISPS and MARPOL require, and how often.',
  refs: ['SOLAS III/19 (abandon ship, fire, rescue boat, enclosed space)', 'SOLAS II-2/15.2.2 (fire drills)', 'ISPS Code A/13.4, B/13.6 (security drills)', 'MARPOL Annex I Reg. 37 / SOPEP'],
  body: `<table><tr><th>Drill</th><th>Frequency</th></tr>
  <tr><td><b>Abandon ship</b></td><td>Every crew member at least once a month. Within 24 h of leaving port if > 25% of the crew have not taken part in a drill on that ship the previous month</td></tr>
  <tr><td><b>Fire</b></td><td>Same as abandon ship (monthly, and within 24 h rule)</td></tr>
  <tr><td><b>Lifeboat launch</b></td><td>Each lifeboat launched with crew and manoeuvred in water at least every <b>3 months</b></td></tr>
  <tr><td><b>Free-fall lifeboat</b></td><td>Every <b>3 months</b>: crew board, strap in and run the launch sequence up to (not including) release; then either free-fall launch with only the operating crew, or lower by the secondary means, and manoeuvre in the water. Every <b>6 months</b> at least: a free-fall launch with operating crew only, or a simulated launch (MSC.1/Circ.1206/Rev.1). SOLAS III/19.3.3.4</td></tr>
  <tr><td><b>Rescue boat</b></td><td>Launched and manoeuvred monthly where practicable; at least every <b>3 months</b></td></tr>
  <tr><td><b>Enclosed space entry and rescue</b></td><td>At least every <b>2 months</b></td></tr>
  <tr><td><b>Davit-launched liferaft</b></td><td>On-board training at intervals not exceeding <b>4 months</b></td></tr>
  <tr><td><b>Security (ISPS)</b></td><td>At least every <b>3 months</b>; also within 1 week if > 25% crew changed and they have not done a drill on this ship in the last 3 months. Exercise at least once per calendar year (≤ 18 months apart)</td></tr>
  <tr><td><b>SOPEP / oil spill</b></td><td>As per SOPEP and company (often every 3 months)</td></tr>
  <tr><td><b>Steering gear (emergency)</b></td><td>At least every <b>3 months</b> (SOLAS V/26.4)</td></tr>
  <tr><td>Others (company)</td><td>MOB, collision, grounding, flooding, medical, blackout, piracy — as per company drill matrix</td></tr></table>
  <div class="callout">Emergency lighting for mustering and abandonment must be tested at each abandon ship drill (III/19.3.4.3).</div>`
},
{
  id: 'drill-abandon', title: 'Running an abandon ship drill', summary: 'Brief, execute, debrief (what the Master expects from the 3/O).',
  refs: ['SOLAS III/19.3.4', 'MSC.1/Circ.1206/Rev.1'],
  checklists: [
    { title: 'Before', items: ['Agree scenario and time with the Master', 'Inform engine room and bridge watch; inform port if in port', 'Check weather and sea state for launching', 'Prepare attendance sheet (muster list)'] },
    { title: 'During (SOLAS III/19.3.4)', items: ['!General emergency alarm sounded (7 short + 1 long), crew to muster stations', '!Everyone mustered, reported, and aware of abandon ship order', 'Check crew are suitably dressed', 'Check lifejackets correctly donned', '!Lower at least one lifeboat after preparation for launching', 'Start and operate the lifeboat engine', 'Operate davits used for launching liferafts', 'Mock search and rescue of passengers trapped (if applicable)', 'Instruction in use of radio LSA', 'Emergency lighting tested'] },
    { title: 'After', items: ['!Debrief: what went well, what to improve', 'Record in the official log book and company drill form', 'Reset all equipment (hooks, gripes, bowsing tackles)'] }
  ]
},
{
  id: 'drill-fire', title: 'Running a fire drill', summary: 'Scenario-based, as realistic as possible.',
  refs: ['SOLAS II-2/15.2.2.5, III/19.3.5'],
  checklists: [
    { title: 'During (SOLAS III/19.3.5)', items: ['!Report to stations and prepare for duties in the muster list', '!Start a fire pump, use at least the two required jets of water to show the system works', 'Check firefighter\'s outfits and other personal rescue equipment', 'Check relevant communication equipment', 'Check fire doors, fire dampers, main inlets and outlets of ventilation in the drill area', 'Check arrangements for subsequent abandoning of the ship'] },
    { title: 'After', items: ['Debrief and lessons learned', 'Recharge / refill SCBA cylinders used', 'Record in the log book and drill report'] }
  ]
},
{
  id: 'drill-scenarios', title: 'Drill scenario ideas', summary: 'Ready-made scenarios you can propose to the Master.',
  body: `<ul><li><b>Engine room fire</b> (purifier room) with casualty — CO2 release procedure discussed, not done.</li><li><b>Galley fire</b> — deep fat fryer, fire blanket, fixed system.</li><li><b>Accommodation fire</b> — smoke in cabin alleyway, search with SCBA, missing person.</li><li><b>Paint store fire</b> at forecastle.</li><li><b>Enclosed space casualty</b> — crew member collapsed in ballast tank: gas test, rescue tripod, SCBA, first aid.</li><li><b>MOB</b> — dummy over the side, Williamson turn, rescue boat.</li><li><b>Oil spill on deck</b> during bunkering (SOPEP).</li><li><b>Stowaway search</b> / bomb threat (ISPS).</li><li><b>Piracy</b> — citadel drill (high risk areas).</li><li><b>Medical emergency</b> — fall from height, stretcher recovery.</li></ul>`
},
{
  id: 'drill-familiarisation', title: 'New joiner familiarisation', summary: 'Safety familiarisation for every new crew member.',
  refs: ['SOLAS III/19.4', 'STCW Reg. VI/1, Code A-VI/1 para 1', 'ISM Code 6.3'],
  body: '<p>Before being assigned to duties, new crew must be familiarised. LSA training (including survival craft equipment) must be given <b>as soon as possible but not later than 2 weeks after joining</b> (III/19.4.1).</p>',
  checklists: [{ title: 'Familiarisation (per person)', items: ['!Muster station and lifeboat assigned, duties in the muster list', '!Alarm signals explained', 'Lifejacket and immersion suit: location and donning', 'Escape routes from cabin and work areas', 'Fire extinguisher, fire alarm call point locations', 'Emergency stop locations relevant to their job', 'Lifeboat boarding and release procedure', 'Company drug & alcohol policy, environmental policy', 'Signed familiarisation form'] }]
}
]);
