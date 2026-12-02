// "The water city": a hand-drawn schematic of Greater Angkor, projected from
// approximate real coordinates. Reservoir outlines are simplified rectangles
// using published dimensions; the river and lake shore are schematic.
import { t } from '../i18n.js';

const B = { n: 13.72, s: 13.18, w: 103.74, e: 104.27 };
const W = 600, H = 620;
const X = (lng) => ((lng - B.w) / (B.e - B.w)) * W;
const Y = (lat) => ((B.n - lat) / (B.n - B.s)) * H;
const KM_LAT = 111.0, KM_LNG = 108.0; // km per degree at ~13.4°N
const rect = (lat, lng, wKm, hKm) => {
  const w = (wKm / KM_LNG) / (B.e - B.w) * W, h = (hKm / KM_LAT) / (B.n - B.s) * H;
  return { x: X(lng) - w / 2, y: Y(lat) - h / 2, w, h };
};

const water = [
  { id: 'westbaray', lat: 13.4407, lng: 103.7795, w: 8, h: 2.1, name: 'West Baray', info: { en: 'West Baray, 11th century: about 8 × 2.1 km, still holding water today. Whether it fed rice fields or mainly served ritual is still debated.', ru: 'Западный барай, XI век: около 8 × 2,1 км, вода в нём есть до сих пор. Питал ли он рисовые поля или служил прежде всего ритуалу — спорят до сих пор.' } },
  { id: 'eastbaray', lat: 13.4467, lng: 103.9203, w: 7.5, h: 1.8, name: 'East Baray', dry: true, info: { en: 'East Baray (Yasodharatataka), late 9th century. Dry now — the outline shows where its embankments still stand.', ru: 'Восточный барай (Ясодхарататака), конец IX века. Сейчас сухой — контур показывает, где стоят его валы.' } },
  { id: 'jayatataka', lat: 13.4625, lng: 103.8954, w: 3.5, h: 0.9, name: 'Jayatataka', dry: true, info: { en: 'Jayatataka, Jayavarman VII’s reservoir, with Neak Pean on an island at its centre.', ru: 'Джаятатака — водохранилище Джаявармана VII; в центре, на острове, Неак Пеан.' } },
];

const sites = [
  { id: 'angkorwat', lat: 13.4125, lng: 103.8670, name: 'Angkor Wat', big: true, info: { en: 'Angkor Wat, c. 1113–1150. Its moat is about 190 m wide.', ru: 'Ангкор-Ват, около 1113–1150 гг. Ширина рва — около 190 м.' } },
  { id: 'angkorthom', lat: 13.4412, lng: 103.8590, name: 'Angkor Thom', big: true, square: 3, info: { en: 'Angkor Thom, the walled city of Jayavarman VII, about 3 km on each side, with the Bayon at its centre.', ru: 'Ангкор-Тхом, город-крепость Джаявармана VII, около 3 км с каждой стороны; в центре — Байон.' } },
  { id: 'bakheng', lat: 13.4240, lng: 103.8560, name: 'Phnom Bakheng', info: { en: 'Phnom Bakheng, temple-mountain of Yasodharapura, the first city at Angkor proper (c. 900).', ru: 'Пном Бакхенг — храм-гора Ясодхарапуры, первой столицы собственно в Ангкоре (около 900 г.).' } },
  { id: 'taprohm', lat: 13.4350, lng: 103.8890, name: 'Ta Prohm', info: { en: 'Ta Prohm, 1186.', ru: 'Та Пром, 1186 г.' } },
  { id: 'preahkhan', lat: 13.4622, lng: 103.8715, name: 'Preah Khan', info: { en: 'Preah Khan, 1191, on the western shore of the Jayatataka.', ru: 'Пре Кан, 1191 г., на западном берегу Джаятатаки.' } },
  { id: 'roluos', lat: 13.3367, lng: 103.9741, name: 'Roluos (Hariharalaya)', info: { en: 'Roluos: Hariharalaya, an early royal centre of the 9th century, with the Bakong temple-mountain.', ru: 'Ролуос: Харихаралая, ранний царский центр IX века с храмом-горой Баконг.' } },
  { id: 'banteaysrei', lat: 13.5990, lng: 103.9628, name: 'Banteay Srei', info: { en: 'Banteay Srei, consecrated 967, about 25 km north-east of the main group.', ru: 'Бантеай Срей, освящён в 967 г., около 25 км к северо-востоку от главной группы храмов.' } },
  { id: 'kbalspean', lat: 13.6766, lng: 104.0181, name: 'Kbal Spean', info: { en: 'Kbal Spean, the best-known “River of a Thousand Lingas”, 11th century.', ru: 'Кбал Спеан — самая известная «Река тысячи лингамов», XI век.' } },
  { id: 'bengmealea', lat: 13.4766, lng: 104.2383, name: 'Beng Mealea', info: { en: 'Beng Mealea, early 12th century, about 40 km east of Angkor and largely unrestored.', ru: 'Бенг Мелеа, начало XII века, около 40 км к востоку от Ангкора, почти не реставрирован.' } },
  { id: 'siemreap', lat: 13.3633, lng: 103.8564, name: 'Siem Reap', town: true, info: { en: 'Siem Reap today: our base, with Treeline Urban Resort by the river.', ru: 'Сиемреап сегодня — наша база; отель Treeline Urban Resort у реки.' } },
];

export function watermapBlock() {
  const kulen = 'M 330 92 C 380 70, 470 72, 545 96 C 575 110, 570 150, 520 166 C 470 180, 390 178, 340 160 C 300 146, 296 108, 330 92 Z';
  const river = `M 395 168 C 370 220, 330 250, ${X(103.875)} ${Y(13.47)} S ${X(103.858)} ${Y(13.40)}, ${X(103.857)} ${Y(13.36)} S ${X(103.87)} ${Y(13.29)}, ${X(103.86)} ${Y(13.245)}`;
  const lake = `M 0 ${Y(13.245)} C 120 ${Y(13.25)}, 220 ${Y(13.235)}, 330 ${Y(13.245)} S 520 ${Y(13.225)}, 600 ${Y(13.235)} L 600 ${H} L 0 ${H} Z`;
  return `<figure class="watermap" data-watermap>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="wm-title wm-desc">
      <title id="wm-title">${t({ en: 'Greater Angkor: the water city', ru: 'Большой Ангкор: город воды' })}</title>
      <desc id="wm-desc">${t({ en: 'Schematic map showing the Kulen hills in the north, the Siem Reap river flowing south past the barays and temples of Angkor to the Tonle Sap lake.', ru: 'Схема: холмы Кулен на севере, река Сиемреап течёт на юг мимо бараев и храмов Ангкора к озеру Тонлесап.' })}</desc>
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="7" stroke="#8C7A5C" stroke-width="1" opacity=".45"/></pattern>
        <pattern id="dry" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".8" fill="#4F7A8A" opacity=".55"/></pattern>
      </defs>
      <path d="${lake}" fill="#BFD3D6" opacity=".85"/>
      <text class="lbl-water" x="${X(103.93)}" y="${Y(13.205)}" text-anchor="middle">${t({ en: 'Tonle Sap — the shore moves kilometres with the seasons', ru: 'Тонлесап — берег смещается на километры в зависимости от сезона' })}</text>
      <path d="${kulen}" fill="url(#hatch)" stroke="#8C7A5C" stroke-width="1" stroke-dasharray="3 3"/>
      <text class="lbl-big" x="450" y="128" text-anchor="middle">Phnom Kulen</text>
      <text class="lbl" x="450" y="145" text-anchor="middle">${t({ en: 'sandstone plateau · Mahendraparvata', ru: 'песчаниковое плато · Махендрапарвата' })}</text>
      <path d="${river}" fill="none" stroke="#4F7A8A" stroke-width="2" stroke-linecap="round"/>
      <text class="lbl-water" x="${X(103.83)}" y="${Y(13.30)}" transform="rotate(-80 ${X(103.83)} ${Y(13.30)})">Siem Reap river</text>
      ${water.map((w) => { const r = rect(w.lat, w.lng, w.w, w.h); return `<g class="site" tabindex="0" data-info="${encodeURIComponent(t(w.info))}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${w.dry ? 'url(#dry)' : '#9FC0C6'}" stroke="#4F7A8A" stroke-width="1"/><text class="lbl-water" x="${r.x + r.w / 2}" y="${r.y - 5}" text-anchor="middle">${w.name}</text></g>`; }).join('')}
      ${sites.map((s) => {
        const x = X(s.lng), y = Y(s.lat);
        const shape = s.square ? (() => { const r = rect(s.lat, s.lng, s.square, s.square); return `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#1E3A2F" stroke-width="1.3"/>`; })() : '';
        const dot = s.town ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#1E3A2F"/>` : `<circle cx="${x}" cy="${y}" r="${s.big ? 5.5 : 4}" fill="#B48E6B" stroke="#1E3A2F" stroke-width="1"/>`;
        const lx = s.id === 'bakheng' ? x - 8 : x + 8;
        const anchor = s.id === 'bakheng' ? 'end' : 'start';
        return `<g class="site" tabindex="0" data-info="${encodeURIComponent(t(s.info))}">${shape}${dot}<text class="${s.big || s.town ? 'lbl-big' : 'lbl'}" x="${lx}" y="${y + 4}" text-anchor="${anchor}">${s.name}</text></g>`;
      }).join('')}
      <g transform="translate(560 40)"><path d="M0 -16 L6 4 L0 0 L-6 4 Z" fill="#1E3A2F"/><text class="lbl" x="0" y="18" text-anchor="middle">N</text></g>
      <g transform="translate(24 ${Y(13.27)})"><line x1="0" y1="0" x2="${(10 / KM_LNG) / (B.e - B.w) * W}" y2="0" stroke="#221E19" stroke-width="2"/><text class="lbl" x="0" y="-6">10 km</text></g>
    </svg>
    <div class="watermap-info" aria-live="polite">${t({ en: 'Tap a temple or reservoir.', ru: 'Нажмите на храм или водохранилище.' })}</div>
    <figcaption>${t({ en: 'Schematic, drawn from approximate coordinates. Reservoirs are simplified to rectangles of their published size; the river course and lake shore are indicative only.', ru: 'Схема по приблизительным координатам. Водохранилища упрощены до прямоугольников опубликованного размера; русло реки и берег озера показаны условно.' })}</figcaption>
  </figure>`;
}

export function bindWatermaps(root) {
  root.querySelectorAll('[data-watermap]').forEach((fig) => {
    const out = fig.querySelector('.watermap-info');
    const show = (g) => { out.textContent = decodeURIComponent(g.dataset.info); };
    fig.addEventListener('click', (e) => { const g = e.target.closest('g.site'); if (g) show(g); });
    fig.addEventListener('focusin', (e) => { const g = e.target.closest('g.site'); if (g) show(g); });
  });
}
