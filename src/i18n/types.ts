import type { ScreenVisualId } from "../config/screenshots";
import type {
  ChangelogEntry,
  ChecklistItem,
  CisCountryGuide,
  FaqItem,
  RejectionCase,
  ResidencyForkGroup,
  SourceReference,
  VerificationMethod,
} from "../data/verification";
import type { RouteId } from "./config";

export interface LocalizedRouteCopy {
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
}

export interface LocalizedScreenVisualCopy {
  readonly title: string;
  readonly alt: string;
  readonly caption: string;
}

export interface AddressCheckerScriptMessages {
  readonly emptyPrompt: string;
  readonly differentScriptsWarning: string;
  readonly bothLatinPositive: string;
  readonly namesMatchPositive: string;
  readonly namesMismatchTemplate: string;
  readonly numbersMismatchTemplate: string;
  readonly numbersMatchPositive: string;
  readonly addressMatchRatioPositiveTemplate: string;
  readonly addressLowRatioWarningTemplate: string;
  readonly headlineSuccess: string;
  readonly headlineWarningsTemplate: string;
  readonly headlineIncomplete: string;
  readonly sampleGood: {
    readonly profileName: string;
    readonly docName: string;
    readonly profileAddress: string;
    readonly docAddress: string;
  };
  readonly sampleBad: {
    readonly profileName: string;
    readonly docName: string;
    readonly profileAddress: string;
    readonly docAddress: string;
  };
}

export interface OrgCompareRow {
  readonly criterion: string;
  readonly personal: string;
  readonly organization: string;
  readonly personalTone?: "danger" | "default" | "muted";
  readonly organizationTone?: "success" | "default" | "muted";
}

export interface LocaleBundle {
  readonly site: {
    readonly title: string;
    readonly description: string;
    readonly updatedLabel: string;
    readonly updatedDateLabel: string;
    readonly ogImageAlt: string;
    readonly rssTitle: string;
  };
  readonly routes: Readonly<Record<RouteId, LocalizedRouteCopy>>;
  readonly layout: {
    readonly skipToContent: string;
    readonly mainNavAriaLabel: string;
    readonly mobileNavAriaLabel: string;
    readonly languageSwitcherAriaLabel: string;
    readonly supportButtonLabel: string;
    readonly breadcrumbHomeSchemaName: string;
    readonly nav: {
      readonly methods: string;
      readonly checker: string;
      readonly rejections: string;
      readonly cis: string;
      readonly organizations: string;
      readonly faq: string;
    };
    readonly footer: {
      readonly descriptionPrefix: string;
      readonly descriptionSuffix: string;
      readonly suggestEditLabel: string;
      readonly faqLabel: string;
      readonly changelogLabel: string;
      readonly pagesNavAriaLabel: string;
      readonly pagesLabel: string;
      readonly updatedPrefix: string;
      readonly note: string;
    };
  };
  readonly topicShell: {
    readonly breadcrumbAriaLabel: string;
    readonly breadcrumbHomeLabel: string;
    readonly updatedPrefix: string;
  };
  readonly methodCard: {
    readonly stepsHeading: string;
    readonly scriptTipHeading: string;
    readonly copyLabel: string;
    readonly copiedLabel: string;
    readonly copyFallbackLabel: string;
    readonly caveatsHeading: string;
  };
  readonly screenVisual: {
    readonly openOriginalLabel: string;
    readonly schemaBadgeLabel: string;
    readonly openFullTitle: string;
    readonly sourcePrefix: string;
    readonly insuranceMock: {
      readonly pageBadge: string;
      readonly addressHint: string;
      readonly dateHint: string;
      readonly noEditBadge: string;
    };
    readonly items: Readonly<Record<ScreenVisualId, LocalizedScreenVisualCopy>>;
  };
  readonly addressChecker: {
    readonly title: string;
    readonly localBadge: string;
    readonly introPrefix: string;
    readonly introHighlight: string;
    readonly introSuffix: string;
    readonly profileNameLabel: string;
    readonly docNameLabel: string;
    readonly profileAddressLabel: string;
    readonly docAddressLabel: string;
    readonly profileNamePlaceholder: string;
    readonly docNamePlaceholder: string;
    readonly profileAddressPlaceholder: string;
    readonly docAddressPlaceholder: string;
    readonly sampleGoodLabel: string;
    readonly sampleBadLabel: string;
    readonly clearLabel: string;
    readonly checklistTitle: string;
    readonly checklistLead: string;
    readonly scriptMessages: AddressCheckerScriptMessages;
  };
  readonly cisTabs: {
    readonly tablistAriaLabel: string;
    readonly docsHeading: string;
    readonly smsHeading: string;
    readonly phoneLabel: string;
  };
  readonly donation: {
    readonly sectionAriaLabel: string;
    readonly heading: string;
    readonly body: string;
    readonly telegramPrefix: string;
    readonly telegramLinkPrefix: string;
    readonly orText: string;
    readonly githubLinkText: string;
    readonly ctaSuffix: string;
  };
  readonly home: {
    readonly h1: string;
    readonly updatedPrefix: string;
    readonly lead: string;
    readonly quickNavAriaLabel: string;
    readonly quickCards: {
      readonly methodsTitle: string;
      readonly methodsBody: string;
      readonly checkerTitle: string;
      readonly checkerBody: string;
      readonly rejectionsTitle: string;
      readonly rejectionsBody: string;
      readonly cisTitle: string;
      readonly cisBody: string;
    };
    readonly compare: {
      readonly heading: string;
      readonly hint: string;
      readonly colMethod: string;
      readonly colFormat: string;
      readonly colPrice: string;
      readonly colChance: string;
    };
    readonly methodsSection: {
      readonly heading: string;
      readonly lead: string;
      readonly worksLabel: string;
      readonly doesNotWorkLabel: string;
      readonly warningTitle: string;
      readonly warningBody: string;
      readonly filterAriaLabel: string;
      readonly filterAll: string;
      readonly filterHigh: string;
      readonly filterOnline: string;
      readonly filterBranch: string;
      readonly expandAll: string;
      readonly collapseAll: string;
    };
    readonly checkerSection: {
      readonly heading: string;
      readonly lead: string;
    };
    readonly rejectionsSection: {
      readonly heading: string;
      readonly moreLink: string;
      readonly lead: string;
      readonly causeLabel: string;
      readonly appealHeading: string;
      readonly appealLeadPrefix: string;
      readonly appealLeadHighlight: string;
      readonly appealLeadSuffix: string;
      readonly copyTemplateLabel: string;
      readonly copiedLabel: string;
      readonly copyFallbackLabel: string;
    };
    readonly cisSection: {
      readonly heading: string;
      readonly moreLink: string;
      readonly lead: string;
    };
    readonly orgSection: {
      readonly heading: string;
      readonly moreLink: string;
      readonly lead: string;
      readonly colCriterion: string;
      readonly colPersonal: string;
      readonly colOrganization: string;
      readonly rows: readonly OrgCompareRow[];
      readonly stepsHeading: string;
      readonly step1Prefix: string;
      readonly step1Suffix: string;
      readonly step2Prefix: string;
      readonly step2Highlight: string;
      readonly step2Suffix: string;
      readonly step3: string;
      readonly step4: string;
    };
    readonly androidSection: {
      readonly heading: string;
      readonly lead: string;
      readonly cards: readonly {
        readonly title: string;
        readonly date: string;
        readonly body: string;
      }[];
    };
    readonly faqSection: {
      readonly heading: string;
      readonly moreLink: string;
    };
  };
  readonly pages: {
    readonly cis: {
      readonly breadcrumbLabel: string;
      readonly h1: string;
      readonly lead: string;
      readonly tableHeading: string;
      readonly colCode: string;
      readonly colCountry: string;
      readonly colStatus: string;
      readonly colProof: string;
      readonly countryHeadingSuffix: string;
      readonly docsHeading: string;
      readonly pitfallsHeading: string;
      readonly phoneLabel: string;
      readonly nextHeading: string;
      readonly nextIntroPrefix: string;
      readonly nextIntroLinkText: string;
      readonly nextIntroSuffix: string;
      readonly ctaMethods: string;
      readonly ctaDuns: string;
      readonly ctaRejections: string;
      readonly ctaFaq: string;
    };
    readonly duns: {
      readonly breadcrumbLabel: string;
      readonly h1: string;
      readonly lead: string;
      readonly compareHeading: string;
      readonly colCriterion: string;
      readonly colPersonal: string;
      readonly colOrganization: string;
      readonly rows: readonly OrgCompareRow[];
      readonly howToHeading: string;
      readonly howToIntroPrefix: string;
      readonly howToIntroLinkText: string;
      readonly howToIntroSuffix: string;
      readonly steps: {
        readonly step1Bold: string;
        readonly step1Middle: string;
        readonly step1Suffix: string;
        readonly step2Bold: string;
        readonly step2Suffix: string;
        readonly step3Bold: string;
        readonly step3Suffix: string;
        readonly step4Bold: string;
        readonly step4Suffix: string;
      };
      readonly mistakesHeading: string;
      readonly mistakes: readonly {
        readonly title: string;
        readonly body: string;
      }[];
      readonly ctaPersonal: string;
      readonly ctaCis: string;
      readonly ctaRejections: string;
    };
    readonly rejections: {
      readonly breadcrumbLabel: string;
      readonly h1: string;
      readonly lead: string;
      readonly breakdownTag: string;
      readonly causeLabel: string;
      readonly stepsHeading: string;
      readonly appealHeading: string;
      readonly appealIntroPart1: string;
      readonly appealIntroPart2: string;
      readonly appealIntroPart3: string;
      readonly appealIntroLinkText: string;
      readonly appealIntroPart4: string;
      readonly appealIntroPart5: string;
      readonly appealCardTitle: string;
      readonly copyLabel: string;
      readonly copiedLabel: string;
      readonly copyFallbackLabel: string;
      readonly ctaChecker: string;
      readonly ctaMethods: string;
      readonly ctaFaq: string;
    };
    readonly faq: {
      readonly breadcrumbLabel: string;
      readonly h1: string;
      readonly lead: string;
      readonly ctaHome: string;
      readonly ctaChangelog: string;
    };
    readonly changelog: {
      readonly breadcrumbLabel: string;
      readonly h1: string;
      readonly lead: string;
      readonly latestHeading: string;
      readonly goToSection: string;
      readonly subscribeHeading: string;
      readonly subscribePart1: string;
      readonly subscribePart2: string;
      readonly subscribeAnd: string;
      readonly subscribeSuffix: string;
      readonly ctaHome: string;
      readonly ctaFaq: string;
    };
    readonly notFound: {
      readonly title: string;
      readonly description: string;
      readonly heading: string;
      readonly body: string;
      readonly backHome: string;
      readonly otherLocaleLabel: string;
    };
  };
  readonly llms: {
    readonly intro: string;
    readonly keyPagesHeading: string;
    readonly keyPages: {
      readonly homeLabel: string;
      readonly homeDesc: string;
      readonly cisLabel: string;
      readonly cisDesc: string;
      readonly dunsLabel: string;
      readonly dunsDesc: string;
      readonly rejectionsLabel: string;
      readonly rejectionsDesc: string;
      readonly faqLabel: string;
      readonly faqDesc: string;
      readonly changelogLabel: string;
      readonly changelogDesc: string;
    };
    readonly resourcesHeading: string;
    readonly fullDigestLabel: string;
    readonly rssLabel: string;
    readonly sitemapLabel: string;
    readonly otherLanguagesHeading: string;
    readonly policyHeading: string;
    readonly policyAuthor: string;
    readonly policyDocuments: string;
    readonly policyPrivacy: string;
    readonly policyCitation: string;
    readonly fullSections: {
      readonly residencyHeading: string;
      readonly worksLabel: string;
      readonly doesNotWorkLabel: string;
      readonly methodsHeading: string;
      readonly googleCategoryLabel: string;
      readonly costLabel: string;
      readonly timeLabel: string;
      readonly channelLabel: string;
      readonly reliabilityLabel: string;
      readonly summaryLabel: string;
      readonly stepsLabel: string;
      readonly caveatsLabel: string;
      readonly cisHeading: string;
      readonly payoutLabel: string;
      readonly idDocsLabel: string;
      readonly poaDocsLabel: string;
      readonly phoneLabel: string;
      readonly pitfallsLabel: string;
      readonly rejectionsHeading: string;
      readonly causeLabel: string;
      readonly fixLabel: string;
      readonly faqHeading: string;
      readonly changelogHeading: string;
      readonly sourcesHeading: string;
    };
  };
  readonly data: {
    readonly residencyFork: readonly ResidencyForkGroup[];
    readonly methods: readonly VerificationMethod[];
    readonly cisGuides: readonly CisCountryGuide[];
    readonly preflightChecklist: readonly ChecklistItem[];
    readonly rejectionCases: readonly RejectionCase[];
    readonly sourceReferences: readonly SourceReference[];
    readonly faqItems: readonly FaqItem[];
    readonly changelogEntries: readonly ChangelogEntry[];
  };
}
