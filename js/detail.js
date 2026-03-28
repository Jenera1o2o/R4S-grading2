// ═══════════════════════════════════════
// R4S — Detail Modal
// ═══════════════════════════════════════

function openDetail(id) {
  const o = Store.objects[id];
  if (!o) return;
  const g = GRADES[o.grade] || GRADES.G6;
  const card = findCardData(o.name, o.block);
  const photoUrl = drivePhotoUrl(o.photo);
  const m = MAINTENANCE[o.grade] || MAINTENANCE.G6;

  $('detailTitle').textContent = o.name + (o.block ? ' — бл.' + o.block : '');

  let h = '<div class="detail-layout">';

  // Left column — photo + main info
  h += '<div class="detail-left">';

  // Photo
  h += `<div class="detail-photo-wrap">`;
  if (photoUrl) {
    h += `<img class="detail-photo" src="${photoUrl}" alt="${o.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <div class="detail-photo-empty" style="display:none">${ICONS.photo}<span>Фото недоступно</span></div>`;
  } else {
    h += `<div class="detail-photo-empty">${ICONS.photo}<span>Фото не загружено</span></div>`;
  }
  h += '</div>';

  // Grade + status bar
  h += `<div class="detail-grade-bar" style="background:linear-gradient(135deg,${g.bg},#fff);border:1px solid ${g.color}20">
    ${gradeBadge(o.grade)} ${statusBadge(o.status)}
    <span class="detail-type">${g.name}</span>
  </div>`;

  // Basic info
  h += '<div class="detail-section"><div class="detail-section-title">Основные данные</div>';
  [['Ответственный', o.resp], ['Локация', o.loc], ['Арендатор / РП', o.tenant], ['Тип объекта', o.type]].forEach(([l, v]) => {
    h += `<div class="detail-row"><span class="detail-label">${l}</span><span class="detail-value">${v || '—'}</span></div>`;
  });
  h += '</div></div>';

  // Right column — params + maintenance
  h += '<div class="detail-right">';

  // Technical params
  if (card) {
    h += '<div class="detail-section"><div class="detail-section-title">Параметры объекта</div>';
    [['Площадь', card.area ? card.area + ' м²' : '—'], ['Тип здания', card.bldType],
     ['Состояние', card.condition], ['Отопление', card.heating],
     ['Водоснабжение', card.water], ['Электроснабжение', card.power ? card.power + ' кВт' : '—'],
     ['Газоснабжение', card.gas]].forEach(([l, v]) => {
      h += `<div class="detail-row"><span class="detail-label">${l}</span><span class="detail-value">${v || '—'}</span></div>`;
    });
    h += '</div>';
  }

  // Maintenance schedule
  h += `<div class="detail-section detail-maint" style="background:linear-gradient(135deg,${g.color}06,${g.color}12);border:1px solid ${g.color}18">
    <div class="detail-section-title" style="color:${g.accent}">${ICONS.calendar} Регламент — ${g.label}</div>`;
  [['Тех. осмотр', m.inspection], ['ППР', m.ppr], ['Мойка витрин', m.washing],
   ['Уборка территории', m.territory], ['Фотофиксация', m.photo]].forEach(([l, v], i) => {
    h += `<div class="detail-row${i < 4 ? '' : ' last'}" style="border-color:${g.color}12">
      <span class="detail-label">${l}</span><span class="detail-value" style="color:${g.accent}">${v}</span></div>`;
  });
  h += '</div>';

  h += '</div></div>'; // close right + layout

  // PDF button
  h += `<div class="detail-actions">
    <button class="btn btn-pdf" onclick="generatePDF(${id})">${ICONS.download} Скачать карточку PDF</button>
  </div>`;

  $('detailBody').innerHTML = h;
  $('detailModal').classList.add('open');
}

function openCardDetail(id) {
  const o = Store.cards[id];
  if (!o) return;
  // Find matching object for photo
  const obj = Store.objects.find(x => x.name === o.name && (!o.block || x.block === o.block));
  if (obj) { openDetail(obj.id); return; }

  // Fallback — show card data only
  const g = GRADES[o.grade] || GRADES.G6;
  $('detailTitle').textContent = o.name + (o.block ? ' — бл.' + o.block : '');

  let h = `<div class="detail-grade-bar" style="background:linear-gradient(135deg,${g.bg},#fff);border:1px solid ${g.color}20">
    ${gradeBadge(o.grade)} ${statusBadge(o.status)} <span class="detail-type">${g.name}</span>
  </div>`;
  h += '<div class="detail-params-grid">';
  [['Ответственный', o.resp], ['Площадь', o.area ? o.area + ' м²' : '—'],
   ['Тип здания', o.bldType], ['Состояние', o.condition],
   ['Отопление', o.heating], ['Водоснабжение', o.water],
   ['Электроснабжение', o.power ? o.power + ' кВт' : '—'], ['Газоснабжение', o.gas]].forEach(([l, v]) => {
    h += `<div class="param-card"><div class="param-label">${l}</div><div class="param-value">${v || '—'}</div></div>`;
  });
  h += '</div>';

  $('detailBody').innerHTML = h;
  $('detailModal').classList.add('open');
}

function closeDetail() {
  $('detailModal').classList.remove('open');
}
