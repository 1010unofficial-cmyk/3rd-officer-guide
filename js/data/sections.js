// Sections of the app, in display order.
window.SECTIONS = [
  { id: 'navigation', title: 'Navigation', icon: 'compass', color: '#3b82f6', c2: '#22d3ee', desc: 'Watchkeeping, handover, passage planning, quick references' },
  { id: 'lsa', title: 'LSA', icon: 'lifebuoy', color: '#f97316', c2: '#f43f5e', desc: 'Life-saving appliances: requirements and inspections' },
  { id: 'ffa', title: 'FFA', icon: 'flame', color: '#ef4444', c2: '#f59e0b', desc: 'Fire-fighting appliances: requirements and inspections' },
  { id: 'gmdss', title: 'GMDSS', icon: 'radio', color: '#8b5cf6', c2: '#ec4899', desc: 'Equipment, tests, coast stations, distress procedures' },
  { id: 'maintenance', title: 'Maintenance', icon: 'wrench', color: '#14b8a6', c2: '#22c55e', desc: 'Planner, due dates, expiry tracker', route: '#/maintenance' },
  { id: 'drills', title: 'Drills', icon: 'bell', color: '#eab308', c2: '#f97316', desc: 'Requirements, scenarios, drill records' },
  { id: 'paperwork', title: 'Paperwork', icon: 'file', color: '#6366f1', c2: '#a855f7', desc: 'Monthly admin, crew change, certificates, PMS jobs' },
  { id: 'bond', title: 'Bond & Beer', icon: 'bottle', color: '#d97706', c2: '#facc15', desc: 'Bonded store, issues to crew, customs', route: '#/bond' },
  { id: 'logbook', title: 'Official Log Book', icon: 'book', color: '#0ea5e9', c2: '#6366f1', desc: 'What to enter, when, and sample wording' },
  { id: 'isps', title: 'ISPS & Security', icon: 'shield', color: '#22c55e', c2: '#14b8a6', desc: 'SSP, security levels, DoS, records' },
  { id: 'port', title: 'Port Papers', icon: 'anchor', color: '#06b6d4', c2: '#3b82f6', desc: 'FAL forms, port contacts, agent requests' },
  { id: 'enotify', title: 'E-Notifications', icon: 'send', color: '#ec4899', c2: '#a855f7', desc: 'USA eNOA/D, Singapore pre-arrival (PAN)' },
  { id: 'guide', title: '3/O Survival Guide', icon: 'star', color: '#f59e0b', c2: '#fde047', desc: 'First 30 days, PSC tips, glossary' }
];
window.TOPICS = [];
// Helper used by data files: register topics for a section.
window.addTopics = (section, list) => list.forEach(t => window.TOPICS.push(Object.assign({ section }, t)));

// Helpers used by fills.js / more.js (loaded after all topic files)
window.HINTS = window.HINTS || {};
window.addFill = (id, f) => { const t = window.TOPICS.find(x => x.id === id); if (!t) { console.warn('addFill: no topic', id); return; } (t.fill = t.fill || []).push(f); };
window.addChecklists = (id, groups) => { const t = window.TOPICS.find(x => x.id === id); if (!t) { console.warn('addChecklists: no topic', id); return; } (t.checklists = t.checklists || []).push(...groups); };
window.addHints = (id, pairs) => { (window.HINTS[id] = window.HINTS[id] || []).push(...pairs); };
