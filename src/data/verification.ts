import { SCREEN_VISUAL_IDS, type ScreenVisualId } from "../config/screenshots";

export const RELIABILITY_LEVELS = {
  HIGH: "high",
  MEDIUM: "medium",
  FALLBACK: "fallback",
} as const;

export type ReliabilityLevel = (typeof RELIABILITY_LEVELS)[keyof typeof RELIABILITY_LEVELS];

export const CHANNEL_TYPES = {
  ONLINE: "online",
  BRANCH: "branch",
  HYBRID: "hybrid",
} as const;

export type ChannelType = (typeof CHANNEL_TYPES)[keyof typeof CHANNEL_TYPES];

export interface VerificationMethod {
  readonly id: string;
  readonly rank: number;
  readonly title: string;
  readonly subtitle: string;
  readonly reliability: ReliabilityLevel;
  readonly reliabilityLabel: string;
  readonly channel: ChannelType;
  readonly channelLabel: string;
  readonly timeEstimate: string;
  readonly costLabel: string;
  readonly officialGoogleCategory: string;
  readonly summary: string;
  readonly steps: readonly string[];
  readonly scriptTip?: string;
  readonly caveats: readonly string[];
  readonly screenId: ScreenVisualId;
  readonly tags: readonly string[];
}

export interface CisCountryGuide {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly shortStatus: string;
  readonly acceptedIds: readonly string[];
  readonly workingProofOfAddress: readonly string[];
  readonly paymentAndPayoutNote: string;
  readonly phoneNote: string;
  readonly pitfalls: readonly string[];
}

export interface RejectionCase {
  readonly id: string;
  readonly codeLabel: string;
  readonly symptom: string;
  readonly realCause: string;
  readonly fixSteps: readonly string[];
}

export interface ChecklistItem {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly critical: boolean;
}

export interface SourceReference {
  readonly title: string;
  readonly url: string;
  readonly note: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly relatedHref?: string;
  readonly relatedLabel?: string;
}

export interface ChangelogEntry {
  readonly id: string;
  readonly dateIso: string;
  readonly dateLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly affectedPath: string;
}

export const KZ_VERIFICATION_METHODS: readonly VerificationMethod[] = [
  {
    id: "halyk-branch",
    rank: 1,
    title: "Halyk Bank — выписка с адресом в отделении",
    subtitle: "Самый надёжный вариант для Казахстана по отзывам разработчиков 2025–2026",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Высокая проходимость",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение банка",
    timeEstimate: "15–30 мин",
    costLabel: "~1 000 ₸",
    officialGoogleCategory: "Bank statement",
    summary:
      "Обычная выписка из приложения Halyk не содержит адреса, но в отделении банка можно оформить официальную выписку по счёту/движению средств с вашим адресом проживания, мокрой печатью и на английском языке.",
    steps: [
      "Придите в отделение Halyk Bank с оригиналом удостоверения личности или паспорта.",
      "Попросите именно «выписку по счёту за последний период с указанием адреса проживания на английском языке» (не просто справку о наличии счёта).",
      "Проверьте на месте перед оплатой (~1 000 ₸), что в шапке есть ваши ФИО, полный адрес проживания, дата выдачи и мокрая печать банка.",
      "Откройте Google Payments Profile и через иконку карандаша в окне верификации перепишите имя и адрес буква-в-букву как в бумаге.",
      "Сделайте качественный цветной скан (300 DPI) или чёткое фото при дневном свете со всеми 4 углами листа и загрузите как Bank statement.",
    ],
    scriptTip:
      "Мне нужна официальная выписка по счёту (Bank Statement) на английском языке с указанием моего адреса проживания и мокрой печатью — для верификации в Google.",
    caveats: [
      "Если сотрудник предлагает бесплатную выписку из приложения — отказывайтесь, в ней нет строки адреса.",
      "Не берите «Справку о наличии счёта» (Certificate of Account Availability) — в 2026 году Google чаще отклоняет certificates, если просит именно statement.",
    ],
    screenId: SCREEN_VISUAL_IDS.HALYK_BRANCH,
    tags: ["Отделение", "На английском", "Топ-выбор"],
  },
  {
    id: "freedom-superapp",
    rank: 2,
    title: "Freedom Bank (Freedom SuperApp) — онлайн с адресом",
    subtitle: "Самый быстрый способ без визита в банк — прямо из приложения за 2 минуты",
    reliability: RELIABILITY_LEVELS.MEDIUM,
    reliabilityLabel: "Быстро, но есть нюанс",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "Онлайн в приложении",
    timeEstimate: "2–5 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Bank statement / Bank letter",
    summary:
      "В Freedom SuperApp (обновлено на октябрь 2026) есть встроенная галочка «Добавить адрес прописки» при заказе справки о наличии счёта и выборе языка документа. PDF формируется сразу с QR-кодом проверки подлинности.",
    steps: [
      "Откройте Freedom SuperApp и выберите нужную карту на главном экране.",
      "Перейдите в «Детали» → «Справки и выписка» (либо «Ещё» → «Справки»).",
      "Выберите «Справка о наличии счета» (или проверьте наличие адреса в реквизитах для зарплатного платежа).",
      "Выберите язык документа (лучше English, если профиль в Google на латинице) и обязательно включите опцию «Добавить адрес прописки».",
      "Скачайте оригинальный PDF (не делайте скриншот!), сверьте написание адреса с Google Payments Profile и отправьте в Play Console.",
    ],
    caveats: [
      "Официально это «справка о наличии счёта», а не выписка по транзакциям. У части разработчиков проходит с первого раза, но иногда автопроверка Google отклоняет её с формулировкой «неподходящий тип документа».",
      "Если Freedom отклонили 1 раз — не отправляйте тот же файл повторно, переходите сразу к выписке Halyk или Kaspi из отделения, чтобы не сжечь лимит попыток.",
    ],
    screenId: SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP,
    tags: ["Онлайн", "Бесплатно", "QR-код"],
  },
  {
    id: "kaspi-branch",
    rank: 3,
    title: "Kaspi.kz — выписка с адресом или ЖКХ с печатью в отделении",
    subtitle: "Официально подтверждено Kaspi.kz и свежими кейсами октября 2026",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Подтверждено в 2026",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение Kaspi",
    timeEstimate: "15–30 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Bank statement / Utility bill",
    summary:
      "В мобильном приложении Kaspi.kz выписка формируется без адреса. Но сам Kaspi официально подтверждает: в любом отделении можно получить выписку по счёту с указанием адреса проживания. Также в 2026 году разработчики успешно проходили с распечаткой квитанции ЖКХ из Kaspi, заверенной печатью в отделении.",
    steps: [
      "Найдите ближайшее отделение в Kaspi Maps и возьмите с собой удостоверение личности.",
      "Запросите у менеджера бумажную выписку по счёту с указанием вашего адреса проживания и печатью банка.",
      "Альтернатива (если вы оплачивали коммуналку на своё имя): распечатайте полную квитанцию об оплате ЖКХ из Kaspi и поставьте на неё печать в отделении.",
      "Убедитесь, что в базе госорганов у вас есть актуальная прописка — иначе Kaspi не сможет подтянуть адрес автоматически.",
      "Отсканируйте документ в цвете без обрезанных углов и приведите адрес в Google Payments Profile в точное соответствие (на том же языке).",
    ],
    scriptTip:
      "В поддержке Kaspi подсказали, что в отделении можно распечатать выписку по карте или счёту с указанием моего адреса проживания и печатью банка. Сделайте, пожалуйста, её.",
    caveats: [
      "Никогда не отправляйте скриншот оплаты ЖКХ из приложения Kaspi — Google гарантированно отклоняет скриншоты.",
      "Если на квитанции ЖКХ указано имя собственника/родственника, а не ваше — Google её не примет.",
    ],
    screenId: SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP,
    tags: ["Отделение", "Бесплатно", "Кейсы 2026"],
  },
  {
    id: "swift-altyn",
    rank: 4,
    title: "SWIFT-лайфхак и Altyn Bank",
    subtitle: "Что просить в любом банке РК, если менеджер говорит «мы не пишем адрес»",
    reliability: RELIABILITY_LEVELS.MEDIUM,
    reliabilityLabel: "Рабочий обходной путь",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение любого банка",
    timeEstimate: "20–40 мин",
    costLabel: "0–2 000 ₸",
    officialGoogleCategory: "Bank statement",
    summary:
      "Сотрудники колл-центров и отделений в Казахстане часто автоматически отвечают «у нас нет справок с адресом». Рабочий приём — попросить справку/выписку с реквизитами для получения международного SWIFT-перевода (там адрес получателя обязателен по регламенту). Отдельно разработчики отмечают отделения Altyn Bank, где выдают справку о владении счётом с адресом.",
    steps: [
      "В отделении вашего банка (BCC, Forte, Bereke, RBK, Altyn и др.) запросите официальный документ с банковскими реквизитами для получения входящего SWIFT-перевода из-за рубежа на английском языке.",
      "Попросите включить в шапку ваш полный адрес проживания (Beneficiary Address), текущую дату и поставить печать банка.",
      "В Altyn Bank также можно напрямую запросить в отделении «Справку подтверждения владения счётом с указанием адреса».",
      "Загружайте файл в Play Console в слот «Выписка из банка» (Bank statement), предварительно синхронизировав адрес в Google Payments Profile.",
    ],
    scriptTip:
      "Мне нужны официальные реквизиты счёта для получения входящего SWIFT-перевода из США (Google LLC), на бланке банка с моим адресом (Beneficiary Address) и печатью.",
    caveats: [
      "Проверьте, чтобы в документе была дата выдачи (не старше 90 дней) и ваши ФИО в том же порядке, что и в удостоверении/паспорте.",
      "При отказе автоматики не дублируйте файл — переходите к выписке по движениям счёта Halyk/Kaspi.",
    ],
    screenId: SCREEN_VISUAL_IDS.SWIFT_SCRIPT,
    tags: ["Лайфхак", "Любой банк РК", "Altyn Bank"],
  },
  {
    id: "insurance-policy",
    rank: 5,
    title: "Страховой полис (ОГПО, КАСКО, ДМС, страхование жилья)",
    subtitle: "Официально разрешённый Google документ, про который почти все забывают",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Официально в списке Google",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "Онлайн PDF",
    timeEstimate: "5–15 мин",
    costLabel: "Если уже есть / от 3 000 ₸",
    officialGoogleCategory: "Insurance statement",
    summary:
      "В официальной справке Google Play для Казахстана прямо указано: «Свидетельство о страховании (например, жилья или здоровья)». Если у вас есть свежий страховой полис (или нужно оформить недорогую страховку жилья/здоровья/ОГПО), в PDF-полисе указываются ФИО страхователя, адрес и дата выдачи.",
    steps: [
      "Проверьте действующие полисы (ОГПО ВТС, КАСКО, ДМС, страхование квартиры/путешественника в Freedom Insurance, Nomad, Eurasia, Halyk Insurance и др.).",
      "Убедитесь, что полис выдан не более 90 дней назад (лучше — до 60 дней) и в нём явно напечатаны ваши ФИО и полный адрес проживания.",
      "Скачайте официальный PDF полиса из личного кабинета страховой (с логотипом, номером полиса и подписью/печатью).",
      "Приведите имя и адрес в Google Payments Profile в точное соответствие со строкой из полиса и загрузите оригинал PDF.",
    ],
    caveats: [
      "Полис, оформленный более 90 дней назад, Google отклонит по правилу свежести документа.",
      "В полисе должен быть указан именно адрес проживания (улица, дом, квартира, город), а не только ИИН и марка авто.",
    ],
    screenId: SCREEN_VISUAL_IDS.INSURANCE_POLICY,
    tags: ["Онлайн", "В списке Google", "Недооценённый"],
  },
  {
    id: "utility-bill",
    rank: 6,
    title: "Счёт за интернет или ЖКХ на ваше имя",
    subtitle: "Казахтелеком, Beeline Интернет Дома, Алсеко / ЕРЦ — если договор на вас",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Высокая (если на ваше имя)",
    channel: CHANNEL_TYPES.HYBRID,
    channelLabel: "PDF-счёт или бумага",
    timeEstimate: "5–10 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Utility bill",
    summary:
      "Самый классический документ по правилам Google (счёт за электричество, воду, газ, интернет или ТВ). В Казахстане загвоздка одна: квитанция должна быть выставлена именно на ваше ФИО, а не на родителей или арендодателя.",
    steps: [
      "Если домашний интернет (Казахтелеком, Beeline Интернет Дома, Alma+) или коммунальные услуги (Алсеко, ЕРЦ) оформлены на вас — скачайте ежемесячный счёт/инвойс в PDF из личного кабинета провайдера или возьмите бумажную квитанцию.",
      "Проверьте 4 обязательных элемента: логотип поставщика, ваши ФИО, полный адрес, дата выставления счёта (≤ 90 дней).",
      "Если квитанция бумажная — отсканируйте или сфотографируйте лист целиком при хорошем освещении без бликов.",
      "Синхронизируйте написание ФИО и адреса в Google Payments Profile (на русском, если квитанция на русском) и загрузите файл.",
    ],
    caveats: [
      "Счета на имя родителей, супруга или собственника арендуемой квартиры Google отклоняет.",
      "Скриншот карточки оплаты из приложения банка — это не счёт за ЖКУ. Нужен именно официальный PDF-инвойс или бумажная квитанция.",
    ],
    screenId: SCREEN_VISUAL_IDS.UTILITY_BILL,
    tags: ["В списке Google", "Только на своё имя"],
  },
  {
    id: "egov-fallback",
    rank: 7,
    title: "Запасные варианты: eGov Mobile (Ф-2 / ПМСП) и РВП/ВНЖ",
    subtitle: "Если вы собственник квартиры, нерезидент РК или остальные способы недоступны",
    reliability: RELIABILITY_LEVELS.FALLBACK,
    reliabilityLabel: "Запасной вариант",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "eGov Mobile / ЦОН",
    timeEstimate: "5–15 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Government-issued document",
    summary:
      "Стандартных адресных справок в РК больше нет, но в eGov Mobile остались официальные PDF-документы с ЭЦП и QR-кодом, где указан ваш адрес. Для иностранцев, живущих в Казахстане, часто срабатывает РВП или ВНЖ.",
    steps: [
      "Если вы собственник жилья: скачайте в eGov Mobile «Справку о зарегистрированных правах (обременениях) на недвижимое имущество» (Ф-2) с QR-кодом и ЭЦП — в 2026 году разработчики успешно сдавали её (иногда в связке с квитанцией ЖКХ).",
      "Если вы иностранец в Казахстане: приложите действующий ВНЖ или РВП (разрешение на временное проживание), если там указан адрес проживания в РК, в дополнение к банковской выписке.",
      "Крайний резерв (через Kaspi Госуслуги → Здоровье или eGov): справка из медицинской организации (ПМСП) или справка о несостоянии на учёте в псих-/наркодиспансере. Внизу PDF указан полный адрес прописки.",
      "Загружайте оригинальный PDF из eGov, не делайте скриншот экрана телефона!",
    ],
    caveats: [
      "Медицинские справки и справка Ф-2 не перечислены явно в справке Google, поэтому автопроверка может их отклонить — держите Halyk/Kaspi как основной план.",
      "Электронное удостоверение личности из eGov Digital ID для подтверждения личности (ID) НЕ принимается — нужно фото физического документа.",
    ],
    screenId: SCREEN_VISUAL_IDS.EGOV_BACKUP,
    tags: ["eGov Mobile", "Собственникам", "РВП / ВНЖ"],
  },
];

export const CIS_COUNTRY_GUIDES: readonly CisCountryGuide[] = [
  {
    id: "ru",
    code: "RU",
    name: "Россия",
    shortStatus: "Верификация работает, оплата $25 — зарубежной картой",
    acceptedIds: [
      "Внутренний паспорт РФ (главный разворот + страница прописки — если адрес там чёткий)",
      "Загранпаспорт РФ (потребуется отдельный Proof of Address)",
      "Водительское удостоверение РФ или ВНЖ",
    ],
    workingProofOfAddress: [
      "PDF-выписка по счёту из Т-Банк, Альфа-Банк, Райффайзен или Сбер на русском или английском языке с ФИО, адресом регистрации и печатью (не старше 60–90 дней).",
      "Официальная квитанция ЖКХ или счёт за домашний интернет на ваше ФИО.",
      "Страница прописки паспорта РФ — проходит, если печать хорошо читаема, но банковская PDF-выписка в 2026 году даёт меньше отказов.",
    ],
    paymentAndPayoutNote:
      "Взнос $25 можно оплатить зарубежной картой (например, Киргизия/Казахстан) БЕЗ смены страны платёжного профиля РФ — при условии, что профиль заполнен строго по вашим документам РФ. При этом монетизация через Google Play Billing для российских аккаунтов остаётся ограниченной.",
    phoneNote:
      "SMS-коды на российские номера (+7) доходят нестабильно. Если код не приходит, пробуйте другого оператора, голосовой вызов или проходите верификацию личности и устройства ДО подтверждения телефона.",
    pitfalls: [
      "Не создавайте платёжный профиль на чужую страну (например, Турцию), если документы у вас российские — сменить страну профиля потом нельзя, придётся регистрировать новый аккаунт.",
      "Сверяйте написание адреса в Payments Profile на том же языке (кириллица или латиница), что и в выписке банка.",
    ],
  },
  {
    id: "by",
    code: "BY",
    name: "Беларусь",
    shortStatus: "Работает выписка по запросу с адресом",
    acceptedIds: [
      "Паспорт гражданина РБ",
      "ID-карта гражданина РБ",
      "Водительское удостоверение или ВНЖ",
    ],
    workingProofOfAddress: [
      "Выписка по счёту/карте из Приорбанка — заказывается через поддержку/Telegram-бот с явной просьбой «указать адрес регистрации», приходит в PDF.",
      "Выписка по движению средств за 90 дней из Альфа-Банка (РБ) с указанием ФИО и адреса на русском языке.",
      "Бумажная выписка с печатью из отделения любого банка РБ с адресом прописки.",
    ],
    paymentAndPayoutNote:
      "Перед подачей проверьте, чтобы карта оплаты $25 не была под ограничениями международных платёжных систем. Поля профиля можно заполнять на кириллице, если выписка тоже на русском.",
    phoneNote:
      "Вводите номер строго в международном формате +375... без пробелов и скобок.",
    pitfalls: [
      "Страницу прописки белорусского паспорта часто отклоняют из-за невозможности снять ФИО и прописку на одном чётком кадре — сразу берите банковскую выписку.",
      "По умолчанию банки РБ выпускают выписку БЕЗ адреса — обязательно просите менеджера добавить строку адреса.",
    ],
  },
  {
    id: "uz",
    code: "UZ",
    name: "Узбекистан",
    shortStatus: "Та же проблема с ID без адреса, как в КЗ",
    acceptedIds: [
      "Загранпаспорт или биометрический паспорт",
      "Национальная ID-карта (без адреса на карточке)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Банковская выписка (Bank statement) с указанием адреса проживания — запрашивайте в отделении банка (Kapitalbank, TBC, Ipak Yo'li, Orient Finans и др.) на английском или русском с печатью.",
      "Официальный счёт за интернет/ЖКХ на ваше имя за последние 90 дней.",
      "Договор аренды (официально зарегистрированный в e-ijara) с ФИО и адресом — иногда требуется пояснение в поддержку.",
    ],
    paymentAndPayoutNote:
      "Для оплаты $25 подходят международные Visa/Mastercard узбекских банков (Kapitalbank, Ipak Yo'li и др.) с включёнными онлайн-платежами. Для аккаунтов организаций D-U-N-S оформляется бесплатно через Интерфакс-Казахстан (он курирует всю Центральную Азию).",
    phoneNote:
      "Формат +998.... При проблемах с SMS пробуйте голосовой звонок или другого мобильного оператора.",
    pitfalls: [
      "На новой ID-карте Узбекистана нет адреса проживания, поэтому одного ID недостаточно — сразу готовьте банковскую выписку с адресом.",
      "Не прикладывайте скриншоты с my.gov.uz — сохраняйте только оригинальный PDF или берите бумагу с печатью в банке.",
    ],
  },
  {
    id: "ge",
    code: "GE",
    name: "Грузия",
    shortStatus: "Выписка TBC/BoG с адресом; важно про выплаты!",
    acceptedIds: [
      "Паспорт или ID-карта гражданина Грузии",
      "ВНЖ Грузии (Residence Card)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Выписка по счёту из Bank of Georgia (BoG) или TBC Bank на английском языке с адресом проживания (в приложении или в отделении с печатью).",
      "Официальный счёт за коммунальные услуги (Telmico, Tbilisi Energy, Magti) на ваше имя.",
    ],
    paymentAndPayoutNote:
      "Критически важно: Google Play Merchant не поддерживает выплаты на счета в Грузии для платных приложений и in-app покупок! Через грузинский аккаунт можно публиковать бесплатные приложения и монетизироваться через AdMob / внешние подписки (где разрешено), но получать выплаты Play Billing напрямую нельзя.",
    phoneNote: "Формат +995..., SMS обычно доходят без проблем.",
    pitfalls: [
      "Простые договоры аренды без печати/нотариуса Google в Грузии часто отклоняет — банковская выписка BoG/TBC на английском проходит намного лучше.",
      "Если вы релокант без ВНЖ Грузии, убедитесь, что ваша страна в Payments Profile соответствует документам, которые вы реально можете подтвердить.",
    ],
  },
  {
    id: "am",
    code: "AM",
    name: "Армения",
    shortStatus: "Выписка банка на английском с адресом",
    acceptedIds: [
      "Паспорт или ID-карта Республики Армения",
      "Карта ВНЖ (Residence Card)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Банковская выписка на английском языке с адресом проживания из Ameriabank, Ardshinbank, Inecobank, Evocabank или IDBank (в отделении с печатью или официальный PDF).",
      "Счёт за коммунальные услуги или интернет (Ucom, Team Telecom, Viva) на ваше имя.",
    ],
    paymentAndPayoutNote:
      "Карты Visa/Mastercard армянских банков без проблем оплачивают $25. Бесплатный D-U-N-S для ООО (LLC) в Армении также оформляется через региональное представительство D&B (Интерфакс-Казахстан).",
    phoneNote: "Формат +374..., SMS приходят стабильно.",
    pitfalls: [
      "Убедитесь, что адрес в выписке банка написан точно в том же формате (улица, дом, квартира, индекс Еревана/города), что и в Google Payments Profile.",
    ],
  },
];

export const PREFLIGHT_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: "match-exact",
    title: "ФИО и адрес в Payments Profile совпадают с документом буква-в-букву",
    detail:
      "Проверьте через кнопку редактирования (значок карандаша) в окне верификации: один язык (латиница к латинице или кириллица к кириллице), одинаковый индекс, дом и квартира.",
    critical: true,
  },
  {
    id: "fresh-90",
    title: "Документ выдан не более 60–90 дней назад",
    detail:
      "В справке указан лимит 90 дней, но в самой форме иногда пишут 60 дней. Берите максимально свежую выписку/счёт.",
    critical: true,
  },
  {
    id: "no-edits",
    title: "PDF и фото ни разу не редактировались в редакторах",
    detail:
      "Никакого Photoshop, Canva, вписывания адреса в PDF или обрезки метаданных. Google распознаёт правки и может забанить аккаунт навсегда.",
    critical: true,
  },
  {
    id: "four-corners",
    title: "Цветное изображение, без бликов, видны все 4 угла (для фото/сканов)",
    detail:
      "Удостоверение личности — только фото физического пластика/паспорта с обеих сторон (если данные с двух сторон), не eGov Digital ID.",
    critical: true,
  },
  {
    id: "not-screenshot",
    title: "Это официальный PDF или скан документа, а не скриншот приложения",
    detail:
      "Скриншоты личного кабинета eGov, Kaspi или банка автоматика отклоняет почти со 100% вероятностью.",
    critical: false,
  },
  {
    id: "own-name",
    title: "Документ выписан именно на владельца аккаунта",
    detail:
      "Квитанции на родителей, супруга или арендодателя не принимаются, даже если адреса совпадают.",
    critical: false,
  },
];

export const REJECTION_CASES: readonly RejectionCase[] = [
  {
    id: "address-mismatch",
    codeLabel: "Address does not match",
    symptom: "«Адрес, который вы ввели, не совпадает с указанным в подтверждающем документе»",
    realCause:
      "Чаще всего отличается язык (профиль на латинице, выписка на кириллице), формат сокращений («ул. Абая 10 кв 5» против «Abay ave, 10-5») или старый адрес в Google Payments Profile.",
    fixSteps: [
      "В окне верификации нажмите на кнопку редактирования (значок карандаша) рядом с «Имя и домашний адрес».",
      "Перепишите имя и адрес строго так, как они напечатаны в вашем документе — символ в символ.",
      "Загрузите документ заново только после сохранения профиля.",
    ],
  },
  {
    id: "unsupported-doc",
    codeLabel: "Wrong document type",
    symptom: "«Неподдерживаемый тип документа» или «Документ не соответствует требованиям»",
    realCause:
      "Вы отправили справку о наличии счёта (bank certificate), скриншот приложения, квитанцию без ФИО или документ не из официального списка (например, выписку без печати/логотипа).",
    fixSteps: [
      "Не отправляйте тот же файл во второй раз — это сожжёт попытки.",
      "Получите именно выписку по счёту с адресом (Halyk/Kaspi в отделении) или официальный страховой полис / счёт за интернет на своё имя.",
    ],
  },
  {
    id: "deadlock",
    codeLabel: "Verification Deadlock",
    symptom: "Кнопка загрузки пропала, статус «Аккаунт ограничен», новые тикеты закрываются ботом",
    realCause:
      "Исчерпан лимит автоматических попыток верификации (обычно после 2–3 отказов подряд).",
    fixSteps: [
      "НЕ создавайте новые тикеты с нуля — их закрывает автофильтр.",
      "Найдите письмо от Google Play Support о последнем отказе и нажмите «Ответить» (Reply) прямо в эту ветку.",
      "Приложите чёткий валидный документ (выписку с адресом) и попросите сбросить попытки верификации (шаблон письма — ниже).",
      "Если в почте тишина более 5 рабочих дней — создайте пост с номером Case ID (но без персональных данных!) на официальном Google Play Developer Community, где Product Experts эскалируют зависшие тикеты.",
    ],
  },
  {
    id: "sms-fail",
    codeLabel: "Phone verification failed",
    symptom: "Не приходит SMS-код подтверждения номера телефона в Казахстане / СНГ",
    realCause:
      "Фильтрация международных SMS на стороне части операторов либо попытка подтвердить телефон раньше обязательных предварительных шагов.",
    fixSteps: [
      "Проверьте порядок шагов Google: сначала завершите проверку личности и подтверждение Android-устройства (для физлиц) или сайта (для организаций) — только потом телефон.",
      "Вводите номер в формате +77XXXXXXXXX без пробелов и дефисов.",
      "В Казахстане по отзывам разработчиков SMS от Google стабильнее всего приходят на Activ / Kcell. Если на Beeline/Tele2/Altel код не идёт — выберите «Голосовой звонок» или временно используйте SIM другого оператора.",
    ],
  },
];

export const APPEAL_EMAIL_TEMPLATE = `Subject: Request to reset identity/address verification prompt — Account ID [YOUR_DEVELOPER_ACCOUNT_ID]

Hello Google Play Support Team,

My developer identity/address verification was rejected, and the upload form in Play Console is currently unavailable (Account ID: [YOUR_DEVELOPER_ACCOUNT_ID], previous Case ID: [YOUR_CASE_ID]).

I have reviewed the rejection reason and updated my Google Payments profile so that my legal name and residential address match my official document character-for-character.

I now have a valid, unedited color Proof of Address document issued within the last 90 days in my full legal name:
- Document type: [Official Bank Statement with residential address and bank stamp / Insurance Statement / Utility Bill]
- Country: [Kazakhstan]

Could you please reset the verification prompt in Play Console so I can submit the corrected document?

Thank you for your help.
Best regards,
[Your Full Legal Name]`;

export const SOURCE_REFERENCES: readonly SourceReference[] = [
  {
    title: "Google Play Help: Необходимые документы для Казахстана (официальный список)",
    url: "https://support.google.com/googleplay/android-developer/answer/15633622?co=GENIE.CountryCode%3DKZ&hl=ru",
    note: "Официальная справка Google (переключатель стран внизу страницы)",
  },
  {
    title: "Google Play Help: Подтверждение личности разработчика (Play Console)",
    url: "https://support.google.com/googleplay/android-developer/answer/10841920?hl=en",
    note: "Требования для личных аккаунтов, организаций, D-U-N-S, телефона и устройства",
  },
  {
    title: "Freedom Bank База знаний: Справка о наличии счёта с адресом прописки",
    url: "https://support.bankffin.kz/ru/fiz-litsam/po-kartam/kak-poluchit-vypisku-po-karte",
    note: "Обновлено 13.10.2026",
  },
  {
    title: "Android Developers: Android Developer Verification (2026–2027)",
    url: "https://developer.android.com/developer-verification/guides",
    note: "Новые правила верификации для приложений вне Google Play",
  },
  {
    title: "Threads: Исходное обсуждение разработчиков из Казахстана",
    url: "https://www.threads.com/@madamcaramba/post/Dgt0hnuFRuc",
    note: "Вдохновение для создания этой базы знаний",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "kz-proof-of-address",
    question: "Как подтвердить адрес в Google Play Console разработчику из Казахстана в 2026 году?",
    answer:
      "Для Proof of Address в Казахстане стабильно проходят 4 типа документов не старше 90 дней (для части форм — 60 дней): официальная выписка по счёту из отделения Halyk Bank (EN, ~1 000 ₸) или отделения Kaspi.kz (0 ₸) с адресом и печатью, PDF-справка с включённым адресом из Freedom SuperApp, действующий страховой полис ОГПО/ДМС/жилья либо официальный PDF-счёт Казахтелеком/ЖКХ на ваше имя.",
    relatedHref: "/#methods-list",
    relatedLabel: "Все 7 способов для Казахстана",
  },
  {
    id: "kaspi-passport-rejected",
    question: "Почему Google отклоняет паспорт Казахстана и выписку из приложения Kaspi.kz?",
    answer:
      "В паспорте и удостоверении личности РК нет адреса проживания, а стандартная PDF-выписка в мобильном приложении Kaspi.kz формируется без строки адреса. Из-за этого автоматическая проверка Google Play Console не может сверить адрес с Payments Profile — выписку с адресом и мокрой печатью нужно получать в отделении банка.",
    relatedHref: "/#kaspi-branch",
    relatedLabel: "Инструкция по отделению Kaspi",
  },
  {
    id: "bypass-12-testers-duns",
    question: "Можно ли обойти требование 12 тестировщиков на 14 дней в Google Play Console?",
    answer:
      "Да, законный способ один: зарегистрировать аккаунт организации (ТОО в Казахстане или ООО в СНГ) вместо личного аккаунта. Для ТОО в Казахстане и Центральной Азии бесплатный 9-значный номер D-U-N-S (0 ₸, срок до 30 дней) выдаёт Интерфакс-Казахстан — после верификации организации закрытое тестирование на 12 тестировщиков не требуется.",
    relatedHref: "/duns/",
    relatedLabel: "Пошаговый гайд по ТОО и D-U-N-S",
  },
  {
    id: "address-mismatch-pencil",
    question: "Что делать при ошибке «Адрес не совпадает с указанным в подтверждающем документе»?",
    answer:
      "Не отправляйте файл повторно без правки профиля. Откройте окно верификации в Google Play Console, нажмите иконку карандаша рядом с «Имя и домашний адрес» в Payments Profile и перепишите ФИО, улицу, дом, квартиру, индекс и язык (латиница или кириллица) буква-в-букву как в документе, затем сохраните и загрузите PDF заново.",
    relatedHref: "/#checker",
    relatedLabel: "Локальный чекер совпадения адреса",
  },
  {
    id: "deadlock-sms-kz",
    question: "Как снять блокировку формы верификации (Deadlock) и получить SMS-код в Казахстане?",
    answer:
      "Если кнопка загрузки пропала после 2–3 отказов, не открывайте новый тикет — бот закроет его автоматически. Ответьте (Reply) прямо в ветку последнего письма от Google Play Support с валидной выпиской и просьбой сбросить попытки. Для SMS-подтверждения в Казахстане стабильнее всего проходят коды на Activ и Kcell в формате +77XXXXXXXXX.",
    relatedHref: "/rejections/",
    relatedLabel: "Разбор отказов и шаблон письма",
  },
  {
    id: "cis-countries-verification",
    question: "Как подтверждают Google Play разработчики из России, Беларуси, Узбекистана, Грузии и Армении?",
    answer:
      "В Узбекистане и Армении подходят банковские выписки с адресом и печатью либо официальные счета ЖКХ. В Грузии (TBC, Bank of Georgia) верификация аккаунта проходит, но Google Play Merchant не поддерживает прямые выплаты для грузинских аккаунтов. Разработчики из России и Беларуси сталкиваются с ограничениями на монетизацию и чаще проходят проверку через релокацию (ВНЖ/РВП) или юрлицо в Казахстане/Армении.",
    relatedHref: "/cis/",
    relatedLabel: "Гайд по 5 странам СНГ",
  },
  {
    id: "android-verification-2026",
    question: "Нужна ли верификация Google в 2026–2027 году, если распространять APK вне Google Play?",
    answer:
      "Да: по официальной дорожной карте Android Developer Verification (developer.android.com/developer-verification/guides), с сентября 2026 года проверка подписи разработчика запускается в первых 4 странах (Бразилия, Индонезия, Сингапур, Таиланд), а в 2027 году расширяется глобально на сертифицированные Android-устройства. Уже подтверждённый аккаунт Google Play Console закроет базовую проверку автоматически.",
    relatedHref: "/#android-2026",
    relatedLabel: "График Android Developer Verification",
  },
];

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    id: "2026-12-10-aeo-subpages",
    dateIso: "2026-12-10",
    dateLabel: "10 декабря 2026",
    title: "Вынесены отдельные справочные разделы по СНГ, D-U-N-S, отказам и FAQ + добавлены llms.txt и RSS",
    summary:
      "Опубликованы самостоятельные страницы /cis/, /duns/, /rejections/, /faq/ и /changelog/, обновлены структурированные данные TechArticle и FAQPage, добавлен машиночитаемый индекс /llms.txt и лента обновлений /rss.xml.",
    affectedPath: "/faq/",
  },
  {
    id: "2026-12-06-kz-banks-recheck",
    dateIso: "2026-12-06",
    dateLabel: "6 декабря 2026",
    title: "Уточнены требования к окну 60–90 дней, выпискам Halyk (~1 000 ₸) и отделению Kaspi",
    summary:
      "Подтверждено, что в отделении Halyk Bank выдают выписку на английском с адресом и мокрой печатью за ~1 000 ₸, а в приложении Kaspi.kz строка адреса по-прежнему отсутствует (требуется обращение в отделение). Добавлено предупреждение об окне 60 дней для части форм.",
    affectedPath: "/",
  },
  {
    id: "2026-12-03-duns-cis",
    dateIso: "2026-12-03",
    dateLabel: "3 декабря 2026",
    title: "Добавлен разбор бесплатного D-U-N-S через Интерфакс-Казахстан и 5 стран СНГ",
    summary:
      "Зафиксирована процедура бесплатного получения D-U-N-S (0 ₸, до 30 дней) для ТОО/ООО, освобождающая от 12 тестировщиков на 14 дней, а также ограничения Play Merchant по выплатам в Грузии и перечень банков для России, Беларуси, Узбекистана и Армении.",
    affectedPath: "/duns/",
  },
  {
    id: "2026-12-01-initial-edition",
    dateIso: "2026-12-01",
    dateLabel: "1 декабря 2026",
    title: "Первая публикация справочника verify.drugoi.dev и локального чекера адреса",
    summary:
      "Собраны 7 законных способов подтверждения адреса в Казахстане (Halyk, Freedom SuperApp, Kaspi, SWIFT, страховка, ЖКХ, eGov), локальный браузерный чекер совпадения адреса с Google Payments Profile, шаблон апелляции при Deadlock и дорожная карта Android Developer Verification 2026–2027.",
    affectedPath: "/rejections/",
  },
];
