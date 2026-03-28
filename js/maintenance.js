// ═══════════════════════════════════════
// R4S — Maintenance Schedule
// ═══════════════════════════════════════

function renderMaintenance() {
  const rows = [
    ['Тех. осмотр', 'inspection'], ['ППР — по регламенту', 'ppr'],
    ['Мойка витрин', 'washing'], ['Уборка территории', 'territory'],
    ['Фотофиксация', 'photo']
  ];

  let h = `<div class="card"><h3 class="section-title">Регламент обслуживания по грейдам</h3>
  <div class="table-wrap"><table class="maint-table"><thead><tr><th>Обслуживание</th>`;

  Object.entries(GRADES).forEach(([k, g]) => {
    h += `<th class="th-center" style="border-bottom:2px solid ${g.color}">
      <span style="color:${g.accent};font-weight:700">${g.label}</span><br>
      <span class="th-sub">${g.name}</span></th>`;
  });
  h += '</tr></thead><tbody>';

  rows.forEach(([label, key]) => {
    h += `<tr><td class="td-bold">${label}</td>`;
    Object.entries(MAINTENANCE).forEach(([g, m]) => {
      h += `<td class="td-center" style="color:${GRADES[g].accent}">${m[key]}</td>`;
    });
    h += '</tr>';
  });
  h += '</tbody></table></div></div>';

  // Object maintenance cards
  h += '<h3 class="section-title" style="margin-top:24px">Объекты по регламенту</h3><div class="maint-grid">';
  Store.objects.forEach(o => {
    const g = GRADES[o.grade] || GRADES.G6;
    const m = MAINTENANCE[o.grade] || MAINTENANCE.G6;
    h += `<div class="card maint-card" style="border-top:3px solid ${g.color}">
      <div class="maint-card-head">
        <div><div class="maint-card-name">${o.name}</div><div class="maint-card-resp">${o.resp}</div></div>
        ${gradeBadge(o.grade)}
      </div>`;
    [['Тех. осмотр', m.inspection], ['ППР', m.ppr], ['Мойка витрин', m.washing], ['Уборка', m.territory]].forEach(([l, v], i) => {
      h += `<div class="maint-row${i < 3 ? '' : ' last'}"><span class="maint-label">${l}</span><span class="maint-value" style="color:${g.accent}">${v}</span></div>`;
    });
    h += '</div>';
  });
  h += '</div>';

  $('maintContent').innerHTML = h;
}
