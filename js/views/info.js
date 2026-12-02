// Practical: essentials, budget (planned vs actual), addresses, emergency numbers.
import { essentials, emergency, directory } from '../../data/info.js';
import { expenses } from '../../data/expenses.js';
import { places } from '../../data/places.js';
import { t, ui } from '../i18n.js';
import { esc, mapsLink } from '../util.js';
import { store } from '../store.js';
import { footer } from './footer.js';

const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

function budgetState() { return store.get('budget', { actual: {}, added: [] }); }

function budgetTable() {
  const s = budgetState();
  const rows = [...expenses.map((e) => ({ ...e, name: t(e.item), note: t(e.note) })), ...s.added.map((a) => ({ id: a.id, name: esc(a.name), custom: true }))];
  let lo = 0, hi = 0, act = 0;
  rows.forEach((r) => { if (r.est) { lo += r.est[0]; hi += r.est[1]; } act += +s.actual[r.id] || 0; });
  return `<div class="table-wrap"><table class="money">
    <thead><tr><th>${ui('item')}</th><th class="num">${ui('estimated')}</th><th class="num">${ui('actual')}</th></tr></thead>
    <tbody>${rows.map((r) => `<tr>
      <td>${r.name}${r.note ? `<span class="note">${r.note}</span>` : ''}${r.custom ? ` <button type="button" class="del btn ghost small" style="padding:.1rem .5rem" data-del-exp="${r.id}" aria-label="${ui('remove')}">×</button>` : ''}</td>
      <td class="num est">${r.est ? (r.est[0] === r.est[1] ? money(r.est[0]) : `${money(r.est[0])}–${money(r.est[1])}`) : '—'}</td>
      <td class="num"><label class="visually-hidden" for="act-${r.id}">${ui('actual')}: ${r.name}</label><input inputmode="decimal" id="act-${r.id}" data-act="${r.id}" value="${esc(s.actual[r.id] ?? '')}" placeholder="0"></td>
    </tr>`).join('')}</tbody>
    <tfoot><tr><td>${ui('total')}</td><td class="num est">${money(lo)}–${money(hi)}</td><td class="num" id="act-total">${money(act)}</td></tr></tfoot>
  </table></div>
  <form class="add-row" data-add-exp><input name="name" maxlength="80" placeholder="${ui('expense_name')}" aria-label="${ui('expense_name')}"><button class="btn small" type="submit">${ui('add_expense')}</button></form>`;
}

export function render() {
  return `<section class="section"><div class="wrap">
    <p class="kicker">${t({ en: 'Keep this page handy', ru: 'Держите эту страницу под рукой' })}</p>
    <h1>${t({ en: 'Practical', ru: 'Полезное' })}</h1>
    <h2 style="margin-top:2rem">${ui('essentials')}</h2>
    <div class="dir">${essentials.map((e) => `<article>
      <h4>${t(e.title)}</h4>
      ${t(e.text).map((p) => `<p>${p}</p>`).join('')}
      ${e.links ? `<p class="links">${e.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${t(l.label)}</a>`).join('')}</p>` : ''}
    </article>`).join('')}</div>
  </div></section>

  <section class="section" id="budget"><div class="wrap">
    <h2>${ui('expenses_title')}</h2>
    <p class="muted col">${ui('expenses_note')}</p>
    <div id="budget-box">${budgetTable()}</div>
  </div></section>

  <section class="section" id="addresses"><div class="wrap">
    <h2>${ui('addresses_title')}</h2>
    <p class="muted col">${ui('addresses_note')}</p>
    <div class="dir">${directory.map((id) => places[id]).filter(Boolean).map((p) => `<article>
      <h4>${esc(p.name)}</h4>
      ${p.address ? `<p>${esc(p.address)}</p>` : ''}
      ${p.hours ? `<p class="small muted">${t(p.hours)}</p>` : ''}
      <p class="links"><a href="${mapsLink(p)}" target="_blank" rel="noopener">${ui('directions')}</a>${p.phone ? `<a href="tel:${p.phone.replace(/[^\d+]/g, '')}">${esc(p.phone)}</a>` : ''}${p.web ? `<a href="${p.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}</p>
    </article>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <h2>${ui('emergency')}</h2>
    <dl class="kv" style="font-size:1.05rem">${emergency.map((e) => `<dt>${t(e.label)}</dt><dd><a href="tel:${e.number}">${e.number}</a>${e.note ? ` <span class="muted small">${t(e.note)}</span>` : ''}</dd>`).join('')}</dl>
  </div></section>
  ${footer()}`;
}

export function mount(root) {
  const box = root.querySelector('#budget-box');
  const redraw = () => { box.innerHTML = budgetTable(); };
  root.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-act]');
    if (!inp) return;
    const s = budgetState();
    const v = inp.value.replace(',', '.').replace(/[^\d.]/g, '');
    if (v) s.actual[inp.dataset.act] = v; else delete s.actual[inp.dataset.act];
    store.set('budget', s);
    let total = 0; Object.values(s.actual).forEach((x) => { total += +x || 0; });
    root.querySelector('#act-total').textContent = money(total);
  });
  root.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-add-exp]');
    if (!f) return;
    e.preventDefault();
    const name = f.name.value.trim();
    if (!name) return;
    const s = budgetState();
    s.added.push({ id: 'x' + Date.now().toString(36), name });
    store.set('budget', s);
    redraw();
  });
  root.addEventListener('click', (e) => {
    const d = e.target.closest('[data-del-exp]');
    if (!d) return;
    const s = budgetState();
    s.added = s.added.filter((a) => a.id !== d.dataset.delExp);
    delete s.actual[d.dataset.delExp];
    store.set('budget', s);
    redraw();
  });
}
