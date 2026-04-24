# CV Portfolio

Локальное React-портфолио на Vite.

## Запуск

```powershell
npm install
npm run dev
```

После запуска Vite покажет локальный адрес, обычно `http://127.0.0.1:5173/`.

## Структура

- `index.html` - HTML-точка входа для Vite.
- `vite.config.js` - конфиг Vite/dev-server.
- `src/main.jsx` - монтирует React-приложение.
- `src/App.jsx` - собирает приложение из готовых блоков.
- `src/config/` - маршруты, дефолты темы и пресеты.
- `src/data/` - переводы EN/RU и данные проектов.
- `src/hooks/` - язык, hash-routing и применение темы.
- `src/components/common/` - общие UI-примитивы страниц.
- `src/components/layout/` - навигация и футер.
- `src/components/effects/` - декоративные 3D/SVG-элементы.
- `src/components/tweaks/` - панель настройки темы.
- `src/pages/` - отдельные страницы Home, About, Work, Contact и detail-модалка проекта.
- `src/styles/` - стили, разбитые по секциям.

## Стили

Главный файл стилей - `src/styles/styles.css`. Он подключает маленькие CSS-файлы:

- `tokens.css` - CSS-переменные, темы, базовый reset.
- `layout.css` - nav, progress bar, page frame.
- `typography.css` - общие текстовые примитивы.
- `shared.css` - reveal/section helpers.
- `shapes.css` и `effects.css` - декоративные слои.
- `home.css`, `about.css`, `work.css`, `contact.css` - стили страниц.
- `footer.css`, `responsive.css`, `motion.css` - футер, адаптив и reduced motion.
