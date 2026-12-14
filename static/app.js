const storedLanguage = localStorage.getItem("dailyTableLanguage");
const state = { plan: "lunch", days: 20, zone: "central", pricing: null, language: ["ru", "kk", "en"].includes(storedLanguage) ? storedLanguage : "ru", menu: [] };
const translations = {
  "Now serving Almaty · Weekday delivery, made easy": ["Теперь работаем в Алматы · Доставка по будням", "Алматыда қызмет көрсетеміз · Жұмыс күндері жеткізу"],
  "Daily Table home": ["На главную Daily Table", "Daily Table басты беті"],
  "Main navigation": ["Основная навигация", "Негізгі мәзір"],
  "How it works": ["Как это работает", "Қалай жұмыс істейді"], "The menu": ["Меню", "Мәзір"], "Subscriptions": ["Подписки", "Жазылымдар"], "Build your week": ["Собрать план", "Жоспар құру"],
  "Choose language": ["Выбрать язык", "Тілді таңдау"], "Open menu": ["Открыть меню", "Мәзірді ашу"],
  "GOOD FOOD, A GOOD ROUTINE": ["ВКУСНАЯ ЕДА — ХОРОШАЯ ПРИВЫЧКА", "ДӘМДІ ТАҒАМ — ЖАҚСЫ ӘДЕТ"],
  "A better lunch.": ["Вкусный обед.", "Дәмді түскі ас."], "On repeat.": ["Каждый день.", "Күн сайын."],
  "Your weekday table, taken care of. Fresh, thoughtful meals delivered to your door — right when your day needs a pause.": ["Мы позаботимся о вашем обеде в будни. Свежие, продуманные блюда доставим к двери — как раз к передышке посреди дня.", "Жұмыс күндеріндегі асыңызды біз ойластырамыз. Жаңа дайындалған дәмді тағамды күніңіздегі үзіліске дәл жеткіземіз."],
  "Find your plan": ["Выбрать план", "Жоспарды таңдау"], "From ₸3,395": ["От ₸3 395", "₸3 395 бастап"], "per lunch on a 20-day plan": ["за обед в плане на 20 дней", "20 күндік жоспарда бір түскі асқа"],
  "Made for real workdays": ["Для настоящих рабочих будней", "Жұмыс күндеріне"], "and very real appetites.": ["и хорошего аппетита.", "және жақсы тәбетке арналған."],
  "GOOD MOOD": ["ХОРОШЕЕ НАСТРОЕНИЕ", "ЖАҚСЫ КӨҢІЛ-КҮЙ"], "IN A BOWL": ["В МИСКЕ", "ТӘРЕЛКЕДЕ"], "FRESHLY MADE": ["ТОЛЫҚТАЙ ЖАҢА", "ЖАҢА ДАЙЫНДАЛҒАН"], "IN ALMATY": ["В АЛМАТЫ", "АЛМАТЫДА"],
  "One less": ["Одной заботой", "Бір уайым"], "thing to think": ["меньше.", "аз."], "about.": ["", ""],
  "01 / EVERYDAY GOODNESS": ["01 / ХОРОШЕЕ КАЖДЫЙ ДЕНЬ", "01 / КҮНДЕЛІКТІ ИГІЛІК"], "SCROLL TO FIND YOUR TABLE": ["ЛИСТАЙТЕ К СВОЕМУ ОБЕДУ", "ЖОСПАРДЫ КӨРУ ҮШІН ТӨМЕН ЖЫЛЖЫҢЫЗ"],
  "Our promise": ["Наше обещание", "Біздің уәдеміз"], "GOOD FOOD, NO GUESSWORK": ["ВКУСНО. БЕЗ ЛИШНИХ ВОПРОСОВ", "ДӘМДІ ТАҒАМ. АРТЫҚ ӘУРЕСІЗ"], "YOUR LUNCH, SORTED": ["ОБЕД УЖЕ РЕШЁН", "ТҮСКІ АС ДАЙЫН"],
  "EASY AS YOUR LUNCH BREAK": ["ПРОЩЕ, ЧЕМ ОБЕДЕННЫЙ ПЕРЕРЫВ", "ТҮСКІ ҮЗІЛІСТЕЙ ОҢАЙ"], "Good food.": ["Вкусная еда.", "Дәмді тағам."], "Clear plan.": ["Понятный план.", "Нақты жоспар."],
  "Pick your days, pick your meals. We cook to order and bring a little more ease to every weekday.": ["Выберите количество дней и формат питания. Мы приготовим заказ и сделаем каждый будний день немного проще.", "Күн санын және ас түрін таңдаңыз. Тапсырысты жаңа дайындап, әр жұмыс күніңізді жеңілдетеміз."],
  "Choose your rhythm": ["Выберите свой ритм", "Өзіңізге ыңғайлысын таңдаңыз"], "Five, ten or twenty weekdays. Decide once, then let lunch take care of itself.": ["Один, пять, десять или двадцать будних дней. Выберите один раз — и обед будет ждать вас.", "Бір, бес, он немесе жиырма жұмыс күні. Бір рет таңдаңыз — түскі асыңыз дайын болады."],
  "We cook it fresh": ["Готовим свежим", "Жаңа піскен тағамдар"], "Good ingredients, thoughtful recipes and your order on the prep list. No guesswork.": ["Хорошие продукты, продуманные рецепты и ваш заказ в плане приготовления.", "Сапалы өнімдер, ойластырылған рецепттер және тапсырысыңыз — әзірлеу жоспарында."],
  "Lunch finds you": ["Обед приедет к вам", "Түскі асыңыз өзіңізге келеді"], "A clear delivery window, a fresh meal, and one less decision in the middle of your day.": ["Понятный интервал доставки, свежая еда и на одно решение меньше посреди дня.", "Нақты жеткізу уақыты, жаңа тағам және күніңіздегі бір шешімге аз уақыт."],
  "THE EVERYDAY EDIT": ["МЕНЮ НА КАЖДЫЙ ДЕНЬ", "КҮНДЕЛІКТІ МӘЗІР"], "Fresh from": ["Свежие блюда", "Жаңа тағамдар"], "our kitchen.": ["из нашей кухни.", "асханамыздан."],
  "A changing selection, made for the middle of your day. Every meal comes with clear ingredients and allergen information.": ["Меню меняется, чтобы сделать середину дня приятнее. Состав и аллергены указываем для каждого блюда.", "Күннің ортасында қуат беретін ауыспалы мәзір. Әр тағамның құрамы мен аллергендері көрсетіледі."],
  "Preparing today's menu…": ["Готовим сегодняшнее меню…", "Бүгінгі мәзірді дайындап жатырмыз…"], "DAILY TABLE /": ["DAILY TABLE /", "DAILY TABLE /"], "Sample allergens:": ["Аллергены (пример):", "Аллергендер (үлгі):"],
  "Market bowl": ["Боул с курицей", "Тауық еті қосылған боул"], "Roast chicken, warm grains, crisp greens and a bright herb sauce.": ["Запечённая курица, тёплая крупа, свежая зелень и ароматный травяной соус.", "Пеште піскен тауық еті, жылы жарма, көк шөп және хош иісті соус."],
  "High protein": ["Много белка", "Ақуызға бай"], "Balanced": ["Сбалансированное", "Теңгерімді"], "Dairy": ["Молочные продукты", "Сүт өнімдері"],
  "Garden plate": ["Овощная тарелка", "Көкөністер"], "Seasonal vegetables, golden chickpeas and lemon tahini.": ["Сезонные овощи, золотистый нут и тахини с лимоном.", "Маусымдық көкөністер, алтын түстес ноқат және лимон қосылған тахини."],
  "Vegetarian": ["Вегетарианское", "Вегетариандық"], "Plant-forward": ["Больше растений", "Өсімдік тағамдары"], "Sesame": ["Кунжут", "Күнжіт"],
  "Slow lunch": ["Домашний обед", "Үйдегідей түскі ас"], "A comforting daily plate, cooked simply and packed fresh.": ["Сытное блюдо на каждый день — просто приготовлено и упаковано свежим.", "Күнделікті тойымды ас — қарапайым дайындалып, жаңадан қапталады."],
  "Made fresh": ["Свежеприготовлено", "Жаңа дайындалған"], "No fuss": ["Без лишнего", "Артық әуресіз"], "Ask us for details": ["Уточните у нас", "Бізден нақтылаңыз"],
  "SAMPLE MENU": ["ПРИМЕР МЕНЮ", "МӘЗІР ҮЛГІСІ"], "Find your weekday plan": ["Выбрать план на будни", "Жұмыс күндеріне жоспар таңдау"],
  "MAKE ROOM FOR A BETTER BREAK": ["НАЙДИТЕ ВРЕМЯ ДЛЯ ХОРОШЕГО ОБЕДА", "ЖАҚСЫ ТҮСКІ АСҚА УАҚЫТ БӨЛІҢІЗ"], "Your week,": ["Ваша неделя,", "Сіздің аптаңыз,"], "your way.": ["ваши правила.", "өзіңіз қалағандай."],
  "Know your food budget from the start. Longer plans get a little more love with a bigger discount.": ["Стоимость известна заранее. Чем дольше план, тем больше скидка.", "Бағасы алдын ала белгілі. Жоспар ұзақ болған сайын жеңілдік те жоғары."],
  "How hungry is your day?": ["Какой у вас аппетит?", "Қанша ас ішесіз?"], "Lunch": ["Обед", "Түскі ас"], "One good meal": ["Одно хорошее блюдо", "Бір дәмді ас"], "Full day": ["Полный день", "Толық күн"], "Breakfast + lunch + dinner": ["Завтрак + обед + ужин", "Таңғы ас + түскі ас + кешкі ас"],
  "How many weekdays?": ["На сколько будних дней?", "Қанша жұмыс күніне?"], "day": ["день", "күн"], "days": ["дней", "күн"], "No discount": ["Без скидки", "Жеңілдіксіз"], "3% off": ["Скидка 3%", "3% жеңілдік"], "5% off": ["Скидка 5%", "5% жеңілдік"], "7% off": ["Скидка 7%", "7% жеңілдік"], "BEST VALUE": ["ВЫГОДНЕЕ", "ТИІМДІ"],
  "Where should we bring it?": ["Куда доставить?", "Қайда жеткізейік?"], "City centre": ["Центр города", "Қала орталығы"], "Included · ₸0": ["Включено · ₸0", "Бағаға кіреді · ₸0"], "Outer districts": ["Другие районы", "Қаланың шеткі аудандары"], "+ ₸1,100 per drop": ["+ ₸1 100 за доставку", "Әр жеткізуге + ₸1 100"], "We’ll confirm your exact delivery area when we get in touch.": ["Точный адрес доставки уточним при звонке.", "Нақты жеткізу мекенжайын хабарласқанда анықтаймыз."],
  "YOUR DAILY TABLE": ["ВАШ DAILY TABLE", "СІЗДІҢ DAILY TABLE"], "20 lunches": ["20 обедов", "20 түскі ас"], "full-day rations": ["полных рационов", "толық күндік мәзір"], "lunches": ["обедов", "түскі ас"], "Food subtotal": ["Еда", "Тағам құны"], "20-day plan discount": ["Скидка за план", "Жоспар жеңілдігі"], "Delivery": ["Доставка", "Жеткізу"], "Included": ["Включена", "Қосылған"], "YOUR PLAN TOTAL": ["ИТОГО ЗА ПЛАН", "ЖОСПАР БОЙЫНША БАРЛЫҒЫ"], "per weekday": ["за будний день", "жұмыс күніне"],
  "Start your plan": ["Оставить заявку", "Жоспарға өтінім беру"], "No payment today. We’ll confirm your menu, address and start date first.": ["Сейчас платить не нужно. Сначала подтвердим меню, адрес и дату начала.", "Қазір төлем жасалмайды. Алдымен мәзірді, мекенжайды және басталу күнін растаймыз."],
  "Feeding a team?": ["Заказываете для команды?", "Ұжымға тапсырыс бересіз бе?"], "20+ meals for the office get 10% off. Let’s make the lunch run easier.": ["От 20 обедов для офиса — скидка 10%. Организуем обеды для команды.", "Кеңсеге 20 немесе одан көп асқа — 10% жеңілдік. Ұжымның түскі асын жеңілдетеміз."], "Talk to us": ["Связаться с нами", "Бізбен байланысу"],
  "TAKE": ["ПЕРЕДОХНИТЕ", "ҮЗІЛІС"], "A BREATH": ["НЕМНОГО", "ЖАСАҢЫЗ"], "MAKE YOUR MIDDAY FEEL BETTER": ["СДЕЛАЙТЕ СВОЙ ПОЛДЕНЬ ПРИЯТНЕЕ", "ТҮСКІ УАҚЫТТЫ ЖАҒЫМДЫ ӨТКІЗІҢІЗ"], "Lunch is a little": ["Обед — это", "Түскі ас —"], "moment of yours.": ["ваше время.", "өзіңізге арналған сәт."], "Let’s plan your week": ["Спланируем вашу неделю", "Аптаңызды жоспарлайық"], "Good food. A clear plan. At your door.": ["Вкусная еда. Понятный план. У вашей двери.", "Дәмді тағам. Нақты жоспар. Есігіңізге дейін."],
  "MADE FOR ALMATY WORKDAYS": ["ДЛЯ РАБОЧИХ БУДНЕЙ В АЛМАТЫ", "АЛМАТЫДА ЖҰМЫС КҮНДЕРІ"], "Say hello": ["Напишите нам", "Бізге жазыңыз"], "Close dialog": ["Закрыть окно", "Терезені жабу"], "A GOOD THING STARTS HERE": ["ХОРОШЕЕ НАЧИНАЕТСЯ ЗДЕСЬ", "ЖАҚСЫЛЫҚ ОСЫ ЖЕРДЕН БАСТАЛАДЫ"], "Let’s set your": ["Давайте накроем", "Дастарқанды"], "table.": ["ваш стол.", "дайындайық."],
  "Leave your details and we’ll get back to you to confirm the menu, address and delivery start date.": ["Оставьте контакты — мы свяжемся с вами, чтобы согласовать меню, адрес и дату первой доставки.", "Байланыс деректерін қалдырыңыз — мәзірді, мекенжайды және алғашқы жеткізу күнін келісу үшін хабарласамыз."], "Your name": ["Ваше имя", "Атыңыз"], "How should we call you?": ["Как к вам обращаться?", "Сізге қалай хабарласамыз?"], "Phone": ["Телефон", "Телефон"], "Email": ["Эл. почта", "Эл. пошта"], "Preferred lunch window": ["Удобное время доставки", "Жеткізуге ыңғайлы уақыт"], "Request my plan": ["Отправить заявку", "Өтінім жіберу"], "By sending this request, you agree to be contacted about your Daily Table plan.": ["Отправляя заявку, вы соглашаетесь, что мы свяжемся с вами по поводу заказа Daily Table.", "Өтінім жіберу арқылы Daily Table тапсырысы бойынша сізбен байланысуға келісесіз."],
  "11:30–12:00": ["11:30–12:00", "11:30–12:00"], "12:00–12:30": ["12:00–12:30", "12:00–12:30"], "12:30–13:00": ["12:30–13:00", "12:30–13:00"],
};

const menuTranslations = {
  "market-bowl": { name: ["Сырники на завтрак", "Таңғы асқа арналған сырники"], description: ["Нежные сырники со сметаной и ягодным соусом.", "Қаймақ пен жидек соусы қосылған жұмсақ сырники."], tags: [["Завтрак", "Таңғы ас"], ["Творог и ягоды", "Ірімшік пен жидектер"]], allergens: [["Молочные продукты, яйца, глютен", "Сүт өнімдері, жұмыртқа, глютен"]] },
  "garden-plate": { name: ["Спагетти болоньезе", "Болоньезе спагеттиі"], description: ["Спагетти с мясным томатным соусом.", "Ет қосылған қызанақ тұздығындағы спагетти."], tags: [["Обед", "Түскі ас"], ["Сытное блюдо", "Тойымды тағам"]], allergens: [["Глютен", "Глютен"]] },
  "slow-lunch": { name: ["Куриный суп с лапшой", "Тауық еті мен кеспе сорпасы"], description: ["Лёгкий куриный бульон с курицей, овощами и лапшой.", "Тауық еті, көкөністер мен кеспе қосылған жеңіл сорпа."], tags: [["Ужин", "Кешкі ас"], ["Курица и овощи", "Тауық еті мен көкөністер"]], allergens: [["Глютен", "Глютен"]] },
};

const originalTextNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) originalTextNodes.push([walker.currentNode, walker.currentNode.nodeValue]);
const originalAttributes = [];
document.querySelectorAll("[aria-label], [placeholder]").forEach((element) => {
  ["aria-label", "placeholder"].forEach((attribute) => {
    if (element.hasAttribute(attribute)) originalAttributes.push([element, attribute, element.getAttribute(attribute)]);
  });
});
const currency = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const money = (amount) => `₸${currency.format(amount)}`;
const localized = (english) => state.language === "en" ? english : (translations[english]?.[state.language === "kk" ? 1 : 0] ?? english);

function translatePage() {
  const index = state.language === "kk" ? 1 : 0;
  document.documentElement.lang = state.language;
  document.title = state.language === "kk" ? "Daily Table — Күн сайын дәмді түскі ас" : state.language === "en" ? "Daily Table — A better lunch, on repeat" : "Daily Table — Вкусный обед каждый день";
  const description = document.querySelector('meta[name="description"]');
  description.content = state.language === "kk" ? "Алматыда жұмыс күндеріне жаңа дайындалған асқа жазылыңыз." : state.language === "en" ? "Fresh weekday lunches, planned ahead and delivered across Almaty. Choose a Daily Table food subscription." : "Подпишитесь на свежие обеды в будни с доставкой по Алматы.";
  originalTextNodes.forEach(([node, original]) => {
    const key = original.trim();
    if (!key) return;
    const translation = translations[key]?.[index];
    if (state.language === "en") node.nodeValue = original;
    else if (translation !== undefined) node.nodeValue = original.replace(key, translation);
    else if (key.startsWith("DAILY TABLE /")) node.nodeValue = original.replace(key, key.replace("DAILY TABLE /", "DAILY TABLE /"));
  });
  originalAttributes.forEach(([element, attribute, original]) => {
    element.setAttribute(attribute, state.language === "en" ? original : (translations[original]?.[index] ?? original));
  });
  document.querySelectorAll(".language-toggle button").forEach((button) => {
    const active = button.dataset.language === state.language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderMenu(state.menu);
  updateSummary();
}

async function loadPricing() {
  try {
    const response = await fetch("/api/pricing");
    if (!response.ok) throw new Error("Pricing is unavailable.");
    state.pricing = await response.json();
  } catch {
    state.pricing = {
      plans: { lunch: { daily_price: 3650 }, "full-ration": { daily_price: 5200 } },
      discounts: { 1: 0, 5: 0.03, 10: 0.05, 20: 0.07 },
      delivery: { central: 0, outer_per_drop: 1100 },
    };
  }
  updateSummary();
}

function totals() {
  const { daily_price: daily } = state.pricing.plans[state.plan];
  const discountRate = Number(state.pricing.discounts[state.days]);
  const subtotal = daily * state.days;
  const discount = Math.round(subtotal * discountRate);
  const delivery = state.zone === "outer" ? state.pricing.delivery.outer_per_drop * state.days : 0;
  return { daily, subtotal, discount, delivery, total: subtotal - discount + delivery };
}

function planLabel() {
  if (state.language === "en") return state.plan === "lunch" ? `${state.days} ${state.days === 1 ? "lunch" : "lunches"}` : `${state.days} ${state.days === 1 ? "full-day ration" : "full-day rations"}`;
  if (state.language === "kk") return state.plan === "lunch" ? `${state.days} күн · түскі ас` : `${state.days} күн · толық мәзір`;
  if (state.plan === "full-ration") return `${state.days} ${state.days === 1 ? "полный рацион" : "полных рационов"}`;
  const forms = state.days === 1 ? "обед" : state.days >= 2 && state.days <= 4 ? "обеда" : "обедов";
  return `${state.days} ${forms}`;
}

function updateSummary() {
  if (!state.pricing) return;
  const { daily, subtotal, discount, delivery, total } = totals();
  const discountPct = Math.round(Number(state.pricing.discounts[state.days]) * 100);
  const dayLabel = state.language === "kk" ? "күн" : state.language === "en" ? (state.days === 1 ? "day" : "days") : state.days === 1 ? "день" : "дней";
  document.querySelector("#summary-plan-name").textContent = planLabel();
  document.querySelector("#summary-price-daily").innerHTML = `${money(daily)} <small>/ ${state.language === "kk" ? "күн" : state.language === "en" ? "day" : "день"}</small>`;
  document.querySelector("#food-subtotal").textContent = money(subtotal);
  document.querySelector(".summary-breakdown div:nth-child(2) span:first-child").textContent = state.language === "kk" ? "Жоспар жеңілдігі" : state.language === "en" ? "Plan discount" : "Скидка за план";
  document.querySelector("#discount-line").textContent = discountPct ? `−${money(discount)} · ${discountPct}%` : (state.language === "kk" ? "Жеңілдік жоқ" : state.language === "en" ? "No discount" : "Без скидки");
  document.querySelector("#delivery-line").textContent = delivery ? money(delivery) : localized("Included");
  document.querySelector("#total-price").textContent = money(total);
  document.querySelector("#per-day-price").textContent = `${money(Math.round(total / state.days))} ${state.language === "kk" ? "күніне" : state.language === "en" ? "per weekday" : "за будний день"}`;
  const discountHeading = document.querySelector(".duration-choice[data-days='" + state.days + "'] small");
  if (discountHeading) discountHeading.textContent = discountPct ? (state.language === "kk" ? `${discountPct}% жеңілдік` : state.language === "en" ? `${discountPct}% off` : `Скидка ${discountPct}%`) : localized("No discount");
  const summaryPlan = document.querySelector(".summary-plan");
  if (summaryPlan) summaryPlan.setAttribute("aria-label", planLabel());
  document.querySelector(".summary-total > span").textContent = localized("YOUR PLAN TOTAL");
  const deliveryLabels = document.querySelectorAll(".delivery-caption");
  deliveryLabels.forEach((element) => { element.textContent = localized("We’ll confirm your exact delivery area when we get in touch."); });
  const discountLabel = document.querySelector(".summary-breakdown div:nth-child(2) span:first-child");
  discountLabel.textContent = state.language === "kk" ? "Жоспар жеңілдігі" : state.language === "en" ? "Plan discount" : "Скидка за план";
  const dayWord = document.querySelector("#per-day-price");
  if (dayWord) dayWord.textContent = `${money(Math.round(total / state.days))} ${state.language === "kk" ? "күніне" : state.language === "en" ? "per weekday" : `за ${dayLabel}`}`;
}

function renderMenu(items) {
  const grid = document.querySelector("#menu-grid");
  if (!grid) return;
  grid.replaceChildren();
  const mealPhotos = [
    { label: ["Завтрак", "Таңғы ас", "Breakfast"], image: "/img/syrniki-300x200.png" },
    { label: ["Обед", "Түскі ас", "Lunch"], image: "/img/spagetti-boloneze-300x200.png" },
    { label: ["Ужин", "Кешкі ас", "Dinner"], image: "/img/kurinyj-sup-lapsha-300x200.png" },
  ];
  items.forEach((item, itemIndex) => {
    const mealPhoto = mealPhotos[itemIndex];
    const local = state.language === "en" ? null : menuTranslations[item.id];
    const index = state.language === "kk" ? 1 : 0;
    const card = document.createElement("article");
    card.className = "menu-card";
    const art = document.createElement("div");
    art.className = `meal-art ${item.color}`;
    art.setAttribute("aria-hidden", "true");
    if (mealPhoto) {
      const photo = document.createElement("img");
      photo.className = "meal-photo";
      photo.src = mealPhoto.image;
      photo.alt = mealPhoto.label[state.language === "kk" ? 1 : state.language === "en" ? 2 : 0];
      photo.loading = "lazy";
      const mealName = document.createElement("span");
      mealName.className = "meal-number";
      mealName.textContent = mealPhoto.label[state.language === "kk" ? 1 : state.language === "en" ? 2 : 0];
      art.append(photo, mealName);
    }
    const mark = document.createElement("span");
    mark.className = "meal-mark";
    mark.textContent = "✳";
    art.append(mark);
    const title = document.createElement("h3");
    title.textContent = local ? local.name[index] : item.name;
    const description = document.createElement("p");
    description.textContent = local ? local.description[index] : item.description;
    const tags = document.createElement("div");
    tags.className = "meal-tags";
    item.dietary.forEach((tag, tagIndex) => {
      const badge = document.createElement("span");
      badge.textContent = local?.tags[tagIndex]?.[index] ?? tag;
      tags.append(badge);
    });
    const allergens = document.createElement("div");
    allergens.className = "allergen-note";
    const allergenNames = local ? local.allergens.map((pair) => pair[index]) : item.allergens;
    allergens.textContent = `${state.language === "kk" ? "Аллергендер (үлгі):" : state.language === "en" ? "Sample allergens:" : "Аллергены (пример):"} ${allergenNames.join(", ")}`;
    card.append(art, title, description, tags, allergens);
    grid.append(card);
  });
}

async function loadMenu() {
  try {
    const response = await fetch("/api/menu");
    if (!response.ok) throw new Error("Menu unavailable.");
    state.menu = await response.json();
    renderMenu(state.menu);
  } catch {
    document.querySelector("#menu-grid").innerHTML = `<p class="menu-loading">${state.language === "kk" ? "Мәзір жаңартылып жатыр. Кейінірек қайтып келіңіз." : state.language === "en" ? "Today’s menu is being refreshed. Please check back soon." : "Меню обновляется. Загляните чуть позже."}</p>`;
  }
}

document.querySelectorAll(".language-toggle button").forEach((button) => {
  button.addEventListener("click", () => {
    state.language = button.dataset.language;
    localStorage.setItem("dailyTableLanguage", state.language);
    translatePage();
  });
});

document.querySelectorAll(".choice").forEach((button) => {
  button.addEventListener("click", () => {
    state.plan = button.dataset.plan;
    document.querySelectorAll(".choice").forEach((choice) => choice.classList.toggle("active", choice === button));
    updateSummary();
  });
});
document.querySelectorAll(".duration-choice").forEach((button) => {
  button.addEventListener("click", () => {
    state.days = Number(button.dataset.days);
    document.querySelectorAll(".duration-choice").forEach((choice) => choice.classList.toggle("selected", choice === button));
    updateSummary();
  });
});
document.querySelectorAll('input[name="zone"]').forEach((input) => {
  input.addEventListener("change", () => {
    state.zone = input.value;
    document.querySelectorAll(".radio-card").forEach((card) => card.classList.toggle("selected", card.contains(input)));
    updateSummary();
  });
});

const dialog = document.querySelector("#order-dialog");
const form = document.querySelector("#order-form");
document.querySelector("#open-order").addEventListener("click", () => {
  const { total } = totals();
  const zone = state.language === "kk" ? (state.zone === "outer" ? "қала шеті" : "қала орталығы") : state.language === "en" ? (state.zone === "outer" ? "outer district" : "city centre") : (state.zone === "outer" ? "другой район" : "центр города");
  document.querySelector("#form-plan-summary").textContent = `${planLabel()} · ${zone} · ${money(total)} ${state.language === "kk" ? "барлығы" : state.language === "en" ? "total" : "итого"}`;
  document.querySelector(".form-message").textContent = "";
  document.querySelector(".form-message").className = "form-message";
  dialog.showModal();
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button[type=submit]");
  const message = form.querySelector(".form-message");
  const payload = Object.fromEntries(new FormData(form));
  payload.plan = state.plan;
  payload.weekdays = state.days;
  payload.delivery_zone = state.zone;
  button.disabled = true;
  button.textContent = state.language === "kk" ? "Жіберіліп жатыр…" : state.language === "en" ? "Sending your request…" : "Отправляем заявку…";
  message.textContent = "";
  try {
    const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.detail || "Please check your details and try again.");
    message.className = "form-message success";
    message.textContent = state.language === "kk" ? `Өтінім №${result.id} қабылданды. Жақында хабарласамыз.` : state.language === "en" ? `Request #${result.id} received. We’ll be in touch soon.` : `Заявка №${result.id} принята. Скоро мы с вами свяжемся.`;
    form.reset();
  } catch {
    message.className = "form-message error";
    message.textContent = state.language === "kk" ? "Өтінімді жіберу мүмкін болмады. Деректеріңізді тексеріп, қайталап көріңіз." : state.language === "en" ? "We could not send your request. Please try again." : "Не удалось отправить заявку. Проверьте данные и попробуйте ещё раз.";
  } finally {
    button.disabled = false;
    button.innerHTML = `<span>${localized("Request my plan")}</span> <span>↗</span>`;
  }
});

const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

translatePage();
loadPricing();
loadMenu();
