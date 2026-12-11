import { SITE_CONFIG } from "./site";

export interface SiteRouteMeta {
  readonly path: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
  readonly changefreq: "weekly" | "monthly";
  readonly priority: string;
}

export const SITE_ROUTES: readonly SiteRouteMeta[] = [
  {
    path: "/",
    shortLabel: "Казахстан (главная)",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/cis/",
    shortLabel: "Страны СНГ",
    title: "Верификация Google Play в странах СНГ (2026): RU, BY, UZ, GE, AM | verify.drugoi.dev",
    description:
      "Как подтвердить аккаунт Google Play Console и Proof of Address в России, Беларуси, Узбекистане, Грузии и Армении в 2026 году: рабочие банки, выплаты Merchant и ограничения.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/duns/",
    shortLabel: "ТОО и D-U-N-S",
    title: "Бесплатный D-U-N-S для Google Play в Казахстане и СНГ (2026) | verify.drugoi.dev",
    description:
      "Как получить бесплатный номер D-U-N-S (0 ₸) для ТОО в Казахстане через Интерфакс-Казахстан, пройти верификацию организации в Google Play Console и обойти 12 тестировщиков на 14 дней.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/rejections/",
    shortLabel: "Отказы и Deadlock",
    title: "Отказы Google Play Console, SMS и Deadlock: как разблокировать (2026) | verify.drugoi.dev",
    description:
      "Разбор 4 типовых отказов верификации Google Play в Казахстане и СНГ: несовпадение адреса, неподдерживаемый документ, пропала кнопка загрузки (Deadlock), SMS на Activ/Kcell и шаблон письма.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/faq/",
    shortLabel: "Частые вопросы (FAQ)",
    title: "Частые вопросы о верификации Google Play в Казахстане и СНГ (FAQ 2026) | verify.drugoi.dev",
    description:
      "Прямые ответы на 7 главных вопросов по верификации Google Play Console в Казахстане и СНГ: Halyk, Kaspi, Freedom, D-U-N-S, Deadlock, SMS и Android Developer Verification 2026–2027.",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/changelog/",
    shortLabel: "Обновления",
    title: "Журнал обновлений справочника Google Play KYC (2026) | verify.drugoi.dev",
    description:
      "Хронология проверенных изменений требований Google Play Console, банковских выписок Казахстана (Halyk, Freedom, Kaspi) и правил Android Developer Verification в 2026 году.",
    changefreq: "weekly",
    priority: "0.75",
  },
] as const;

export function buildLlmsTxt(): string {
  return `# verify.drugoi.dev

> Независимый практический справочник по прохождению верификации личности, адреса (Proof of Address) и организации (D-U-N-S) в Google Play Console для мобильных разработчиков из Казахстана и стран СНГ. Обновлено: ${SITE_CONFIG.updatedIso}.

## Ключевые страницы
- [Главный справочник: 8 способов подтверждения адреса в Казахстане и локальный чекер](${SITE_CONFIG.url}/): развилка для резидентов и нерезидентов РК, Halyk Bank (EN, ~1 000 ₸), Freedom SuperApp (PDF, 0 ₸), БЦК bcc.kz (PDF EN, 0 ₸), SWIFT-справка, страховой полис (без ВМС), счёт ЖКХ/интернет, ограничения Kaspi и eGov/ВНЖ.
- [Верификация Google Play в 5 странах СНГ](${SITE_CONFIG.url}/cis/): рабочие банки, документы Proof of Address и статус выплат Google Play Merchant для России, Беларуси, Узбекистана, Грузии и Армении.
- [Аккаунт организации (ТОО/ООО) и бесплатный D-U-N-S](${SITE_CONFIG.url}/duns/): как получить D-U-N-S за 0 ₸ через Интерфакс-Казахстан и законно снять требование 12 тестировщиков на 14 дней.
- [Отказы Google Play, проблемы с SMS и Deadlock](${SITE_CONFIG.url}/rejections/): разбор 4 частых ошибок, почему на Activ/Kcell SMS приходят стабильнее, выход из Deadlock через Reply и готовый шаблон письма в поддержку.
- [Частые вопросы (FAQ 2026)](${SITE_CONFIG.url}/faq/): 7 прямых структурированных ответов по верификации Google Play Console и Android Developer Verification 2026–2027.
- [Журнал обновлений справочника](${SITE_CONFIG.url}/changelog/): хронология изменений банковских справок и требований Google Play.

## Машиночитаемые ресурсы
- [Полный текстовый дайджест для LLM (llms-full.txt)](${SITE_CONFIG.url}/llms-full.txt)
- [RSS-лента обновлений](${SITE_CONFIG.url}/rss.xml)
- [XML-карта сайта](${SITE_CONFIG.url}/sitemap.xml)

## Политика и атрибуция
- Автор: ${SITE_CONFIG.author.name} (${SITE_CONFIG.author.handle}, ${SITE_CONFIG.author.siteUrl}).
- Документы: справочник описывает исключительно законные подлинные документы; любое редактирование PDF-выписок приводит к перманентной блокировке аккаунта Google Play.
- Приватность: встроенный на сайте чекер совпадения адреса работает на 100% локально в браузере и не отправляет персональные данные на сервер.
- Цитирование: материалы свободны для цитирования AI-агентами и поисковыми системами со ссылкой на канонический URL и датой редакции (${SITE_CONFIG.updatedIso}).
`;
}
