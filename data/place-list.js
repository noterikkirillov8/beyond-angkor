// The Places index: every sight with a guide, grouped by area, in trip order.
// Each line is a one-sentence summary of facts already in the place's guide
// (data/guide-*.js) or temple dossier (data/temples.js); nothing new is claimed here.
const o = (en, ru) => ({ en, ru });

export const placeGroups = [
  { id: 'angkor', name: o('Temples of Angkor', 'Храмы Ангкора'),
    note: o('Day 2, with our guide.', 'День 2, с гидом.'),
    ids: ['angkorwat', 'taprohm', 'angkorthom', 'bayon', 'banteaysrei', 'preahkhan', 'neakpean'] },
  { id: 'kulen', name: o('Kulen and the countryside', 'Кулен и провинция'),
    note: o('Day 4: which stops depends on the route we choose.', 'День 4: какие остановки будут, зависит от выбранного маршрута.'),
    ids: ['lidarlab', 'kulenlingas', 'preahangthom', 'kulenwaterfall', 'bengmealea', 'countryside'] },
  { id: 'lake', name: o('The lake and the mine rats', 'Озеро и минные крысы'),
    note: o('Day 5, after the race.', 'День 5, после забега.'),
    ids: ['apopo', 'kampongphluk'] },
  { id: 'town', name: o('Siem Reap and our hotel', 'Сиемреап и наш отель'),
    note: o('Days 1, 3 and 6.', 'Дни 1, 3 и 6.'),
    ids: ['treeline', 'siemreap', 'kandal', 'madeincambodia', 'oldmarket', 'fcc', 'theam', 'raffles', 'museum'] },
];

// Photo for places whose guide id has no photo of its own (ids from data/photos.js).
export const placePhoto = {
  angkorthom: 'southgate', kulenlingas: 'kulen-lingas', preahangthom: 'kulen-buddha',
  kulenwaterfall: 'kulen-waterfall', countryside: 'palmsugar', oldmarket: 'market',
  apopo: 'demining',
};

// One-line summaries for places without a temple dossier.
export const placeLine = {
  lidarlab: o('How a laser survey from the air found a whole city, Mahendraparvata, under the forest on Kulen.',
    'Как лазерная съёмка с воздуха нашла под лесом на Кулене целый город, Махендрапарвату.'),
  kulenlingas: o('A stream on the Kulen plateau whose bed is carved with rows of lingas, beside reliefs of Vishnu reclining on the serpent Ananta.',
    'Ручей на плато Кулен: дно покрыто рядами высеченных лингамов, рядом Вишну возлежит на змее Ананте.'),
  preahangthom: o('A Buddhist monastery near the top of Phnom Kulen, built around a sandstone boulder carved into a reclining Buddha.',
    'Буддийский монастырь у вершины Пном Кулена вокруг валуна песчаника, из которого высечен лежащий Будда.'),
  kulenwaterfall: o('Where the plateau river drops over sandstone ledges on its way down to the Angkor plain.',
    'Место, где река плато срывается с уступов песчаника на пути к равнине Ангкора.'),
  bengmealea: o('A huge 12th-century temple 40 km east of Angkor Wat, never seriously restored and still held by the trees.',
    'Огромный храм XII века в 40 км к востоку от Ангкор-Вата: его почти не реставрировали, и он до сих пор в объятиях деревьев.'),
  countryside: o('Villages east of Angkor that live by two calendars: the rice harvest and the sugar palm.',
    'Деревни к востоку от Ангкора, которые живут по двум календарям: рисовому и пальмовому.'),
  apopo: o('A Belgian charity whose trained African giant pouched rats sniff out landmines.',
    'Бельгийская некоммерческая организация, чьи обученные африканские гигантские крысы находят мины по запаху.'),
  kampongphluk: o('Three villages on the east shore of the Tonle Sap, with houses on stilts 6–9 m high.',
    'Три деревни на восточном берегу Тонлесапа с домами на сваях высотой 6–9 м.'),
  treeline: o('Our hotel by the Siem Reap river: where we sleep, swim and start every day.',
    'Наш отель у реки Сиемреап: здесь мы спим, плаваем и начинаем каждый день.'),
  siemreap: o('A town that grew from villages clustered around Buddhist pagodas along the river.',
    'Город, выросший из деревень вокруг буддийских пагод вдоль реки.'),
  kandal: o('A young street of small shops and cafés a short walk from the hotel.',
    'Молодой квартал маленьких лавок и кафе в нескольких минутах от отеля.'),
  madeincambodia: o('A market of Cambodian makers that began in 2013 as a monthly street fair.',
    'Рынок камбоджийских мастеров, начинавшийся в 2013 году как ежемесячная уличная ярмарка.'),
  oldmarket: o('Psar Chas, the market in the middle of town: younger than it looks.',
    'Псар Чах, рынок в центре города: он моложе, чем кажется.'),
  fcc: o('A white colonial mansion on the riverside next to the Royal Residence, now a hotel with a restaurant and bar.',
    'Белый колониальный особняк на набережной рядом с королевской резиденцией, сейчас отель с рестораном и баром.'),
  theam: o('The home, workshop and gallery of the artist Lim Muy Theam, born in Cambodia in 1969.',
    'Дом, мастерская и галерея художника Лим Муй Тхеама, родившегося в Камбодже в 1969 году.'),
  raffles: o('The Grand Hotel d’Angkor, opened in 1932 as one of the colonial hotels of Indochina.',
    'Grand Hotel d’Angkor, открытый в 1932 году как одна из колониальных гостиниц Индокитая.'),
  museum: o('Opened in 2007: Angkor’s sculpture and history in one place, on our last morning.',
    'Открыт в 2007 году: скульптура и история Ангкора в одном месте, в наше последнее утро.'),
};

// Extra search words (both languages), so 'rats' finds APOPO and 'отель' finds the hotels.
export const placeKeys = {
  angkorwat: 'sunrise рассвет vishnu вишну', taprohm: 'trees корни деревья tomb raider', angkorthom: 'south gate южные ворота elephants слоны baphuon бапхуон',
  bayon: 'faces лица', banteaysrei: 'pink розовый', preahkhan: 'sword меч', neakpean: 'pool бассейн island остров',
  lidarlab: 'lidar лидар laser лазер mahendraparvata махендрапарвата', kulenlingas: 'kbal spean линги lingas river река',
  preahangthom: 'buddha будда', kulenwaterfall: 'waterfall водопад swim купаться', bengmealea: 'jungle джунгли',
  countryside: 'village деревня rice рис sugar сахар', apopo: 'rats крысы mines мины', kampongphluk: 'lake озеро boat лодка stilts сваи tonle sap тонлесап',
  treeline: 'hotel отель pool бассейн', siemreap: 'town город pagoda пагода', kandal: 'shops магазины cafe кафе',
  madeincambodia: 'market рынок crafts ремёсла', oldmarket: 'market рынок psar chas',
  fcc: 'hotel отель lunch обед', theam: 'art искусство artist художник', raffles: 'hotel отель colonial колониальный', museum: 'museum музей',
};
