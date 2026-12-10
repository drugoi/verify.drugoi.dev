# verify.drugoi.dev

Практический справочник по верификации аккаунтов разработчика **Google Play Console** (Казахстан и СНГ, организации и D-U-N-S, разбор отказов и Android Developer Verification 2026).

## Стек

- **Astro 5** + **TypeScript (strict)** + **Tailwind CSS v4**
- **Cloudflare Workers (Static Assets)** с кастомным доменом `verify.drugoi.dev` (`wrangler.jsonc`)
- **Ручной деплой** (без авто-CI)

## Команды

```bash
pnpm install           # установка зависимостей
pnpm dev               # локальный dev-сервер
pnpm check             # проверка TypeScript / Astro
pnpm build             # сборка статики в ./dist
pnpm deploy:dry-run    # проверка сборки и упаковки Wrangler без публикации
pnpm deploy            # ручной деплой на https://verify.drugoi.dev
```

## Как подставить реальные скриншоты вместо UI-макетов

Сейчас для всех 9 визуальных блоков отрисованы интерактивные UI-схемы с пометками шагов. Чтобы заменить любой макет на реальный (замазанный) скриншот:

1. Положите PNG/WebP в `public/screenshots/<id>.png` (например, `public/screenshots/freedom-superapp.png`).
2. В файле `src/config/screenshots.ts` укажите `realImageSrc: "/screenshots/freedom-superapp.png"`.
3. Выполните `pnpm deploy`.

## Как подключить реквизиты монетизации (Kaspi / Buy Me a Coffee / Tribute)

Откройте `src/config/site.ts` и обновите блок `monetization`:

- `kaspi.payUrl` — ваша прямая ссылка Kaspi Pay / Kaspi Перевод.
- `kaspi.qrImagePath` — положите QR-код в `public/donations/kaspi-qr.png` и укажите `"/donations/kaspi-qr.png"`.
- `international.url` и `international.tributeUrl` — ссылки на Buy Me a Coffee и Telegram Tribute.
- `author.telegramUrl` и `author.threadsUrl` — контакты для сбора свежих кейсов от сообщества.
