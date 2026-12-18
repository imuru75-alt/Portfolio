# Portfolio — Адилет

Личная витрина frontend-разработчика в нордической («кузнечной») теме: руническая типографика, анимации огня, снега и дождя, орбитальные руны.

**Демо:** появится после деплоя. Адрес задаётся в `.env` (`VITE_SITE_URL`), после чего OG-теги и canonical подставляются автоматически при сборке.
**Код:** [github.com/imuru75-alt/Portfolio](https://github.com/imuru75-alt/Portfolio)

## Стек (по факту)

- React 19 + TypeScript
- Tailwind CSS 4 (`@tailwindcss/vite`) + кастомные CSS-анимации
- Vite 7
- lucide-react (иконки)
- sharp (devDependency) — оптимизация ассетов в WebP

## Что реализовано

- Секции: Hero, Арсенал (навыки), Завоевания (проекты), Контакты.
- RuneText: анимация «расшифровки» рун в текст; корректный cleanup таймеров, `prefers-reduced-motion` → сразу текст, реальное слово доступно скринридерам (`sr-only`).
- Адаптив: бургер-меню на <768px (Esc, клик вне, блокировка скролла body, `aria-expanded`).
- Проекты одним массивом данных: скриншот, строка «задача → что сделал», стек, примечание; ссылки на демо/код рендерятся только если заданы.
- Контакты: Telegram, GitHub, email по клику (с копированием в буфер).
- Дождь в контактах: ≤30 капель, отключён на мобильных и при `prefers-reduced-motion`.
- Ассеты: WebP q80, kebab-case, `loading="lazy"` + `decoding="async"` + `width/height` ниже первого экрана.
- Метаданные: `lang="ru"`, title/description, favicon, theme-color, OG/twitter; абсолютные адреса (`og:url`, `og:image`, canonical) подставляет плагин в `vite.config.ts` из `VITE_SITE_URL`.

## Запуск

```bash
npm install
npm run dev        # разработка
npm run build      # продакшен-сборка в dist/
npm run preview    # просмотр сборки
npm run lint       # ESLint
npm run optimize:assets  # пересжать ассеты в WebP (sharp)
```

## Переменные окружения

Скопируйте `.env.example` в `.env`. После деплоя задайте `VITE_SITE_URL` (без слэша в конце) и пересоберите проект — в `dist/index.html` появятся абсолютные `og:url`, `og:image`, canonical и `twitter:image`. Пока значение пустое, этот блок вырезается из сборки целиком.

## Структура

```
src/
  components/   Header, Hero, Arsenal, Trophies, Contact, RuneText, ForgeSparks
  assets/       изображения (WebP)
scripts/
  optimize-assets.mjs   конвертация и очистка ассетов
  make-og-image.mjs     OG-превью и скриншот карточки из headless-скриншота сайта
public/
  favicon.svg, og-image.png
```