// ═══════════════════════════════════════
// R4S — Technical Cards Table
// ═══════════════════════════════════════

function renderCards() {
  const q = ($('cardsSearch')?.value || '').toLowerCase();
  const filtered = Store.cards.filter(o =>
    !q || o.name.toLowerCase().includes(q) || (o.resp || '').toLowerCase().includes(q)
  );

  let h = `<table><thead><tr>
    <th>#</th><th>Объект</th><th>Блок</th><th>Ответственный</th>
    <th>Площадь</th><th>Тип здания</th><th>Состояние</th>
    <th>Отопление</th><th>Водо</th><th>Электро (кВт)</th>
    <th>Статус</th><th>Грейд</th>
  </tr></thead><tbody>`;

  if (!filtered.length) {
    h += '</tbody></table><div class="empty-state">Не найдено</div>';
  } else {
    filtered.forEach((o, i) => {
      h += `<tr onclick="openCardDetail(${o.id})">
        <td class="td-muted">${i + 1}</td>
        <td class="td-name">${o.name}</td>
        <td>${o.block || '—'}</td>
        <td class="td-secondary">${o.resp}</td>
        <td>${o.area || '—'}</td>
        <td class="td-small">${o.bldType || '—'}</td>
        <td>${conditionBadge(o.condition)}</td>
        <td class="td-small">${o.heating || '—'}</td>
        <td class="td-small">${o.water || '—'}</td>
        <td>${o.power || '—'}</td>
        <td>${statusBadge(o.status)}</td>
        <td>${gradeBadge(o.grade)}</td>
      </tr>`;
    });
    h += '</tbody></table>';
  }
  $('cardsTable').innerHTML = h;
}
