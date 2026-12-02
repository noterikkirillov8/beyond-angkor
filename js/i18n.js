// Language handling. Content fields are either plain strings (same in both
// languages, e.g. place names) or objects { en: "...", ru: "..." }.
import { store } from './store.js';

const SUPPORTED = ['en', 'ru'];
let lang = store.get('lang') || (navigator.language || 'en').slice(0, 2);
if (!SUPPORTED.includes(lang)) lang = 'en';

const listeners = new Set();

export function getLang() { return lang; }
export function setLang(next) {
  if (!SUPPORTED.includes(next) || next === lang) return;
  lang = next;
  store.set('lang', lang);
  document.documentElement.lang = lang;
  listeners.forEach((fn) => fn(lang));
}
export function onLangChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

/** Pick the current language from a bilingual field. */
export function t(field) {
  if (field == null) return '';
  if (typeof field === 'string' || typeof field === 'number') return String(field);
  if (Array.isArray(field)) return field.map(t);
  return field[lang] ?? field.en ?? '';
}

/** Interface strings. */
const UI = {
  nav_home: { en: 'Trip', ru: 'Поездка' },
  nav_days: { en: 'Days', ru: 'Дни' },
  nav_places: { en: 'Places', ru: 'Места' },
  nav_food: { en: 'Food', ru: 'Еда' },
  nav_discover: { en: 'Discover', ru: 'Открытия' },
  nav_journal: { en: 'Journal', ru: 'Дневник' },
  nav_info: { en: 'Practical', ru: 'Полезное' },
  nav_game: { en: 'Erik’s game', ru: 'Игра Эрика' },
  skip: { en: 'Skip to content', ru: 'К содержанию' },

  countdown_until: { en: 'Until we land in Siem Reap', ru: 'До посадки в Сиемреапе' },
  days: { en: 'days', ru: 'дн.' },
  hours: { en: 'hours', ru: 'ч' },
  minutes: { en: 'min', ru: 'мин' },
  during_trip: { en: 'We are in Cambodia: day', ru: 'Мы в Камбодже: день' },
  after_trip: { en: 'Back home. The journal is waiting for you.', ru: 'Мы дома. Дневник ждёт.' },
  open_today: { en: 'Open today', ru: 'Открыть сегодняшний день' },
  today: { en: 'Today', ru: 'Сегодня' },

  family_title: { en: 'Who is travelling', ru: 'Кто едет' },
  hotel_title: { en: 'Where we stay', ru: 'Где живём' },
  overview_map: { en: 'The trip on one map', ru: 'Вся поездка на одной карте' },
  overview_map_note: { en: 'Tap a marker for directions.', ru: 'Нажмите на метку, чтобы проложить маршрут.' },
  six_days: { en: 'Six days', ru: 'Шесть дней' },
  prep_title: { en: 'Before we fly', ru: 'Перед вылетом' },
  prep_note: { en: 'Ticks are saved on this device. Add anything we forgot.', ru: 'Отметки сохраняются на этом устройстве. Добавляйте всё, что забыли.' },


  drive: { en: 'Drive', ru: 'Дорога' },
  walk: { en: 'Walk', ru: 'Пешком' },
  boat: { en: 'Boat', ru: 'Лодка' },
  min: { en: 'min', ru: 'мин' },
  directions: { en: 'Directions', ru: 'Маршрут' },
  website: { en: 'Website', ru: 'Сайт' },
  call: { en: 'Call', ru: 'Позвонить' },
  menu: { en: 'Menu', ru: 'Меню' },
  for_erik: { en: 'For Erik', ru: 'Для Эрика' },
  look_for: { en: 'What to look for', ru: 'На что посмотреть' },
  legend: { en: 'The story people tell', ru: 'Что рассказывают' },
  fact: { en: 'What historians know', ru: 'Что знают историки' },
  built: { en: 'Built', ru: 'Построен' },
  builder: { en: 'Commissioned by', ru: 'Заказчик' },
  purpose: { en: 'Original purpose', ru: 'Назначение' },
  religion: { en: 'Dedicated to', ru: 'Посвящение' },
  architecture: { en: 'Architecture worth noticing', ru: 'Архитектура: на что обратить внимание' },
  fascinating: { en: 'Things that surprised us', ru: 'Удивительное' },
  history: { en: 'Background', ru: 'История' },
  read_more: { en: 'Read the full dossier', ru: 'Читать досье полностью' },
  sources: { en: 'Sources', ru: 'Источники' },
  checklist_day: { en: 'Today’s checklist', ru: 'Чек-лист дня' },
  add_item: { en: 'Add', ru: 'Добавить' },
  add_placeholder: { en: 'Add an item', ru: 'Новый пункт' },
  remove: { en: 'Remove', ru: 'Удалить' },
  done_of: { en: 'done', ru: 'готово' },
  of: { en: 'of', ru: 'из' },
  dinner: { en: 'Dinner', ru: 'Ужин' },
  day: { en: 'Day', ru: 'День' },
  prev_day: { en: 'Previous day', ru: 'Предыдущий день' },
  next_day: { en: 'Next day', ru: 'Следующий день' },
  day_map: { en: 'Today’s route', ru: 'Маршрут дня' },
  read_time: { en: 'min read', ru: 'мин чтения' },
  back_discover: { en: 'All stories', ru: 'Все истории' },
  next_story: { en: 'Next story', ru: 'Следующая история' },

  choose_option: { en: 'Choose this route', ru: 'Выбрать этот маршрут' },
  chosen: { en: 'Our choice', ru: 'Наш выбор' },
  options_note: { en: 'Not decided yet. Compare the three routes, pick one, and keep notes below. Your choice is saved on this device.', ru: 'Пока не решили. Сравните три маршрута, выберите один и запишите мысли ниже. Выбор сохранится на этом устройстве.' },
  our_notes: { en: 'Our notes on this day', ru: 'Наши заметки об этом дне' },
  saved: { en: 'Saved', ru: 'Сохранено' },

  expenses_title: { en: 'Trip budget', ru: 'Бюджет поездки' },
  expenses_note: { en: 'Planned ranges in US dollars for the whole family. Enter what we actually paid; totals update as you type.', ru: 'Плановые суммы в долларах США на всю семью. Вносите фактические траты, итоги пересчитываются сразу.' },
  item: { en: 'Item', ru: 'Статья' },
  estimated: { en: 'Planned', ru: 'План' },
  actual: { en: 'Actual', ru: 'Факт' },
  total: { en: 'Total', ru: 'Итого' },
  add_expense: { en: 'Add expense', ru: 'Добавить расход' },
  expense_name: { en: 'What was it?', ru: 'На что?' },

  addresses_title: { en: 'Addresses and contacts', ru: 'Адреса и контакты' },
  addresses_note: { en: 'Details marked “check” have not been confirmed against an official source yet.', ru: 'Данные с пометкой «проверить» пока не сверены с официальным источником.' },
  essentials: { en: 'Essentials', ru: 'Главное' },
  emergency: { en: 'Emergency numbers', ru: 'Экстренные номера' },

  journal_title: { en: 'Family journal', ru: 'Семейный дневник' },
  journal_lede: { en: 'Notes and photos stay on this phone. Export a backup before clearing the browser or switching devices.', ru: 'Заметки и фото хранятся на этом телефоне. Перед очисткой браузера или сменой устройства сделайте резервную копию.' },
  add_photos: { en: 'Add photos', ru: 'Добавить фото' },
  export: { en: 'Export backup', ru: 'Сохранить копию' },
  import: { en: 'Import backup', ru: 'Загрузить копию' },
  journal_placeholder: { en: 'What did we see, taste, argue about, laugh at?', ru: 'Что видели, что пробовали, о чём спорили, над чем смеялись?' },
  photo_storage_fail: { en: 'This browser would not store the photo. Try a smaller image or free up space.', ru: 'Браузер не смог сохранить фото. Попробуйте фото поменьше или освободите место.' },
  imported: { en: 'Backup imported.', ru: 'Копия загружена.' },
  import_fail: { en: 'That file is not a journal backup from this site.', ru: 'Этот файл не похож на копию дневника с этого сайта.' },
  close: { en: 'Close', ru: 'Закрыть' },

  offline: { en: 'Offline — showing saved pages', ru: 'Нет сети — показываем сохранённое' },
  map_offline: { en: 'The map needs a connection the first time. Here are the places as a list:', ru: 'Карте нужен интернет при первом открытии. Вот места списком:' },
  photo_placeholder: { en: 'Photo placeholder', ru: 'Место для фото' },
  photo_by: { en: 'Photo', ru: 'Фото' },
  notfound: { en: 'This page does not exist. Go back to the trip overview.', ru: 'Такой страницы нет. Вернитесь к обзору поездки.' },
};

export function ui(key) { return t(UI[key]) || key; }
