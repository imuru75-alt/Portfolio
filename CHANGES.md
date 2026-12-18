# CHANGES — витрина Portfolio (2026-12-18)

Копия `portfolio-viking` → `D:\dev\Portfolio`, новый репозиторий `imuru75-alt/Portfolio`.
Визуальная тема и рун-концепт сохранены.

## Изменённые файлы

| Файл | Что сделано |
|---|---|
| `index.html` | `lang="ru"`, title «Адилет — frontend-разработчик», description 151 знак, favicon, theme-color, preconnect к шрифтам, OG/twitter; блок `og:url`/`og:image`/canonical/twitter:image обёрнут маркерами `<!-- og:start/end -->` |
| `vite.config.ts` | Плагин `og-meta` (`transformIndexHtml`): пустой `VITE_SITE_URL` → блок вырезается целиком; задан → абсолютные адреса от домена |
| `.env`, `.env.example` | `VITE_SITE_URL=` (пусто) + пояснение |
| `package.json` | name `portfolio`, скрипт `optimize:assets`, devDeps `sharp`, `puppeteer-core` |
| `src/index.css` | `@import` шрифтов поднят выше `@import "tailwindcss"` (ушёл warning сборки) |
| `src/components/Header/Header.tsx/.css` | Бургер на <768px: `aria-label`, `aria-expanded`, `aria-controls`, Esc, клик вне, блокировка скролла body; логотип и навигация доступны с клавиатуры |
| `src/components/Hero/Hero.tsx/.css` | GitHub-ссылка → репозиторий Portfolio; убран mailto с иконкой Linkedin; соцсети с `aria-label`; индикатор скролла — кнопка; декор (HUD/индикатор) скрыт на низких экранах (<700px), где перекрывал контент |
| `src/components/Arsenal/Arsenal.tsx` | Убраны FSD, SPA Routing, CSS Modules, Figma, pnpm; Git — базовый; React 19 по факту; добавлены Python, Vercel/VPS, Linux/SSH, DNS/домены, SSL; lazy/async/width/height у изображений |
| `src/components/Trophies/Trophies.tsx/.css` | SonariaTracker удалён; 4 проекта одним массивом `{ title, task, done, stack, screenshot, demoUrl?, repoUrl?, note }`; строка «задача → что сделал», стек, «Учебный проект, код закрыт»; пустые demoUrl/repoUrl не рендерятся; стоковые Unsplash заменены скриншотами; модальное окно и кнопки-заглушки убраны; сетка 2×2 |
| `src/components/Contact/Contact.tsx` | Дождь ≤30 капель, отключён на мобильных и при reduced-motion; email показывается по клику (+ копирование); GitHub → репозиторий Portfolio |
| `src/components/RuneText/RuneText.tsx` | Cleanup вынесен в `useEffect` (`clearTimeout` + `clearInterval` через ref); `prefers-reduced-motion` → сразу текст; реальное слово в `sr-only`, анимация `aria-hidden` |
| `src/components/ForgeSparks/ForgeSparks.tsx` | Детерминированный PRNG вместо `Math.random` в рендере |
| `src/utils/random.ts` | Новый: mulberry32 (фикс `react-hooks/purity`, 20 ошибок линта) |
| `scripts/optimize-assets.mjs` | Новый: WebP q80 через sharp, kebab-case, удаление неиспользуемых ассетов |
| `scripts/make-og-image.mjs` | Новый: og-image.png 1200×630 и скриншот карточки Portfolio из headless-скриншота сайта |
| `scripts/check-mobile.mjs` | Новый: self-contained проверка 375/390/768px (puppeteer-core + Edge): сам поднимает и гасит vite preview; горизонтальный скролл проверяется с инъекцией `overflow-x:visible` (src не трогается); бургер (Esc, клик вне), reduced-motion |
| `public/favicon.svg` | Новый: руна ᛉ путями (без зависимости от шрифтов) |
| `public/og-image.png` | Новый: реальный скриншот первого экрана сайта, 1200×630, 31.8 КБ |
| `public/vite.svg` | Удалён (дефолтный favicon) |
| `README.md` | Стек по факту, «что реализовано», запуск, `.env`; убраны FSD/best practices |
| `.gitignore` | Промежуточные файлы проверок, `.env`, `*.tsbuildinfo` |
| `src/App.tsx`, `Hero.tsx`, `Header.tsx`, `Contact.tsx`, `ForgeSparks.tsx`, `Trophies.tsx` | Убран неиспользуемый default-импорт React (`noUnusedLocals: true`, хуки оставлены) |
| `src/assets/**` | Переименованы в kebab-case, конвертированы в WebP, неиспользуемые удалены (таблица ниже) |

## Ассеты: было → стало

| Было | КБ | Стало | КБ |
|---|---:|---|---:|
| `Trophies/techrent.png` | 590.2 | `Trophies/techrent.webp` | 13.3 |
| `Trophies/Egg-Gnes.png` | 413.0 | `Trophies/egg-gnes.webp` | 45.3 |
| `Arsenal/Sword2-no-bg-preview (carve.photos).png` | 310.9 | `Arsenal/sword-no-bg.webp` | 20.1 |
| `Trophies/digital-agency.png` | 304.4 | `Trophies/digital-agency.webp` | 29.8 |
| `Arsenal/axe.png` | 272.4 | `Arsenal/axe.webp` | 24.4 |
| `Trophies/logoipsum.png` | 227.1 | `Trophies/logoipsum.webp` | 25.6 |
| `Arsenal/hammer.png` | 220.4 | `Arsenal/hammer.webp` | 20.5 |
| `Arsenal/shield.png` | 190.7 | `Arsenal/shield.webp` | 40.5 |
| `Contact/valley-bg.jpg` | 126.5 | `Contact/valley-bg.webp` | 42.9 |
| `Arsenal/chain-texture.png` | 50.4 | `Arsenal/chain-texture.webp` | 12.2 |
| — | — | `Trophies/viking-portfolio.webp` (скриншот сайта) | 15.5 |
| — | — | `public/og-image.png` (скриншот сайта 1200×630) | 31.8 |

Удалены как неиспользуемые: `Egg1.png` (180.7), `scroll1.png` (195.4), `Sword-no-bg-preview (carve.photos).png` (99.2), `Sword2.jpg` (72.9), `Doska-2.jpg` (69.3), `Sword.jpg` (16.7), `react.svg` (4.0), `public/vite.svg` (1.5).

Имя с пробелами и скобками (`Sword2-no-bg-preview (carve.photos).png`) попадало в URL ассета dist — устранено переименованием; импорты обновлены. `valley-bg.jpg` в старой baseline-сборке отсутствовал из-за устаревшего dist; в актуальной сборке он используется через inline `url()` и теперь тоже WebP.

## Вес сборки

Baseline — замер владельца (2026-12-18, dist старого `portfolio-viking`): **dist ≈2508 КБ, картинки 2220.52 КБ**.
Контрольная сборка копии до правок дала 2988.7 КБ (картинки 2771.0 КБ): старый dist был устаревшим и не содержал `valley-bg.jpg`, `shield.png`, `hammer.png` (суммарно ≈538 КБ) — этим объясняется расхождение.

| Метрика | Было (замер владельца) | Стало |
|---|---:|---:|
| dist всего | ≈2508 КБ | **594.4 КБ** |
| картинки всего | 2220.52 КБ | **321.9 КБ** (каждая ≤120 КБ, макс. 45.3) |
| JS (gzip) | 217.10 (68.33) | 216.27 (**68.10**) |
| CSS (gzip) | 70.36 (10.03) | 60.67 (**9.10**) |

## Проверки

- `npx tsc -b`, `npm run lint`, `npm run build` — без ошибок.
- `node scripts/check-mobile.mjs` — 15/15 PASS: 375/390/768px без горизонтального скролла при отключённом инъекцией `overflow-x:hidden`; на 375/390 бургер виден (десктоп-навигация скрыта), меню открывается с `aria-expanded=true` и блокировкой скролла body, закрывается по Esc и клику вне; на 768 бургер скрыт, навигация видна; дождь на мобильных отключён; reduced-motion → сразу текст без рун.
- Пустой `VITE_SITE_URL`: в `dist/index.html` нет `og:url`, `og:image`, canonical, пустых `content=""`; title/description/favicon/theme-color/`lang="ru"` на месте.
- `VITE_SITE_URL=https://example.com`: все og-адреса абсолютные от домена; `og-image.png` отдаёт 200 на preview-сервере.
- Lighthouse mobile: **Performance 98, Accessibility 100, Best Practices 100, SEO 92** (LCP 2.2 s, TBT 0 ms, CLS 0.026).
- Ссылок на приватные репозитории и 404 нет: только репозиторий Portfolio и Telegram @Ponyalteby.

## После деплоя

1. Задать `VITE_SITE_URL` в `.env` (без слэша в конце) и пересобрать: `npm run build`.
2. Проверить превью реальной вставкой ссылки в Telegram (не только разметкой) — шаг владельца после деплоя.
3. При желании добавить демо проекта — дописать `demoUrl` одной строкой в массив `projectsData` (`src/components/Trophies/Trophies.tsx`).