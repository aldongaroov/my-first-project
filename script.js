const managers = [
  {name:"Эльмира", phone:"77716084333"},
  {name:"Айғанша", phone:"77767804423"},
  {name:"Гулсая", phone:"77057694545"}
];
const waPopover = document.getElementById("waPopover");
document.getElementById("waFloat").addEventListener("click",()=>waPopover.classList.toggle("open"));
document.addEventListener("click",e=>{if(!e.target.closest(".wa-float-wrap"))waPopover.classList.remove("open")});
function openWhatsApp(message){
  const choice = prompt("Қай менеджерге жазасыз?\n1 — Эльмира\n2 — Айғанша\n3 — Гулсая\n\nНөмірін таңдаңыз (1, 2 немесе 3):","1");
  const manager = managers[Number(choice)-1];
  if(!manager){if(choice!==null)alert("1, 2 немесе 3 санын таңдаңыз.");return;}
  const text = encodeURIComponent(message || "Сәлеметсіз бе! AKSESSUARI ELMIRA сайты арқылы жазып отырмын.");
  window.open(`https://wa.me/${manager.phone}?text=${text}`,"_blank","noopener");
}
document.querySelectorAll("[data-open-wa]").forEach(btn=>btn.addEventListener("click",()=>openWhatsApp(btn.dataset.message)));
document.querySelectorAll("[data-product]").forEach(btn=>btn.addEventListener("click",()=>openWhatsApp(`Сәлеметсіз бе! AKSESSUARI ELMIRA сайтынан "${btn.dataset.product}" бойынша ақпарат және баға білгім келеді.`)));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  document.querySelectorAll(".product-card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter);
}));
const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();
const translations={
ru:{
navCatalog:"Каталог",navWholesale:"Опт",navAbout:"О нас",navContacts:"Контакты",
heroEyebrow:"МАГАЗИН АКСЕССУАРОВ В КАНДАГАШЕ",heroTitle:"Всё нужное<br>в <em>одном месте.</em>",heroText:"От аксессуаров для телефонов до подарков и полезных мелочей на каждый день. Выбирайте то, что нравится!",heroCta:"Смотреть каталог",heroWhats:"Написать в WhatsApp ↗",heroProof:"Всё для повседневной жизни",heroProofSub:"Найдите в одном магазине",heroNote:"Для подарка<br>и для себя!",scroll:"ПРОКРУТИТЕ ВНИЗ",
catalogEyebrow:"НАЙДИТЕ ТО, ЧТО ВАМ НУЖНО",catalogTitle:"Наш <em>каталог</em>",catalogText:"Полезные вещи на каждый день и подарки для близких.",all:"Всё",tech:"Электроника",beauty:"Beauty",kids:"Детям",gifts:"Подарки",style:"Стиль",
p1:"Аксессуары для телефонов",p1d:"Чехлы, кабели, защита",p2:"Аксессуары для ноутбуков",p2d:"Для работы и учёбы",p3:"Наушники и гаджеты",p3d:"Музыка, звук и удобство",p4:"Косметика & beauty",p4d:"Средства ухода и красивые наборы",p5:"Детские игрушки",p5d:"Радость для малышей",p6:"Подарки и тойбастар",p6d:"Красивые вещи для праздников",p7:"Женские сумки",p7d:"Для повседневного стиля",p8:"Мягкие игрушки",p8d:"Милые подарки",
catalogFoot:"Не нашли нужный товар?",askAll:"Узнать весь ассортимент ↗",wholesaleEyebrow:"ПОКУПАТЬ ВЫГОДНО",wholesaleTitle:"Больше покупок.<br><em>Выгоднее цена.</em>",wholesaleText:"Покупайте для себя в розницу или оформляйте оптовый заказ для бизнеса. Подготовим индивидуальное предложение в зависимости от объёма.",wholesaleCta:"Узнать оптовую цену ↗",retailTitle:"Розница",retailText:"Выбирайте необходимые товары для себя и близких.",retailBadge:"ПОШТУЧНАЯ ПОКУПКА",bulkTitle:"Опт",bulkText:"Специальные цены и скидки для покупателей больших объёмов.",bulkBadge:"СКИДКА ОТ ОБЪЁМА",
aboutEyebrow:"О НАС",aboutTitle:"Нужные каждый день<br><em>вещи — рядом.</em>",aboutText:"В AKSESSUARI ELMIRA представлен широкий ассортимент: от электроники и аксессуаров для телефонов до косметики, детских товаров и подарков.",benefit1:"Широкий ассортимент",benefit1d:"Товары для разных потребностей",benefit2:"Розница и опт",benefit2d:"Выбирайте удобный формат покупки",benefit3:"Выгодные предложения",benefit3d:"Индивидуальные скидки на большой объём",
contactEyebrow:"СВЯЖИТЕСЬ С НАМИ",contactTitle:"Есть вопросы?<br><em>Мы на связи.</em>",contactText:"Напишите нашим менеджерам по вопросам товаров, цен или оптовых заказов.",ourAddress:"НАШ АДРЕС",mapCta:"Открыть в 2GIS ↗",followUs:"СЛЕДИТЕ ЗА НАМИ В СОЦСЕТЯХ",footerText:"Аксессуары на каждый день — в одном месте.",chooseManager:"Выберите менеджера"
}};
const kkOriginal={};
document.querySelectorAll("[data-i18n]").forEach(el=>kkOriginal[el.dataset.i18n]=el.innerHTML);
document.getElementById("language").addEventListener("change",e=>{
 const lang=e.target.value;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.innerHTML=lang==="ru"?(translations.ru[key]||kkOriginal[key]):kkOriginal[key];});
 document.documentElement.lang=lang;
});