export const COPY = {
  app: {
    title: 'TRY',
    subtitle: 'Virtual Try-On Prototype',
    skipToContent: 'Skip to main content',
    backAriaLabel: 'Go back',
    bagAriaLabel: 'Shopping bag',
    milestoneTag: 'M1 Scaffold',
  },
  disclosure: {
    persistentLine: 'Independent educational concept. Not an official AJIO product.',
    aboutButton: 'About & demo controls',
    aboutTitle: 'About TRY Prototype',
    closeButton: 'Close',
    simulatedNotice:
      'All try-on visuals are pre-prepared static assets. No real AI inference runs and no personal photos are collected or uploaded.',
    demoPriceNote:
      'Product details, ratings, and pricing shown here are static demonstration values.',
    hypothesisHeading: 'Unvalidated product hypothesis',
    hypothesisBody:
      'Personalised garment visualisation may improve purchase confidence. This interactive prototype does not measure, validate, or prove this hypothesis.',
    demoControlsHeading: 'Demo controls',
    simulateFailureToggle: 'Simulate failure on next try-on',
    simulateFailureHelp:
      'Triggers the simulated failure state on the next run; resets automatically after one failure.',
    resetDemoButton: 'Reset demo',
    resetDemoDone: 'Demo state reset.',
  },
  screens: {
    listing: {
      topBarTitle: "Men's Shirts",
      heading: "Men's Shirts",
      placeholderNote:
        'M1 scaffold placeholder for Product Listing. Full catalogue grid and demo cards will be implemented in M2.',
      demoProductLinkLabel: 'Open demo product (BUDA JEANS CO)',
    },
    product: {
      topBarTitle: 'Product Details',
      heading: 'Product Details',
      placeholderNote:
        'M1 scaffold placeholder for Product Details Page. Gallery, TRY ON ME FAB, pricing, colour/size selection, and sticky bag bar will be implemented in M2.',
      tryOnCta: 'TRY ON ME',
      bagCta: 'View bag',
    },
    photoSelect: {
      topBarTitle: 'Try It On',
      heading: 'Try it on yourself',
      simulatedBanner:
        'This is a simulated prototype. No real AI is used and no photo is collected.',
      consentLabel:
        'I understand a visual try-on does not guarantee how the garment will fit in real life.',
      placeholderNote:
        'M1 scaffold placeholder for Photo Selection. Photo guidelines, sample option, simulated upload sheet, and consent gating will be implemented in M3.',
      continueCta: 'Show sample try-on',
    },
    generating: {
      topBarTitle: 'Preparing Preview',
      heading: 'Preparing sample preview',
      subline: 'This is a simulated demo. No AI is running.',
      failureHeading: "We couldn't prepare the preview (simulated)",
      cancelCta: 'Cancel',
      placeholderNote:
        'M1 scaffold placeholder for Simulated Generation. Timed processing, cancellation, and failure recovery will be implemented in M3.',
    },
    result: {
      topBarTitle: 'Try-On Preview',
      heading: 'Simulated try-on result',
      simulatedBadge: 'Simulated result · Sample model',
      fitDisclaimer: 'Actual fit, fabric and colour may differ from this simulated image.',
      chooseAnotherCta: 'Choose another photo',
      continueSizeCta: 'Continue to size selection',
      placeholderNote:
        'M1 scaffold placeholder for Before/After Result. Interactive comparison slider will be implemented in M3.',
    },
    bag: {
      topBarTitle: 'Shopping Bag',
      heading: 'Shopping Bag',
      emptyHeading: 'Your bag is empty',
      emptyBody: 'No items have been added in this session yet.',
      continueShoppingCta: 'Continue shopping',
      prototypeFooterNote: 'Prototype only. No payment or order is processed.',
      placeholderNote:
        'M1 scaffold placeholder for Shopping Bag. Added item confirmation and details will be completed in M4.',
    },
    notFound: {
      topBarTitle: 'Page Not Found',
      heading: 'Screen not found',
      body: 'The requested product or screen does not exist in this prototype.',
      returnHomeCta: 'Back to listing',
    },
  },
  routes: {
    announcedPrefix: 'Navigated to',
  },
} as const;
