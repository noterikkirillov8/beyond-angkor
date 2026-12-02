// Guardians of Angkor — Erik's card collection.
//
// Every card is a real thing we will see on the trip, and every `fact` comes
// from the verified temple dossiers and articles (see data/temples.js and
// data/articles-*.js for sources). Cost, power and abilities are game numbers.
//
// rarity: common | rare | epic | legendary
// kind:   strike  — hits one enemy shrine
//         sweep   — hits every enemy shrine (60% of power each)
//         pierce  — can hit the Great Shrine even while it is protected
//         heal    — restores your most damaged tower
//         shield  — blocks the next `n` guardian strikes
//         energy  — gives `n` energy back
//         king    — strikes and heals at once
// art:    a photo id from data/photos.js, or an emblem id from js/game/ui.js

export const RARITY = {
  common: { en: 'Common', ru: 'Обычная' },
  rare: { en: 'Rare', ru: 'Редкая' },
  epic: { en: 'Epic', ru: 'Эпическая' },
  legendary: { en: 'Legendary', ru: 'Легендарная' },
};

export const KIND = {
  strike: { en: 'Strike', ru: 'Удар' },
  sweep: { en: 'Sweep', ru: 'Волна' },
  pierce: { en: 'Pierce', ru: 'Пробой' },
  heal: { en: 'Heal', ru: 'Лечение' },
  shield: { en: 'Shield', ru: 'Щит' },
  energy: { en: 'Energy', ru: 'Энергия' },
  king: { en: 'Royal', ru: 'Королевская' },
};

export const STARTER = ['erik', 'devata', 'naga', 'krama'];

export const cards = {
  // ---- Starter cards
  erik: { rarity: 'common', kind: 'strike', cost: 2, power: 160, art: 'e:erik',
    name: { en: 'Erik the Explorer', ru: 'Эрик-исследователь' },
    fact: { en: 'Twelve years old, lives in Thailand, and is about to see the largest religious monument on Earth.', ru: 'Двенадцать лет, живёт в Таиланде и вот-вот увидит крупнейший религиозный памятник на Земле.' } },
  devata: { rarity: 'common', kind: 'strike', cost: 2, power: 130, art: 'angkorwat-devata',
    name: { en: 'Devata', ru: 'Девата' },
    fact: { en: 'About 1,800 devatas are carved on Angkor Wat, each with her own jewellery, headdress and expression.', ru: 'На стенах Ангкор-Вата вырезано около 1800 деват, и у каждой свои украшения, причёска и выражение лица.' } },
  naga: { rarity: 'common', kind: 'shield', cost: 3, n: 1, art: 'e:naga',
    name: { en: 'Naga', ru: 'Нага' },
    fact: { en: 'The many-headed serpent: at the gates of Angkor Thom, gods and demons hold a naga across the moat like a railing.', ru: 'Многоголовый змей: у ворот Ангкор-Тхома боги и демоны держат нагу над рвом, как перила.' } },
  krama: { rarity: 'common', kind: 'heal', cost: 2, power: 160, art: 'e:krama',
    name: { en: 'Krama', ru: 'Крама' },
    fact: { en: 'The checked Cambodian scarf: a sun hat, a towel, a baby sling, a bag, a skirt and a belt.', ru: 'Камбоджийский клетчатый шарф: шляпа от солнца, полотенце, слинг, сумка, юбка и пояс.' } },

  // ---- Day 1: Siem Reap
  amok: { rarity: 'common', kind: 'heal', cost: 3, power: 260, art: 'amok',
    name: { en: 'Fish Amok', ru: 'Рыбный амок' },
    fact: { en: 'Fish steamed in a coconut curry built on kroeung, the Khmer herb paste.', ru: 'Рыба, приготовленная на пару в кокосовом карри на основе кроеунга — кхмерской пасты из трав.' } },
  market: { rarity: 'common', kind: 'energy', cost: 1, n: 3, art: 'market',
    name: { en: 'Old Market', ru: 'Старый рынок' },
    fact: { en: 'Prices are in US dollars, but change under one dollar comes back in Cambodian riel.', ru: 'Цены в долларах США, но сдачу меньше доллара дают в камбоджийских риелях.' } },

  // ---- Day 2: Angkor Wat
  suryavarman: { rarity: 'legendary', kind: 'strike', cost: 8, power: 900, art: 'angkorwat',
    name: { en: 'Suryavarman II', ru: 'Сурьяварман II' },
    fact: { en: 'The king who built Angkor Wat in roughly four decades, from about 1113 to 1150. In the south-west gallery he sits under fifteen parasols.', ru: 'Король, построивший Ангкор-Ват примерно за сорок лет, около 1113–1150 годов. В юго-западной галерее он сидит под пятнадцатью зонтами.' } },
  vishnu: { rarity: 'epic', kind: 'strike', cost: 6, power: 600, art: 'angkorwat-relief',
    name: { en: 'Vishnu', ru: 'Вишну' },
    fact: { en: 'Angkor Wat was built for Vishnu, which may be why it faces west, the direction linked with him. In the Churning relief he stands in the centre.', ru: 'Ангкор-Ват построили для Вишну — возможно, поэтому он смотрит на запад, в сторону, связанную с этим богом. На рельефе Пахтанья он стоит в центре.' } },
  morimoto: { rarity: 'rare', kind: 'strike', cost: 4, power: 330, art: 'e:brush',
    name: { en: 'Samurai Morimoto', ru: 'Самурай Моримото' },
    fact: { en: 'In 1632 the Japanese samurai Morimoto Ukondayu Kazufusa wrote an ink inscription on a pillar of Angkor Wat. It is still there.', ru: 'В 1632 году японский самурай Моримото Укондаю Кадзуфуса оставил надпись тушью на колонне Ангкор-Вата. Она сохранилась до сих пор.' } },

  // ---- Day 2: Ta Prohm
  spung: { rarity: 'rare', kind: 'strike', cost: 4, power: 320, art: 'taprohm',
    name: { en: 'Spung Tree', ru: 'Дерево спунг' },
    fact: { en: 'The giant trees of Ta Prohm are mainly Tetrameles nudiflora, spung in Khmer, and strangler figs. Removing them now could bring the walls down.', ru: 'Гигантские деревья Та Прома — в основном тетрамелес (по-кхмерски спунг) и фикусы-душители. Если их убрать, стены могут рухнуть.' } },
  roundel: { rarity: 'rare', kind: 'strike', cost: 3, power: 270, art: 'e:roundel',
    name: { en: 'The Stone “Dinosaur”', ru: 'Каменный «динозавр»' },
    fact: { en: 'A small carving at Ta Prohm is said to show a stegosaurus. Scholars read it as a rhino, boar or chameleon on a leafy background.', ru: 'Говорят, что маленький рельеф в Та Проме изображает стегозавра. Учёные видят в нём носорога, кабана или хамелеона на фоне из листьев.' } },

  // ---- Day 2: Angkor Thom
  godsdemons: { rarity: 'rare', kind: 'sweep', cost: 5, power: 300, art: 'southgate',
    name: { en: 'Gods and Demons', ru: 'Боги и демоны' },
    fact: { en: 'Each gate causeway of Angkor Thom has 54 gods on one side and 54 demons on the other, all pulling a naga.', ru: 'У каждой дамбы Ангкор-Тхома 54 бога с одной стороны и 54 демона с другой, и все тянут нагу.' } },
  elephants: { rarity: 'rare', kind: 'strike', cost: 5, power: 400, art: 'elephants',
    name: { en: 'Royal Elephants', ru: 'Королевские слоны' },
    fact: { en: 'The Terrace of the Elephants was a parade platform, decorated with life-size elephants and garudas.', ru: 'Терраса слонов была платформой для парадов, украшенной слонами и гарудами в натуральную величину.' } },
  zhou: { rarity: 'epic', kind: 'energy', cost: 2, n: 6, art: 'e:scroll',
    name: { en: 'Zhou Daguan', ru: 'Чжоу Дагуань' },
    fact: { en: 'A Chinese envoy who lived at Angkor in 1296–97 and wrote the only eyewitness account of daily life in the city.', ru: 'Китайский посланник, живший в Ангкоре в 1296–1297 годах. Он оставил единственное свидетельство очевидца о повседневной жизни города.' } },

  // ---- Day 2: Bayon
  bayonface: { rarity: 'epic', kind: 'sweep', cost: 5, power: 380, art: 'bayon',
    name: { en: 'Face of the Bayon', ru: 'Лик Байона' },
    fact: { en: 'About 200 calm faces look out from 37 surviving towers. Nobody knows for sure whose faces they are.', ru: 'Около 200 спокойных лиц смотрят с 37 сохранившихся башен. Чьи это лица, точно не знает никто.' } },
  jayavarman: { rarity: 'legendary', kind: 'king', cost: 7, power: 450, art: 'preahkhan',
    name: { en: 'Jayavarman VII', ru: 'Джаяварман VII' },
    fact: { en: 'He drove out the Cham after 1177 and built Angkor Thom, the Bayon, Ta Prohm and Preah Khan. His inscriptions record 102 hospitals.', ru: 'Он изгнал тямов после 1177 года и построил Ангкор-Тхом, Байон, Та Пром и Пре Кан. В его надписях упомянуты 102 больницы.' } },

  // ---- Day 2: Banteay Srei
  ravana: { rarity: 'epic', kind: 'sweep', cost: 6, power: 420, art: 'banteaysrei',
    name: { en: 'Ravana', ru: 'Равана' },
    fact: { en: 'On a pediment of Banteay Srei, the many-headed, many-armed demon king Ravana shakes Mount Kailash, where Shiva sits.', ru: 'На фронтоне Бантеай Срей многоголовый и многорукий царь демонов Равана трясёт гору Кайлас, на которой сидит Шива.' } },

  // ---- Day 2: Preah Khan
  apsara: { rarity: 'common', kind: 'energy', cost: 1, n: 3, art: 'e:apsara',
    name: { en: 'Apsara Dancers', ru: 'Танцовщицы-апсары' },
    fact: { en: 'In the so-called Hall of Dancers at Preah Khan, a frieze of apsaras dances along the lintels.', ru: 'В так называемом Зале танцовщиц в Пре Кане по перемычкам танцует целый фриз апсар.' } },
  garuda: { rarity: 'rare', kind: 'strike', cost: 4, power: 310, art: 'e:garuda',
    name: { en: 'Garuda', ru: 'Гаруда' },
    fact: { en: 'Giant garudas, the bird-men who ride with Vishnu, hold nagas along the outer wall of Preah Khan.', ru: 'Гигантские гаруды — люди-птицы, спутники Вишну, — держат наг вдоль внешней стены Пре Кана.' } },

  // ---- Day 2: Neak Pean
  balaha: { rarity: 'epic', kind: 'heal', cost: 4, power: 500, art: 'neakpean',
    name: { en: 'Balaha the Horse', ru: 'Конь Балаха' },
    fact: { en: 'Beside the shrine of Neak Pean, the horse Balaha, a form of Lokeshvara, rescues shipwrecked merchants clinging to its body.', ru: 'Рядом со святилищем Неак Пеан конь Балаха, одна из форм Локешвары, спасает потерпевших кораблекрушение купцов, которые держатся за него.' } },

  // ---- Day 3
  gibbon: { rarity: 'rare', kind: 'strike', cost: 2, power: 210, art: 'gibbon',
    name: { en: 'Pileated Gibbon', ru: 'Хохлатый гиббон' },
    fact: { en: 'Gibbons are apes, not monkeys: no tail. The first pair was released back into the Angkor forest in 2013.', ru: 'Гиббоны — человекообразные обезьяны, у них нет хвоста. Первую пару выпустили обратно в лес Ангкора в 2013 году.' } },

  // ---- Day 4
  lingas: { rarity: 'rare', kind: 'energy', cost: 1, n: 4, art: 'kulen-lingas',
    name: { en: 'River of a Thousand Lingas', ru: 'Река тысячи лингамов' },
    fact: { en: 'On Phnom Kulen, carvings cover the bed of the river, so the water flowing down to Angkor runs over them first.', ru: 'На Пном-Кулене резьба покрывает дно реки, так что вода, текущая к Ангкору, сначала проходит по ней.' } },
  kulenbuddha: { rarity: 'epic', kind: 'shield', cost: 4, n: 2, art: 'kulen-buddha',
    name: { en: 'Reclining Buddha of Kulen', ru: 'Лежащий Будда Кулена' },
    fact: { en: 'Cambodia’s largest reclining Buddha, about 8 m long, is carved into a sandstone boulder on Phnom Kulen.', ru: 'Самый большой лежащий Будда Камбоджи, около 8 м длиной, высечен в глыбе песчаника на Пном-Кулене.' } },
  lidar: { rarity: 'epic', kind: 'pierce', cost: 5, power: 520, art: 'e:lidar',
    name: { en: 'LiDAR Laser', ru: 'Лидар' },
    fact: { en: 'Hundreds of thousands of laser pulses a second slip through the leaves, and the computer throws the trees away. What is left is the hidden ground.', ru: 'Сотни тысяч лазерных импульсов в секунду проскальзывают сквозь листву, а компьютер «убирает» деревья. Остаётся скрытая под ними земля.' } },
  mahendraparvata: { rarity: 'legendary', kind: 'sweep', cost: 7, power: 650, art: 'kulen-waterfall',
    name: { en: 'Mahendraparvata', ru: 'Махендрапарвата' },
    fact: { en: 'The lost capital on Phnom Kulen, where Jayavarman II was proclaimed universal ruler in 802. Lasers revealed its city grid in 2012 and 2015.', ru: 'Затерянная столица на Пном-Кулене, где в 802 году Джаявармана II провозгласили вселенским правителем. Лазеры открыли сетку её улиц в 2012 и 2015 годах.' } },
  bengmealea: { rarity: 'rare', kind: 'strike', cost: 4, power: 340, art: 'bengmealea',
    name: { en: 'Beng Mealea', ru: 'Бенг Мелеа' },
    fact: { en: 'A 12th-century temple left largely unrestored: you explore it over wooden walkways and fallen blocks.', ru: 'Храм XII века, почти не тронутый реставраторами: его осматривают по деревянным настилам и упавшим блокам.' } },
  sugarpalm: { rarity: 'common', kind: 'heal', cost: 3, power: 280, art: 'palmsugar',
    name: { en: 'Sugar Palm', ru: 'Сахарная пальма' },
    fact: { en: 'Climbers collect sap from the flowers of the sugar palm, then boil it down over wood fires into palm sugar.', ru: 'Сборщики забираются на сахарную пальму за соком из соцветий и уваривают его на дровяном огне в пальмовый сахар.' } },

  // ---- Day 5
  magawa: { rarity: 'legendary', kind: 'shield', cost: 4, n: 3, power: 250, art: 'herorat',
    name: { en: 'Magawa the HeroRAT', ru: 'Магава, крыса-герой' },
    fact: { en: 'Found 71 landmines and 38 other explosives in Cambodia, and in 2020 became the first animal other than a dog to win the PDSA Gold Medal.', ru: 'Нашёл в Камбодже 71 мину и 38 других взрывоопасных предметов, а в 2020 году первым из животных, кроме собак, получил Золотую медаль PDSA.' } },
  tonlesap: { rarity: 'epic', kind: 'sweep', cost: 6, power: 440, art: 'tonlesap',
    name: { en: 'The Great Lake', ru: 'Великое озеро' },
    fact: { en: 'In the rainy season the Tonle Sap grows about five times bigger, and its river flows backwards.', ru: 'В сезон дождей Тонлесап становится примерно в пять раз больше, а его река течёт вспять.' } },
  stilthouse: { rarity: 'common', kind: 'shield', cost: 2, n: 1, art: 'kampongphluk',
    name: { en: 'Stilt House', ru: 'Дом на сваях' },
    fact: { en: 'In Kampong Phluk, houses stand on stilts several metres tall, so the water can rise and fall beneath them.', ru: 'В Кампонг-Плуке дома стоят на сваях высотой в несколько метров, чтобы вода поднималась и опускалась под ними.' } },

  // ---- Day 6
  buddhas: { rarity: 'epic', kind: 'heal', cost: 5, power: 650, art: 'museum',
    name: { en: 'Gallery of a Thousand Buddhas', ru: 'Галерея тысячи Будд' },
    fact: { en: 'The Angkor National Museum keeps sculptures that are safer indoors than in the temples, including a whole gallery of Buddha images.', ru: 'В Национальном музее Ангкора хранятся скульптуры, которым безопаснее в залах, чем в храмах, и среди них целая галерея изображений Будды.' } },
};

export const cardIds = Object.keys(cards);
