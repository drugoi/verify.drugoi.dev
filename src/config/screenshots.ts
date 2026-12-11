export const SCREEN_VISUAL_IDS = {
  FREEDOM_SUPERAPP: "freedom-superapp",
  BCC_APP: "bcc-app",
  HALYK_BRANCH: "halyk-branch",
  KASPI_BRANCH_VS_APP: "kaspi-branch-vs-app",
  SWIFT_SCRIPT: "swift-script",
  INSURANCE_POLICY: "insurance-policy",
  UTILITY_BILL: "utility-bill",
  EGOV_BACKUP: "egov-backup",
  PAYMENTS_PROFILE_PENCIL: "payments-profile-pencil",
  ORG_DUNS_FLOW: "org-duns-flow",
} as const;

export type ScreenVisualId = (typeof SCREEN_VISUAL_IDS)[keyof typeof SCREEN_VISUAL_IDS];

export interface ScreenshotSource {
  readonly label: string;
  readonly href: string;
  readonly owner?: string;
}

export interface ScreenshotSlotConfig {
  readonly realImageSrc: string | null;
  readonly previewImageSrc?: string;
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly alt: string;
  readonly caption: string;
  readonly replacementHint: string;
  readonly source?: ScreenshotSource;
}

export const SCREENSHOT_SLOTS: Readonly<Record<ScreenVisualId, ScreenshotSlotConfig>> = {
  [SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP]: {
    realImageSrc: "/screenshots/freedom-superapp.webp",
    previewImageSrc: "/screenshots/freedom-superapp-preview.webp",
    imageWidth: 407,
    imageHeight: 880,
    alt: "Экран выбора справок в приложении Freedom SuperApp",
    caption: "Freedom SuperApp: откройте «Справки» → «О наличии счета», выберите язык English и включите «Добавить адрес прописки».",
    replacementHint: "public/screenshots/freedom-superapp.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/freedom?screen=69f83552b6e40c4ef28b848a",
      owner: "Freedom Bank",
    },
  },
  [SCREEN_VISUAL_IDS.BCC_APP]: {
    realImageSrc: "/screenshots/bcc-app.webp",
    previewImageSrc: "/screenshots/bcc-app-preview.webp",
    imageWidth: 406,
    imageHeight: 880,
    alt: "Экран «Выписка и справки» в приложении Банка ЦентрКредит (bcc.kz)",
    caption: "Приложение bcc.kz: «Выписка и справки» → «Справка о наличии счёта» → выберите язык English и вариант с адресом.",
    replacementHint: "public/screenshots/bcc-app.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/bcc?screen=6a109439e0b338ad77640298",
      owner: "Банк ЦентрКредит (БЦК)",
    },
  },
  [SCREEN_VISUAL_IDS.HALYK_BRANCH]: {
    realImageSrc: "/screenshots/halyk-branch.webp",
    previewImageSrc: "/screenshots/halyk-branch-preview.webp",
    imageWidth: 844,
    imageHeight: 880,
    alt: "Пример выписки Halyk Bank с логотипом, таблицей операций и печатью",
    caption: "Выписка Halyk из приложения (без адреса). Для Google просите в отделении английскую версию (~1 000 ₸) с адресом и мокрой печатью.",
    replacementHint: "public/screenshots/halyk-branch.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/halyk?screen=6a6113f11988545753b0c8df",
      owner: "Halyk Bank",
    },
  },
  [SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP]: {
    realImageSrc: "/screenshots/kaspi-branch-vs-app.webp",
    previewImageSrc: "/screenshots/kaspi-branch-vs-app-preview.webp",
    imageWidth: 406,
    imageHeight: 880,
    alt: "Экран справок в приложении Kaspi.kz с выбором языка",
    caption: "В приложении Kaspi.kz справки выходят без адреса, а бумажную выписку с адресом в отделении не выдают — через Kaspi работает только заверенная квитанция ЖКХ на ваше имя.",
    replacementHint: "public/screenshots/kaspi-branch-vs-app.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/kaspi-bank?screen=69c3e3e47ddaa66817fd62cd",
      owner: "Kaspi.kz",
    },
  },
  [SCREEN_VISUAL_IDS.SWIFT_SCRIPT]: {
    realImageSrc: "/screenshots/swift-script.webp",
    previewImageSrc: "/screenshots/swift-script-preview.webp",
    imageWidth: 404,
    imageHeight: 880,
    alt: "Экран мультивалютных реквизитов счёта в банке РК (IBAN, БИК, БИН)",
    caption: "Реквизиты счёта (IBAN, БИК/SWIFT). В отделении просите SWIFT-справку на бланке банка со строкой Beneficiary Address.",
    replacementHint: "public/screenshots/swift-script.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/alatau-city-bank?screen=6aa426545dc87eaf95aba415",
      owner: "Alatau City Bank",
    },
  },
  [SCREEN_VISUAL_IDS.INSURANCE_POLICY]: {
    realImageSrc: null,
    alt: "Образец страхового полиса с ФИО, адресом и датой выдачи",
    caption: "Страховой полис (Insurance statement) входит в официальный список документов Google для Казахстана.",
    replacementHint: "public/screenshots/insurance-policy.webp",
  },
  [SCREEN_VISUAL_IDS.UTILITY_BILL]: {
    realImageSrc: "/screenshots/utility-bill.webp",
    previewImageSrc: "/screenshots/utility-bill-preview.webp",
    imageWidth: 606,
    imageHeight: 880,
    alt: "Образец квитанции АЛСЕКО с полями Плательщик, Адрес и QR-кодом",
    caption: "Бланк квитанции АЛСЕКО: Google принимает такой PDF или бумагу на ваше имя, но отклоняет скриншоты оплаты из банка.",
    replacementHint: "public/screenshots/utility-bill.webp",
    source: {
      label: "АЛСЕКО",
      href: "https://www.alseco.kz/",
      owner: "АО «АЛСЕКО»",
    },
  },
  [SCREEN_VISUAL_IDS.EGOV_BACKUP]: {
    realImageSrc: "/screenshots/egov-backup.webp",
    previewImageSrc: "/screenshots/egov-backup-preview.webp",
    imageWidth: 1010,
    imageHeight: 880,
    alt: "PDF-справка Ф-2 из eGov Mobile с адресом и QR-кодами ЭЦП",
    caption: "Справка Ф-2 из eGov Mobile с адресом и QR-кодами ЭЦП. Загружайте скачанный PDF, а не скриншот экрана.",
    replacementHint: "public/screenshots/egov-backup.webp",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/egov?screen=6a4cc451ba7b674d6e54a930",
      owner: "eGov Mobile",
    },
  },
  [SCREEN_VISUAL_IDS.PAYMENTS_PROFILE_PENCIL]: {
    realImageSrc: "/screenshots/payments-profile-pencil.webp",
    previewImageSrc: "/screenshots/payments-profile-pencil-preview.webp",
    imageWidth: 762,
    imageHeight: 880,
    alt: "Раздел Settings в Google Payments Profile с иконками карандаша у полей Name и Address",
    caption: "Google Payments Centre → Settings → Payments profile: нажмите на карандаш рядом с Name и Address и перепишите данные точно как в документе до загрузки в Play Console.",
    replacementHint: "public/screenshots/payments-profile-pencil.webp",
    source: {
      label: "Google Payments Centre",
      href: "https://payments.google.com/gp/w/home/settings",
      owner: "Google",
    },
  },
  [SCREEN_VISUAL_IDS.ORG_DUNS_FLOW]: {
    realImageSrc: "/screenshots/org-duns-flow.webp",
    imageWidth: 686,
    imageHeight: 629,
    alt: "Окно Google Play Console со сверкой данных Payments Profile и D-U-N-S",
    caption: "Шаг «Confirm your D-U-N-S business info» в Play Console: проверьте, чтобы название компании и адрес совпадали с базой D&B.",
    replacementHint: "public/screenshots/org-duns-flow.webp",
    source: {
      label: "GroupApp Guide",
      href: "https://www.group.app/guides/create-a-google-developer-account",
      owner: "Google Play Console",
    },
  },
};
