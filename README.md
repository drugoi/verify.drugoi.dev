# verify.drugoi.dev

Практический открытый справочник по верификации аккаунтов разработчика **Google Play Console** в 2026 году: рабочие способы для резидентов и нерезидентов Казахстана, страны СНГ, организации и D-U-N-S, интерактивная сверка адреса и разбор отказов.

Сайт: **[https://verify.drugoi.dev](https://verify.drugoi.dev)**

## Как предложить способ или поправить информацию

Банки и правила Google Play постоянно меняются — вклад сообщества держит гайд живым. Сейчас справочник выходит на русском (`/`) и казахском (`/kk/`). Переводы живут в `src/i18n/locales/`.

- **[Добавить рабочий способ](https://github.com/drugoi/verify.drugoi.dev/issues/new?template=add-method.yml)** — если вы недавно успешно прошли верификацию через банк или документ, которого ещё нет на сайте.
- **[Сообщить об изменении / ошибке](https://github.com/drugoi/verify.drugoi.dev/issues/new?template=update-info.yml)** — если способ перестал работать, поменялась цена, сроки или путь в приложении.
- **[Прислать обезличенный скриншот](https://github.com/drugoi/verify.drugoi.dev/issues/new?template=add-screenshot.yml)** — если можете помочь с реальными образцами документов (предварительно скрыв все личные данные).
- Или сразу откройте **Pull Request** с правкой в `src/data/verification.ts` или в словарях `src/i18n/locales/`!

> Мы публикуем только **подлинные документы**. Способы с редактированием PDF, «рисованием» адреса и платными посредниками в справочник не добавляются.

## Языки

- Русский — канонический язык, адреса без префикса: `/`, `/cis/`, `/faq/`.
- Казахский — префикс `/kk/`: `/kk/`, `/kk/cis/`, `/kk/faq/`.
- Чтобы добавить язык, расширьте `LOCALES` в `src/i18n/config.ts`, добавьте словарь `LocaleBundle` и страницы в `src/pages/[locale]/`.

## Стек

- **Astro 5** + **TypeScript (strict)** + **Tailwind CSS v4**
- **Cloudflare Workers (Static Assets)** с кастомным доменом `verify.drugoi.dev` (`wrangler.jsonc`)
- **Cloudflare Web Analytics** (без cookies и баннеров согласия)

## Локальный запуск

```bash
pnpm install           # установка зависимостей
pnpm dev               # локальный dev-сервер
pnpm check             # проверка TypeScript / Astro
pnpm build             # сборка статики в ./dist
pnpm deploy:dry-run    # проверка сборки и упаковки Wrangler без публикации
pnpm deploy            # деплой на https://verify.drugoi.dev
```

## Как добавить или заменить скриншот

1. Подготовьте полностью обезличенный скриншот (без реальных ФИО, ИИН, адреса и номеров счетов) в формате WebP:
   - `public/screenshots/<id>.webp` — оригинал;
   - `public/screenshots/<id>-preview.webp` — превью высотой до `880px` для быстрой загрузки.
2. Пропишите пути, размеры и источник в `src/config/screenshots.ts`.
3. Проверьте сборку через `pnpm check && pnpm build`.
