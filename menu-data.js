const menuData = [
  // ПІЦА
  {
    id: 'p1',
    category: 'pizza',
    name: 'Маргарита',
    name_en: 'Margherita',
    description: 'Класична піца з томатним соусом, моцарелою та свіжим базиліком.',
    description_en: 'Classic pizza with tomato sauce, mozzarella and fresh basil.',
    composition: 'Тісто, томатний соус, сир моцарела, помідори, базилік, оливкова олія.',
    weight: '450 г',
    weight_en: '450 g',
    price: 180,
    image: 'https://images.unsplash.com/photo-1751200884901-c1c6f43ae1d6?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'p2',
    category: 'pizza',
    name: 'Пепероні',
    name_en: 'Pepperoni',
    description: 'Гостра піца з італійською ковбасою пепероні.',
    description_en: 'Spicy pizza with Italian pepperoni sausage.',
    composition: 'Тісто, томатний соус, сир моцарела, пепероні, перець чилі.',
    weight: '500 г',
    weight_en: '500 g',
    price: 240,
    image: 'https://images.unsplash.com/photo-1666304819875-bb1ef98391bb?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'p3',
    category: 'pizza',
    name: 'Чотири сири',
    name_en: 'Four Cheeses',
    description: 'Ніжна піца на вершковій основі з чотирма видами сиру.',
    description_en: 'Delicate pizza on a creamy base with four kinds of cheese.',
    composition: 'Тісто, вершковий соус, моцарела, пармезан, горгонзола, чедер.',
    weight: '480 г',
    weight_en: '480 g',
    price: 260,
    image: 'https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },

  // ПАСТА
  {
    id: 'pa1',
    category: 'pasta',
    name: 'Карбонара',
    name_en: 'Carbonara',
    description: 'Автентична італійська паста з гуанчіале, жовтком та пекоріно.',
    description_en: 'Authentic Italian pasta with guanciale, egg yolk and pecorino.',
    composition: 'Спагеті, бекон (гуанчіале), яєчний жовток, сир пармезан, чорний перець.',
    weight: '350 г',
    weight_en: '350 g',
    price: 195,
    image: 'https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'pa2',
    category: 'pasta',
    name: 'Болоньєзе',
    name_en: 'Bolognese',
    description: 'Паста з насиченим м\'ясним рагу та томатами.',
    description_en: 'Pasta with a rich meat ragù and tomatoes.',
    composition: 'Тальятелле, фарш яловичий, томатний соус, цибуля, морква, селера, вино.',
    weight: '400 г',
    weight_en: '400 g',
    price: 210,
    image: 'https://images.unsplash.com/photo-1526121831791-40b298302271?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'pa3',
    category: 'pasta',
    name: 'Фетучіні з куркою та грибами',
    name_en: 'Fettuccine with chicken & mushrooms',
    description: 'Вершкова паста з ніжним курячим філе та печерицями.',
    description_en: 'Creamy pasta with tender chicken fillet and mushrooms.',
    composition: 'Фетучіні, куряче філе, печериці, вершки, часник, пармезан.',
    weight: '380 г',
    weight_en: '380 g',
    price: 225,
    image: 'https://images.unsplash.com/photo-1550431221-6f1495d56cf3?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },

  // САЛАТИ
  {
    id: 's1',
    category: 'salads',
    name: 'Цезар з куркою',
    name_en: 'Caesar with chicken',
    description: 'Хрусткий салат ромен, соковита курка, грінки та фірмовий соус.',
    description_en: 'Crisp romaine, juicy chicken, croutons and our signature dressing.',
    composition: 'Мікс салату, куряче філе, перепелині яйця, томати чері, пармезан, грінки, соус Цезар.',
    weight: '250 г',
    weight_en: '250 g',
    price: 185,
    image: 'https://images.unsplash.com/photo-1746211108786-ca20c8f80ecd?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 's2',
    category: 'salads',
    name: 'Грецький',
    name_en: 'Greek salad',
    description: 'Свіжий салат зі стиглими овочами та сиром фета.',
    description_en: 'Fresh salad with ripe vegetables and feta cheese.',
    composition: 'Помідори, огірки, болгарський перець, сир фета, оливки, синя цибуля, оливкова олія.',
    weight: '300 г',
    weight_en: '300 g',
    price: 160,
    image: 'https://images.unsplash.com/photo-1745126010010-da1c6f5300a9?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 's3',
    category: 'salads',
    name: 'Салат з прошуто та грушею',
    name_en: 'Prosciutto & pear salad',
    description: 'Вишукане поєднання солоного прошуто, солодкої груші та сиру дорблю.',
    description_en: 'A refined mix of salty prosciutto, sweet pear and blue cheese.',
    composition: 'Рукола, прошуто, груша, сир дорблю, волоський горіх, медово-гірчична заправка.',
    weight: '220 г',
    weight_en: '220 g',
    price: 215,
    image: 'https://images.unsplash.com/photo-1555057949-7e4a30956f1f?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },

  // НАПОЇ
  {
    id: 'd1',
    category: 'drinks',
    name: 'Лимонад Цитрусовий',
    name_en: 'Citrus lemonade',
    description: 'Освіжаючий лимонад власного приготування.',
    description_en: 'Refreshing house-made lemonade.',
    composition: 'Лимон, апельсин, м\'ята, цукровий сироп, газована вода, лід.',
    weight: '400 мл',
    weight_en: '400 ml',
    price: 85,
    image: 'https://images.unsplash.com/photo-1555949366-819808d99159?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'd2',
    category: 'drinks',
    name: 'Матча Лате',
    name_en: 'Matcha latte',
    description: 'Ніжний японський чай матча зі збитим молоком.',
    description_en: 'Delicate Japanese matcha tea with frothed milk.',
    composition: 'Чай матча, молоко (коров\'яче або рослинне), сироп за бажанням.',
    weight: '300 мл',
    weight_en: '300 ml',
    price: 110,
    image: 'https://images.unsplash.com/photo-1560148196-df61132466ce?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'd3',
    category: 'drinks',
    name: 'Капучино',
    name_en: 'Cappuccino',
    description: 'Класичний кавовий напій з густою молочною пінкою.',
    description_en: 'Classic coffee drink with thick milk foam.',
    composition: 'Еспресо, спінене молоко.',
    weight: '250 мл',
    weight_en: '250 ml',
    price: 65,
    image: 'https://images.unsplash.com/photo-1550731358-491ded4af838?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },

  // ДЕСЕРТИ
  {
    id: 'de1',
    category: 'desserts',
    name: 'Тирамісу',
    name_en: 'Tiramisu',
    description: 'Ніжний італійський десерт на основі маскарпоне та печива савоярді.',
    description_en: 'Delicate Italian dessert based on mascarpone and savoiardi biscuits.',
    composition: 'Сир маскарпоне, печиво савоярді, кава еспресо, яйця, цукор, какао.',
    weight: '150 г',
    weight_en: '150 g',
    price: 140,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'de2',
    category: 'desserts',
    name: 'Чизкейк Нью-Йорк',
    name_en: 'New York cheesecake',
    description: 'Класичний випечений чизкейк з ягідним кюлі.',
    description_en: 'Classic baked cheesecake with berry coulis.',
    composition: 'Крем-сир, вершки, пісочна основа, яйця, ваніль, ягідний соус.',
    weight: '160 г',
    weight_en: '160 g',
    price: 135,
    image: 'https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  },
  {
    id: 'de3',
    category: 'desserts',
    name: 'Фондан шоколадний',
    name_en: 'Chocolate fondant',
    description: 'Кекс з рідкою шоколадною серединкою, подається з кулькою морозива.',
    description_en: 'A cake with a molten chocolate center, served with a scoop of ice cream.',
    composition: 'Шоколад, вершкове масло, борошно, яйця, цукор, ванільне морозиво.',
    weight: '180 г',
    weight_en: '180 g',
    price: 155,
    image: 'https://images.unsplash.com/photo-1676300184760-aa72b43f13cb?auto=format&fit=crop&w=600&h=400&q=80',
    available: true
  }
];

// Робимо доступним глобально
window.menuData = menuData;
