import { getEditorialGuideRoute } from "./editorialGuideRoutes.ts";
import type {
  EditorialGuideKey,
  EditorialGuideLocale
} from "./editorialGuideRoutes.ts";

export { EDITORIAL_GUIDE_ROUTE_PAIRS } from "./editorialGuideRoutes.ts";
export type {
  EditorialGuideKey,
  EditorialGuideLocale,
  EditorialGuideRoutePair
} from "./editorialGuideRoutes.ts";

export type EditorialGuideTable = {
  caption: string;
  headers: [string, string, string];
  rows: Array<[string, string, string]>;
};

export type EditorialGuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: EditorialGuideTable;
};

export type EditorialGuide = {
  key: EditorialGuideKey;
  locale: EditorialGuideLocale;
  path: string;
  alternatePath: string;
  eyebrow: string;
  metadataTitle: string;
  metadataDescription: string;
  h1: string;
  dek: string;
  definition: string;
  cardTitle: string;
  cardDescription: string;
  sections: EditorialGuideSection[];
  checklist: {
    title: string;
    introduction: string;
    items: string[];
  };
  relatedTitle: string;
  relatedPaths: string[];
  cta: {
    eyebrow: string;
    title: string;
    text: string;
    label: string;
    href: string;
  };
};

const MENU_ANATOMY_FR = getEditorialGuideRoute(
  "menu-anatomy",
  "fr"
);
const MENU_ANATOMY_EN = getEditorialGuideRoute(
  "menu-anatomy",
  "en"
);
const MOBILE_QR_WITHOUT_APP_FR = getEditorialGuideRoute(
  "mobile-qr-without-app",
  "fr"
);
const MOBILE_QR_WITHOUT_APP_EN = getEditorialGuideRoute(
  "mobile-qr-without-app",
  "en"
);
const RESTAURANT_3D_DECISION_FR = getEditorialGuideRoute(
  "restaurant-3d-decision",
  "fr"
);
const RESTAURANT_3D_DECISION_EN = getEditorialGuideRoute(
  "restaurant-3d-decision",
  "en"
);

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    key: "menu-anatomy",
    locale: "fr",
    ...MENU_ANATOMY_FR,
    eyebrow: "Guide de conception",
    metadataTitle: "Que doit contenir un menu digital ? Guide | Vistaire",
    metadataDescription:
      "Que doit contenir un menu digital de restaurant ? Catégories, fiches plats, prix, photos, allergènes, vitesse et 3D, avec une liste de contrôle.",
    h1: "L’anatomie d’un menu digital de restaurant",
    dek:
      "Un bon menu digital commence par une question simple : que cherche le convive, assis à table, son téléphone à la main ? Un plat, un prix, un allergène, une envie. Tout ce qui suit sert à lui répondre vite, et à lui montrer la cuisine telle qu’elle est.",
    definition:
      "Un menu digital de restaurant contient des catégories lisibles, une fiche par plat avec nom, description et prix, des photos fidèles, les allergènes déclarés et un accès par QR code. Il s’ouvre sans application et se met à jour sans réimpression.",
    cardTitle: "L’anatomie d’un menu digital de restaurant",
    cardDescription:
      "Une méthode concrète pour hiérarchiser catégories, fiches plats, prix, photos, allergènes et plats en 3D.",
    sections: [
      {
        id: "hierarchie",
        title: "Les catégories guident, sans se faire remarquer",
        paragraphs: [
          "Le client doit savoir où il est, ce qu’il peut manger et comment revenir en arrière. Une catégorie visible, un titre court, un ordre logique. Sur un téléphone, c’est la moitié du travail.",
          "Suivez le rythme du repas : à partager, entrées, plats, desserts. Ou celui de votre maison, si elle en a un. L’essentiel est que personne n’ait besoin d’une explication pour trouver un plat."
        ],
        bullets: [
          "Une catégorie active clairement identifiable.",
          "Des intitulés familiers au convive, cohérents avec la salle.",
          "Un retour simple vers la carte après la lecture d’un plat.",
          "Une profondeur limitée : catégorie, liste, fiche plat."
        ]
      },
      {
        id: "fiche-plat",
        title: "La fiche plat répond avant la question",
        paragraphs: [
          "Le nom ouvre l’appétit. La description aide à choisir : le produit, la cuisson, ce qui rend le plat différent. Deux phrases suffisent. Un détail vrai vaut mieux qu’un superlatif.",
          "Le prix reste à côté du nom, jamais sur un autre écran. Les options et les suppléments s’affichent avant la commande. Un badge « signature » garde le même sens d’un bout à l’autre de la carte."
        ],
        table: {
          caption: "Rôle des éléments essentiels d’une fiche plat",
          headers: ["Élément", "Question du convive", "Bonne réponse éditoriale"],
          rows: [
            ["Nom", "Qu’est-ce que c’est ?", "Un intitulé distinctif, lisible et stable."],
            ["Description", "Qu’est-ce qui le caractérise ?", "Quelques repères concrets, dans la voix du restaurant."],
            ["Prix", "Quel est le choix réel ?", "Un montant visible avec formats et suppléments explicites."],
            ["Badge", "Pourquoi le remarquer ?", "Une information utile : signature, végétal ou recommandation." ]
          ]
        }
      },
      {
        id: "photos",
        title: "Des photos du vrai plat",
        paragraphs: [
          "Une photo est utile quand elle montre une portion, un dressage ou un plat que l’on connaît mal. Elle doit ressembler à ce qui arrive à table. Une image de banque de photos se remarque, et la confiance s’en va.",
          "Gardez la même lumière et le même cadrage sur toute la carte. Quelques plats bien photographiés valent mieux que quarante images inégales. Un plat sans photo reste un plat bien présenté."
        ]
      },
      {
        id: "allergenes",
        title: "Allergènes : dire ce que l’on sait, et le dire clairement",
        paragraphs: [
          "Le restaurant déclare les allergènes de chaque plat. Le menu les affiche avec les mêmes mots partout. Il ne peut pas confirmer l’absence de contact entre aliments : cette réponse appartient à la cuisine.",
          "Peu de badges, bien compris. Végétarien, végétalien, épicé : la cuisine et la salle doivent en donner la même définition. Un mot se lit mieux qu’une icône."
        ],
        bullets: [
          "Employer le même vocabulaire dans le menu, en cuisine et en salle.",
          "Prévoir un texte invitant les personnes allergiques à parler à l’équipe.",
          "Ne pas transformer une préférence alimentaire en promesse médicale.",
          "Associer les icônes à des libellés textuels compréhensibles."
        ]
      },
      {
        id: "marque-vitesse",
        title: "L’identité se voit aussi dans la vitesse",
        paragraphs: [
          "Une typographie lisible, une palette fidèle au lieu, de l’espace autour des mots. Un bistrot n’a pas à ressembler à un palace. Le menu doit simplement ressembler à la salle.",
          "Le texte et les prix arrivent en premier, les images ensuite. Si le réseau est lent, le client peut déjà lire. Une belle carte qui se fait attendre n’est plus une belle carte."
        ]
      },
      {
        id: "3d-selective",
        title: "La 3D, pour les plats qui la méritent",
        paragraphs: [
          "Un dessert monté ou un plateau à partager se comprend mieux quand on en fait le tour. Une salade, non. Choisissez quelques plats et laissez les autres à la photo.",
          "Le client choisit quand ouvrir la vue 3D. La fiche garde sa photo, son prix et ses allergènes sur tous les téléphones. Le guide sur la 3D aide à choisir les bons plats."
        ],
        bullets: [
          "Choisir les plats dont la forme apporte une information.",
          "Laisser le convive ouvrir la vue 3D à son rythme.",
          "Garder la photo et le texte sur chaque fiche.",
          "Tester sur les appareils réellement utilisés en salle."
        ]
      }
    ],
    checklist: {
      title: "Avant de mettre la carte en ligne",
      introduction:
        "Relisez-la deux fois : une fois comme un client pressé, une fois comme une personne allergique.",
      items: [
        "Les catégories sont compréhensibles sans explication de l’équipe.",
        "Chaque plat a un nom, une description et un prix cohérents.",
        "Les photos montrent les vrais plats, dans la même lumière.",
        "Les allergènes et badges utilisent des mots et des règles partagés.",
        "La carte reste lisible à une main et sans zoom forcé.",
        "Le contenu essentiel apparaît avant les médias lourds.",
        "Chaque plat en 3D garde aussi sa photo.",
        "Les changements de carte peuvent être vérifiés avant leur mise en ligne."
      ]
    },
    relatedTitle: "Poursuivre avec un guide pratique",
    relatedPaths: [
      "/guides/menu-qr-mobile-sans-application",
      "/guides/3d-restaurant-utile-vs-gadget",
      "/menu-digital-restaurant",
      "/demo"
    ],
    cta: {
      eyebrow: "Voir le principe en contexte",
      title: "Regardons votre carte ensemble",
      text: "Envoyez-nous votre carte actuelle. Nous vous dirons ce qu’il faut garder, ce qu’il faut clarifier et les plats à photographier en premier.",
      label: "Prendre rendez-vous",
      href: "/prendre-rendez-vous"
    }
  },
  {
    key: "menu-anatomy",
    locale: "en",
    ...MENU_ANATOMY_EN,
    eyebrow: "Design guide",
    metadataTitle: "What Should a Digital Menu Include? Guide | Vistaire",
    metadataDescription:
      "What should a digital restaurant menu include? Categories, dish pages, prices, photos, allergens, speed and 3D, with a service-ready checklist.",
    h1: "The anatomy of a digital restaurant menu",
    dek:
      "A good digital menu starts with a simple question: what is the guest looking for, seated at the table with a phone in hand? A dish, a price, an allergen, a craving. Everything that follows is there to answer quickly and to show the food as it really is.",
    definition:
      "A digital restaurant menu includes clear categories, a page for each dish with its name, description and price, faithful photos, declared allergens and QR code access. It opens without an app and changes without reprinting.",
    cardTitle: "The anatomy of a digital restaurant menu",
    cardDescription:
      "A practical structure for categories, dish pages, prices, photography, allergens and dishes in 3D.",
    sections: [
      {
        id: "hierarchy",
        title: "Categories guide without drawing attention",
        paragraphs: [
          "Guests should know where they are, what they can eat and how to go back. A visible category, a short title, a logical order. On a phone, that is half the work.",
          "Follow the rhythm of the meal: to share, starters, mains, desserts. Or that of your house, if it has its own. What matters is that nobody needs an explanation to find a dish."
        ],
        bullets: [
          "A visibly active category.",
          "Names that match the language used by the dining-room team.",
          "A clear return from a dish to its place in the menu.",
          "A shallow path from category to list to dish detail."
        ]
      },
      {
        id: "dish-page",
        title: "The dish page answers before the question",
        paragraphs: [
          "The name opens the appetite. The description helps guests choose: the product, the cooking, what makes the dish different. Two sentences are enough. One true detail is better than a superlative.",
          "The price stays beside the name, never on another screen. Options and extras appear before the order. A \"signature\" badge keeps the same meaning from one end of the menu to the other."
        ],
        table: {
          caption: "The role of essential dish-page elements",
          headers: ["Element", "Guest question", "Useful editorial answer"],
          rows: [
            ["Name", "What is it?", "A distinctive, readable and stable title."],
            ["Description", "What defines it?", "A few concrete cues in the restaurant’s voice."],
            ["Price", "What is the actual choice?", "A visible amount with formats and extras explained."],
            ["Badge", "Why should I notice it?", "Useful meaning such as signature, plant-based or recommended."]
          ]
        }
      },
      {
        id: "photography",
        title: "Photos of the real dish",
        paragraphs: [
          "A photo helps when it shows a portion, a plating or a dish guests do not know well. It should look like what reaches the table. Guests notice a stock image, and trust goes with it.",
          "Keep the same light and framing across the menu. A few dishes, well photographed, are better than forty uneven images. A dish without a photo is still a dish well presented."
        ]
      },
      {
        id: "allergens",
        title: "Allergens: say what you know, and say it clearly",
        paragraphs: [
          "The restaurant declares the allergens in each dish. The menu shows them in the same words everywhere. It cannot confirm that foods never touch: that answer belongs to the kitchen.",
          "Few badges, well understood. Vegetarian, vegan, spicy: the kitchen and the dining room should give the same definition. A word reads better than an icon."
        ],
        bullets: [
          "Use the same vocabulary in the menu, kitchen and dining room.",
          "Invite guests with allergies to speak directly with the team.",
          "Do not turn a dietary preference into a medical assurance.",
          "Pair icons with understandable text labels."
        ]
      },
      {
        id: "brand-performance",
        title: "Identity also shows in speed",
        paragraphs: [
          "Readable type, a palette true to the place, space around the words. A bistro does not need to look like a palace. The menu simply needs to look like the room.",
          "Text and prices come first, images follow. If the network is slow, guests can already read. A beautiful menu that keeps people waiting is no longer beautiful."
        ]
      },
      {
        id: "selective-3d",
        title: "3D, for the dishes that deserve it",
        paragraphs: [
          "A layered dessert or a platter to share is easier to understand when guests can walk around it. A salad is not. Choose a few dishes and leave the others to photography.",
          "Guests choose when to open the 3D view. The page keeps its photo, price and allergens on every phone. The guide to 3D helps you choose the right dishes."
        ],
        bullets: [
          "Choose dishes whose shape conveys useful information.",
          "Let guests open the 3D view at their own pace.",
          "Keep a photo and complete text for every dish.",
          "Test the experience on devices actually used in the dining room."
        ]
      }
    ],
    checklist: {
      title: "Before the menu goes live",
      introduction:
        "Read it twice: once as a guest in a hurry, once as a person with an allergy.",
      items: [
        "Categories make sense without an explanation from staff.",
        "Every dish has a consistent name, description and price.",
        "Photography reflects actual service and shares a coherent direction.",
        "Allergen notes and badges use shared language and rules.",
        "The menu is readable one-handed without forced zooming.",
        "Essential content appears before heavier media.",
        "Every dish in 3D also keeps its photo.",
        "Menu changes can be reviewed before they are published."
      ]
    },
    relatedTitle: "Continue with a practical guide",
    relatedPaths: [
      "/en/guides/mobile-qr-menu-without-app",
      "/en/guides/restaurant-3d-useful-vs-gimmick",
      "/en/digital-restaurant-menu",
      "/en/vistaire-menu"
    ],
    cta: {
      eyebrow: "See the principles in context",
      title: "Let us look at your menu together",
      text: "Send us your current menu. We will tell you what to keep, what to clarify and which dishes to photograph first.",
      label: "Book a call",
      href: "/en/book-a-call"
    }
  },
  {
    key: "mobile-qr-without-app",
    locale: "fr",
    ...MOBILE_QR_WITHOUT_APP_FR,
    eyebrow: "Guide d’exploitation",
    metadataTitle: "Menu QR mobile sans application | Vistaire",
    metadataDescription:
      "Créer un menu QR sans application : où placer le code, quelle adresse choisir, comment garder la carte lisible et à jour, même quand le réseau est lent.",
    h1: "Un menu QR mobile sans application",
    dek:
      "Le client s’assoit, scanne le code et lit la carte. Aucune application, aucun compte. Pour que ce geste reste simple, il faut bien choisir le support, l’adresse, la taille du texte et la personne qui tient le menu à jour. Voici comment.",
    definition:
      "Un menu QR sans application est une page web que le client ouvre avec l’appareil photo de son téléphone. Le QR code contient une adresse qui ne change pas. La carte, elle, peut changer tous les jours sans que l’on réimprime le code.",
    cardTitle: "Le menu QR mobile sans application",
    cardDescription:
      "Du scan au navigateur : placement à table, lien stable, lisibilité, mises à jour, réseau et sécurité.",
    sections: [
      {
        id: "parcours",
        title: "Scanner, ouvrir, lire : le parcours du client",
        paragraphs: [
          "L’appareil photo reconnaît le code et propose un lien. Le client le touche, et la carte s’ouvre dans son navigateur. Il peut revenir en arrière, agrandir le texte ou envoyer le lien à un ami, comme sur n’importe quel site.",
          "Le premier écran montre le nom du restaurant et les catégories. Rien d’autre. Une demande de compte ou une bannière trop grande, et le client demande la carte papier."
        ],
        bullets: [
          "Le QR ouvre une adresse web reconnaissable.",
          "La page identifie le restaurant dès le premier écran.",
          "La carte ne demande ni compte ni installation.",
          "Les commandes normales du navigateur restent disponibles."
        ]
      },
      {
        id: "placement",
        title: "Où placer le QR code sur la table ?",
        paragraphs: [
          "Là où l’on peut le scanner sans déplacer un verre ni se pencher. Il lui faut du contraste, peu de reflets et un espace vide autour. Essayez-le le soir, avec la lumière du service.",
          "Une courte phrase suffit : « Scannez pour voir la carte. » L’équipe sait où sont les supports, remplace ceux qui sont abîmés et propose une carte imprimée à qui la préfère."
        ]
      },
      {
        id: "lien-stable",
        title: "Une adresse qui ne change pas",
        paragraphs: [
          "Le QR code mène à une adresse durable. Les plats, les prix et les saisons changent derrière elle. Un lien vers un fichier daté vous obligera à tout réimprimer à la première correction.",
          "Après chaque changement, ouvrez la carte avec un téléphone ordinaire, comme un client. Vérifiez aussi les codes déjà imprimés : ce sont eux que l’on scanne."
        ],
        table: {
          caption: "Séparer ce qui doit rester stable de ce qui doit évoluer",
          headers: ["Élément", "Rôle", "Contrôle utile"],
          rows: [
            ["QR imprimé", "Point d’entrée à table", "Scanner chaque lot avant installation."],
            ["Adresse publique", "Destination durable", "Surveiller les redirections et le certificat HTTPS."],
            ["Contenu", "Carte, prix et disponibilité", "Relire puis vérifier la version publique."],
            ["Carte imprimée", "Accès quand le scan ne convient pas", "Le garder à jour avec l’équipe de salle."]
          ]
        }
      },
      {
        id: "lisibilite",
        title: "Un texte que tout le monde peut lire",
        paragraphs: [
          "La carte se lit à la verticale, avec un texte contrasté et des boutons assez espacés pour le pouce. Les prix et les allergènes sont visibles sans chercher. Le client peut toujours agrandir la page.",
          "Un menu en image n’est pas lisible par un lecteur d’écran. Il faut du vrai texte, des titres dans l’ordre et des photos décrites. C’est utile aux clients, et aux moteurs de recherche."
        ],
        bullets: [
          "Une structure de titres logique et un seul titre principal.",
          "Des contrôles utilisables au clavier et avec les technologies d’assistance.",
          "Un contraste et une taille de texte adaptés à la salle.",
          "Aucune information essentielle enfermée dans une image."
        ]
      },
      {
        id: "reseau-repli",
        title: "Quand le réseau est lent",
        paragraphs: [
          "Un sous-sol, une terrasse, une salle pleine : la connexion varie. La page doit rester légère, et le texte apparaître avant les photos. Testez aux tables, pas au bureau.",
          "Gardez quelques cartes imprimées à jour. Un téléphone se décharge, un client préfère le papier. L’accueil ne dépend pas d’une batterie."
        ]
      },
      {
        id: "maintenance-securite",
        title: "Qui tient la carte à jour, et comment ?",
        paragraphs: [
          "Nommez les personnes qui peuvent modifier la carte. Une autre relit les prix et les allergènes avant la mise en ligne. L’adresse commence par https et porte un nom que le client reconnaît.",
          "Regardez aussi les supports. Un autocollant collé sur un QR code peut envoyer le client ailleurs. Un coup d’œil pendant la mise en place permet de le voir et de remplacer le support."
        ],
        bullets: [
          "Nommer les personnes autorisées à publier.",
          "Relire prix, disponibilité et allergènes avant la mise en ligne.",
          "Vérifier l’adresse proposée par les QR présents en salle.",
          "Prévoir un moyen documenté de corriger ou restaurer le contenu."
        ]
      }
    ],
    checklist: {
      title: "Avant de poser les QR codes sur les tables",
      introduction:
        "Faites l’essai en salle, avec la vraie lumière, le vrai réseau et plusieurs téléphones.",
      items: [
        "Le code est net, contrasté, dégagé et peu réfléchissant.",
        "Le scan propose le domaine attendu avant l’ouverture.",
        "La page identifie immédiatement le restaurant et la carte.",
        "Le menu reste lisible sans installer une application ni créer un compte.",
        "Le texte apparaît avant les photos ou médias plus lourds.",
        "Les changements utilisent la même adresse publique stable.",
        "L’équipe a quelques cartes imprimées à jour.",
        "Les QR physiques et les droits de publication sont revus régulièrement."
      ]
    },
    relatedTitle: "Approfondir le menu mobile",
    relatedPaths: [
      "/guides/anatomie-menu-digital-restaurant",
      "/guides/3d-restaurant-utile-vs-gadget",
      "/menu-qr-code-restaurant",
      "/menu-digital-sans-application"
    ],
    cta: {
      eyebrow: "Préparer le parcours de table",
      title: "Essayons votre menu QR à table",
      text: "Nous regardons avec vous le support, l’adresse et la carte, tels que vos clients les trouveront.",
      label: "Prendre rendez-vous",
      href: "/prendre-rendez-vous"
    }
  },
  {
    key: "mobile-qr-without-app",
    locale: "en",
    ...MOBILE_QR_WITHOUT_APP_EN,
    eyebrow: "Operations guide",
    metadataTitle: "Mobile QR menu without an app | Vistaire",
    metadataDescription:
      "Design a browser-based QR menu with thoughtful table placement, a stable link, readable content, practical maintenance, slow networks and security checks.",
    h1: "A mobile QR menu without an app",
    dek:
      "Guests sit down, scan the code and read the menu. No app, no account. To keep that gesture simple, a few things must be chosen well: the stand, the address, the size of the text and the person who keeps the menu current. Here is how.",
    definition:
      "An app-free QR menu is a web page guests open with their phone’s camera. The QR code holds an address that does not change. The menu itself can change every day without printing a new code.",
    cardTitle: "A mobile QR menu without an app",
    cardDescription:
      "From scan to browser: table placement, stable links, readability, maintenance, slow networks and security.",
    sections: [
      {
        id: "journey",
        title: "Scan, open, read: the guest’s path",
        paragraphs: [
          "The camera recognizes the code and offers a link. The guest taps it, and the menu opens in the browser. They can go back, enlarge the text or send the link to a friend, as on any website.",
          "The first screen shows the restaurant’s name and the categories. Nothing else. One account request or one oversized banner, and the guest asks for the printed menu."
        ],
        bullets: [
          "The QR opens a recognizable web address.",
          "The first screen identifies the restaurant.",
          "The menu asks for neither an account nor an installation.",
          "Normal browser controls remain available."
        ]
      },
      {
        id: "placement",
        title: "Where should the QR code sit on the table?",
        paragraphs: [
          "Where guests can scan it without moving a glass or leaning over. It needs contrast, little glare and clear space around it. Try it in the evening, in the light of service.",
          "One short line is enough: \"Scan to see the menu.\" The team knows where the stands are, replaces damaged ones and offers a printed menu to anyone who prefers it."
        ]
      },
      {
        id: "stable-link",
        title: "An address that does not change",
        paragraphs: [
          "The QR code leads to a lasting address. Dishes, prices and seasons change behind it. A link to a dated file will force you to reprint everything at the first correction.",
          "After every change, open the menu on an ordinary phone, like a guest. Check the codes already printed too: those are the ones people scan."
        ],
        table: {
          caption: "Separate what stays stable from what changes",
          headers: ["Element", "Role", "Useful control"],
          rows: [
            ["Printed QR", "Entry point at the table", "Scan every print batch before placement."],
            ["Public address", "Durable destination", "Review redirects and the HTTPS certificate."],
            ["Content", "Menu, prices and availability", "Proofread, publish, then check the public version."],
            ["Alternative", "Access when scanning is unsuitable", "Keep it current with the service team."]
          ]
        }
      },
      {
        id: "readability",
        title: "Text everyone can read",
        paragraphs: [
          "The menu reads vertically, with contrasted text and buttons spaced for a thumb. Prices and allergens are visible without searching. Guests can always enlarge the page.",
          "A screen reader cannot read a menu saved as an image. It needs real text, headings in order and described photos. That helps guests, and search engines."
        ],
        bullets: [
          "A logical heading structure with one main heading.",
          "Controls that work with keyboards and assistive technology.",
          "Text size and contrast suited to dining-room conditions.",
          "No essential information trapped inside an image."
        ]
      },
      {
        id: "network-fallback",
        title: "When the network is slow",
        paragraphs: [
          "A basement, a terrace, a full room: the connection varies. The page should stay light, and text should appear before photos. Test it at the tables, not in the office.",
          "Keep a few printed menus current. A phone runs out of power, a guest prefers paper. A welcome does not depend on a battery."
        ]
      },
      {
        id: "maintenance-security",
        title: "Who keeps the menu current, and how?",
        paragraphs: [
          "Name the people who can edit the menu. Someone else reviews prices and allergens before they go live. The address starts with https and carries a name guests recognize.",
          "Look at the stands too. A sticker placed over a QR code can send guests elsewhere. A glance while setting the tables is enough to spot it and replace the stand."
        ],
        bullets: [
          "Name the people allowed to publish.",
          "Review prices, availability and allergen notes before release.",
          "Check the address proposed by codes in the dining room.",
          "Document how to correct or restore menu content."
        ]
      }
    ],
    checklist: {
      title: "Before placing QR codes on the tables",
      introduction:
        "Try it in the dining room, with the real light, the real network and several phones.",
      items: [
        "The code is sharp, high-contrast, unobstructed and low-glare.",
        "The scan proposes the expected domain before opening.",
        "The page immediately identifies the restaurant and menu.",
        "Guests can read without installing an app or creating an account.",
        "Text appears before heavier photographs or media.",
        "Menu changes keep the same stable public address.",
        "Staff know the alternative and keep it current.",
        "Physical codes and publishing permissions receive regular review."
      ]
    },
    relatedTitle: "Go deeper on the mobile menu",
    relatedPaths: [
      "/en/guides/digital-restaurant-menu-anatomy",
      "/en/guides/restaurant-3d-useful-vs-gimmick",
      "/en/qr-code-restaurant-menu",
      "/en/digital-menu-without-app"
    ],
    cta: {
      eyebrow: "Prepare the table journey",
      title: "Let us try your QR menu at the table",
      text: "We look at the stand, the address and the menu with you, as your guests will find them.",
      label: "Book a call",
      href: "/en/book-a-call"
    }
  },
  {
    key: "restaurant-3d-decision",
    locale: "fr",
    ...RESTAURANT_3D_DECISION_FR,
    eyebrow: "Guide de décision",
    metadataTitle: "3D au restaurant : utile ou gadget ? | Vistaire",
    metadataDescription:
      "Décider quels plats méritent la 3D avec un cadre concret : utilité pour le choix, qualité du modèle, poids des fichiers, photos et compatibilité.",
    h1: "La 3D au restaurant : utile ou gadget ?",
    dek:
      "Un dessert monté gagne à être vu de tous les côtés. Une soupe, rarement. La 3D est utile quand elle montre ce qu’une photo cache. Elle devient un gadget quand elle fait attendre le client ou promet un plat qui n’arrive pas ainsi à table. Ce guide aide à faire le tri.",
    definition:
      "La 3D au restaurant montre un plat en volume, que le client fait tourner sur son téléphone. Elle est utile si elle aide à comprendre la taille, la hauteur ou le dressage, si elle ressemble au plat servi et si la carte reste complète sans elle.",
    cardTitle: "La 3D au restaurant : utile ou gadget ?",
    cardDescription:
      "Un cadre de décision pour choisir les plats, limiter le poids des modèles et préserver une excellente expérience sans 3D.",
    sections: [
      {
        id: "question",
        title: "Commencer par la question du client",
        paragraphs: [
          "Le dessert est-il grand ? Le plateau suffit-il pour deux ? Comment ce plat est-il monté ? Si la 3D répond à une question comme celles-là, elle a sa place.",
          "Si la seule réponse est « attirer l’attention », gardez la photo. L’effet passe, l’attente reste. Le plat doit donner envie, pas la technologie."
        ],
        bullets: [
          "Quelle question concrète le modèle aide-t-il à résoudre?",
          "Le dressage réel est-il assez stable pour être représenté fidèlement?",
          "Le plat est-il important dans le récit et le service du restaurant?",
          "La fiche reste-t-elle complète si la 3D n’est jamais ouverte?"
        ]
      },
      {
        id: "cas-positifs",
        title: "Les plats qui gagnent à être vus en 3D",
        paragraphs: [
          "Ceux qui ont une forme : une pièce montée, un plateau de fruits de mer, un burger généreux, un dessert à étages. En tournant autour, le client voit la taille et les détails qu’une photo laisse de côté.",
          "Les signatures aussi, si la cuisine les dresse toujours de la même façon. Le modèle montre alors le vrai plat, et le client reconnaît ce qu’il a choisi."
        ]
      },
      {
        id: "cas-negatifs",
        title: "Les plats qui préfèrent une photo",
        paragraphs: [
          "Une soupe, une sauce, un plat du jour : leur beauté tient à la couleur, à la brillance et à la lumière. Une bonne photo les montre mieux, et se refait plus vite quand le dressage change.",
          "Inutile de mettre toute la carte en 3D. Chaque modèle se prépare, se vérifie et se met à jour. Un plat en photo n’est pas un plat moins important."
        ],
        table: {
          caption: "Choisir le média selon l’information recherchée",
          headers: ["Situation", "Média principal", "Raison"],
          rows: [
            ["Volume ou assemblage distinctif", "3D sélective", "Plusieurs angles rendent la structure compréhensible."],
            ["Texture, brillance ou couleur", "Photographie", "La lumière réelle traduit mieux la matière."],
            ["Composition simple", "Texte et photo", "L’interaction n’ajoute pas d’information décisive."],
            ["Dressage très variable", "Photo maintenue", "Elle peut être renouvelée avec moins d’ambiguïté."]
          ]
        }
      },
      {
        id: "performance",
        title: "La carte d’abord, la 3D ensuite",
        paragraphs: [
          "Le nom, le prix, les allergènes et la photo s’affichent tout de suite. Certains modèles peuvent se télécharger en arrière-plan pendant la lecture de la carte. Le client choisit quand ouvrir la vue 3D.",
          "Pendant la préparation du modèle, le client continue de lire. Si le modèle ne s’ouvre pas, la fiche reste entière."
        ],
        bullets: [
          "Limiter le volume des téléchargements en arrière-plan.",
          "Dimensionner et contrôler chaque fichier avant publication.",
          "Montrer un état de chargement compréhensible et non bloquant.",
          "Mesurer sur le réseau et les téléphones réellement ciblés."
        ]
      },
      {
        id: "repli-compatibilite",
        title: "Et sur un téléphone plus ancien ?",
        paragraphs: [
          "La photo est toujours là. Elle sert les téléphones anciens, les connexions lentes et les clients qui préfèrent simplement regarder. Personne ne tombe sur un cadre vide.",
          "La réalité augmentée va plus loin : elle pose le plat sur la table, à travers l’appareil photo. Elle dépend du téléphone. C’est un plaisir de plus, jamais une étape obligée."
        ]
      },
      {
        id: "gouvernance",
        title: "Quand le plat change",
        paragraphs: [
          "Nouvelle garniture, nouvelle assiette : le modèle montre-t-il encore le bon plat ? Si ce n’est plus le cas, il faut le refaire ou le retirer. Même pour une signature.",
          "Quelques plats suivis de près valent mieux qu’une longue galerie oubliée. Décidez avec la cuisine et la salle, et revoyez la sélection à chaque nouvelle carte."
        ]
      }
    ],
    checklist: {
      title: "Ce plat mérite-t-il la 3D ?",
      introduction:
        "Si vous répondez oui à toutes ces lignes, allez-y. Sinon, une belle photo fera mieux.",
      items: [
        "Le modèle répond à une vraie question du client.",
        "La forme du plat apporte plus que sa seule couleur ou texture.",
        "Le dressage réel est suffisamment stable et fidèle au modèle.",
        "Le plat reste entièrement compréhensible sans ouvrir la 3D.",
        "Le client choisit quand ouvrir la vue 3D.",
        "Une photo reste visible sur chaque appareil.",
        "Le fichier est contrôlé sur les téléphones et réseaux ciblés.",
        "Une personne sait quand revoir, remplacer ou retirer le modèle."
      ]
    },
    relatedTitle: "Replacer la 3D dans l’expérience complète",
    relatedPaths: [
      "/guides/anatomie-menu-digital-restaurant",
      "/guides/menu-qr-mobile-sans-application",
      "/menu-3d-ar-restaurant",
      "/demo"
    ],
    cta: {
      eyebrow: "Décider avant de produire",
      title: "Choisissons vos plats en 3D",
      text: "Montrez-nous votre carte. Nous repérons avec vous les plats qui gagnent à être vus de tous les côtés. Jusqu’à cinq sont compris.",
      label: "Prendre rendez-vous",
      href: "/prendre-rendez-vous"
    }
  },
  {
    key: "restaurant-3d-decision",
    locale: "en",
    ...RESTAURANT_3D_DECISION_EN,
    eyebrow: "Decision guide",
    metadataTitle: "Restaurant 3D: useful or gimmick? | Vistaire",
    metadataDescription:
      "Decide which dishes merit 3D using a practical framework for guest value, model fidelity, file size, photos, device compatibility and upkeep.",
    h1: "Restaurant 3D: useful tool or gimmick?",
    dek:
      "A layered dessert is worth seeing from every side. A soup, rarely. 3D is useful when it shows what a photo hides. It becomes a gimmick when it keeps guests waiting or promises a dish that does not reach the table that way. This guide helps you decide.",
    definition:
      "Restaurant 3D shows a dish in volume, which guests turn on their phone. It is useful if it helps them understand size, height or plating, if it looks like the dish served and if the menu stays complete without it.",
    cardTitle: "Restaurant 3D: useful tool or gimmick?",
    cardDescription:
      "A decision framework for choosing dishes, keeping model files small and preserving a complete experience without 3D.",
    sections: [
      {
        id: "question",
        title: "Start with the guest’s question",
        paragraphs: [
          "How big is the dessert? Is the platter enough for two? How is this dish built? If 3D answers a question like these, it has a place.",
          "If the only answer is \"to attract attention\", keep the photo. The effect fades, the wait remains. The dish should create the craving, not the technology."
        ],
        bullets: [
          "Which concrete guest question does the model answer?",
          "Is the real plating consistent enough to represent faithfully?",
          "Does the dish matter to the restaurant’s story and service?",
          "Is the dish page complete if nobody opens the model?"
        ]
      },
      {
        id: "positive-cases",
        title: "Dishes worth seeing in 3D",
        paragraphs: [
          "Those with a shape: a tiered cake, a seafood platter, a generous burger, a layered dessert. By turning around it, guests see the size and the details a photo leaves out.",
          "Signatures too, if the kitchen always plates them the same way. The model then shows the real dish, and guests recognize what they chose."
        ]
      },
      {
        id: "negative-cases",
        title: "Dishes that prefer a photo",
        paragraphs: [
          "A soup, a sauce, a dish of the day: their beauty lies in colour, shine and light. A good photo shows them better, and is quicker to redo when the plating changes.",
          "There is no need to put the whole menu in 3D. Every model has to be prepared, checked and updated. A dish shown in a photo is not a lesser dish."
        ],
        table: {
          caption: "Choose media according to the information needed",
          headers: ["Situation", "Primary medium", "Reason"],
          rows: [
            ["Distinctive volume or assembly", "Selective 3D", "Multiple angles make structure understandable."],
            ["Texture, shine or colour", "Photography", "Real light communicates material more faithfully."],
            ["Simple composition", "Text and photo", "Interaction does not add decisive information."],
            ["Highly variable plating", "Maintained photo", "It can be renewed with less ambiguity."]
          ]
        }
      },
      {
        id: "performance",
        title: "The menu first, 3D second",
        paragraphs: [
          "The name, price, allergens and photo appear right away. Some models may download in the background as guests browse. Guests choose when to open the 3D view.",
          "While the model is prepared, guests keep reading. If it does not open, the page is still complete."
        ],
        bullets: [
          "Limit the amount of data downloaded in the background.",
          "Prepare and inspect every file before publishing.",
          "Show a clear, non-blocking loading state.",
          "Measure on the networks and phones the restaurant actually targets."
        ]
      },
      {
        id: "fallback-compatibility",
        title: "What about an older phone?",
        paragraphs: [
          "The photo is always there. It serves older phones, slow connections and guests who simply prefer to look. Nobody lands on an empty frame.",
          "Augmented reality goes further: it places the dish on the table, through the camera. It depends on the phone. It is one more pleasure, never a required step."
        ]
      },
      {
        id: "governance",
        title: "When the dish changes",
        paragraphs: [
          "New garnish, new plate: does the model still show the right dish? If not, it has to be redone or removed. Even for a signature.",
          "A few dishes, closely followed, are better than a long forgotten gallery. Decide with the kitchen and the dining room, and review the selection with every new menu."
        ]
      }
    ],
    checklist: {
      title: "Does this dish deserve 3D?",
      introduction:
        "If you answer yes to every line, go ahead. If not, a good photo will do better.",
      items: [
        "The model answers a real guest question.",
        "The dish’s form contributes more than colour or texture alone.",
        "The served plating is stable and faithful to the model.",
        "The dish remains fully understandable without opening 3D.",
        "Guests choose when to open the 3D view.",
        "An optimized photograph works on every device.",
        "The file is checked on target phones and network conditions.",
        "Someone knows when to review, replace or remove the model."
      ]
    },
    relatedTitle: "Place 3D within the complete experience",
    relatedPaths: [
      "/en/guides/digital-restaurant-menu-anatomy",
      "/en/guides/mobile-qr-menu-without-app",
      "/en/3d-ar-restaurant-menu",
      "/en/vistaire-menu"
    ],
    cta: {
      eyebrow: "Decide before producing",
      title: "Let us choose your dishes in 3D",
      text: "Show us your menu. Together, we find the dishes worth seeing from every side. Up to five are included.",
      label: "Book a call",
      href: "/en/book-a-call"
    }
  }
];

export function getEditorialGuide(
  key: EditorialGuideKey,
  locale: EditorialGuideLocale = "fr"
): EditorialGuide {
  const guide = EDITORIAL_GUIDES.find(
    (candidate) => candidate.key === key && candidate.locale === locale
  );

  if (!guide) {
    throw new Error(`Unknown editorial guide: ${key} (${locale})`);
  }

  return guide;
}

export function getEditorialGuides(
  locale: EditorialGuideLocale = "fr"
): EditorialGuide[] {
  return EDITORIAL_GUIDES.filter((guide) => guide.locale === locale);
}

export function getEditorialGuideByPath(path: string): EditorialGuide | null {
  return EDITORIAL_GUIDES.find((guide) => guide.path === path) ?? null;
}
