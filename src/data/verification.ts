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

export interface ResidencyForkGroup {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly works: readonly string[];
  readonly doesNotWork: readonly string[];
}

export const KZ_RESIDENCY_FORK: readonly ResidencyForkGroup[] = [
  {
    id: "kz-resident",
    title: "Гражданин РК или есть ВНЖ",
    subtitle: "Есть ИИН и постоянная прописка в госбазе РК",
    works: [
      "Английская выписка с адресом и печатью из отделения Halyk Bank (~1 000 ₸) — самый стабильный вариант.",
      "Онлайн PDF-справки на английском с адресом в Freedom SuperApp или приложении БЦК (bcc.kz, по депозитному счёту) — бесплатно за пару минут.",
      "SWIFT-справка в отделении банка со строкой Beneficiary Address.",
      "Страховой полис с полным адресом (ОГПО, КАСКО, ДМС, жильё) или PDF-счёт ЖКХ / интернета на ваше имя.",
      "Запасной вариант: справка Ф-2 (для собственников) или медсправки из eGov, где подтягивается прописка.",
    ],
    doesNotWork: [
      "Паспорт и удостоверение РК для подтверждения адреса — строки адреса в них нет.",
      "Выписки из приложения Kaspi и запрос бумажной выписки с адресом в отделении Kaspi — адрес туда не добавляют.",
      "Скриншоты оплаты ЖКХ из банковских приложений и квитанции на имя родителей или арендодателя.",
    ],
  },
  {
    id: "kz-non-resident",
    title: "Иностранец в РК без ВНЖ (нерезидент / РВП)",
    subtitle: "Нет постоянной прописки в госбазе РК",
    works: [
      "Онлайн-справка на английском с адресом в приложении БЦК (bcc.kz, только по депозитному счёту) или Freedom SuperApp — если адрес внесён в профиле банка.",
      "Английская выписка с адресом и печатью в отделении Halyk Bank — попросите указать фактический адрес проживания в РК.",
      "SWIFT-справка на бланке вашего банка РК на английском со строкой Beneficiary Address.",
      "Страховой полис с полным адресом (ОГПО, ДМС, жильё — проверьте PDF до отправки) или счёт за интернет / ЖКХ на ваше имя.",
    ],
    doesNotWork: [
      "РВП — для подтверждения адреса не подходит (годится именно ВНЖ РК).",
      "Kaspi.kz — ни в приложении, ни бумажной выпиской в отделении адрес не выдают.",
      "Полис ВМС (вменённое медстрахование для иностранцев) — в бланке вообще нет строки адреса.",
      "Справки ПМСП и из диспансера (eGov / Kaspi Госуслуги) — у нерезидентов адреса там нет.",
    ],
  },
];

export const KZ_VERIFICATION_METHODS: readonly VerificationMethod[] = [
  {
    id: "halyk-branch",
    rank: 1,
    title: "Halyk Bank — выписка с адресом в отделении",
    subtitle: "Самый надёжный способ в Казахстане",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Высокий шанс",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение банка",
    timeEstimate: "15–30 мин",
    costLabel: "~1 000 ₸",
    officialGoogleCategory: "Bank statement",
    summary:
      "В приложении Halyk адреса в выписке нет — нужно зайти в отделение. Там делают бумажную выписку по счёту на английском с вашим адресом и мокрой печатью.",
    steps: [
      "Возьмите оригинал удостоверения или паспорта и зайдите в отделение Halyk Bank.",
      "Попросите выписку по счёту за последний период на английском языке — обязательно с адресом проживания (не справку о наличии счёта).",
      "Перед оплатой (~1 000 ₸) проверьте на бланке четыре вещи: ФИО, полный адрес, дату и мокрую печать.",
      "Откройте Google Payments Profile (иконка карандаша в окне проверки) и перепишите имя с адресом буква в букву как в бумаге.",
      "Сделайте цветной скан (300 DPI) или чёткое фото при дневном свете так, чтобы были видны все 4 угла листа, и загрузите как Bank statement.",
    ],
    scriptTip:
      "Мне нужна официальная выписка по счёту (Bank Statement) на английском языке с адресом проживания и мокрой печатью — для верификации в Google.",
    caveats: [
      "Бесплатную выписку из приложения не берите — строки с адресом в ней нет.",
      "Не берите «Справку о наличии счёта» (Certificate of Account Availability): Google часто отклоняет справки, если просит именно выписку (statement).",
    ],
    screenId: SCREEN_VISUAL_IDS.HALYK_BRANCH,
    tags: ["Отделение", "На английском", "Топ-выбор"],
  },
  {
    id: "freedom-superapp",
    rank: 2,
    title: "Freedom Bank (Freedom SuperApp) — онлайн с адресом",
    subtitle: "Быстрый PDF за 2 минуты без похода в банк",
    reliability: RELIABILITY_LEVELS.MEDIUM,
    reliabilityLabel: "Быстро, но есть нюанс",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "Онлайн в приложении",
    timeEstimate: "2–5 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Bank statement / Bank letter",
    summary:
      "В Freedom SuperApp при заказе справки о счёте есть тумблер «Добавить адрес прописки» и выбор языка. Приложение сразу выдаёт PDF с QR-кодом.",
    steps: [
      "Откройте Freedom SuperApp и выберите нужную карту.",
      "Зайдите в «Детали» → «Справки и выписка» (или «Ещё» → «Справки»).",
      "Выберите «Справка о наличии счета».",
      "Выберите язык English (если профиль в Google на латинице) и включите тумблер «Добавить адрес прописки».",
      "Скачайте оригинальный PDF (не скриншот), сверьте адрес с Google Payments Profile и отправьте в Play Console.",
    ],
    caveats: [
      "По формату это справка о счёте, а не выписка по операциям. У многих проходит с первого раза, но бот Google иногда отклоняет её как «неподходящий тип документа».",
      "Если её отклонили один раз — не грузите этот же файл снова. Переходите к английской выписке Halyk в отделении, чтобы не сжечь лимит попыток.",
    ],
    screenId: SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP,
    tags: ["Онлайн", "Бесплатно", "QR-код"],
  },
  {
    id: "bcc-app",
    rank: 3,
    title: "Банк ЦентрКредит (bcc.kz) — справка по депозиту с адресом",
    subtitle: "Онлайн-справка на английском с галочкой «Адрес проживания» — только для депозитного счёта",
    reliability: RELIABILITY_LEVELS.MEDIUM,
    reliabilityLabel: "Онлайн, депозит",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "Онлайн в приложении",
    timeEstimate: "2–5 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Bank statement / Bank letter",
    summary:
      "В приложении БЦК (bcc.kz) можно бесплатно заказать справку на английском, русском или казахском языке и включить галочку «Адрес проживания → Добавить в справку». Важный нюанс: опция с адресом есть только у депозитного счёта (у обычной карты её нет).",
    steps: [
      "Откройте приложение bcc.kz и выберите именно свой депозитный счёт (если депозита нет, его можно открыть онлайн прямо в приложении).",
      "Перейдите в раздел справок по депозиту → «Справка».",
      "Выберите язык «Английский» (под латиницу в Google Payments Profile) и поставьте галочку «Адрес проживания — Добавить в справку».",
      "Нажмите «Заказать справку», скачайте оригинальный PDF, сверьте ФИО и адрес с Google Payments Profile и загрузите в Play Console.",
    ],
    caveats: [
      "Галочка «Адрес проживания → Добавить в справку» доступна только для депозитного счёта — по карточному или текущему счёту адрес в справку не добавляется.",
      "Как и в Freedom, это справка о наличии счёта, а не выписка по операциям — обычно проходит, но при отказе бота не отправляйте файл повторно, а возьмите выписку в отделении Halyk.",
      "Проверьте, что в профиле БЦК указан ваш актуальный адрес проживания (особенно актуально для нерезидентов).",
    ],
    screenId: SCREEN_VISUAL_IDS.BCC_APP,
    tags: ["Онлайн", "Депозит", "Бесплатно", "English"],
  },
  {
    id: "swift-altyn",
    rank: 4,
    title: "SWIFT-справка и Altyn Bank",
    subtitle: "Если менеджер говорит «мы не пишем адрес в справках»",
    reliability: RELIABILITY_LEVELS.MEDIUM,
    reliabilityLabel: "Обходной путь",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение любого банка",
    timeEstimate: "20–40 мин",
    costLabel: "0–2 000 ₸",
    officialGoogleCategory: "Bank statement",
    summary:
      "В банках часто с ходу отвечают, что адрес в справках не указывают. Просите реквизиты для международного SWIFT-перевода — по регламенту туда обязаны вписать адрес получателя. В Altyn Bank адресную справку о счёте выдают напрямую в отделении.",
    steps: [
      "В отделении вашего банка (BCC, Forte, Bereke, RBK, Altyn и др.) попросите реквизиты для входящего SWIFT-перевода из-за рубежа на английском языке.",
      "Попросите вписать полный адрес проживания (Beneficiary Address), текущую дату и поставить печать.",
      "В Altyn Bank можно сразу попросить в отделении «Справку о владении счётом с указанием адреса».",
      "Синхронизируйте адрес в Google Payments Profile и загрузите файл в Play Console как Bank statement.",
    ],
    scriptTip:
      "Мне нужны официальные реквизиты счёта для входящего SWIFT-перевода из США (Google LLC) на бланке банка, с моим адресом (Beneficiary Address) и печатью.",
    caveats: [
      "Проверьте дату выдачи (не старше 90 дней) и порядок ФИО — как в удостоверении или паспорте.",
      "Если бот отклонил документ, не грузите его повторно — возьмите выписку по счёту в отделении Halyk.",
    ],
    screenId: SCREEN_VISUAL_IDS.SWIFT_SCRIPT,
    tags: ["Любой банк РК", "SWIFT", "Altyn Bank"],
  },
  {
    id: "insurance-policy",
    rank: 5,
    title: "Страховой полис (ОГПО, КАСКО, ДМС, жильё)",
    subtitle: "Есть в списке Google, но про него часто забывают",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "В списке Google",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "Онлайн PDF",
    timeEstimate: "5–15 мин",
    costLabel: "Если есть / от 3 000 ₸",
    officialGoogleCategory: "Insurance statement",
    summary:
      "Страховой полис прямо указан в официальном списке Google для Казахстана. Подойдёт свежий PDF-полис ОГПО, КАСКО, ДМС или страхования жилья — главное, чтобы в нём были ваши ФИО, адрес и дата.",
    steps: [
      "Проверьте действующие полисы (ОГПО, КАСКО, ДМС, страховка квартиры или путешествий в Freedom, Nomad, Eurasia, Halyk Insurance и др.).",
      "Убедитесь, что полис выдан не раньше 60–90 дней назад и в нём напечатаны ваши ФИО и полный адрес.",
      "Скачайте оригинальный PDF из личного кабинета страховой (с логотипом, номером полиса и подписью или печатью).",
      "Скопируйте имя и адрес из полиса в Google Payments Profile и загрузите PDF.",
    ],
    caveats: [
      "Полис ВМС (вменённое медстрахование для иностранцев) не подойдёт — в нём вообще нет адреса.",
      "Полис старше 90 дней Google не примет.",
      "В полисе должен быть полный адрес (город, улица, дом, квартира), а не только ИИН и марка машины.",
    ],
    screenId: SCREEN_VISUAL_IDS.INSURANCE_POLICY,
    tags: ["Онлайн", "В списке Google", "Не ВМС"],
  },
  {
    id: "utility-bill",
    rank: 6,
    title: "Счёт за интернет или ЖКХ на ваше имя",
    subtitle: "Казахтелеком, Beeline, Алсеко или ЕРЦ — если договор на вас",
    reliability: RELIABILITY_LEVELS.HIGH,
    reliabilityLabel: "Высокий (на своё имя)",
    channel: CHANNEL_TYPES.HYBRID,
    channelLabel: "PDF или бумага",
    timeEstimate: "5–10 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Utility bill",
    summary:
      "Классический документ из списка Google — счёт за интернет, свет, воду или газ. Единственное условие: квитанция должна быть выписана на ваше имя, а не на родителей или хозяина квартиры.",
    steps: [
      "Скачайте свежий PDF-счёт в личном кабинете провайдера (Казахтелеком, Beeline Интернет Дома, Alma+, Алсеко, ЕРЦ) или возьмите бумажную квитанцию.",
      "Проверьте 4 пункта: логотип компании, ваши ФИО, полный адрес и дату не старше 90 дней.",
      "Бумажную квитанцию сфотографируйте целиком при дневном свете без бликов.",
      "Приведите имя и адрес в Google Payments Profile к точному совпадению (на том же языке) и загрузите файл.",
    ],
    caveats: [
      "Квитанции на имя родителей, супруга или арендодателя Google отклоняет.",
      "Скриншот оплаты из банковского приложения — не счёт за ЖКХ. Нужен именно PDF-счёт или бумажная квитанция.",
    ],
    screenId: SCREEN_VISUAL_IDS.UTILITY_BILL,
    tags: ["В списке Google", "Только на своё имя"],
  },
  {
    id: "kaspi-branch",
    rank: 7,
    title: "Kaspi.kz — только квитанция ЖКХ на ваше имя с печатью",
    subtitle: "Выписки по счёту с адресом в Kaspi не работают (ни в приложении, ни в отделении)",
    reliability: RELIABILITY_LEVELS.FALLBACK,
    reliabilityLabel: "Только через ЖКХ",
    channel: CHANNEL_TYPES.BRANCH,
    channelLabel: "Отделение Kaspi",
    timeEstimate: "15–30 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Utility bill",
    summary:
      "В приложении Kaspi.kz адреса в справках нет, а просьба распечатать бумажную выписку по счёту с адресом в отделении на практике не работает. Через Kaspi остаётся только обходной вариант с квитанцией ЖКХ — если коммуналка оформлена на вас.",
    steps: [
      "Если вы сами платите ЖКХ на своё имя, распечатайте полную квитанцию (не чек оплаты) с вашими ФИО и адресом.",
      "Зайдите в ближайшее отделение Kaspi с удостоверением и попросите поставить печать банка на распечатанную квитанцию.",
      "Сделайте цветной скан без обрезанных углов и перепишите адрес в Google Payments Profile точно так же, на том же языке.",
      "Если коммуналка оформлена не на вас — не тратьте время на Kaspi, сразу используйте Halyk, БЦК или Freedom.",
    ],
    caveats: [
      "Бумажную выписку по карте/счёту с адресом в отделении Kaspi не выдают.",
      "Скриншот или чек оплаты ЖКХ из приложения Kaspi Google отклоняет сразу.",
      "Если в квитанции указано имя собственника или родственника вместо вашего — её не примут.",
    ],
    screenId: SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP,
    tags: ["Ограниченно", "Только ЖКХ"],
  },
  {
    id: "egov-fallback",
    rank: 8,
    title: "Запасной вариант: eGov Mobile (Ф-2 / ПМСП) и ВНЖ РК",
    subtitle: "Только для граждан РК, собственников жилья и владельцев ВНЖ",
    reliability: RELIABILITY_LEVELS.FALLBACK,
    reliabilityLabel: "Запасной вариант",
    channel: CHANNEL_TYPES.ONLINE,
    channelLabel: "eGov Mobile / ЦОН",
    timeEstimate: "5–15 мин",
    costLabel: "Бесплатно",
    officialGoogleCategory: "Government-issued document",
    summary:
      "Адресные справки в Казахстане отменили, но для резидентов с пропиской в eGov Mobile остались PDF с адресом, ЭЦП и QR-кодом. Иностранцам помогает карта ВНЖ, но не РВП.",
    steps: [
      "Собственникам жилья: скачайте в eGov Mobile справку Ф-2 («О зарегистрированных правах на недвижимость») с QR-кодом и ЭЦП — её периодически принимают, особенно вместе с квитанцией ЖКХ.",
      "Иностранцам с ВНЖ РК: приложите действующий ВНЖ с адресом проживания в дополнение к банковской выписке.",
      "Гражданам РК и резидентам с пропиской (на крайний случай): в eGov или Kaspi Госуслуги → Здоровье можно скачать справку ПМСП или справку из диспансера — внизу PDF указан адрес прописки.",
      "Отправляйте именно скачанный PDF, не скриншот экрана.",
    ],
    caveats: [
      "РВП для подтверждения адреса не подходит — если у вас РВП без ВНЖ, используйте Halyk, БЦК, Freedom или SWIFT-справку.",
      "В справках ПМСП и из диспансера у нерезидентов адреса нет — этот запасной вариант работает только при постоянной прописке в РК.",
      "Ф-2 и медсправки не входят в явный список Google, поэтому бот может их отклонить — сначала пробуйте банковскую выписку.",
      "Цифровое удостоверение из eGov Digital ID для проверки личности не подходит — нужно фото физического документа.",
    ],
    screenId: SCREEN_VISUAL_IDS.EGOV_BACKUP,
    tags: ["Только резидентам", "eGov Mobile", "ВНЖ"],
  },
];

export const CIS_COUNTRY_GUIDES: readonly CisCountryGuide[] = [
  {
    id: "ru",
    code: "RU",
    name: "Россия",
    shortStatus: "Проверка работает; взнос $25 — зарубежной картой",
    acceptedIds: [
      "Внутренний паспорт РФ (главный разворот + прописка, если печать чёткая)",
      "Загранпаспорт РФ (понадобится отдельный документ с адресом)",
      "Водительское удостоверение РФ или ВНЖ",
    ],
    workingProofOfAddress: [
      "PDF-выписка из Т-Банка, Альфа-Банка, Райффайзена или Сбера (RU или EN) с ФИО, адресом и печатью не старше 60–90 дней.",
      "Квитанция ЖКХ или счёт за домашний интернет на ваше имя.",
      "Страница прописки паспорта РФ — проходит при чёткой печати, но банковская выписка даёт меньше отказов.",
    ],
    paymentAndPayoutNote:
      "Взнос $25 можно оплатить зарубежной картой (например, РК или КР) без смены страны профиля — если сам профиль заполнен по вашим документам РФ. Монетизация через Google Play Billing для российских аккаунтов остаётся ограниченной.",
    phoneNote:
      "SMS на номера +7 приходят с перебоями. Попробуйте другого оператора, голосовой звонок или сначала пройдите проверку личности и Android-устройства.",
    pitfalls: [
      "Не выбирайте в профиле чужую страну (например, Турцию), если документы у вас российские: страну профиля потом не сменить, придётся заводить новый аккаунт.",
      "Язык адреса в Payments Profile и в выписке должен совпадать — обе на кириллице или обе на латинице.",
    ],
  },
  {
    id: "by",
    code: "BY",
    name: "Беларусь",
    shortStatus: "Нужна выписка с адресом по запросу",
    acceptedIds: [
      "Паспорт гражданина РБ",
      "ID-карта гражданина РБ",
      "Водительское удостоверение или ВНЖ",
    ],
    workingProofOfAddress: [
      "PDF-выписка из Приорбанка — закажите через поддержку или Telegram-бот и попросите вписать адрес регистрации.",
      "Выписка за 90 дней из Альфа-Банка (РБ) с ФИО и адресом на русском.",
      "Бумажная выписка с печатью и адресом из отделения любого банка РБ.",
    ],
    paymentAndPayoutNote:
      "Для оплаты $25 нужна карта банка, которая проходит за рубежом. Если выписка на русском, профиль в Google тоже заполняйте на кириллице.",
    phoneNote: "Вводите номер в формате +375... без пробелов и скобок.",
    pitfalls: [
      "Страницу прописки белорусского паспорта часто отклоняют — сложно снять ФИО и адрес в одном чётком кадре. Проще сразу взять выписку банка.",
      "По умолчанию банки РБ делают выписку без адреса — обязательно попросите менеджера добавить строку адреса.",
    ],
  },
  {
    id: "uz",
    code: "UZ",
    name: "Узбекистан",
    shortStatus: "На ID-карте нет адреса — нужна выписка",
    acceptedIds: [
      "Загранпаспорт или биометрический паспорт",
      "ID-карта (без адреса на карточке)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Выписка из отделения банка (Kapitalbank, TBC, Ipak Yo'li, Orient Finans и др.) с адресом и печатью на английском или русском.",
      "Счёт за интернет или ЖКХ на ваше имя за последние 90 дней.",
      "Договор аренды из e-ijara с ФИО и адресом — иногда приходится пояснять в поддержку.",
    ],
    paymentAndPayoutNote:
      "Взнос $25 проходит с Visa/Mastercard местных банков с включёнными онлайн-платежами. Бесплатный D-U-N-S для юрлиц оформляют через Интерфакс-Казахстан (он ведёт всю Центральную Азию).",
    phoneNote: "Формат +998.... Если SMS не доходит, выберите звонок или другого оператора.",
    pitfalls: [
      "На новой ID-карте адреса нет — сразу готовьте банковскую выписку.",
      "Не загружайте скриншоты с my.gov.uz — нужен оригинальный PDF или бумага с печатью.",
    ],
  },
  {
    id: "ge",
    code: "GE",
    name: "Грузия",
    shortStatus: "Выписка TBC/BoG; нет прямых выплат Play",
    acceptedIds: [
      "Паспорт или ID-карта Грузии",
      "ВНЖ Грузии (Residence Card)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Выписка Bank of Georgia (BoG) или TBC Bank на английском с адресом — из приложения или из отделения с печатью.",
      "Счёт за коммуналку (Telmico, Tbilisi Energy, Magti) на ваше имя.",
    ],
    paymentAndPayoutNote:
      "Важно: Google Play Merchant не переводит выплаты за платные приложения и покупки на счета в Грузии. Можно публиковать бесплатные приложения и подключать AdMob, но прямых выплат Play Billing нет.",
    phoneNote: "Формат +995..., SMS обычно доходят без сбоев.",
    pitfalls: [
      "Простой договор аренды без печати часто отклоняют — английская выписка BoG или TBC проходит надёжнее.",
      "Если вы живёте в Грузии без ВНЖ, выбирайте в Payments Profile страну, документы которой реально можете подтвердить.",
    ],
  },
  {
    id: "am",
    code: "AM",
    name: "Армения",
    shortStatus: "Выписка банка на английском с адресом",
    acceptedIds: [
      "Паспорт или ID-карта Армении",
      "Карта ВНЖ (Residence Card)",
      "Водительское удостоверение",
    ],
    workingProofOfAddress: [
      "Выписка на английском с адресом из Ameriabank, Ardshinbank, Inecobank, Evocabank или IDBank (PDF или бумага с печатью).",
      "Счёт за коммуналку или интернет (Ucom, Team Telecom, Viva) на ваше имя.",
    ],
    paymentAndPayoutNote:
      "Карты армянских банков спокойно оплачивают $25. Бесплатный D-U-N-S для ООО (LLC) тоже выдаёт региональный офис D&B (Интерфакс-Казахстан).",
    phoneNote: "Формат +374..., SMS доходят стабильно.",
    pitfalls: [
      "Сверьте, чтобы улица, дом, квартира и индекс в выписке и в Google Payments Profile совпадали до символа.",
    ],
  },
];

export const PREFLIGHT_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: "match-exact",
    title: "ФИО и адрес в профиле совпадают с документом буква в букву",
    detail:
      "Нажмите карандаш в окне проверки и сверьте язык (латиница к латинице или кириллица к кириллице), дом, квартиру и индекс.",
    critical: true,
  },
  {
    id: "fresh-90",
    title: "Документ не старше 60–90 дней",
    detail:
      "В справке указан срок 90 дней, но часть форм просит 60 дней. Берите самую свежую выписку.",
    critical: true,
  },
  {
    id: "no-edits",
    title: "Файл ни разу не открывали в редакторах",
    detail:
      "Без Photoshop, Canva, дописывания адреса в PDF и чистки метаданных — за подделку банят навсегда.",
    critical: true,
  },
  {
    id: "four-corners",
    title: "Цветной скан или фото, видны все 4 угла без бликов",
    detail:
      "Для проверки личности снимайте физический паспорт или удостоверение (с обеих сторон), не eGov Digital ID.",
    critical: true,
  },
  {
    id: "not-screenshot",
    title: "Официальный PDF или скан, а не скриншот",
    detail: "Скриншоты из приложений eGov, Kaspi или банка бот почти всегда отклоняет.",
    critical: false,
  },
  {
    id: "own-name",
    title: "Документ выписан именно на вас",
    detail: "Квитанции на родителей, супруга или хозяина квартиры не примут, даже если адрес тот же.",
    critical: false,
  },
];

export const REJECTION_CASES: readonly RejectionCase[] = [
  {
    id: "address-mismatch",
    codeLabel: "Address does not match",
    symptom: "«Адрес, который вы ввели, не совпадает с указанным в документе»",
    realCause:
      "Разные языки (профиль на латинице, справка на кириллице), разные сокращения («ул. Абая 10 кв 5» и «Abay ave, 10-5») или старый адрес в профиле.",
    fixSteps: [
      "В окне проверки нажмите карандаш рядом с полем «Имя и домашний адрес».",
      "Перепишите имя и адрес точно так, как они напечатаны в справке.",
      "Сохраните профиль и только потом загрузите файл заново.",
    ],
  },
  {
    id: "unsupported-doc",
    codeLabel: "Wrong document type",
    symptom: "«Неподдерживаемый тип документа» или «Не соответствует требованиям»",
    realCause:
      "Отправлена справка о наличии счёта вместо выписки, скриншот из приложения, квитанция без ФИО или лист без печати и логотипа.",
    fixSteps: [
      "Не отправляйте тот же файл второй раз — потратите попытку зря.",
      "Возьмите выписку по счёту с адресом в отделении Halyk, онлайн-справку с адресом в БЦК/Freedom, страховой полис (не ВМС) или счёт за интернет на своё имя.",
    ],
  },
  {
    id: "deadlock",
    codeLabel: "Verification Deadlock",
    symptom: "Кнопка загрузки пропала, аккаунт ограничен, новые тикеты закрывает бот",
    realCause: "Закончились автоматические попытки (обычно после 2–3 отказов подряд).",
    fixSteps: [
      "Не открывайте новый тикет — бот закроет его автоматически.",
      "Найдите последнее письмо от Google Play Support об отказе и нажмите «Ответить» (Reply) прямо в этой ветке.",
      "Приложите хорошую выписку с адресом и попросите сбросить попытки (шаблон письма — ниже).",
      "Если тишина больше 5 рабочих дней, создайте тему с номером Case ID (без личных данных) на Google Play Developer Community — Product Experts передадут тикет людям.",
    ],
  },
  {
    id: "sms-fail",
    codeLabel: "Phone verification failed",
    symptom: "Не приходит SMS-код для номера телефона в Казахстане или СНГ",
    realCause:
      "Оператор режет международные SMS, либо вы пытаетесь подтвердить номер раньше обязательных шагов.",
    fixSteps: [
      "Сначала завершите проверку личности и Android-устройства (для физлиц) или сайта (для компаний) — телефон идёт после них.",
      "Вводите номер в формате +77XXXXXXXXX без пробелов и дефисов.",
      "В Казахстане стабильнее всего коды доходят на Activ и Kcell. Если на Beeline/Tele2/Altel тишина — выберите звонок или временно укажите SIM другого оператора.",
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
    title: "Google Play Help: какие документы подходят для Казахстана",
    url: "https://support.google.com/googleplay/android-developer/answer/15633622?co=GENIE.CountryCode%3DKZ&hl=ru",
    note: "Официальная справка Google (страну можно сменить внизу)",
  },
  {
    title: "Google Play Help: подтверждение личности разработчика",
    url: "https://support.google.com/googleplay/android-developer/answer/10841920?hl=en",
    note: "Личный аккаунт, организация, D-U-N-S, телефон и устройство",
  },
  {
    title: "Freedom Bank: как получить справку с адресом прописки",
    url: "https://support.bankffin.kz/ru/fiz-litsam/po-kartam/kak-poluchit-vypisku-po-karte",
    note: "Обновлено 13.10.2026",
  },
  {
    title: "Android Developers: Android Developer Verification (2026–2027)",
    url: "https://developer.android.com/developer-verification/guides",
    note: "Проверка разработчиков для APK вне Google Play",
  },
  {
    title: "Threads: исходное обсуждение разработчиков из Казахстана",
    url: "https://www.threads.com/@madamcaramba/post/Dgt0hnuFRuc",
    note: "С чего начался этот гайд",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "kz-proof-of-address",
    question: "Чем подтвердить адрес в Google Play в Казахстане?",
    answer:
      "Стабильнее всего проходят документы не старше 60–90 дней: выписка на английском с адресом и печатью из отделения Halyk Bank (~1 000 ₸), онлайн PDF-справка с адресом из БЦК (bcc.kz) или Freedom SuperApp (0 ₸), свежий страховой полис с адресом (ОГПО, ДМС, жильё — но не ВМС) или PDF-счёт за интернет/ЖКХ на ваше имя.",
    relatedHref: "/#methods-list",
    relatedLabel: "Все 8 способов для Казахстана",
  },
  {
    id: "kaspi-passport-rejected",
    question: "Почему отклоняют паспорт РК, РВП и выписку Kaspi?",
    answer:
      "В паспорте и удостоверении РК нет адреса, РВП для подтверждения адреса не подходит (нужен именно ВНЖ), а в Kaspi.kz адреса нет ни в приложении, ни в бумажных выписках из отделения. Берите английскую выписку в отделении Halyk или онлайн-справку с адресом в БЦК / Freedom SuperApp.",
    relatedHref: "/#residency-fork",
    relatedLabel: "Что работает для резидентов и нерезидентов",
  },
  {
    id: "bypass-12-testers-duns",
    question: "Как обойти правило 12 тестировщиков на 14 дней?",
    answer:
      "Законный способ один — открыть аккаунт организации (ТОО в Казахстане или ООО в СНГ) вместо личного. Бесплатный 9-значный номер D-U-N-S (0 ₸, до 30 дней) для ТОО выдаёт Интерфакс-Казахстан. После проверки компании закрытое тестирование не нужно.",
    relatedHref: "/duns/",
    relatedLabel: "Гайд по ТОО и D-U-N-S",
  },
  {
    id: "address-mismatch-pencil",
    question: "Что делать при ошибке «Адрес не совпадает»?",
    answer:
      "Не грузите файл повторно без правки профиля. Нажмите карандаш рядом с «Имя и домашний адрес» в окне проверки, перепишите ФИО, улицу, дом, квартиру и индекс буква в букву как в справке (на том же языке), сохраните и отправьте файл снова.",
    relatedHref: "/#checker",
    relatedLabel: "Сверка адреса в браузере",
  },
  {
    id: "deadlock-sms-kz",
    question: "Что делать при Deadlock и если не приходит SMS в РК?",
    answer:
      "Если кнопка загрузки пропала после 2–3 отказов, не открывайте новый тикет — бот его закроет. Ответьте (Reply) прямо в последнее письмо от Google Play Support с хорошей выпиской и просьбой сбросить попытки. SMS в Казахстане надёжнее всего приходят на Activ и Kcell в формате +77XXXXXXXXX.",
    relatedHref: "/rejections/",
    relatedLabel: "Отказы и шаблон письма",
  },
  {
    id: "cis-countries-verification",
    question: "Как проходят проверку в России, Беларуси, Узбекистане, Грузии и Армении?",
    answer:
      "В Узбекистане и Армении подходят банковские выписки с адресом и печатью или счета ЖКХ. В Грузии (TBC, BoG) проверка проходит, но Google Play Merchant не переводит туда прямые выплаты. Разработчики из РФ и РБ из-за ограничений монетизации чаще работают через релокацию (ВНЖ/РВП) или юрлицо в Казахстане/Армении.",
    relatedHref: "/cis/",
    relatedLabel: "Таблица по 5 странам СНГ",
  },
  {
    id: "android-verification-2026",
    question: "Нужна ли проверка Google в 2026–2027, если раздавать APK вне Play?",
    answer:
      "Да: с сентября 2026 проверка подписи разработчика запускается в 4 странах (Бразилия, Индонезия, Сингапур, Таиланд), а в 2027 — по всему миру на сертифицированных Android-устройствах. Если у вас уже подтверждён аккаунт Play Console, базовая проверка зачтётся автоматически.",
    relatedHref: "/#android-2026",
    relatedLabel: "График Android Verification",
  },
];

export const CHANGELOG_ENTRIES: readonly ChangelogEntry[] = [
  {
    id: "2026-12-11-residency-fork-bcc",
    dateIso: "2026-12-11",
    dateLabel: "11 декабря 2026",
    title: "Развилка для резидентов и нерезидентов РК + онлайн-справка БЦК",
    summary:
      "Добавили онлайн-справку с адресом на английском в приложении БЦК (bcc.kz), разделили рабочие и неработающие варианты для резидентов и нерезидентов РК, уточнили ограничения по Kaspi, РВП, полису ВМС и справкам ПМСП.",
    affectedPath: "/#residency-fork",
  },
  {
    id: "2026-12-10-aeo-subpages",
    dateIso: "2026-12-10",
    dateLabel: "10 декабря 2026",
    title: "Отдельные страницы по СНГ, D-U-N-S, отказам, FAQ + RSS и llms.txt",
    summary:
      "Вынесли СНГ, D-U-N-S, разбор отказов, FAQ и журнал изменений на отдельные адреса, добавили ленту /rss.xml и дайджест /llms.txt.",
    affectedPath: "/faq/",
  },
  {
    id: "2026-12-06-kz-banks-recheck",
    dateIso: "2026-12-06",
    dateLabel: "6 декабря 2026",
    title: "Уточнили срок 60–90 дней, выписку Halyk (~1 000 ₸) и отделение Kaspi",
    summary:
      "Проверили актуальные условия: в отделении Halyk выдают выписку на английском с адресом и печатью за ~1 000 ₸, в приложении Kaspi адреса по-прежнему нет — нужно отделение. Добавили пометку про 60 дней для части форм.",
    affectedPath: "/",
  },
  {
    id: "2026-12-03-duns-cis",
    dateIso: "2026-12-03",
    dateLabel: "3 декабря 2026",
    title: "Добавили бесплатный D-U-N-S через Интерфакс-Казахстан и 5 стран СНГ",
    summary:
      "Разобрали, как ТОО получить D-U-N-S бесплатно (до 30 дней) без 12 тестировщиков, описали ограничения выплат в Грузии и рабочие банки в РФ, РБ, Узбекистане и Армении.",
    affectedPath: "/duns/",
  },
  {
    id: "2026-12-01-initial-edition",
    dateIso: "2026-12-01",
    dateLabel: "1 декабря 2026",
    title: "Запуск verify.drugoi.dev и браузерной сверки адреса",
    summary:
      "Собрали 7 способов подтвердить адрес в Казахстане, локальную сверку с Google Payments Profile, шаблон письма при Deadlock и график Android Verification 2026–2027.",
    affectedPath: "/rejections/",
  },
];
