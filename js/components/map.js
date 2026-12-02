// Interactive map (Leaflet + OpenStreetMap tiles), loaded only when a map is on screen.
// If Leaflet cannot load (offline on first visit), a plain list with
// Google Maps links is shown instead.
import { places } from '../../data/places.js';
import { t, ui } from '../i18n.js';
import { esc, mapsLink } from '../util.js';

const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
let loading = null;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = LEAFLET_CSS; css.crossOrigin = '';
      document.head.appendChild(css);
      const s = document.createElement('script');
      s.src = LEAFLET_JS; s.crossOrigin = ''; s.async = true;
      s.onload = () => resolve(window.L);
      s.onerror = () => { loading = null; reject(new Error('leaflet')); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

const KIND_CLASS = { temple: 'temple', food: 'food', stay: 'stay', nature: 'nature', sight: 'sight', travel: 'travel' };

export function mapBlock(id, placeIds, { numbered = false } = {}) {
  const kinds = [...new Set(placeIds.map((p) => places[p]?.kind).filter(Boolean))];
  return `<div class="map" id="map-${id}" data-places="${placeIds.join(',')}" data-numbered="${numbered ? 1 : 0}" role="region" aria-label="${ui('day_map')}"></div>
  <div class="map-legend">${kinds.map((k) => `<span><i class="pin-dot" style="background:var(--${{ temple: 'stone', food: 'gold', stay: 'jungle', nature: 'moss', sight: 'proposed', travel: 'ink-2' }[k]})"></i>${t(KIND_LABEL[k])}</span>`).join('')}</div>`;
}

const KIND_LABEL = {
  temple: { en: 'Temples and archaeology', ru: 'Храмы и археология' },
  food: { en: 'Restaurants', ru: 'Рестораны' },
  stay: { en: 'Hotel', ru: 'Отель' },
  nature: { en: 'Nature', ru: 'Природа' },
  sight: { en: 'Town, art and culture', ru: 'Город, искусство, культура' },
  travel: { en: 'Airport', ru: 'Аэропорт' },
};

function popup(p) {
  return `<b>${esc(p.name)}</b>${p.area ? esc(t(p.area)) + '<br>' : ''}<a href="${mapsLink(p)}" target="_blank" rel="noopener">${ui('directions')}</a>${p.web ? ` · <a href="${p.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}`;
}

function fallback(el, ids) {
  el.innerHTML = `<div class="map-fallback"><p>${ui('map_offline')}</p><ul>${ids.map((id) => places[id]).filter(Boolean).map((p) => `<li><a href="${mapsLink(p)}" target="_blank" rel="noopener">${esc(p.name)}</a></li>`).join('')}</ul></div>`;
  el.style.height = 'auto';
}

const live = new Map();

export async function mountMaps(root) {
  const els = [...root.querySelectorAll('.map[data-places]')];
  if (!els.length) return;
  // Wait until a map scrolls near the viewport before loading anything.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      build(en.target);
    });
  }, { rootMargin: '300px' });
  els.forEach((el) => io.observe(el));
}

async function build(el) {
  const ids = el.dataset.places.split(',').filter((id) => places[id]?.coords);
  let L;
  try { L = await loadLeaflet(); } catch { return fallback(el, ids); }
  if (!el.isConnected) return;
  const map = L.map(el, { scrollWheelZoom: false, tap: true, attributionControl: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  const pts = [];
  ids.forEach((id, i) => {
    const p = places[id];
    const label = el.dataset.numbered === '1' ? String(i + 1) : '';
    const iconEl = L.divIcon({ className: '', html: `<div class="pin ${KIND_CLASS[p.kind] || 'sight'}"><b>${label}</b></div>`, iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26] });
    L.marker(p.coords, { icon: iconEl, title: p.name, keyboard: true }).addTo(map).bindPopup(popup(p));
    pts.push(p.coords);
  });
  if (el.dataset.numbered === '1' && pts.length > 1) {
    L.polyline(pts, { color: '#A6873F', weight: 2, dashArray: '4 6', opacity: 0.9 }).addTo(map);
  }
  if (pts.length) map.fitBounds(pts, { padding: [30, 30], maxZoom: 14 });
  live.set(el.id, map);
}

export function unmountMaps() { live.forEach((m) => m.remove()); live.clear(); }
