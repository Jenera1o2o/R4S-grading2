// ═══════════════════════════════════════
// R4S — Utility Functions
// ═══════════════════════════════════════

function gradeBadge(grade) {
  const g = GRADES[grade] || GRADES.G6;
  return `<span class="grade-badge" style="background:${g.bg};color:${g.accent};border:1px solid ${g.color}44"><span class="grade-dot" style="background:${g.color}"></span>${g.label}</span>`;
}

function statusBadge(status) {
  const cls = status === 'Аренда' ? 'st-rent' : status === 'СМР' ? 'st-smr' : status === 'Заморожен' ? 'st-frozen' : 'st-empty';
  return `<span class="status-badge ${cls}">${status || '—'}</span>`;
}

function conditionBadge(val) {
  if (!val) return '<span class="cond-badge cond-none">—</span>';
  const l = val.toLowerCase();
  if (l.includes('без замечан') || l.includes('исправно') || l.includes('целый') || l.includes('целое') || l.includes('чисто') || l.includes('покрашен'))
    return `<span class="cond-badge cond-good">${val}</span>`;
  if (l.includes('удовлетв') || l.includes('небольш') || l.includes('частичн') || l.includes('незначит'))
    return `<span class="cond-badge cond-warn">${val}</span>`;
  if (l.includes('отсутств') || l.includes('неисправ') || l.includes('критич') || l.includes('аврийн') || l.includes('грязно') || l.includes('граффити') || l.includes('графити') || l.includes('поврежден') || l.includes('разрушен'))
    return `<span class="cond-badge cond-bad">${val}</span>`;
  return `<span class="cond-badge cond-neutral">${val}</span>`;
}

function drivePhotoUrl(link) {
  if (!link) return null;
  const match = link.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (!match) return null;
  return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w600`;
}

function progressBar(label, value, total, color) {
  const pct = total ? (value / total) * 100 : 0;
  return `<div class="progress-item">
    <div class="progress-header"><span>${label}</span><span class="progress-value">${value}</span></div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${color}"></div></div>
  </div>`;
}

function showToast(msg, type) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast show ' + (type || 'info');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 4000);
}

function $(id) { return document.getElementById(id); }
