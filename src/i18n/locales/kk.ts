import { SCREEN_VISUAL_IDS } from "../../config/screenshots";
import { CHANNEL_TYPES, RELIABILITY_LEVELS } from "../../data/verification";
import { ROUTE_IDS } from "../config";
import type { LocaleBundle } from "../types";

export const KK_LOCALE: LocaleBundle = {
  site: {
    title: "2026 жылы Google Play верификациясы: Қазақстан және ТМД · 8 тәсіл",
    description:
      "Қазақстанда Google Play-де мекенжайды растаудың 8 жұмыс істейтін тәсілі: Halyk, Freedom, БЦК, сақтандыру, коммуналдық шот, азаматтар мен резидент еместерге арналған нұсқаулық, салыстыру және D-U-N-S.",
    updatedLabel: "Желтоқсан 2026",
    updatedDateLabel: "11 желтоқсан 2026",
    ogImageAlt:
      "verify.drugoi.dev — 2026 жылы Google Play верификациясы: Қазақстан мен ТМД үшін жұмыс істейтін құжаттар",
    rssTitle: "verify.drugoi.dev — Қазақстан мен ТМД-дағы Google Play верификациясы",
  },
  routes: {
    [ROUTE_IDS.HOME]: {
      shortLabel: "Қазақстан (басты)",
      title: "2026 жылы Google Play верификациясы: Қазақстан және ТМД · 8 тәсіл",
      description:
        "Қазақстанда Google Play-де мекенжайды растаудың 8 жұмыс істейтін тәсілі: Halyk, Freedom, БЦК, сақтандыру, коммуналдық шот, азаматтар мен резидент еместерге арналған нұсқаулық, салыстыру және D-U-N-S.",
    },
    [ROUTE_IDS.CIS]: {
      shortLabel: "ТМД елдері",
      title: "ТМД елдерінде Google Play верификациясы (2026): РФ, РБ, UZ, GE, AM",
      description:
        "Ресей, Беларусь, Өзбекстан, Грузия және Арменияда Google Play аккаунты мен мекенжайын растау: жұмыс істейтін банктер, SMS және төлем шектеулері.",
    },
    [ROUTE_IDS.DUNS]: {
      shortLabel: "ЖШС және D-U-N-S",
      title: "Қазақстанда Google Play үшін тегін D-U-N-S алу (2026)",
      description:
        "Қазақстандағы ЖШС (ТОО) Интерфакс-Қазақстан арқылы 30 күнде тегін D-U-N-S нөмірін қалай алады, Google Play-де ұйымды растайды және 12 тестілеуші талабын айналып өтеді.",
    },
    [ROUTE_IDS.REJECTIONS]: {
      shortLabel: "Бас тартулар және Deadlock",
      title: "Google Play бас тартулары, SMS және Deadlock: бұғатты шешу жолы",
      description:
        "Қазақстан мен ТМД-дағы Google Play верификациясының 4 жиі қатесі: мекенжай сәйкес келмеуі, жарамсыз файл, Deadlock, Activ/Kcell-ге SMS және хат үлгісі.",
    },
    [ROUTE_IDS.FAQ]: {
      shortLabel: "Жиі қойылатын сұрақтар (FAQ)",
      title: "Google Play верификациясы туралы жиі қойылатын сұрақтар (FAQ 2026)",
      description:
        "Қазақстан мен ТМД-дағы Google Play тексерісі бойынша 7 негізгі сұраққа жауап: Halyk, БЦК, Freedom, Kaspi, D-U-N-S, Deadlock және Android Verification 2026.",
    },
    [ROUTE_IDS.CHANGELOG]: {
      shortLabel: "Жаңартулар",
      title: "Google Play верификация анықтамалығының жаңартулары (2026)",
      description:
        "Нұсқаулықтың жаңарту тарихы: Halyk, Freedom, БЦК және Kaspi анықтамаларындағы, Google Play Console ережелері мен Android Verification кестесіндегі өзгерістер.",
    },
  },
  layout: {
    skipToContent: "Негізгі мазмұнға өту",
    mainNavAriaLabel: "Негізгі навигация",
    mobileNavAriaLabel: "Анықтамалық бөлімдері (мобильді навигация)",
    languageSwitcherAriaLabel: "Тілді таңдау",
    supportButtonLabel: "Қолдау көрсету",
    breadcrumbHomeSchemaName: "Қазақстан — басты анықтамалық",
    nav: {
      methods: "Қазақстан",
      checker: "Мекенжайды салыстыру",
      rejections: "Бас тартулар",
      cis: "ТМД",
      organizations: "ЖШС және D-U-N-S",
      faq: "FAQ",
    },
    footer: {
      descriptionPrefix: "Android-әзірлеушілерге арналған анықтамалық",
      descriptionSuffix: "Google LLC және банктермен байланысы жоқ. Тек түпнұсқа құжаттарды пайдаланыңыз.",
      suggestEditLabel: "Түзету ұсыну (GitHub)",
      faqLabel: "FAQ",
      changelogLabel: "Жаңартулар",
      pagesNavAriaLabel: "Анықтамалықтың тақырыптық беттері",
      pagesLabel: "Беттер:",
      updatedPrefix: "Жаңартылған күні:",
      note: "Жарнамасыз · Мекенжайды салыстыру браузерде жергілікті түрде жұмыс істейді",
    },
  },
  topicShell: {
    breadcrumbAriaLabel: "Навигация тізбегі",
    breadcrumbHomeLabel: "Басты бет",
    updatedPrefix: "Жаңартылды:",
  },
  methodCard: {
    stepsHeading: "Қадамдық нұсқаулық",
    scriptTipHeading: "Бөлімшедегі менеджерге айтатын сөз",
    copyLabel: "Көшіру",
    copiedLabel: "Көшірілді",
    copyFallbackLabel: "Қолмен белгілеңіз",
    caveatsHeading: "Нені ескеру керек",
  },
  screenVisual: {
    openOriginalLabel: "Түпнұсқаны ашу",
    schemaBadgeLabel: "Интерфейс сызбасы",
    openFullTitle: "Толық өлшемді скриншотты ашу",
    sourcePrefix: "Дереккөз:",
    insuranceMock: {
      pageBadge: "EN · 1 бет",
      addressHint: "Residential address (рәсімдеу кезінде енгізілген мекенжай)",
      dateHint: "Policy date: 60–90 күн ішінде берілген",
      noEditBadge: "PDF өңделмеген",
    },
    items: {
      [SCREEN_VISUAL_IDS.HALYK_BRANCH]: {
        title: "Halyk Bank — шот бойынша үзінді көшірме үлгісі",
        alt: "Логотипі, операциялар кестесі және мөрі бар Halyk Bank үзінді көшірмесінің үлгісі",
        caption:
          "Қосымшадан алынған Halyk үзіндісі (мекенжайсыз). Google үшін бөлімшеден мекенжайы және тірі мөрі бар ағылшынша нұсқасын (~1 000 ₸) сұраңыз.",
      },
      [SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP]: {
        title: "Freedom SuperApp — мекенжайы бар анықтама",
        alt: "Freedom SuperApp қосымшасындағы анықтама таңдау экраны",
        caption:
          "Freedom SuperApp: «Анықтамалар» (Справки) → «Шоттың бар екені туралы» бөлімін ашып, English тілін таңдаңыз да «Тіркеу мекенжайын қосу» (Добавить адрес прописки) опциясын қосыңыз.",
      },
      [SCREEN_VISUAL_IDS.BCC_APP]: {
        title: "Банк ЦентрКредит (bcc.kz) — мекенжайы бар депозит анықтамасы",
        alt: "bcc.kz қосымшасында ағылшын тілі мен «Тұрғылықты мекенжай — Анықтамаға қосу» белгісі бар депозиттік шот анықтамасына тапсырыс беру экраны",
        caption:
          "bcc.kz қосымшасы (тек депозиттік шот үшін): «Ағылшынша» (Английский) тілін таңдаңыз, «Тұрғылықты мекенжай → Анықтамаға қосу» белгісін қойып, «Анықтамаға тапсырыс беру» батырмасын басыңыз.",
      },
      [SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP]: {
        title: "Kaspi.kz — қосымшадағы анықтамалар экраны",
        alt: "Тіл таңдауы бар Kaspi.kz қосымшасының анықтамалар экраны",
        caption:
          "Kaspi қосымшасындағы анықтамаларда мекенжай жоқ, ал бөлімшеде мекенжайы бар қағаз үзінді бермейді — тек өз атыңызға жазылған және мөр басылған коммуналдық түбіртек жарайды.",
      },
      [SCREEN_VISUAL_IDS.SWIFT_SCRIPT]: {
        title: "Мультивалюталық шот реквизиттері (IBAN / SWIFT)",
        alt: "ҚР банкіндегі мультивалюталық шот реквизиттерінің экраны (IBAN, БСК/БИК, БСН)",
        caption:
          "Шот реквизиттері (IBAN, БСК/SWIFT). Бөлімшеде банктің бланкісінде Beneficiary Address жолы бар SWIFT-анықтаманы сұраңыз.",
      },
      [SCREEN_VISUAL_IDS.INSURANCE_POLICY]: {
        title: "Сақтандыру полисі (мекенжайы бар EN PDF)",
        alt: "Аты-жөні, мекенжайы және берілген күні көрсетілген сақтандыру полисінің үлгісі",
        caption:
          "Сақтандыру полисі (Insurance statement) Қазақстан үшін Google-дың ресми құжаттар тізіміне кіреді.",
      },
      [SCREEN_VISUAL_IDS.UTILITY_BILL]: {
        title: "Коммуналдық қызмет шоты (түбіртек)",
        alt: "Төлеуші, Мекенжай және QR-код өрістері бар АЛСЕКО түбіртегінің үлгісі",
        caption:
          "АЛСЕКО түбіртек бланкісі: Google өз атыңызға жазылған осындай PDF немесе қағаз құжатты қабылдайды, бірақ банктен жасалған төлем скриншотын қайтарады.",
      },
      [SCREEN_VISUAL_IDS.EGOV_BACKUP]: {
        title: "eGov.kz — мемлекеттік анықтама",
        alt: "Мекенжайы және ЭЦҚ QR-кодтары бар eGov Mobile-дан алынған Ф-2 PDF-анықтамасы",
        caption:
          "eGov Mobile-дан алынған мекенжайы мен ЭЦҚ QR-кодтары бар Ф-2 анықтамасы. Экран скриншотын емес, жүктелген PDF файлын жіберіңіз.",
      },
      [SCREEN_VISUAL_IDS.PAYMENTS_PROFILE_PENCIL]: {
        title: "Google Payments Profile — мекенжайды өңдеу",
        alt: "Name және Address өрістерінің жанында қарындаш белгісі бар Google Payments Profile Settings бөлімі",
        caption:
          "Google Payments → Settings: Name пен Address жанындағы қарындашты басып, жүктемес бұрын деректерді құжаттағыдай дәл көшіріп жазыңыз.",
      },
      [SCREEN_VISUAL_IDS.ORG_DUNS_FLOW]: {
        title: "Google Play Console — ұйымды растау (D-U-N-S)",
        alt: "Payments Profile пен D-U-N-S деректерін салыстыратын Google Play Console терезесі",
        caption:
          "Play Console-дағы «Confirm your D-U-N-S business info» қадамы: компания атауы мен мекенжайы D&B базасымен сәйкес келетінін тексеріңіз.",
      },
    },
  },
  addressChecker: {
    title: "Профиль мен құжатты салыстыру",
    localBadge: "Браузерде жергілікті",
    introPrefix: "",
    introHighlight: "pay.google.com → Settings",
    introSuffix: " бөліміндегі және үзінді көшірмедегі аты-жөніңіз бен мекенжайыңызды қойыңыз.",
    profileNameLabel: "Google Payments Profile-дағы аты-жөні",
    docNameLabel: "Анықтамадағы / шоттағы аты-жөні",
    profileAddressLabel: "Google Payments Profile-дағы мекенжай",
    docAddressLabel: "Анықтамадағы мекенжай (PDF / қағазда қалай жазылған)",
    profileNamePlaceholder: "SERIKOV ARMAN",
    docNamePlaceholder: "SERIKOV ARMAN",
    profileAddressPlaceholder: "Abay ave 15, apt 42, Almaty, 050000, Kazakhstan",
    docAddressPlaceholder: "Almaty, Abay ave, 15, apt. 42, 050000",
    sampleGoodLabel: "Мысал: сәйкес келеді",
    sampleBadLabel: "Мысал: айырмашылық бар",
    clearLabel: "Тазарту",
    checklistTitle: "Жүктеу алдындағы чек-лист",
    checklistLead: "Мүмкіндікті босқа жоғалтпау үшін жіберер алдында барлық 6 тармақты тексеріп шығыңыз.",
    scriptMessages: {
      emptyPrompt: "Екі бағанға да деректерді қойыңыз немесе мысалдардың бірін ашыңыз.",
      differentScriptsWarning:
        "Әліпбилері әртүрлі (латын және кириллица). Payments Profile-ды анықтамамен бірдей тілде толтырыңыз.",
      bothLatinPositive: "Екі өріс те латын әліпбиінде.",
      namesMatchPositive: "Аты мен тегі сәйкес келеді.",
      namesMismatchTemplate:
        "Аты немесе тегі сәйкес келмейді (транслитерация мен әкесінің атын тексеріңіз): профильде «{profile}», құжатта «{doc}».",
      numbersMismatchTemplate:
        "Сандар сәйкес келмейді (үй, пәтер немесе индекс): профильде жұбы жоқ «{missing}», құжатта — «{extra}».",
      numbersMatchPositive: "Мекенжай сандары (үй, пәтер, индекс) сәйкес келеді.",
      addressMatchRatioPositiveTemplate: "Мекенжай сөздері {ratio}% сәйкес келеді.",
      addressLowRatioWarningTemplate:
        "Мекенжайлар тек {ratio}% сәйкес келеді. Google Payments Profile (pay.google.com) ішіндегі мекенжайды анықтамадағыдай етіп қайта жазыңыз.",
      headlineSuccess: "Бәрі сәйкес келеді — жүктеуге болады.",
      headlineWarningsTemplate: "Айырмашылықтар бар ({count}) — жіберер алдында профильді түзетіңіз.",
      headlineIncomplete: "Екі бағанды да толтырыңыз — профиль мен құжат.",
      sampleGood: {
        profileName: "SERIKOV ARMAN",
        docName: "SERIKOV ARMAN",
        profileAddress: "Abay ave 15, apt 42, Almaty, 050000, Kazakhstan",
        docAddress: "Almaty, Abay ave 15, apt 42, 050000, Kazakhstan",
      },
      sampleBad: {
        profileName: "Arman Serikov",
        docName: "СЕРИКОВ АРМАН ҚАЙРАТҰЛЫ",
        profileAddress: "Dostyk 105, Almaty",
        docAddress: "Алматы қ., Абай даңғылы, 15-үй, 42-пәтер, 050000",
      },
    },
  },
  cisTabs: {
    tablistAriaLabel: "ТМД елдері",
    docsHeading: "Жарамды құжаттар",
    smsHeading: "SMS және жиі қателер",
    phoneLabel: "Телефон / SMS:",
  },
  donation: {
    sectionAriaLabel: "Жобаны қолдау",
    heading: "Верификациядан өтуге көмектесті ме?",
    body: "Нұсқаулық тегін әрі жарнамасыз. Уақытыңызды үнемдеп немесе аккаунтыңызды сақтап қалса, кофе алып беруге болады.",
    telegramPrefix: "Басқа банк арқылы өттіңіз бе немесе жаңа бас тартуға тап болдыңыз ба? Жазыңыз:",
    telegramLinkPrefix: "Telegram-да",
    orText: "немесе тапсырма ашыңыз:",
    githubLinkText: "GitHub",
    ctaSuffix: "— нұсқаулықты жаңартамын.",
  },
  home: {
    h1: "Қазақстан мен ТМД-да Google Play аккаунтын қалай растауға болады",
    updatedPrefix: "Жаңартылды:",
    lead: "Google Play Console-да жеке басыңызды және мекенжайыңызды бірінші реттен растау жолы.",
    quickNavAriaLabel: "Сценарийді жылдам таңдау",
    quickCards: {
      methodsTitle: "Қазақстан: 8 тәсіл",
      methodsBody:
        "Halyk, Freedom, БЦК, SWIFT-анықтама, сақтандыру, коммуналдық шот, Kaspi және eGov — азаматтар мен резидент еместер үшін.",
      checkerTitle: "Мекенжайды салыстыру",
      checkerBody:
        "Жіберер алдында Payments Profile пен анықтаманың сәйкестігін тексеріңіз + 6 тармақты чек-лист.",
      rejectionsTitle: "Бас тартулар, SMS және Deadlock",
      rejectionsBody:
        "Жүктеу батырмасы бұғатталса, SMS келмесе немесе файлды қабылдамаса не істеу керек.",
      cisTitle: "ТМД және ЖШС үшін D-U-N-S",
      cisBody:
        "Ресей, Беларусь, Өзбекстан, Грузия, Армения және 12 тестілеушісіз тегін D-U-N-S.",
    },
    compare: {
      heading: "Қазақстанға арналған тәсілдерді салыстыру",
      hint: "Нұсқаулықты ашу үшін тәсілді басыңыз",
      colMethod: "Тәсіл",
      colFormat: "Формат",
      colPrice: "Бағасы",
      colChance: "Мүмкіндік",
    },
    methodsSection: {
      heading: "Қазақстанда мекенжайды растаудың 8 тәсілі",
      lead: "Өз атыңызға жазылған, берілгеніне 60–90 күннен аспаған құжат қажет. Алдымен өз мәртебеңізді таңдаңыз — кей анықтамалар резидент еместерде жұмыс істемейді.",
      worksLabel: "Жұмыс істейді",
      doesNotWorkLabel: "Жұмыс істемейді",
      warningTitle: "PDF пен скандарды редакторларда өңдемеңіз:",
      warningBody:
        "Google файлдың метадеректері мен қабаттарын тексереді — жалған құжат үшін аккаунтты біржола бұғаттайды.",
      filterAriaLabel: "Тәсілдер сүзгісі",
      filterAll: "Барлығы",
      filterHigh: "Жоғары мүмкіндік",
      filterOnline: "Онлайн PDF",
      filterBranch: "Бөлімше",
      expandAll: "Барлығын ашу",
      collapseAll: "Барлығын жинау",
    },
    checkerSection: {
      heading: "Жіберер алдында мекенжайды салыстыру",
      lead: "Көп жағдайда Google Payments Profile пен анықтама арасындағы айырмашылыққа байланысты бас тартады. Жүктемес бұрын мәтінді салыстырыңыз — бәрі браузерде жергілікті түрде жұмыс істейді.",
    },
    rejectionsSection: {
      heading: "Бас тартулар, SMS мәселелері және Deadlock",
      moreLink: "Толық талдау",
      lead: "Төрт жиі кездесетін мәселе: мекенжай сәйкес келмеуі, жарамсыз файл, SMS келмеуі және жүктеу батырмасының жоғалуы.",
      causeLabel: "Себебі:",
      appealHeading: "Deadlock кезінде Google Play қолдау қызметіне жазатын хат үлгісі",
      appealLeadPrefix: "Қолдау қызметінің хатына жауап (",
      appealLeadHighlight: "Reply",
      appealLeadSuffix: ") ретінде жіберіңіз — жаңа тикетті бот автоматты түрде жауып тастайды.",
      copyTemplateLabel: "Үлгіні көшіру",
      copiedLabel: "Көшірілді",
      copyFallbackLabel: "Мәтінді қолмен белгілеңіз",
    },
    cisSection: {
      heading: "Басқа ТМД елдері",
      moreLink: "5 ел бойынша кесте",
      lead: "Ресей, Беларусь, Өзбекстан, Грузия және Армениядағы құжаттар, SMS және төлем шектеулері.",
    },
    orgSection: {
      heading: "ЖШС (ТОО), ООО және тегін D-U-N-S",
      moreLink: "D-U-N-S нұсқаулығы",
      lead: "Ұйымдарға 14 күнге 12 тестілеуші қажет емес. Қазақстандағы ЖШС үшін D-U-N-S нөмірі Интерфакс-Қазақстан арқылы 30 күнде тегін рәсімделеді.",
      colCriterion: "Критерий",
      colPersonal: "Жеке аккаунт",
      colOrganization: "Ұйым (ЖШС / ООО)",
      rows: [
        {
          criterion: "14 күнге 12 тестілеуші",
          personal: "Жаңа қосымшалар үшін міндетті",
          organization: "Қажет емес — бірден релизге",
          personalTone: "danger",
          organizationTone: "success",
        },
        {
          criterion: "D-U-N-S нөмірі",
          personal: "Қажет емес",
          organization: "Міндетті (Интерфакс-Қазақстан арқылы 0 ₸)",
          personalTone: "muted",
          organizationTone: "default",
        },
        {
          criterion: "Қазақстандағы ЖК (ИП) мәртебесі",
          personal: "Жеке аккаунт ретінде жарайды",
          organization: "Заңды тұлға (ЖШС) қажет",
          personalTone: "default",
          organizationTone: "muted",
        },
        {
          criterion: "Сайт және домен",
          personal: "Міндетті емес",
          organization: "Search Console-да доменді растау",
          personalTone: "muted",
          organizationTone: "default",
        },
      ],
      stepsHeading: "D-U-N-S нөмірін тегін рәсімдеу (4 қадам)",
      step1Prefix: "ЖШС-ны БСН бойынша ",
      step1Suffix: " сайтынан тексеріңіз — нөмір бұрыннан бар болуы мүмкін.",
      step2Prefix: "",
      step2Highlight: "Интерфакс-Қазақстан",
      step2Suffix: " арқылы «Google Play Developer үшін» мақсатымен тегін өтінім беріңіз (0 ₸, 30 күнге дейін).",
      step3: "Өтінім берерден 5–7 күн бұрын D&B базасындағы латынша атауы мен заңды мекенжайын Payments Profile-мен салыстырыңыз.",
      step4: "eGov.kz-тен ЖШС тіркеу анықтамасын, директордың құжатын және домені расталған сайтты дайындаңыз.",
    },
    androidSection: {
      heading: "Android Developer Verification 2026–2027",
      lead: "2026 жылдан бастап Google Play-ден тыс таратылатын APK файлдары үшін де әзірлеуші қолтаңбасын тексеру енгізіледі. Расталған Play Console аккаунты базалық тексерісті автоматты түрде жабады.",
      cards: [
        {
          title: "Тіркеудің ашылуы",
          date: "Наурыз 2026",
          body: "APK файлдарын Google Play-ден тыс тарататындар үшін қолтаңба тексеру порталының іске қосылуы.",
        },
        {
          title: "Алғашқы 4 ел",
          date: "Қыркүйек 2026",
          body: "Бразилия, Индонезия, Сингапур және Таиландта Android-та міндетті қолтаңба тексерісі.",
        },
        {
          title: "Бүкіл әлем",
          date: "2027 жыл",
          body: "Ереже қалған елдерде, соның ішінде Қазақстан мен ТМД-да іске қосылады. Play аккаунтыңыз расталған болса, қайта өтудің қажеті жоқ.",
        },
      ],
    },
    faqSection: {
      heading: "Жиі қойылатын сұрақтар",
      moreLink: "FAQ беті",
    },
  },
  pages: {
    cis: {
      breadcrumbLabel: "ТМД елдері (5)",
      h1: "ТМД елдерінде Google Play верификациясы",
      lead: "Ресей, Беларусь, Өзбекстан, Грузия және Арменияда мекенжайы бар қандай құжаттар қабылданады, SMS қалай келеді және төлемдер қайда жұмыс істейді.",
      tableHeading: "5 ТМД елі: құжаттар мен төлемдер",
      colCode: "Код",
      colCountry: "Ел",
      colStatus: "Мәртебесі",
      colProof: "Мекенжай құжаты",
      countryHeadingSuffix: ": Google Play аккаунтын қалай растауға болады",
      docsHeading: "Жеке басты және мекенжайды растайтын құжаттар",
      pitfallsHeading: "SMS, шектеулер және жиі қателер",
      phoneLabel: "Телефон / SMS:",
      nextHeading: "Тағы нені қарауға болады",
      nextIntroPrefix: "Құжаттар мен төлем елдерінің өзекті тізімін Google ",
      nextIntroLinkText: "Google Play Console",
      nextIntroSuffix: " анықтамасында жаңартып отырады. Жақын пайдалы бөлімдер:",
      ctaMethods: "Қазақстан үшін 8 тәсіл",
      ctaDuns: "ЖШС/ООО және тегін D-U-N-S",
      ctaRejections: "Бас тартулар, SMS және Deadlock",
      ctaFaq: "Жиі қойылатын сұрақтар (FAQ)",
    },
    duns: {
      breadcrumbLabel: "ЖШС/ООО және D-U-N-S",
      h1: "ЖШС үшін тегін D-U-N-S және 12 тестілеушіні айналып өту",
      lead: "Google Play-дегі ұйым аккаунты 12 тестілеушімен жабық тестілеуді талап етпейді. Қазақстан мен Орталық Азияда 9 таңбалы D-U-N-S нөмірі Интерфакс-Қазақстан арқылы тегін (30 күнге дейін) беріледі.",
      compareHeading: "Жеке аккаунт па әлде ұйым ба",
      colCriterion: "Критерий",
      colPersonal: "Жеке аккаунт",
      colOrganization: "Ұйым (ЖШС / ООО)",
      rows: [
        {
          criterion: "14 күнге 12 тестілеуші",
          personal: "Әр жаңа қосымша үшін міндетті",
          organization: "Қажет емес — бірден релизге",
          personalTone: "danger",
          organizationTone: "success",
        },
        {
          criterion: "D-U-N-S нөмірі",
          personal: "Қажет емес",
          organization: "Міндетті (Интерфакс-Қазақстан арқылы 0 ₸)",
          personalTone: "muted",
          organizationTone: "default",
        },
        {
          criterion: "Қазақстандағы ЖК (ИП)",
          personal: "Жеке аккаунт ретінде жарайды",
          organization: "Әдетте жарамайды — заңды тұлға (ЖШС) керек",
          personalTone: "default",
          organizationTone: "muted",
        },
        {
          criterion: "Сайт пен доменді тексеру",
          personal: "Міндетті емес (Android құрылғысы қажет)",
          organization: "Google Search Console арқылы міндетті",
          personalTone: "muted",
          organizationTone: "default",
        },
        {
          criterion: "Google Play-дегі жария деректер",
          personal: "Әзірлеушінің аты-жөні, қаласы және елі",
          organization: "Компанияның заңды атауы, мекенжайы, сайты және телефоны",
          personalTone: "muted",
          organizationTone: "default",
        },
      ],
      howToHeading: "Қазақстанда тегін D-U-N-S нөмірін қалай алуға болады",
      howToIntroPrefix: "Делдалдар «жеделдетілген D-U-N-S» үшін $100–$300 сұрайды, бірақ ",
      howToIntroLinkText: "Google Play",
      howToIntroSuffix: " ережелері бойынша әзірлеушілер үшін нөмір тегін.",
      steps: {
        step1Bold: "ЖШС-ны БСН бойынша тексеріңіз",
        step1Middle: " (",
        step1Suffix: ") — кейде нөмір бұрыннан беріліп қойған болады.",
        step2Bold: "Интерфакс-Қазақстан арқылы тегін өтінім беріңіз",
        step2Suffix:
          " (ҚР және Орталық Азиядағы ресми D&B серіктесі). Нөмір Google Play үшін қажет екенін көрсетіңіз — шығару 0 ₸ және 30 күнге дейін уақыт алады.",
        step3Bold: "D&B базасындағы атау мен мекенжайды салыстырыңыз",
        step3Suffix:
          " (Play Console-ға нөмірді енгізбес бұрын). Мекенжай ескірген немесе Payments Profile-мен сәйкес келмесе, Интерфакстан карточканы жаңартуды сұраңыз — әйтпесе Google бас тартады.",
        step4Bold: "Құжаттар жиынтығын дайындаңыз:",
        step4Suffix:
          " eGov.kz-тен ЖШС тіркеу анықтамасы, директордың құжаты, өз доменіңіздегі сайт (Search Console-да расталған), компанияның телефоны мен поштасы.",
      },
      mistakesHeading: "ЖШС тексерісіндегі жиі қателер",
      mistakes: [
        {
          title: "ЖШС орнына ЖК (ИП)",
          body: "D&B базасында қазақстандық ЖК заңды тұлға болып саналмайды. ЖК-ны жеке аккаунт ретінде тіркеңіз немесе ЖШС ашыңыз.",
        },
        {
          title: "D&B мен Payments Profile-дағы мекенжайлар әртүрлі",
          body: "Егер ЖШС-ның заңды мекенжайы eGov-та өзгерген болса, Google Play-ге тапсырардан 5–7 жұмыс күні бұрын оны D&B базасында жаңартыңыз.",
        },
      ],
      ctaPersonal: "Қазақстандағы жеке верификация",
      ctaCis: "5 ТМД елінің шарттары",
      ctaRejections: "Форма бұғатталса (Deadlock)",
    },
    rejections: {
      breadcrumbLabel: "Бас тартулар, SMS және Deadlock",
      h1: "Google Play верификациясынан бас тарту, Deadlock және SMS",
      lead: "Құжаттарды неге қабылдамайды, 2–3 бас тартудан кейін форма бұғатын қалай шешуге болады және Қазақстанда қай операторларға SMS-кодтар тұрақты келеді.",
      breakdownTag: "Талдау және түзету",
      causeLabel: "Себебі:",
      stepsHeading: "Қадам-қадаммен не істеу керек",
      appealHeading: "Deadlock кезінде қолдау қызметіне не жазу керек",
      appealIntroPart1: "Үлгіні көшіріп алыңыз да, ",
      appealIntroPart2: ", алдыңғы ",
      appealIntroPart3: " және ",
      appealIntroLinkText: "Қазақстанға арналған Google тізімінен",
      appealIntroPart4: " құжат түрін қойыңыз. Бұрыннан ашық хат алмасуға жауап (",
      appealIntroPart5: ") ретінде жіберіңіз.",
      appealCardTitle: "Апелляция үлгісі (Google Play Support хатына Reply)",
      copyLabel: "Үлгіні көшіру",
      copiedLabel: "Көшірілді",
      copyFallbackLabel: "Мәтінді қолмен белгілеңіз",
      ctaChecker: "Жіберер алдында мекенжайды салыстыру",
      ctaMethods: "Қазақстан үшін 8 тәсіл",
      ctaFaq: "Жиі қойылатын сұрақтар (FAQ)",
    },
    faq: {
      breadcrumbLabel: "Жиі қойылатын сұрақтар (FAQ)",
      h1: "Google Play верификациясы туралы жиі қойылатын сұрақтар",
      lead: "Мекенжайы бар құжаттар, тегін D-U-N-S, жүктеудің бұғатталуы (Deadlock) және 2026–2027 жылдардағы ережелер бойынша қысқаша жауаптар.",
      ctaHome: "Толық анықтамалықты ашу",
      ctaChangelog: "Жаңартулар журналы",
    },
    changelog: {
      breadcrumbLabel: "Жаңартулар журналы",
      h1: "Анықтамалық жаңартулары",
      lead: "Қазақстан банктерінің анықтамаларында, Google Play ережелерінде және осы нұсқаулықта не өзгерді. Таспа /kk/rss.xml мекенжайында қайталанады.",
      latestHeading: "Соңғы өзгерістер",
      goToSection: "Бөлімге өту",
      subscribeHeading: "Жаңартуларға жазылу және ЖИ үшін қолжетімділік",
      subscribePart1: "Жаңа жазбалар RSS-те шығады: ",
      subscribePart2: ". ЖИ-ассистенттер үшін мәтіндік нұсқалар бар: ",
      subscribeAnd: " және ",
      subscribeSuffix: ".",
      ctaHome: "Басты анықтамалыққа өту",
      ctaFaq: "Жиі қойылатын сұрақтар (FAQ)",
    },
    notFound: {
      title: "404 — Бет табылмады",
      description:
        "Сұралған бет табылмады. Google Play верификациясы бойынша барлық нұсқаулық verify.drugoi.dev басты бетінде жиналған.",
      heading: "404 — Бет табылмады",
      body: "Сілтеме ескірген немесе мекенжайда қате бар. Google Play верификациясы бойынша барлық нұсқаулық басты бетте жиналған.",
      backHome: "Басты бетті ашу",
      otherLocaleLabel: "Русская версия",
    },
  },
  llms: {
    intro:
      "Қазақстан мен ТМД мобильді әзірлеушілері үшін Google Play Console-да жеке басты, мекенжайды (Proof of Address) және ұйымды (D-U-N-S) верификациялау бойынша тәуелсіз практикалық анықтамалық. Жаңартылды:",
    keyPagesHeading: "Негізгі беттер",
    keyPages: {
      homeLabel: "Басты анықтамалық: Қазақстанда мекенжайды растаудың 8 тәсілі және жергілікті тексергіш",
      homeDesc:
        "ҚР азаматтары мен резидент еместер үшін не жұмыс істейді: Halyk Bank (EN, ~1 000 ₸), Freedom SuperApp (PDF, 0 ₸), БЦК bcc.kz (депозит, PDF EN, 0 ₸), SWIFT-анықтама, сақтандыру полисі (ЖМС/ВМС емес), коммуналдық/интернет шоты, Kaspi және eGov/ВНЖ шектеулері.",
      cisLabel: "5 ТМД еліндегі Google Play верификациясы",
      cisDesc:
        "Ресей, Беларусь, Өзбекстан, Грузия және Армения үшін жұмыс істейтін банктер, Proof of Address құжаттары және Google Play Merchant төлем мәртебесі.",
      dunsLabel: "Ұйым аккаунты (ЖШС/ООО) және тегін D-U-N-S",
      dunsDesc:
        "Интерфакс-Қазақстан арқылы 0 ₸-ге D-U-N-S алу және 14 күнге 12 тестілеуші талабын заңды түрде алып тастау жолы.",
      rejectionsLabel: "Google Play бас тартулары, SMS мәселелері және Deadlock",
      rejectionsDesc:
        "4 жиі қатені талдау, Activ/Kcell-ге SMS неге тұрақты келеді, Reply арқылы Deadlock-тан шығу және қолдау қызметіне дайын хат үлгісі.",
      faqLabel: "Жиі қойылатын сұрақтар (FAQ 2026)",
      faqDesc:
        "Google Play Console верификациясы және Android Developer Verification 2026–2027 бойынша 7 нақты жауап.",
      changelogLabel: "Анықтамалықтың жаңартулар журналы",
      changelogDesc: "банк анықтамалары мен Google Play талаптарындағы өзгерістер хронологиясы.",
    },
    resourcesHeading: "Машинамен оқылатын ресурстар",
    fullDigestLabel: "LLM үшін толық мәтіндік дайджест (llms-full.txt)",
    rssLabel: "Жаңартулар RSS-таспасы",
    sitemapLabel: "XML сайт картасы",
    otherLanguagesHeading: "Басқа тілдер",
    policyHeading: "Саясат және атрибуция",
    policyAuthor: "Автор:",
    policyDocuments:
      "Құжаттар: анықтамалық тек заңды түпнұсқа құжаттарды сипаттайды; PDF-үзінділерді кез келген өңдеу Google Play аккаунтын біржола бұғаттауға әкеледі.",
    policyPrivacy:
      "Құпиялылық: сайттағы мекенжайды салыстыру құралы 100% браузерде жергілікті түрде жұмыс істейді және жеке деректерді серверге жібермейді.",
    policyCitation:
      "Дәйексөз алу: материалдарды канондық URL мен редакция күнін көрсете отырып, AI-агенттер мен іздеу жүйелері еркін пайдалана алады",
    fullSections: {
      residencyHeading: "1. Қазақстан — ҚР резиденттері мен резидент еместер",
      worksLabel: "Жұмыс істейді",
      doesNotWorkLabel: "Жұмыс істемейді",
      methodsHeading: "2. Қазақстан — Proof of Address растаудың 8 тәсілі",
      googleCategoryLabel: "Google санаты",
      costLabel: "Құны",
      timeLabel: "Уақыты",
      channelLabel: "Арна",
      reliabilityLabel: "Өту ықтималдығы",
      summaryLabel: "Мәні",
      stepsLabel: "Қадамдар",
      caveatsLabel: "Маңызды",
      cisHeading: "3. ТМД елдері (5 ел)",
      payoutLabel: "Төлем және аударымдар",
      idDocsLabel: "Жеке басты куәландыратын құжаттар",
      poaDocsLabel: "Мекенжай құжаты",
      phoneLabel: "Телефон және SMS",
      pitfallsLabel: "Тәуекелдер",
      rejectionsHeading: "4. Бас тартулар, SMS және Deadlock",
      causeLabel: "Себебі",
      fixLabel: "Түзету",
      faqHeading: "5. Жиі қойылатын сұрақтар (FAQ)",
      changelogHeading: "6. Жаңартулар журналы",
      sourcesHeading: "7. Сілтемелер",
    },
  },
  data: {
    residencyFork: [
      {
        id: "kz-resident",
        title: "ҚР азаматы немесе ықтиярхаты (ВНЖ) бар",
        subtitle: "ЖСН және ҚР-да тұрақты тіркеуі (прописка) бар",
        works: [
          "Halyk Bank бөлімшесінен ағылшын тіліндегі мекенжайы мен мөрі бар үзінді көшірме (~1 000 ₸) — ең сенімді нұсқа.",
          "Ағылшын тіліндегі мекенжайы бар онлайн PDF: Freedom SuperApp немесе БЦК (bcc.kz, депозиттік шот бойынша) — 5 минутта 0 ₸.",
          "Банк бөлімшесінен Beneficiary Address жолы бар SWIFT-анықтама.",
          "Мекенжайы бар сақтандыру полисі (АҚЖМС/ОГПО, КАСКО, ЕМС/ДМС, тұрғын үй) немесе өз атыңызға жазылған коммуналдық / интернет шоты.",
          "Қосалқы нұсқа: Ф-2 анықтамасы (тұрғын үй иелеріне) немесе eGov-тағы тіркеу мекенжайы көрсетілген медициналық анықтамалар.",
        ],
        doesNotWork: [
          "ҚР паспорты мен жеке куәлігі — оларда мекенжай жолы жоқ.",
          "Kaspi.kz — қосымшада да, бөлімшедегі қағаз үзінділерде де мекенжай көрсетілмейді.",
          "Банктен жасалған коммуналдық төлем скриншоттары және ата-ананың не пәтер иесінің атына жазылған түбіртектер.",
        ],
      },
      {
        id: "kz-non-resident",
        title: "Ықтиярхаты жоқ шетелдік (резидент емес / РВП)",
        subtitle: "ҚР мемлекеттік базасында тұрақты тіркеу жоқ",
        works: [
          "БЦК (bcc.kz, тек депозиттік шот бойынша) немесе Freedom SuperApp қосымшасындағы мекенжайы бар ағылшынша онлайн-анықтама — егер банк профилінде мекенжай көрсетілсе.",
          "Halyk Bank бөлімшесінен ағылшынша мекенжайы мен мөрі бар үзінді көшірме — ҚР-дағы нақты тұрғылықты мекенжайыңызды жазуды сұраңыз.",
          "Өз банкіңіздің бөлімшесінен Beneficiary Address жолы бар ағылшынша SWIFT-анықтама.",
          "Толық мекенжайы бар сақтандыру полисі (АҚЖМС/ОГПО, ЕМС/ДМС, тұрғын үй — PDF файлын тексеріңіз) немесе өз атыңызға жазылған интернет / коммуналдық шот.",
        ],
        doesNotWork: [
          "Уақытша тұруға рұқсат (РВП) — мекенжай үшін жарамайды (нақты ҚР ықтиярхаты — ВНЖ керек).",
          "Kaspi.kz — қосымшада да, бөлімшеде де мекенжай бермейді.",
          "Шетелдіктерге арналған ЖМС (ВМС) полисі — онда мекенжай жолы мүлде жоқ.",
          "МСАК (ПМСП) және диспансер анықтамалары — резидент еместерде оларда мекенжай көрсетілмейді.",
        ],
      },
    ],
    methods: [
      {
        id: "halyk-branch",
        rank: 1,
        title: "Halyk Bank — бөлімшеде мекенжайы бар үзінді көшірме",
        subtitle: "Қазақстандағы ең сенімді тәсіл",
        reliability: RELIABILITY_LEVELS.HIGH,
        reliabilityLabel: "Жоғары мүмкіндік",
        channel: CHANNEL_TYPES.BRANCH,
        channelLabel: "Банк бөлімшесі",
        timeEstimate: "15–30 мин",
        costLabel: "~1 000 ₸",
        officialGoogleCategory: "Bank statement",
        summary:
          "Halyk қосымшасындағы үзінді көшірмеде мекенжай жоқ — бөлімшеге бару керек. Онда ағылшын тілінде мекенжайыңыз және тірі мөрі бар қағаз үзінді жасап береді.",
        steps: [
          "Жеке куәлігіңіздің немесе паспортыңыздың түпнұсқасын алып, Halyk Bank бөлімшесіне барыңыз.",
          "Соңғы кезеңге арналған ағылшын тіліндегі шот бойынша үзінді көшірмені сұраңыз — міндетті түрде тұрғылықты мекенжайымен (шоттың бар екені туралы анықтама емес).",
          "Төлем жасамас бұрын (~1 000 ₸) бланкіде төрт нәрсені тексеріңіз: аты-жөніңіз, толық мекенжай, күн және тірі мөр.",
          "Google Payments Profile ашыңыз (тексеру терезесіндегі қарындаш белгісі) да, аты-жөніңіз бен мекенжайыңызды қағаздағыдай әріппе-әріп көшіріп жазыңыз.",
          "Түрлі-түсті скан (300 DPI) немесе парақтың барлық 4 бұрышы көрінетіндей күндізгі жарықта анық фото жасап, Bank statement ретінде жүктеңіз.",
        ],
        scriptTip:
          "Маған Google верификациясы үшін тұрғылықты мекенжайы көрсетілген және мөр басылған ағылшын тіліндегі шот бойынша ресми үзінді көшірме (Bank Statement) керек.",
        caveats: [
          "Қосымшадағы тегін үзіндіні алмаңыз — онда мекенжай жолы жоқ.",
          "«Шоттың бар екені туралы анықтаманы» (Certificate of Account Availability) алмаңыз: Google нақты үзінді көшірме (statement) сұрағанда анықтамаларды жиі қайтарады.",
        ],
        screenId: SCREEN_VISUAL_IDS.HALYK_BRANCH,
        tags: ["Бөлімше", "Ағылшын тілінде", "Үздік таңдау"],
      },
      {
        id: "freedom-superapp",
        rank: 2,
        title: "Freedom Bank (Freedom SuperApp) — мекенжайы бар онлайн PDF",
        subtitle: "Банкке бармай-ақ 2 минутта дайын PDF",
        reliability: RELIABILITY_LEVELS.MEDIUM,
        reliabilityLabel: "Жылдам, бірақ нюанс бар",
        channel: CHANNEL_TYPES.ONLINE,
        channelLabel: "Қосымшада онлайн",
        timeEstimate: "2–5 мин",
        costLabel: "Тегін",
        officialGoogleCategory: "Bank statement / Bank letter",
        summary:
          "Freedom SuperApp-та шот туралы анықтамаға тапсырыс бергенде «Тіркеу мекенжайын қосу» (Добавить адрес прописки) ауыстырғышы және тіл таңдауы бар. Қосымша бірден QR-коды бар PDF береді.",
        steps: [
          "Freedom SuperApp қосымшасын ашып, қажетті картаны таңдаңыз.",
          "«Мәліметтер» (Детали) → «Анықтамалар мен үзінді» (Справки и выписка) немесе «Тағы» → «Анықтамалар» бөліміне кіріңіз.",
          "«Шоттың бар екені туралы анықтаманы» (Справка о наличии счета) таңдаңыз.",
          "English тілін таңдаңыз (егер Google профилі латын әліпбиінде болса) және «Тіркеу мекенжайын қосу» (Добавить адрес прописки) опциясын қосыңыз.",
          "Түпнұсқа PDF файлын жүктеп алыңыз (скриншот емес), мекенжайды Google Payments Profile-мен салыстырып, Play Console-ға жіберіңіз.",
        ],
        caveats: [
          "Форматы бойынша бұл операциялар үзіндісі емес, шот туралы анықтама. Көп адамда бірінші реттен өтеді, бірақ Google боты кейде «жарамсыз құжат түрі» деп қайтаруы мүмкін.",
          "Бір рет қайтарса — сол файлды қайта жүктемеңіз. Мүмкіндік лимитін күйдірмеу үшін Halyk бөлімшесіндегі ағылшынша үзінді көшірмеге өтіңіз.",
        ],
        screenId: SCREEN_VISUAL_IDS.FREEDOM_SUPERAPP,
        tags: ["Онлайн", "Тегін", "QR-код"],
      },
      {
        id: "bcc-app",
        rank: 3,
        title: "Банк ЦентрКредит (bcc.kz) — мекенжайы бар депозит анықтамасы",
        subtitle: "«Тұрғылықты мекенжай» белгісі бар ағылшынша онлайн-анықтама — тек депозиттік шот үшін",
        reliability: RELIABILITY_LEVELS.MEDIUM,
        reliabilityLabel: "Онлайн, депозит",
        channel: CHANNEL_TYPES.ONLINE,
        channelLabel: "Қосымшада онлайн",
        timeEstimate: "2–5 мин",
        costLabel: "Тегін",
        officialGoogleCategory: "Bank statement / Bank letter",
        summary:
          "БЦК (bcc.kz) қосымшасында ағылшын, орыс немесе қазақ тілінде анықтамаға тегін тапсырыс беріп, «Тұрғылықты мекенжай → Анықтамаға қосу» (Адрес проживания → Добавить в справку) белгісін қосуға болады. Маңызды нюанс: мекенжай опциясы тек депозиттік шотта бар (кәдімгі картада жоқ).",
        steps: [
          "bcc.kz қосымшасын ашып, дәл өзіңіздің депозиттік шотыңызды таңдаңыз (депозит болмаса, оны қосымшаның ішінде онлайн ашуға болады).",
          "Депозит бойынша анықтамалар бөліміне өтіңіз → «Анықтама» (Справка).",
          "«Ағылшынша» (Английский) тілін таңдап (Google Payments Profile-дағы латыншаға сай), «Тұрғылықты мекенжай — Анықтамаға қосу» белгісін қойыңыз.",
          "«Анықтамаға тапсырыс беру» батырмасын басып, түпнұсқа PDF-ті жүктеп алыңыз, аты-жөні мен мекенжайды Google Payments Profile-мен салыстырып, Play Console-ға жүктеңіз.",
        ],
        caveats: [
          "«Тұрғылықты мекенжай → Анықтамаға қосу» белгісі тек депозиттік шот үшін қолжетімді — карта немесе ағымдағы шот бойынша анықтамаға мекенжай қосылмайды.",
          "Freedom-дағыдай, бұл операциялар үзіндісі емес, шоттың бар екені туралы анықтама — әдетте өтеді, бірақ бот бас тартса файлды қайта жібермей, Halyk бөлімшесінен үзінді көшірме алыңыз.",
          "БЦК профилінде өзекті тұрғылықты мекенжайыңыз көрсетілгенін тексеріңіз (әсіресе резидент еместер үшін маңызды).",
        ],
        screenId: SCREEN_VISUAL_IDS.BCC_APP,
        tags: ["Онлайн", "Депозит", "Тегін", "English"],
      },
      {
        id: "swift-altyn",
        rank: 4,
        title: "SWIFT-анықтама және Altyn Bank",
        subtitle: "Менеджер «анықтамада мекенжай жазбаймыз» десе",
        reliability: RELIABILITY_LEVELS.MEDIUM,
        reliabilityLabel: "Балама жол",
        channel: CHANNEL_TYPES.BRANCH,
        channelLabel: "Кез келген банк бөлімшесі",
        timeEstimate: "20–40 мин",
        costLabel: "0–2 000 ₸",
        officialGoogleCategory: "Bank statement",
        summary:
          "Банктерде көбіне бірден мекенжай көрсетілмейді деп жауап береді. Халықаралық SWIFT-аударымға арналған реквизиттерді сұраңыз — регламент бойынша онда алушының мекенжайын жазуға міндетті. Altyn Bank-те мекенжайы бар шот анықтамасын бөлімшеде тікелей береді.",
        steps: [
          "Өз банкіңіздің бөлімшесінде (BCC, Forte, Bereke, RBK, Altyn және т.б.) шетелден кіріс SWIFT-аударымы үшін ағылшын тіліндегі реквизиттерді сұраңыз.",
          "Толық тұрғылықты мекенжайыңызды (Beneficiary Address), бүгінгі күнді жазып, мөр басуды сұраңыз.",
          "Altyn Bank бөлімшесінде бірден «Мекенжайы көрсетілген шот иелену туралы анықтаманы» сұрауға болады.",
          "Google Payments Profile-дағы мекенжайды сәйкестендіріп, файлды Play Console-ға Bank statement ретінде жүктеңіз.",
        ],
        scriptTip:
          "Маған АҚШ-тан (Google LLC) кіріс SWIFT-аударымы үшін банктің бланкісінде, менің мекенжайым (Beneficiary Address) және мөрі бар шоттың ресми реквизиттері керек.",
        caveats: [
          "Берілген күнін (90 күннен ескі емес) және аты-жөні ретін — жеке куәлік немесе паспорттағыдай екенін тексеріңіз.",
          "Бот құжатты қабылдамаса, оны қайта жүктемеңіз — Halyk бөлімшесінен шот бойынша үзінді көшірме алыңыз.",
        ],
        screenId: SCREEN_VISUAL_IDS.SWIFT_SCRIPT,
        tags: ["ҚР кез келген банкі", "SWIFT", "Altyn Bank"],
      },
      {
        id: "insurance-policy",
        rank: 5,
        title: "Сақтандыру полисі (АҚЖМС/ОГПО, КАСКО, ЕМС/ДМС, тұрғын үй)",
        subtitle: "Google тізімінде бар, бірақ оны жиі ұмытып кетеді",
        reliability: RELIABILITY_LEVELS.HIGH,
        reliabilityLabel: "Google тізімінде",
        channel: CHANNEL_TYPES.ONLINE,
        channelLabel: "Онлайн PDF",
        timeEstimate: "5–15 мин",
        costLabel: "Бар болса / 3 000 ₸ бастап",
        officialGoogleCategory: "Insurance statement",
        summary:
          "Сақтандыру полисі Қазақстанға арналған Google ресми тізімінде тікелей көрсетілген. АҚЖМС (ОГПО), КАСКО, ЕМС (ДМС) немесе тұрғын үй сақтандыруының жаңа PDF-полисі жарайды — бастысы, онда аты-жөніңіз, мекенжайыңыз және күні болуы керек.",
        steps: [
          "Қолданыстағы полистеріңізді тексеріңіз (Freedom, Nomad, Eurasia, Halyk Insurance және т.б. компаниялардағы ОГПО, КАСКО, ДМС, пәтер немесе саяхат сақтандыруы).",
          "Полистің берілгеніне 60–90 күннен аспағанына және онда аты-жөніңіз бен толық мекенжайыңыз басылғанына көз жеткізіңіз.",
          "Сақтандыру компаниясының жеке кабинетінен түпнұсқа PDF-ті (логотип, полис нөмірі және қолтаңба не мөрі бар) жүктеп алыңыз.",
          "Полистегі аты-жөніңіз бен мекенжайыңызды Google Payments Profile-ға көшіріп, PDF-ті жүктеңіз.",
        ],
        caveats: [
          "ЖМС (ВМС — шетелдіктерге арналған міндетті медициналық сақтандыру) полисі жарамайды — онда мекенжай мүлде жоқ.",
          "90 күннен ескі полисті Google қабылдамайды.",
          "Полисте тек ЖСН мен көлік маркасы емес, толық мекенжай (қала, көше, үй, пәтер) болуы тиіс.",
        ],
        screenId: SCREEN_VISUAL_IDS.INSURANCE_POLICY,
        tags: ["Онлайн", "Google тізімінде", "ВМС емес"],
      },
      {
        id: "utility-bill",
        rank: 6,
        title: "Өз атыңызға жазылған интернет немесе коммуналдық шот",
        subtitle: "Қазақтелеком, Beeline, Алсеко немесе ЕРЦ — келісімшарт сіздің атыңызда болса",
        reliability: RELIABILITY_LEVELS.HIGH,
        reliabilityLabel: "Жоғары (өз атыңызға)",
        channel: CHANNEL_TYPES.HYBRID,
        channelLabel: "PDF немесе қағаз",
        timeEstimate: "5–10 мин",
        costLabel: "Тегін",
        officialGoogleCategory: "Utility bill",
        summary:
          "Google тізіміндегі классикалық құжат — интернет, жарық, су немесе газ шоты. Жалғыз шарт: түбіртек ата-анаңыздың немесе пәтер иесінің емес, дәл сіздің атыңызға жазылуы керек.",
        steps: [
          "Провайдердің жеке кабинетінен (Қазақтелеком, Beeline Үйдегі Интернет, Alma+, Алсеко, ЕРЦ) жаңа PDF-шотты жүктеп алыңыз немесе қағаз түбіртекті алыңыз.",
          "4 тармақты тексеріңіз: компания логотипі, аты-жөніңіз, толық мекенжай және 90 күннен аспаған күн.",
          "Қағаз түбіртекті күндізгі жарықта жылтыраусыз толық түсіріңіз.",
          "Google Payments Profile-дағы аты-жөні мен мекенжайды дәл сәйкестікке келтіріп (сол тілде) файлды жүктеңіз.",
        ],
        caveats: [
          "Ата-ананың, жұбайының немесе пәтер иесінің атына жазылған түбіртектерді Google қабылдамайды.",
          "Банк қосымшасындағы төлем скриншоты — коммуналдық шот емес. Дәл PDF-шот немесе қағаз түбіртек қажет.",
        ],
        screenId: SCREEN_VISUAL_IDS.UTILITY_BILL,
        tags: ["Google тізімінде", "Тек өз атыңызға"],
      },
      {
        id: "kaspi-branch",
        rank: 7,
        title: "Kaspi.kz — тек өз атыңызға жазылған мөрлі коммуналдық түбіртек",
        subtitle: "Kaspi-де мекенжайы бар шот үзінділері жұмыс істемейді (қосымшада да, бөлімшеде де)",
        reliability: RELIABILITY_LEVELS.FALLBACK,
        reliabilityLabel: "Тек коммуналдық шот арқылы",
        channel: CHANNEL_TYPES.BRANCH,
        channelLabel: "Kaspi бөлімшесі",
        timeEstimate: "15–30 мин",
        costLabel: "Тегін",
        officialGoogleCategory: "Utility bill",
        summary:
          "Kaspi.kz қосымшасындағы анықтамаларда мекенжай жоқ, ал бөлімшеде мекенжайы бар қағаз үзінді сұрау іс жүзінде нәтиже бермейді. Kaspi арқылы тек коммуналдық қызмет өз атыңызға рәсімделген жағдайда түбіртекпен айналып өту нұсқасы қалады.",
        steps: [
          "Егер коммуналдық қызметті өз атыңызға төлесеңіз, аты-жөніңіз бен мекенжайыңыз көрсетілген толық түбіртекті (төлем чегі емес) басып шығарыңыз.",
          "Жеке куәлікпен жақын маңдағы Kaspi бөлімшесіне барып, басып шығарылған түбіртекке банк мөрін басуды сұраңыз.",
          "Бұрыштары кесілмеген түрлі-түсті скан жасап, Google Payments Profile-дағы мекенжайды дәл сол тілде қайта жазыңыз.",
          "Коммуналдық шот сіздің атыңызда болмаса — Kaspi-ге уақыт кетірмей, бірден Halyk, БЦК немесе Freedom қолданыңыз.",
        ],
        caveats: [
          "Kaspi бөлімшесінде мекенжайы бар карта/шот бойынша қағаз үзінді берілмейді.",
          "Kaspi қосымшасындағы коммуналдық төлем скриншотын немесе чегін Google бірден қайтарады.",
          "Түбіртекте сіздің атыңыздың орнына меншік иесінің немесе туысыңыздың аты тұрса — қабылданбайды.",
        ],
        screenId: SCREEN_VISUAL_IDS.KASPI_BRANCH_VS_APP,
        tags: ["Шектеулі", "Тек коммуналдық шот"],
      },
      {
        id: "egov-fallback",
        rank: 8,
        title: "Қосалқы нұсқа: eGov Mobile (Ф-2 / МСАК) және ҚР ықтиярхаты (ВНЖ)",
        subtitle: "Тек ҚР азаматтары, тұрғын үй иелері және ықтиярхат иелері үшін",
        reliability: RELIABILITY_LEVELS.FALLBACK,
        reliabilityLabel: "Қосалқы нұсқа",
        channel: CHANNEL_TYPES.ONLINE,
        channelLabel: "eGov Mobile / ХҚКО",
        timeEstimate: "5–15 мин",
        costLabel: "Тегін",
        officialGoogleCategory: "Government-issued document",
        summary:
          "Қазақстанда мекенжай анықтамасы жойылғанымен, тұрақты тіркеуі бар резиденттер үшін eGov Mobile-да мекенжайы, ЭЦҚ және QR-коды бар PDF-тер қалды. Шетелдіктерге РВП емес, ықтиярхат (ВНЖ) картасы көмектеседі.",
        steps: [
          "Тұрғын үй иелеріне: eGov Mobile-дан QR-коды мен ЭЦҚ бар Ф-2 анықтамасын («Жылжымайтын мүлікке тіркелген құқықтар туралы») жүктеп алыңыз — оны әсіресе коммуналдық түбіртекпен бірге кейде қабылдайды.",
          "ҚР ықтиярхаты (ВНЖ) бар шетелдіктерге: банк үзіндісіне қосымша ретінде тұрғылықты мекенжайы бар жарамды ВНЖ тіркеңіз.",
          "ҚР азаматтары мен тіркеуі бар резиденттерге (соңғы амал ретінде): eGov немесе Kaspi Мемлекеттік қызметтер → Денсаулық бөлімінен МСАК (ПМСП) немесе диспансер анықтамасын жүктеуге болады — PDF төменінде тіркеу мекенжайы көрсетіледі.",
          "Экран скриншотын емес, дәл жүктелген PDF файлын жіберіңіз.",
        ],
        caveats: [
          "РВП мекенжайды растауға жарамайды — ВНЖ жоқ, тек РВП болса, Halyk, БЦК, Freedom немесе SWIFT-анықтамасын қолданыңыз.",
          "Резидент еместерде МСАК (ПМСП) және диспансер анықтамаларында мекенжай болмайды — бұл қосалқы нұсқа тек ҚР-да тұрақты тіркеу болғанда ғана жұмыс істейді.",
          "Ф-2 мен медициналық анықтамалар Google-дың тікелей тізіміне кірмейді, сондықтан бот оларды қайтаруы мүмкін — алдымен банк үзіндісін байқап көріңіз.",
          "eGov Digital ID-дегі цифрлық жеке куәлік жеке басты растауға жарамайды — физикалық құжаттың фотосы керек.",
        ],
        screenId: SCREEN_VISUAL_IDS.EGOV_BACKUP,
        tags: ["Тек резиденттерге", "eGov Mobile", "ВНЖ"],
      },
    ],
    cisGuides: [
      {
        id: "ru",
        code: "RU",
        name: "Ресей",
        shortStatus: "Тексеріс жұмыс істейді; $25 жарна — шетелдік картамен",
        acceptedIds: [
          "РФ ішкі паспорты (негізгі бет + тіркеу беті, мөрі анық болса)",
          "РФ шетелдік паспорты (мекенжайы бар бөлек құжат қажет)",
          "РФ жүргізуші куәлігі немесе ықтиярхат (ВНЖ)",
        ],
        workingProofOfAddress: [
          "Т-Банк, Альфа-Банк, Райффайзен немесе Сберден аты-жөні, мекенжайы және мөрі бар (60–90 күннен ескі емес) RU немесе EN тіліндегі PDF-үзінді.",
          "Өз атыңызға жазылған коммуналдық түбіртек немесе үйдегі интернет шоты.",
          "РФ паспортының тіркеу беті — мөрі анық болса өтеді, бірақ банк үзіндісінде бас тарту сирек.",
        ],
        paymentAndPayoutNote:
          "$25 жарнаны профиль елін өзгертпей-ақ шетелдік картамен (мысалы, ҚР немесе Қырғызстан) төлеуге болады — егер профиль РФ құжаттарыңыз бойынша толтырылса. Ресейлік аккаунттар үшін Google Play Billing арқылы монетизация шектеулі күйінде қалып отыр.",
        phoneNote:
          "+7 нөмірлеріне SMS үзілістермен келеді. Басқа операторды, дауыстық қоңырауды байқап көріңіз немесе алдымен жеке бас пен Android құрылғысын растап алыңыз.",
        pitfalls: [
          "Құжаттарыңыз ресейлік болса, профильде бөтен елді (мысалы, Түркияны) таңдамаңыз: кейін профиль елін өзгерте алмайсыз, жаңа аккаунт ашуға тура келеді.",
          "Payments Profile пен үзіндідегі мекенжай тілі бірдей болуы керек — екеуі де кириллицада немесе екеуі де латынша.",
        ],
      },
      {
        id: "by",
        code: "BY",
        name: "Беларусь",
        shortStatus: "Сұраныс бойынша мекенжайы бар үзінді қажет",
        acceptedIds: [
          "РБ азаматының паспорты",
          "РБ азаматының ID-картасы",
          "Жүргізуші куәлігі немесе ықтиярхат (ВНЖ)",
        ],
        workingProofOfAddress: [
          "Приорбанктен PDF-үзінді — қолдау қызметі немесе Telegram-бот арқылы тапсырыс беріп, тіркеу мекенжайын қосуды сұраңыз.",
          "Альфа-Банктен (РБ) орыс тіліндегі аты-жөні мен мекенжайы бар 90 күндік үзінді.",
          "РБ кез келген банкінің бөлімшесінен мөрі мен мекенжайы бар қағаз үзінді.",
        ],
        paymentAndPayoutNote:
          "$25 төлеу үшін шетелде өтетін банк картасы қажет. Үзінді орыс тілінде болса, Google профилін де кириллицамен толтырыңыз.",
        phoneNote: "Нөмірді бос орындар мен жақшаларсыз +375... форматында енгізіңіз.",
        pitfalls: [
          "Беларусь паспортының тіркеу бетін жиі қайтарады — аты-жөні мен мекенжайды бір анық кадрға түсіру қиын. Бірден банк үзіндісін алған оңай.",
          "Әдепкі бойынша РБ банктері үзіндіні мекенжайсыз жасайды — менеджерден мекенжай жолын қосуды міндетті түрде сұраңыз.",
        ],
      },
      {
        id: "uz",
        code: "UZ",
        name: "Өзбекстан",
        shortStatus: "ID-картада мекенжай жоқ — үзінді көшірме қажет",
        acceptedIds: [
          "Шетелдік паспорт немесе биометриялық паспорт",
          "ID-карта (картада мекенжай жоқ)",
          "Жүргізуші куәлігі",
        ],
        workingProofOfAddress: [
          "Банк бөлімшесінен (Kapitalbank, TBC, Ipak Yo'li, Orient Finans және т.б.) ағылшын немесе орыс тіліндегі мекенжайы мен мөрі бар үзінді.",
          "Соңғы 90 күн ішіндегі өз атыңызға жазылған интернет немесе коммуналдық шот.",
          "e-ijara-дан алынған аты-жөні мен мекенжайы бар жалдау шарты — кейде қолдау қызметіне түсіндіру қажет болады.",
        ],
        paymentAndPayoutNote:
          "$25 жарна онлайн-төлемдері қосылған жергілікті банктердің Visa/Mastercard карталарымен өтеді. Заңды тұлғалар үшін тегін D-U-N-S Интерфакс-Қазақстан арқылы рәсімделеді (ол бүкіл Орталық Азияны жүргізеді).",
        phoneNote: "+998... форматы. SMS келмесе, қоңырауды немесе басқа операторды таңдаңыз.",
        pitfalls: [
          "Жаңа ID-картада мекенжай жоқ — бірден банк үзіндісін дайындаңыз.",
          "my.gov.uz-дан алынған скриншоттарды жүктемеңіз — түпнұсқа PDF немесе мөрі бар қағаз құжат керек.",
        ],
      },
      {
        id: "ge",
        code: "GE",
        name: "Грузия",
        shortStatus: "TBC/BoG үзіндісі; Play тікелей төлемдері жоқ",
        acceptedIds: [
          "Грузия паспорты немесе ID-картасы",
          "Грузия ықтиярхаты (Residence Card)",
          "Жүргізуші куәлігі",
        ],
        workingProofOfAddress: [
          "Bank of Georgia (BoG) немесе TBC Bank-тен ағылшынша мекенжайы бар үзінді — қосымшадан немесе бөлімшеден мөрмен.",
          "Өз атыңызға жазылған коммуналдық шот (Telmico, Tbilisi Energy, Magti).",
        ],
        paymentAndPayoutNote:
          "Маңызды: Google Play Merchant ақылы қосымшалар мен сатып алулар үшін төлемдерді Грузия шоттарына аудармайды. Тегін қосымшалар жариялап, AdMob қосуға болады, бірақ Play Billing тікелей төлемдері жоқ.",
        phoneNote: "+995... форматы, SMS әдетте үзіліссіз келеді.",
        pitfalls: [
          "Мөрсіз қарапайым жалдау шартын жиі қайтарады — BoG немесе TBC ағылшынша үзіндісі сенімдірек өтеді.",
          "Грузияда ықтиярхатсыз тұрсаңыз, Payments Profile-да құжаттарын нақты растай алатын елді таңдаңыз.",
        ],
      },
      {
        id: "am",
        code: "AM",
        name: "Армения",
        shortStatus: "Ағылшын тіліндегі мекенжайы бар банк үзіндісі",
        acceptedIds: [
          "Армения паспорты немесе ID-картасы",
          "Ықтиярхат картасы (Residence Card)",
          "Жүргізуші куәлігі",
        ],
        workingProofOfAddress: [
          "Ameriabank, Ardshinbank, Inecobank, Evocabank немесе IDBank-тен ағылшынша мекенжайы бар үзінді (PDF немесе мөрлі қағаз).",
          "Өз атыңызға жазылған коммуналдық немесе интернет шоты (Ucom, Team Telecom, Viva).",
        ],
        paymentAndPayoutNote:
          "Армения банктерінің карталары $25 жарнаны еш кедергісіз төлейді. ЖШҚ (ООО/LLC) үшін тегін D-U-N-S-ты да D&B аймақтық кеңсесі (Интерфакс-Қазақстан) береді.",
        phoneNote: "+374... форматы, SMS тұрақты келеді.",
        pitfalls: [
          "Үзінді мен Google Payments Profile-дағы көше, үй, пәтер және индекстің символға дейін сәйкес келуін тексеріңіз.",
        ],
      },
    ],
    preflightChecklist: [
      {
        id: "match-exact",
        title: "Профильдегі аты-жөні мен мекенжай құжатпен әріппе-әріп сәйкес келеді",
        detail:
          "Тексеру терезесінде қарындашты басып, тілін (латыншаға латынша не кириллицаға кириллица), үй, пәтер мен индексті тексеріңіз.",
        critical: true,
      },
      {
        id: "fresh-90",
        title: "Құжаттың берілгеніне 60–90 күннен аспаған",
        detail:
          "Анықтамада 90 күн мерзім көрсетілгенімен, кей формалар 60 күн сұрайды. Ең жаңа үзіндіні алыңыз.",
        critical: true,
      },
      {
        id: "no-edits",
        title: "Файл ешқашан редакторларда ашылмаған",
        detail:
          "Photoshop, Canva, PDF-ке мекенжай қосу және метадеректерді тазалаусыз — жалған құжат үшін біржола бұғаттайды.",
        critical: true,
      },
      {
        id: "four-corners",
        title: "Түрлі-түсті скан немесе фото, барлық 4 бұрышы жылтыраусыз көрінеді",
        detail:
          "Жеке басты тексеру үшін eGov Digital ID емес, физикалық паспорт немесе жеке куәлікті (екі жағынан) түсіріңіз.",
        critical: true,
      },
      {
        id: "not-screenshot",
        title: "Скриншот емес, ресми PDF немесе скан",
        detail: "eGov, Kaspi немесе банк қосымшасының скриншоттарын бот барлық жағдайда дерлік қайтарады.",
        critical: false,
      },
      {
        id: "own-name",
        title: "Құжат дәл сіздің атыңызға жазылған",
        detail: "Мекенжай бірдей болса да, ата-ана, жұбайы немесе пәтер иесінің атына жазылған түбіртектерді қабылдамайды.",
        critical: false,
      },
    ],
    rejectionCases: [
      {
        id: "address-mismatch",
        codeLabel: "Address does not match",
        symptom: "«Сіз енгізген мекенжай құжатта көрсетілген мекенжаймен сәйкес келмейді»",
        realCause:
          "Тілдері әртүрлі (профиль латынша, анықтама кириллицада), қысқартулары бөлек («Абай даңғ. 10 пәт 5» және «Abay ave, 10-5») немесе профильде ескі мекенжай тұр.",
        fixSteps: [
          "Тексеру терезесінде «Аты-жөні және үй мекенжайы» өрісінің жанындағы қарындашты басыңыз.",
          "Аты-жөніңіз бен мекенжайыңызды анықтамада қалай басылған болса, дәл солай қайта жазыңыз.",
          "Профильді сақтап, содан кейін ғана файлды қайта жүктеңіз.",
        ],
      },
      {
        id: "unsupported-doc",
        codeLabel: "Wrong document type",
        symptom: "«Қолдау көрсетілмейтін құжат түрі» немесе «Талаптарға сәйкес келмейді»",
        realCause:
          "Үзінді көшірме орнына шоттың бар екені туралы анықтама, қосымша скриншоты, аты-жөні жоқ түбіртек немесе мөр мен логотипі жоқ парақ жіберілген.",
        fixSteps: [
          "Сол файлды екінші рет жібермеңіз — мүмкіндікті босқа жоғалтасыз.",
          "Halyk бөлімшесінен мекенжайы бар шот үзіндісін, БЦК/Freedom-нан мекенжайы бар онлайн-анықтаманы, сақтандыру полисін (ВМС емес) немесе өз атыңызға жазылған интернет шотын алыңыз.",
        ],
      },
      {
        id: "deadlock",
        codeLabel: "Verification Deadlock",
        symptom: "Жүктеу батырмасы жоғалды, аккаунт шектелді, жаңа тикеттерді бот жабады",
        realCause: "Автоматты мүмкіндіктер таусылды (әдетте қатарынан 2–3 бас тартудан кейін).",
        fixSteps: [
          "Жаңа тикет ашпаңыз — бот оны автоматты түрде жауып тастайды.",
          "Google Play Support-тан келген соңғы бас тарту хатын тауып, дәл сол тізбекте «Жауап беру» (Reply) батырмасын басыңыз.",
          "Мекенжайы бар жақсы үзіндіні тіркеп, мүмкіндіктерді қалпына келтіруді сұраңыз (хат үлгісі — төменде).",
          "5 жұмыс күнінен артық жауап болмаса, Google Play Developer Community-де Case ID нөмірімен (жеке деректерсіз) тақырып ашыңыз — Product Experts тикетті мамандарға жеткізеді.",
        ],
      },
      {
        id: "sms-fail",
        codeLabel: "Phone verification failed",
        symptom: "Қазақстан немесе ТМД телефон нөміріне SMS-код келмейді",
        realCause:
          "Оператор халықаралық SMS-терді бұғаттайды немесе сіз нөмірді міндетті қадамдардан бұрын растауға тырысып жатырсыз.",
        fixSteps: [
          "Алдымен жеке басты және Android құрылғысын (жеке тұлғалар үшін) немесе сайтты (компаниялар үшін) растауды аяқтаңыз — телефон олардан кейін жүреді.",
          "Нөмірді бос орындар мен дефистерсіз +77XXXXXXXXX форматында енгізіңіз.",
          "Қазақстанда кодтар ең тұрақты түрде Activ пен Kcell нөмірлеріне келеді. Beeline/Tele2/Altel-ге келмесе — қоңырауды таңдаңыз немесе уақытша басқа оператордың SIM картасын көрсетіңіз.",
        ],
      },
    ],
    sourceReferences: [
      {
        title: "Google Play Help: Қазақстан үшін қандай құжаттар жарайды",
        url: "https://support.google.com/googleplay/android-developer/answer/15633622?co=GENIE.CountryCode%3DKZ&hl=ru",
        note: "Google ресми анықтамасы (елді төменде ауыстыруға болады)",
      },
      {
        title: "Google Play Help: әзірлеушінің жеке басын растау",
        url: "https://support.google.com/googleplay/android-developer/answer/10841920?hl=en",
        note: "Жеке аккаунт, ұйым, D-U-N-S, телефон және құрылғы",
      },
      {
        title: "Freedom Bank: тіркеу мекенжайы бар анықтаманы қалай алуға болады",
        url: "https://support.bankffin.kz/ru/fiz-litsam/po-kartam/kak-poluchit-vypisku-po-karte",
        note: "13.10.2026 жаңартылған",
      },
      {
        title: "Android Developers: Android Developer Verification (2026–2027)",
        url: "https://developer.android.com/developer-verification/guides",
        note: "Google Play-ден тыс APK файлдары үшін әзірлеушілерді тексеру",
      },
      {
        title: "Threads: Қазақстан әзірлеушілерінің бастапқы талқылауы",
        url: "https://www.threads.com/@madamcaramba/post/Dgt0hnuFRuc",
        note: "Бұл нұсқаулық неден басталды",
      },
    ],
    faqItems: [
      {
        id: "kz-proof-of-address",
        question: "Қазақстанда Google Play-де мекенжайды немен растауға болады?",
        answer:
          "Ең жақсы өтетін жаңа құжаттар (60–90 күнге дейін): Halyk Bank бөлімшесінен ағылшынша мекенжайы мен мөрі бар үзінді (~1 000 ₸), БЦК (депозит бойынша) немесе Freedom SuperApp-тан мекенжайы бар онлайн PDF (0 ₸), мекенжайы бар сақтандыру полисі (ОГПО, ДМС, тұрғын үй — ВМС емес) немесе өз атыңызға жазылған интернет/коммуналдық шот.",
        relatedHref: "/#methods-list",
        relatedLabel: "Қазақстан үшін барлық 8 тәсіл",
      },
      {
        id: "kaspi-passport-rejected",
        question: "ҚР паспортын, РВП-ны және Kaspi үзіндісін неге қабылдамайды?",
        answer:
          "ҚР паспорты мен жеке куәлігінде мекенжай жоқ, РВП мекенжайға жарамайды (ВНЖ керек), ал Kaspi-де қосымшада да, бөлімшеде де мекенжай қоспайды. Halyk бөлімшесінен үзінді немесе БЦК (депозит бойынша) / Freedom SuperApp-тан мекенжайы бар онлайн-анықтама алыңыз.",
        relatedHref: "/#residency-fork",
        relatedLabel: "Резиденттер мен резидент еместер үшін не жұмыс істейді",
      },
      {
        id: "bypass-12-testers-duns",
        question: "14 күнге 12 тестілеуші ережесін қалай айналып өтуге болады?",
        answer:
          "Заңды жол біреу — жеке аккаунттың орнына ұйым аккаунты (Қазақстанда ЖШС немесе ТМД-да ООО). ЖШС үшін тегін D-U-N-S (0 ₸, 30 күнге дейін) нөмірін Интерфакс-Қазақстан береді. Компания тексерілген соң жабық тестілеу қажет емес.",
        relatedHref: "/duns/",
        relatedLabel: "ЖШС және D-U-N-S нұсқаулығы",
      },
      {
        id: "address-mismatch-pencil",
        question: "«Мекенжай сәйкес келмейді» қатесі шықса не істеу керек?",
        answer:
          "Профильді түзетпей файлды қайта жібермеңіз. Тексеру терезесінде «Аты-жөні және үй мекенжайы» жанындағы қарындашты басып, аты-жөніңіз бен мекенжайыңызды анықтамадағыдай әріппе-әріп (сол тілде) көшіріп жазыңыз, сақтаңыз да қайта жүктеңіз.",
        relatedHref: "/#checker",
        relatedLabel: "Браузерде мекенжайды салыстыру",
      },
      {
        id: "deadlock-sms-kz",
        question: "Deadlock болса және ҚР-да SMS келмесе не істеу керек?",
        answer:
          "2–3 бас тартудан кейін жүктеу батырмасы жоғалса, жаңа тикет ашпаңыз — оны бот жабады. Google Play Support-тан келген соңғы хатқа жақсы үзіндіні тіркеп, мүмкіндіктерді қалпына келтіруді сұрап жауап (Reply) жазыңыз. Қазақстанда SMS ең жақсы Activ пен Kcell нөмірлеріне +77XXXXXXXXX форматында келеді.",
        relatedHref: "/rejections/",
        relatedLabel: "Бас тартулар және хат үлгісі",
      },
      {
        id: "cis-countries-verification",
        question: "Ресей, Беларусь, Өзбекстан, Грузия және Арменияда тексерістен қалай өтеді?",
        answer:
          "Өзбекстан мен Арменияда мекенжайы және мөрі бар банк үзінділері немесе коммуналдық шоттар жарайды. Грузияда (TBC, BoG) тексеріс өтеді, бірақ Google Play ол жаққа тікелей төлем аудармайды. РФ мен РБ әзірлеушілері төлем шектеулеріне байланысты көбіне Қазақстан/Арменияда ВНЖ немесе компания ашады.",
        relatedHref: "/cis/",
        relatedLabel: "5 ТМД елі бойынша кесте",
      },
      {
        id: "android-verification-2026",
        question: "APK-ны Play-ден тыс таратса, 2026–2027 жылдары Google тексерісі керек пе?",
        answer:
          "Иә: 2026 жылдың қыркүйегінен бастап қолтаңба тексерісі 4 елде (Бразилия, Индонезия, Сингапур, Таиланд), ал 2027 жылы бүкіл әлемде іске қосылады. Егер Play Console аккаунтыңыз бұрыннан расталған болса, базалық тексеріс автоматты түрде есептеледі.",
        relatedHref: "/#android-2026",
        relatedLabel: "Android Verification кестесі",
      },
    ],
    changelogEntries: [
      {
        id: "2026-12-11-residency-fork-bcc",
        dateIso: "2026-12-11",
        dateLabel: "11 желтоқсан 2026",
        title: "ҚР резиденттері мен резидент еместер + БЦК депозит анықтамасы",
        summary:
          "БЦК-дағы (bcc.kz — тек депозиттік шот үшін) ағылшынша мекенжайы бар онлайн-анықтама мен нақты экрандар қосылды, ҚР резиденттері мен резидент еместерге арналған нұсқалар бөлінді, Kaspi, РВП, ЖМС (ВМС) полисі және МСАК (ПМСП) анықтамалары бойынша шектеулер нақтыланды.",
        affectedPath: "/#residency-fork",
      },
      {
        id: "2026-12-10-aeo-subpages",
        dateIso: "2026-12-10",
        dateLabel: "10 желтоқсан 2026",
        title: "ТМД, D-U-N-S, бас тартулар, FAQ үшін бөлек беттер + RSS және llms.txt",
        summary:
          "ТМД, D-U-N-S, бас тартулар талдауы, FAQ және өзгерістер журналы жеке мекенжайларға шығарылды, /rss.xml таспасы мен /llms.txt дайджесті қосылды.",
        affectedPath: "/faq/",
      },
      {
        id: "2026-12-06-kz-banks-recheck",
        dateIso: "2026-12-06",
        dateLabel: "6 желтоқсан 2026",
        title: "60–90 күн мерзімі, Halyk үзіндісі (~1 000 ₸) және Kaspi бөлімшесі нақтыланды",
        summary:
          "Өзекті шарттар тексерілді: Halyk бөлімшесінде мекенжайы мен мөрі бар ағылшынша үзіндіні ~1 000 ₸-ге береді, Kaspi қосымшасында мекенжай бұрынғыдай жоқ — бөлімше қажет. Кей формалар үшін 60 күн туралы белгі қосылды.",
        affectedPath: "/",
      },
      {
        id: "2026-12-03-duns-cis",
        dateIso: "2026-12-03",
        dateLabel: "3 желтоқсан 2026",
        title: "Интерфакс-Қазақстан арқылы тегін D-U-N-S және 5 ТМД елі қосылды",
        summary:
          "ЖШС-ның 12 тестілеушісіз тегін (30 күнге дейін) D-U-N-S алу жолы талданды, Грузиядағы төлем шектеулері мен РФ, РБ, Өзбекстан, Армениядағы жұмыс істейтін банктер сипатталды.",
        affectedPath: "/duns/",
      },
      {
        id: "2026-12-01-initial-edition",
        dateIso: "2026-12-01",
        dateLabel: "1 желтоқсан 2026",
        title: "verify.drugoi.dev іске қосылуы және браузердегі мекенжай салыстыру құралы",
        summary:
          "Қазақстанда мекенжайды растаудың 7 тәсілі, Google Payments Profile-мен жергілікті салыстыру, Deadlock кезіндегі хат үлгісі және Android Verification 2026–2027 кестесі жиналды.",
        affectedPath: "/rejections/",
      },
    ],
  },
};
