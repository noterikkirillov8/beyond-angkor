// Small rendering helpers. Content is our own data; anything typed by the
// family (notes, checklist items, expense names) always goes through esc().
import { t, ui, getLang } from './i18n.js';
import { photoData } from '../data/photos.js';

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Tagged template: joins arrays, skips null/false. Values are NOT escaped
 *  automatically, so wrap untrusted input with esc(). */
export function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < vals.length) {
      const v = vals[i];
      if (v != null && v !== false) out += Array.isArray(v) ? v.join('') : v;
    }
  });
  return out;
}

export const icon = {
  chev: '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  car: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 11l1.6-4.2A2 2 0 017.5 5.5h5a2 2 0 011.9 1.3L16 11m-12 0h12v4H4zm1 4v1.5m10-1.5v1.5M6.5 13h.01M13.5 13h.01" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  walk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10.5 3.5a1.3 1.3 0 110 .01M9 8l-2 3m2-3l3 1 1 3m-4-4l-1 5-2 4m3-4l2 2 1 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  boat: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13h14l-2 3H5zM10 4v9m0-9l4 6h-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  trip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.5 5h-5zM8.5 9h7l1 4h-9zM6 14h12l1.2 4.5H4.8zM3 19.5h18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  days: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 10h16M9 3v4m6-4v4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
  discover: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h5.5a2 2 0 012 2V20a1.8 1.8 0 00-1.8-1.8H5zM19 4.5h-5.5a2 2 0 00-1 .3M19 4.5v13.7h-5.7A1.8 1.8 0 0012.5 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  places: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5h16a8 8 0 01-16 0zM9 19.5h6M8.5 8.5c0-1.6 1.2-1.6 1.2-3.2M12.5 8.5c0-1.6 1.2-1.6 1.2-3.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  journal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h11a1 1 0 011 1v15a1 1 0 01-1 1H6zM6 3.5v17M9.5 8h5M9.5 11h5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

/** Responsive photo from data/photos.js, or a clearly labelled placeholder. */
export function photo(id, { cls = '', alt, sizes = '100vw', eager = false } = {}) {
  const p = photoData[id];
  if (!p) return `<div class="ph-inline"><span>${ui('photo_placeholder')}${alt ? ': ' + esc(alt) : ''}</span></div>`;
  const a = esc(alt || t(p.caption) || '');
  return `<img class="${cls}" src="${p.thumb800}" srcset="${p.thumb800} 960w, ${p.thumb1600} 1920w" sizes="${sizes}" alt="${a}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer">`;
}

export function credit(id) {
  const p = photoData[id];
  if (!p) return '';
  return `${ui('photo_by')}: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.artist)}</a>, <a href="${p.licenseUrl || p.page}" target="_blank" rel="noopener">${esc(p.license)}</a>`;
}

export function heroMedia(id, alt) {
  const p = photoData[id];
  if (!p) return `<div class="ph"><span>${ui('photo_placeholder')}${alt ? ': ' + esc(alt) : ''}</span></div>`;
  return `<div class="hero-media">${photo(id, { alt, eager: true })}</div>`;
}

export function figure(id, { bleed = false, caption } = {}) {
  const cap = caption ? t(caption) : (photoData[id] ? t(photoData[id].caption) : '');
  return html`<figure class="figure ${bleed ? 'bleed' : ''}">${photo(id, { alt: cap, sizes: '(min-width: 900px) 68rem, 100vw' })}<figcaption>${esc(cap)}${photoData[id] ? ` <span class="credit">${credit(id)}</span>` : ''}</figcaption></figure>`;
}

export function paras(list) {
  return (t(list) || []).map((p) => `<p>${p}</p>`).join('');
}

export function fmtDate(iso, opts) {
  const d = new Date(iso + 'T12:00:00+07:00');
  return d.toLocaleDateString(getLang() === 'ru' ? 'ru-RU' : 'en-GB', { timeZone: 'Asia/Phnom_Penh', ...opts });
}

export function mapsLink(place) {
  if (place.gmaps) return place.gmaps;
  if (!place.coords) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' Siem Reap')}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${place.coords[0]},${place.coords[1]}`;
}

/** Current trip day (1..6) in Cambodia time, or 0 before / 7 after. */
export function tripDayNow(days) {
  const now = new Date();
  const todayKH = new Date(now.getTime() + (7 * 60 + now.getTimezoneOffset()) * 60000).toISOString().slice(0, 10);
  const idx = days.findIndex((d) => d.date === todayKH);
  if (idx >= 0) return idx + 1;
  return todayKH < days[0].date ? 0 : 7;
}
