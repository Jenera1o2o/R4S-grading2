// ═══════════════════════════════════════
// R4S — PDF Generation (html2canvas + jsPDF)
// ═══════════════════════════════════════

let pdfLibsLoaded = false;

function loadPDFLibs() {
  return new Promise((resolve) => {
    if (pdfLibsLoaded) { resolve(); return; }
    let loaded = 0;
    const check = () => { loaded++; if (loaded === 2) { pdfLibsLoaded = true; resolve(); } };
    const s1 = document.createElement('script');
    s1.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    s1.onload = check; document.head.appendChild(s1);
    const s2 = document.createElement('script');
    s2.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    s2.onload = check; document.head.appendChild(s2);
  });
}

async function generatePDF(id) {
  const o = Store.objects[id];
  if (!o) return;
  showToast('Генерация PDF...', 'info');
  await loadPDFLibs();

  const g = GRADES[o.grade] || GRADES.G6;
  const card = findCardData(o.name, o.block);
  const m = MAINTENANCE[o.grade] || MAINTENANCE.G6;
  const photoUrl = drivePhotoUrl(o.photo);

  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:794px;padding:32px;background:#fff;font-family:Arial,sans-serif;color:#0f172a;';

  let h = `<div style="background:${g.bg};border-radius:12px;padding:20px 24px;margin-bottom:20px;border-left:5px solid ${g.color}">
    <div style="font-size:22px;font-weight:800;margin-bottom:4px">КАРТОЧКА ОБЪЕКТА</div>
    <div style="font-size:16px;color:#334155">${o.name}${o.block ? ' — бл.' + o.block : ''}</div>
    <div style="display:flex;gap:12px;margin-top:10px">
      <span style="background:${g.bg};color:${g.accent};border:1px solid ${g.color};padding:4px 12px;border-radius:6px;font-size:13px;font-weight:700">${g.label} — ${g.name}</span>
      <span style="background:rgba(0,0,0,0.05);padding:4px 12px;border-radius:6px;font-size:13px;font-weight:600">${o.status || '—'}</span>
    </div></div>`;

  h += '<div style="display:flex;gap:20px"><div style="flex:1">';
  if (photoUrl) {
    h += `<div style="border-radius:10px;overflow:hidden;height:180px;margin-bottom:16px;background:#f1f5f9">
      <img src="${photoUrl}" style="width:100%;height:100%;object-fit:cover" crossorigin="anonymous"></div>`;
  }
  h += `<div style="background:#f8fafc;border-radius:10px;padding:16px;margin-bottom:16px">
    <div style="font-size:12px;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:10px">Основные данные</div>`;
  [['Ответственный', o.resp], ['Локация', o.loc], ['Арендатор / РП', o.tenant], ['Тип объекта', o.type]].forEach(([l, v]) => {
    h += `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e2e8f0;font-size:12px">
      <span style="color:#94a3b8">${l}</span><span style="color:#334155;font-weight:600">${v || '—'}</span></div>`;
  });
  h += '</div></div><div style="flex:1">';

  if (card) {
    h += `<div style="background:#f8fafc;border-radius:10px;padding:16px;margin-bottom:16px">
      <div style="font-size:12px;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:10px">Параметры объекта</div>`;
    [['Площадь', card.area ? card.area + ' м²' : '—'], ['Тип здания', card.bldType],
     ['Состояние', card.condition], ['Отопление', card.heating],
     ['Водоснабжение', card.water], ['Электроснабжение', card.power ? card.power + ' кВт' : '—'],
     ['Газоснабжение', card.gas]].forEach(([l, v]) => {
      h += `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e2e8f0;font-size:12px">
        <span style="color:#94a3b8">${l}</span><span style="color:#334155;font-weight:600">${v || '—'}</span></div>`;
    });
    h += '</div>';
  }

  h += `<div style="background:${g.bg};border-radius:10px;padding:16px;border:1px solid ${g.color}22">
    <div style="font-size:12px;font-weight:700;color:${g.accent};margin-bottom:10px">Регламент — ${g.label}</div>`;
  [['Тех. осмотр', m.inspection], ['ППР', m.ppr], ['Мойка витрин', m.washing],
   ['Уборка территории', m.territory], ['Фотофиксация', m.photo]].forEach(([l, v]) => {
    h += `<div style="display:flex;justify-content:space-between;padding:5px 0;font-size:12px">
      <span style="color:#64748b">${l}</span><span style="color:${g.accent};font-weight:600">${v}</span></div>`;
  });
  h += '</div></div></div>';
  h += `<div style="margin-top:20px;padding-top:12px;border-top:1px solid #e2e8f0;font-size:10px;color:#94a3b8;display:flex;justify-content:space-between">
    <span>R4S Система грейдирования</span><span>${new Date().toLocaleString('ru-RU')}</span></div>`;

  box.innerHTML = h;
  document.body.appendChild(box);

  try {
    await new Promise(r => setTimeout(r, 600));
    const canvas = await html2canvas(box, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#fff' });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const w = pdf.internal.pageSize.getWidth();
    const ph = (canvas.height * w) / canvas.width;
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, ph);
    pdf.save('Карточка — ' + o.name + (o.block ? ' бл.' + o.block : '') + '.pdf');
    showToast('PDF сохранён', 'success');
  } catch (e) {
    showToast('Ошибка PDF: ' + e.message, 'error');
  }
  document.body.removeChild(box);
}
