import { withEditorialQueryEvidence } from "./seoGeoEvidence.ts";
import type { SeoGeoInternalLink, SeoGeoPageDraft } from "./seoGeoTypes.ts";

const coreLinksEn = {
  digital: {
    href: "/en/digital-restaurant-menu",
    label: "Digital restaurant menu"
  },
  qr: {
    href: "/en/qr-code-restaurant-menu",
    label: "QR code restaurant menu"
  },
  pdf: { href: "/en/pdf-vs-digital-menu", label: "PDF vs digital menu" },
  pricing: {
    href: "/en/pricing-digital-restaurant-menu",
    label: "Vistaire pricing"
  },
  sampleMenu: { href: "/en/vistaire-menu", label: "View the sample menu" },
  meeting: { href: "/en/book-a-call", label: "Talk about your menu" }
} as const;

const defaultIncludedEn = [
  {
    title: "QR code",
    text: "A code in your colours. Guests scan it with their camera, without an app."
  },
  {
    title: "Mobile menu",
    text: "Your categories, dishes and prices, at the right size on every phone."
  },
  {
    title: "Dish pages",
    text: "A page for each dish, with its photo, description, price and options."
  },
  {
    title: "Photos taken on site",
    text: "Vistaire comes to photograph your dishes at the restaurant, as they are served."
  },
  {
    title: "Allergens",
    text: "The allergens you declare, shown on the page of each dish."
  },
  {
    title: "Up to 5 dishes in 3D",
    text: "Guests turn the dish around, then see it on their table if their phone allows it."
  }
] as const;

function links(...links: SeoGeoInternalLink[]): SeoGeoInternalLink[] {
  return links;
}

function faqEn(
  firstQuestion: string,
  firstAnswer: string,
  secondQuestion: string,
  secondAnswer: string
) {
  return [
    { question: firstQuestion, answer: firstAnswer },
    { question: secondQuestion, answer: secondAnswer },
    {
      question: "Does the guest need to install an app?",
      answer:
        "No. Vistaire opens in the mobile browser after a QR scan, so the guest can read the menu without installing an app."
    },
    {
      question: "Does Vistaire load 3D or AR immediately?",
      answer:
        "Model files may download in the background as guests browse. Guests choose when to open the 3D view or start AR."
    },
    {
      question: "Can the restaurant keep a printed menu?",
      answer:
        "Yes. Vistaire can complement a printed menu or become the main QR-scanned experience depending on the service style."
    }
  ];
}

const SEO_GEO_PAGE_DRAFTS_EN: SeoGeoPageDraft[] = [
  {
    locale: "en",
    slug: "qr-menu-without-pdf",
    path: "/en/qr-menu-without-pdf",
    type: "aeo",
    cluster: "QR menu without PDF",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.81,
    queries: [
      "QR menu without PDF",
      "restaurant QR code menu not PDF",
      "mobile QR menu for restaurants"
    ],
    metadataTitle: "QR menu without PDF for restaurants | Vistaire",
    metadataDescription:
      "A restaurant QR menu without a PDF: guests scan and read a menu made for their phone, with photos, prices, allergens and dishes in 3D.",
    h1: "QR menu without a PDF. It opens, guests choose.",
    eyebrow: "QR without PDF",
    directAnswer:
      "A QR menu without a PDF opens a real mobile menu instead of a file guests have to pinch and zoom. With Vistaire, they browse readable categories, open a dish, see its photo, price and allergens, and explore selected dishes in 3D. There is no app to install and no account to create.",
    context: {
      heading: "A PDF is made for the printer",
      body: [
        "On a phone, a full page becomes tiny. Guests zoom, drag, lose their place, then ask for a printed menu.",
        "A menu made for the phone follows the meal. A category, a dish, a photo, a price. The thumb does the rest."
      ],
      points: [
        "Text that reads without zooming",
        "A photo for the dishes that matter",
        "The same QR code when the menu changes"
      ]
    },
    productProof: {
      heading: "What guests see after the scan",
      body:
        "Your name, your categories, your dishes. They open a page, read the allergens, switch languages and explore selected dishes in 3D. It all happens in the browser.",
      points: [
        "Clear categories",
        "Dish pages",
        "Several languages"
      ]
    },
    comparison: {
      heading: "QR code to a PDF or to a digital menu?",
      basicLabel: "QR code to a PDF",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "Reading",
          basic: "A page to zoom and drag.",
          vistaire: "Text at the right size from the start."
        },
        {
          label: "Photos",
          basic: "Fixed in the layout.",
          vistaire: "Large, on each dish page."
        },
        {
          label: "Updates",
          basic: "A file to rebuild and publish again.",
          vistaire: "Change a price or a dish, keep the QR code."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Vistaire dish page opened from a QR menu without PDF"
    },
    faq: [
      {
        question: "Can a restaurant have a QR code menu without a PDF?",
        answer:
          "Yes. A QR code holds a web address. It can open a menu made for the phone instead of a file."
      },
      {
        question: "Do we reprint the QR code when the menu changes?",
        answer:
          "No. The address stays the same. Only the content of the menu changes."
      },
      {
        question: "Can you start from our current PDF?",
        answer:
          "Yes. Vistaire takes your dishes, prices and descriptions, then recomposes the menu for the phone."
      },
      {
        question: "Can we keep a PDF or printed menu?",
        answer:
          "Yes. Both can live side by side. Some guests prefer paper, and that is perfectly fine."
      },
      {
        question: "How much does a QR menu without a PDF cost?",
        answer:
          "With Vistaire, setup starts at $1,500 CAD and the subscription is $200 CAD a month, before taxes. Photos taken at your restaurant are included."
      }
    ],
    service: {
      name: "Vistaire QR menu without PDF",
      serviceType: "QR code menu without a PDF for restaurants",
      description:
        "Restaurant menu opened by QR code, made for the phone, with dish pages, photos, prices and allergens."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.qr, coreLinksEn.digital, coreLinksEn.pdf, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "digital-menu-without-app",
    path: "/en/digital-menu-without-app",
    type: "aeo",
    cluster: "Digital menu without app",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.79,
    queries: [
      "digital menu without app",
      "restaurant menu no app download",
      "browser based restaurant menu"
    ],
    metadataTitle: "Digital menu without app download | Vistaire",
    metadataDescription:
      "A restaurant digital menu without an app: one scan, and it opens in the browser with photos, prices, allergens and dishes in 3D.",
    h1: "Digital menu without an app. Scan, and it is open.",
    eyebrow: "No app download",
    directAnswer:
      "A digital menu without an app is a web page that guests open by scanning a QR code with their phone's camera. There is nothing to install and no account to create. With Vistaire, they find categories, dish pages, prices, allergens, several languages and selected dishes in 3D.",
    context: {
      heading: "Nobody installs an app to choose a dish",
      body: [
        "A seated guest is hungry. One download, one password or one permission too many, and the phone goes back on the table.",
        "The camera is enough. Point at the code, tap the link, and the menu is there."
      ],
      points: [
        "No app to install",
        "No account to create",
        "iPhone and Android"
      ]
    },
    productProof: {
      heading: "A web page with the care of a real menu",
      body:
        "Your colours, your photos, your words. The menu opens like a website, reads like a menu and travels as a simple link, even before the reservation.",
      points: [
        "Opens in the browser",
        "A link to share",
        "A page for each dish"
      ]
    },
    comparison: {
      heading: "App or browser menu?",
      basicLabel: "App",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "Access",
          basic: "A store, a download, sometimes an account.",
          vistaire: "One scan, then the menu."
        },
        {
          label: "One visit",
          basic: "Many steps for one meal.",
          vistaire: "Useful from the first visit."
        },
        {
          label: "Updates",
          basic: "Guests may need a new version.",
          vistaire: "Everyone sees the current menu."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Browser-based Vistaire menu opened without app download"
    },
    faq: [
      {
        question: "How do guests open a digital menu without an app?",
        answer:
          "They point the phone's camera at the QR code and tap the link that appears. The menu opens in the browser."
      },
      {
        question: "Does the menu work on iPhone and Android?",
        answer:
          "Yes, with a recent browser. Augmented reality then depends on the device."
      },
      {
        question: "Do guests need an account?",
        answer:
          "No. They read the menu without giving a name or an email address."
      },
      {
        question: "What if a guest has no phone?",
        answer:
          "Keep a few printed menus in the room, or let your team present the dishes. A digital menu does not replace the welcome."
      },
      {
        question: "Can we share the menu outside the restaurant?",
        answer:
          "Yes. The same link can go on your website, your Google profile or your social networks."
      }
    ],
    service: {
      name: "Vistaire no-app digital menu",
      serviceType: "Browser-based digital menu for restaurants",
      description:
        "Restaurant menu that opens in the phone's browser, without an app or an account, with dish pages and photos."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.digital, coreLinksEn.qr, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "replace-restaurant-pdf-menu",
    path: "/en/replace-restaurant-pdf-menu",
    type: "aeo",
    cluster: "Replace restaurant PDF menu",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.83,
    queries: [
      "replace restaurant PDF menu",
      "turn PDF menu into digital menu",
      "restaurant PDF menu replacement"
    ],
    metadataTitle: "Replace a restaurant PDF menu | Vistaire",
    metadataDescription:
      "Replace your restaurant's PDF menu with a digital menu: a QR code on the table, dishes photographed on site, prices, allergens and 3D dishes.",
    h1: "Replace a restaurant PDF menu with one made for the table.",
    eyebrow: "Replace PDF",
    directAnswer:
      "Replacing a restaurant PDF menu takes more than changing the QR code link. The menu has to be recomposed for the phone: categories, readable prices, dish pages, allergens and photos. Vistaire starts from your PDF, photographs the dishes and prepares the new menu, which you approve before it goes live.",
    context: {
      heading: "Changing the link is not enough",
      body: [
        "A menu made for paper keeps its columns and small type, even on a phone. It has to be recomposed, not copied.",
        "Your PDF is still a good starting point. It already holds the dishes, the prices and the order of the menu."
      ],
      points: [
        "Keep the dishes and prices",
        "Regroup the categories",
        "Photograph the dishes first"
      ]
    },
    productProof: {
      heading: "Four steps, with you",
      body:
        "You send the PDF. We note what needs to change, photograph the dishes at your restaurant and compose the menu. You approve the design. The new menu goes live.",
      points: [
        "PDF review",
        "On-site photos",
        "Approved design",
        "Launch"
      ]
    },
    comparison: {
      heading: "Keep the PDF or replace it?",
      basicLabel: "PDF online",
      vistaireLabel: "Vistaire digital menu",
      rows: [
        {
          label: "On a phone",
          basic: "The printed page, smaller.",
          vistaire: "A menu recomposed for the screen."
        },
        {
          label: "Allergens",
          basic: "A legend at the bottom of the page.",
          vistaire: "On the dish page."
        },
        {
          label: "New price",
          basic: "A document to rebuild.",
          vistaire: "One line to change."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Dish page replacing a restaurant PDF menu"
    },
    faq: [
      {
        question: "How do I turn a PDF menu into a digital menu?",
        answer:
          "List the current dishes, prices and allergens. Group them into categories. Photograph the dishes. Create the pages, check them on a phone, then connect the menu to a QR code."
      },
      {
        question: "Do we need new photos?",
        answer:
          "Vistaire photographs the dishes at your restaurant during setup. Your current photos can be used if they show the real dishes."
      },
      {
        question: "How long does it take?",
        answer:
          "Usually about two weeks after the design is approved and the required material is received."
      },
      {
        question: "What happens to our old QR code?",
        answer:
          "If it points to an address you control, that address can be redirected. If not, a new QR code is prepared with the menu."
      },
      {
        question: "Can we keep the PDF?",
        answer:
          "Yes, for printing or events. Just make sure the prices match everywhere."
      }
    ],
    service: {
      name: "Vistaire PDF menu replacement",
      serviceType: "Replacement of restaurant PDF menus with a digital menu",
      description:
        "Replacement of a restaurant PDF menu with a digital menu: on-site photos, dish pages, allergens and QR code."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.pdf, coreLinksEn.digital, coreLinksEn.qr, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "restaurant-pdf-menu-alternative",
    path: "/en/restaurant-pdf-menu-alternative",
    type: "aeo",
    cluster: "Restaurant PDF menu alternative",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.8,
    queries: [
      "restaurant PDF menu alternative",
      "alternative to PDF menu",
      "digital menu alternative to PDF"
    ],
    metadataTitle: "Restaurant PDF menu alternative | Vistaire",
    metadataDescription:
      "How do you replace a restaurant PDF menu? Turn your existing menu into mobile dish pages with photos, prices and allergen details guests can read without zooming.",
    h1: "The alternative to a PDF menu, made for the phone.",
    eyebrow: "PDF alternative",
    directAnswer:
      "The right alternative to a restaurant PDF menu depends on your menu. A simple web page can be enough if it is short. If your dishes deserve to be shown, a digital menu with dish pages, photos, prices and allergens reads better at the table. Vistaire creates it with you, photos included.",
    context: {
      heading: "Three ways to replace a PDF",
      body: [
        "A page on your website is enough for a short menu. An online builder works if you have time to prepare everything. A complete service does it for you.",
        "The real question is simple: who will take the photos, write the pages and keep the menu current?"
      ],
      points: [
        "A simple page for a short menu",
        "An online builder to do it yourself",
        "A complete service to be guided"
      ]
    },
    productProof: {
      heading: "The dish comes first",
      body:
        "A Vistaire menu shows the cooking before the technology. A photo taken at your restaurant, a short description, a clear price. 3D is added to the dishes that deserve it.",
      points: [
        "On-site photos",
        "Readable prices",
        "Declared allergens",
        "Table stands"
      ]
    },
    comparison: {
      heading: "Simple page or Vistaire menu?",
      basicLabel: "Simple page",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "Preparation",
          basic: "Yours to write and lay out.",
          vistaire: "Composed for you, then approved with you."
        },
        {
          label: "Photos",
          basic: "Your own, if you have them.",
          vistaire: "Taken at your restaurant, included."
        },
        {
          label: "On the table",
          basic: "A code to print.",
          vistaire: "A stand in wood or acrylic, depending on the collection."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/tartare-saumon-label-rouge.png",
      alt: "Restaurant PDF menu alternative with visual dish pages"
    },
    faq: [
      {
        question: "What is the best alternative to a PDF menu?",
        answer:
          "For a short menu, a simple web page. For dishes worth showing, several languages and allergens by dish, a complete digital menu reads better."
      },
      {
        question: "Is a PDF menu hard to read on a phone?",
        answer:
          "Often, yes. Guests have to zoom and move the page to read a dish, its price and its description."
      },
      {
        question: "Can I create a QR code menu for free?",
        answer:
          "Yes. A free generator can open a PDF or a simple page. Vistaire is for restaurants that also want photos, stands and maintenance."
      },
      {
        question: "Does Vistaire take orders or payments?",
        answer:
          "No. Vistaire presents your menu. Ordering and payment stay with your team and your current tools."
      },
      {
        question: "When is it better to keep the PDF?",
        answer:
          "When the menu fits on one page, rarely changes and is mostly read on paper."
      }
    ],
    service: {
      name: "Vistaire restaurant PDF alternative",
      serviceType: "Alternative to PDF menus for restaurants",
      description:
        "Mobile menu alternative to restaurant PDF files with dish pages, visuals and useful table-side information."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.pdf, coreLinksEn.digital, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "digital-dish-page-restaurant",
    path: "/en/digital-dish-page-restaurant",
    type: "aeo",
    cluster: "Digital dish page",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.78,
    queries: [
      "digital dish page restaurant",
      "restaurant menu dish page",
      "visual dish page menu"
    ],
    metadataTitle: "Digital dish pages for restaurants | Vistaire",
    metadataDescription:
      "A digital dish page brings a dish's photo, description, price, allergens and 3D view together. Vistaire prepares it and photographs your dishes.",
    h1: "The digital dish page. One dish, one page, one craving.",
    eyebrow: "Dish pages",
    directAnswer:
      "A digital dish page is the page of a single dish in an online menu. It brings together the photo, name, description, price, allergens and options. Guests open it from the menu, on their phone. Vistaire prepares these pages with you and photographs the dishes at your restaurant.",
    context: {
      heading: "One line does not tell the story of a dish",
      body: [
        "\"Ravioli, goat cheese, honey.\" The server knows what it is. The guest may not.",
        "The page answers before the question: what it looks like, what is in it, what it costs."
      ],
      points: [
        "A photo of the real dish",
        "Three lines are enough",
        "The price, always visible"
      ]
    },
    productProof: {
      heading: "What goes on a dish page?",
      body:
        "A clear name, a short description, a price, the declared allergens and the options. Add a photo when it helps. Open 3D when the shape of the dish is worth walking around.",
      points: [
        "Name and description",
        "Price and options",
        "Allergens",
        "Photo or 3D"
      ]
    },
    comparison: {
      heading: "One line or a dish page?",
      basicLabel: "Menu line",
      vistaireLabel: "Vistaire dish page",
      rows: [
        {
          label: "The dish",
          basic: "A name and a few ingredients.",
          vistaire: "A photo, a description, a price."
        },
        {
          label: "Allergens",
          basic: "In a legend, or on request.",
          vistaire: "On the dish page."
        },
        {
          label: "Volume",
          basic: "Left to the imagination.",
          vistaire: "Seen in 3D for selected dishes."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Digital dish page for a signature restaurant plate"
    },
    faq: [
      {
        question: "What is a digital dish page?",
        answer:
          "It is the page of one dish in an online menu, with its photo, description, price, allergens and options."
      },
      {
        question: "Is it the same as a recipe card?",
        answer:
          "No. A recipe card serves the kitchen: quantities, costs, steps. A digital dish page is for the guest and helps them choose."
      },
      {
        question: "How long should a dish description be?",
        answer:
          "One to three sentences. The main product, the cooking, then what makes the dish different."
      },
      {
        question: "Does every dish need a photo?",
        answer:
          "No. Start with signatures, desserts and dishes that are hard to picture. A page without a photo is still complete."
      },
      {
        question: "Can the page show the dish in 3D?",
        answer:
          "Yes, for the dishes chosen with you. Vistaire includes up to five dishes in 3D."
      }
    ],
    service: {
      name: "Vistaire digital dish pages",
      serviceType: "Digital dish pages for restaurant menus",
      description:
        "Dish pages with photos, prices, allergens and 3D for restaurant menus."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.digital, coreLinksEn.qr, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "restaurant-menu-photos",
    path: "/en/restaurant-menu-photos",
    type: "aeo",
    cluster: "Restaurant menu photos",
    commercialIntent: "medium",
    priority: "P1",
    sitemapPriority: 0.76,
    queries: [
      "restaurant menu with photos",
      "digital menu photos restaurant",
      "food photos in restaurant menu"
    ],
    metadataTitle: "Restaurant menu with photos | Vistaire",
    metadataDescription:
      "A restaurant menu with photos: Vistaire photographs your dishes on site, then presents them with their price, description and allergens.",
    h1: "A restaurant menu with photos. Your real dishes, nothing else.",
    eyebrow: "Menu photos",
    directAnswer:
      "A restaurant menu with photos helps guests choose, as long as the images show the real dishes. Vistaire photographs them at your restaurant, in one consistent light, then places them on simple pages with the price, description and allergens. The photo session is part of the setup.",
    context: {
      heading: "Guests choose with their eyes first",
      body: [
        "A good photo tells guests about the sear, the size and the texture. Too many uneven images do the opposite. A few dishes, well shown, are better.",
        "A photo should promise only what the plate delivers. So we photograph the dishes at your restaurant, as they are served."
      ],
      points: [
        "One light for the whole menu",
        "No stock photography",
        "Signature dishes first"
      ]
    },
    productProof: {
      heading: "The session happens at your restaurant",
      body:
        "We choose the dishes with you and agree on a time that respects your service. The images are then prepared for the phone and placed on each page.",
      points: [
        "On-site session",
        "Images prepared for the web",
        "Pages with prices and allergens"
      ]
    },
    comparison: {
      heading: "Scattered photos or an illustrated menu?",
      basicLabel: "Scattered photos",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "Look",
          basic: "Several lights, several styles.",
          vistaire: "One light and one eye."
        },
        {
          label: "Truth",
          basic: "Sometimes a generic image.",
          vistaire: "The dish served at your restaurant."
        },
        {
          label: "Use",
          basic: "A separate gallery.",
          vistaire: "The photo beside the price and description."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/risotto-cepes-parmesan.png",
      alt: "Restaurant menu photo used in a Vistaire dish page"
    },
    faq: [
      {
        question: "Should a restaurant menu have photos?",
        answer:
          "Yes, if they show the real dishes and look like they belong together. They help most with signatures, desserts and lesser-known dishes."
      },
      {
        question: "How many dishes should we photograph?",
        answer:
          "Start with the ones you want guests to discover. Ten good images are better than a whole menu of uneven photos."
      },
      {
        question: "Who takes the photos?",
        answer:
          "Vistaire does, at your restaurant. The session is included in the setup."
      },
      {
        question: "Can we use our existing photos?",
        answer:
          "Yes, if they belong together and show the dishes you serve today."
      },
      {
        question: "Do photos slow the menu down?",
        answer:
          "Not when they are prepared for the web. Vistaire adapts their format and weight to the phone."
      }
    ],
    service: {
      name: "Vistaire menu photos",
      serviceType: "Restaurant digital menu with photos",
      description:
        "On-site dish photography placed in a digital menu with dish pages."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.digital, { href: "/en/digital-dish-page-restaurant", label: "Dish pages" }, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "restaurant-menu-allergens",
    path: "/en/restaurant-menu-allergens",
    type: "aeo",
    cluster: "Restaurant menu allergens",
    commercialIntent: "medium",
    priority: "P1",
    sitemapPriority: 0.76,
    queries: [
      "restaurant menu allergens",
      "digital menu allergen information",
      "restaurant allergen menu QR"
    ],
    metadataTitle: "Restaurant menu allergens | Vistaire",
    metadataDescription:
      "Show allergens in your restaurant's digital menu: a page for each dish, clear wording, a QR code on the table and a team that confirms.",
    h1: "Allergens on the menu. Clear, on every dish.",
    eyebrow: "Allergens",
    directAnswer:
      "To show allergens on a restaurant menu, list them on each dish page, in plain words and with the same terms throughout. Then invite guests to tell your team. With Vistaire, the allergens you declare appear beside the photo, price and description of the dish.",
    context: {
      heading: "Information belongs where guests choose",
      body: [
        "A legend at the bottom of the page makes guests search. A number beside a dish makes them translate. A plain word is enough.",
        "The menu informs, the kitchen confirms. A guest with an allergy should always be able to speak with your team."
      ],
      points: [
        "A word, not a code",
        "The same terms across the menu",
        "An invitation to speak with the team"
      ]
    },
    productProof: {
      heading: "You declare, we present",
      body:
        "You supply and approve the allergens for each dish. Vistaire places them on the pages, in the languages of the menu. When a recipe changes, the information can be edited.",
      points: [
        "Declared by the restaurant",
        "Shown by dish",
        "Editable"
      ]
    },
    comparison: {
      heading: "Legend or dish page?",
      basicLabel: "Legend in a PDF",
      vistaireLabel: "Vistaire dish page",
      rows: [
        {
          label: "Where to look",
          basic: "At the bottom of the page or the end.",
          vistaire: "On the dish page."
        },
        {
          label: "Understanding",
          basic: "Numbers or symbols to decode.",
          vistaire: "Words, in the guest's language."
        },
        {
          label: "Updates",
          basic: "A whole file to rebuild.",
          vistaire: "Only the page concerned."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Digital menu dish page with restaurant allergen details"
    },
    faq: [
      {
        question: "How should a restaurant show allergens on its menu?",
        answer:
          "Dish by dish, in plain words. Name the ingredients concerned and invite guests with allergies to tell the team before ordering."
      },
      {
        question: "Which allergens matter in Canada?",
        answer:
          "Health Canada's priority list includes peanuts, tree nuts, milk, eggs, wheat, soy, sesame, mustard, fish, crustaceans, molluscs and sulphites."
      },
      {
        question: "Is the menu enough for a guest with an allergy?",
        answer:
          "No. They should confirm with the team, because the risk of contact between foods depends on the kitchen."
      },
      {
        question: "Who is responsible for the information?",
        answer:
          "The restaurant declares and approves it. Vistaire formats and publishes it."
      },
      {
        question: "Can allergens be edited after launch?",
        answer:
          "Yes. When a recipe changes, the dish page is updated and the QR code stays the same."
      }
    ],
    service: {
      name: "Vistaire allergen menu pages",
      serviceType: "Digital restaurant menu with allergen information",
      description:
        "Allergen and option information on each dish page of a digital restaurant menu."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links({ href: "/en/digital-dish-page-restaurant", label: "Dish pages" }, coreLinksEn.digital, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "digital-restaurant-menu-montreal",
    path: "/en/digital-restaurant-menu-montreal",
    type: "local",
    cluster: "Digital restaurant menu Montreal",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: [
      "digital restaurant menu Montreal",
      "QR menu Montreal restaurant",
      "QR code menu Montreal"
    ],
    metadataTitle: "Digital & QR Code Restaurant Menu Montreal | Vistaire",
    metadataDescription:
      "Digital and QR code menus for Montreal restaurants: dishes photographed on site, a bilingual menu, 3D dishes and wooden table stands. Done for you.",
    h1: "Digital and QR code menus for Montreal restaurants.",
    eyebrow: "Montreal",
    directAnswer:
      "Vistaire creates digital menus and QR code menus for Montreal restaurants. We photograph your dishes at the restaurant, design a menu in your image and prepare stands for your tables. Guests scan and read the menu in their language, with no app. Setup starts at $1,500 CAD.",
    context: {
      heading: "Made in Montreal, for tables here",
      body: [
        "One room welcomes regulars, neighbours and visitors from around the world. The menu opens in French, English or other languages, with prices in the currency each guest chooses.",
        "From Old Montreal to the Plateau, we come to photograph the dishes in your restaurant and talk through the menu with you."
      ],
      points: [
        "Photos taken in your restaurant",
        "A menu in French, English and more",
        "Stands in wood or acrylic"
      ]
    },
    productProof: {
      heading: "One team, from photo to QR code",
      body:
        "You send your menu. Vistaire takes care of the photos, layout, 3D dishes, QR code and any stands you choose. You approve the design before it goes live.",
      points: ["Done for you", "Up to 5 dishes in 3D", "Hosting and maintenance included"]
    },
    comparison: {
      heading: "Online tool or Montreal service?",
      basicLabel: "Online tool",
      vistaireLabel: "Vistaire in Montreal",
      rows: [
        {
          label: "Photos",
          basic: "Yours to supply.",
          vistaire: "Taken on site, in your restaurant."
        },
        {
          label: "Design",
          basic: "A template to fill in.",
          vistaire: "A menu composed for your restaurant."
        },
        {
          label: "Guidance",
          basic: "Remote help, depending on the plan.",
          vistaire: "A local team, from first conversation to launch."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/pave-boeuf-mature-bordelaise.png",
      alt: "Aged beef presented in a digital menu made in Montreal"
    },
    faq: faqEn(
      "Who creates QR code menus for restaurants in Montreal?",
      "Vistaire photographs dishes on site in Montreal and creates your QR code menu. To see how it works on a phone, open the Maison Élyse demo menu and look for the goat cheese ravioli with Montérégie honey.",
      "How much does a digital menu cost in Montreal?",
      "With Vistaire, setup starts at $1,500 CAD and the subscription is $200 CAD a month, before taxes. Collections with table stands start at $2,000 CAD for setup."
    ),
    service: {
      name: "Vistaire digital menu Montreal",
      serviceType: "Digital and QR code menus for restaurants in Montreal",
      description:
        "Digital menus with QR codes for Montreal restaurants: on-site photos, bilingual menu, 3D dishes and table stands."
    },
    areaServed: ["Montreal", "Quebec", "Canada"],
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.digital, coreLinksEn.qr, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "digital-restaurant-menu-laval",
    path: "/en/digital-restaurant-menu-laval",
    type: "local",
    cluster: "Digital restaurant menu Laval",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.74,
    queries: [
      "digital restaurant menu Laval",
      "QR menu Laval restaurant",
      "restaurant digital menu Laval"
    ],
    metadataTitle: "Digital & QR Code Restaurant Menu Laval | Vistaire",
    metadataDescription:
      "Digital and QR code menus for Laval restaurants: dishes photographed on site, easy reading for groups, allergens, 3D dishes and table stands.",
    h1: "Digital and QR code menus for Laval restaurants.",
    eyebrow: "Laval",
    directAnswer:
      "Vistaire creates digital menus with QR codes for Laval restaurants. With family or in a group, each guest opens the menu on their own phone, without waiting for a printed copy or installing an app. On-site photos, dish pages, allergens and 3D dishes are all prepared with you.",
    context: {
      heading: "A big table, a menu for everyone",
      body: [
        "With family, with colleagues, after a show: in Laval, people often eat together. Each guest opens the menu on their own phone and chooses at their own pace.",
        "Vistaire comes to Laval to photograph your dishes and prepare the menu with you. You approve the design before it goes live."
      ],
      points: [
        "Photos taken in your restaurant",
        "Easy reading for groups",
        "Stands in wood or acrylic"
      ]
    },
    productProof: {
      heading: "From your kitchen to their phone",
      body:
        "You send the menu and choose the dishes to show. We take care of the photos, layout, languages, QR code and stands.",
      points: [
        "Laval and the North Shore",
        "Bilingual menu",
        "Done for you"
      ]
    },
    comparison: {
      heading: "Simple QR code or Vistaire menu in Laval?",
      basicLabel: "Simple QR code",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "After the scan",
          basic: "Often a PDF or a list.",
          vistaire: "A menu made for the phone."
        },
        {
          label: "The dishes",
          basic: "Names and prices.",
          vistaire: "Photos taken at your restaurant."
        },
        {
          label: "On the table",
          basic: "A code to arrange yourself.",
          vistaire: "A matching stand, depending on the collection."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/canette-rotie-figues-epices.png",
      alt: "Roast duck presented in a digital menu for a Laval restaurant"
    },
    faq: [
      {
        question: "Who creates digital menus for restaurants in Laval?",
        answer:
          "Vistaire, a Montreal studio that travels to Laval. The service includes photos, the menu, the QR code, hosting and maintenance."
      },
      {
        question: "How much does a QR code menu cost in Laval?",
        answer:
          "Setup starts at $1,500 CAD and the subscription is $200 CAD a month, before taxes. Collections with stands start at $2,000 CAD for setup."
      },
      {
        question: "Does the menu suit large groups?",
        answer:
          "Yes. Everyone can browse on their own phone. In the Trouvable demo menu, one guest can read about the Pesto Burrata Verde while the rest of the table explores other dishes."
      },
      {
        question: "Can the menu be bilingual?",
        answer:
          "Yes. French, English and other languages can be offered in the same menu."
      },
      {
        question: "Is the QR code included?",
        answer:
          "Yes, in every collection. Physical collections also include up to 20 personalized table stands."
      }
    ],
    service: {
      name: "Vistaire digital menu Laval",
      serviceType: "Digital and QR code menus for restaurants in Laval",
      description:
        "Digital and QR code menus for restaurants in Laval, with on-site photos, table stands and hosting."
    },
    areaServed: ["Laval", "Quebec", "Canada"],
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links({ href: "/en/digital-restaurant-menu-montreal", label: "Montreal" }, coreLinksEn.digital, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "digital-restaurant-menu-brossard",
    path: "/en/digital-restaurant-menu-brossard",
    type: "local",
    cluster: "Digital restaurant menu Brossard",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.74,
    queries: [
      "digital restaurant menu Brossard",
      "QR menu Brossard restaurant",
      "restaurant digital menu Brossard"
    ],
    metadataTitle: "Digital & QR Code Restaurant Menu Brossard | Vistaire",
    metadataDescription:
      "Digital and QR code menus for Brossard restaurants: dishes photographed on site, dish pages, allergens, 3D dishes and wooden table stands.",
    h1: "Digital and QR code menus for Brossard restaurants.",
    eyebrow: "Brossard",
    directAnswer:
      "Vistaire creates digital menus with QR codes for restaurants in Brossard and on the South Shore. Guests scan the stand on the table, choose their language and see the dishes in photos, with prices and allergens. The photo session happens at your restaurant, and guests have no app to install.",
    context: {
      heading: "The evening starts before the first dish",
      body: [
        "Guests come to Brossard to eat, shop and spend an evening. A menu that opens at once lets them settle in and choose.",
        "The menu keeps the colours and tone of the place. Vistaire photographs the dishes on site, then has you approve every screen."
      ],
      points: [
        "Photos taken at your restaurant",
        "A menu in the guest's language",
        "Stands in wood or acrylic"
      ]
    },
    productProof: {
      heading: "A complete service on the South Shore",
      body:
        "From the DIX30 district to Taschereau Boulevard, we come to you for the photo session. The menu, QR code and stands are then prepared for your room.",
      points: [
        "Brossard and the South Shore",
        "Up to 5 dishes in 3D",
        "Hosting included"
      ]
    },
    comparison: {
      heading: "PDF or digital menu in Brossard?",
      basicLabel: "PDF by QR code",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "First impression",
          basic: "A document to zoom.",
          vistaire: "Your name, your colours, your dishes."
        },
        {
          label: "Details",
          basic: "Everything at the same level.",
          vistaire: "A page for each dish worth showing."
        },
        {
          label: "Languages",
          basic: "One file per language.",
          vistaire: "One menu, several languages."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/tartare-saumon-label-rouge.png",
      alt: "Digital restaurant menu for a Brossard restaurant"
    },
    faq: [
      {
        question: "Who creates QR code menus for restaurants in Brossard?",
        answer:
          "Vistaire, a Montreal studio that travels to Brossard and the South Shore to photograph the dishes and prepare the menu."
      },
      {
        question: "What does a digital menu cost in Brossard?",
        answer:
          "Setup starts at $1,500 CAD and the subscription is $200 CAD a month, before taxes. Collections with table stands start at $2,000 CAD for setup."
      },
      {
        question: "Can you replace our current PDF?",
        answer:
          "Yes. Vistaire takes your dishes and prices, then recomposes the menu for the phone."
      },
      {
        question: "Will the menu keep our identity?",
        answer:
          "Yes. You approve the colours, photos and text. In the Sauge Noire demo menu, the ash-roasted beetroot page uses the menu’s colours and describes what comes with the dish."
      },
      {
        question: "How long before the menu is live?",
        answer:
          "Usually about two weeks after the design is approved and the required material is received."
      }
    ],
    service: {
      name: "Vistaire digital menu Brossard",
      serviceType: "Digital and QR code menus for restaurants in Brossard",
      description:
        "Digital and QR code menus for restaurants in Brossard and on the South Shore, with on-site photos and table stands."
    },
    areaServed: ["Brossard", "Quebec", "Canada"],
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links({ href: "/en/digital-restaurant-menu-montreal", label: "Montreal" }, coreLinksEn.digital, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "high-end-restaurant-digital-menu",
    path: "/en/high-end-restaurant-digital-menu",
    type: "vertical",
    cluster: "High-end restaurant digital menu",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: [
      "high-end restaurant digital menu",
      "digital menu for luxury restaurants",
      "luxury restaurant QR menu"
    ],
    metadataTitle: "High-end restaurant digital menu | Vistaire",
    metadataDescription:
      "A digital menu for high-end restaurants: wooden stands, dishes photographed on site, dish pages and creations to explore in 3D. Made in Montreal.",
    h1: "Digital menu for high-end restaurants. Worthy of the table.",
    eyebrow: "High-end",
    directAnswer:
      "A digital menu for a high-end restaurant stands out by being right. The stand belongs on the table, the photo respects the plate and the text says what matters. Vistaire composes that menu for your house: on-site photography, stands in wood or acrylic, and creations to explore in 3D.",
    context: {
      heading: "The menu is part of the service",
      body: [
        "It arrives with the bread and the water. It has a weight, a texture, a tone. On screen, it should hold itself the same way.",
        "Few effects. Space around the words. A photo that respects the plate. And a team that tells the rest."
      ],
      points: [
        "Stands in wood or acrylic",
        "Your dishes, photographed on site",
        "A few creations to explore in 3D"
      ]
    },
    productProof: {
      heading: "The detail, right to the guest's hand",
      body:
        "The right photo. A precise word. One simple gesture to open a dish. The menu follows the tone of your house, from table to screen, and leaves the welcome to your team.",
      points: [
        "On-site photos",
        "Wood and acrylic",
        "Dishes in 3D",
        "In your image"
      ]
    },
    comparison: {
      heading: "An online menu or your menu?",
      basicLabel: "Ordinary online menu",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "The object",
          basic: "A sticker or a table tent.",
          vistaire: "A stand chosen for your table."
        },
        {
          label: "The photo",
          basic: "A thumbnail.",
          vistaire: "The dish, in its own light."
        },
        {
          label: "The tone",
          basic: "The same for everyone.",
          vistaire: "That of your house."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Blue lobster in a digital menu for a high-end restaurant"
    },
    faq: [
      {
        question: "Does a QR code belong in a high-end restaurant?",
        answer:
          "Yes, if it is well presented and the menu it opens has the same care as the room. The stand, the photo and the words matter as much as the code."
      },
      {
        question: "Can we offer printed and digital menus together?",
        answer:
          "Yes. The printed menu welcomes, the digital menu shows dishes, languages and allergens. You choose the place of each."
      },
      {
        question: "Will the menu carry our identity?",
        answer:
          "Yes. Colours, typography, photos and words are composed for your restaurant, then approved with you."
      },
      {
        question: "Which stands suit a fine table?",
        answer:
          "The Sculpted, Square and Signature collections are in wood. The Acrylic collection rests on a wooden base."
      },
      {
        question: "Should every dish be shown in 3D?",
        answer:
          "No. Choose those whose plating is worth walking around. Up to five dishes in 3D are included."
      }
    ],
    service: {
      name: "Vistaire high-end digital menu",
      serviceType: "Digital menu for high-end restaurants",
      description:
        "Digital menu, on-site photography, table stands and 3D dishes for high-end restaurants."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(coreLinksEn.digital, { href: "/en/fine-dining-restaurant-digital-menu", label: "Fine dining" }, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "fine-dining-restaurant-digital-menu",
    path: "/en/fine-dining-restaurant-digital-menu",
    type: "vertical",
    cluster: "Fine dining restaurant digital menu",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.78,
    queries: [
      "fine dining digital menu",
      "gastronomic restaurant digital menu",
      "digital menu for fine dining restaurant"
    ],
    metadataTitle: "Fine dining restaurant digital menu | Vistaire",
    metadataDescription:
      "Digital menu for fine dining restaurants: each creation in few words, with a photo, allergens, languages and a few dishes in 3D.",
    h1: "Digital menu for fine dining. The right word, the right dish.",
    eyebrow: "Fine dining",
    directAnswer:
      "A digital menu for fine dining presents each creation in few words: the product, the gesture, the price, the allergens. A photo or 3D view completes the text when it adds something. Vistaire prepares the menu with the chef and the dining room, photographs the dishes on site and lets it change with the seasons.",
    context: {
      heading: "Few words, great precision",
      body: [
        "A fine dining menu suggests. It names a product, a gesture, a season. The dining room does the rest.",
        "Digital should respect that silence. It shows what guests ask for, then steps back."
      ],
      points: [
        "Short descriptions",
        "Allergens on every creation",
        "A menu that follows the seasons"
      ]
    },
    productProof: {
      heading: "Your tasting menu, on screen",
      body:
        "The courses follow in order. A creation can open to show its plating or a pairing. The others keep their mystery.",
      points: [
        "Order of courses",
        "Wine pairings",
        "A few creations in 3D"
      ]
    },
    comparison: {
      heading: "Printed menu or Vistaire menu?",
      basicLabel: "Printed menu",
      vistaireLabel: "Vistaire menu",
      rows: [
        {
          label: "Season",
          basic: "Another print run.",
          vistaire: "A creation replaced when it changes."
        },
        {
          label: "Languages",
          basic: "One menu per language.",
          vistaire: "The guest's language, in the same menu."
        },
        {
          label: "Allergens",
          basic: "Asked of the team.",
          vistaire: "Declared on the page, confirmed by the team."
        }
      ]
    },
    included: [...defaultIncludedEn],
    visualImage: {
      src: "/images/demo/dishes/souffle-chocolat-grand-cru.png",
      alt: "Chocolate soufflé on a fine dining digital menu page"
    },
    faq: [
      {
        question: "Does a fine dining restaurant need a digital menu?",
        answer:
          "Not always. It becomes useful when the menu changes often, when guests speak several languages or when certain creations deserve to be shown."
      },
      {
        question: "Can we keep the printed menu?",
        answer:
          "Yes. Paper can serve the welcome, and digital the languages, allergens and photos."
      },
      {
        question: "How should a tasting menu be presented?",
        answer:
          "Follow the order of the courses. Give each one a short title, its main product and its allergens."
      },
      {
        question: "Does 3D suit fine dining?",
        answer:
          "Yes, for a few creations whose volume or plating is hard to understand in a photo."
      },
      {
        question: "Does a digital menu respect the rhythm of the meal?",
        answer:
          "Yes, if it stays discreet. Guests read, choose, then put the phone away. The team keeps the story and the advice."
      }
    ],
    service: {
      name: "Vistaire fine dining digital menu",
      serviceType: "Digital menu for fine dining restaurants",
      description:
        "Digital menu for fine dining restaurants: dish pages, allergens, several languages and a few creations in 3D."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links({ href: "/en/high-end-restaurant-digital-menu", label: "High-end restaurants" }, { href: "/en/digital-dish-page-restaurant", label: "Dish pages" }, coreLinksEn.digital, coreLinksEn.pricing)
  },
  {
    locale: "en",
    slug: "restaurant-menu-design",
    path: "/en/restaurant-menu-design",
    type: "aeo",
    cluster: "Restaurant menu design",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.83,
    queries: ["restaurant menu design", "online restaurant menu", "restaurant menu maker"],
    metadataTitle: "Online Restaurant Menu Design Service | Vistaire",
    metadataDescription:
      "Restaurant menu design, done for you: photos taken on site, online menu, QR code, languages, allergens and 3D dishes. From $1,500 plus $200 a month.",
    h1: "Restaurant menu design, from photo to table.",
    eyebrow: "Menu design",
    directAnswer:
      "Designing an online restaurant menu takes four steps: photograph the dishes, organize the menu, lay it out for phones and connect it to a QR code. Vistaire handles all four. You approve the design before it goes live, generally about two weeks after the required material is received.",
    context: {
      heading: "You cook. We prepare the menu.",
      body: [
        "There is rarely time to build a menu between services. Vistaire photographs your dishes at the restaurant, works from your current menu and designs one that looks like you.",
        "Your printed menu or PDF is enough to start. We carry over the categories, dishes, prices, descriptions and allergens you declare. Nothing is published before you approve it."
      ],
      points: ["Dishes photographed on site", "A design you approve", "Launch and QR code included"]
    },
    productProof: {
      heading: "A complete menu, not a template",
      body:
        "Your colours, your dishes, your words. The menu opens in the browser with no app, with dish pages, several languages and up to five dishes in 3D.",
      points: ["Dish pages with photos", "Several languages and currencies", "Up to 5 dishes in 3D"]
    },
    comparison: {
      heading: "Make your own menu or have it made?",
      basicLabel: "Do it yourself",
      vistaireLabel: "With Vistaire",
      rows: [
        { label: "Photos", basic: "Yours to take, sort and retouch.", vistaire: "Taken at the restaurant by Vistaire." },
        { label: "Layout", basic: "A template to adapt to your menu.", vistaire: "A menu designed around your identity." },
        { label: "Your time", basic: "You manage every step.", vistaire: "You send the menu and approve it." },
        { label: "Hosting and upkeep", basic: "Depends on the tool and plan.", vistaire: "Included in the subscription." }
      ]
    },
    included: [
      { title: "1. Photos and preparation", text: "Vistaire photographs your dishes on site and gathers your menu content." },
      { title: "2. Design", text: "We design the digital menu and, with a physical collection, the table displays." },
      { title: "3. Approval", text: "You check and approve everything before final production." },
      { title: "4. Production", text: "The menu is completed. Any displays you chose are made." },
      { title: "5. Launch", text: "Vistaire activates the menu and its QR code when everything is ready." },
      { title: "The price", text: "Setup from $1,500 CAD, then $200 CAD a month including hosting and maintenance. Taxes and options are extra." }
    ],
    visualImage: {
      src: "/images/demo/dishes/risotto-cepes-parmesan.png",
      alt: "Porcini risotto photographed for an online restaurant menu"
    },
    faq: [
      { question: "How much does an online restaurant menu cost?", answer: "With Vistaire, setup starts at $1,500 CAD and the subscription is $200 CAD a month, before taxes. On-site photos, the menu, the QR code, hosting and maintenance are included." },
      { question: "How long does it take to design a restaurant menu?", answer: "Generally about two weeks once the designs are approved and the required material is received. Timing varies with the size of the menu and the production of any displays." },
      { question: "What do I need to provide?", answer: "Your current menu, printed or PDF, with up-to-date prices and allergens. Vistaire photographs the dishes at the restaurant." },
      { question: "Can the menu be in several languages?", answer: "Yes. The menu can be presented in several languages and show several currencies." },
      { question: "Can I change a price after launch?", answer: "Yes. The menu changes without reprinting the QR code, which keeps the same address." },
      { question: "Does Vistaire print paper menus?", answer: "No. Vistaire creates the digital menu and QR displays for the table. Your printed menu can stay in use beside them." }
    ],
    service: {
      name: "Vistaire restaurant menu design",
      serviceType: "Online restaurant menu design and creation",
      description: "On-site photos, digital menu design, QR code, hosting and maintenance for restaurants."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(
      coreLinksEn.pricing,
      coreLinksEn.digital,
      { href: "/en/restaurant-menu-photos", label: "Menu photography" },
      { href: "/en/restaurant-qr-code-menu-stands", label: "QR code menu stands" }
    )
  },
  {
    locale: "en",
    slug: "restaurant-qr-code-menu-stands",
    path: "/en/restaurant-qr-code-menu-stands",
    type: "aeo",
    cluster: "QR code menu stands",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: ["qr code menu stand", "wooden menu holder for restaurant", "acrylic qr code table stand"],
    metadataTitle: "QR Code Menu Stands in Wood and Acrylic | Vistaire",
    metadataDescription:
      "QR code menu stands for restaurant tables in wood and acrylic: four personalized collections, up to 20 displays, delivered with your digital menu.",
    h1: "QR code menu stands, in wood and acrylic.",
    eyebrow: "Table displays",
    directAnswer:
      "A QR code menu stand sits on the table and opens the restaurant's menu on the guest's phone. Vistaire offers four collections: Acrylic, Sculpté, Carré and Signature. Each includes up to 20 personalized displays, the digital menu and photos of your dishes taken on site.",
    context: {
      heading: "The first gesture happens at the table.",
      body: [
        "Guests see the stand before they see the menu. Its material and lines should belong with the table, the cutlery and the light in the room.",
        "Wood brings warmth. Acrylic lets the table breathe. Designs are prepared for your restaurant and approved with you before production."
      ],
      points: ["Four collections, two materials", "Personalized QR code", "Design approved before production"]
    },
    productProof: {
      heading: "Four collections. One menu.",
      body:
        "The shape changes, the experience stays the same: the guest scans and your menu opens in the browser. There is no app to install.",
      points: ["Acrylic, on a wooden base", "Sculpté and Carré, in wood", "Signature, with a removable black insert"]
    },
    comparison: {
      heading: "Sticker, table tent or Vistaire stand?",
      basicLabel: "Sticker or standard table tent",
      vistaireLabel: "Vistaire stand",
      rows: [
        { label: "Material", basic: "Often paper, card or plastic.", vistaire: "Wood or acrylic, depending on the collection." },
        { label: "Presence", basic: "An accessory placed on the table.", vistaire: "Part of the table setting, in your image." },
        { label: "After the scan", basic: "The menu still has to be created.", vistaire: "The digital menu and its photos are included." },
        { label: "Menu changes", basic: "Reprint if the menu address changes.", vistaire: "The menu changes, the QR code stays." }
      ]
    },
    included: [
      { title: "Acrylic", text: "A clear vertical panel on a wooden base. Setup from $2,000 CAD." },
      { title: "Sculpté", text: "A vertical wooden silhouette with a rounded, sculpted corner. Setup from $2,050 CAD." },
      { title: "Carré", text: "A compact square format in wood with the QR code built into the display. Setup from $2,100 CAD." },
      { title: "Signature", text: "A horizontal wooden display with a removable black QR insert. Setup from $2,200 CAD." },
      { title: "Included with every collection", text: "Up to 20 personalized displays, the digital menu, on-site photos and up to 5 dishes in 3D." },
      { title: "Subscription", text: "$200 CAD a month for every collection, including hosting and maintenance. Taxes and options are extra." }
    ],
    visualImage: {
      src: "/images/demo/dishes/negroni-vieilli-fut.png",
      alt: "Barrel-aged Negroni served beside a restaurant QR code menu stand"
    },
    faq: [
      { question: "Which stand is best for a restaurant QR code menu?", answer: "Choose for your table. Acrylic suits a pared-back room, wood suits a warm one. A low format such as Signature keeps sightlines open, while a vertical format is quick to spot." },
      { question: "Are the stands personalized?", answer: "Yes. A design is prepared for your restaurant and you approve it before production." },
      { question: "How many stands are included?", answer: "Up to 20 with the physical collections. Additional displays can be ordered depending on the collection." },
      { question: "Do the stands change when the menu changes?", answer: "No. The QR code keeps the same address. Your dishes and prices change online." },
      { question: "Can I use my own stands?", answer: "Yes. With Vistaire Digital, the QR code is delivered as a file for your printed menu or existing displays. Setup is $1,500 CAD." },
      { question: "Does a QR menu holder replace the printed menu?", answer: "It can replace it or sit beside it. You can keep a few printed menus for guests who prefer them." }
    ],
    service: {
      name: "Vistaire QR code menu stands",
      serviceType: "Wood and acrylic table stands with a QR code menu",
      description: "Four collections of personalized QR displays for restaurant tables, delivered with a digital menu."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: { href: "/en/pricing-digital-restaurant-menu", label: "View the collections" },
    relatedLinks: links(
      coreLinksEn.qr,
      coreLinksEn.pricing,
      { href: "/en/restaurant-menu-design", label: "Restaurant menu design" },
      { href: "/en/free-vs-paid-qr-code-menu", label: "Free or paid QR code menu" }
    )
  },
  {
    locale: "en",
    slug: "free-vs-paid-qr-code-menu",
    path: "/en/free-vs-paid-qr-code-menu",
    type: "aeo",
    cluster: "Free QR code menu",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.81,
    queries: ["free qr code menu", "free qr code for restaurant menu", "qr code menu maker"],
    metadataTitle: "Free vs Paid QR Code Menu: How to Choose | Vistaire",
    metadataDescription:
      "How to make a free QR code menu, where it stops, and what a full service adds: on-site photos, table stands, 3D dishes, languages and ongoing upkeep.",
    h1: "Free or paid QR code menu: which should you choose?",
    eyebrow: "Free or paid",
    directAnswer:
      "Yes, a QR code menu can be free: put your PDF online, copy its address and create a code with a free generator. That is enough for a short menu or a quick fix. A paid service makes sense when you want real photos, a readable menu, table stands and someone to look after it all.",
    context: {
      heading: "The code is free. The menu is the work.",
      body: [
        "Generating a QR code takes a minute. Photographing dishes, writing the menu, making it readable on a phone, translating it and keeping it current takes far longer.",
        "To do it yourself: prepare the menu in the tool you like, publish it at a stable address, create the QR code, then test it on several phones before printing. If the address changes and the code is static, everything must be reprinted."
      ],
      points: ["Make sure the menu address will not change", "Read the limits of the free plan", "Test the code in your dining room's light"]
    },
    productProof: {
      heading: "What you are really paying for",
      body:
        "With Vistaire, you are not paying for a QR code. You are paying for a menu photographed at your restaurant, designed, hosted and maintained, with stands for your tables if you want them.",
      points: ["Your dishes photographed on site", "Up to 5 dishes in 3D", "A person who guides you"]
    },
    comparison: {
      heading: "Free tool or Vistaire?",
      basicLabel: "Free tool",
      vistaireLabel: "Vistaire",
      rows: [
        { label: "Price", basic: "$0, plus your time.", vistaire: "Setup from $1,500, then $200 a month." },
        { label: "Photos", basic: "Yours to supply.", vistaire: "Taken at the restaurant by Vistaire." },
        { label: "Reading", basic: "Often a PDF or a template.", vistaire: "A menu composed for the phone." },
        { label: "On the table", basic: "A code to print.", vistaire: "Up to 20 wood or acrylic stands with a physical collection." },
        { label: "3D", basic: "Rarely included.", vistaire: "Up to 5 dishes included." },
        { label: "Languages", basic: "Depends on the tool and plan.", vistaire: "Several languages and currencies." },
        { label: "Upkeep", basic: "Yours to handle.", vistaire: "Hosting and maintenance included." }
      ]
    },
    included: [
      { title: "Free is enough if…", text: "Your menu is short, rarely changes, and a readable PDF answers your guests." },
      { title: "A low-cost tool fits if…", text: "You already have good photos and the time to build and maintain the menu yourself." },
      { title: "Vistaire is worth it if…", text: "Your dishes deserve to be seen, your room has an identity, and you would rather hand over the work." },
      { title: "The first year, plainly", text: "Vistaire Digital: $1,500 setup and 12 months at $200, or $3,900 CAD before taxes and options." },
      { title: "What that price replaces", text: "A photo session, a layout, 3D production, hosting and upkeep, often bought separately." },
      { title: "A simple calculation", text: "A $200 monthly subscription is about $6.60 a day. Compare it with the margin on one more dish or dessert." }
    ],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Lemon and purple basil tart presented in a QR code menu"
    },
    faq: [
      { question: "How do I make a free QR code for a restaurant menu?", answer: "Publish your menu at a stable address, paste that address into a free QR code generator, download the image, then test it on several phones before printing." },
      { question: "Does a free QR code expire?", answer: "A static QR code does not expire because it holds the address itself. A dynamic code depends on the service that runs it and its terms. Check them before printing." },
      { question: "Can I make a QR code menu with Canva or a PDF?", answer: "Yes. You can design the menu, publish it and create a QR code that points to it. Check the text size above all: a print layout often forces guests to zoom." },
      { question: "Why pay for a QR code menu?", answer: "For what comes after the scan: photos, readability, languages, dish pages, stands and upkeep. If a PDF is enough for you, a free tool is the right choice." },
      { question: "How much does a QR code menu cost with Vistaire?", answer: "From $1,500 CAD for setup and $200 CAD a month, before taxes. Collections with table stands start at $2,000 CAD for setup." },
      { question: "Does Vistaire guarantee more sales?", answer: "No. No menu can. Vistaire shows your dishes better; results also depend on your menu, your prices and your service." }
    ],
    service: {
      name: "Vistaire QR code menu",
      serviceType: "Done-for-you QR code menu for restaurants",
      description: "QR code menu with on-site photos, 3D dishes, several languages, hosting and maintenance."
    },
    primaryCta: coreLinksEn.meeting,
    secondaryCta: coreLinksEn.sampleMenu,
    relatedLinks: links(
      coreLinksEn.pricing,
      coreLinksEn.qr,
      { href: "/en/qr-menu-without-pdf", label: "QR menu without a PDF" },
      { href: "/en/restaurant-menu-design", label: "Restaurant menu design" }
    )
  }
];

export const SEO_GEO_PAGES_EN = withEditorialQueryEvidence(SEO_GEO_PAGE_DRAFTS_EN);
