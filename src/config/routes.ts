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
    title: "Верификация Google Play в СНГ (2026): РФ, РБ, UZ, GE, AM",
    description:
      "Как подтвердить аккаунт и адрес в Google Play в России, Беларуси, Узбекистане, Грузии и Армении: рабочие банки, SMS и ограничения выплат.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/duns/",
    shortLabel: "ТОО и D-U-N-S",
    title: "Бесплатный D-U-N-S для Google Play в Казахстане (2026)",
    description:
      "Как ТОО в Казахстане бесплатно получить D-U-N-S через Интерфакс-Казахстан за 30 дней, подтвердить организацию в Google Play и обойти 12 тестировщиков.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/rejections/",
    shortLabel: "Отказы и Deadlock",
    title: "Отказы Google Play, SMS и Deadlock: как разблокировать",
    description:
      "Разбор 4 отказов верификации Google Play в Казахстане и СНГ: адрес не совпадает, неподходящий файл, Deadlock, SMS на Activ/Kcell и шаблон письма.",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/faq/",
    shortLabel: "Частые вопросы (FAQ)",
    title: "Частые вопросы о верификации Google Play (FAQ 2026)",
    description:
      "Ответы на 7 главных вопросов по проверке Google Play в Казахстане и СНГ: Halyk, БЦК, Freedom, Kaspi, D-U-N-S, Deadlock и Android Verification 2026.",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/changelog/",
    shortLabel: "Обновления",
    title: "Обновления справочника верификации Google Play (2026)",
    description:
      "История обновлений гайда: что изменилось в справках Halyk, Freedom, БЦК и Kaspi, правилах Google Play Console и графике Android Verification.",
    changefreq: "weekly",
    priority: "0.75",
  },
] as const;

export function buildLlmsTxt(): string {
  return `# verify.drugoi.dev

> Независимый практический справочник по прохождению верификации личности, адреса (Proof of Address) и организации (D-U-N-S) в Google Play Console для мобильных разработчиков из Казахстана и стран СНГ. Обновлено: ${SITE_CONFIG.updatedIso}.

## Ключевые страницы
- [Главный справочник: 8 способов подтверждения адреса в Казахстане и локальный чекер](${SITE_CONFIG.url}/): что работает для граждан и нерезидентов РК, Halyk Bank (EN, ~1 000 ₸), Freedom SuperApp (PDF, 0 ₸), БЦК bcc.kz (депозит, PDF EN, 0 ₸), SWIFT-справка, страховой полис (без ВМС), счёт ЖКХ/интернет, ограничения Kaspi и eGov/ВНЖ.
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
