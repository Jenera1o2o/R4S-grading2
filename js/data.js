// ═══════════════════════════════════════
// R4S — Data Loading (Google Sheets JSONP)
// ═══════════════════════════════════════

const Store = {
  objects: [],
  cards: [],
  state: [],
  loaded: false
};

function fetchSheet(sheetName) {
  return new Promise((resolve, reject) => {
    const cb = '_gs_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json;responseHandler:${cb}&sheet=${encodeURIComponent(sheetName)}`;
    const timeout = setTimeout(() => { cleanup(); reject(new Error('Таймаут')); }, 15000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[cb];
      const el = document.getElementById('script_' + cb);
      if (el) el.remove();
    }

    window[cb] = function(data) {
      cleanup();
      if (data.status !== 'ok') { reject(new Error(data.errors?.[0]?.message || 'API error')); return; }
      resolve(data.table);
    };

    const s = document.createElement('script');
    s.id = 'script_' + cb;
    s.src = url;
    s.onerror = () => { cleanup(); reject(new Error('Network error')); };
    document.head.appendChild(s);
  });
}

function cellVal(cells, i) {
  if (!cells || !cells[i] || cells[i].v == null) return '';
  return String(cells[i].v).trim();
}

function cellNum(cells, i) {
  if (!cells || !cells[i] || cells[i].v == null) return 0;
  const n = parseFloat(cells[i].v);
  return isNaN(n) ? 0 : n;
}

function parseObjects(table) {
  return (table.rows || []).map((r, i) => {
    const c = r.c || [];
    const name = cellVal(c, 1);
    if (!name) return null;
    return {
      id: i, name, block: cellVal(c, 2), resp: cellVal(c, 3),
      status: cellVal(c, 4), loc: cellVal(c, 5), tenant: cellVal(c, 6),
      type: cellVal(c, 7), grade: cellVal(c, 8).toUpperCase(), photo: cellVal(c, 9)
    };
  }).filter(Boolean);
}

function parseCards(table) {
  return (table.rows || []).map((r, i) => {
    const c = r.c || [];
    const name = cellVal(c, 1);
    if (!name) return null;
    return {
      id: i, name, block: cellVal(c, 2), resp: cellVal(c, 3),
      area: cellVal(c, 4), bldType: cellVal(c, 5), condition: cellVal(c, 6),
      heating: cellVal(c, 7), water: cellVal(c, 8), power: cellVal(c, 9),
      gas: cellVal(c, 10), status: cellVal(c, 11), grade: cellVal(c, 12).toUpperCase()
    };
  }).filter(Boolean);
}

function parseState(table) {
  return (table.rows || []).map((r, i) => {
    const c = r.c || [];
    const name = cellVal(c, 1);
    if (!name) return null;
    return {
      id: i, name, resp: cellVal(c, 2), block: cellVal(c, 3), date: cellVal(c, 4),
      facade: cellVal(c, 5), doors: cellVal(c, 6), banner: cellVal(c, 7),
      lighting: cellVal(c, 8), plumbing: cellVal(c, 9), finishing: cellVal(c, 10),
      clean: cellVal(c, 11), windows: cellVal(c, 12), status: cellVal(c, 13),
      grade: cellVal(c, 14).toUpperCase()
    };
  }).filter(Boolean);
}

async function loadAllData() {
  try {
    const [t1, t2, t3] = await Promise.all([
      fetchSheet(CONFIG.SHEETS.objects).catch(e => { console.error('Objects:', e); return { rows: [] }; }),
      fetchSheet(CONFIG.SHEETS.cards).catch(e => { console.error('Cards:', e); return { rows: [] }; }),
      fetchSheet(CONFIG.SHEETS.state).catch(e => { console.error('State:', e); return { rows: [] }; })
    ]);
    Store.objects = parseObjects(t1);
    Store.cards = parseCards(t2);
    Store.state = parseState(t3);
    Store.loaded = true;
    return { success: true, count: Store.objects.length };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

function findCardData(name, block) {
  return Store.cards.find(c => c.name === name && (!block || c.block === block));
}

function findStateData(name, block) {
  return Store.state.find(s => s.name === name && (!block || s.block === block));
}

function computeStats() {
  const gc = {}; Object.keys(GRADES).forEach(k => gc[k] = 0);
  const sc = {};
  const rc = {};
  Store.objects.forEach(o => {
    if (GRADES[o.grade]) gc[o.grade]++;
    sc[o.status] = (sc[o.status] || 0) + 1;
    if (o.resp) rc[o.resp] = (rc[o.resp] || 0) + 1;
  });
  return { gradeCount: gc, statusCount: sc, respCount: rc, total: Store.objects.length };
}
