// ═══════════════════════════════════════
// R4S Grading System — Configuration
// ═══════════════════════════════════════

const CONFIG = {
  SHEET_ID: '1Iuf0A5vnodygYVra30ewCxqCpzCzHBOpfAZrNIn1kSs',
  SHEETS: {
    objects: 'Грейды объектов - Гаркавая А.',
    cards: 'Карточки объектов - Тулюпа В.',
    state: 'Состояние объектов - Ахмедов Р.'
  },
  YANDEX_KEY: 'e620095c-a9d4-465f-bd07-f7195e288091',
  MAP_CENTER: [37.618, 55.751],
  MAP_ZOOM: 11
};

const GRADES = {
  G1: { label: 'G1', name: 'R4S Офис', color: '#a78bfa', bg: '#ede9fe', accent: '#7c3aed' },
  G2: { label: 'G2', name: 'ОСЗ', color: '#4ade80', bg: '#dcfce7', accent: '#16a34a' },
  G3: { label: 'G3', name: 'Крупный стрит >50 м²', color: '#60a5fa', bg: '#dbeafe', accent: '#3b82f6' },
  G4: { label: 'G4', name: 'Мелкий стрит <50 м²', color: '#fbbf24', bg: '#fef3c7', accent: '#d97706' },
  G5: { label: 'G5', name: 'Загородная недвижимость', color: '#2dd4bf', bg: '#ccfbf1', accent: '#0d9488' },
  G6: { label: 'G6', name: 'Партнеры, квартиры', color: '#d4d0c8', bg: '#f9f8f5', accent: '#8c8478' }
};

const STATUS_COLORS = {
  'Аренда': '#16a34a',
  'СМР': '#3b82f6',
  'Пустое': '#9ca3af',
  'Заморожен': '#6366f1'
};

const MAINTENANCE = {
  G1: { inspection: 'Ежедневно', ppr: '1 раз/кварт', washing: '3 раза/нед', territory: '3 раза/нед', photo: 'Обязательно' },
  G2: { inspection: '2 раза/нед', ppr: '1 раз/кварт', washing: '2 раза/нед', territory: '2 раза/нед', photo: 'Обязательно' },
  G3: { inspection: 'Еженедельно', ppr: '1 раз/кварт', washing: 'Еженедельно', territory: 'Еженедельно', photo: 'Обязательно' },
  G4: { inspection: '2 раза/мес', ppr: '1 раз/кварт', washing: '2 раза/мес', territory: '2 раза/мес', photo: 'Обязательно' },
  G5: { inspection: '1 раз/мес', ppr: '1 раз/кварт', washing: '1 раз/мес', territory: '1 раз/мес', photo: 'Обязательно' },
  G6: { inspection: '1 раз/мес', ppr: 'Неприменимо', washing: 'Неприменимо', territory: 'Неприменимо', photo: '1 раз/мес' }
};

// SVG Icons (CSS-only, no emoji)
const ICONS = {
  building: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="2" width="16" height="20" rx="1"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
  chart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg>',
  card: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
  eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  tool: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  map: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  refresh: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>',
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  filter: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  photo: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'
};
