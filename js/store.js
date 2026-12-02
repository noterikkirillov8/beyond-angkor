// Persistent storage on this device.
// Small values (ticks, notes, statuses, expenses) live in localStorage.
// Journal photos live in IndexedDB, which can hold far more than localStorage.

const NS = 'beyond-angkor:';

function safe(fn, fallback) { try { return fn(); } catch { return fallback; } }

export const store = {
  get(key, fallback = null) {
    return safe(() => {
      const raw = localStorage.getItem(NS + key);
      return raw == null ? fallback : JSON.parse(raw);
    }, fallback);
  },
  set(key, value) {
    return safe(() => { localStorage.setItem(NS + key, JSON.stringify(value)); return true; }, false);
  },
  remove(key) { safe(() => localStorage.removeItem(NS + key)); },
  /** All keys under a prefix, for export. */
  dump(prefix = '') {
    return safe(() => {
      const out = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(NS + prefix)) out[k.slice(NS.length)] = JSON.parse(localStorage.getItem(k));
      }
      return out;
    }, {});
  },
};

// ---------- IndexedDB for photos ----------
const DB_NAME = 'beyond-angkor';
const STORE = 'photos';
let dbPromise = null;

function db() {
  if (!('indexedDB' in window)) return Promise.reject(new Error('no-idb'));
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const s = req.result.createObjectStore(STORE, { keyPath: 'id' });
        s.createIndex('day', 'day');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function tx(mode, fn) {
  return db().then((d) => new Promise((resolve, reject) => {
    const t = d.transaction(STORE, mode);
    const s = t.objectStore(STORE);
    const result = fn(s);
    t.oncomplete = () => resolve(result && 'result' in result ? result.result : result);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  }));
}

export const photos = {
  add(rec) { return tx('readwrite', (s) => s.put(rec)); },
  remove(id) { return tx('readwrite', (s) => s.delete(id)); },
  byDay(day) {
    return db().then((d) => new Promise((resolve, reject) => {
      const req = d.transaction(STORE).objectStore(STORE).index('day').getAll(day);
      req.onsuccess = () => resolve(req.result.sort((a, b) => a.created - b.created));
      req.onerror = () => reject(req.error);
    })).catch(() => []);
  },
  all() {
    return db().then((d) => new Promise((resolve, reject) => {
      const req = d.transaction(STORE).objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    })).catch(() => []);
  },
};

/** Downscale a picked image to keep storage small (longest side 1600 px, JPEG). */
export function downscale(file, max = 1600, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
    img.src = url;
  });
}

export function blobToDataURL(blob) {
  return new Promise((resolve) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.readAsDataURL(blob); });
}
export async function dataURLToBlob(url) { return (await fetch(url)).blob(); }
