// Guardians of Angkor — Erik's missions.
//
// One mission per place. Each mission has three main quests (one lotus each).
// Three lotuses open the mission chest, which holds the place's cards.
// `bonus` quests give extra trophies; `riddles` feed the battle mode.
// Every answer here comes from the verified dossiers and articles.
//
// Quest types:
//   spot  — find something on site; optional photo proof goes to the journal
//   quiz  — multiple choice, `answer` is the index of the right option
//   myth  — "legend or fact?"; `truth` says whether the claim is true
//   count — count something; there is no single right answer, any honest count wins
//
// `slot` is where the mission appears on the site (see js/game/registry.js).

const o = (en, ru) => ({ en, ru });

export const missions = [
  // ======================================================== DAY 1
  {
    id: 'siemreap', day: 1, place: 'kandal', slot: 'missions:1', chest: 'wooden', cards: ['amok', 'market'],
    title: o('First steps in Siem Reap', 'Первые шаги в Сиемреапе'),
    quests: [
      { id: 'sr-thanks', type: 'spot', text: o('Say “thank you” in Khmer, aw kohn, to someone today. Did you get a smile back?', 'Скажи сегодня кому-нибудь «спасибо» по-кхмерски — «ор кун». Тебе улыбнулись в ответ?'),
        done: o('I said it', 'Сказал'), fact: o('Khmer is one of the oldest written languages of South-East Asia.', 'Кхмерский — один из древнейших письменных языков Юго-Восточной Азии.') },
      { id: 'sr-script', type: 'spot', photo: true, text: o('Find a shop sign in Khmer script. Compare it with a Thai sign in your head: can you see the family resemblance?', 'Найди вывеску на кхмерском. Сравни её мысленно с тайской: видишь семейное сходство?'),
        fact: o('The Thai and Lao alphabets were developed from Khmer models.', 'Тайский и лаосский алфавиты появились на основе кхмерского.') },
      { id: 'sr-quiz', type: 'quiz', q: o('You pay with a dollar note for something that costs 75 cents. What comes back as change?', 'Ты платишь долларом за то, что стоит 75 центов. Чем тебе дадут сдачу?'),
        options: [o('Cambodian riel', 'Камбоджийскими риелями'), o('Thai baht', 'Тайскими батами'), o('US cents', 'Американскими центами')], answer: 0,
        explain: o('Prices are in dollars, but change under a dollar usually comes in riel. About 4,000 riel make a dollar.', 'Цены в долларах, но сдачу меньше доллара обычно дают в риелях. Доллар — это около 4000 риелей.') },
    ],
    bonus: [
      { id: 'sr-count', type: 'count', text: o('Count the tuk-tuks you see on the walk from the hotel to the Old Market.', 'Посчитай тук-туки по дороге от отеля до Старого рынка.'), reveal: o('Nobody knows the real number. That is why you are the one counting.', 'Точного числа не знает никто. Поэтому считаешь ты.') },
    ],
    riddles: [
      { type: 'quiz', q: o('How do you say “thank you” in Khmer?', 'Как сказать «спасибо» по-кхмерски?'), options: [o('aw kohn', 'ор кун'), o('sawasdee', 'савасди'), o('chum reap suor', 'чум рип суа')], answer: 0 },
      { type: 'quiz', q: o('The earliest dated inscription in Khmer comes from which century?', 'Из какого века самая ранняя датированная надпись на кхмерском?'), options: [o('7th century', 'VII век'), o('12th century', 'XII век'), o('19th century', 'XIX век')], answer: 0 },
    ],
  },

  // ======================================================== DAY 2
  {
    id: 'angkorwat', day: 2, place: 'angkorwat', slot: 'place:angkorwat', chest: 'naga', cards: ['suryavarman', 'vishnu', 'morimoto'],
    title: o('Angkor Wat', 'Ангкор-Ват'),
    quests: [
      { id: 'aw-king', type: 'spot', photo: true, text: o('In the south-west gallery, find King Suryavarman II sitting under fifteen parasols.', 'В юго-западной галерее найди короля Сурьявармана II, сидящего под пятнадцатью зонтами.'),
        fact: o('He built the largest religious monument on Earth in roughly four decades.', 'Он построил крупнейший религиозный памятник на Земле примерно за сорок лет.') },
      { id: 'aw-quiz', type: 'quiz', q: o('Almost every Khmer temple faces east. Which way does Angkor Wat face?', 'Почти все кхмерские храмы смотрят на восток. А куда смотрит Ангкор-Ват?'),
        options: [o('North', 'На север'), o('West', 'На запад'), o('South', 'На юг')], answer: 1,
        explain: o('West: the direction linked with Vishnu and with death. That is one reason historians think it was also the king’s funerary temple.', 'На запад — в сторону, связанную с Вишну и со смертью. Поэтому историки считают его ещё и погребальным храмом короля.') },
      { id: 'aw-myth', type: 'myth', claim: o('Henri Mouhot discovered Angkor in 1860.', 'Анри Муо открыл Ангкор в 1860 году.'), truth: false,
        explain: o('Khmer monks never left. Zhou Daguan described Angkor in 1296–97 and a Portuguese friar visited around 1586. Mouhot only made it famous in Europe.', 'Кхмерские монахи никуда не уходили. Чжоу Дагуань описал Ангкор в 1296–1297 годах, португальский монах побывал здесь около 1586-го. Муо лишь прославил его в Европе.') },
    ],
    bonus: [
      { id: 'aw-demons', type: 'count', text: o('In the Churning of the Ocean of Milk, count the demons pulling on one side.', 'На рельефе Пахтанья Молочного океана посчитай демонов, тянущих с одной стороны.'), reveal: o('The relief runs for about 49 metres. Why were both gods and demons needed for the job?', 'Рельеф тянется примерно на 49 метров. Как думаешь, зачем для этой работы нужны и боги, и демоны?') },
      { id: 'aw-turtle', type: 'spot', text: o('In the same relief, find the turtle under the mountain.', 'На том же рельефе найди черепаху под горой.') },
      { id: 'aw-samurai', type: 'spot', text: o('Ask the guide to show you the Japanese ink inscription from 1632 on a pillar.', 'Попроси гида показать японскую надпись тушью 1632 года на колонне.') },
    ],
    riddles: [
      { type: 'quiz', q: o('Which god was Angkor Wat built for?', 'Для какого бога построили Ангкор-Ват?'), options: [o('Shiva', 'Шива'), o('Vishnu', 'Вишну'), o('Indra', 'Индра')], answer: 1 },
      { type: 'quiz', q: o('What do Angkor Wat’s five towers stand for?', 'Что означают пять башен Ангкор-Вата?'), options: [o('The five peaks of Mount Meru', 'Пять вершин горы Меру'), o('Five kings', 'Пять королей'), o('Five rivers', 'Пять рек')], answer: 0 },
      { type: 'quiz', q: o('About how many devatas are carved on Angkor Wat?', 'Сколько примерно деват вырезано на Ангкор-Вате?'), options: [o('About 180', 'Около 180'), o('About 1,800', 'Около 1800'), o('About 18,000', 'Около 18 000')], answer: 1 },
      { type: 'quiz', q: o('Where did the sandstone for Angkor Wat come from?', 'Откуда привезли песчаник для Ангкор-Вата?'), options: [o('Quarries at the foot of Phnom Kulen', 'Из каменоломен у подножия Пном-Кулена'), o('The seashore', 'С морского берега'), o('India', 'Из Индии')], answer: 0 },
      { type: 'quiz', q: o('How long is the Churning of the Ocean of Milk relief?', 'Какой длины рельеф Пахтанья Молочного океана?'), options: [o('About 9 m', 'Около 9 м'), o('About 49 m', 'Около 49 м'), o('About 490 m', 'Около 490 м')], answer: 1 },
      { type: 'myth', claim: o('Angkor Wat was built by giants in a single night.', 'Ангкор-Ват построили великаны за одну ночь.'), truth: false },
    ],
  },
  {
    id: 'taprohm', day: 2, place: 'taprohm', slot: 'place:taprohm', chest: 'gold', cards: ['spung', 'roundel'],
    title: o('Ta Prohm', 'Та Пром'),
    quests: [
      { id: 'tp-door', type: 'spot', photo: true, text: o('Find a doorway where roots pour over the lintel like a frozen waterfall.', 'Найди дверной проём, где корни стекают по перемычке, как застывший водопад.'),
        fact: o('Removing the trees now could bring the walls down, so conservators balance one against the other.', 'Если убрать деревья, стены могут рухнуть, поэтому реставраторы ищут равновесие.') },
      { id: 'tp-quiz', type: 'quiz', q: o('Jayavarman VII dedicated Ta Prohm to…', 'Джаяварман VII посвятил Та Пром…'),
        options: [o('his mother', 'своей матери'), o('his father', 'своему отцу'), o('his teacher', 'своему учителю')], answer: 0,
        explain: o('His mother, portrayed as the goddess of wisdom. Five years later he founded Preah Khan for his father.', 'Своей матери, изображённой в образе богини мудрости. А через пять лет он основал Пре Кан в честь отца.') },
      { id: 'tp-myth', type: 'myth', claim: o('A carving here shows a stegosaurus, so the Khmer must have seen dinosaurs.', 'Рельеф здесь изображает стегозавра, значит, кхмеры видели динозавров.'), truth: false,
        explain: o('Scholars read the animal as a rhino, boar or chameleon; the “plates” match the leafy backgrounds of the neighbouring carvings. Go and decide for yourself.', 'Учёные видят в нём носорога, кабана или хамелеона, а «пластины» похожи на лиственный фон соседних рельефов. Посмотри и реши сам.') },
    ],
    bonus: [
      { id: 'tp-roundel', type: 'spot', photo: true, text: o('Find the so-called “stegosaurus” carving near the west gate.', 'Найди так называемого «стегозавра» у западных ворот.') },
      { id: 'tp-first', type: 'count', text: o('Pick one tree on a wall. How tall do you think it is, in metres?', 'Выбери одно дерево на стене. Как думаешь, какой оно высоты в метрах?'), reveal: o('The temple is about 840 years old. The wall came first: the trees grew on it after people left.', 'Храму около 840 лет. Сначала была стена: деревья выросли на ней, когда люди ушли.') },
    ],
    riddles: [
      { type: 'quiz', q: o('How many dancers does the Ta Prohm stele list?', 'Сколько танцовщиц перечислено на стеле Та Прома?'), options: [o('61', '61'), o('615', '615'), o('6,150', '6150')], answer: 1 },
      { type: 'quiz', q: o('Which film was shot at Ta Prohm in 2001?', 'Какой фильм снимали в Та Проме в 2001 году?'), options: [o('Lara Croft: Tomb Raider', 'Лара Крофт: Расхитительница гробниц'), o('Jurassic Park', 'Парк юрского периода'), o('Indiana Jones', 'Индиана Джонс')], answer: 0 },
    ],
  },
  {
    id: 'angkorthom', day: 2, place: 'southgate', slot: 'place:angkorthom', chest: 'gold', cards: ['godsdemons', 'elephants', 'zhou'],
    title: o('Angkor Thom', 'Ангкор-Тхом'),
    quests: [
      { id: 'at-faces', type: 'spot', photo: true, text: o('At the South Gate, compare a god and a demon on the causeway. Which one has calm almond eyes, and which one frowns with round eyes?', 'У Южных ворот сравни бога и демона на дамбе. У кого спокойные миндалевидные глаза, а кто хмурится круглыми глазами?'),
        fact: o('The causeway is the Churning of the Ocean of Milk turned into a bridge.', 'Эта дамба — Пахтанье Молочного океана, превращённое в мост.') },
      { id: 'at-quiz', type: 'quiz', q: o('How many gods line one side of the South Gate causeway?', 'Сколько богов стоит с одной стороны дамбы у Южных ворот?'),
        options: [o('24', '24'), o('54', '54'), o('108', '108')], answer: 1, explain: o('54 gods on one side, 54 demons on the other.', '54 бога с одной стороны и 54 демона с другой.') },
      { id: 'at-myth', type: 'myth', claim: o('The Terrace of the Leper King is named after a king who had leprosy.', 'Террасу Прокажённого короля назвали в честь короля, болевшего проказой.'), truth: false,
        explain: o('The name comes from a statue whose stone was discoloured and covered in lichen. It probably shows Yama, the god of death.', 'Название пошло от статуи, камень которой потемнел и покрылся лишайником. Скорее всего, это Яма, бог смерти.') },
    ],
    bonus: [
      { id: 'at-trunk', type: 'spot', text: o('On the gate tower, find the three-headed elephant picking lotus flowers with its trunks.', 'На башне ворот найди трёхголового слона, срывающего хоботами лотосы.') },
      { id: 'at-hidden', type: 'spot', text: o('At the Terrace of the Leper King, find the hidden inner wall with rows of carved figures.', 'У Террасы Прокажённого короля найди скрытую внутреннюю стену с рядами резных фигур.') },
    ],
    riddles: [
      { type: 'quiz', q: o('Who sacked the Khmer capital in 1177?', 'Кто разграбил кхмерскую столицу в 1177 году?'), options: [o('The Cham', 'Тямы'), o('The Mongols', 'Монголы'), o('The French', 'Французы')], answer: 0 },
      { type: 'quiz', q: o('Where did Zhou Daguan come from?', 'Откуда приехал Чжоу Дагуань?'), options: [o('China', 'Из Китая'), o('Japan', 'Из Японии'), o('Portugal', 'Из Португалии')], answer: 0 },
      { type: 'quiz', q: o('The three-headed elephant on the gates is the mount of which god?', 'Трёхголовый слон на воротах — это скакун какого бога?'), options: [o('Indra', 'Индры'), o('Vishnu', 'Вишну'), o('Shiva', 'Шивы')], answer: 0 },
      { type: 'quiz', q: o('How long is each side of Angkor Thom’s wall?', 'Какой длины каждая сторона стены Ангкор-Тхома?'), options: [o('About 300 m', 'Около 300 м'), o('About 3 km', 'Около 3 км'), o('About 30 km', 'Около 30 км')], answer: 1 },
    ],
  },
  {
    id: 'bayon', day: 2, place: 'bayon', slot: 'place:bayon', chest: 'naga', cards: ['bayonface', 'jayavarman'],
    title: o('Bayon', 'Байон'),
    quests: [
      { id: 'by-count', type: 'count', main: true, text: o('On the upper terrace, find one spot and count how many faces you can see at once.', 'На верхней террасе найди одну точку и посчитай, сколько лиц видно сразу.'),
        reveal: o('There are roughly 200 faces on 37 surviving towers. Nobody can give an exact number, because many are lost or damaged.', 'Всего около 200 лиц на 37 сохранившихся башнях. Точного числа не знает никто: многие лица утрачены или повреждены.') },
      { id: 'by-quiz', type: 'quiz', q: o('In the battle reliefs, how can you tell Cham soldiers from Khmer ones?', 'Как на рельефах битвы отличить тямских воинов от кхмерских?'),
        options: [o('Their helmets look like upturned flowers', 'Их шлемы похожи на перевёрнутые цветы'), o('They ride camels', 'Они едут на верблюдах'), o('They carry guns', 'У них ружья')], answer: 0,
        explain: o('Look for them in the naval battle on the Tonle Sap.', 'Ищи их в морской битве на Тонлесапе.') },
      { id: 'by-myth', type: 'myth', claim: o('There are exactly 216 faces, and each one is a portrait of King Jayavarman VII.', 'Здесь ровно 216 лиц, и каждое — портрет короля Джаявармана VII.'), truth: false,
        explain: o('No exact count is possible. The faces may be the bodhisattva Lokeshvara, the king, or both: scholars still disagree.', 'Точно посчитать невозможно. Лица могут изображать бодхисаттву Локешвару, короля или обоих сразу — учёные спорят до сих пор.') },
    ],
    bonus: [
      { id: 'by-cock', type: 'spot', photo: true, text: o('In the outer gallery, find the cockfight and the woman cooking over a fire.', 'Во внешней галерее найди петушиный бой и женщину, которая готовит на огне.') },
      { id: 'by-detective', type: 'spot', text: o('Detective task: the main Buddha was smashed by a later king and hidden in a shaft for 700 years. Find one clue in the stone that someone changed the temple after it was built.', 'Задание детектива: главного Будду разбил более поздний король и спрятал в шахте на 700 лет. Найди в камне хотя бы одну улику, что храм переделывали после постройки.') },
    ],
    riddles: [
      { type: 'quiz', q: o('About how many faces are on the Bayon?', 'Сколько примерно лиц на Байоне?'), options: [o('About 20', 'Около 20'), o('About 200', 'Около 200'), o('About 2,000', 'Около 2000')], answer: 1 },
      { type: 'quiz', q: o('Where was the Bayon’s great Buddha found in 1933?', 'Где нашли большого Будду Байона в 1933 году?'), options: [o('In a shaft under the central shrine', 'В шахте под центральным святилищем'), o('At the bottom of the moat', 'На дне рва'), o('In a museum in Paris', 'В парижском музее')], answer: 0 },
      { type: 'quiz', q: o('How many face towers survive at the Bayon?', 'Сколько башен с лицами сохранилось на Байоне?'), options: [o('17', '17'), o('37', '37'), o('77', '77')], answer: 1 },
    ],
  },
  {
    id: 'banteaysrei', day: 2, place: 'banteaysrei', slot: 'place:banteaysrei', chest: 'gold', cards: ['ravana'],
    title: o('Banteay Srei', 'Бантеай Срей'),
    quests: [
      { id: 'bs-ravana', type: 'count', main: true, text: o('Find the pediment where Ravana shakes Mount Kailash. Count his heads and his arms.', 'Найди фронтон, где Равана трясёт гору Кайлас. Посчитай его головы и руки.'),
        reveal: o('Shiva sits calmly on top of the mountain while the demon king shakes it.', 'Шива спокойно сидит на вершине горы, пока царь демонов её трясёт.') },
      { id: 'bs-quiz', type: 'quiz', q: o('Who founded Banteay Srei?', 'Кто основал Бантеай Срей?'),
        options: [o('A king', 'Король'), o('A Brahmin adviser to the king', 'Брахман, советник короля'), o('A French archaeologist', 'Французский археолог')], answer: 1,
        explain: o('The Brahmin Yajnavaraha and his brother. It was consecrated on 22 April 967.', 'Брахман Яджнавараха и его брат. Храм освятили 22 апреля 967 года.') },
      { id: 'bs-myth', type: 'myth', claim: o('It was built by women, which is why it is called the citadel of women.', 'Его построили женщины, поэтому он называется «цитаделью женщин».'), truth: false,
        explain: o('No evidence supports that. The name is modern and may refer to its many graceful devatas.', 'Доказательств этому нет. Название современное и, возможно, связано с множеством изящных деват.') },
    ],
    bonus: [
      { id: 'bs-heist', type: 'spot', text: o('In 1923 a 22-year-old Frenchman, André Malraux, was arrested for cutting devatas out of these walls. Find a devata and decide what you would say to him.', 'В 1923 году 22-летнего француза Андре Мальро арестовали за то, что он вырезал деват из этих стен. Найди девату и реши, что бы ты ему сказал.') },
      { id: 'bs-door', type: 'spot', text: o('Walk through a doorway here. Did you have to stoop?', 'Пройди через здешний дверной проём. Пришлось пригнуться?') },
    ],
    riddles: [
      { type: 'quiz', q: o('What colour is the stone of Banteay Srei?', 'Какого цвета камень Бантеай Срей?'), options: [o('Grey', 'Серого'), o('Pink', 'Розового'), o('Black', 'Чёрного')], answer: 1 },
      { type: 'quiz', q: o('In which year was Banteay Srei consecrated?', 'В каком году освятили Бантеай Срей?'), options: [o('767', '767'), o('967', '967'), o('1167', '1167')], answer: 1 },
    ],
  },
  {
    id: 'preahkhan', day: 2, place: 'preahkhan', slot: 'place:preahkhan', chest: 'gold', cards: ['apsara', 'garuda'],
    title: o('Preah Khan', 'Пре Кан'),
    quests: [
      { id: 'pk-doors', type: 'spot', photo: true, text: o('Stand in the central corridor and look down the line of doorways. Do they get smaller towards the centre?', 'Встань в центральном коридоре и посмотри вдоль ряда дверей. Они становятся меньше к центру?'),
        fact: o('The doorways shrink as you approach the heart of the temple.', 'Проёмы уменьшаются по мере приближения к сердцу храма.') },
      { id: 'pk-quiz', type: 'quiz', q: o('Jayavarman VII’s inscriptions record how many hospitals?', 'Сколько больниц упомянуто в надписях Джаявармана VII?'),
        options: [o('12', '12'), o('102', '102'), o('1,002', '1002')], answer: 1, explain: o('102 hospitals and 121 rest houses along the roads: a health network eight centuries ago.', '102 больницы и 121 дом для путников вдоль дорог — сеть здравоохранения восемь веков назад.') },
      { id: 'pk-myth', type: 'myth', claim: o('The king kept a magic sacred sword here, which gave the temple its name.', 'Король хранил здесь волшебный священный меч, отсюда и название храма.'), truth: false,
        explain: o('“Preah Khan” is a later name. The ancient name on its stele is Nagara Jayasri, “holy city of victory”.', '«Пре Кан» — более позднее название. На стеле храма записано древнее имя: Нагара Джаяшри, «священный город победы».') },
    ],
    bonus: [
      { id: 'pk-columns', type: 'spot', text: o('Find the two-storey building with round columns, north of the main axis. Nothing else like it survives in Khmer architecture.', 'Найди двухэтажное здание с круглыми колоннами к северу от главной оси. Ничего похожего в кхмерской архитектуре больше нет.') },
      { id: 'pk-niche', type: 'spot', text: o('Find a niche where a Buddha image was chiselled away on purpose.', 'Найди нишу, из которой изображение Будды намеренно стесали.') },
    ],
    riddles: [
      { type: 'quiz', q: o('Preah Khan was dedicated to Jayavarman VII’s…', 'Пре Кан посвящён… Джаявармана VII'), options: [o('father', 'отцу'), o('mother', 'матери'), o('son', 'сыну')], answer: 0 },
      { type: 'quiz', q: o('What does Preah Khan’s ancient name, Nagara Jayasri, mean?', 'Что значит древнее имя Пре Кана, Нагара Джаяшри?'), options: [o('Holy city of victory', 'Священный город победы'), o('Sacred sword', 'Священный меч'), o('House of dancers', 'Дом танцовщиц')], answer: 0 },
    ],
  },
  {
    id: 'neakpean', day: 2, place: 'neakpean', slot: 'place:neakpean', chest: 'silver', cards: ['balaha'],
    title: o('Neak Pean', 'Неак Пеан'),
    quests: [
      { id: 'np-horse', type: 'spot', photo: true, text: o('Find Balaha the horse and the tiny merchants clinging to it.', 'Найди коня Балаху и крошечных купцов, которые за него держатся.'),
        fact: o('Balaha is a form of Lokeshvara, rescuing shipwrecked merchants.', 'Балаха — одна из форм Локешвары, спасающая потерпевших кораблекрушение купцов.') },
      { id: 'np-quiz', type: 'quiz', q: o('Water flowed out through four spouts. Which of these was NOT one of them?', 'Вода вытекала через четыре желоба. Какого из этих желобов НЕ было?'),
        options: [o('Elephant', 'Слон'), o('Lion', 'Лев'), o('Tiger', 'Тигр'), o('Horse', 'Конь')], answer: 2, explain: o('A human head, a horse, a lion and an elephant.', 'Человеческая голова, конь, лев и слон.') },
      { id: 'np-myth', type: 'myth', claim: o('The water here still cures any illness.', 'Здешняя вода до сих пор лечит любую болезнь.'), truth: false,
        explain: o('The healing waters are an ancient religious idea, not a medical one.', 'Целебная вода — древняя религиозная идея, а не медицинский факт.') },
    ],
    bonus: [
      { id: 'np-fifth', type: 'spot', text: o('Design a fifth spout: which animal, and what power would its water have? Tell the family.', 'Придумай пятый желоб: какое животное и какая сила будет у его воды? Расскажи семье.'), done: o('Told them', 'Рассказал') },
    ],
    riddles: [
      { type: 'quiz', q: o('What does “Neak Pean” mean?', 'Что значит «Неак Пеан»?'), options: [o('Entwined serpents', 'Переплетённые змеи'), o('Healing lake', 'Целебное озеро'), o('Four horses', 'Четыре коня')], answer: 0 },
    ],
  },

  // ======================================================== DAY 3
  {
    id: 'canopy', day: 2, slot: 'missions:2', chest: 'silver', cards: ['gibbon'],
    title: o('Voices in the canopy', 'Голоса в кронах'),
    quests: [
      { id: 'cn-duet', type: 'spot', text: o('Listen for the gibbon duet: a loud, rising, whooping call from the canopy, usually in the early morning.', 'Прислушайся к дуэту гиббонов: громкий, нарастающий, ухающий крик из крон, обычно рано утром.'),
        done: o('Heard it', 'Слышал'), fact: o('Mated pairs sing duets, which may help them defend their territory.', 'Пары поют дуэтом — возможно, так они защищают свою территорию.') },
      { id: 'cn-quiz', type: 'quiz', q: o('Gibbons are…', 'Гиббоны — это…'),
        options: [o('apes', 'человекообразные обезьяны'), o('monkeys', 'мартышки'), o('lemurs', 'лемуры')], answer: 0, explain: o('Apes have no tail and swing arm over arm.', 'У человекообразных обезьян нет хвоста, и они перемахивают с руки на руку.') },
      { id: 'cn-birds', type: 'count', main: true, text: o('Look up, not down. Count how many different birds you see or hear between the temples.', 'Смотри вверх, а не вниз. Посчитай, сколько разных птиц ты увидел или услышал между храмами.'),
        reveal: o('This forest is one of the largest protected green spaces in the region, and it is getting wilder.', 'Этот лес — одна из крупнейших охраняемых зелёных зон региона, и он становится всё более диким.') },
    ],
    riddles: [
      { type: 'quiz', q: o('When were the first pileated gibbons released back into the Angkor forest?', 'Когда первых хохлатых гиббонов выпустили обратно в лес Ангкора?'), options: [o('1993', '1993'), o('2013', '2013'), o('2023', '2023')], answer: 1 },
    ],
  },
  {
    id: 'artcity', day: 3, place: 'theam', slot: 'missions:3', chest: 'wooden', cards: [],
    title: o('Lacquer and a grand hotel', 'Лак и большой отель'),
    quests: [
      { id: 'ac-layers', type: 'count', main: true, text: o('At Theam’s, ask how many layers of lacquer one piece needs and how long each layer takes to dry. Write the number of layers.', 'У Theam’s спроси, сколько слоёв лака нужно для одной работы и сколько сохнет каждый слой. Запиши число слоёв.'),
        reveal: o('Now work out how many weeks one painting takes.', 'А теперь посчитай, сколько недель занимает одна картина.') },
      { id: 'ac-lift', type: 'spot', photo: true, text: o('At Raffles, find the old wrought-iron lift.', 'В Raffles найди старый кованый лифт.'),
        fact: o('The hotel says it is the oldest lift in Indochina.', 'По словам отеля, это старейший лифт в Индокитае.') },
      { id: 'ac-quiz', type: 'quiz', q: o('When did the Grand Hotel d’Angkor open?', 'Когда открылся Grand Hotel d’Angkor?'),
        options: [o('1902', '1902'), o('1932', '1932'), o('1972', '1972')], answer: 1, explain: o('1932. It reopened as the Raffles Grand Hotel d’Angkor on 30 December 1997.', 'В 1932 году. Как Raffles Grand Hotel d’Angkor он вновь открылся 30 декабря 1997-го.') },
    ],
    bonus: [
      { id: 'ac-shade', type: 'count', text: o('Stand inside a building with tall shutters for a minute, then outside in the sun. How many degrees cooler do you think it is inside?', 'Постой минуту в здании с высокими ставнями, а потом на солнце. Как думаешь, на сколько градусов внутри прохладнее?'), reveal: o('Thick walls, high ceilings and shutters were the air conditioning of 1930.', 'Толстые стены, высокие потолки и ставни были кондиционером 1930-х.') },
    ],
    riddles: [
      { type: 'quiz', q: o('What is lacquer painting made of?', 'Из чего делают лаковую живопись?'), options: [o('Layers of natural resin', 'Из слоёв природной смолы'), o('Oil paint', 'Из масляной краски'), o('Plastic', 'Из пластика')], answer: 0 },
    ],
  },

  // ======================================================== DAY 4
  {
    id: 'lidarlab', day: 4, slot: 'missions:4', chest: 'naga', cards: ['lidar', 'mahendraparvata'],
    title: o('Laser lab: the city under the trees', 'Лазерная лаборатория: город под деревьями'),
    anywhere: true,
    quests: [
      { id: 'll-quiz1', type: 'quiz', q: o('What does LiDAR stand for?', 'Как расшифровывается LiDAR?'),
        options: [o('Light Detection and Ranging', 'Light Detection and Ranging — обнаружение и измерение расстояния светом'), o('Laser Digging and Radar', 'Laser Digging and Radar — лазерные раскопки и радар'), o('Long-Distance Archaeology Robot', 'Long-Distance Archaeology Robot — робот-археолог')], answer: 0,
        explain: o('An aircraft fires hundreds of thousands of laser pulses a second; a few slip through the leaves to the ground.', 'Самолёт или вертолёт посылает сотни тысяч лазерных импульсов в секунду, и некоторые проскальзывают сквозь листву до земли.') },
      { id: 'll-myth', type: 'myth', claim: o('LiDAR digs up the ground to find buried walls.', 'Лидар раскапывает землю, чтобы найти засыпанные стены.'), truth: false,
        explain: o('LiDAR does not dig. Every feature must still be checked on the ground: archaeologists call it “ground-truthing”.', 'Лидар ничего не копает. Каждую находку потом проверяют на месте — археологи называют это «проверкой на земле».') },
      { id: 'll-quiz2', type: 'quiz', q: o('In which year was Jayavarman II proclaimed universal ruler on Mahendraparvata?', 'В каком году Джаявармана II провозгласили вселенским правителем на Махендрапарвате?'),
        options: [o('802', '802'), o('1113', '1113'), o('1432', '1432')], answer: 0, explain: o('The Sdok Kak Thom stele, carved in 1052, tells the story; the year 802 comes from other inscriptions.', 'Об этом рассказывает стела Сдок Как Тхом 1052 года, а сам 802 год известен из других надписей.') },
    ],
    bonus: [
      { id: 'll-phone', type: 'spot', text: o('Check: does anyone’s phone in the family have a LiDAR scanner? Some phones use one for AR apps and portrait photos.', 'Проверь: есть ли у кого-то в семье телефон с лидаром? Некоторые телефоны используют его для AR и портретных фото.'), done: o('Checked', 'Проверил') },
    ],
    riddles: [
      { type: 'quiz', q: o('Light travels about 30 cm in…', 'Свет проходит около 30 см за…'), options: [o('a billionth of a second', 'миллиардную долю секунды'), o('a thousandth of a second', 'тысячную долю секунды'), o('one second', 'одну секунду')], answer: 0 },
      { type: 'quiz', q: o('What is Prasat Rong Chen?', 'Что такое Прасат Ронг Чен?'), options: [o('The earliest known pyramid temple of the Angkor region', 'Самый ранний известный храм-пирамида в районе Ангкора'), o('A royal hospital', 'Королевская больница'), o('A reservoir', 'Водохранилище')], answer: 0 },
      { type: 'quiz', q: o('In 2018, LiDAR revealed more than 60,000 structures of which civilisation?', 'В 2018 году лидар открыл больше 60 000 построек какой цивилизации?'), options: [o('The Maya', 'Майя'), o('The Romans', 'Римлян'), o('The Vikings', 'Викингов')], answer: 0 },
    ],
  },
  {
    id: 'kulen', day: 4, place: 'preahangthom', slot: 'missions:4', chest: 'gold', cards: ['lingas', 'kulenbuddha'], option: ['A', 'B'],
    title: o('Phnom Kulen', 'Пном-Кулен'),
    quests: [
      { id: 'kl-lingas', type: 'spot', photo: true, text: o('Find carvings on the riverbed, under the clear water.', 'Найди резьбу на дне реки, под прозрачной водой.'),
        fact: o('Kulen is the source of the rivers that water the Angkor plain, and of the sandstone its temples are made of.', 'Кулен — исток рек, питающих равнину Ангкора, и источник песчаника для её храмов.') },
      { id: 'kl-quiz', type: 'quiz', q: o('About how long is the reclining Buddha of Preah Ang Thom?', 'Какой длины лежащий Будда в Пре Анг Тхоме?'),
        options: [o('About 2 m', 'Около 2 м'), o('About 8 m', 'Около 8 м'), o('About 80 m', 'Около 80 м')], answer: 1, explain: o('About 8 m, carved into a sandstone boulder: the largest reclining Buddha in Cambodia.', 'Около 8 м, высечен в глыбе песчаника — самый большой лежащий Будда Камбоджи.') },
      { id: 'kl-shoes', type: 'spot', text: o('At the Buddha, take off your shoes and notice what other visitors do there. It is still an active pilgrimage site.', 'У Будды сними обувь и посмотри, что делают другие посетители. Это до сих пор действующее место паломничества.'),
        done: o('Done', 'Сделал') },
    ],
    riddles: [
      { type: 'quiz', q: o('Mahendraparvata means…', 'Махендрапарвата значит…'), options: [o('the mountain of the great Indra', 'гора великого Индры'), o('the lost city', 'затерянный город'), o('the river of lingas', 'река лингамов')], answer: 0 },
    ],
  },
  {
    id: 'bengmealea', day: 4, place: 'bengmealea', slot: 'missions:4', chest: 'silver', cards: ['bengmealea'],
    title: o('Beng Mealea', 'Бенг Мелеа'),
    quests: [
      { id: 'bm-walk', type: 'spot', photo: true, text: o('Find a place where a tree is holding up fallen blocks.', 'Найди место, где дерево держит упавшие блоки.') },
      { id: 'bm-quiz', type: 'quiz', q: o('Why does Beng Mealea look so different from Angkor Wat?', 'Почему Бенг Мелеа так не похож на Ангкор-Ват?'),
        options: [o('It has been left largely unrestored', 'Его почти не реставрировали'), o('It was built last century', 'Его построили в прошлом веке'), o('It is made of wood', 'Он деревянный')], answer: 0 },
      { id: 'bm-count', type: 'count', main: true, text: o('Count the wooden walkway stairs you climb.', 'Посчитай ступени деревянных настилов, по которым поднимаешься.'), reveal: o('Imagine exploring it before the walkways existed.', 'Представь, каково было исследовать храм до того, как появились настилы.') },
    ],
    riddles: [],
  },
  {
    id: 'countryside', day: 4, place: 'countryside', slot: 'missions:4', chest: 'silver', cards: ['sugarpalm'], option: ['C'],
    title: o('Village life', 'Деревенская жизнь'),
    quests: [
      { id: 'cs-spirit', type: 'spot', photo: true, text: o('Spot a spirit house: a small shrine on a post outside a home or shop, with fruit, incense or drinks.', 'Найди дом духов — маленький алтарь на столбе у дома или магазина, с фруктами, благовониями или напитками.') },
      { id: 'cs-quiz', type: 'quiz', q: o('How is palm sugar made?', 'Как делают пальмовый сахар?'),
        options: [o('Sap from the palm’s flowers is boiled down', 'Сок из соцветий пальмы уваривают'), o('Coconuts are crushed', 'Давят кокосы'), o('Sugar cane is dried', 'Сушат сахарный тростник')], answer: 0 },
      { id: 'cs-krama', type: 'count', main: true, text: o('Ask a market seller how many uses of the krama scarf they know.', 'Спроси продавца на рынке, сколько способов носить или использовать краму он знает.'),
        reveal: o('Sun hat, towel, baby sling, bag, skirt, belt… did they beat that list?', 'Шляпа, полотенце, слинг, сумка, юбка, пояс… Продавец знает больше?') },
    ],
    riddles: [
      { type: 'quiz', q: o('Why are traditional Khmer houses raised on posts?', 'Зачем традиционные кхмерские дома поднимают на сваи?'), options: [o('To stay above floodwater and catch the breeze', 'Чтобы быть выше паводка и ловить ветер'), o('To scare away tigers', 'Чтобы отпугивать тигров'), o('Because of a royal law', 'Так велит королевский закон')], answer: 0 },
    ],
  },

  // ======================================================== DAY 5
  {
    id: 'apopo', day: 5, place: 'apopo', slot: 'missions:5', chest: 'naga', cards: ['magawa'],
    title: o('The HeroRATs', 'Крысы-герои'),
    quests: [
      { id: 'ap-click', type: 'spot', text: o('Watch the handler’s clicker. Spot the exact moment the rat earns its reward.', 'Следи за кликером кинолога. Поймай момент, когда крыса заслуживает награду.'),
        done: o('Spotted it', 'Поймал') },
      { id: 'ap-quiz', type: 'quiz', q: o('Why don’t the rats set off the mines?', 'Почему крысы не подрываются на минах?'),
        options: [o('They are too light', 'Они слишком лёгкие'), o('They jump over them', 'Они их перепрыгивают'), o('The mines are switched off first', 'Мины сначала выключают')], answer: 0,
        explain: o('They are big for rats, but still too light to trigger an anti-personnel mine.', 'Для крыс они крупные, но всё равно слишком лёгкие, чтобы подорвать противопехотную мину.') },
      { id: 'ap-statue', type: 'spot', photo: true, text: o('Find the stone statue of Magawa near Angkor Wat, close to the visitor centre.', 'Найди каменную статую Магавы недалеко от Ангкор-Вата, рядом с визит-центром.') },
    ],
    riddles: [
      { type: 'quiz', q: o('How many landmines did Magawa find?', 'Сколько мин нашёл Магава?'), options: [o('7', '7'), o('71', '71'), o('710', '710')], answer: 1 },
      { type: 'quiz', q: o('A rat searches a tennis-court-sized area in about…', 'Площадь размером с теннисный корт крыса обследует примерно за…'), options: [o('20–30 minutes', '20–30 минут'), o('4 days', '4 дня'), o('a week', 'неделю')], answer: 0 },
      { type: 'quiz', q: o('What do the HeroRATs smell?', 'Что чувствуют крысы-герои?'), options: [o('The explosive', 'Взрывчатку'), o('The metal', 'Металл'), o('Bananas only', 'Только бананы')], answer: 0 },
      { type: 'myth', claim: o('Magawa was the first animal other than a dog to win the PDSA Gold Medal.', 'Магава стал первым животным, кроме собак, получившим Золотую медаль PDSA.'), truth: true },
    ],
  },
  {
    id: 'lake', day: 5, place: 'kampongphluk', slot: 'missions:5', chest: 'gold', cards: ['tonlesap', 'stilthouse'],
    title: o('The Great Lake', 'Великое озеро'),
    quests: [
      { id: 'lk-stilts', type: 'count', main: true, text: o('Pick one house and estimate how tall its stilts are, in metres.', 'Выбери один дом и прикинь, какой высоты у него сваи в метрах.'),
        reveal: o('In the dry season people walk under them; in the wet season the water laps just below the floor.', 'В сухой сезон под ними ходят, а в сезон дождей вода плещется прямо под полом.') },
      { id: 'lk-quiz', type: 'quiz', q: o('Why does the Tonle Sap River flow backwards for part of the year?', 'Почему река Тонлесап часть года течёт вспять?'),
        options: [o('The Mekong rises higher than the lake', 'Меконг поднимается выше озера'), o('Ocean tides push it', 'Её толкают морские приливы'), o('Strong winds', 'Из-за сильного ветра')], answer: 0,
        explain: o('From about June, rain and Himalayan snowmelt swell the Mekong, and water flows up the river into the lake.', 'Примерно с июня дожди и таяние гималайских снегов поднимают Меконг, и вода течёт по реке вверх, в озеро.') },
      { id: 'lk-sunset', type: 'spot', photo: true, text: o('Photograph the sunset over the open lake.', 'Сфотографируй закат над открытым озером.') },
    ],
    bonus: [
      { id: 'lk-school', type: 'count', text: o('If your school bus were a boat for half the year, what else in your life would change? Name as many things as you can.', 'Если бы твой школьный автобус полгода был лодкой, что ещё изменилось бы в твоей жизни? Назови как можно больше.'), reveal: o('Schools, pagodas and shops here follow the same logic as the houses.', 'Школы, пагоды и магазины здесь устроены по той же логике, что и дома.') },
    ],
    riddles: [
      { type: 'quiz', q: o('In the rainy season, the Tonle Sap grows about…', 'В сезон дождей Тонлесап увеличивается примерно…'), options: [o('twice as big', 'в два раза'), o('five times as big', 'в пять раз'), o('a hundred times as big', 'в сто раз')], answer: 1 },
      { type: 'quiz', q: o('What is the Cambodian Water Festival called?', 'Как называется камбоджийский Праздник воды?'), options: [o('Bon Om Touk', 'Бон Ом Тук'), o('Songkran', 'Сонгкран'), o('Loy Krathong', 'Лой Кратонг')], answer: 0 },
    ],
  },

  // ======================================================== DAY 6
  {
    id: 'museum', day: 6, place: 'museum', slot: 'missions:6', chest: 'gold', cards: ['buddhas'], optional: true,
    title: o('Angkor National Museum', 'Национальный музей Ангкора'),
    quests: [
      { id: 'ms-gallery', type: 'spot', text: o('Walk through the gallery of Buddha images. Which one is your favourite, and why?', 'Пройди по галерее изображений Будды. Какое тебе нравится больше всего и почему?'), done: o('Chosen', 'Выбрал') },
      { id: 'ms-match', type: 'spot', text: o('Find a statue or carving of something you saw this week: a naga, a garuda, an apsara or a devata.', 'Найди статую или рельеф того, что ты видел на этой неделе: нагу, гаруду, апсару или девату.') },
      { id: 'ms-quiz', type: 'quiz', q: o('Why are many of the best sculptures kept in a museum rather than in the temples?', 'Почему многие лучшие скульптуры хранят в музее, а не в храмах?'),
        options: [o('They are safer from theft and weather', 'Там они защищены от кражи и непогоды'), o('The temples are closed', 'Храмы закрыты'), o('They were made for the museum', 'Их сделали для музея')], answer: 0,
        explain: o('Remember the Banteay Srei heist of 1923.', 'Вспомни кражу в Бантеай Срей в 1923 году.') },
    ],
    riddles: [],
  },
];

export const missionById = Object.fromEntries(missions.map((m) => [m.id, m]));

/** Every riddle for the battle: main quiz/myth quests plus extra riddles. */
export function riddleBank() {
  const out = [];
  for (const m of missions) {
    for (const q of m.quests) if (q.type === 'quiz' || q.type === 'myth') out.push({ ...q, mission: m.id });
    for (const r of m.riddles || []) out.push({ ...r, mission: m.id });
  }
  return out;
}

/** Trophy road: rank names and the reward at each milestone. */
export const road = [
  { at: 0, name: o('Novice Explorer', 'Новичок-исследователь') },
  { at: 100, name: o('Temple Scout', 'Разведчик храмов'), chest: 'silver' },
  { at: 250, name: o('Relief Reader', 'Знаток рельефов'), chest: 'gold' },
  { at: 450, name: o('Gate Guardian', 'Страж ворот'), chest: 'gold' },
  { at: 700, name: o('Naga Keeper', 'Хранитель наги'), chest: 'naga' },
  { at: 1000, name: o('Lord of Angkor', 'Повелитель Ангкора'), chest: 'naga' },
];
