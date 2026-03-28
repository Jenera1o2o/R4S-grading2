// ═══════════════════════════════════════
// R4S — Objects Table
// ═══════════════════════════════════════

let objFilter = 'all';

function setObjFilter(g) { objFilter = g; renderObjects(); }

function renderObjects() {
  const q = ($('objSearch')?.value || '').toLowerCase();
  const filtered = Store.objects.filter(o => {
    if (objFilter !== 'all' && o.grade !== objFilter) return false;
    if (q && !o.name.toLowerCase().includes(q) && !(o.resp || '').toLowerCase().includes(q)) return false;
    return true;
  });

  // Filter pills
  let pills = ICONS.filter;
  pills += `<button class="pill${objFilter === 'all' ? ' on' : ''}" onclick="setObjFilter('all')">Все</button>`;
  Object.entries(GRADES).forEach(([k, g]) => {
    const on = objFilter === k;
    const style = on ? `border-color:${g.color};background:${g.bg};color:${g.accent}` : '';
    pills += `<button class="pill${on ? ' on' : ''}" style="${on ? style : ''}" onclick="setObjFilter('${k}')">${k}</button>`;
  });
  $('objPills').innerHTML = pills;

  // Table
  let h = `<table><thead><tr>
    <th>#</th><th>Объект</th><th>Блок</th><th>Ответственный</th>
    <th>Статус</th><th>Локация</th><th>Тип объекта</th><th>Грейд</th>
  </tr></thead><tbody>`;

  if (!filtered.length) {
    h += '</tbody></table><div class="empty-state">Объекты не найдены</div>';
  } else {
    filtered.forEach((o, i) => {
      h += `<tr onclick="openDetail(${o.id})">
        <td class="td-muted">${i + 1}</td>
        <td class="td-name">${o.name}</td>
        <td>${o.block || '—'}</td>
        <td class="td-secondary">${o.resp}</td>
        <td>${statusBadge(o.status)}</td>
        <td class="td-secondary td-small">${o.loc || '—'}</td>
        <td class="td-small">${o.type || '—'}</td>
        <td>${gradeBadge(o.grade)}</td>
      </tr>`;
    });
    h += '</tbody></table>';
  }
  $('objTable').innerHTML = h;
}
