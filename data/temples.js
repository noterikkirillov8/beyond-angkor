// Temple dossiers for Day 2. Every figure here was checked against the sources
// listed with each temple (fact-check: 29 Nov 2026). Where scholars disagree,
// the text says so.

const UNESCO = { label: 'UNESCO World Heritage Centre — Angkor', url: 'https://whc.unesco.org/en/list/668' };

export const temples = {
  angkorwat: {
    name: 'Angkor Wat', photo: 'angkorwat', photo2: 'angkorwat-relief',
    built: { en: 'c. 1113–1150', ru: 'около 1113–1150' },
    builder: { en: 'King Suryavarman II', ru: 'Король Сурьяварман II' },
    religion: { en: 'Vishnu (Hindu); later a Theravada Buddhist monastery', ru: 'Вишну (индуизм); позже — буддийский монастырь тхеравады' },
    purpose: { en: 'State temple and, most likely, the king’s funerary monument', ru: 'Государственный храм и, вероятнее всего, погребальный памятник короля' },
    lede: {
      en: 'The largest religious monument on Earth, built in roughly four decades by a king who wanted to stand beside Vishnu.',
      ru: 'Крупнейший религиозный памятник на Земле, построенный примерно за четыре десятилетия королём, который хотел встать рядом с Вишну.',
    },
    background: {
      en: [
        'Suryavarman II came to power around 1113 after years of civil strife and spent his reign fighting the Cham and the Dai Viet to the east. At home he built on a scale no Khmer king had tried: a temple-mountain whose outer enclosure, moat included, measures about 1.5 by 1.3 kilometres.',
        'Almost every Khmer temple faces east, towards the rising sun. Angkor Wat faces west, the direction associated with Vishnu and with death, which is one reason many historians read it as the king’s funerary temple as well as a shrine. Work was probably finished soon after his death around 1150.',
        'It was never truly lost. When the capital moved south in the 15th century, Buddhist monks stayed, and Angkor Wat became one of the great pilgrimage sites of mainland South-East Asia. That is why it is in far better condition than most temples around it.',
      ],
      ru: [
        'Сурьяварман II пришёл к власти около 1113 года после долгой междоусобицы и почти всё правление воевал с тямами и дайвьетами на востоке. Дома он строил с размахом, на который не решался ни один кхмерский король: храм-гору, внешняя ограда которого вместе со рвом занимает примерно 1,5 на 1,3 километра.',
        'Почти все кхмерские храмы смотрят на восток, к восходящему солнцу. Ангкор-Ват смотрит на запад — сторону, связанную с Вишну и со смертью. Поэтому многие историки считают его не только святилищем, но и погребальным храмом короля. Строительство, вероятно, завершили вскоре после его смерти около 1150 года.',
        'По-настоящему он никогда не был потерян. Когда в XV веке столица переместилась на юг, буддийские монахи остались, и Ангкор-Ват стал одним из главных мест паломничества материковой Юго-Восточной Азии. Поэтому он сохранился намного лучше большинства соседних храмов.',
      ],
    },
    architecture: {
      en: [
        'The five towers are the five peaks of Mount Meru, the centre of the Hindu universe; the walls are the mountains at the edge of the world, and the moat — about 190 m wide — is the cosmic ocean.',
        'The outer gallery holds one of the longest continuous bas-reliefs anywhere. The Churning of the Ocean of Milk alone runs about 49 m: gods and demons pull a giant serpent to churn out the elixir of immortality.',
        'Roughly 1,800 devatas — female divinities — are carved on the walls, each with her own jewellery, headdress and expression.',
        'The sandstone came from more than 50 quarries at the foot of Phnom Kulen. Researchers traced a route of canals and short roads about 37 km long that brought blocks to Angkor; press reports on the study put the total at 5–10 million blocks, some weighing up to about 1.5 tonnes.',
      ],
      ru: [
        'Пять башен — это пять вершин горы Меру, центра индуистской вселенной; стены — горы на краю мира, а ров шириной около 190 м — мировой океан.',
        'Во внешней галерее — один из самых длинных непрерывных барельефов в мире. Только «Пахтанье Молочного океана» тянется примерно на 49 м: боги и демоны тянут гигантского змея, чтобы взбить из океана эликсир бессмертия.',
        'На стенах вырезано около 1800 деват — женских божеств, и у каждой свои украшения, причёска и выражение лица.',
        'Песчаник добывали более чем в 50 карьерах у подножия Пном Кулена. Исследователи восстановили путь по каналам и коротким дорогам длиной около 37 км, по которому блоки доставляли в Ангкор. По сообщениям прессы об этом исследовании, всего речь идёт о 5–10 миллионах блоков, некоторые весом до 1,5 тонны.',
      ],
    },
    facts: {
      en: [
        'In 1632 a Japanese samurai, Morimoto Ukondayu Kazufusa, wrote an ink inscription on a pillar recording his pilgrimage. Some Japanese visitors at the time believed Angkor Wat was Jetavana, the Buddha’s monastery in India.',
        'In the relief of Suryavarman II’s army, one contingent is labelled “Syam Kuk”. It is often read as an early reference to people from the region of today’s Thailand — but the reading is debated.',
        'Seen from the west entrance, the sun rises over the central tower around the spring equinox. In early December it rises about 20–24° south of east, to the right of the towers.',
      ],
      ru: [
        'В 1632 году японский самурай Моримото Укондаю Кадзуфуса оставил на колонне надпись тушью о своём паломничестве. Некоторые японцы того времени считали Ангкор-Ват Джетаваной — монастырём Будды в Индии.',
        'На барельефе с армией Сурьявармана II один отряд подписан «Сьям Кук». Часто это считают ранним упоминанием людей из региона нынешнего Таиланда, но такое прочтение оспаривается.',
        'Если смотреть от западного входа, в день весеннего равноденствия солнце встаёт прямо над центральной башней. В начале декабря оно восходит примерно на 20–24° южнее востока, правее башен.',
      ],
    },
    versus: [
      { legend: { en: 'Henri Mouhot “discovered” Angkor in 1860.', ru: 'Анри Муо «открыл» Ангкор в 1860 году.' },
        fact: { en: 'Khmer monks never left. The first known Western visitor was the Portuguese friar António da Madalena around 1586, and Zhou Daguan described Angkor in 1296–97. Mouhot made it famous in Europe.', ru: 'Кхмерские монахи никогда его не покидали. Первым известным европейцем здесь был португальский монах Антониу да Мадалена около 1586 года, а Чжоу Дагуань описал Ангкор ещё в 1296–1297 годах. Муо лишь прославил его в Европе.' } },
      { legend: { en: 'It was built by gods, or by giants, in a single night.', ru: 'Его построили боги или великаны за одну ночь.' },
        fact: { en: 'Khmer legend credits the divine architect Vishvakarman. The evidence points to decades of work by many thousands of people, with sandstone moved along canals from Kulen.', ru: 'Кхмерская легенда приписывает его божественному зодчему Вишвакарману. Факты говорят о десятилетиях работы многих тысяч людей и о песчанике, который сплавляли по каналам с Кулена.' } },
    ],
    lookFor: {
      en: [
        'The Churning of the Ocean of Milk in the east gallery: find Vishnu in the centre and the turtle under the mountain.',
        'Suryavarman II himself, seated under fifteen parasols, in the south-west gallery.',
        'The 1632 Japanese ink inscription on a pillar of the cruciform gallery — ask the guide to point it out.',
        'Devatas showing different hairstyles near the west entrance.',
        'The steep stairs to the upper level (Bakan): it has a dress code and closes on some Buddhist holy days.',
      ],
      ru: [
        '«Пахтанье Молочного океана» в восточной галерее: найдите Вишну в центре и черепаху под горой.',
        'Самого Сурьявармана II под пятнадцатью зонтами в юго-западной галерее.',
        'Японскую надпись тушью 1632 года на колонне крестообразной галереи — попросите гида показать.',
        'Деват с разными причёсками у западного входа.',
        'Крутые лестницы на верхний ярус (Бакан): там строгий дресс-код, и в некоторые буддийские праздники он закрыт.',
      ],
    },
    erik: {
      en: [
        'Imagine the biggest building project you can — then build it without cranes, steel or engines. Every block had to be floated, dragged and lifted by people and elephants.',
        'Your mission: in the Churning relief, count how many demons are pulling on one side. Then ask yourself why both gods and demons were needed for the job.',
      ],
      ru: [
        'Представь самую грандиозную стройку, какую можешь, — а теперь построй её без кранов, стали и моторов. Каждый блок нужно было сплавить, протащить и поднять силами людей и слонов.',
        'Твоё задание: на барельефе «Пахтанья» посчитай, сколько демонов тянут змея с одной стороны. А потом подумай, зачем для этой работы понадобились и боги, и демоны.',
      ],
    },
    sources: [UNESCO,
      { label: 'Britannica — Angkor Wat', url: 'https://www.britannica.com/topic/Angkor-Wat' },
      { label: 'Uchida & Shimoda 2013, Journal of Archaeological Science (quarries and transport)', url: 'https://doi.org/10.1016/j.jas.2012.09.036' },
      { label: 'Angkor Database — António da Madalena', url: 'https://angkordatabase.asia/publications/antonio-da-madalena-first-european-in-angkor' },
      { label: 'Morimoto Ukondayu Kazufusa (overview)', url: 'https://en.wikipedia.org/wiki/Morimoto_Ukondayu_Kazufusa' },
    ],
  },

  taprohm: {
    name: 'Ta Prohm', photo: 'taprohm',
    built: { en: 'Founded 1186', ru: 'Основан в 1186 г.' },
    builder: { en: 'King Jayavarman VII', ru: 'Король Джаяварман VII' },
    religion: { en: 'Mahayana Buddhist; dedicated to the king’s mother', ru: 'Буддизм махаяны; посвящён матери короля' },
    purpose: { en: 'Royal monastery and temple (ancient name: Rajavihara)', ru: 'Королевский монастырь и храм (древнее название — Раджавихара)' },
    lede: {
      en: 'A whole monastic town, deliberately left in the grip of the forest so we can see what the first explorers saw.',
      ru: 'Целый монастырский город, который намеренно оставили в объятиях леса, чтобы мы увидели то, что видели первые исследователи.',
    },
    background: {
      en: [
        'Jayavarman VII dedicated Ta Prohm to his mother, portrayed as Prajnaparamita, the Buddhist goddess of wisdom. Its foundation stele is one of the most revealing documents of the empire: it lists 12,640 people living at the temple, 79,365 villagers obliged to supply it, and 615 dancers.',
        'When French archaeologists began clearing Angkor in the early 20th century, they chose to leave Ta Prohm largely as they found it, as a picture of the jungle reclaiming stone. Today the Archaeological Survey of India leads its conservation, balancing the trees against the walls they are slowly pulling apart.',
      ],
      ru: [
        'Джаяварман VII посвятил Та Пром своей матери, изображённой в образе Праджняпарамиты — буддийской богини мудрости. Стела основания храма — один из самых красноречивых документов империи: в ней перечислены 12 640 человек, живших при храме, 79 365 крестьян, обязанных его снабжать, и 615 танцовщиц.',
        'Когда в начале XX века французские археологи начали расчищать Ангкор, они решили оставить Та Пром почти таким, каким нашли, — как картину того, как джунгли забирают камень обратно. Сейчас консервацией руководит Археологическая служба Индии, которая ищет баланс между деревьями и стенами, которые те медленно разрывают.',
      ],
    },
    architecture: {
      en: [
        'A flat, sprawling plan of concentric galleries, towers and courtyards rather than a temple-mountain.',
        'The giant trees are mostly identified today as Tetrameles nudiflora (spung in Khmer) and strangler figs; older guides call them silk-cotton trees. Their roots grip the stone like poured wax; removing them now could bring walls down.',
        'Wooden walkways and steel props are part of the conservation — notice how they steer you away from fragile corners.',
      ],
      ru: [
        'Плоский, широко раскинувшийся план из концентрических галерей, башен и дворов — а не храм-гора.',
        'Гигантские деревья сегодня чаще всего определяют как тетрамелес (по-кхмерски «спунг») и фикусы-душители; в старых путеводителях их называют хлопковыми деревьями. Их корни обхватывают камень, словно застывший воск; если их убрать сейчас, стены могут рухнуть.',
        'Деревянные настилы и стальные подпорки — часть консервации: заметьте, как они уводят вас от хрупких мест.',
      ],
    },
    facts: {
      en: [
        'The stele also lists the temple’s treasures, including large quantities of gold, silver and gems, and the rice it consumed — an ancient spreadsheet carved in stone.',
        'Scenes of the 2001 film Lara Croft: Tomb Raider were shot here, which made the tree-wrapped doorways world-famous.',
      ],
      ru: [
        'Стела перечисляет и сокровища храма — много золота, серебра и драгоценных камней, — а также сколько риса он потреблял. Древняя таблица учёта, высеченная в камне.',
        'Здесь снимали сцены фильма «Лара Крофт: Расхитительница гробниц» (2001), и двери, оплетённые корнями, стали знаменитыми на весь мир.',
      ],
    },
    versus: [
      { legend: { en: 'A carving here shows a stegosaurus, so the Khmer must have seen dinosaurs.', ru: 'Здесь вырезан стегозавр — значит, кхмеры видели динозавров.' },
        fact: { en: 'The small roundel shows a four-legged animal against a background of leaf-like ornament. Mainstream scholars read it as a rhinoceros, boar or chameleon; the “plates” match the decorative backgrounds of neighbouring roundels.', ru: 'В маленьком медальоне — четвероногое животное на фоне орнамента из листьев. Учёные видят в нём носорога, кабана или хамелеона, а «пластины» совпадают с декоративным фоном соседних медальонов.' } },
    ],
    lookFor: {
      en: [
        'The so-called “stegosaurus” roundel (ask the guide to point it out) — decide for yourselves.',
        'The doorway where roots pour over the lintel like a frozen waterfall.',
        'Holes in the walls of the inner sanctuary — once possibly fixings for decoration.',
      ],
      ru: [
        'Так называемый медальон со «стегозавром» (попросите гида показать его) — решайте сами.',
        'Дверной проём, где корни стекают с перемычки, как застывший водопад.',
        'Отверстия в стенах внутреннего святилища — возможно, когда-то крепления для украшений.',
      ],
    },
    erik: {
      en: [
        'Here the trees are winning. Look at a root on a wall and try to work out which came first: did the tree grow on the wall, or did the wall get built around a tree? (Hint: the temple is 840 years old — trees here don’t live that long.)',
      ],
      ru: [
        'Здесь побеждают деревья. Найди корень на стене и попробуй понять, что было раньше: дерево выросло на стене или стену построили вокруг дерева? (Подсказка: храму 840 лет, а деревья здесь столько не живут.)',
      ],
    },
    sources: [UNESCO,
      { label: 'Britannica — Ta Prohm', url: 'https://www.britannica.com/place/Ta-Prohm' },
      { label: 'Phnom Penh Post — conserving Ta Prohm’s trees', url: 'https://www.phnompenhpost.com/national/scientists-conserve-temple%e2%80%99s-iconic-trees' },
      { label: 'Smithsonian — Stegosaurus, rhinoceros or hoax?', url: 'https://www.smithsonianmag.com/science-nature/stegosaurus-rhinoceros-or-hoax-40387948/' },
    ],
  },

  angkorthom: {
    name: 'Angkor Thom', photo: 'southgate', photo2: 'elephants',
    built: { en: 'Late 12th – early 13th century', ru: 'Конец XII – начало XIII века' },
    builder: { en: 'King Jayavarman VII', ru: 'Король Джаяварман VII' },
    religion: { en: 'Mahayana Buddhist royal city', ru: 'Королевский город буддизма махаяны' },
    purpose: { en: 'The walled capital, rebuilt after the Cham sack of 1177', ru: 'Столица-крепость, отстроенная после разграбления тямами в 1177 году' },
    lede: {
      en: 'A walled city about 3 km on each side, entered through gates where gods and demons hold a serpent across the moat.',
      ru: 'Город-крепость около 3 км с каждой стороны; в него входят через ворота, где боги и демоны держат змея над рвом.',
    },
    background: {
      en: [
        'In 1177 a Cham fleet came up the Mekong and across the Tonle Sap and sacked the Khmer capital. Jayavarman VII drove them out and was crowned around 1181. His answer was Angkor Thom, “the great city”: walls about 8 m high, a moat about 100 m wide, five monumental gates, and the Bayon at the exact centre.',
        'Inside stood the royal palace (built of wood, so long gone), the older Baphuon and Phimeanakas temples, and the long ceremonial terraces from which the king watched parades.',
      ],
      ru: [
        'В 1177 году флот тямов поднялся по Меконгу, пересёк Тонлесап и разграбил кхмерскую столицу. Джаяварман VII изгнал их и около 1181 года взошёл на трон. Его ответом стал Ангкор-Тхом, «великий город»: стены высотой около 8 м, ров шириной около 100 м, пять монументальных ворот и Байон точно в центре.',
        'Внутри стояли королевский дворец (деревянный, поэтому давно исчез), более древние храмы Бапуон и Пимеанакас и длинные церемониальные террасы, с которых король смотрел на шествия.',
      ],
    },
    architecture: {
      en: [
        'Each gate causeway is lined with 54 gods on one side and 54 demons on the other, each row holding a naga — the Churning of the Ocean of Milk turned into a bridge.',
        'The gate towers carry four giant faces, and three-headed elephants (Indra’s mount, Airavata) stand at their sides.',
        'The Baphuon, an 11th-century temple-mountain, was dismantled by French archaeologists for rebuilding; their records were lost during the war and the stones were reassembled in a project completed in 2011. On its west side, a huge reclining Buddha was added much later. It was long dated to the 16th century, but radiocarbon dating of an iron crampon behind its head (2015) points to about 1416–1452.',
        'The Terrace of the Elephants is a parade platform decorated with life-size elephants and garudas.',
      ],
      ru: [
        'Вдоль дамбы каждых ворот — 54 бога с одной стороны и 54 демона с другой, и каждый ряд держит нагу: «Пахтанье Молочного океана», превращённое в мост.',
        'На башнях ворот — четыре гигантских лица, а по бокам стоят трёхголовые слоны (Айравата, ездовой слон Индры).',
        'Бапуон, храм-гору XI века, французские археологи разобрали, чтобы собрать заново; во время войны их записи были утеряны, и камни собирали снова — проект завершили в 2011 году. На его западной стороне гораздо позже появился огромный лежащий Будда. Его долго относили к XVI веку, но радиоуглеродный анализ железной скобы за его головой (2015) указывает примерно на 1416–1452 годы.',
        'Терраса слонов — платформа для парадов, украшенная слонами и гарудами в натуральную величину.',
      ],
    },
    facts: {
      en: [
        'The Chinese envoy Zhou Daguan, who lived here in 1296–97, described gold-covered towers, the king riding out with his sword, and a city full of markets — the only eyewitness account of daily life at Angkor.',
        'Zhou recorded a story that the king spent each night in the golden tower of Phimeanakas with a serpent spirit who appeared as a woman; if he failed to come, disaster would follow.',
      ],
      ru: [
        'Китайский посланник Чжоу Дагуань, живший здесь в 1296–1297 годах, описал позолоченные башни, короля, выезжающего с мечом, и город, полный рынков. Это единственное свидетельство очевидца о повседневной жизни Ангкора.',
        'Чжоу записал рассказ о том, что каждую ночь король проводил в золотой башне Пимеанакаса со змеиным духом, являвшимся в облике женщины, и если король не приходил, случалась беда.',
      ],
    },
    versus: [
      { legend: { en: 'The Terrace of the Leper King is named after a king who had leprosy.', ru: 'Терраса Прокажённого короля названа в честь короля, болевшего проказой.' },
        fact: { en: 'The name comes from a statue whose stone was discoloured and covered in lichen. It probably represents Yama, the god of death and judgement — which fits a terrace that may have been used for royal cremations.', ru: 'Название дала статуя, чей камень потемнел и покрылся лишайником. Скорее всего, это Яма — бог смерти и суда, что подходит террасе, которую, возможно, использовали для королевских кремаций.' } },
    ],
    lookFor: {
      en: [
        'At the South Gate, compare the faces of the gods (calm, almond eyes) with the demons (frowning, round eyes).',
        'The trunk of the three-headed elephant on the gate tower picking lotus flowers.',
        'At the Terrace of the Leper King, the hidden inner wall with rows of carved figures, found behind the outer wall.',
      ],
      ru: [
        'У Южных ворот сравните лица богов (спокойные, миндалевидные глаза) и демонов (нахмуренные, круглые глаза).',
        'Хоботы трёхголового слона на башне ворот, срывающие цветы лотоса.',
        'На Террасе Прокажённого короля — скрытую внутреннюю стену с рядами резных фигур, найденную за внешней.',
      ],
    },
    erik: {
      en: [
        'The Baphuon is the world’s hardest jigsaw puzzle: hundreds of thousands of stones taken apart, the instructions lost in a war, and then put back together. How would you work out which stone goes where without a plan?',
      ],
      ru: [
        'Бапуон — самый сложный пазл в мире: сотни тысяч камней разобрали, инструкцию потеряли во время войны, а потом всё собрали обратно. Как бы ты понял, какой камень куда ставить, без плана?',
      ],
    },
    sources: [UNESCO,
      { label: 'Britannica — Angkor Thom', url: 'https://www.britannica.com/place/Angkor-Thom' },
      { label: 'Britannica — Zhou Daguan', url: 'https://www.britannica.com/biography/Zhou-Daguan' },
      { label: 'Phnom Penh Post — Baphuon rises', url: 'https://www.phnompenhpost.com/national/baphuon-temple-rises' },
    ],
  },

  bayon: {
    name: 'Bayon', photo: 'bayon',
    built: { en: 'Late 12th – early 13th century', ru: 'Конец XII – начало XIII века' },
    builder: { en: 'King Jayavarman VII', ru: 'Король Джаяварман VII' },
    religion: { en: 'Mahayana Buddhist; later altered by Hindu and Theravada rulers', ru: 'Буддизм махаяны; позже перестроен индуистскими и тхеравадинскими правителями' },
    purpose: { en: 'State temple at the centre of Angkor Thom', ru: 'Государственный храм в центре Ангкор-Тхома' },
    lede: {
      en: 'A forest of stone towers, and on them roughly two hundred calm, smiling faces watching from every direction.',
      ru: 'Лес каменных башен, а на них — около двухсот спокойных улыбающихся лиц, которые смотрят во все стороны.',
    },
    background: {
      en: [
        'The Bayon was the spiritual heart of Jayavarman VII’s new city. It was built in several phases and altered many times, which is why its plan is so crowded and puzzling.',
        'After his death, the empire swung back to Hinduism. Under Jayavarman VIII in the 13th century, Buddha images across Angkor were defaced. The great Buddha of the Bayon’s central shrine was smashed and thrown into the shaft beneath it; French archaeologists found the pieces in 1933, and it has since been reassembled.',
        'Japan’s government team (JSA, from 1994, and its successor JASA) has led much of the conservation work here.',
      ],
      ru: [
        'Байон был духовным сердцем нового города Джаявармана VII. Его строили в несколько этапов и много раз переделывали — поэтому его план такой тесный и запутанный.',
        'После смерти короля империя вернулась к индуизму. При Джаявармане VIII в XIII веке изображения Будды по всему Ангкору были изуродованы. Огромного Будду из центрального святилища Байона разбили и сбросили в шахту под ним; французские археологи нашли обломки в 1933 году, и статую собрали заново.',
        'Большую часть работ по консервации здесь вела правительственная команда Японии (JSA с 1994 года и её преемник JASA).',
      ],
    },
    architecture: {
      en: [
        '37 face towers survive. How many there were originally is debated — 49 is often given, but scholars have proposed 54 and 59. There are roughly 200 faces; no exact count is possible.',
        'Whose faces? Possibly the bodhisattva Lokeshvara, possibly the king himself, possibly both at once. Scholars still disagree.',
        'The outer gallery reliefs show the naval battle against the Cham (usually placed on the Tonle Sap, though some scholars argue for the Mekong), and — unusually — everyday life: markets, cooking, a cockfight, fishing, a woman giving birth.',
      ],
      ru: [
        'Сохранилось 37 башен с лицами. Сколько их было изначально, спорят: часто называют 49, но учёные предлагали и 54, и 59. Лиц около двухсот; точно их не сосчитать.',
        'Чьи это лица? Возможно, бодхисаттвы Локешвары, возможно, самого короля, а возможно, и того и другого сразу. Учёные спорят до сих пор.',
        'Барельефы внешней галереи показывают морской бой с тямами (его обычно помещают на Тонлесап, хотя некоторые учёные считают, что это Меконг) и — что редкость — повседневную жизнь: рынки, готовку, петушиный бой, рыбалку, роды.',
      ],
    },
    facts: {
      en: [
        'In the battle reliefs you can tell the Cham from the Khmer by their helmets, which look like upturned flowers.',
        'Many of the everyday scenes — fishing with nets, carrying goods on poles — still look like rural Cambodia today.',
      ],
      ru: [
        'На барельефах битвы тямов легко отличить от кхмеров по шлемам, похожим на перевёрнутые цветы.',
        'Многие бытовые сцены — рыбалка с сетью, переноска грузов на коромыслах — до сих пор выглядят как сельская Камбоджа сегодня.',
      ],
    },
    versus: [
      { legend: { en: 'There are exactly 216 faces, and every one is a portrait of King Jayavarman VII.', ru: 'Здесь ровно 216 лиц, и каждое — портрет короля Джаявармана VII.' },
        fact: { en: '216 is a popular number, but many faces are lost or damaged and no exact count is possible. The king-as-Buddha idea is one theory among several.', ru: '216 — популярное число, но многие лица утрачены или повреждены, и точно их не посчитать. Идея «король в образе Будды» — лишь одна из нескольких теорий.' } },
    ],
    lookFor: {
      en: [
        'On the upper terrace, find a spot where you can see four or more faces at once.',
        'The cockfight and the woman cooking over a fire in the outer gallery reliefs.',
        'Cham soldiers in flower-shaped helmets in the naval battle.',
      ],
      ru: [
        'На верхней террасе найдите точку, откуда видно сразу четыре лица или больше.',
        'Петушиный бой и женщину, готовящую на огне, на барельефах внешней галереи.',
        'Тямских воинов в шлемах-цветах в сцене морского боя.',
      ],
    },
    erik: {
      en: [
        'This is a temple with a cover-up. The main Buddha statue was smashed by a later king and hidden in a shaft for 700 years. If you were a detective, what clues in the stone would show you that someone had changed the temple after it was built?',
      ],
      ru: [
        'В этом храме есть заговор. Главную статую Будды разбил более поздний король и спрятал в шахте на 700 лет. Будь ты детективом, какие улики в камне показали бы тебе, что храм переделывали уже после постройки?',
      ],
    },
    sources: [UNESCO,
      { label: 'Britannica — the Bayon', url: 'https://www.britannica.com/topic/the-Bayon' },
      { label: 'Smarthistory — Bayon temple, Angkor Thom', url: 'https://smarthistory.org/bayon-temple-angkor-thom' },
    ],
  },

  banteaysrei: {
    name: 'Banteay Srei', photo: 'banteaysrei',
    built: { en: 'Consecrated 22 April 967', ru: 'Освящён 22 апреля 967 г.' },
    builder: { en: 'The Brahmin Yajnavaraha, royal adviser, with his brother Vishnukumara', ru: 'Брахман Яджнавараха, советник короля, вместе с братом Вишнукумарой' },
    religion: { en: 'Shiva (Hindu)', ru: 'Шива (индуизм)' },
    purpose: { en: 'A temple founded by a courtier, not a king; its central image was Tribhuvanamaheshvara', ru: 'Храм, основанный придворным, а не королём; центральное изображение — Трибхуванамахешвара' },
    lede: {
      en: 'Small, pink and carved as finely as wood. Many people think it is the most beautiful temple at Angkor.',
      ru: 'Маленький, розовый и вырезанный тонко, как по дереву. Многие считают его самым красивым храмом Ангкора.',
    },
    background: {
      en: [
        'Banteay Srei was not built by a king. It was founded by Yajnavaraha, a learned Brahmin who advised Rajendravarman and Jayavarman V. Its foundation stele, found in 1936, gives the precise date of consecration: 22 April 967.',
        'Its modern name, often translated as “citadel of women” or “citadel of beauty”, is not the original one. In December 1923 the young French writer André Malraux was arrested for cutting devatas out of its walls to sell. The scandal helped prompt better protection, and between 1931 and 1936 Henri Marchal rebuilt it — the first full anastylosis at Angkor.',
      ],
      ru: [
        'Бантеай Срей построил не король. Его основал Яджнавараха — учёный брахман, советник Раджендравармана и Джаявармана V. Стела основания, найденная в 1936 году, называет точную дату освящения: 22 апреля 967 года.',
        'Современное название, которое часто переводят как «цитадель женщин» или «цитадель красоты», — не исконное. В декабре 1923 года молодого французского писателя Андре Мальро арестовали за то, что он вырезал из стен деват на продажу. Скандал помог усилить охрану памятников, а в 1931–1936 годах Анри Маршаль восстановил храм — это была первая полная анастилоза в Ангкоре.',
      ],
    },
    architecture: {
      en: [
        'Hard, fine-grained pink sandstone allowed carving of astonishing depth and detail.',
        'Everything is at a reduced scale: doorways are so low that adults have to stoop.',
        'The pediments are among the finest narrative carving in Khmer art: Ravana shaking Mount Kailash, where Shiva sits; the abduction of Sita; Indra sending rain.',
      ],
      ru: [
        'Твёрдый мелкозернистый розовый песчаник позволил вырезать узоры поразительной глубины и детальности.',
        'Всё здесь уменьшено: дверные проёмы так низки, что взрослым приходится нагибаться.',
        'Фронтоны — одни из лучших сюжетных рельефов кхмерского искусства: Равана сотрясает гору Кайлас, где сидит Шива; похищение Ситы; Индра посылает дождь.',
      ],
    },
    facts: {
      en: [
        'Malraux later became France’s first Minister of Cultural Affairs — the man once arrested for looting a temple ended up in charge of protecting heritage.',
        'Banteay Srei lies about 25 km north-east of the main temple group, closer to the Kulen hills where its stone came from.',
      ],
      ru: [
        'Позже Мальро стал первым министром культуры Франции: человек, которого арестовали за разграбление храма, в итоге отвечал за охрану наследия.',
        'Бантеай Срей стоит примерно в 25 км к северо-востоку от главной группы храмов, ближе к холмам Кулен, откуда привезли его камень.',
      ],
    },
    versus: [
      { legend: { en: 'It was built by women, which is why it is called the citadel of women.', ru: 'Его построили женщины, поэтому он и называется «цитаделью женщин».' },
        fact: { en: 'No evidence supports that. The name is modern and may refer to the many graceful devatas; the founders recorded in the inscriptions are Yajnavaraha and his brother.', ru: 'Доказательств этому нет. Название современное и, возможно, связано с множеством изящных деват; основатели, упомянутые в надписях, — Яджнавараха и его брат.' } },
    ],
    lookFor: {
      en: [
        'The pediment of Ravana shaking Mount Kailash — count Ravana’s heads and arms.',
        'Guardian figures with animal heads (monkeys, garudas, lions) kneeling by the shrines; most are copies, the originals are in museums.',
        'How the colour of the stone changes between morning and late-afternoon light.',
      ],
      ru: [
        'Фронтон с Раваной, сотрясающим гору Кайлас, — посчитайте его головы и руки.',
        'Стражей с головами животных (обезьяны, гаруды, львы), стоящих на коленях у святилищ; в основном это копии, оригиналы — в музеях.',
        'Как меняется цвет камня утром и ближе к вечеру.',
      ],
    },
    erik: {
      en: [
        'A real heist story: in 1923 a 22-year-old Frenchman tried to smuggle carvings from this temple and got caught. Decades later he was in charge of France’s culture. Look at a devata here and decide: what would you say to him?',
      ],
      ru: [
        'Настоящая история ограбления: в 1923 году 22-летний француз пытался вывезти отсюда резьбу и попался. Через десятилетия он руководил культурой Франции. Посмотри на девату и реши: что бы ты ему сказал?',
      ],
    },
    sources: [UNESCO,
      { label: 'APSARA National Authority — Banteay Srei', url: 'https://www.apsaraauthority.gov.kh/2021/08/04/banteay-srei/' },
    ],
  },

  preahkhan: {
    name: 'Preah Khan', photo: 'preahkhan',
    built: { en: 'Founded 1191', ru: 'Основан в 1191 г.' },
    builder: { en: 'King Jayavarman VII', ru: 'Король Джаяварман VII' },
    religion: { en: 'Mahayana Buddhist, with Hindu shrines; dedicated to the king’s father', ru: 'Буддизм махаяны с индуистскими святилищами; посвящён отцу короля' },
    purpose: { en: 'Temple, monastery and university-like centre (ancient name: Nagara Jayasri)', ru: 'Храм, монастырь и центр учёности (древнее название — Нагара Джаясри)' },
    lede: {
      en: 'The “Sacred Sword”: a long, half-ruined maze of corridors where light falls through broken roofs.',
      ru: '«Священный меч»: длинный полуразрушенный лабиринт коридоров, где свет падает сквозь проломы в крышах.',
    },
    background: {
      en: [
        'Five years after Ta Prohm honoured his mother, Jayavarman VII founded Preah Khan for his father, portrayed as the bodhisattva Lokeshvara. Its ancient name, Nagara Jayasri, means “holy city of victory”, and tradition links it to a victory over the Cham.',
        'Unlike Ta Prohm, it combined Buddhist worship with shrines to Shiva and Vishnu — a deliberate gathering of the kingdom’s gods in one place.',
        'The World Monuments Fund surveyed it in 1989 and worked here from 1991; in January 2024 future work passed to the APSARA National Authority. The approach was to stabilise rather than rebuild, so the ruin remains a ruin.',
      ],
      ru: [
        'Через пять лет после того, как Та Пром прославил мать короля, Джаяварман VII основал Пре Кан в честь отца, изображённого в образе бодхисаттвы Локешвары. Древнее название Нагара Джаясри означает «священный город победы», и предание связывает его с победой над тямами.',
        'В отличие от Та Прома, здесь буддийский культ соединён со святилищами Шивы и Вишну — сознательное собрание богов королевства в одном месте.',
        'Всемирный фонд памятников обследовал храм в 1989 году и работал здесь с 1991-го; в январе 2024 года дальнейшие работы перешли к Национальному управлению АПСАРА. Подход был в том, чтобы укреплять, а не отстраивать, — поэтому руины остались руинами.',
      ],
    },
    architecture: {
      en: [
        'A cross-shaped plan with corridors running hundreds of metres east to west; the doorways shrink as you approach the centre.',
        'A two-storey building with round columns — unique in Khmer architecture, and still not fully explained.',
        'The so-called Hall of Dancers, named for the frieze of dancing apsaras on its lintels (its real purpose is debated).',
        'Giant garudas holding nagas along the outer wall.',
      ],
      ru: [
        'Крестообразный план с коридорами длиной в сотни метров с востока на запад; проёмы сужаются по мере приближения к центру.',
        'Двухэтажное здание с круглыми колоннами — уникальное для кхмерской архитектуры и до сих пор до конца не объяснённое.',
        'Так называемый Зал танцовщиц — его назвали так по фризу танцующих апсар на перемычках (настоящее назначение зала спорно).',
        'Гигантские гаруды, держащие наг, вдоль внешней стены.',
      ],
    },
    facts: {
      en: ['Inscriptions from Jayavarman VII’s reign record 102 hospitals and 121 rest houses along the empire’s roads — a public-health network built eight centuries ago.'],
      ru: ['Надписи времён Джаявармана VII упоминают 102 больницы и 121 дом отдыха вдоль дорог империи — система здравоохранения, созданная восемь веков назад.'],
    },
    versus: [
      { legend: { en: 'The king kept a magic sacred sword here, which gave the temple its name.', ru: 'Король хранил здесь волшебный священный меч, от которого и пошло название.' },
        fact: { en: '“Preah Khan” (sacred sword) is a later Khmer name. The ancient name, from the foundation stele, is Nagara Jayasri — “holy city of victory”.', ru: '«Пре Кан» («священный меч») — более позднее кхмерское название. Древнее, со стелы основания, — Нагара Джаясри, «священный город победы».' } },
    ],
    lookFor: {
      en: [
        'Stand in the central corridor and look down the line of shrinking doorways.',
        'The two-storey building with round columns, north of the main axis.',
        'Empty niches where Buddha images were chiselled away during the Hindu reaction.',
      ],
      ru: [
        'Встаньте в центральном коридоре и посмотрите вдоль ряда сужающихся проёмов.',
        'Двухэтажное здание с круглыми колоннами к северу от главной оси.',
        'Пустые ниши, откуда стёсывали изображения Будды во время индуистской реакции.',
      ],
    },
    erik: {
      en: ['Find a niche where a Buddha has been chipped off the wall. Someone climbed up with a chisel to erase it, on purpose. Why would a later king want to delete images instead of building new temples?'],
      ru: ['Найди нишу, где со стены сбит Будда. Кто-то специально залез сюда с зубилом, чтобы его стереть. Зачем более позднему королю уничтожать изображения, вместо того чтобы строить новые храмы?'],
    },
    sources: [UNESCO,
      { label: 'Britannica — Jayavarman VII', url: 'https://www.britannica.com/biography/Jayavarman-VII' },
    ],
  },

  neakpean: {
    name: 'Neak Pean', photo: 'neakpean',
    built: { en: 'Late 12th century', ru: 'Конец XII века' },
    builder: { en: 'King Jayavarman VII', ru: 'Король Джаяварман VII' },
    religion: { en: 'Mahayana Buddhist', ru: 'Буддизм махаяны' },
    purpose: { en: 'An island shrine of healing waters in the Jayatataka reservoir', ru: 'Островное святилище целебных вод в водохранилище Джаятатака' },
    lede: {
      en: 'A tiny round shrine on an island in an ancient reservoir, built as a model of a sacred Himalayan lake.',
      ru: 'Крошечное круглое святилище на острове посреди древнего водохранилища — модель священного гималайского озера.',
    },
    background: {
      en: [
        'Neak Pean (“entwined serpents”, after the two nagas coiled around its base) stands at the centre of the Jayatataka, the reservoir of Preah Khan. It represents Anavatapta, the lake in the Himalayas whose waters were believed to heal.',
        'Four smaller pools surround the central one, linked by spouts in the shape of a human head, a horse, a lion and an elephant. Pilgrims are thought to have bathed in the water that flowed through them.',
      ],
      ru: [
        'Неак Пеан («переплетённые змеи» — по двум нагам, обвивающим его основание) стоит в центре Джаятатаки, водохранилища Пре Кана. Он изображает Анаватапту — озеро в Гималаях, воды которого считались целебными.',
        'Вокруг центрального бассейна — четыре малых, связанных водостоками в форме человеческой головы, коня, льва и слона. Считается, что паломники омывались водой, протекавшей через них.',
      ],
    },
    architecture: {
      en: [
        'The horse beside the shrine is Balaha, a form of Lokeshvara, rescuing shipwrecked merchants who cling to its body.',
        'Today you see it from a boardwalk and viewing area; the pools themselves are not open to walk in.',
      ],
      ru: [
        'Конь рядом со святилищем — Балаха, одна из форм Локешвары, спасающая потерпевших кораблекрушение купцов, которые держатся за его тело.',
        'Сегодня его осматривают с настила и смотровой площадки; спускаться к бассейнам нельзя.',
      ],
    },
    facts: {
      en: ['Neak Pean sits at the heart of Jayavarman VII’s idea of a kingdom that heals: hospitals on the roads, healing water at the centre.'],
      ru: ['Неак Пеан — сердце идеи Джаявармана VII о королевстве, которое исцеляет: больницы на дорогах, целебная вода в центре.'],
    },
    versus: [
      { legend: { en: 'The water here still cures any illness.', ru: 'Вода здесь до сих пор исцеляет от любых болезней.' },
        fact: { en: 'The belief in healing waters is ancient and recorded in the temple’s symbolism; it is a religious idea, not a medical one.', ru: 'Вера в целебную воду древняя и заложена в символику храма; это религиозная идея, а не медицинская.' } },
    ],
    lookFor: {
      en: ['Balaha the horse and the tiny figures of merchants clinging to it.', 'The two nagas whose tails twist together at the back of the shrine.'],
      ru: ['Коня Балаху и крошечные фигурки купцов, держащихся за него.', 'Двух наг, чьи хвосты переплетаются позади святилища.'],
    },
    erik: {
      en: ['The water once flowed out through four spouts: a human, a horse, a lion and an elephant. If you had to design a fifth, which animal would you choose — and what power would its water have?'],
      ru: ['Когда-то вода вытекала через четыре водостока: человек, конь, лев и слон. Если бы ты придумывал пятый, какое животное выбрал бы — и какой силой обладала бы его вода?'],
    },
    sources: [UNESCO, { label: 'Britannica — Angkor', url: 'https://www.britannica.com/place/Angkor' }],
  },
};
