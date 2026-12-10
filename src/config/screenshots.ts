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

export interface ScreenshotSlotConfig {
  /** Путь к реальному замазанному скриншоту в public/screenshots/... или null, чтобы показать встроенный интерактивный UI-макет */
  readonly realImageSrc: string | null;
  readonly alt: string;
  readonly caption: string;
  /** Подсказка автору, какой именно скриншот снять для замены макета */
  readonly replacementHint: string;
}

/**
 * Чтобы заменить любой UI-макет на реальный скриншот:
 * 1. Положите замазанный PNG/WebP в `public/screenshots/<id>.png`
 * 2. Пропишите `realImageSrc: "/screenshots/<id>.png"` ниже
 */
export const SCREENSHOT_SLOTS: Readonly<Record<ScreenVisualId, ScreenshotSlotConfig>> = {
  [SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP]: {
    realImageSrc: null,
    alt: "Схема получения справки с адресом в Freedom SuperApp",
    caption: "Freedom SuperApp: Карта -> Детали -> Справки и выписка -> включить «Добавить адрес прописки» и выбрать English.",
    replacementHint: "public/screenshots/freedom-superapp.png — экран выбора справки с тумблером адреса в Freedom SuperApp",
  },
  [SCREEN_VISUAL_IDS.HALYK_BRANCH]: {
    realImageSrc: null,
    alt: "Образец выписки Halyk Bank на английском языке с адресом и печатью",
    caption: "Выписка Halyk Bank из отделения (~1 000 ₸): обязательно проверяйте наличие полного адреса, даты и мокрой печати.",
    replacementHint: "public/screenshots/halyk-branch.png — фото/скан выписки Halyk с замазанными ФИО и номером счёта",
  },
  [SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP]: {
    realImageSrc: null,
    alt: "Сравнение выписки из приложения Kaspi без адреса и документа из отделения Kaspi с адресом и печатью",
    caption: "Главное отличие Kaspi: в приложении выписка всегда без адреса, но в отделении выдают версию с адресом и ставят печать на квитанцию.",
    replacementHint: "public/screenshots/kaspi-branch-vs-app.png — сравнение выписки из приложения и бумажной выписки из отделения",
  },
  [SCREEN_VISUAL_IDS.SWIFT_SCRIPT]: {
    realImageSrc: null,
    alt: "Образец банковской справки с реквизитами для SWIFT-перевода с указанием адреса клиента",
    caption: "В справке для входящего SWIFT-перевода банк обязан указать адрес получателя — это работает даже там, где обычные выписки без адреса.",
    replacementHint: "public/screenshots/swift-script.png — пример SWIFT-справки банка РК с выделенным блоком адреса",
  },
  [SCREEN_VISUAL_IDS.INSURANCE_POLICY]: {
    realImageSrc: null,
    alt: "Образец страхового полиса ОГПО или ДМС с ФИО, адресом и датой выдачи",
    caption: "Страховой полис (Insurance statement) официально входит в список принимаемых документов Google для Казахстана.",
    replacementHint: "public/screenshots/insurance-policy.png — замазанный PDF страхового полиса с адресом страхователя",
  },
  [SCREEN_VISUAL_IDS.UTILITY_BILL]: {
    realImageSrc: null,
    alt: "Сравнение официального PDF-счёта за интернет/ЖКХ и скриншота оплаты из приложения",
    caption: "Google принимает официальный счёт (PDF или бумажный бланк) с вашим ФИО и адресом, но отклоняет скриншоты из банковских приложений.",
    replacementHint: "public/screenshots/utility-bill.png — официальный PDF-счёт Казахтелеком/Алсеко на имя разработчика",
  },
  [SCREEN_VISUAL_IDS.EGOV_BACKUP]: {
    realImageSrc: null,
    alt: "Путь получения справок с адресом через eGov Mobile и Kaspi Госуслуги",
    caption: "Запасные документы из eGov: выписка о правах на недвижимость (Ф-2) с QR/ЭЦП или справка ПМСП/диспансера (менее предсказуемо).",
    replacementHint: "public/screenshots/egov-backup.png — PDF выписки Ф-2 с QR-кодом и выделенным адресом",
  },
  [SCREEN_VISUAL_IDS.PAYMENTS_PROFILE_PENCIL]: {
    realImageSrc: null,
    alt: "Окно верификации Google Play Console и иконка карандаша для синхронизации адреса с Payments Profile",
    caption: "Нажмите иконку карандаша рядом с «Имя и домашний адрес» прямо в окне верификации и приведите текст к 100% совпадению с документом.",
    replacementHint: "public/screenshots/payments-profile-pencil.png — скриншот экрана верификации в Play Console с выделенным карандашом",
  },
  [SCREEN_VISUAL_IDS.ORG_DUNS_FLOW]: {
    realImageSrc: null,
    alt: "Четыре шага верификации аккаунта организации Google Play с номером D-U-N-S",
    caption: "Для ТОО/ООО требуется бесплатный номер D-U-N-S, документы регистрации, сайт в Search Console и удостоверение директора.",
    replacementHint: "public/screenshots/org-duns-flow.png — скриншот ввода D-U-N-S в Google Play Console",
  },
};
