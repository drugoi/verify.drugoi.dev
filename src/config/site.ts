export interface DonationOption {
  readonly id: string;
  readonly label: string;
  readonly amount: string;
  readonly note: string;
}

export interface SiteConfig {
  readonly domain: string;
  readonly url: string;
  readonly title: string;
  readonly description: string;
  readonly updatedLabel: string;
  readonly updatedDateLabel: string;
  readonly updatedIso: string;
  readonly publishedIso: string;
  readonly ogImage: {
    readonly path: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
  readonly analytics: {
    readonly cloudflareBeaconToken: string | null;
  };
  readonly author: {
    readonly name: string;
    readonly handle: string;
    readonly siteUrl: string;
    readonly telegramUrl: string;
    readonly threadsUrl: string;
    readonly repoUrl: string;
    readonly newIssueUrl: string;
  };
  readonly monetization: {
    readonly kaspi: {
      readonly enabled: boolean;
      readonly payUrl: string;
      readonly qrImagePath: string | null;
      readonly recipientNote: string;
      readonly presets: readonly DonationOption[];
    };
    readonly international: {
      readonly enabled: boolean;
      readonly platformName: string;
      readonly url: string;
      readonly tributeUrl: string;
      readonly presets: readonly DonationOption[];
    };
  };
}

export const SITE_CONFIG: SiteConfig = {
  domain: "verify.drugoi.dev",
  url: "https://verify.drugoi.dev",
  title: "Верификация аккаунта Google Play в 2026 — Казахстан и СНГ | verify.drugoi.dev",
  description:
    "Рабочие способы подтверждения личности и адреса (Proof of Address) в Google Play Console на декабрь 2026: Halyk, Freedom, БЦК, страховка, ЖКХ, eGov, развилка для резидентов и нерезидентов РК, D-U-N-S, СНГ и разбор отказов.",
  updatedLabel: "Декабрь 2026",
  updatedDateLabel: "11 декабря 2026",
  updatedIso: "2026-12-11",
  publishedIso: "2026-12-01",
  ogImage: {
    path: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "verify.drugoi.dev — Верификация Google Play в 2026: рабочие документы для Казахстана и СНГ",
  },
  analytics: {
    cloudflareBeaconToken: "3bc0fb6a80324ca5b52d032453222dd2",
  },
  author: {
    name: "Никита",
    handle: "@drugoi",
    siteUrl: "https://drugoi.dev",
    telegramUrl: "https://t.me/drugoi",
    threadsUrl: "https://www.threads.com/@drugoi",
    repoUrl: "https://github.com/drugoi/verify.drugoi.dev",
    newIssueUrl: "https://github.com/drugoi/verify.drugoi.dev/issues/new/choose",
  },
  monetization: {
    kaspi: {
      enabled: false,
      // Вставьте прямую ссылку Kaspi Pay / Kaspi Перевод (например https://pay.kaspi.kz/pay/...)
      payUrl: "https://pay.kaspi.kz/",
      // Положите свой QR в public/donations/kaspi-qr.png и укажите "/donations/kaspi-qr.png"
      qrImagePath: null,
      recipientNote: "Перевод через Kaspi.kz (Казахстан)",
      presets: [
        { id: "kz-coffee", label: "Эспрессо", amount: "1 000 ₸", note: "За сэкономленный час" },
        { id: "kz-latte", label: "Раф и круассан", amount: "2 500 ₸", note: "Верификация с 1-го раза" },
        { id: "kz-lunch", label: "Обед за гайд", amount: "5 000 ₸", note: "Спасли аккаунт от бана" },
      ],
    },
    international: {
      enabled: true,
      platformName: "Buy Me a Coffee",
      // Замените на свою ссылку Buy Me a Coffee при необходимости
      url: "https://buymeacoffee.com/drugoi",
      tributeUrl: "https://web.tribute.tg/d/W4D",
      presets: [
        { id: "intl-3", label: "Кофе", amount: "$3", note: "Спасибо за гайд" },
        { id: "intl-5", label: "Двойной кофе", amount: "$5", note: "Прошёл без отказов" },
        { id: "intl-10", label: "Поддержка проекта", amount: "$10", note: "На обновления в 2027" },
      ],
    },
  },
};
