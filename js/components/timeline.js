// Interactive timeline: a scrollable row of dates; the selected one opens below.
import { t } from '../i18n.js';
import { timeline as events } from '../../data/timeline.js';

export function timelineBlock(id = 'khmer') {
  const list = events[id];
  return `<div class="timeline" data-timeline="${id}">
    <div class="tl-track" role="tablist" aria-label="${t({ en: 'Timeline', ru: 'Хронология' })}">
      ${list.map((e, i) => `<button type="button" role="tab" id="tl-${id}-${i}" aria-selected="${i === 0}" aria-controls="tl-${id}-panel" data-i="${i}"><b>${t(e.year)}</b><span>${t(e.short)}</span></button>`).join('')}
    </div>
    <div class="tl-panel" id="tl-${id}-panel" role="tabpanel" aria-live="polite">${panel(list[0])}</div>
    <div class="tl-nav"><button type="button" class="btn ghost small" data-step="-1">${t({ en: 'Earlier', ru: 'Раньше' })}</button><button type="button" class="btn ghost small" data-step="1">${t({ en: 'Later', ru: 'Позже' })}</button></div>
  </div>`;
}

function panel(e) {
  return `<span class="era">${t(e.year)}${e.era ? ' — ' + t(e.era) : ''}</span><h4>${t(e.title)}</h4><p>${t(e.text)}</p>`;
}

export function bindTimelines(root) {
  root.querySelectorAll('[data-timeline]').forEach((box) => {
    const list = events[box.dataset.timeline];
    let cur = 0;
    const select = (i) => {
      cur = Math.max(0, Math.min(list.length - 1, i));
      box.querySelectorAll('.tl-track button').forEach((b, j) => b.setAttribute('aria-selected', String(j === cur)));
      box.querySelector('.tl-panel').innerHTML = panel(list[cur]);
      box.querySelectorAll('.tl-track button')[cur].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('.tl-track button');
      if (b) return select(+b.dataset.i);
      const s = e.target.closest('[data-step]');
      if (s) select(cur + +s.dataset.step);
    });
    box.querySelector('.tl-track').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { select(cur + 1); box.querySelectorAll('.tl-track button')[cur].focus(); }
      if (e.key === 'ArrowLeft') { select(cur - 1); box.querySelectorAll('.tl-track button')[cur].focus(); }
    });
  });
}
