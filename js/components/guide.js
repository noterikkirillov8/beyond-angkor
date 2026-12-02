// Place guides: history in simple words, what to look out for, and harder
// facts for Erik. Content lives in data/guide-*.js, merged in data/guides.js.
import { guides } from '../../data/guides.js';
import { t } from '../i18n.js';
import { esc } from '../util.js';

const L = (en, ru) => t({ en, ru });

export function hasGuide(id) { return !!guides[id]; }

// Source numbers point to the numbered list under each guide (plain text: the site uses hash routing).
function refs(src) {
  if (!src?.length) return '';
  return `<sup class="g-ref" title="${L('Sources', 'Источники')}: ${src.join(', ')}">${src.join(',')}</sup>`;
}

/**
 * One place's guide.
 * opts.title: heading shown above (for stops); opts.lead: show the place name.
 */
export function guideHTML(id, { title = '', uid = '', page = false } = {}) {
  const g = guides[id];
  if (!g) return '';
  const simple = t(g.simple) || [];
  return `<div class="guide" id="guide-${id}${uid}" data-guide="${id}">
    ${title ? `<h4 class="guide-title">${esc(title)}</h4>` : ''}
    <div class="guide-grid">
      <div class="guide-main">
        ${simple.length ? `<section class="guide-simple"><h5>${L('In simple words', 'Простыми словами')}</h5>${simple.map((p) => `<p>${p}</p>`).join('')}</section>` : ''}
        ${g.notice?.length ? `<section class="guide-notice"><h5>${L('What to look out for', 'На что обратить внимание')}</h5>
          <ul>${g.notice.map((n) => `<li><b>${t(n.title)}</b> ${t(n.text)}${refs(n.src)}</li>`).join('')}</ul></section>` : ''}
      </div>
      ${g.erik?.length ? `<aside class="guide-erik"><h5>${L('For Erik: harder facts', 'Эрику: факты посложнее')}</h5>
        <ul>${g.erik.map((f) => `<li>${t(f.text)}${refs(f.src)}</li>`).join('')}</ul>
        ${g.riddles?.length ? `<p class="guide-quiz">${L(`${g.riddles.length} questions from these facts appear as riddles in Erik’s shrine battle.`, `Вопросы по этим фактам (${g.riddles.length}) появляются загадками в битве святилищ.`)}</p>` : ''}
      </aside>` : ''}
    </div>
    ${page ? '' : `<p class="guide-page ui"><a href="#/places/${id}">${L('Open this place’s page', 'Открыть страницу места')}</a></p>`}
    ${g.sources?.length ? `<details class="guide-src"><summary>${L('Sources', 'Источники')}</summary><ol>${g.sources.map((s, i) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ol></details>` : ''}
  </div>`;
}

/** A collapsible guide for a stop inside an event or a route. */
export function guideDetails(ids, { label, uid = '' } = {}) {
  const list = ids.filter(hasGuide);
  if (!list.length) return '';
  return `<details class="guide-box"><summary>${label || L('Guide: history, what to look for, facts for Erik', 'Гид: история, на что смотреть, факты для Эрика')}</summary>
    ${list.map((id) => guideHTML(id, { uid, title: list.length > 1 ? t(guides[id].name || { en: id, ru: id }) : '' })).join('')}</details>`;
}

export function guideRiddles() {
  return Object.entries(guides).flatMap(([id, g]) => (g.riddles || []).map((r, i) => ({ ...r, id: `g-${id}-${i}`, place: id, hard: true })));
}
