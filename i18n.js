// ============================================================================
// Food&Vibe — двомовність (UK / EN)
// Статичний текст перекладається по текстових вузлах DOM за словником UK→EN,
// динамічний (картки, кошик) — через window.t / window.money / window.dishField.
// Вибір мови зберігається у localStorage; перемикач перезавантажує сторінку.
// ============================================================================
(function () {
  'use strict';

  var LANG_KEY = 'cafe_lang';
  var lang;
  try { lang = localStorage.getItem(LANG_KEY) || 'uk'; } catch (e) { lang = 'uk'; }
  if (lang !== 'en' && lang !== 'uk') lang = 'uk';
  window.currentLang = lang;

  // --- Рядки для JS-контенту (картки, кошик, чекаут) ---
  var UI = {
    uk: {
      addToCart: 'У кошик',
      unavailable: 'Немає в наявності',
      fresh: '🌿 Свіже',
      hitOfDay: '🔥 Хіт дня',
      remove: 'Видалити',
      cartEmpty: 'Ваш кошик порожній 🛒',
      freeDeliveryDone: '🎉 <strong>Ура!</strong> У вас безкоштовна доставка!',
      freeDeliveryAdd: 'Додайте товарів ще на <strong>{n}</strong> для безкоштовної доставки!',
      toastAdded: '✅ <strong>{name}</strong> додано в кошик',
      summaryItems: 'Товари',
      summaryDelivery: 'Доставка',
      summaryFree: 'Безкоштовно',
      summaryDiscount: 'Знижка за самовивіз (10%)',
      btnConfirm: 'Підтвердити',
      btnPay: 'Перейти до оплати',
      btnProcessing: 'Обробка...',
      themeLight: 'Увімкнути світлу тему',
      themeDark: 'Увімкнути темну тему',
      phoneError: 'Невалідний формат. Приклад: +38 (000) 000-00-00 або 0000000000'
    },
    en: {
      addToCart: 'Add to cart',
      unavailable: 'Out of stock',
      fresh: '🌿 Fresh',
      hitOfDay: '🔥 Hit of the day',
      remove: 'Remove',
      cartEmpty: 'Your cart is empty 🛒',
      freeDeliveryDone: "🎉 <strong>Yay!</strong> You've got free delivery!",
      freeDeliveryAdd: 'Add <strong>{n}</strong> more for free delivery!',
      toastAdded: '✅ <strong>{name}</strong> added to cart',
      summaryItems: 'Items',
      summaryDelivery: 'Delivery',
      summaryFree: 'Free',
      summaryDiscount: 'Pickup discount (10%)',
      btnConfirm: 'Confirm',
      btnPay: 'Proceed to payment',
      btnProcessing: 'Processing...',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      phoneError: 'Invalid format. Example: +38 (000) 000-00-00 or 0000000000'
    }
  };

  window.t = function (key) {
    var pack = UI[window.currentLang] || UI.uk;
    return (pack[key] != null) ? pack[key] : (UI.uk[key] != null ? UI.uk[key] : key);
  };
  window.money = function (n) {
    return window.currentLang === 'en' ? (n + ' UAH') : (n + ' грн');
  };
  window.dishField = function (item, base) {
    if (window.currentLang === 'en') return item[base + '_en'] || item[base];
    return item[base];
  };
  window.toggleLang = function () {
    var next = window.currentLang === 'en' ? 'uk' : 'en';
    try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
    location.reload();
  };

  // --- Статичний словник UK → EN (ключі нормалізовані: пробіли/апострофи) ---
  var MAP = {
    // Навігація
    'Головна': 'Home',
    'Меню': 'Menu',
    'Доставка': 'Delivery',
    'Про нас': 'About',
    'Контакти': 'Contacts',

    // Hero (головна)
    'Ласкаво просимо до': 'Welcome to',
    'Затишне міське кафе': 'Cozy city café',
    'Справжній смак у кожному шматочку: від гарячої піци до найніжніших десертів. Замовляй з доставкою або завітай до нас.':
      'Real taste in every bite — from hot pizza to the most delicate desserts. Order delivery or drop in to see us.',
    'Обрати страву': 'Choose a dish',

    // Фірмові страви
    'Смак найкращого': 'A taste of the best',
    'Наші': 'Our',
    'фірмові страви': 'signature dishes',
    'Показати все меню': 'View full menu',

    // Промо
    'Спеціальна пропозиція': 'Special offer',
    'Знижка': 'Get',
    'у щасливі години': 'off during happy hours',
    'Замовляй будь-які дві піци з 12:00 до 15:00 та отримуй знижку 20% на все замовлення. Ідеально для обіду в офісі чи з друзями.':
      'Order any two pizzas from 12:00 to 15:00 and get 20% off your whole order. Perfect for lunch at the office or with friends.',
    'Замовити зараз': 'Order now',

    // Історія (головна)
    'Наша історія': 'Our story',
    'Зроблено з душею,': 'Made with soul,',
    "подано з любов'ю": 'served with love',
    "Food&Vibe народилося з простої ідеї: створити місце, де кожен гість почуватиметься як вдома. Ми використовуємо лише свіжі локальні продукти та італійське борошно для піци і пасти — і вкладаємо душу в кожне замовлення.":
      'Food&Vibe was born from a simple idea: to create a place where every guest feels at home. We use only fresh local produce and Italian flour for our pizza and pasta — and put our soul into every order.',
    'Дізнатися більше': 'Learn more',
    'Років досвіду': 'Years of experience',
    'Страв у меню': 'Dishes on the menu',
    'Задоволених гостей': 'Happy guests',

    // Відгуки
    'Відгуки': 'Reviews',
    'Що кажуть': 'What',
    'наші гості': 'our guests say',
    'Олена К.': 'Olena K.',
    'Андрій М.': 'Andriy M.',
    'Марія С.': 'Maria S.',
    'Неймовірна піца та дуже привітний персонал! Атмосфера затишна, а десерти — просто мрія. Тепер це наше улюблене місце для сімейних вечерь.':
      'Incredible pizza and very friendly staff! The atmosphere is cozy and the desserts are a dream. This is now our favorite spot for family dinners.',
    'Замовляли доставку на офіс — все приїхало гарячим і точно вчасно. Карбонара як в Італії. Однозначно рекомендую!':
      'We ordered delivery to the office — everything arrived hot and right on time. The carbonara tastes like Italy. Highly recommend!',
    'Найкращий тирамісу в місті! Замовляю щотижня через сайт — зручний кошик і завжди приємний бонус за самовивіз.':
      'The best tiramisu in town! I order every week through the site — a handy cart and always a nice bonus for pickup.',

    // Переваги (features)
    'Свіжі продукти': 'Fresh ingredients',
    'Лише локальні постачальники та італійське борошно для піци і пасти.':
      'Only local suppliers and Italian flour for our pizza and pasta.',
    'Готуємо з душею': 'Cooked with soul',
    'Кожна страва готується на замовлення — без заготовок наперед.':
      'Every dish is made to order — nothing prepared in advance.',
    'Швидка доставка': 'Fast delivery',
    'Гаряча їжа за 45 хвилин. Безкоштовно від 400 грн замовлення.':
      'Hot food in 45 minutes. Free on orders over 400 UAH.',
    "З любов'ю до гостей": 'Made with love',
    'Затишна атмосфера, де кожен відчуває себе як вдома.':
      'A cozy atmosphere where everyone feels at home.',

    // Футер (чек)
    '*** ЧЕК ГОСТЯ ***': '*** GUEST RECEIPT ***',
    'Адреса': 'Address',
    'Телефон': 'Phone',
    'Пн – Пт': 'Mon – Fri',
    'Сб – Нд': 'Sat – Sun',
    'до 22:30': 'until 22:30',
    'вул. Соборна, 15, Надвірна': '15 Soborna St., Nadvirna',
    'Дякуємо, що ви з нами!': 'Thank you for being with us!',
    '© 2026 Food&Vibe Cafe · Всі права захищені': '© 2026 Food&Vibe Cafe · All rights reserved',
    'Навчальний проєкт: кафе й відгуки вигадані': 'Student project: the café and reviews are fictional',

    // Кошик / чекаут / успіх (статичні)
    'Ваш кошик': 'Your cart',
    'Разом:': 'Total:',
    'Оформити замовлення': 'Place an order',
    'Навчальний проєкт: замовлення нікуди не надсилається': 'Student project: orders are not sent anywhere',
    'Оформлення замовлення': 'Checkout',
    "Ім'я": 'Name',
    'Адреса доставки': 'Delivery address',
    'Час отримання замовлення': 'Order time',
    'Якнайшвидше (~45 хв)': 'As soon as possible (~45 min)',
    'Спосіб оплати': 'Payment method',
    'Готівкою при отриманні': 'Cash on delivery',
    'Карткою онлайн': 'Card online',
    'Підтвердити': 'Confirm',
    'Самовивіз': 'Pickup',
    '0 грн': '0 UAH',
    'Дякуємо за замовлення!': 'Thank you for your order!',
    'Замовлення': 'Order',
    'прийнято. Це демонстрація: його нікуди не надіслано.': "accepted. This is a demo: it hasn't been sent anywhere.",
    'Наш менеджер зв\'яжеться з вами найближчим часом для підтвердження деталей.':
      'Our manager will contact you shortly to confirm the details.',
    'На головну': 'Home page',

    // Меню (сторінка)
    'Що ми': 'What we',
    'готуємо': 'cook',
    'Всі страви': 'All dishes',
    'Піца': 'Pizza',
    'Паста': 'Pasta',
    'Салати': 'Salads',
    'Напої': 'Drinks',
    'Десерти': 'Desserts',

    // Доставка (сторінка)
    'Умови': 'Terms',
    'Доставка та': 'Delivery &',
    "🛵 Кур'єрська доставка": '🛵 Courier delivery',
    'Ми піклуємося про те, щоб ваші улюблені страви приїжджали гарячими та смачними. Доставка здійснюється у спеціальних термосумках.':
      'We make sure your favorite dishes arrive hot and delicious. Delivery is made in special thermal bags.',
    'Зелена зона (Центр та прилеглі райони):': 'Green zone (city center and nearby areas):',
    'доставка 50 грн. Безкоштовно при замовленні від 400 грн. Час: 30-45 хв.':
      'delivery 50 UAH. Free on orders over 400 UAH. Time: 30–45 min.',
    'Жовта зона (Віддалені райони та передмістя):': 'Yellow zone (outlying areas and suburbs):',
    'доставка 80 грн. Безкоштовно при замовленні від 700 грн. Час: 60-75 хв.':
      'delivery 80 UAH. Free on orders over 700 UAH. Time: 60–75 min.',
    "*Час доставки може бути збільшено у години пік або через складні погодні умови. Наш оператор обов'язково попередить вас!":
      '*Delivery time may increase during peak hours or in bad weather. Our operator will always warn you in advance!',
    '🏃 Самовивіз (Знижка 10%)': '🏃 Pickup (10% discount)',
    'Забирайте замовлення самостійно та отримуйте приємний бонус у вигляді знижки 10% на чек!':
      'Pick up your order yourself and get a nice bonus — a 10% discount on your bill!',
    'Адреса:': 'Address:',
    'вул. Соборна, 15': '15 Soborna St.',
    'Час готовності:': 'Ready in:',
    '15-25 хвилин після підтвердження': '15–25 minutes after confirmation',
    'Видача:': 'Pickup hours:',
    'з 10:00 до 22:30 щодня': '10:00–22:30 daily',

    // Контакти (сторінка)
    'Зв\'яжіться': 'Get',
    'з нами': 'in touch',
    'Контактна інформація': 'Contact information',
    '📍 Адреса:': '📍 Address:',
    '📞 Телефон:': '📞 Phone:',
    '✉️ Email:': '✉️ Email:',
    '⏰ Графік роботи:': '⏰ Opening hours:',
    'Пн-Пт: 10:00 - 22:00': 'Mon–Fri: 10:00 – 22:00',
    'Сб-Нд: 11:00 - 23:00': 'Sat–Sun: 11:00 – 23:00',
    'Прокласти маршрут': 'Get directions',

    // Заголовки сторінок (page hero eyebrows)
    'Історія': 'Story',
    'Наша': 'Our',

    // Про нас (сторінка) — абзаци історії
    'Food&Vibe народилося з простої ідеї: створити місце, де кожен гість почуватиметься як вдома, а їжа приноситиме щиру радість. Ми розпочали свій шлях як невелика сімейна пекарня, але завдяки вашій любові виросли у повноцінне міське кафе.':
      'Food&Vibe was born from a simple idea: to create a place where every guest feels at home and food brings genuine joy. We started out as a small family bakery, but thanks to your love we grew into a full city café.',
    'Наш секрет простий — ми використовуємо лише свіжі локальні продукти, італійське борошно для піци та пасти, і вкладаємо душу в кожне замовлення. Незалежно від того, чи забігли ви на ранкову каву, чи замовили великий сет для вечірки — ми гарантуємо незмінно високу якість.':
      'Our secret is simple — we use only fresh local produce and Italian flour for pizza and pasta, and put our soul into every order. Whether you popped in for a morning coffee or ordered a big set for a party, we guarantee consistently high quality.',

    // Плейсхолдери / aria
    "Ваше ім'я": 'Your name',
    'Вулиця, будинок, квартира': 'Street, building, apartment',
    'Відкрити кошик': 'Open cart',
    'Відкрити меню': 'Open menu',
    'Закрити кошик': 'Close cart',
    'Закрити вікно оформлення': 'Close checkout window',
    'Змінити тему': 'Change theme',

    // <title> сторінок
    'Food&Vibe — кафе в Надвірній': 'Food&Vibe — café in Nadvirna',
    'Меню — Food&Vibe': 'Menu — Food&Vibe',
    'Доставка та самовивіз — Food&Vibe': 'Delivery & Pickup — Food&Vibe',
    'Про нас — Food&Vibe': 'About — Food&Vibe',
    'Контакти — Food&Vibe': 'Contacts — Food&Vibe'
  };

  function norm(s) {
    return s
      .replace(/ /g, ' ')
      .replace(/[‘’ʼ]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function translateStatic() {
    if (window.currentLang !== 'en') return; // українська — це вихідна мова

    // 1) Текстові вузли
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      var en = MAP[norm(raw)];
      if (en != null) {
        var lead = (raw.match(/^\s*/) || [''])[0];
        var trail = (raw.match(/\s*$/) || [''])[0];
        node.nodeValue = lead + en + trail;
      }
    });

    // 2) Атрибути placeholder та aria-label
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      var en = MAP[norm(el.getAttribute('placeholder'))];
      if (en != null) el.setAttribute('placeholder', en);
    });
    document.querySelectorAll('[aria-label]').forEach(function (el) {
      var en = MAP[norm(el.getAttribute('aria-label'))];
      if (en != null) el.setAttribute('aria-label', en);
    });

    // 3) <title>
    var tEn = MAP[norm(document.title)];
    if (tEn != null) document.title = tEn;
  }

  function setLangButton() {
    document.querySelectorAll('.lang-toggle').forEach(function (btn) {
      btn.textContent = window.currentLang === 'en' ? 'УКР' : 'EN';
      btn.setAttribute('aria-label',
        window.currentLang === 'en' ? 'Switch to Ukrainian' : 'Switch to English / Змінити мову на англійську');
    });
  }

  // defer гарантує, що DOM уже розібрано на момент виконання
  document.documentElement.lang = window.currentLang;
  translateStatic();
  setLangButton();
})();
