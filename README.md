# Dream Home — Каталог недвижимости

React 19, Vite 8, React Router 8, Leaflet. Нужен Node.js 24 LTS (минимум 22.22).

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:5173. Рабочая сборка: `npm run build`, её просмотр: `npm run preview`.

## Что где менять

- `src/data/properties.js` — объекты, цены, описания, координаты
- `src/data/photos.js` — фотографии (Unsplash или свои файлы из `public/`)
- `src/data/account.js` — демо-данные личного кабинета
- `src/styles/base.css` — цвета обеих тем, шрифты, скругления
- `src/lib/mortgage.js` — условия ипотеки по умолчанию

## Netlify

Команда сборки `npm run build`, папка публикации `dist` (уже указаны в `netlify.toml`).
Файл `public/_redirects` нужен, чтобы прямые ссылки вроде `/catalog` не давали 404.

Карта использует публичный сервер OpenStreetMap: для демо его достаточно,
для сайта с большим трафиком подключите платного поставщика карт.
