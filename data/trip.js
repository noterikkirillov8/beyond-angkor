// ITINERARY DATA — edit this file to update plans. Presentation lives in js/.
//
// Event fields:
//   id        unique, used to remember status overrides and ticks
//   time      'HH:MM' or a short label ({en, ru}) like "Early morning"
//   title     {en, ru}
//   place     key from data/places.js (optional)
//   who       {en, ru} if only part of the family goes
//   text      {en, ru} paragraphs (array)
//   note      {en, ru}  practical note: prices, booking, what to bring
//   travel    { mode: 'drive'|'walk'|'boat', mins: [min, max], from: {en,ru} }
//   temples   list of temple ids from data/temples.js to show as dossiers
//
// Essays use content blocks — see js/components/blocks.js for the block types.

export const trip = {
  title: { en: 'Cambodia — Beyond Angkor', ru: 'Камбоджа. Больше, чем Ангкор' },
  titleLines: { en: ['Cambodia —', 'Beyond Angkor'], ru: ['Камбоджа.', 'Больше, чем Ангкор'] },
  subtitle: {
    en: 'Six days of ancient civilizations, jungle adventures and Cambodian discoveries.',
    ru: 'Шесть дней древних цивилизаций, приключений в джунглях и камбоджийских открытий.',
  },
  arrival: '2026-12-02T16:00:00+07:00',
  dates: { en: '2–7 December 2026', ru: '2–7 декабря 2026' },
  family: [
    { name: { en: 'Ksenia', ru: 'Ксения' }, note: { en: 'Podcaster, planner, will walk a half marathon', ru: 'Ведёт подкаст, планирует поездку, пройдёт полумарафон' } },
    { name: { en: 'Stanislav (Stas)', ru: 'Станислав (Стас)' }, note: { en: 'Half marathon on Sunday', ru: 'В воскресенье — полумарафон' } },
    { name: { en: 'Erik', ru: 'Эрик' }, note: { en: '12, chief temple detective', ru: '12 лет, главный храмовый детектив' } },
  ],
  intro: {
    en: [
      'We live in Thailand and know South-East Asia well, so this is not a first-time trip to the tropics. It is a trip into one particular story: how a kingdom of rice farmers and stone carvers built the largest pre-industrial city on Earth, and what Cambodia is like now, a generation after its darkest years.',
      'The plan mixes the great temples with the places most visitors skip: the sacred mountain where the empire was proclaimed, a city found by laser beneath the forest, a lake that breathes in and out every year, and rats that save lives. Everything here is ours to change.',
    ],
    ru: [
      'Мы живём в Таиланде и хорошо знаем Юго-Восточную Азию, так что тропики нас не удивят. Это поездка в одну конкретную историю: как королевство рисоводов и резчиков по камню построило крупнейший доиндустриальный город на Земле — и какой стала Камбоджа сейчас, через поколение после самых тёмных лет.',
      'В плане великие храмы соседствуют с местами, которые большинство туристов пропускают: священная гора, где провозгласили империю; город, найденный лазером под лесом; озеро, которое каждый год «вдыхает» и «выдыхает»; крысы, которые спасают жизни. Всё здесь можно менять.',
    ],
  },
  hotel: {
    place: 'treeline',
   
    text: {
      en: 'A contemporary riverside hotel in the centre of Siem Reap, a short drive from the Angkor ticket office and a walk from the old town and riverside restaurants.',
      ru: 'Современный отель у реки в центре Сиемреапа: недалеко от билетного офиса Ангкора, а до старого города и ресторанов на набережной можно дойти пешком.',
    },
  },
};

// Places shown on the home overview map
export const overviewPlaces = ['sai', 'treeline', 'angkorwat', 'bayon', 'taprohm', 'preahkhan', 'banteaysrei', 'kulenwaterfall', 'bengmealea', 'apopo', 'kampongphluk', 'raffles', 'fcc'];

export const days = [
  // ---------------------------------------------------------------- DAY 1
  {
    n: 1, date: '2026-12-02', photo: 'siemreap',
    title: { en: 'Arrival and first impressions', ru: 'Прилёт и первые впечатления' },
    sub: { en: 'Evening light on the river, a walk through the old town and our first Khmer dinner.', ru: 'Вечерний свет на реке, прогулка по старому городу и первый кхмерский ужин.' },
    map: ['sai', 'treeline', 'kandal', 'madeincambodia', 'oldmarket', 'chanreytree'],
    events: [
      { id: 'd1-arrive', time: '16:00', place: 'sai',
        title: { en: 'Land at Siem Reap–Angkor International Airport', ru: 'Посадка в международном аэропорту Сиемреап–Ангкор' },
        text: { en: ['The new airport (SAI) opened in 2023 far east of town, so the drive in is longer than old guidebooks suggest. Have the hotel address ready in English, small US dollar notes, and the e-Arrival / visa documents on the phone.'],
          ru: ['Новый аэропорт (SAI) открылся в 2023 году далеко к востоку от города, поэтому дорога дольше, чем пишут старые путеводители. Держите адрес отеля на английском, мелкие доллары и документы для e-Arrival / визы в телефоне.'] },
        note: { en: 'Before flying: e-Visa from evisa.gov.kh and the free e-Arrival card from arrival.gov.kh only (see Practical). The airport bus ($8) leaves at 17:00 and 17:30; with luggage, a hotel car or taxi is simpler.', ru: 'Перед вылетом: e-Visa только на evisa.gov.kh и бесплатная карточка e-Arrival только на arrival.gov.kh (см. «Полезное»). Автобус из аэропорта ($8) уходит в 17:00 и 17:30; с багажом проще заказать машину от отеля или такси.' } },
      { id: 'd1-checkin', time: '18:00', place: 'treeline',
        travel: { mode: 'drive', mins: [50, 70], from: { en: 'from the airport', ru: 'из аэропорта' } },
        title: { en: 'Check in at Treeline Urban Resort', ru: 'Заселение в Treeline Urban Resort' },
        text: { en: ['Ask the front desk to confirm tomorrow’s 05:00 pickup and a breakfast box for the sunrise morning.'], ru: ['Попросите на ресепшене подтвердить завтрашний выезд в 05:00 и завтрак с собой на рассвет.'] } },
      { id: 'd1-walk', time: '18:30', place: 'kandal',
        travel: { mode: 'walk', mins: [10, 20], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'Kandal Village, Made in Cambodia Market and the old town', ru: 'Kandal Village, рынок Made in Cambodia и старый город' },
        text: { en: [
          'Kandal Village is the short stretch around Hup Guan Street where old shophouses now hold Cambodian designers, ceramics studios and cafés. It is the best first look at what young Siem Reap makes rather than what it sells to tourists.',
          'Made in Cambodia Market gathers local craftspeople and social enterprises in one place; the point is that the things on the tables are actually made in the country. Then a slow loop past the Old Market (Psar Chas) and the French-era shophouses by the river.',
        ], ru: [
          'Kandal Village — короткий отрезок вокруг улицы Hup Guan, где в старых торговых домах теперь работают камбоджийские дизайнеры, керамисты и кафе. Это лучший первый взгляд на то, что молодой Сиемреап создаёт, а не продаёт туристам.',
          'На рынке Made in Cambodia собраны местные мастера и социальные предприятия; смысл в том, что всё на прилавках действительно сделано в стране. Затем — неспешный круг мимо Старого рынка (Psar Chas) и торговых домов французской эпохи у реки.',
        ] },
        note: { en: 'Shop opening hours in Kandal Village vary; some close by 18:00–19:00.', ru: 'Часы работы магазинов Kandal Village разные; некоторые закрываются к 18:00–19:00.' } },
      { id: 'd1-dinner', time: '19:30', place: 'chanreytree',
        title: { en: 'Dinner at Chanrey Tree', ru: 'Ужин в Chanrey Tree' },
        text: { en: ['Khmer home cooking, done carefully, in a riverside wooden house. A gentle first evening: try a fish amok, a banana-blossom salad and Kampot pepper dishes.'], ru: ['Кхмерская домашняя кухня, приготовленная бережно, в деревянном доме у реки. Мягкий первый вечер: попробуйте амок из рыбы, салат из цветов банана и блюда с кампотским перцем.'] },
        note: { en: 'Book by phone (+855 17 799 587) or through its Facebook page. The restaurant’s own website currently carries spam links, so don’t use it.', ru: 'Бронируйте по телефону (+855 17 799 587) или через страницу в Facebook. На собственном сайте ресторана сейчас спам-ссылки, не пользуйтесь им.' } },
    ],
    reads: ['siemreap-today', 'modern-history'],
    checklist: [
      { id: 'pass', text: { en: 'Angkor Passes for tomorrow bought (Erik pays full price at 12)', ru: 'Билеты Angkor Pass на завтра куплены (Эрик в 12 лет платит полную цену)' } },
      { id: 'cash', text: { en: 'Small USD notes for tips and tuk-tuks', ru: 'Мелкие доллары на чаевые и тук-туки' } },
      { id: 'alarm', text: { en: 'Alarm for 04:30', ru: 'Будильник на 04:30' } },
      { id: 'clothes', text: { en: 'Temple clothes laid out: shoulders and knees covered', ru: 'Одежда для храмов готова: плечи и колени закрыты' } },
    ],
  },

  // ---------------------------------------------------------------- DAY 2
  {
    n: 2, date: '2026-12-03', photo: 'angkorwat',
    title: { en: 'The Lost Empire', ru: 'Затерянная империя' },
    sub: { en: 'From sunrise at Angkor Wat to the pink stone of Banteay Srei: the great temples in one long, unforgettable day.', ru: 'От рассвета в Ангкор-Вате до розового камня Бантеай Срей: великие храмы за один длинный незабываемый день.' },
    map: ['treeline', 'angkorwat', 'taprohm', 'southgate', 'bayon', 'banteaysrei', 'preahkhan', 'neakpean', 'malis'],
    numbered: true,
    guide: {
      en: 'Private SUV and an English-speaking guide, ideally Minea from Royal Angkor Tours. The order below is a proposal: a good guide will shuffle it to dodge crowds and heat.',
      ru: 'Частный внедорожник и англоговорящий гид, в идеале Минеа из Royal Angkor Tours. Порядок ниже — предложение: хороший гид поменяет его, чтобы обойти толпы и жару.',
    },
    events: [
      { id: 'd2-guide', time: '05:00', place: 'treeline',
        title: { en: 'Pickup: private SUV and guide', ru: 'Выезд: частный внедорожник и гид' },
        text: { en: ['Bring breakfast boxes, water, a torch for the dark causeway, hats, sunscreen and the Angkor Passes (with photos) for all three of us.'], ru: ['Возьмите завтрак с собой, воду, фонарик для тёмной дамбы, шляпы, крем от солнца и билеты Angkor Pass (с фото) на всех троих.'] },
        note: { en: 'Licensed Angkor guides carry an official licence card: ask to see it.', ru: 'У лицензированных гидов Ангкора есть официальное удостоверение: попросите его показать.' } },
      { id: 'd2-sunrise', time: '05:45', place: 'angkorwat', temples: ['angkorwat'],
        travel: { mode: 'drive', mins: [15, 25], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'Sunrise at Angkor Wat', ru: 'Рассвет в Ангкор-Вате' },
        text: { en: ['Sunrise on 3 December is at 06:12, and the gates open at 05:00. At this time of year the sun comes up well to the right of the towers, so stand on the left side of the northern reflection pool for the classic silhouette. Then go inside while the crowd is still at the pond.'], ru: ['3 декабря солнце встаёт в 06:12, ворота открываются в 05:00. В это время года оно поднимается заметно правее башен, поэтому для классического силуэта вставайте у левого края северного пруда. А потом сразу внутрь, пока толпа ещё у воды.'] } },
      { id: 'd2-taprohm', time: '08:45', place: 'taprohm', temples: ['taprohm'],
        travel: { mode: 'drive', mins: [10, 20], from: { en: 'from Angkor Wat', ru: 'от Ангкор-Вата' } },
        title: { en: 'Ta Prohm', ru: 'Та Пром' },
        text: { en: ['The temple the forest was allowed to keep. Mid-morning light through the canopy is kind to photos.'], ru: ['Храм, который оставили лесу. Утренний свет сквозь кроны особенно хорош для фото.'] } },
      { id: 'd2-thom', time: '10:15', place: 'southgate', temples: ['angkorthom', 'bayon'],
        travel: { mode: 'drive', mins: [10, 20], from: { en: 'from Ta Prohm', ru: 'от Та Прома' } },
        title: { en: 'Angkor Thom: the South Gate, Bayon and the royal terraces', ru: 'Ангкор-Тхом: Южные ворота, Байон и королевские террасы' },
        text: { en: ['Walk across the South Gate causeway between the rows of gods and demons, then drive to the Bayon. Afterwards, on foot: the Baphuon, the Terrace of the Elephants and the Terrace of the Leper King.'], ru: ['Пройдите по дамбе Южных ворот между рядами богов и демонов, затем — к Байону. После него пешком: Бапуон, Терраса слонов и Терраса Прокажённого короля.'] } },
      { id: 'd2-lunch', time: '12:30',
        title: { en: 'Lunch and a pause', ru: 'Обед и передышка' },
        text: { en: ['Let the guide pick a Khmer place on the way north. If the morning was hard, consider a quick swim at the hotel instead and leave Banteay Srei for 14:30.'], ru: ['Пусть гид выберет кхмерское место по дороге на север. Если утро далось тяжело, можно вместо этого заехать в отель искупаться и выехать к Бантеай Срей в 14:30.'] } },
      { id: 'd2-srei', time: '14:00', place: 'banteaysrei', temples: ['banteaysrei'],
        travel: { mode: 'drive', mins: [40, 60], from: { en: 'from Angkor Thom', ru: 'от Ангкор-Тхома' } },
        title: { en: 'Banteay Srei', ru: 'Бантеай Срей' },
        text: { en: ['Small, pink and carved as finely as sandalwood. Afternoon sun makes the stone glow.'], ru: ['Маленький, розовый и вырезанный тонко, как сандаловое дерево. Под дневным солнцем камень словно светится.'] } },
      { id: 'd2-khan', time: '16:00', place: 'preahkhan', temples: ['preahkhan'],
        travel: { mode: 'drive', mins: [35, 50], from: { en: 'from Banteay Srei', ru: 'от Бантеай Срей' } },
        title: { en: 'Preah Khan', ru: 'Пре Кан' },
        text: { en: ['Long, quiet corridors in late light — often the temple people remember most fondly.'], ru: ['Длинные тихие коридоры в вечернем свете — этот храм часто вспоминают с особой теплотой.'] } },
      { id: 'd2-neak', time: '17:15', place: 'neakpean', temples: ['neakpean'],
        travel: { mode: 'drive', mins: [5, 10], from: { en: 'from Preah Khan', ru: 'от Пре Кана' } },
        title: { en: 'Neak Pean (optional)', ru: 'Неак Пеан (по желанию)' },
        text: { en: ['A short boardwalk across the old reservoir to a healing-water temple. Skip it if everyone is tired.'], ru: ['Короткий настил через древнее водохранилище к храму целебной воды. Пропустите, если все устали.'] } },
      { id: 'd2-dinner', time: '19:30', place: 'malis',
        title: { en: 'Dinner at Malis', ru: 'Ужин в Malis' },
        text: { en: ['The restaurant of master chef Luu Meng, which calls its cooking “Nouvelle Cambodian Cuisine”. Ask about the dishes built on kroeung, the Khmer herb paste.'], ru: ['Ресторан шеф-повара Луу Менга, который называет свою кухню «новой камбоджийской». Спросите о блюдах на основе кроеунга — кхмерской пасты из трав.'] } },
    ],
    reads: ['khmer-empire', 'building-angkor-wat', 'water', 'hinduism-buddhism'],
    checklist: [
      { id: 'passes', text: { en: 'Three Angkor Passes, $37 each (Erik is 12, so he pays full price). Buy online at ticket.angkorenterprise.gov.kh, or at the Road 60 office: passes bought after 16:45 on 2 December are valid on the 3rd.', ru: 'Три билета Angkor Pass по $37 (Эрику 12, поэтому он платит полную цену). Купить можно онлайн на ticket.angkorenterprise.gov.kh или в кассе на Road 60: билеты, купленные 2 декабря после 16:45, действуют 3-го.' } },
      { id: 'torch', text: { en: 'Torch for the sunrise walk', ru: 'Фонарик для рассветной прогулки' } },
      { id: 'water', text: { en: 'Water, hats, sunscreen, insect repellent', ru: 'Вода, шляпы, крем от солнца, средство от комаров' } },
      { id: 'cover', text: { en: 'Shoulders and knees covered (needed for the upper level of Angkor Wat)', ru: 'Плечи и колени закрыты (обязательно для верхнего яруса Ангкор-Вата)' } },
      { id: 'faces', text: { en: 'Erik: count the faces you can see from one spot at the Bayon', ru: 'Эрик: сосчитай, сколько лиц видно с одной точки в Байоне' } },
    ],
  },

  // ---------------------------------------------------------------- DAY 3
  {
    n: 3, date: '2026-12-04', photo: 'raffles',
    title: { en: 'Adventure, Art & Christmas', ru: 'Приключения, искусство и Рождество' },
    sub: { en: 'A slow morning for Stas and Erik, a podcast and work for Ksenia, then colonial Siem Reap, lacquer art and festive evening light.', ru: 'Спокойное утро для Стаса и Эрика, подкаст и работа для Ксении, а потом колониальный Сиемреап, лаковая живопись и праздничный вечер.' },
    map: ['treeline', 'fcc', 'theam', 'raffles'],
    events: [
      { id: 'd3-morning', time: { en: 'Morning', ru: 'Утро' }, place: 'treeline', who: { en: 'Stas and Erik', ru: 'Стас и Эрик' },
        title: { en: 'Slow morning: breakfast and the pool', ru: 'Спокойное утро: завтрак и бассейн' } },
      { id: 'd3-podcast', time: '08:00', who: { en: 'Ksenia', ru: 'Ксения' },
        title: { en: 'Podcast recording', ru: 'Запись подкаста' },
        text: { en: ['Quiet room, Do Not Disturb sign, and a backup recording on the phone.'], ru: ['Тихая комната, табличка «Не беспокоить» и резервная запись на телефон.'] } },
      { id: 'd3-work', time: '09:00', who: { en: 'Ksenia', ru: 'Ксения' },
        title: { en: 'Work, 09:00–12:00', ru: 'Работа, 09:00–12:00' } },
      { id: 'd3-lunch', time: '12:30', place: 'fcc',
        title: { en: 'Family lunch at The Mansion, FCC Angkor', ru: 'Семейный обед в The Mansion, FCC Angkor' },
        text: { en: ['Lunch in a French-colonial building by the river: a good moment to swap stories from the morning.'], ru: ['Обед в здании колониальной эпохи у реки — самое время обменяться впечатлениями утра.'] } },
      { id: 'd3-swim', time: '14:00', place: 'treeline',
        title: { en: 'Swimming and rest', ru: 'Бассейн и отдых' } },
      { id: 'd3-theam', time: '15:30', place: 'theam',
        travel: { mode: 'drive', mins: [10, 20], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'Theam’s Gallery', ru: 'Галерея Theam’s' },
        text: { en: ['The house, garden and workshop of the painter Lim Muy Theam, where lacquer artists work in the traditional way on contemporary pieces.'], ru: ['Дом, сад и мастерская художника Лим Муй Тхеама: здесь мастера работают с лаком по традиционной технике, но создают современные вещи.'] },
        note: { en: 'Entry $5; only under-12s go free, so Erik pays. The gallery’s website is rarely updated: call ahead to check it is open (+855 99 857 366).', ru: 'Вход $5; бесплатно только до 12 лет, так что Эрик платит. Сайт галереи обновляется редко: позвоните заранее и уточните, открыта ли она (+855 99 857 366).' } },
      { id: 'd3-raffles', time: '17:00', place: 'raffles',
        travel: { mode: 'drive', mins: [10, 20], from: { en: 'from Theam’s', ru: 'от Theam’s' } },
        title: { en: 'Festive afternoon tea or drinks at Raffles Grand Hotel d’Angkor', ru: 'Праздничный чай или аперитив в Raffles Grand Hotel d’Angkor' },
        note: { en: 'Afternoon tea is served in The Conservatory from 14:30 to 17:30; the Elephant Bar has a happy hour from 16:00 to 18:00. Dress code: smart casual, no flip-flops.', ru: 'Послеобеденный чай подают в The Conservatory с 14:30 до 17:30; в Elephant Bar с 16:00 до 18:00 счастливый час. Дресс-код: smart casual, без шлёпанцев.' } },
      { id: 'd3-tree', time: '19:00', place: 'raffles',
        title: { en: 'Christmas tree lighting at Raffles', ru: 'Зажжение рождественской ёлки в Raffles' },
        note: { en: 'In 2025 Raffles lit its tree on Friday 28 November. Ask the hotel for this year’s date when you book the afternoon tea.', ru: 'В 2025 году Raffles зажигал ёлку в пятницу, 28 ноября. Спросите в отеле дату этого года, когда будете бронировать чай.' } },
    ],
    reads: ['wildlife', 'colonial', 'art'],
    checklist: [
      { id: 'mic', text: { en: 'Microphone charged, files backed up after recording', ru: 'Микрофон заряжен, файлы скопированы после записи' } },
      { id: 'smart', text: { en: 'Smart-casual clothes for Raffles in the evening', ru: 'Одежда smart casual для вечера в Raffles' } },
      { id: 'racepack', text: { en: 'Half marathon race packs: Angkor Century Resort, 09:00–18:00 (open 3–5 December)', ru: 'Стартовые пакеты полумарафона: Angkor Century Resort, 09:00–18:00 (выдают 3–5 декабря)' } },
    ],
  },

  // ---------------------------------------------------------------- DAY 4
  {
    n: 4, date: '2026-12-05', photo: 'bengmealea',
    title: { en: 'Beyond Angkor: the Cambodian countryside', ru: 'Дальше Ангкора: камбоджийская провинция' },
    sub: { en: 'Three possible routes into the hills and villages east of Angkor. Not decided yet — choose below.', ru: 'Три возможных маршрута в холмы и деревни к востоку от Ангкора. Пока не решили — выбирайте ниже.' },
    map: ['treeline', 'kulenwaterfall', 'kulenlingas', 'preahangthom', 'srahdamrei', 'rongchen', 'bengmealea', 'watdamnak'],
    options: [
      { id: 'A',
        title: { en: 'Option A — Phnom Kulen and Beng Mealea', ru: 'Вариант A — Пном Кулен и Бенг Мелеа' },
        summary: { en: 'The sacred mountain: riverbed carvings, the reclining Buddha, waterfalls, then the jungle temple.', ru: 'Священная гора: резьба на дне реки, лежащий Будда, водопады, а затем храм в джунглях.' },
        stops: [
          { place: 'kulenlingas', text: { en: 'River of a Thousand Lingas — carvings on the riverbed, visible through the clear water in the dry season. Guides also give this name to Kbal Spean, a different site on the western slope, so check which one is meant', ru: 'Река тысячи лингамов — резьба на дне реки, в сухой сезон видна сквозь прозрачную воду. Гиды называют так и Кбал Спеан — другое место на западном склоне, поэтому уточните, о каком речь' } },
          { place: 'preahangthom', text: { en: 'Preah Ang Thom — Cambodia’s largest reclining Buddha (sources give its length as anything from about 8 m to 17 m), carved into a sandstone boulder and generally dated to the 16th century; an active pilgrimage site', ru: 'Пре Анг Тхом — самый большой лежащий Будда Камбоджи (его длину источники называют по-разному — от 8 до 17 м), высеченный в глыбе песчаника; обычно датируется XVI веком; действующее место паломничества' } },
          { place: 'kulenwaterfall', text: { en: 'The Kulen waterfalls — swimming is possible in the lower pool; bring swimwear', ru: 'Водопады Кулена — в нижней чаше можно искупаться, возьмите купальники' } },
          { place: 'bengmealea', text: { en: 'Beng Mealea — an early 12th-century temple left largely unrestored, explored over wooden walkways and fallen blocks', ru: 'Бенг Мелеа — храм начала XII века, почти не тронутый реставраторами; его осматривают по деревянным настилам и упавшим блокам' } },
        ],
        timing: { en: 'Roughly 9–10 hours door to door. Hotel → Kulen about 1 h 15 – 1 h 45; Kulen → Beng Mealea about 1 h; Beng Mealea → hotel about 1 h 30.', ru: 'Около 9–10 часов от двери до двери. Отель → Кулен около 1 ч 15 мин – 1 ч 45 мин; Кулен → Бенг Мелеа около 1 ч; Бенг Мелеа → отель около 1 ч 30 мин.' },
        note: { en: 'Phnom Kulen has its own ticket: $20 a person, children included, cash only; the Angkor Pass is not valid. The road up the mountain is one-way and open uphill only from 07:00 to 11:00, so leave Siem Reap by about 09:00. Kulen is busy with Cambodian families at weekends, and 5 December is a Saturday.', ru: 'У Пном Кулена свой билет: $20 с человека, включая детей, только наличными; Angkor Pass не действует. Дорога на гору односторонняя, подняться можно только с 07:00 до 11:00, поэтому выезжайте из Сиемреапа примерно до 09:00. В выходные на Кулене много камбоджийских семей, а 5 декабря — суббота.' } },
      { id: 'B',
        title: { en: 'Option B — the lost city of Mahendraparvata', ru: 'Вариант B — затерянный город Махендрапарвата' },
        summary: { en: 'An archaeologist’s day on the Kulen plateau: the sites revealed by LiDAR, ancient stone animals and rock carvings, then Beng Mealea.', ru: 'День археолога на плато Кулен: объекты, открытые лидаром, древние каменные животные и резьба по скалам, а затем Бенг Мелеа.' },
        stops: [
          { place: 'rongchen', text: { en: 'Prasat Rong Chen — the pyramid temple at the centre of Mahendraparvata’s grid', ru: 'Прасат Ронг Чен — храм-пирамида в центре сетки улиц Махендрапарваты' } },
          { place: 'srahdamrei', text: { en: 'Srah Damrei — “elephant pond”: monolithic carvings of an elephant, lions, a frog-like figure and a bull, deep in the forest', ru: 'Срах Дамрей — «слоновий пруд»: монолитные изваяния слона, львов, фигуры, похожей на лягушку, и быка в глубине леса' } },
          { place: 'kulenlingas', text: { en: 'Rock carvings and lingas on the plateau streambeds', ru: 'Резьба по скалам и лингамы в руслах ручьёв плато' } },
          { place: 'bengmealea', text: { en: 'Beng Mealea on the way back', ru: 'Бенг Мелеа на обратном пути' } },
        ],
        timing: { en: 'Roughly 9–11 hours. Forest tracks on the plateau are slow and can be rough.', ru: 'Около 9–11 часов. Лесные дороги на плато медленные и бывают тяжёлыми.' },
        note: { en: 'The same Kulen ticket ($20 each) and road hours (uphill 07:00–11:00) apply. Important: several Mahendraparvata sites are reached only on forest tracks, often by 4×4, motorbike or on foot, and some lie in areas that were historically mined. Go only with a local guide who knows the cleared paths, never wander off the track, and confirm in advance which sites are accessible this season.', ru: 'Действуют тот же билет на Кулен ($20 с человека) и то же расписание дороги (вверх 07:00–11:00). Важно: до ряда объектов Махендрапарваты можно добраться только по лесным дорогам — часто на внедорожнике, мотоцикле или пешком, а некоторые лежат в районах, где раньше были мины. Ездите только с местным гидом, который знает расчищенные тропы, не сходите с дороги и заранее уточните, какие объекты доступны в этом сезоне.' } },
      { id: 'C',
        title: { en: 'Option C — Beng Mealea and village life', ru: 'Вариант C — Бенг Мелеа и деревенская жизнь' },
        summary: { en: 'The jungle temple plus the Cambodia most visitors only see from the car window: rice fields, markets, palm sugar and lunch in the countryside.', ru: 'Храм в джунглях плюс та Камбоджа, которую большинство видит только из окна машины: рисовые поля, рынки, пальмовый сахар и обед в деревне.' },
        stops: [
          { place: 'bengmealea', text: { en: 'Beng Mealea in the morning, before the tour buses', ru: 'Бенг Мелеа утром, до туристических автобусов' } },
          { place: 'countryside', text: { en: 'A local market — ask the guide to explain prahok, palm sugar cakes and the morning trade', ru: 'Местный рынок — попросите гида рассказать о прахоке, лепёшках из пальмового сахара и утренней торговле' } },
          { place: 'countryside', text: { en: 'Palm sugar: climbers collect sap from the flowers of the sugar palm, then boil it down over wood fires', ru: 'Пальмовый сахар: сборщики забираются на сахарную пальму за соком из соцветий, а потом уваривают его на дровяном огне' } },
          { place: 'countryside', text: { en: 'Rice fields and a stilt-house village; a countryside lunch arranged by the guide', ru: 'Рисовые поля и деревня на сваях; обед в деревне, который организует гид' } },
        ],
        timing: { en: 'Roughly 7–8 hours; the most relaxed of the three.', ru: 'Около 7–8 часов; самый спокойный из трёх вариантов.' },
        note: { en: 'In early December the rice harvest is usually under way, so fields may be golden or freshly cut.', ru: 'В начале декабря обычно идёт уборка риса, так что поля могут быть золотыми или уже скошенными.' } },
    ],
    events: [
      { id: 'd4-route', time: { en: 'Day', ru: 'День' },
        title: { en: 'Countryside route — choose A, B or C above', ru: 'Маршрут по провинции — выберите A, B или C выше' },
        text: { en: ['Koh Ker is deliberately left out: the drive is too long for this trip.'], ru: ['Кох Кер сознательно не включён: дорога слишком долгая для этой поездки.'] } },
      { id: 'd4-dinner', time: '19:00', place: 'watdamnak',
        title: { en: 'Dinner at Cuisine Wat Damnak', ru: 'Ужин в Cuisine Wat Damnak' },
        text: { en: ['Seasonal tasting menus built on Cambodian produce, in a wooden house near Wat Damnak. Book ahead.'], ru: ['Сезонные дегустационные меню из камбоджийских продуктов в деревянном доме рядом с пагодой Ват Дамнак. Бронировать заранее.'] },
        note: { en: 'Guests must be 12 or older, and Erik is exactly 12: bring his passport or a photo of it. Open on Saturdays; book ahead. Tasting menu $45 (vegetarian $38), plus 5% service and 10% VAT.', ru: 'Гостям должно быть не меньше 12 лет, а Эрику ровно 12: возьмите его паспорт или фото паспорта. По субботам открыто; бронируйте заранее. Дегустационное меню $45 (вегетарианское $38) плюс 5% за обслуживание и 10% НДС.' } },
    ],
    reads: ['mahendraparvata', 'lidar', 'everyday-life'],
    checklist: [
      { id: 'route', text: { en: 'Route chosen and confirmed with the driver and guide', ru: 'Маршрут выбран и согласован с водителем и гидом' } },
      { id: 'kulencash', text: { en: 'US dollars in cash: $60 for Phnom Kulen (Options A and B) and about $30 for Beng Mealea', ru: 'Наличные доллары: $60 на Пном Кулен (варианты A и B) и около $30 на Бенг Мелеа' } },
      { id: 'swim', text: { en: 'Swimwear and towels (waterfall)', ru: 'Купальники и полотенца (водопад)' } },
      { id: 'shoes', text: { en: 'Proper shoes for climbing over blocks at Beng Mealea', ru: 'Удобная обувь, чтобы лазать по блокам Бенг Мелеа' } },
    ],
  },

  // ---------------------------------------------------------------- DAY 5
  {
    n: 5, date: '2026-12-06', photo: 'kampongphluk',
    title: { en: 'The Race, the HeroRATs & the Great Lake', ru: 'Забег, крысы-герои и Великое озеро' },
    sub: { en: 'A half marathon walked at dawn, rats that sniff out landmines, and sunset over the Tonle Sap.', ru: 'Полумарафон пешком на рассвете, крысы, которые находят мины, и закат над Тонлесапом.' },
    map: ['racestart', 'treeline', 'apopo', 'kampongphluk', 'embassy'],
    events: [
      { id: 'd5-race', time: '05:45', place: 'racestart', who: { en: 'Ksenia and Stas', ru: 'Ксения и Стас' },
        title: { en: 'Angkor Wat International Half Marathon (walking)', ru: 'Международный полумарафон «Ангкор-Ват» (пешком)' },
        text: { en: ['The 21 km starts at 05:45 in front of Angkor Wat. Be at the start area by 04:30; the opening ceremony is at 05:00. The cut-off is 4 hours, so finish by 09:45: an average of about 11 min 20 s per kilometre, a brisk walk.', 'Erik sleeps in and has breakfast at the hotel.'], ru: ['Старт на 21 км — в 05:45 перед Ангкор-Ватом. Быть в стартовой зоне нужно к 04:30, церемония открытия — в 05:00. Лимит — 4 часа, то есть финишировать нужно до 09:45: в среднем около 11 мин 20 с на километр, это быстрый шаг.', 'Эрик отсыпается и завтракает в отеле.'] },
        note: { en: 'Registration closed on 23 October, so check that your entries went through. No Angkor Pass is needed for the race. There is no separate walking category: what matters is the 4-hour cut-off.', ru: 'Регистрация закрылась 23 октября — проверьте, что ваши заявки приняты. Angkor Pass для забега не нужен. Отдельной категории для идущих пешком нет: важен только лимит в 4 часа.' } },
      { id: 'd5-rest', time: { en: 'Late morning', ru: 'Позднее утро' }, place: 'treeline',
        title: { en: 'Breakfast, swimming and rest', ru: 'Завтрак, бассейн и отдых' } },
      { id: 'd5-apopo', time: '13:30', place: 'apopo',
        travel: { mode: 'drive', mins: [10, 20], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'APOPO HeroRAT Visitor Centre', ru: 'Центр APOPO и крысы-герои' },
        text: { en: ['Meet the African giant pouched rats trained to find landmines, and watch a scent-detection demonstration.'], ru: ['Знакомство с африканскими гигантскими хомяковыми крысами, обученными находить мины, и демонстрация их работы.'] },
        note: { en: '$10 each; only under-10s go free, so Erik pays. Tours every 30 minutes, 08:30–16:30. Book online at booking.apopo.org.', ru: '$10 с человека; бесплатно только до 10 лет, так что Эрик платит. Экскурсии каждые 30 минут, 08:30–16:30. Бронирование на booking.apopo.org.' } },
      { id: 'd5-lake', time: '15:00', place: 'kampongphluk',
        travel: { mode: 'drive', mins: [40, 60], from: { en: 'from APOPO', ru: 'от APOPO' } },
        title: { en: 'Kampong Phluk: stilt village, flooded forest, private boat and sunset', ru: 'Кампонг Плук: деревня на сваях, затопленный лес, частная лодка и закат' },
        text: { en: ['Private air-conditioned car to the village, then a private boat through the stilt houses and, if the water is high enough, a smaller paddle boat into the flooded forest. Sunset over the open lake is at 17:36.'], ru: ['Частная машина с кондиционером до деревни, затем частная лодка между домами на сваях и, если уровень воды позволяет, маленькая вёсельная лодка в затопленный лес. Закат над открытым озером — в 17:36.'] },
        note: { en: 'Early December is still boating season (the village’s tourism community says August to January is best), but the paddle canoes into the flooded forest run only while the water is high enough. There is no official price list: agree on the boat price before you set off.', ru: 'Начало декабря — ещё сезон лодок (туристическая община деревни считает лучшим временем август–январь), но вёсельные лодки в затопленный лес ходят, только пока вода достаточно высокая. Официальных цен нет: договоритесь о стоимости лодки до отплытия.' } },
      { id: 'd5-dinner', time: '19:30', place: 'embassy',
        travel: { mode: 'drive', mins: [45, 60], from: { en: 'from Kampong Phluk', ru: 'от Кампонг Плука' } },
        title: { en: 'Dinner at Embassy by Chef Kimsan', ru: 'Ужин в Embassy by Chef Kimsan' },
        text: { en: ['Khmer tasting menus by chef Kimsan Pol, a graduate of Siem Reap’s Paul Dubrule and Sala Bai hospitality schools, and her all-women team. A vegetarian version is available.'], ru: ['Кхмерские дегустационные меню шефа Кимсан Пол, выпускницы школ гостеприимства Paul Dubrule и Sala Bai в Сиемреапе, и её полностью женской команды. Есть вегетарианский вариант.'] },
        note: { en: 'Open every day, Sunday evenings included (dinner 18:00–23:00). Book ahead.', ru: 'Открыт каждый день, в том числе в воскресенье вечером (ужин 18:00–23:00). Бронируйте заранее.' } },
    ],
    reads: ['herorats', 'landmines', 'tonlesap'],
    checklist: [
      { id: 'bib', text: { en: 'Race bibs, shoes, electrolytes, headlamps', ru: 'Номера, кроссовки, электролиты, налобные фонари' } },
      { id: 'erik', text: { en: 'Erik’s breakfast and morning arranged at the hotel', ru: 'Завтрак и утро Эрика в отеле организованы' } },
      { id: 'repellent', text: { en: 'Repellent and a light layer for the boat at sunset', ru: 'Средство от комаров и лёгкая кофта для лодки на закате' } },
    ],
  },

  // ---------------------------------------------------------------- DAY 6
  {
    n: 6, date: '2026-12-07', photo: 'monks',
    title: { en: 'Farewell, Cambodia', ru: 'До свидания, Камбоджа' },
    sub: { en: 'A slow morning, one last swim, and — if the flight allows — the Angkor National Museum.', ru: 'Неспешное утро, последний заплыв и, если позволит рейс, Национальный музей Ангкора.' },
    map: ['treeline', 'museum', 'sai'],
    events: [
      { id: 'd6-breakfast', time: { en: 'Morning', ru: 'Утро' }, place: 'treeline',
        title: { en: 'Breakfast, swimming, packing', ru: 'Завтрак, бассейн, сборы' } },
      { id: 'd6-museum', time: { en: 'Late morning', ru: 'Позднее утро' }, place: 'museum',
        travel: { mode: 'drive', mins: [5, 10], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'Angkor National Museum (optional)', ru: 'Национальный музей Ангкора (по желанию)' },
        text: { en: ['A good way to put the week in order: the gallery of a thousand Buddha images, and sculptures that are safer here than in the temples.'], ru: ['Хороший способ сложить впечатления недели в общую картину: галерея тысячи изображений Будды и скульптуры, которым здесь безопаснее, чем в храмах.'] },
        note: { en: 'Only if the flight time allows. Open 08:30–18:30; allow at least 1.5 hours inside. Entry is about $12.', ru: 'Только если позволяет время вылета. Открыт 08:30–18:30; заложите внутри минимум 1,5 часа. Вход около $12.' } },
      { id: 'd6-depart', time: { en: 'Flight', ru: 'Рейс' }, place: 'sai',
        travel: { mode: 'drive', mins: [50, 70], from: { en: 'from the hotel', ru: 'от отеля' } },
        title: { en: 'Transfer to the airport and departure', ru: 'Трансфер в аэропорт и вылет' },
        note: { en: 'Add the flight number and time here. Leave the hotel about 3 hours before an international departure.', ru: 'Впишите номер и время рейса. Выезжайте из отеля примерно за 3 часа до международного вылета.' } },
    ],
    reads: ['cuisine'],
    checklist: [
      { id: 'journal', text: { en: 'Journal: everyone writes one best moment', ru: 'Дневник: каждый записывает один лучший момент' } },
      { id: 'backup', text: { en: 'Export the journal backup', ru: 'Сохранить копию дневника' } },
      { id: 'riel', text: { en: 'Spend or keep the last riel as a souvenir', ru: 'Потратить последние риели или оставить на память' } },
    ],
  },
];

export const prepChecklist = [
  { id: 'passport', text: { en: 'Passports valid for at least 6 months after arrival', ru: 'Паспорта действительны минимум 6 месяцев после въезда' } },
  { id: 'visa', text: { en: 'Visa sorted (official e-Visa site only) and e-Arrival card completed', ru: 'Виза оформлена (только на официальном сайте e-Visa), карточка e-Arrival заполнена' }, hint: { en: 'Lookalike sites charge extra. See Practical for the official links.', ru: 'Сайты-двойники берут лишние деньги. Официальные ссылки — в разделе «Полезное».' } },
  { id: 'pass', text: { en: 'Angkor Passes bought online for Day 2 (photo needed for each, Erik included)', ru: 'Angkor Pass на День 2 куплены онлайн (для каждого нужна фотография, включая Эрика)' } },
  { id: 'guide', text: { en: 'Guide and SUV confirmed for Day 2 (ask for Minea)', ru: 'Гид и внедорожник на День 2 подтверждены (просим Минеа)' }, hint: { en: 'Ask to see the guide’s official licence.', ru: 'Попросите показать официальное удостоверение гида.' } },
  { id: 'day4', text: { en: 'Day 4 route chosen and car + guide booked', ru: 'Маршрут Дня 4 выбран, машина и гид забронированы' } },
  { id: 'race', text: { en: 'Half marathon entries confirmed for Ksenia and Stas', ru: 'Заявки Ксении и Стаса на полумарафон подтверждены' }, hint: { en: 'Registration closed on 23 October. Race packs: Angkor Century Resort, 3–5 December, 09:00–18:00.', ru: 'Регистрация закрылась 23 октября. Стартовые пакеты: Angkor Century Resort, 3–5 декабря, 09:00–18:00.' } },
  { id: 'restaurants', text: { en: 'Dinners booked: Chanrey Tree, Malis, Cuisine Wat Damnak, Embassy; lunch at FCC', ru: 'Ужины забронированы: Chanrey Tree, Malis, Cuisine Wat Damnak, Embassy; обед в FCC' } },
  { id: 'apopo', text: { en: 'APOPO visit booked at booking.apopo.org', ru: 'Визит в APOPO забронирован на booking.apopo.org' } },
  { id: 'boat', text: { en: 'Kampong Phluk car and private boat arranged', ru: 'Машина и частная лодка в Кампонг Плук организованы' } },
  { id: 'raffles', text: { en: 'Raffles: afternoon tea booked, tree-lighting date asked', ru: 'Raffles: чай забронирован, дата зажжения ёлки уточнена' }, hint: { en: 'In 2025 the tree was lit on 28 November, before our dates.', ru: 'В 2025 году ёлку зажгли 28 ноября, то есть до наших дат.' } },
  { id: 'usd', text: { en: 'Clean, untorn US dollar notes, plenty of small ones', ru: 'Чистые, неповреждённые доллары, побольше мелких купюр' }, hint: { en: 'Damaged notes are often refused.', ru: 'Повреждённые купюры часто не принимают.' } },
  { id: 'insurance', text: { en: 'Travel insurance for all three of us', ru: 'Туристическая страховка на всех троих' } },
  { id: 'meds', text: { en: 'Repellent, sunscreen, rehydration salts, basic first aid', ru: 'Репеллент, крем от солнца, регидратация, базовая аптечка' } },
  { id: 'offline', text: { en: 'Open every day on this site once on Wi-Fi so it works offline', ru: 'Открыть каждый день на этом сайте через Wi-Fi, чтобы он работал без сети' } },
];
