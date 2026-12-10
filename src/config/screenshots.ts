export const SCREEN_VISUAL_IDS = {
  FREEDOM_SUPERAPP: "freedom-superapp",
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
  /** Путь к полноразмерному замазанному скриншоту в public/screenshots/... или null, чтобы показать встроенный UI-макет */
  readonly realImageSrc: string | null;
  /** Оптимизированная 2x Retina версия для инлайн-показа (если не задана — используется realImageSrc) */
  readonly previewImageSrc?: string;
  /** Точные размеры инлайн-изображения (устраняет CLS при lazy-загрузке) */
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly alt: string;
  readonly caption: string;
  /** Подсказка автору, какой именно скриншот снять для замены макета */
  readonly replacementHint: string;
  /** Атрибуция источника (для экранов SCRN и официальных образцов) */
  readonly source?: ScreenshotSource;
}

/**
 * Чтобы заменить любой UI-макет на реальный скриншот:
 * 1. Положите замазанный PNG/WebP в `public/screenshots/<id>.webp`
 * 2. Пропишите `realImageSrc: "/screenshots/<id>.webp"` ниже
 */
export const SCREENSHOT_SLOTS: Readonly<Record<ScreenVisualId, ScreenshotSlotConfig>> = {
  [SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP]: {
    realImageSrc: null,
    alt: "Схема получения справки с адресом в Freedom SuperApp",
    caption: "Freedom SuperApp: Карта → Детали → Справки и выписка → включить «Добавить адрес прописки» и выбрать English.",
    replacementHint: "public/screenshots/freedom-superapp.webp — экран выбора справки с тумблером адреса в Freedom SuperApp",
  },
  [SCREEN_VISUAL_IDS.HALYK_BRANCH]: {
    realImageSrc: "/screenshots/halyk-branch.webp",
    previewImageSrc: "/screenshots/halyk-branch-preview.webp",
    imageWidth: 844,
    imageHeight: 880,
    alt: "Реальный образец выписки по счёту Halyk Bank с логотипом, таблицей операций и электронной печатью банка",
    caption: "Реальная выписка Halyk Bank (PDF из приложения с электронной печатью). Для верификации Google Play в отделении заказывайте англоязычную версию (~1 000 ₸) и проверяйте наличие полного адреса проживания и мокрой печати.",
    replacementHint: "public/screenshots/halyk-branch.webp — скан англоязычной выписки Halyk из отделения с адресом",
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
    alt: "Экран Kaspi.kz «О доступном остатке (с выпиской)» с выбором языка На русском, Қазақша или English",
    caption: "Экран «Справки» в приложении Kaspi.kz: PDF формируется на русском, казахском или английском, но без адреса проживания — за версией с адресом и печатью нужно обращаться в отделение.",
    replacementHint: "public/screenshots/kaspi-branch-vs-app.webp — экран справок Kaspi.kz / бумажная выписка из отделения",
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
    alt: "Экран мультивалютных реквизитов счёта в банке РК (IBAN в KZT, USD, EUR, БИК и БИН)",
    caption: "Реквизиты мультивалютного счёта (IBAN в KZT/USD/EUR, БИК/SWIFT, БИН). В отделении просите официальную SWIFT-справку на бланке банка с обязательным полем Beneficiary address — она проходит верификацию даже там, где обычные выписки без адреса.",
    replacementHint: "public/screenshots/swift-script.webp — пример реквизитов или SWIFT-справки банка РК",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/alatau-city-bank?screen=6aa426545dc87eaf95aba415",
      owner: "Alatau City Bank",
    },
  },
  [SCREEN_VISUAL_IDS.INSURANCE_POLICY]: {
    realImageSrc: null,
    alt: "Образец страхового полиса ОГПО или ДМС с ФИО, адресом и датой выдачи",
    caption: "Страховой полис (Insurance statement) официально входит в список принимаемых документов Google для Казахстана.",
    replacementHint: "public/screenshots/insurance-policy.webp — замазанный PDF страхового полиса с адресом страхователя",
  },
  [SCREEN_VISUAL_IDS.UTILITY_BILL]: {
    realImageSrc: "/screenshots/utility-bill.webp",
    previewImageSrc: "/screenshots/utility-bill-preview.webp",
    imageWidth: 606,
    imageHeight: 880,
    alt: "Официальный обезличенный образец счёта на оплату коммунальных услуг АЛСЕКО с полями Плательщик, Адрес и QR-кодом",
    caption: "Официальный бланк счёта АЛСЕКО: Google принимает такой PDF или бумажную квитанцию с вашим ФИО и адресом, но отклоняет скриншоты оплаты из банковских приложений.",
    replacementHint: "public/screenshots/utility-bill.webp — официальный PDF-счёт Казахтелеком/АЛСЕКО",
    source: {
      label: "АЛСЕКО (официальный образец)",
      href: "https://www.alseco.kz/",
      owner: "АО «АЛСЕКО»",
    },
  },
  [SCREEN_VISUAL_IDS.EGOV_BACKUP]: {
    realImageSrc: "/screenshots/egov-backup.webp",
    previewImageSrc: "/screenshots/egov-backup-preview.webp",
    imageWidth: 1010,
    imageHeight: 880,
    alt: "Реальная PDF-справка Ф-2 из eGov Mobile об отсутствии (наличии) недвижимого имущества с адресом и QR-кодами ЭЦП",
    caption: "Реальная справка Ф-2 в eGov Mobile: видны официальная шапка, строка с адресом объекта и 6 блоков QR/ЭЦП. Загружайте именно скачанный оригинал PDF, а не скриншот экрана.",
    replacementHint: "public/screenshots/egov-backup.webp — PDF выписки Ф-2 с QR-кодом и адресом",
    source: {
      label: "Screen Gallery",
      href: "https://scrn.gallery/app/egov?screen=6a4cc451ba7b674d6e54a930",
      owner: "eGov Mobile",
    },
  },
  [SCREEN_VISUAL_IDS.PAYMENTS_PROFILE_PENCIL]: {
    realImageSrc: null,
    alt: "Окно верификации Google Play Console и иконка карандаша для синхронизации адреса с Payments Profile",
    caption: "Нажмите иконку карандаша рядом с «Имя и домашний адрес» прямо в окне верификации и приведите текст к 100% совпадению с документом.",
    replacementHint: "public/screenshots/payments-profile-pencil.webp — скриншот экрана верификации в Play Console с выделенным карандашом",
  },
  [SCREEN_VISUAL_IDS.ORG_DUNS_FLOW]: {
    realImageSrc: "/screenshots/org-duns-flow.webp",
    imageWidth: 686,
    imageHeight: 629,
    alt: "Диалог Google Play Console «Confirm your D-U-N-S business info» со сравнением платёжного профиля и данных D-U-N-S",
    caption: "Реальный шаг «Confirm your D-U-N-S business info» в Google Play Console: проверьте совпадение юрлица и адреса между Payments Profile и базой Dun & Bradstreet до отправки документов.",
    replacementHint: "public/screenshots/org-duns-flow.webp — скриншот подтверждения D-U-N-S в Google Play Console",
    source: {
      label: "GroupApp Guide",
      href: "https://www.group.app/guides/create-a-google-developer-account",
      owner: "Google Play Console",
    },
  },
};
