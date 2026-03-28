// ═══════════════════════════════════════
// R4S — State / Condition Table
// ═══════════════════════════════════════

function renderState() {
  const q = ($('stateSearch')?.value || '').toLowerCase();
  const filtered = Store.state.filter(o =>
    !q || o.name.toLowerCase().includes(q) || (o.resp || '').toLowerCase().includes(q)
  );

  let h = `<table><thead><tr>
    <th>Объект</th><th>Блок</th><th>Дата</th>
    <th>Фасад</th><th>Двери</th><th>Баннер</th>
    <th>Освещение</th><th>Сантехника</th><th>Отделка</th>
    <th>Чистота</th><th>Витрины</th><th>Грейд</th>
  </tr></thead><tbody>`;

  if (!filtered.length) {
    h += '</tbody></table><div class="empty-state">Нет данных осмотров</div>';
  } else {
    filtered.forEach(o => {
      h += `<tr>
        <td class="td-name">${o.name}</td>
        <td>${o.block || '—'}</td>
        <td class="td-small">${o.date || '—'}</td>
        <td>${conditionBadge(o.facade)}</td>
        <td>${conditionBadge(o.doors)}</td>
        <td>${conditionBadge(o.banner)}</td>
        <td>${conditionBadge(o.lighting)}</td>
        <td>${conditionBadge(o.plumbing)}</td>
        <td>${conditionBadge(o.finishing)}</td>
        <td>${conditionBadge(o.clean)}</td>
        <td>${conditionBadge(o.windows)}</td>
        <td>${gradeBadge(o.grade)}</td>
      </tr>`;
    });
    h += '</tbody></table>';
  }
  $('stateTable').innerHTML = h;
}
