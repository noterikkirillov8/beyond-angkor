// RESTAURANT GUIDE — edit this file to change what the Food page shows.
//
// place    key in data/places.js (name, address, phone, website, hours, coordinates)
// group    'plan' (booked into the trip) or 'more' (back-ups near the hotel)
// when     the event in data/trip.js where we eat there
// order    dish names exactly as the restaurant's own menu spells them
// ratings  first one is shown large. Google figures were read on Google Maps on
//          2 Dec 2026; Tripadvisor figures come from search results the same day.
// dist     route along streets from the hotel gate (OpenStreetMap routing)
// photos   ids from data/photos.js: the dish itself, not a plate from this restaurant
const o = (en, ru) => ({ en, ru });

export const ratingsSeen = '2026-12-02';

export const restaurants = [
  {
    id: 'chanreytree', place: 'chanreytree', group: 'plan',
    when: { day: 1, ev: 'd1-dinner', label: o('dinner at 19:30', 'ужин в 19:30') },
    kind: o('Traditional Khmer cooking, à la carte', 'Традиционная кхмерская кухня, заказ по меню'),
    about: o([
      'A garden restaurant on the riverside that cooks traditional Khmer dishes with care. You order from the menu, which makes it an easy first evening: everyone picks what they like.',
      'The menu runs from familiar plates (spring rolls, fried rice, roast chicken) to frog and red tree ants for the brave.',
    ], [
      'Ресторан с садом на набережной, где традиционные кхмерские блюда готовят аккуратно и без упрощений. Заказ идёт по меню, поэтому для первого вечера это удобно: каждый выбирает своё.',
      'В меню есть и привычное (спринг-роллы, жареный рис, запечённая курица), и лягушка с красными древесными муравьями для смелых.',
    ]),
    order: [
      { name: 'Fish Amok', note: o('Fish steamed in coconut curry: the dish to start Cambodia with.', 'Рыба на пару в кокосовом карри: с этого блюда стоит начать знакомство с Камбоджей.') },
      { name: 'Prahok Ktish', note: o('Minced pork with fermented fish paste and coconut milk, scooped up with raw vegetables.', 'Свиной фарш с пастой из ферментированной рыбы и кокосовым молоком, его едят с сырыми овощами.') },
      { name: 'Roasted Khmer Chicken', note: o('A safe choice for Erik.', 'Надёжный выбор для Эрика.') },
      { name: 'Khmer Jungle Sour Soup', note: o('A sour soup with herbs.', 'Кислый суп с травами.') },
      { name: 'Mango Sticky Rice', note: o('Dessert.', 'Десерт.') },
    ],
    price: o('Mains $6.50–16, starters $7.50–10, desserts $6.50', 'Основные блюда $6,50–16, закуски $7,50–10, десерты $6,50'),
    know: o('Book by phone or WhatsApp (+855 61 90 87 87) rather than through the website. The menu has a vegetarian section.', 'Бронируйте по телефону или в WhatsApp (+855 61 90 87 87), а не через сайт. В меню есть вегетарианский раздел.'),
    ratings: [
      { src: 'Google', score: 4.5, n: 1942 },
      { src: 'Tripadvisor', score: 4.7, n: 5801, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d4605892-Reviews-Chanrey_Tree-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['amok', 'dish-prahokktis', 'dish-mangostickyrice'],
    dist: { m: 264, min: 4, mode: 'walk' },
  },
  {
    id: 'malis', place: 'malis', group: 'plan',
    when: { day: 2, ev: 'd2-dinner', label: o('dinner at 19:30', 'ужин в 19:30') },
    kind: o('Modern Cambodian cuisine, à la carte', 'Современная камбоджийская кухня, заказ по меню'),
    about: o([
      'The Siem Reap restaurant of master chef Luu Meng, led by executive chef Sopheak Sao: a grand riverside room and Cambodian dishes plated with precision. A new à la carte menu arrived in 2026.',
      'Reviews praise the service and the presentation. Some guests find it pricey and the big room more formal than cosy.',
    ], [
      'Ресторан шеф-повара Луу Менга в Сиемреапе, кухней руководит шеф Сопхеак Сао. Большой парадный зал у реки и камбоджийские блюда с точной подачей. В 2026 году здесь появилось новое меню.',
      'В отзывах хвалят сервис и подачу. Некоторым гостям кажется, что здесь дорого, а большой зал скорее парадный, чем уютный.',
    ]),
    order: [
      { name: 'Cambodian Fish Ceviche', note: o('A light start after a day in the heat.', 'Лёгкое начало после дня на жаре.') },
      { name: 'Stuff Chicken Wing', note: o('Stuffed chicken wing: the easy one for Erik.', 'Фаршированное куриное крылышко: простое блюдо для Эрика.') },
      { name: 'Sea Bass with Green Mango', note: o('Fish with the sour crunch of unripe mango.', 'Рыба с кислинкой и хрустом зелёного манго.') },
      { name: 'Braised Beef Cheek', note: o('The rich main course.', 'Самое сытное из основных блюд.') },
      { name: 'Kampot Pepper Crème Brûlée', note: o('Dessert built on Cambodia’s famous pepper.', 'Десерт с главным перцем Камбоджи.') },
    ],
    price: o('Mains $11–38, starters $6–17, desserts $7–10; tax and service included', 'Основные блюда $11–38, закуски $6–17, десерты $7–10; налог и обслуживание включены'),
    know: o('Fish amok is not on the 2026 menu: ask whether the kitchen still cooks the classics. There are four vegetarian dishes.', 'Амока из рыбы в меню 2026 года нет: спросите, готовят ли ещё классические блюда. Есть четыре вегетарианских блюда.'),
    ratings: [
      { src: 'Google', score: 4.4, n: 1490 },
      { src: 'Tripadvisor', score: 4.4, n: 1848, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d9716351-Reviews-Malis_Siem_Reap-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-mangosalad', 'dish-kampotpepper'],
    dist: { m: 301, min: 4, mode: 'walk' },
  },
  {
    id: 'mansion', place: 'fcc', group: 'plan', name: 'The Mansion, FCC Angkor',
    when: { day: 3, ev: 'd3-lunch', label: o('lunch at 12:30', 'обед в 12:30') },
    kind: o('Khmer and Western dishes, relaxed lunch', 'Кхмерские и европейские блюда, спокойный обед'),
    about: o([
      'The restaurant of FCC Angkor, the white colonial mansion next to the Royal Residence. Lunch is unhurried: salads, toasts, poke bowls, burgers and a few Khmer classics, so each of us finds something.',
      'Reviews praise the staff and the calm setting.',
    ], [
      'Ресторан отеля FCC Angkor в белом колониальном особняке рядом с королевской резиденцией. Обед здесь неспешный: салаты, тосты, поке, бургеры и несколько кхмерских блюд, так что каждый найдёт своё.',
      'В отзывах хвалят персонал и спокойную обстановку.',
    ]),
    order: [
      { name: 'Beef Lok Lak', note: o('Seared beef with a lime and pepper dip.', 'Обжаренная говядина с соусом из лайма и перца.') },
      { name: 'Red Duck Curry', note: o('A coconut curry with duck.', 'Кокосовое карри с уткой.') },
      { name: '“Takéo” Prawn Mango Salad', note: o('Prawns with mango.', 'Креветки с манго.') },
      { name: 'Black Sticky Rice', note: o('Dessert.', 'Десерт.') },
    ],
    price: o('Salads $12–18, burgers and sandwiches $12–16, lok lak $18 (menu dated January 2024); tax and service included', 'Салаты $12–18, бургеры и сэндвичи $12–16, лок-лак $18 (меню от января 2024 года); налог и обслуживание включены'),
    know: o('Book through TableCheck or by phone. The menu has vegetarian dishes, pasta and shakes.', 'Бронируйте через TableCheck или по телефону. В меню есть вегетарианские блюда, паста и молочные коктейли.'),
    ratings: [
      { src: 'Google', score: 4.7, n: 115 },
      { src: 'Tripadvisor', score: 4.9, n: 243, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d20049813-Reviews-The_Mansion_at_FCC_Angkor-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-loklak', 'dish-curry'],
    dist: { m: 651, min: 9, mode: 'walk' },
  },
  {
    id: 'raffles', place: 'raffles', group: 'plan', name: 'The Conservatory, Raffles Grand Hotel d’Angkor',
    when: { day: 3, ev: 'd3-raffles', label: o('afternoon tea or drinks at 17:00', 'чай или аперитив в 17:00') },
    kind: o('Afternoon tea and cocktails in a 1932 grand hotel', 'Послеобеденный чай и коктейли в гранд-отеле 1932 года'),
    about: o([
      'Afternoon tea is served in The Conservatory, the lobby lounge of the hotel, every day from 14:30 to 17:30, with a choice of Classic, Signature and Heritage sets.',
      'For drinks, the Elephant Bar has a happy hour from 16:00 to 18:00. In The Conservatory a pianist plays from 17:30, Tuesday to Sunday.',
    ], [
      'Послеобеденный чай подают в The Conservatory, лобби-лаунже отеля, каждый день с 14:30 до 17:30. На выбор три сета: Classic, Signature и Heritage.',
      'Если хочется коктейлей, в Elephant Bar с 16:00 до 18:00 счастливый час. В The Conservatory со вторника по воскресенье с 17:30 играет пианист.',
    ]),
    order: [
      { name: 'Afternoon tea: Classic, Signature or Heritage' },
      { name: 'The Airavata', note: o('The signature cocktail of the Elephant Bar.', 'Фирменный коктейль Elephant Bar.') },
    ],
    hours: o('The Conservatory: daily 07:00–23:00; afternoon tea 14:30–17:30', 'The Conservatory: ежедневно 07:00–23:00; послеобеденный чай 14:30–17:30'),
    price: o('The hotel does not publish the price of the tea; a September 2026 review gives $35–38 per person', 'Цену чая отель не публикует; в обзоре за сентябрь 2026 года названо $35–38 с человека'),
    know: o('Tea ends at 17:30, so for the full set arrive by 16:00. Dress code: smart casual, no flip-flops or slip-ons.', 'Чай заканчивается в 17:30: чтобы успеть на полный сет, приходите к 16:00. Дресс-код: smart casual, без шлёпанцев и сланцев.'),
    ratings: [
      { src: o('Google, the hotel', 'Google, отель'), score: 4.7, n: 805 },
      { src: o('Tripadvisor, the hotel', 'Tripadvisor, отель'), score: 4.7, n: 314, url: 'https://www.tripadvisor.com/Hotel_Review-g297390-d301599-Reviews-Raffles_Grand_Hotel_d_Angkor-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-teatray', 'dish-creamtea'],
    dist: { m: 1114, min: 15, mode: 'walk' },
  },
  {
    id: 'watdamnak', place: 'watdamnak', group: 'plan',
    when: { day: 4, ev: 'd4-dinner', label: o('dinner at 19:00', 'ужин в 19:00') },
    kind: o('Tasting menu: Cambodian produce, French technique', 'Дегустационное меню: камбоджийские продукты, французская техника'),
    about: o([
      'Chef Joannès Rivière cooks one seasonal tasting menu from Cambodian ingredients with French technique, in a traditional wooden house with a garden. The restaurant entered Asia’s 50 Best Restaurants in 2015 and reached No. 43 in 2016.',
      'There is no à la carte: eight courses for everyone. Recent reviews are split. Some praise a well-judged menu and portions, others missed a standout dish at this price.',
    ], [
      'Шеф Жоаннес Ривьер готовит одно сезонное дегустационное меню из камбоджийских продуктов во французской технике. Ресторан занимает традиционный деревянный дом с садом. В 2015 году он вошёл в список Asia’s 50 Best Restaurants, а в 2016-м занял в нём 43-е место.',
      'Заказа по меню нет: всем приносят восемь блюд. Свежие отзывы расходятся. Одни хвалят продуманное меню и порции, другим за эти деньги не хватило яркого блюда.',
    ]),
    orderTitle: o('On the menu now', 'Сейчас в меню'),
    order: [
      { name: 'Seared Koh Kong scallops, asparagus, cashew nut purée' },
      { name: 'Slow cooked beef cheek, elephant ear taro stem' },
      { name: 'Sanday fish sour soup “in farmer style”' },
      { name: 'Barbecued pork ribs, jungle curry broth with holy basil' },
      { name: 'Cucumber sorbet, white dragon fruit, meringue' },
    ],
    price: o('Tasting menu $45, vegetarian $38, plus 5% service and 10% tax', 'Дегустационное меню $45, вегетарианское $38, плюс 5% за обслуживание и 10% налог'),
    know: o('Guests must be 12 or older: bring Erik’s passport. Last order at 21:00. Garlic, chili and fish products cannot be taken out of the main menu. Book through TableCheck at least 24 hours ahead, later by phone.', 'Гостям должно быть не меньше 12 лет: возьмите паспорт Эрика. Последний заказ в 21:00. Чеснок, чили и рыбные продукты из основного меню не убирают. Бронируйте через TableCheck минимум за сутки, позже по телефону.'),
    ratings: [
      { src: 'Google', score: 4.6, n: 752 },
      { src: 'Tripadvisor', score: 4.7, n: 2159, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d2021626-Reviews-Cuisine_Wat_Damnak_Siem_Reap-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-samlormachu'],
    dist: { m: 1042, min: 14, mode: 'walk' },
  },
  {
    id: 'embassy', place: 'embassy', group: 'plan',
    when: { day: 5, ev: 'd5-dinner', label: o('dinner at 19:30', 'ужин в 19:30') },
    kind: o('Khmer tasting menu by an all-women team', 'Кхмерское дегустационное меню от женской команды'),
    about: o([
      'Executive chef Kimsan Pol and an all-women kitchen and service team serve a seasonal Khmer tasting menu: nine items, two of them main courses. The evening begins in the lounge, and guests are invited into the kitchen to meet the chef.',
      'There is no à la carte at dinner, and the meal is long and paced. The $36 lunch set is the lighter way to try the kitchen.',
    ], [
      'Шеф Кимсан Пол и полностью женская команда кухни и зала подают сезонное кхмерское дегустационное меню: девять подач, две из них основные блюда. Вечер начинается в лаунже, а потом гостей приглашают на кухню познакомиться с шефом.',
      'Заказа по меню вечером нет, ужин долгий и неторопливый. Сет на обед за $36 позволяет попробовать эту кухню в более лёгком формате.',
    ]),
    orderTitle: o('On the menu now', 'Сейчас в меню'),
    order: [
      { name: 'Wake Up – The Mystery Box' },
      { name: 'Soup – Smoked Mushroom Tea' },
      { name: 'First Main Course – Bongkea Khtis', note: o('King prawn in coconut.', 'Королевская креветка в кокосовом молоке.') },
      { name: 'Second Main Course – Charcoal Grilled Chicken' },
      { name: 'Dessert – Sweet Noodle' },
    ],
    price: o('Dinner menu $66, vegetarian $57, plus 10% VAT; herbal drinks pairing $18. Lunch set $36', 'Меню на ужин $66, вегетарианское $57, плюс 10% НДС; сет безалкогольных травяных напитков $18. Сет на обед $36'),
    know: o('Book online or by phone; a booking can be cancelled at any time before arrival.', 'Бронируйте онлайн или по телефону; бронь можно отменить в любой момент до прихода.'),
    ratings: [
      { src: 'Google', score: 4.8, n: 924 },
      { src: 'Tripadvisor', score: 4.9, n: 2361, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d7260612-Reviews-Embassy_by_Chef_Kimsan-Siem_Reap_Siem_Reap_Province.html' },
    ],
    awards: o('Listed in 50 Best Discovery', 'Входит в подборку 50 Best Discovery'),
    photos: ['dish-kroeung'],
    dist: { m: 735, min: 10, mode: 'walk' },
  },
  {
    id: 'tevys', place: 'tevys', group: 'more',
    kind: o('Simple Khmer cooking, three minutes from the hotel', 'Простая кхмерская кухня в трёх минутах от отеля'),
    about: o([
      'A small, air-conditioned room on Street 26, owned by a woman and serving Khmer dishes and a few Western ones, mostly from organic ingredients. Reviews praise the warm service, generous portions and low prices. The room is plain, and at busy times there can be a wait.',
      'A good fit for a light, early dinner on Saturday before the race.',
    ], [
      'Небольшой зал с кондиционером на Street 26. Заведением владеет женщина, готовят кхмерские и несколько европейских блюд, в основном из органических продуктов. В отзывах хвалят тёплый приём, большие порции и низкие цены. Зал простой, в часы пик бывает очередь.',
      'Хорошо подходит для лёгкого раннего ужина в субботу перед забегом.',
    ]),
    order: [
      { name: 'Fish Amok w Rice', note: o('Fish in coconut curry with rice.', 'Рыба в кокосовом карри с рисом.') },
      { name: 'Nom Banh Chok Somlor Proher', note: o('Fresh rice noodles with fish gravy and herbs.', 'Свежая рисовая лапша с рыбной подливой и зеленью.') },
      { name: 'Bai Sach Chrouk', note: o('Grilled pork with rice.', 'Свинина на гриле с рисом.') },
      { name: 'Fried Rice with Shrimp', note: o('Plain and filling: carbohydrates for the walkers.', 'Просто и сытно: углеводы для тех, кто идёт полумарафон.') },
      { name: 'Mushroom and Tofu Amok', note: o('The vegetarian amok.', 'Вегетарианский амок.') },
    ],
    price: o('About $5–10 per person', 'Около $5–10 с человека'),
    know: o('Bring cash: listings disagree on whether cards are accepted. There is a kids’ menu.', 'Возьмите наличные: о том, принимают ли карты, справочники пишут по-разному. Есть детское меню.'),
    ratings: [
      { src: 'Google', score: 4.8, n: 2405 },
      { src: 'Tripadvisor', score: 4.8, n: 1040, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d11895742-Reviews-Tevy_s_Place-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-numbanhchok'],
    dist: { m: 254, min: 3, mode: 'walk' },
  },
  {
    id: 'banlle', place: 'banlle', group: 'more',
    kind: o('Vegetarian Khmer and Western dishes in a garden', 'Вегетарианские кхмерские и европейские блюда в саду'),
    about: o([
      'A vegetarian and vegan restaurant in a garden, on the same street as Tevy’s Place. Reviews praise the calm setting, the big portions and the many vegan choices. A few guests find the curries mild.',
    ], [
      'Вегетарианский и веганский ресторан в саду, на той же улице, что и Tevy’s Place. В отзывах хвалят спокойную обстановку, большие порции и выбор веганских блюд. Некоторым гостям карри показались пресными.',
    ]),
    order: [
      { name: 'Traditional Mushroom Lok Lak', note: o('The beef classic, made with mushrooms.', 'Классика из говядины, но с грибами.') },
      { name: 'Vegetable Amok' },
      { name: 'Khmer Curry' },
      { name: 'Moringa Soup' },
    ],
    price: o('About $5–10 per person', 'Около $5–10 с человека'),
    know: o('Closed on Tuesdays. Bring cash.', 'По вторникам закрыто. Возьмите наличные.'),
    ratings: [
      { src: 'Google', score: 4.7, n: 988 },
      { src: 'Tripadvisor', score: 4.6, n: 695, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d8416461-Reviews-Banlle_Vegetarian_Restaurant-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-korko'],
    dist: { m: 228, min: 3, mode: 'walk' },
  },
  {
    id: 'redfox', place: 'redfox', group: 'more',
    kind: o('Espresso bar with all-day breakfast in Kandal Village', 'Кофейня с завтраками весь день в Kandal Village'),
    about: o([
      'An espresso café on Hup Guan Street, open since late 2014. The breakfast menu runs all day and marks vegetarian, vegan and gluten-free dishes. It is small and often busy; the upstairs room is air-conditioned.',
    ], [
      'Кофейня на улице Hup Guan, работает с конца 2014 года. Завтраки подают весь день, в меню отмечены вегетарианские, веганские и безглютеновые блюда. Место маленькое, часто занято; наверху зал с кондиционером.',
    ]),
    order: [
      { name: 'Smashed Avocado on Sourdough' },
      { name: 'Peanut Butter Pancakes', note: o('Erik’s likely pick.', 'Скорее всего, выбор Эрика.') },
      { name: 'Cream Cheese Bagel' },
      { name: 'Eggs on toast' },
    ],
    price: o('Breakfast dishes $2.75–4.75', 'Завтраки $2,75–4,75'),
    know: o('Closed on Wednesdays. Old or worn dollar notes are not accepted.', 'По средам закрыто. Старые и потёртые доллары не принимают.'),
    ratings: [
      { src: 'Google', score: 4.7, n: 1382 },
      { src: 'Tripadvisor', score: 4.8, n: 835, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d7205637-Reviews-The_Little_Red_Fox_Espresso-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-avotoast', 'dish-flatwhite'],
    dist: { m: 497, min: 7, mode: 'walk' },
  },
  {
    id: 'spoons', place: 'spoons', group: 'more',
    kind: o('Training restaurant: Cambodian cooking for a cause', 'Учебный ресторан: камбоджийская кухня и доброе дело'),
    about: o([
      'Hospitality trainees cook and serve here, and all the profit pays for their education. The menu calls itself Cambodian fusion, and the dining room is an open-air bamboo hall near Wat Damnak.',
      'Reviews praise the food and the portions. It fills up in the evening, so book for dinner.',
    ], [
      'Здесь готовят и обслуживают ученики школы гостеприимства, а вся прибыль идёт на их обучение. Меню называет себя камбоджийским фьюжном, зал устроен в открытом бамбуковом павильоне рядом с Ват Дамнак.',
      'В отзывах хвалят еду и порции. Вечером зал заполняется, на ужин лучше бронировать.',
    ]),
    order: [
      { name: 'Num Kruk', note: o('Small coconut and rice cakes.', 'Маленькие лепёшки из риса и кокоса.') },
      { name: 'Hmok Fish', note: o('The kitchen’s spelling of fish amok.', 'Так здесь называют амок из рыбы.') },
      { name: 'Turk Kroeung', note: o('A herb and fish dip with fresh vegetables.', 'Соус из трав и рыбы со свежими овощами.') },
      { name: 'Khmer Caramelized Pork Belly' },
      { name: 'Pork Rib Pineapple Coconut Sour Soup' },
    ],
    price: o('Mains $5.95–10.75, starters $4.25–5.95', 'Основные блюда $5,95–10,75, закуски $4,25–5,95'),
    know: o('There is a kids’ menu and a vegetarian section.', 'Есть детское меню и вегетарианский раздел.'),
    ratings: [
      { src: 'Google', score: 4.8, n: 975 },
      { src: 'Tripadvisor', score: 4.8, n: 1200, url: 'https://www.tripadvisor.com/Restaurant_Review-g297390-d11549140-Reviews-Spoons_Cafe_Restaurant-Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-amok2'],
    dist: { m: 852, min: 11, mode: 'walk' },
  },
  {
    id: 'maom', place: 'maom', group: 'more',
    kind: o('Traditional Khmer dishes in a wooden house on the road to Angkor', 'Традиционные кхмерские блюда в деревянном доме по дороге к Ангкору'),
    about: o([
      'A traditional Khmer wooden house with a garden on Komai Road, between town and Angkor Wat and on the same road as the APOPO centre. It works as a lunch stop on a temple day or before the rats on Sunday.',
      'The menu is classic Khmer, with a separate Western list. Reviews praise the fish amok, the pomelo salad and the service.',
    ], [
      'Традиционный кхмерский деревянный дом с садом на Komai Road, между городом и Ангкор-Ватом, на той же дороге, что и центр APOPO. Подходит для обеда в день храмов или перед визитом к крысам в воскресенье.',
      'В меню классические кхмерские блюда, европейские вынесены в отдельный список. В отзывах хвалят амок из рыбы, салат из помело и сервис.',
    ]),
    order: [
      { name: 'Fish Amok' },
      { name: 'Nom Banh Chok', note: o('Rice noodles with fish gravy.', 'Рисовая лапша с рыбной подливой.') },
      { name: 'Prahok Ktiss', note: o('Pork with fermented fish paste and coconut milk.', 'Свинина с пастой из ферментированной рыбы и кокосовым молоком.') },
      { name: 'Kor Ko Khmer Soup', note: o('A thick vegetable soup.', 'Густой овощной суп.') },
      { name: 'Beef Lok Lak' },
    ],
    price: o('Mains $6.50–15, soups $7.50–9', 'Основные блюда $6,50–15, супы $7,50–9'),
    know: o('Eight vegetarian dishes. Book through the website or by phone.', 'Восемь вегетарианских блюд. Бронируйте через сайт или по телефону.'),
    ratings: [
      { src: 'Google', score: 4.9, n: 723 },
      { src: 'Tripadvisor', score: 5.0, url: 'https://www.tripadvisor.com/Restaurant_Review-g12591811-d27981848-Reviews-Maom_Khmer_Cuisine-Svay_Dangkum_Siem_Reap_Siem_Reap_Province.html' },
    ],
    photos: ['dish-prahokktis2'],
    dist: { m: 3053, mode: 'car' },
  },
];
