// All place guides in one map: { placeId: { name, simple, notice, erik, riddles, sources } }.
// Each group file was researched separately; every item cites its sources.
import { guide as templesA } from './guide-temples-a.js';
import { guide as templesB } from './guide-temples-b.js';
import { guide as province } from './guide-province.js';
import { guide as town } from './guide-town.js';

const o = (en, ru) => ({ en, ru });
const NAMES = {
  angkorwat: o('Angkor Wat', 'Ангкор-Ват'),
  taprohm: o('Ta Prohm', 'Та Пром'),
  angkorthom: o('Angkor Thom', 'Ангкор-Тхом'),
  bayon: o('Bayon', 'Байон'),
  banteaysrei: o('Banteay Srei', 'Бантеай Срей'),
  preahkhan: o('Preah Khan', 'Пре Кан'),
  neakpean: o('Neak Pean', 'Неак Пеан'),
  siemreap: o('Siem Reap, the town', 'Сиемреап, сам город'),
  kandal: o('Kandal Village', 'Kandal Village'),
  madeincambodia: o('Made in Cambodia Market', 'Рынок Made in Cambodia'),
  oldmarket: o('Old Market (Psar Chas)', 'Старый рынок (Псар Чах)'),
  treeline: o('Treeline Urban Resort', 'Treeline Urban Resort'),
  raffles: o('Raffles Grand Hotel d’Angkor', 'Raffles Grand Hotel d’Angkor'),
  fcc: o('FCC Angkor', 'FCC Angkor'),
  theam: o('Theam’s House', 'Theam’s House'),
  apopo: o('APOPO Visitor Center', 'Центр APOPO'),
  museum: o('Angkor National Museum', 'Национальный музей Ангкора'),
  kulenlingas: o('River of a Thousand Lingas', 'Река тысячи линг'),
  preahangthom: o('Preah Ang Thom', 'Пре Анг Тхом'),
  kulenwaterfall: o('Phnom Kulen waterfall', 'Водопад Пном Кулена'),
  bengmealea: o('Beng Mealea', 'Бенг Мелеа'),
  countryside: o('Villages, rice and palm sugar', 'Деревни, рис и пальмовый сахар'),
  kampongphluk: o('Kampong Phluk and the Tonle Sap', 'Кампонг Плук и Тонлесап'),
  lidarlab: o('Mahendraparvata and the laser scan', 'Махендрапарвата и лазерная съёмка'),
};

export const guides = Object.fromEntries(
  Object.entries({ ...templesA, ...templesB, ...province, ...town })
    .map(([id, g]) => [id, { ...g, name: NAMES[id] || g.name }]),
);
