// Personalisable checklist: default items from data + family-added items.
// State key: checklist:<listId> = { done: {itemId: true}, added: [{id, text}], removed: {itemId: true} }
import { store } from '../store.js';
import { t, ui } from '../i18n.js';
import { esc } from '../util.js';
import { bus } from '../game/registry.js';

function state(listId) { return store.get('checklist:' + listId, { done: {}, added: [], removed: {} }); }

export function checklist(listId, items) {
  const s = state(listId);
  const all = [
    ...items.filter((i) => !s.removed[i.id]).map((i) => ({ id: i.id, text: t(i.text), hint: t(i.hint) })),
    ...s.added.map((a) => ({ id: a.id, text: esc(a.text), custom: true })),
  ];
  const done = all.filter((i) => s.done[i.id]).length;
  return `<div class="cl" data-list="${listId}">
    <div class="progress" aria-hidden="true"><span style="width:${all.length ? (done / all.length) * 100 : 0}%"></span></div>
    <p class="progress-label">${done} ${ui('of')} ${all.length} ${ui('done_of')}</p>
    <ul class="checklist">${all.map((i) => `
      <li class="${s.done[i.id] ? 'done' : ''}">
        <input type="checkbox" id="cl-${listId}-${i.id}" data-item="${i.id}" ${s.done[i.id] ? 'checked' : ''}>
        <label for="cl-${listId}-${i.id}">${i.text}${i.hint ? `<span class="hint">${i.hint}</span>` : ''}</label>
        <button type="button" class="del" data-del="${i.id}" data-custom="${i.custom ? 1 : 0}" aria-label="${ui('remove')}: ${i.text}">×</button>
      </li>`).join('')}
    </ul>
    <form class="add-row" data-add>
      <input type="text" name="text" placeholder="${ui('add_placeholder')}" aria-label="${ui('add_placeholder')}" maxlength="140" autocomplete="off">
      <button class="btn small" type="submit">${ui('add_item')}</button>
    </form>
  </div>`;
}

export function bindChecklists(root, itemsByList) {
  const rerender = (el) => {
    const id = el.dataset.list;
    el.outerHTML = checklist(id, itemsByList[id] || []);
  };
  root.addEventListener('change', (e) => {
    const box = e.target.closest('.cl input[type="checkbox"]');
    if (!box) return;
    const el = box.closest('.cl');
    const s = state(el.dataset.list);
    if (box.checked) s.done[box.dataset.item] = true; else delete s.done[box.dataset.item];
    store.set('checklist:' + el.dataset.list, s);
    bus.dispatchEvent(new CustomEvent('checklist:toggle', { detail: { list: el.dataset.list, item: box.dataset.item, done: box.checked } }));
    rerender(el);
  });
  root.addEventListener('click', (e) => {
    const del = e.target.closest('.cl [data-del]');
    if (!del) return;
    const el = del.closest('.cl');
    const s = state(el.dataset.list);
    if (del.dataset.custom === '1') s.added = s.added.filter((a) => a.id !== del.dataset.del);
    else s.removed[del.dataset.del] = true;
    delete s.done[del.dataset.del];
    store.set('checklist:' + el.dataset.list, s);
    rerender(el);
  });
  root.addEventListener('submit', (e) => {
    const form = e.target.closest('.cl [data-add]');
    if (!form) return;
    e.preventDefault();
    const text = form.text.value.trim();
    if (!text) return;
    const el = form.closest('.cl');
    const s = state(el.dataset.list);
    s.added.push({ id: 'u' + Date.now().toString(36), text });
    store.set('checklist:' + el.dataset.list, s);
    const listId = el.dataset.list;
    rerender(el);
    root.querySelector(`.cl[data-list="${listId}"] input[name="text"]`)?.focus();
  });
}
