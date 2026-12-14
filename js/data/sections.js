// Sections of the app, in display order.
window.SECTIONS = [
  { id: 'navigation', title: 'Navigation', icon: 'compass', color: '#3b82f6', desc: 'Watchkeeping, handover, passage planning, quick references' },
  { id: 'lsa', title: 'LSA', icon: 'lifebuoy', color: '#f97316', desc: 'Life-saving appliances: requirements and inspections' },
  { id: 'ffa', title: 'FFA', icon: 'flame', color: '#ef4444', desc: 'Fire-fighting appliances: requirements and inspections' },
  { id: 'gmdss', title: 'GMDSS', icon: 'radio', color: '#8b5cf6', desc: 'Equipment, tests, coast stations, distress procedures' },
  { id: 'maintenance', title: 'Maintenance', icon: 'wrench', color: '#14b8a6', desc: 'Planner, due dates, expiry tracker', route: '#/maintenance' },
  { id: 'drills', title: 'Drills', icon: 'bell', color: '#eab308', desc: 'Requirements, scenarios, drill records' },
  { id: 'paperwork', title: 'Paperwork', icon: 'file', color: '#64748b', desc: 'Monthly admin, crew change, certificates, PMS jobs' },
  { id: 'bond', title: 'Bond & Beer', icon: 'bottle', color: '#a16207', desc: 'Bonded store, issues to crew, customs', route: '#/bond' },
  { id: 'logbook', title: 'Official Log Book', icon: 'book', color: '#0ea5e9', desc: 'What to enter, when, and sample wording' },
  { id: 'isps', title: 'ISPS & Security', icon: 'shield', color: '#22c55e', desc: 'SSP, security levels, DoS, records' },
  { id: 'port', title: 'Port Papers', icon: 'anchor', color: '#06b6d4', desc: 'FAL forms, port contacts, agent requests' },
  { id: 'enotify', title: 'E-Notifications', icon: 'send', color: '#ec4899', desc: 'USA eNOA/D, Singapore pre-arrival (PAN)' },
  { id: 'guide', title: '3/O Survival Guide', icon: 'star', color: '#d4a017', desc: 'First 30 days, PSC tips, glossary' }
];
window.TOPICS = [];
// Helper used by data files: register topics for a section.
window.addTopics = (section, list) => list.forEach(t => window.TOPICS.push(Object.assign({ section }, t)));
