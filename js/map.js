// ═══════════════════════════════════════
// R4S — Yandex Maps v3
// ═══════════════════════════════════════

let ymap = null;
let mapMarkers = [];
let mapLoaded = false;
let mapStyle = [];

async function loadMapStyle() {
  try {
    const res = await fetch('data/map-style.json');
    mapStyle = await res.json();
  } catch (e) {
    console.log('Map style not loaded, using default');
    mapStyle = [];
  }
}

function openMap() {
  $('mapView').classList.add('open');
  if (!mapLoaded) {
    showToast('Загрузка Яндекс.Карт...', 'info');
    const s = document.createElement('script');
    s.src = `https://api-maps.yandex.ru/v3/?apikey=${CONFIG.YANDEX_KEY}&lang=ru_RU`;
    s.onload = async () => {
      await ymaps3.ready;
      mapLoaded = true;
      await loadMapStyle();
      initMapV3();
    };
    s.onerror = () => showToast('Не удалось загрузить Яндекс.Карты', 'error');
    document.head.appendChild(s);
  }
}

function closeMap() {
  $('mapView').classList.remove('open');
}

async function initMapV3() {
  const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapControls } = ymaps3;
  const { YMapZoomControl } = await ymaps3.import('@yandex/ymaps3-controls@0.0.1');

  ymap = new YMap($('ymap'), {
    location: { center: CONFIG.MAP_CENTER, zoom: CONFIG.MAP_ZOOM }
  });

  const schemeLayer = new YMapDefaultSchemeLayer({
    customization: mapStyle.length > 0 ? mapStyle : undefined
  });
  ymap.addChild(schemeLayer);
  ymap.addChild(new YMapDefaultFeaturesLayer());

  const controls = new YMapControls({ position: 'right' });
  controls.addChild(new YMapZoomControl());
  ymap.addChild(controls);

  geocodeAndPlace();
}

async function geocodeAndPlace() {
  if (!ymap) return;
  const { YMapMarker } = ymaps3;

  // Group by unique address
  const addrs = {};
  Store.objects.forEach(o => {
    const key = o.name;
    if (!addrs[key]) addrs[key] = { name: key, grade: o.grade, status: o.status, count: 0, resp: o.resp };
    addrs[key].count++;
  });

  const queue = Object.values(addrs);
  showToast('Геокодирование ' + queue.length + ' адресов...', 'info');

  // Load cache
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem('r4s_geocache') || '{}'); } catch (e) {}

  let placed = 0;

  for (const b of queue) {
    let coords = cache[b.name];

    if (!coords) {
      try {
        const addr = 'Москва, ' + b.name;
        const url = `https://geocode-maps.yandex.ru/1.x/?apikey=${CONFIG.YANDEX_KEY}&format=json&geocode=${encodeURIComponent(addr)}&results=1`;
        const res = await fetch(url);
        const data = await res.json();
        const go = data.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
        if (go) {
          const pos = go.Point.pos.split(' ');
          coords = [parseFloat(pos[0]), parseFloat(pos[1])]; // [lng, lat]
          cache[b.name] = coords;
        }
        await new Promise(r => setTimeout(r, 180));
      } catch (e) {
        console.warn('Geocode fail:', b.name);
      }
    }

    if (!coords) continue;

    const sc = STATUS_COLORS[b.status] || '#94a3b8';
    const el = document.createElement('div');
    el.className = 'map-marker';
    el.innerHTML = `
      <div class="map-pin" style="background:${sc}">
        <svg style="transform:rotate(45deg)" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5">
          <rect x="4" y="2" width="16" height="20" rx="1"/>
          <line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/>
          <rect x="7" y="10" width="3" height="3"/><rect x="14" y="10" width="3" height="3"/>
        </svg>
      </div>
      <div class="map-label" style="border-left-color:${sc}">
        ${b.name} <span class="map-label-count">(${b.count})</span>
      </div>`;

    const marker = new YMapMarker({ coordinates: coords }, el);
    ymap.addChild(marker);
    mapMarkers.push(marker);
    placed++;
  }

  // Save cache
  try { localStorage.setItem('r4s_geocache', JSON.stringify(cache)); } catch (e) {}
  showToast('На карте: ' + placed + ' из ' + queue.length + ' объектов', 'success');
}
