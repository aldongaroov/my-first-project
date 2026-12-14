/* =========================================================
   AKSESSUARI ELMIRA — сайт деректері (тек осы файлды өзгертсеңіз жеткілікті)
   ========================================================= */

/* Unsplash суретінің сілтемесін жасайды (тегін лицензия). */
function U(id, w) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 720) + "&q=70"; }

window.MANAGERS = [
  { id: "elmira",   name: { kk: "Эльмира", ru: "Эльмира" }, cta: { kk: "Эльмираға жазу", ru: "Написать Эльмире" }, phone: "+7 771 608 43 33", wa: "77716084333" },
  { id: "aigansha", name: { kk: "Айғанша", ru: "Айганша" }, cta: { kk: "Айғаншаға жазу", ru: "Написать Айганше" }, phone: "+7 776 780 44 23", wa: "77767804423" },
  { id: "gulsaya",  name: { kk: "Гулсая",  ru: "Гулсая"  }, cta: { kk: "Гулсаяға жазу",  ru: "Написать Гулсае"  }, phone: "+7 705 769 45 45", wa: "77057694545" }
];

window.STORE = {
  instagram: "https://www.instagram.com/aksessuar_ilmira_45/",
  // 2GIS-те дүкен карточкасы табылмады — мекенжай бойынша іздеу. Карточка болса, осында қойыңыз.
  twoGis: "https://2gis.kz/search/" + encodeURIComponent("Кандыагаш, микрорайон Жастык, 16В")
};

window.GROUPS = [
  { id: "all",    kk: "Барлығы",            ru: "Все" },
  { id: "tech",   kk: "Электроника",        ru: "Электроника" },
  { id: "kids",   kk: "Балаларға",          ru: "Детям" },
  { id: "beauty", kk: "Сұлулық",            ru: "Красота" },
  { id: "style",  kk: "Сөмке және стиль",   ru: "Сумки и стиль" },
  { id: "gifts",  kk: "Сыйлық және мереке", ru: "Подарки и праздники" }
];

/* image — сурет. Өз суретіңізді қою үшін: image: "assets/products/phone.jpg"
   hit: true — «Танымал» белгісі шығады. */
window.CATEGORIES = [
  { id: "phone",      group: "tech",   icon: "phone",      hit: true, image: "assets/products/phone.jpg", kk: "Телефон аксессуарлары", ru: "Аксессуары для телефонов", dkk: "Чехол, қорғаныш әйнек, зарядтағыш, кабель, ұстағыш.", dru: "Чехлы, защитные стёкла, зарядки, кабели, держатели." },
  { id: "laptop",     group: "tech",   icon: "laptop",     image: "assets/products/laptop.jpg", kk: "Ноутбук аксессуарлары", ru: "Аксессуары для ноутбуков", dkk: "Тышқан, пернетақта, сөмке, тұғыр, хабтар.", dru: "Мыши, клавиатуры, сумки, подставки, хабы." },
  { id: "tablet",     group: "tech",   icon: "tablet",     image: "assets/products/tablet.jpg", kk: "Планшет аксессуарлары", ru: "Аксессуары для планшетов", dkk: "Қаптама, стилус, қорғаныш пленка.", dru: "Чехлы, стилусы, защитные плёнки." },
  { id: "audio",      group: "tech",   icon: "headphones", hit: true, image: "assets/products/audio.jpg", kk: "Құлаққаптар және электроника", ru: "Наушники и электроника", dkk: "Сымды және сымсыз құлаққаптар, гаджеттер.", dru: "Проводные и беспроводные наушники, гаджеты." },
  { id: "speakers",   group: "tech",   icon: "speaker",    image: "assets/products/speakers.jpg", kk: "Колонкалар", ru: "Колонки", dkk: "Портативті және үйге арналған колонкалар.", dru: "Портативные и домашние колонки." },
  { id: "flashlight", group: "tech",   icon: "flashlight", image: "assets/products/flashlight.jpg", kk: "Фонариктер", ru: "Фонарики", dkk: "Қалталық, бас және зарядталатын фонариктер.", dru: "Карманные, налобные и аккумуляторные фонарики." },
  { id: "keychains",  group: "gifts",  icon: "key",        image: "assets/products/keychains.jpg", kk: "Брелоктар", ru: "Брелоки", dkk: "Кілтке, сөмкеге арналған сәнді брелоктар.", dru: "Стильные брелоки для ключей и сумок." },
  { id: "kids",       group: "kids",   icon: "stroller",   image: "assets/products/kids.jpg", kk: "Балалар тауарлары", ru: "Детские товары", dkk: "Балаларға арналған күнделікті қажетті заттар.", dru: "Всё необходимое для детей на каждый день." },
  { id: "toys",       group: "kids",   icon: "cube",       hit: true, image: "assets/products/toys.jpg", kk: "Балалар ойыншықтары", ru: "Детские игрушки", dkk: "Дамытушы және ойын-сауық ойыншықтары.", dru: "Развивающие и развлекательные игрушки." },
  { id: "plush",      group: "kids",   icon: "bear",       image: "assets/products/plush.jpg", kk: "Жұмсақ ойыншықтар", ru: "Мягкие игрушки", dkk: "Сыйлыққа лайық жұмсақ ойыншықтар.", dru: "Мягкие игрушки — отличный подарок." },
  { id: "cosmetics",  group: "beauty", icon: "lipstick",   hit: true, image: "assets/products/cosmetics.jpg", kk: "Косметика", ru: "Косметика", dkk: "Күнделікті күтім мен макияж құралдары.", dru: "Средства для ухода и макияжа." },
  { id: "beautyset",  group: "beauty", icon: "sparkle",    image: "assets/products/beautyset.jpg", kk: "Beauty наборлар", ru: "Beauty наборы", dkk: "Сыйлыққа дайын сұлулық жиынтықтары.", dru: "Готовые бьюти-наборы в подарок." },
  { id: "bags",       group: "style",  icon: "bag",        hit: true, image: "assets/products/bags.jpg", kk: "Әйелдер сөмкелері", ru: "Женские сумки", dkk: "Күнделікті және мерекелік сөмкелер.", dru: "Сумки на каждый день и на выход." },
  { id: "men",        group: "style",  icon: "watch",      image: "assets/products/men.jpg", kk: "Ерлерге арналған тауарлар", ru: "Товары для мужчин", dkk: "Әмиян, белдік, аксессуарлар және сыйлықтар.", dru: "Кошельки, ремни, аксессуары и подарки." },
  { id: "girls",      group: "style",  icon: "bow",        image: "assets/products/girls.jpg", kk: "Қыздарға арналған аксессуарлар", ru: "Аксессуары для девушек", dkk: "Шаш әшекейлері, айна, сәнді ұсақ-түйек.", dru: "Заколки, зеркальца, милые мелочи." },
  { id: "party",      group: "gifts",  icon: "balloon",    image: "assets/products/party.jpg", kk: "Тойбастар және мерекелік заттар", ru: "Тойбастар и праздничное", dkk: "Тойға, туған күнге, мерекеге қажеттінің бәрі.", dru: "Всё для тоя, дня рождения и праздника." },
  { id: "newyear",    group: "gifts",  icon: "tree",       hit: true, image: "assets/products/newyear.jpg", kk: "Жаңа жылдық тауарлар", ru: "Новогодние товары", dkk: "Әшекейлер, гирляндалар, жаңа жылдық сыйлықтар.", dru: "Украшения, гирлянды, новогодние подарки." },
  { id: "other",      group: "gifts",  icon: "grid",       image: "assets/products/other.jpg", kk: "Басқа да аксессуарлар", ru: "Другие аксессуары", dkk: "Сұраңыз — қажетті тауарды тауып береміз.", dru: "Спросите — подберём нужный товар." }
];

/* Бірінші экрандағы коллаж (санат id-лері) */
window.HERO = ["audio", "cosmetics", "toys", "bags"];
