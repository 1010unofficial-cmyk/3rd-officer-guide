// Maintenance planner: recurring tasks. days = interval. topic = linked checklist.
window.MAINT_TASKS = [
  // LSA
  { id: 'm-lsa-weekly', group: 'Weekly', cat: 'LSA', title: 'Weekly LSA inspection + lifeboat engines', days: 7, topic: 'lsa-lifeboat', ref: 'SOLAS III/20.6' },
  { id: 'm-ga-weekly', group: '-', cat: 'LSA', title: 'General emergency alarm test', days: 7, topic: 'lsa-embark', ref: 'SOLAS III/20.6.4' },
  { id: 'm-lsa-monthly', group: 'Monthly', cat: 'LSA', title: 'Monthly LSA inspection (boats, equipment)', days: 30, topic: 'lsa-lifeboat', ref: 'SOLAS III/20.7' },
  { id: 'm-raft-monthly', cat: 'LSA', title: 'Liferafts & HRUs check', days: 30, topic: 'lsa-liferaft' },
  { id: 'm-buoy-monthly', cat: 'LSA', title: 'Lifebuoys check', days: 30, topic: 'lsa-lifebuoy' },
  { id: 'm-lj-monthly', cat: 'LSA', title: 'Lifejackets check', days: 30, topic: 'lsa-lifejacket' },
  { id: 'm-is-monthly', cat: 'LSA', title: 'Immersion suits check', days: 30, topic: 'lsa-immersion', ref: 'MSC/Circ.1047' },
  { id: 'm-pyro-monthly', cat: 'LSA', title: 'Pyrotechnics count & expiry', days: 30, topic: 'lsa-pyro' },
  // FFA
  { id: 'm-fd-weekly', group: 'Weekly', cat: 'FFA', title: 'Fire detection & fixed system panels lamp test', days: 7, topic: 'ffa-detection', ref: 'MSC.1/Circ.1432' },
  { id: 'm-pumps-monthly', group: 'Monthly', cat: 'FFA', title: 'Fire pumps & emergency fire pump', days: 30, topic: 'ffa-firemain' },
  { id: 'm-hoses-monthly', cat: 'FFA', title: 'Hydrants, hoses, nozzles', days: 30, topic: 'ffa-hoses' },
  { id: 'm-ext-monthly', cat: 'FFA', title: 'Portable extinguishers', days: 30, topic: 'ffa-extinguisher' },
  { id: 'm-scba-monthly', cat: 'FFA', title: "Fireman's outfits, SCBA & EEBDs", days: 30, topic: 'ffa-outfit' },
  { id: 'm-fixed-monthly', cat: 'FFA', title: 'Fixed systems valves & CO2 room', days: 30, topic: 'ffa-fixed' },
  { id: 'm-isc-quarterly', group: 'Quarterly', cat: 'FFA', title: 'International shore connection', days: 91, topic: 'ffa-firemain' },
  { id: 'm-doors-quarterly', cat: 'FFA', title: 'Fire doors, dampers, remote stops', days: 91, topic: 'ffa-doors' },
  // GMDSS
  { id: 'm-gm-daily', group: 'Daily', cat: 'GMDSS', title: 'Daily GMDSS tests (DSC internal, batteries)', days: 1, topic: 'gmdss-tests' },
  { id: 'm-gm-weekly', group: 'Weekly', cat: 'GMDSS', title: 'Weekly DSC test call with coast station', days: 7, topic: 'gmdss-tests' },
  { id: 'm-gm-monthly', group: 'Monthly', cat: 'GMDSS', title: 'Monthly: EPIRB, SART, portable VHF, batteries', days: 30, topic: 'gmdss-tests' },
  // Drills
  { id: 'm-dr-abandon', cat: 'Drills', title: 'Abandon ship drill', days: 30, topic: 'drill-abandon', ref: 'SOLAS III/19.3' },
  { id: 'm-dr-fire', cat: 'Drills', title: 'Fire drill', days: 30, topic: 'drill-fire', ref: 'SOLAS III/19.3' },
  { id: 'm-dr-enclosed', group: '-', cat: 'Drills', title: 'Enclosed space entry & rescue drill', days: 61, topic: 'drill-requirements', ref: 'SOLAS III/19.3.6' },
  { id: 'm-dr-lifeboat', group: '-', cat: 'Drills', title: 'Lifeboat launched & manoeuvred in water', days: 91, topic: 'drill-requirements', ref: 'SOLAS III/19.3.3' },
  { id: 'm-dr-rescue', group: '-', cat: 'Drills', title: 'Rescue boat launched & manoeuvred', days: 91, topic: 'lsa-rescueboat', ref: 'SOLAS III/19.3.3.6' },
  { id: 'm-dr-steering', group: '-', cat: 'Drills', title: 'Emergency steering drill', days: 91, topic: 'drill-requirements', ref: 'SOLAS V/26.4' },
  { id: 'm-dr-isps', group: '-', cat: 'Drills', title: 'Security drill (ISPS)', days: 91, topic: 'isps-overview', ref: 'ISPS A/13.4' }
];

// Expiry tracker: suggested item categories.
window.EXPIRY_TYPES = ['Liferaft service', 'HRU', 'EPIRB battery', 'EPIRB HRU', 'EPIRB shore-based maintenance', 'SART battery', 'Portable VHF battery', 'Rocket parachute flares', 'Hand flares', 'Smoke signals', 'Lifebuoy light/smoke', 'Line-throwing apparatus', 'Lifeboat rations / water', 'Immersion suit pressure test', 'Falls turned end-for-end', 'Falls renewal', 'Extinguisher service', 'SCBA cylinder hydro test', 'EEBD', 'Lifeboat annual thorough exam', 'Other'];
