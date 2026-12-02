// Practical information, checked against an
// official source at the time of writing (29 Nov 2026).

export const essentials = [
  { title: { en: 'Entry to Cambodia', ru: 'Въезд в Камбоджу' },
    text: { en: ['Passports must be valid for at least six months. The tourist e-Visa costs $30, is single-entry, allows a one-month stay and takes about three working days; it is accepted at Siem Reap–Angkor airport.', 'Travel guides for Russian passport holders also describe a $30 tourist visa on arrival at the airport: bring US dollars in cash and a passport photo.', 'Every traveller, visa holders included, also fills in the free e-Arrival card, ideally within the seven days before arrival.', 'Use only the two government sites below. Cambodian immigration has warned that cambodia-e-arrival.com is not an official site, and fake e-Visa sites have charged tourists hundreds of dollars.'],
      ru: ['Паспорта должны быть действительны минимум шесть месяцев. Туристическая электронная виза стоит $30: однократный въезд, пребывание до месяца, оформление около трёх рабочих дней; её принимают в аэропорту Сиемреап–Ангкор.', 'Справочники для граждан России описывают и туристическую визу по прилёте за $30: возьмите наличные доллары и фотографию.', 'Каждый путешественник, в том числе с визой, заполняет ещё и бесплатную карточку прибытия e-Arrival, лучше всего в течение семи дней до приезда.', 'Пользуйтесь только двумя государственными сайтами ниже. Иммиграционная служба Камбоджи предупреждала, что cambodia-e-arrival.com — не официальный сайт, а поддельные сайты e-Visa брали с туристов сотни долларов.'] },
    links: [{ label: { en: 'Official e-Visa', ru: 'Официальная e-Visa' }, url: 'https://www.evisa.gov.kh/' }, { label: { en: 'Official e-Arrival card', ru: 'Официальная карточка e-Arrival' }, url: 'https://arrival.gov.kh/' }] },
  { title: { en: 'Angkor Pass', ru: 'Angkor Pass' },
    text: { en: ['One day costs $37; three days cost $62 and can be used within ten days. Children under 12 go free with a passport, so Erik, at 12, pays the full price. Each pass carries the holder’s photo.', 'Buy only from the official online shop or the ticket office on Road 60 (open 05:00–17:30). A pass bought after 16:45 is valid from the next day, so the evening before is a good time. Keep it with you: it is checked at many temples.'],
      ru: ['Билет на один день стоит $37, на три дня — $62, и его можно использовать в течение десяти дней. Дети до 12 лет проходят бесплатно с паспортом, а Эрику 12, поэтому он платит полную цену. На каждом билете — фото владельца.', 'Покупайте только в официальном онлайн-магазине или в кассе на Road 60 (работает 05:00–17:30). Билет, купленный после 16:45, действует со следующего дня, так что удобно купить его накануне вечером. Держите билет при себе: его проверяют у многих храмов.'] },
    links: [{ label: { en: 'Official online tickets', ru: 'Официальные билеты онлайн' }, url: 'https://ticket.angkorenterprise.gov.kh/' }, { label: { en: 'Angkor Enterprise', ru: 'Angkor Enterprise' }, url: 'https://www.angkorenterprise.gov.kh/' }] },
  { title: { en: 'Money', ru: 'Деньги' },
    text: { en: ['US dollars are used everywhere alongside the Cambodian riel; change under one dollar usually comes in riel. Count on about 4,000 riel to the dollar (the official rate was 4,061 at the end of November 2026). Bring clean, untorn notes and plenty of small ones. Cards work in hotels and better restaurants; markets, tuk-tuks and the Kulen ticket want cash.'],
      ru: ['Доллары США в ходу повсюду наравне с камбоджийскими риелями; сдачу меньше доллара обычно дают в риелях. Считайте, что доллар — это около 4000 риелей (официальный курс в конце ноября 2026 года — 4061). Возьмите чистые неповреждённые купюры и много мелких. Карты принимают в отелях и хороших ресторанах; на рынках, в тук-туках и за вход на Кулен платят наличными.'] },
    links: [{ label: { en: 'National Bank of Cambodia rate', ru: 'Курс Национального банка Камбоджи' }, url: 'https://www.nbc.gov.kh/english/economic_research/exchange_rate.php' }] },
  { title: { en: 'Weather and clothes', ru: 'Погода и одежда' },
    text: { en: ['Early December is the start of the cool, dry season: usually warm days and pleasant early mornings, with little rain. Temples require shoulders and knees covered; bring light long trousers or skirts, hats and comfortable closed shoes for climbing.'],
      ru: ['Начало декабря — начало прохладного сухого сезона: обычно тёплые дни, приятные ранние утра и мало дождей. В храмах обязательно закрывать плечи и колени: возьмите лёгкие длинные брюки или юбки, шляпы и удобную закрытую обувь, чтобы лазать.'] } },
  { title: { en: 'Time, power, phone', ru: 'Время, розетки, связь' },
    text: { en: ['Same time zone as Thailand (UTC+7). Sockets accept most two-pin plugs; bring a universal adapter. A local SIM or eSIM is cheap and useful for maps and Grab or PassApp rides.'],
      ru: ['Тот же часовой пояс, что и в Таиланде (UTC+7). Розетки подходят для большинства двухштырьковых вилок; возьмите универсальный переходник. Местная SIM или eSIM стоит недорого и пригодится для карт и такси через Grab или PassApp.'] } },
  { title: { en: 'Health', ru: 'Здоровье' },
    text: { en: ['Drink bottled or filtered water. Use repellent at dawn and dusk, especially on the lake. Carry rehydration salts on the long temple day and after the half marathon.'],
      ru: ['Пейте бутилированную или фильтрованную воду. Пользуйтесь репеллентом на рассвете и в сумерках, особенно на озере. В долгий день храмов и после полумарафона держите при себе регидратацию.'] } },
];

// Order of places in the address directory (details live in places.js)
export const directory = ['treeline', 'chanreytree', 'malis', 'fcc', 'theam', 'raffles', 'watdamnak', 'apopo', 'embassy', 'kandal', 'madeincambodia', 'museum', 'ticketoffice', 'sai'];

export const emergency = [
  { label: { en: 'Police', ru: 'Полиция' }, number: '117' },
  { label: { en: 'Ambulance', ru: 'Скорая помощь' }, number: '119' },
  { label: { en: 'Fire', ru: 'Пожарные' }, number: '118' },
];
