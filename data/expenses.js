// Budget lines. `est` = [low, high] in USD for the whole family (planned
// range). Actual amounts are entered in the app.
export const expenses = [
  { id: 'hotel', item: { en: 'Treeline Urban Resort, 5 nights', ru: 'Treeline Urban Resort, 5 ночей' }, note: { en: 'Already booked: enter the amount paid', ru: 'Уже забронирован: впишите оплаченную сумму' } },
  { id: 'transfers', item: { en: 'Airport transfers (2)', ru: 'Трансферы из аэропорта и в аэропорт (2)' }, est: [50, 90], note: { en: 'Private car. The airport bus is $8 a person.', ru: 'Частная машина. Автобус из аэропорта — $8 с человека.' } },
  { id: 'passes', item: { en: 'Angkor Passes, 1 day × 3', ru: 'Angkor Pass, 1 день × 3' }, est: [111, 111], note: { en: 'Official price $37 each; Erik pays full price at 12. A 3-day pass ($62, valid 10 days) is an option if we want another temple morning.', ru: 'Официальная цена $37 за билет; Эрик в 12 лет платит полную цену. Если захочется ещё одно утро в храмах, есть билет на 3 дня ($62, действует 10 дней).' } },
  { id: 'd2car', item: { en: 'Day 2: private SUV and guide', ru: 'День 2: внедорожник и гид' }, est: [90, 150], note: { en: 'Ask the guide for a quote', ru: 'Запросите цену у гида' } },
  { id: 'd4car', item: { en: 'Day 4: car, driver and guide', ru: 'День 4: машина, водитель и гид' }, est: [100, 180], note: { en: 'Option B may need a 4×4', ru: 'Для варианта B может понадобиться внедорожник' } },
  { id: 'd4fees', item: { en: 'Day 4: entrance fees (Kulen and/or Beng Mealea)', ru: 'День 4: входные билеты (Кулен и/или Бенг Мелеа)' }, est: [30, 90], note: { en: 'Kulen $20 each (Options A and B, children included); Beng Mealea about $10 each', ru: 'Кулен — $20 с человека (варианты A и B, включая детей); Бенг Мелеа — около $10 с человека' } },
  { id: 'race', item: { en: 'Half marathon registration (2)', ru: 'Регистрация на полумарафон (2)' }, note: { en: 'Enter what was paid', ru: 'Впишите оплаченное' } },
  { id: 'apopo', item: { en: 'APOPO visit (3)', ru: 'Визит в APOPO (3)' }, est: [30, 30], note: { en: 'Official price $10 each; Erik pays (free only under 10)', ru: 'Официальная цена $10 с человека; Эрик платит (бесплатно только до 10 лет)' } },
  { id: 'lake', item: { en: 'Kampong Phluk: car, village fee, private boat', ru: 'Кампонг Плук: машина, сбор деревни, частная лодка' }, est: [80, 150], note: { en: 'Agree on the boat price before setting off', ru: 'О цене лодки договариваются до отплытия' } },
  { id: 'dinners', item: { en: 'Five dinners', ru: 'Пять ужинов' }, est: [350, 650], note: { en: 'Including drinks. Cuisine Wat Damnak alone: $45 tasting menu × 3 plus 15% service and VAT, about $155 before drinks', ru: 'С напитками. Только Cuisine Wat Damnak: дегустационное меню $45 × 3 плюс 15% за обслуживание и НДС — около $155 без напитков' } },
  { id: 'lunches', item: { en: 'Lunches, cafés, snacks', ru: 'Обеды, кафе, перекусы' }, est: [120, 220] },
  { id: 'raffles', item: { en: 'Afternoon tea or drinks at Raffles', ru: 'Чай или напитки в Raffles' }, est: [60, 130] },
  { id: 'tuktuk', item: { en: 'Tuk-tuks and short rides', ru: 'Тук-туки и короткие поездки' }, est: [30, 60] },
  { id: 'museum', item: { en: 'Angkor National Museum (optional)', ru: 'Национальный музей Ангкора (по желанию)' }, est: [0, 36], note: { en: 'About $12 each', ru: 'Около $12 с человека' } },
  { id: 'tips', item: { en: 'Tips for guides, drivers, boat crew', ru: 'Чаевые гидам, водителям, лодочникам' }, est: [60, 120] },
  { id: 'shopping', item: { en: 'Crafts, art, Kampot pepper', ru: 'Ремёсла, искусство, кампотский перец' }, note: { en: 'Up to us', ru: 'На наше усмотрение' } },
];
