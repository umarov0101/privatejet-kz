# privatejet.kz

VIP-трансфер в Астане на Hyundai Staria LUXE. TanStack Start + React, SSR на Cloudflare Workers.
Ветка main — живой сайт: Cloudflare Workers Builds собирает и деплоит её автоматически.

```
npm install
npm run dev      # локальная разработка
npm run build    # сборка
```

## Индексация

**После любых правок контента перед коммитом запускать `npm run lastmod` и коммитить `src/content/lastmod.generated.ts`.**

- Sitemap: https://privatejet.kz/sitemap.xml (указан в robots.txt). Даты `lastmod` берутся из `src/content/lastmod.generated.ts`, который `npm run lastmod` считает по истории git. Нужна полная копия репозитория, не shallow.
- IndexNow: `npm run indexnow` отправляет на https://yandex.com/indexnow страницы, изменённые с прошлой отправки (`--dry-run` — только показать список). Ключ — `public/<ключ>.txt`. Основной способ — Crawler Hints в Cloudflare; скрипт для ручного запуска.
- План ручной отправки в Google Search Console: `docs/indexaciya-plan.md`. Google Indexing API не использовать.
