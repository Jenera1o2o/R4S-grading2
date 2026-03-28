// ═══════════════════════════════════════
// R4S — Dashboard
// ═══════════════════════════════════════

let dashFilter = 'all';

function setDashFilter(g) {
  dashFilter = (dashFilter === g && g !== 'all') ? 'all' : g;
  renderDashboard();
}

function renderDashboard() {
  const s = computeStats();
  const isAct = k => dashFilter === k ? ' active' : '';

  // Stat cards
  let h = `<div class="stat-card${isAct('all')}" onclick="setDashFilter('all')" style="min-width:180px;flex:1.4;background:linear-gradient(135deg,rgba(51,65,85,.04),rgba(51,65,85,.02));border:1px solid rgba(51,65,85,.08)">
    <div class="stat-label">Всего объектов</div><div class="stat-value">${s.total}</div></div>`;

  Object.entries(GRADES).forEach(([k, g]) => {
    h += `<div class="stat-card${isAct(k)}" onclick="setDashFilter('${k}')" style="background:linear-gradient(135deg,${g.color}14,${g.color}06);border:1px solid ${g.color}22">
      <div class="stat-label">${g.label} — ${g.name}</div>
      <div class="stat-value" style="color:${g.accent}">${s.gradeCount[k] || 0}</div>
    </div>`;
  });
  $('statRow').innerHTML = h;

  // Distribution bar
  let db = '';
  Object.entries(GRADES).forEach(([k, g]) => {
    const pct = s.total ? (s.gradeCount[k] / s.total) * 100 : 0;
    if (pct > 0) {
      const act = dashFilter === k ? ' dist-active' : '';
      db += `<div class="dist-segment${act}" style="width:${pct}%;background:linear-gradient(135deg,${g.color},${g.accent})" onclick="setDashFilter('${k}')">${g.label} (${s.gradeCount[k]})</div>`;
    }
  });
  $('distBar').innerHTML = db;

  // Status bars
  let sb = '';
  Object.entries(s.statusCount).sort((a, b) => b[1] - a[1]).forEach(([st, cnt]) => {
    sb += progressBar(st, cnt, s.total, STATUS_COLORS[st] || '#94a3b8');
  });
  $('statusBars').innerHTML = sb;

  // Responsible bars
  let rb = '';
  Object.entries(s.respCount).sort((a, b) => b[1] - a[1]).slice(0, 7).forEach(([r, cnt]) => {
    rb += progressBar(r, cnt, s.total, '#a78bfa');
  });
  $('respBars').innerHTML = rb;

  // Object cards
  const list = dashFilter === 'all' ? Store.objects : Store.objects.filter(o => o.grade === dashFilter);
  $('dashCount').textContent = list.length;
  $('dashFilterLabel').textContent = dashFilter === 'all' ? '' : ` — ${GRADES[dashFilter]?.label} ${GRADES[dashFilter]?.name}`;

  let cards = '';
  list.forEach(o => {
    const g = GRADES[o.grade] || GRADES.G6;
    cards += `<div class="obj-card" style="border-left-color:${g.color}" onclick="openDetail(${o.id})">
      <div class="obj-card-top">
        <div class="obj-card-info">
          <div class="obj-card-name">${o.name}${o.block ? ' <span class="obj-card-block">бл.' + o.block + '</span>' : ''}</div>
          <div class="obj-card-meta">${o.resp} · ${o.type || '—'}</div>
        </div>
        ${gradeBadge(o.grade)}
      </div>
      <div class="obj-card-bottom">
        ${statusBadge(o.status)}
        <span class="obj-card-loc">${ICONS.map} ${o.loc || ''}</span>
      </div>
    </div>`;
  });
  $('dashCards').innerHTML = cards || '<div class="empty-state">Нет объектов</div>';
}
