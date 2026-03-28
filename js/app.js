// ═══════════════════════════════════════
// R4S — Main Application Controller
// ═══════════════════════════════════════

let currentTab = 'dash';

const TAB_TITLES = {
  dash: 'Дашборд объектов <span class="brand-red">R4S</span>',
  obj: 'Реестр объектов',
  cards: 'Карточки объектов',
  state: 'Состояние объектов',
  maint: 'Обслуживание'
};

function navigateTo(tab) {
  currentTab = tab;

  // Hide all tabs, show selected
  document.querySelectorAll('.tab-page').forEach(el => el.style.display = 'none');
  const target = $('tab-' + tab);
  if (target) {
    target.style.display = 'block';
    target.classList.add('page-enter');
    setTimeout(() => target.classList.remove('page-enter'), 400);
  }

  // Update nav
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navBtn = document.querySelector(`.nav-item[data-tab="${tab}"]`);
  if (navBtn) navBtn.classList.add('active');

  // Update page title
  $('pageTitle').innerHTML = TAB_TITLES[tab] || '';

  // Render content
  renderCurrentTab();
}

function renderCurrentTab() {
  switch (currentTab) {
    case 'dash': renderDashboard(); break;
    case 'obj': renderObjects(); break;
    case 'cards': renderCards(); break;
    case 'state': renderState(); break;
    case 'maint': renderMaintenance(); break;
  }
}

function renderAll() {
  renderDashboard();
  renderObjects();
  renderCards();
  renderState();
  renderMaintenance();
}

async function refreshData() {
  const btn = $('btnRefresh');
  btn.classList.add('spinning');
  $('dataStatus').textContent = 'Загрузка...';

  const result = await loadAllData();
  btn.classList.remove('spinning');

  if (result.success) {
    const now = new Date();
    $('dataStatus').textContent = now.toLocaleTimeString('ru-RU') + ' · ' + result.count + ' объектов';
    showToast('Загружено: ' + Store.objects.length + ' объектов, ' + Store.cards.length + ' карточек, ' + Store.state.length + ' осмотров', 'success');
    renderAll();
  } else {
    $('dataStatus').textContent = 'Ошибка';
    showToast('Ошибка загрузки: ' + result.error, 'error');
  }

  $('loader').classList.add('hidden');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Setup navigation clicks
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.tab));
  });

  // Close modal on overlay click
  $('detailModal').addEventListener('click', (e) => {
    if (e.target === $('detailModal')) closeDetail();
  });

  // Load data
  refreshData();
});
