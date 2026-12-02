// Family journal: a note and photos for each day, stored on this device.
// Notes -> localStorage (journal:<n>), photos -> IndexedDB. Export/import as one JSON file.
import { days } from '../../data/trip.js';
import { t, ui } from '../i18n.js';
import { esc, fmtDate } from '../util.js';
import { store, photos, downscale, blobToDataURL, dataURLToBlob } from '../store.js';
import { bus } from '../game/registry.js';
import { footer } from './footer.js';

const urls = [];

export function render() {
  return `<section class="section"><div class="wrap">
    <p class="kicker">${t({ en: 'Ksenia, Stas and Erik', ru: 'Ксения, Стас и Эрик' })}</p>
    <h1>${ui('journal_title')}</h1>
    <p class="lede col">${ui('journal_lede')}</p>
    <div class="option-actions">
      <button type="button" class="btn ghost small" data-export>${ui('export')}</button>
      <label class="btn ghost small file-btn">${ui('import')}<input type="file" accept="application/json" data-import></label>
      <span class="ui small muted" id="journal-msg" role="status"></span>
    </div>
    ${days.map((d) => `<article class="journal-day" id="j${d.n}">
      <p class="kicker">${ui('day')} ${d.n}, ${fmtDate(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h3>${t(d.title)}</h3>
      <label class="visually-hidden" for="jn${d.n}">${ui('journal_title')} — ${ui('day')} ${d.n}</label>
      <textarea class="note-field" id="jn${d.n}" data-day="${d.n}" placeholder="${ui('journal_placeholder')}">${esc(store.get('journal:' + d.n, ''))}</textarea>
      <div class="option-actions" style="margin-top:.5rem">
        <label class="btn small file-btn">${ui('add_photos')}<input type="file" accept="image/*" multiple data-photos="${d.n}"></label>
        <span class="saved" data-saved="${d.n}">${ui('saved')}</span>
      </div>
      <div class="photos" data-gallery="${d.n}"></div>
    </article>`).join('')}
  </div></section>${footer()}`;
}

async function loadGallery(root, n) {
  const el = root.querySelector(`[data-gallery="${n}"]`);
  if (!el) return;
  const list = await photos.byDay(n);
  el.innerHTML = list.map((p) => {
    const u = URL.createObjectURL(p.blob); urls.push(u);
    return `<figure><img src="${u}" alt="${t({ en: 'Journal photo', ru: 'Фото из дневника' })}" data-full="${u}"><button type="button" data-del-photo="${p.id}" data-day="${n}" aria-label="${ui('remove')}">×</button></figure>`;
  }).join('');
}

function msg(root, text) { const m = root.querySelector('#journal-msg'); if (m) m.textContent = text; }

export async function mount(root) {
  days.forEach((d) => loadGallery(root, d.n));
  const timers = {};
  root.addEventListener('input', (e) => {
    const ta = e.target.closest('textarea[data-day]');
    if (!ta) return;
    clearTimeout(timers[ta.dataset.day]);
    timers[ta.dataset.day] = setTimeout(() => {
      store.set('journal:' + ta.dataset.day, ta.value);
      const s = root.querySelector(`[data-saved="${ta.dataset.day}"]`);
      s.classList.add('show'); setTimeout(() => s.classList.remove('show'), 1200);
    }, 400);
  });
  root.addEventListener('change', async (e) => {
    const inp = e.target.closest('input[data-photos]');
    if (inp) {
      const n = +inp.dataset.photos;
      for (const f of inp.files) {
        try {
          const blob = await downscale(f);
          await photos.add({ id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), day: n, created: Date.now(), blob });
          bus.dispatchEvent(new CustomEvent('journal:photo', { detail: { day: n } }));
        } catch { msg(root, ui('photo_storage_fail')); }
      }
      inp.value = '';
      loadGallery(root, n);
    }
    const imp = e.target.closest('input[data-import]');
    if (imp && imp.files[0]) {
      try {
        const data = JSON.parse(await imp.files[0].text());
        if (data.app !== 'beyond-angkor') throw new Error('bad');
        Object.entries(data.store || {}).forEach(([k, v]) => store.set(k, v));
        for (const p of data.photos || []) await photos.add({ id: p.id, day: p.day, created: p.created, blob: await dataURLToBlob(p.data) });
        msg(root, ui('imported'));
        window.dispatchEvent(new Event('app:rerender'));
      } catch { msg(root, ui('import_fail')); }
    }
  });
  root.addEventListener('click', async (e) => {
    const del = e.target.closest('[data-del-photo]');
    if (del) { await photos.remove(del.dataset.delPhoto); loadGallery(root, +del.dataset.day); return; }
    const img = e.target.closest('img[data-full]');
    if (img) {
      const box = document.createElement('div');
      box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', t({ en: 'Photo', ru: 'Фото' }));
      box.innerHTML = `<img src="${img.dataset.full}" alt=""><button type="button" class="btn small">${ui('close')}</button>`;
      const close = () => { box.remove(); document.removeEventListener('keydown', onKey); };
      const onKey = (ev) => { if (ev.key === 'Escape') close(); };
      box.addEventListener('click', close); document.addEventListener('keydown', onKey);
      document.body.appendChild(box); box.querySelector('button').focus();
      return;
    }
    if (e.target.closest('[data-export]')) {
      const all = await photos.all();
      const data = {
        app: 'beyond-angkor', version: 1, exported: new Date().toISOString(),
        store: store.dump(),
        photos: await Promise.all(all.map(async (p) => ({ id: p.id, day: p.day, created: p.created, data: await blobToDataURL(p.blob) }))),
      };
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
      a.download = `beyond-angkor-journal-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
    }
  });
}

export function unmount() { urls.splice(0).forEach((u) => URL.revokeObjectURL(u)); }
