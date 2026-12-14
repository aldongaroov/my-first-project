# AKSESSUARI ELMIRA — дүкен сайты (2-нұсқа)

HTML + CSS + JavaScript, framework жоқ. GitHub Pages-ке дайын.

## Файлдар
- `index.html` — бет құрылымы және қазақша мәтін
- `css/style.css` — дизайн (түстер `:root` ішінде)
- `js/data.js` — **санаттар, суреттер, менеджерлер, Instagram, 2GIS** (көбіне тек осыны өзгертесіз)
- `js/i18n.js` — орысша аударма және WhatsApp дайын хабарламалары
- `js/icons.js` — белгішелер · `js/main.js` — логика
- `assets/` — логотип, favicon, Instagram аватаркасы

## Суреттер
Каталог суреттері Unsplash-тан алынған (тегін, коммерциялық қолдануға рұқсат) және `assets/products/` папкасында сақталған — интернетсіз де көрінеді.
Сурет жүктелмесе, оның орнына санат белгішесі шығады.

**Өз суретіңізді қою (ұсынылады):**
1. `assets/products/` папкасын ашып, суретті салыңыз (шаршы, ~800×800, .jpg немесе .webp).
2. `js/data.js` ішінде керек санаттың `image:` жолын ауыстырыңыз:
   `image: "assets/products/telefon.jpg"`

## Жаңа санат қосу
`js/data.js` → `CATEGORIES` ішіне:
```js
{ id: "umbrella", group: "style", icon: "bag", image: "assets/products/umbrella.jpg", kk: "Қолшатырлар", ru: "Зонты", dkk: "Сипаттама", dru: "Описание" },
```
`hit: true` қоссаңыз — «Танымал» белгісі шығады.

## Жариялау (GitHub Pages)
Барлық файлды репозиторийге жүктеңіз → Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
