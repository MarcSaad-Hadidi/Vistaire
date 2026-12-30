import type { Locale } from "./i18n.ts";

export type SeoPageSlug =
  | "menu-digital-restaurant"
  | "menu-qr-code-restaurant"
  | "menu-3d-ar-restaurant"
  | "menu-pdf-vs-menu-digital";

type SeoSection = {
  heading: string;
  body: string[];
  points?: string[];
};

type ComparisonRow = {
  label: string;
  before: string;
  after: string;
};

export type SeoPageData = {
  locale?: Locale;
  slug: SeoPageSlug;
  path: string;
  metadataTitle: string;
  metadataDescription: string;
  cardDescription: string;
  relatedDescription: string;
  eyebrow: string;
  footerLabel?: string;
  linkTitle?: string;
  h1: string;
  answer: string[];
  takeaway: {
    heading: string;
    text: string;
  };
  visualImage: {
    src: string;
    alt: string;
  };
  sections: SeoSection[];
  comparison: {
    heading: string;
    beforeLabel: string;
    afterLabel: string;
    rows: ComparisonRow[];
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  service: {
    name: string;
    serviceType: string;
    description: string;
  };
  primaryCta: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
};

export const SEO_PAGES: SeoPageData[] = [
  {
    slug: "menu-digital-restaurant",
    path: "/menu-digital-restaurant",
    metadataTitle: "Menu digital et numérique pour restaurant | Vistaire",
    metadataDescription:
      "Menu digital pour restaurant : une carte numérique et interactive avec photos prises sur place, prix, allergènes, langues et plats en 3D. Conçu à Montréal.",
    cardDescription:
      "Une carte numérique avec photos, prix, allergènes et plats en 3D, à ouvrir sur le téléphone.",
    relatedDescription:
      "Ce que contient un menu numérique, comment il s'ouvre et comment il évolue.",
    eyebrow: "Menu digital restaurant",
    footerLabel: "Menu digital restaurant",
    linkTitle: "Menu digital et numérique pour restaurant",
    h1: "Le menu digital, à l'image de votre restaurant.",
    answer: [
      "Un menu digital de restaurant, aussi appelé menu numérique ou menu électronique, est une carte que le client ouvre sur son téléphone, souvent avec un QR code posé sur la table. Il présente les plats, les prix, les photos et les allergènes, sans application à télécharger.",
      "Vistaire crée le vôtre. Nous photographions vos plats sur place, composons la carte à votre image et la mettons en ligne. Jusqu'à cinq plats se découvrent en 3D."
    ],
    takeaway: {
      heading: "À retenir",
      text:
        "Un bon menu digital se lit sans zoomer, montre les plats, affiche les prix et les allergènes, et change sans réimpression. Avec Vistaire, il est conçu et entretenu pour vous."
    },
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Homard bleu présenté sur une fiche de menu digital Vistaire"
    },
    sections: [
      {
        heading: "Qu'est-ce qu'un menu digital pour restaurant ?",
        body: [
          "C'est votre carte, composée pour un écran de téléphone. Le client parcourt les catégories, ouvre un plat, voit sa photo, lit son prix et ses allergènes.",
          "Un PDF reproduit une page imprimée. Un menu interactif suit le geste du client : il touche, il découvre, il revient à la carte."
        ],
        points: [
          "S'ouvre avec un QR code, dans le navigateur",
          "Une fiche pour chaque plat",
          "Plusieurs langues et plusieurs devises"
        ]
      },
      {
        heading: "Chaque plat a son histoire. Montrez-la.",
        body: [
          "Une cuisson, une matière, une couleur : la photo le dit avant les mots. Vistaire vient photographier vos plats au restaurant, puis leur donne la place qu'ils méritent.",
          "Pour vos signatures, la 3D laisse le client tourner autour de l'assiette. Le reste de la carte demeure simple et rapide à lire."
        ]
      }
    ],
    comparison: {
      heading: "PDF, page simple ou menu digital Vistaire ?",
      beforeLabel: "PDF ou page simple",
      afterLabel: "Vistaire",
      rows: [
        {
          label: "Lecture sur téléphone",
          before: "Une page à agrandir ou une longue liste.",
          after: "Des catégories claires et une fiche par plat."
        },
        {
          label: "Photos",
          before: "À fournir et à placer vous-même.",
          after: "Prises au restaurant par Vistaire."
        },
        {
          label: "Mise à jour",
          before: "Un fichier à refaire et à republier.",
          after: "Les plats et les prix changent, le QR code reste."
        }
      ]
    },
    faq: [
      {
        question: "Quelle est la différence entre un menu digital et un menu numérique ?",
        answer:
          "Aucune. Menu digital, menu numérique et menu électronique désignent la même chose : une carte de restaurant consultée sur un écran, le plus souvent un téléphone."
      },
      {
        question: "Combien coûte un menu digital pour restaurant ?",
        answer:
          "Avec Vistaire, à partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Le prix comprend les photos sur place, le menu, le QR code, l'hébergement, la maintenance et jusqu'à cinq plats en 3D."
      },
      {
        question: "Le client doit-il télécharger une application ?",
        answer:
          "Non. Le menu Vistaire s'ouvre dans le navigateur du téléphone après le scan du QR code."
      },
      {
        question: "Comment le restaurant met-il la carte à jour ?",
        answer:
          "Les outils de gestion Vistaire permettent de modifier les catégories, les plats, les prix, les descriptions et les informations déclarées par le restaurant."
      },
      {
        question: "Qui prend les photos des plats ?",
        answer:
          "Vistaire, directement au restaurant. La prise de vue fait partie de la mise en place."
      },
      {
        question: "Où les allergènes apparaissent-ils ?",
        answer:
          "Les allergènes déclarés par le restaurant peuvent apparaître sur la fiche du plat. Pour un besoin alimentaire sensible, le client doit aussi confirmer l'information avec l'équipe en salle."
      },
      {
        question: "Tous les plats ont-ils besoin de 3D ou d'AR ?",
        answer:
          "Non. Vistaire réserve la 3D aux plats signatures, ceux qui gagnent à être vus sous tous les angles. Une fiche avec photo suffit pour les autres."
      },
      {
        question: "Un menu digital remplace-t-il la carte papier ?",
        answer:
          "Il peut la remplacer ou l'accompagner à table. Vous choisissez ce qui convient à votre service et à vos clients."
      }
    ],
    service: {
      name: "Menu digital restaurant Vistaire",
      serviceType: "Menu digital et numérique pour restaurants",
      description:
        "Création de menus digitaux pour restaurants : photos sur place, fiches plats, prix, allergènes, plusieurs langues et plats en 3D."
    },
    primaryCta: {
      href: "/demo",
      label: "Explorer le menu exemple"
    },
    secondaryCta: {
      href: "/apercu-restaurateur",
      label: "Voir l'aperçu restaurateur"
    }
  },
  {
    slug: "menu-qr-code-restaurant",
    path: "/menu-qr-code-restaurant",
    metadataTitle: "Menu QR code pour restaurant | Vistaire",
    metadataDescription:
      "Menu QR code pour restaurant : le client scanne, la carte s'ouvre. Photos prises sur place, prix, allergènes, plats en 3D et supports de table en bois.",
    cardDescription:
      "Le client scanne, la carte s'ouvre. Sans PDF, sans application, avec les supports pour vos tables.",
    relatedDescription:
      "Du QR code sur la table à la fiche du plat : tout le parcours du client.",
    eyebrow: "Menu QR code restaurant",
    footerLabel: "Menu QR code restaurant",
    linkTitle: "Menu QR code pour restaurant, sans application",
    h1: "Menu QR code pour restaurant. Un scan, toute votre carte.",
    answer: [
      "Un menu QR code permet au client de scanner un code posé sur la table et d'ouvrir la carte du restaurant sur son téléphone. Avec Vistaire, il découvre une carte complète, avec photos, prix et allergènes. Aucun PDF à agrandir, aucune application à installer.",
      "Vistaire s'occupe de l'ensemble : les photos de vos plats, le menu, le QR code et, si vous le souhaitez, jusqu'à 20 supports en bois ou en acrylique pour vos tables."
    ],
    takeaway: {
      heading: "En résumé",
      text:
        "Le QR code ouvre la porte. Ce qui compte, c'est la carte derrière : lisible, photographiée, à jour, et présentée sur un support qui va avec votre table."
    },
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Ravioles au chèvre et au miel ouvertes depuis un menu QR code Vistaire"
    },
    sections: [
      {
        heading: "Que voit le client après le scan ?",
        body: [
          "Votre carte, tout de suite. Les catégories se suivent, chaque plat s'ouvre sur sa photo, son prix, sa description et ses allergènes.",
          "Le client change de langue ou de devise sans demander. L'équipe garde son temps pour l'accueil et le conseil."
        ],
        points: [
          "Appareil photo du téléphone, rien à installer",
          "Photos, prix et allergènes sur la fiche du plat",
          "Jusqu'à 5 plats à découvrir en 3D"
        ]
      },
      {
        heading: "Un support choisi comme le reste de la table",
        body: [
          "Bois sculpté, format carré, plaque d'acrylique ou présentation horizontale : quatre collections portent votre QR code. La maquette est validée avec vous avant la fabrication.",
          "Vous avez déjà vos supports ou une carte papier ? Vistaire Digital vous remet le QR code en fichier, prêt à imprimer."
        ]
      }
    ],
    comparison: {
      heading: "QR code vers un PDF ou menu QR code Vistaire ?",
      beforeLabel: "QR code vers un PDF",
      afterLabel: "Menu QR code Vistaire",
      rows: [
        {
          label: "Après le scan",
          before: "Un fichier à agrandir et à déplacer.",
          after: "Une carte composée pour le téléphone."
        },
        {
          label: "Changer un prix",
          before: "Refaire le fichier, puis le republier.",
          after: "Modifier le prix. Le QR code reste le même."
        },
        {
          label: "Sur la table",
          before: "Un code imprimé à prévoir vous-même.",
          after: "Des supports en bois ou en acrylique, selon la collection."
        }
      ]
    },
    faq: [
      {
        question: "Comment créer un menu QR code pour un restaurant ?",
        answer:
          "Il faut une carte en ligne à une adresse stable, puis un QR code qui ouvre cette adresse. Vistaire fait les deux : photos sur place, mise en page, validation avec vous, QR code et mise en ligne."
      },
      {
        question: "Combien coûte un menu QR code ?",
        answer:
          "Un générateur gratuit peut suffire pour un simple PDF. Avec Vistaire, le service complet commence à 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les collections avec supports commencent à 2 000 $ CAD."
      },
      {
        question: "Le client doit-il installer une application ?",
        answer:
          "Non. L'appareil photo du téléphone lit le code et la carte s'ouvre dans le navigateur."
      },
      {
        question: "Faut-il un QR code par table ou un seul suffit ?",
        answer:
          "Un support par table évite d'attendre ou de se déplacer. Tous peuvent ouvrir la même carte."
      },
      {
        question: "Le QR code change-t-il quand la carte change ?",
        answer:
          "Non. Il garde la même adresse. Vous changez un plat ou un prix sans rien réimprimer."
      },
      {
        question: "Le client doit-il être connecté au Wi-Fi du restaurant ?",
        answer:
          "Non. Le menu s'ouvre avec la connexion mobile du client, comme n'importe quelle page web."
      },
      {
        question: "Que se passe-t-il si le client n'a pas de téléphone intelligent ?",
        answer:
          "Gardez quelques cartes papier. Le menu QR code les accompagne très bien."
      }
    ],
    service: {
      name: "Menu QR code Vistaire",
      serviceType: "Menu QR code pour restaurants",
      description:
        "Menu QR code clé en main : photos sur place, carte mobile, QR code personnalisé et supports de table en bois ou en acrylique."
    },
    primaryCta: {
      href: "/demo",
      label: "Tester le QR menu exemple"
    },
    secondaryCta: {
      href: "/support-menu-qr-code-restaurant",
      label: "Voir les supports"
    }
  },
  {
    slug: "menu-3d-ar-restaurant",
    path: "/menu-3d-ar-restaurant",
    metadataTitle: "Menu 3D pour restaurant et réalité augmentée | Vistaire",
    metadataDescription:
      "Menu 3D pour restaurant : le client tourne autour du plat et le voit en réalité augmentée sur téléphone compatible. Jusqu'à 5 plats en 3D compris.",
    cardDescription:
      "Quand la 3D aide à choisir un plat, quand une photo suffit, et comment elle s'ouvre à table.",
    relatedDescription:
      "Les plats en volume, sur le téléphone du client, sans ralentir la carte.",
    eyebrow: "3D/AR restaurant",
    footerLabel: "Menu 3D / AR restaurant",
    linkTitle: "3D utile vs gadget : quand l'activer",
    h1: "Menu 3D pour restaurant. Le plat, sous tous les angles.",
    answer: [
      "Un menu 3D pour restaurant permet au client de tourner autour d'un plat sur son téléphone avant de le commander. Sur un appareil compatible, la réalité augmentée pose ce plat devant lui, sur sa propre table. Avec Vistaire, tout s'ouvre dans le navigateur, sans application, à partir du QR code.",
      "Jusqu'à cinq plats en 3D sont compris dans chaque collection. Les autres gardent leur photo, leur prix et leurs informations. Les modèles peuvent se télécharger en arrière-plan pendant la lecture de la carte. Le client choisit quand ouvrir la vue 3D."
    ],
    takeaway: {
      heading: "À retenir",
      text:
        "La 3D sert quand le volume, la hauteur ou le dressage aide à choisir. Quelques plats bien choisis suffisent. Le reste de la carte vit très bien en photo."
    },
    visualImage: {
      src: "/images/demo/dishes/maison-elyse-n1.png",
      alt: "Plat signature à découvrir en 3D dans un menu Vistaire"
    },
    sections: [
      {
        heading: "Quels plats montrer en 3D ?",
        body: [
          "Un dessert monté, un plateau à partager, une signature au dressage précis : leur forme raconte ce qu'une photo de face cache.",
          "Une soupe ou une salade n'y gagne rien. Une belle photo suffit, et elle s'ouvre plus vite."
        ],
        points: [
          "Signatures au dressage travaillé",
          "Desserts et cocktails",
          "Plats à partager, pour en voir la taille"
        ]
      },
      {
        heading: "Comment le client voit-il un plat en 3D ?",
        body: [
          "Il scanne le QR code, ouvre la fiche du plat et touche la vue 3D. Il tourne le plat avec le doigt.",
          "Si son téléphone le permet, il touche ensuite la réalité augmentée. Le plat apparaît sur sa table, à travers l'appareil photo."
        ]
      }
    ],
    comparison: {
      heading: "Photo ou 3D ?",
      beforeLabel: "Photo",
      afterLabel: "3D et réalité augmentée",
      rows: [
        {
          label: "Ce qu'on voit",
          before: "Un angle, celui du photographe.",
          after: "Tous les angles, au choix du client."
        },
        {
          label: "Pour quels plats",
          before: "Toute la carte.",
          after: "Jusqu'à cinq plats, choisis avec vous."
        },
        {
          label: "Sur quel téléphone",
          before: "Tous.",
          after: "3D dans un navigateur récent. Réalité augmentée selon l'appareil."
        }
      ]
    },
    faq: [
      {
        question: "Qu'est-ce qu'un menu 3D pour restaurant ?",
        answer:
          "C'est un menu en ligne où certains plats s'ouvrent en volume. Le client les fait tourner sur son téléphone, puis peut les voir en réalité augmentée si l'appareil est compatible."
      },
      {
        question: "La réalité augmentée fonctionne-t-elle sur tous les téléphones ?",
        answer:
          "Non. Elle dépend de l'appareil et de son système. La fiche du plat, elle, reste complète partout."
      },
      {
        question: "Faut-il installer une application pour voir les plats en 3D ?",
        answer:
          "Non. La vue 3D s'ouvre dans le navigateur du téléphone."
      },
      {
        question: "La 3D ralentit-elle le menu ?",
        answer:
          "Le client peut lire la carte sans attendre la 3D. Certains modèles se téléchargent en arrière-plan pour s'afficher plus vite à l'ouverture."
      },
      {
        question: "Combien coûte un menu 3D pour restaurant ?",
        answer:
          "Jusqu'à cinq plats en 3D sont compris dans chaque collection Vistaire. La mise en place commence à 1 500 $ CAD, puis 200 $ CAD par mois, avant taxes."
      },
      {
        question: "La 3D remplace-t-elle les photos ?",
        answer:
          "Non. La fiche garde toujours sa photo, son texte, son prix et ses allergènes. La 3D s'ajoute quand elle aide à comprendre le plat."
      }
    ],
    service: {
      name: "Menu 3D/AR Vistaire",
      serviceType: "Plats en 3D et en réalité augmentée pour menus de restaurants",
      description:
        "Plats en 3D et en réalité augmentée pour menus de restaurants, avec une fiche complète sur tous les téléphones."
    },
    primaryCta: {
      href: "/demo",
      label: "Voir une fiche plat"
    },
    secondaryCta: {
      href: "/menu-digital-restaurant",
      label: "Revenir au menu digital"
    }
  },
  {
    slug: "menu-pdf-vs-menu-digital",
    path: "/menu-pdf-vs-menu-digital",
    metadataTitle: "Menu PDF vs menu digital restaurant | Vistaire",
    metadataDescription:
      "Menu PDF ou menu digital pour restaurant ? Comparez la lecture sur téléphone, les photos, les allergènes, les mises à jour et le coût réel.",
    cardDescription:
      "Zoom, page fixe, fichier à refaire : ce qui change quand la carte est faite pour le téléphone.",
    relatedDescription:
      "PDF acceptable parfois, insuffisant à table : la différence concrète avec une carte digitale.",
    eyebrow: "PDF ou digital",
    footerLabel: "PDF vs menu digital",
    linkTitle: "Un PDF n'est pas un menu digital",
    h1: "Un PDF n'est pas un menu digital.",
    answer: [
      "Un menu PDF est un document à mise en page fixe, fait pour être imprimé. Un menu digital est une page faite pour le téléphone, avec des catégories, une fiche par plat, des photos et des prix faciles à lire. Le QR code peut ouvrir l'un ou l'autre : ce qui change, c'est ce que le client trouve après le scan.",
      "Un PDF suffit pour une carte courte qui change peu. Un menu digital devient préférable quand vous voulez montrer les plats, afficher les allergènes, proposer plusieurs langues ou modifier un prix sans refaire un document."
    ],
    takeaway: {
      heading: "Réponse directe",
      text:
        "Gardez le PDF pour imprimer. Choisissez un menu digital pour la table : il se lit sans agrandir, montre les plats et change sans refaire le fichier."
    },
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Dessert présenté dans un menu digital plutôt que dans un PDF"
    },
    sections: [
      {
        heading: "Ce que le PDF fait bien",
        body: [
          "Il est facile à créer, fidèle à la carte imprimée et simple à envoyer. Pour un traiteur, un événement ou une carte d'une page, il rend service.",
          "Sur un téléphone, il montre ses limites : petits caractères, colonnes, allergènes loin du plat."
        ]
      },
      {
        heading: "Ce que le menu digital ajoute",
        body: [
          "Le client touche une catégorie, ouvre un plat, voit sa photo et son prix. Il change de langue sans changer de carte.",
          "Vistaire photographie les plats chez vous, compose la carte et prépare, si vous le souhaitez, des supports en bois ou en acrylique pour vos tables."
        ],
        points: [
          "Lecture sans agrandir",
          "Une photo et une fiche par plat",
          "Plusieurs langues dans la même carte"
        ]
      }
    ],
    comparison: {
      heading: "Menu PDF ou menu digital ?",
      beforeLabel: "Menu PDF",
      afterLabel: "Menu digital Vistaire",
      rows: [
        {
          label: "Sur téléphone",
          before: "Une page fixe, à agrandir.",
          after: "Une carte organisée pour l'écran."
        },
        {
          label: "Quand un prix change",
          before: "Un document à refaire et à republier.",
          after: "Une ligne à modifier."
        },
        {
          label: "Photos et allergènes",
          before: "Selon la place disponible sur la page.",
          after: "Sur la fiche de chaque plat."
        }
      ]
    },
    faq: [
      {
        question: "Quelle différence entre un PDF et un menu digital ?",
        answer:
          "Un PDF est un document à mise en page fixe. Un menu digital organise la carte pour l'écran du téléphone avec des catégories, des fiches plats et une navigation dédiée."
      },
      {
        question: "Pourquoi la lecture d'un PDF peut-elle gêner sur mobile ?",
        answer:
          "La page conserve ses dimensions de document. Selon sa mise en page, le client peut devoir zoomer, se déplacer dans la page ou chercher une information dans un texte réduit."
      },
      {
        question: "Un QR code transforme-t-il un PDF en menu digital ?",
        answer:
          "Non. Le QR code facilite l'accès au fichier, mais la destination reste un document fixe si le lien ouvre un PDF."
      },
      {
        question: "Que se passe-t-il quand la carte change ?",
        answer:
          "Le PDF doit être exporté et remplacé pour intégrer les changements. Une carte Vistaire se modifie depuis les données du menu, sans recréer la mise en page d'un document."
      },
      {
        question: "Quand un PDF reste-t-il adapté ?",
        answer:
          "Il peut rester adapté à une carte courte, stable et conçue avec une mise en page suffisamment lisible sur téléphone."
      },
      {
        question: "Peut-on faire la transition progressivement ?",
        answer:
          "Oui. Le restaurant peut commencer avec ses informations fiables et ses plats signatures, puis enrichir progressivement les autres fiches."
      }
    ],
    service: {
      name: "Alternative au menu PDF",
      serviceType: "Menu digital pour remplacer un PDF derrière un QR code",
      description:
        "Carte digitale lisible sur téléphone avec fiches plats, photos, prix et allergènes pour restaurants."
    },
    primaryCta: {
      href: "/demo",
      label: "Comparer avec la démo"
    },
    secondaryCta: {
      href: "/menu-qr-code-restaurant",
      label: "Voir le menu QR code"
    }
  }
];

export const SEO_PAGES_EN: SeoPageData[] = [
  {
    locale: "en",
    slug: "menu-digital-restaurant",
    path: "/en/digital-restaurant-menu",
    metadataTitle: "Digital Menu for Restaurants | Vistaire",
    metadataDescription:
      "A digital menu for restaurants with photos taken on site, prices, allergens, several languages and dishes in 3D. Opens on any phone. Made in Montreal.",
    cardDescription:
      "An online menu with photos, prices, allergens and 3D dishes, opened on the guest's phone.",
    relatedDescription:
      "What a digital menu contains, how it opens and how it changes with the kitchen.",
    eyebrow: "Digital restaurant menu",
    footerLabel: "Digital restaurant menu",
    linkTitle: "Digital menu for restaurants",
    h1: "The digital menu, in your restaurant's image.",
    answer: [
      "A digital restaurant menu, also called an online or interactive menu, is a menu guests open on their phone, often from a QR code on the table. It shows dishes, prices, photos and allergens, with no app to download.",
      "Vistaire makes yours. We photograph your dishes on site, design the menu around your restaurant and put it online. Up to five dishes can be explored in 3D."
    ],
    takeaway: {
      heading: "Key takeaway",
      text:
        "A good digital menu reads without zooming, shows the dishes, displays prices and allergens, and changes without reprinting. With Vistaire, it is made and maintained for you."
    },
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Blue lobster presented on a Vistaire digital menu page"
    },
    sections: [
      {
        heading: "What is a digital menu for restaurants?",
        body: [
          "It is your menu, composed for a phone screen. Guests browse categories, open a dish, see its photo, and read its price and allergens.",
          "A PDF reproduces a printed page. An interactive menu follows the guest: they touch, discover and return to the menu."
        ],
        points: [
          "Opens from a QR code, in the browser",
          "A page for every dish",
          "Several languages and currencies"
        ]
      },
      {
        heading: "Every dish has a story. Show it.",
        body: [
          "A sear, a texture, a colour: the photo says it before the words do. Vistaire photographs your dishes at the restaurant, then gives them the room they deserve.",
          "For your signatures, 3D lets guests turn the plate around. The rest of the menu stays simple and quick to read."
        ]
      }
    ],
    comparison: {
      heading: "PDF, simple page or Vistaire digital menu?",
      beforeLabel: "PDF or simple page",
      afterLabel: "Vistaire",
      rows: [
        {
          label: "Reading on a phone",
          before: "A page to enlarge or one long list.",
          after: "Clear categories and a page for each dish."
        },
        {
          label: "Photos",
          before: "Yours to supply and place.",
          after: "Taken at the restaurant by Vistaire."
        },
        {
          label: "Updates",
          before: "A file to rebuild and republish.",
          after: "Dishes and prices change, the QR code stays."
        }
      ]
    },
    faq: [
      {
        question: "How does a digital menu work in a restaurant?",
        answer:
          "The guest scans the QR code on the table, browses the categories and opens each dish on their phone. The dining-room team remains available to guide the choice."
      },
      {
        question: "How much does a digital menu cost?",
        answer:
          "With Vistaire, from $1,500 CAD for setup and $200 CAD a month, before taxes. That includes on-site photos, the menu, the QR code, hosting, maintenance and up to five dishes in 3D."
      },
      {
        question: "Does the guest need to download an app?",
        answer:
          "No. A Vistaire menu opens in the phone's browser after the QR code is scanned."
      },
      {
        question: "How does the restaurant update the menu?",
        answer:
          "Vistaire's management tools let the restaurant change categories, dishes, prices, descriptions and information declared by the restaurant."
      },
      {
        question: "Who takes the photos of the dishes?",
        answer:
          "Vistaire does, at your restaurant. The photo session is part of the setup."
      },
      {
        question: "Where does allergen information appear?",
        answer:
          "Allergens declared by the restaurant can appear on the dish page. For a sensitive dietary need, the guest should also confirm the information with the dining-room team."
      },
      {
        question: "Does every dish need 3D or AR?",
        answer:
          "No. Vistaire keeps 3D for signature dishes worth seeing from every angle. A page with a photo is enough for the others."
      },
      {
        question: "Does a digital menu replace the printed menu?",
        answer:
          "It can replace it or sit beside it. You choose what suits your room and your guests."
      }
    ],
    service: {
      name: "Vistaire digital restaurant menu",
      serviceType: "Digital menu for restaurants",
      description:
        "Digital menus made for restaurants: on-site photos, dish pages, prices, allergens, several languages and 3D dishes."
    },
    primaryCta: {
      href: "/en/vistaire-menu",
      label: "Explore the sample menu"
    },
    secondaryCta: {
      href: "/en/restaurant-preview",
      label: "View the restaurant preview"
    }
  },
  {
    locale: "en",
    slug: "menu-qr-code-restaurant",
    path: "/en/qr-code-restaurant-menu",
    metadataTitle: "QR Code Menu for Restaurants | Vistaire",
    metadataDescription:
      "A QR code menu for restaurants: guests scan, the menu opens. Photos taken on site, prices, allergens, 3D dishes and wooden stands for your tables.",
    cardDescription:
      "Guests scan and the menu opens. No PDF, no app, and stands made for your tables.",
    relatedDescription:
      "From the QR code on the table to the dish page: the guest's whole journey.",
    eyebrow: "Restaurant QR code menu",
    footerLabel: "QR code restaurant menu",
    linkTitle: "QR code menu for restaurants, no app",
    h1: "QR code menu for restaurants. One scan, your whole menu.",
    answer: [
      "A QR code menu lets guests scan a code on the table and open the restaurant's menu on their phone. With Vistaire, they find a complete menu with photos, prices and allergens. There is no PDF to enlarge and no app to install.",
      "Vistaire handles it all: photos of your dishes, the menu, the QR code and, if you like, up to 20 wood or acrylic stands for your tables."
    ],
    takeaway: {
      heading: "In short",
      text:
        "The QR code opens the door. What matters is the menu behind it: readable, photographed, up to date, and presented on a stand that belongs on your table."
    },
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Goat cheese and honey ravioli opened from a Vistaire QR code menu"
    },
    sections: [
      {
        heading: "What does the guest see after the scan?",
        body: [
          "Your menu, right away. Categories follow one another, and each dish opens on its photo, price, description and allergens.",
          "Guests change language or currency on their own. Your team keeps its time for welcome and advice."
        ],
        points: [
          "The phone's camera, nothing to install",
          "Photos, prices and allergens on the dish page",
          "Up to 5 dishes to explore in 3D"
        ]
      },
      {
        heading: "A stand chosen like the rest of the table",
        body: [
          "Sculpted wood, a square format, an acrylic panel or a horizontal display: four collections carry your QR code. You approve the design before production.",
          "Already have stands or a printed menu? Vistaire Digital gives you the QR code as a file, ready to print."
        ]
      }
    ],
    comparison: {
      heading: "QR code to a PDF or Vistaire QR code menu?",
      beforeLabel: "QR code to a PDF",
      afterLabel: "Vistaire QR code menu",
      rows: [
        {
          label: "After the scan",
          before: "A file to enlarge and drag around.",
          after: "A menu composed for the phone."
        },
        {
          label: "Changing a price",
          before: "Rebuild the file, then republish it.",
          after: "Change the price. The QR code stays the same."
        },
        {
          label: "On the table",
          before: "A printed code to arrange yourself.",
          after: "Wood or acrylic stands, depending on the collection."
        }
      ]
    },
    faq: [
      {
        question: "How do I create a QR code menu for my restaurant?",
        answer:
          "You need an online menu at a stable address and a QR code that opens it. Vistaire does both: on-site photos, layout, your approval, the QR code and the launch."
      },
      {
        question: "How much does a QR code menu cost?",
        answer:
          "A free generator can be enough for a simple PDF. With Vistaire, the full service starts at $1,500 CAD for setup and $200 CAD a month, before taxes. Collections with stands start at $2,000 CAD."
      },
      {
        question: "Does the guest have to install an app?",
        answer:
          "No. The phone's camera reads the code and the menu opens in the browser."
      },
      {
        question: "Do we need one QR code per table?",
        answer:
          "One stand per table saves guests from waiting or getting up. They can all open the same menu."
      },
      {
        question: "Does the QR code change when the menu changes?",
        answer:
          "No. It keeps the same address. You change a dish or a price without reprinting anything."
      },
      {
        question: "Does the guest need restaurant Wi-Fi?",
        answer:
          "No. The menu opens through the guest's mobile connection like any web page."
      },
      {
        question: "What if a guest does not have a smartphone?",
        answer:
          "Keep a few printed menus. A QR code menu works well beside them."
      }
    ],
    service: {
      name: "Vistaire QR code menu",
      serviceType: "QR code menu for restaurants",
      description:
        "Done-for-you QR code menu: on-site photos, mobile menu, personalized QR code and wood or acrylic table stands."
    },
    primaryCta: {
      href: "/en/vistaire-menu",
      label: "Try the sample QR menu"
    },
    secondaryCta: {
      href: "/en/restaurant-qr-code-menu-stands",
      label: "View the stands"
    }
  },
  {
    locale: "en",
    slug: "menu-3d-ar-restaurant",
    path: "/en/3d-ar-restaurant-menu",
    metadataTitle: "3D and AR Menu for Restaurants | Vistaire",
    metadataDescription:
      "A 3D menu for restaurants: guests turn the dish around and see it in augmented reality on compatible phones. Up to 5 dishes in 3D included.",
    cardDescription:
      "When 3D helps a guest choose, when a photo is enough, and how it opens at the table.",
    relatedDescription:
      "Dishes in volume, on the guest's phone, without slowing the menu.",
    eyebrow: "Restaurant 3D/AR",
    footerLabel: "3D / AR restaurant menu",
    linkTitle: "Useful 3D vs gimmick: when to activate it",
    h1: "3D menu for restaurants. The dish, from every angle.",
    answer: [
      "A 3D restaurant menu lets guests turn a dish around on their phone before they order it. On a compatible device, augmented reality places that dish in front of them, on their own table. With Vistaire, everything opens in the browser, without an app, from the QR code.",
      "Up to five dishes in 3D are included in every collection. The others keep their photo, price and information. Models may download in the background as guests browse the menu. Guests choose when to open the 3D view."
    ],
    takeaway: {
      heading: "Key point",
      text:
        "3D helps when volume, height or plating makes the choice easier. A few well-chosen dishes are enough. The rest of the menu does very well with photos."
    },
    visualImage: {
      src: "/images/demo/dishes/maison-elyse-n1.png",
      alt: "Signature dish to explore in 3D in a Vistaire menu"
    },
    sections: [
      {
        heading: "Which dishes should be shown in 3D?",
        body: [
          "A layered dessert, a platter to share, a signature with precise plating: their shape tells what a front-facing photo hides.",
          "A soup or a salad gains nothing. A good photo is enough, and it opens faster."
        ],
        points: [
          "Signatures with careful plating",
          "Desserts and cocktails",
          "Dishes to share, to show their size"
        ]
      },
      {
        heading: "How do guests see a dish in 3D?",
        body: [
          "They scan the QR code, open the dish page and tap the 3D view. A finger turns the dish.",
          "If the phone allows it, they then tap augmented reality. The dish appears on their table, through the camera."
        ]
      }
    ],
    comparison: {
      heading: "Photo or 3D?",
      beforeLabel: "Photo",
      afterLabel: "3D and augmented reality",
      rows: [
        {
          label: "What guests see",
          before: "One angle, the photographer's.",
          after: "Every angle, as the guest chooses."
        },
        {
          label: "Which dishes",
          before: "The whole menu.",
          after: "Up to five dishes, chosen with you."
        },
        {
          label: "Which phones",
          before: "All of them.",
          after: "3D in a recent browser. Augmented reality depends on the device."
        }
      ]
    },
    faq: [
      {
        question: "What is a 3D restaurant menu?",
        answer:
          "It is an online menu where selected dishes open in volume. Guests turn them on their phone, then can view them in augmented reality if the device is compatible."
      },
      {
        question: "Does augmented reality work on every phone?",
        answer:
          "No. It depends on the device and its system. The dish page stays complete everywhere."
      },
      {
        question: "Do guests need an app to see dishes in 3D?",
        answer:
          "No. The 3D view opens in the phone's browser."
      },
      {
        question: "Does 3D slow the menu down?",
        answer:
          "Guests can read the menu without waiting for 3D. Some models download in the background so they open faster when selected."
      },
      {
        question: "How much does a 3D restaurant menu cost?",
        answer:
          "Up to five dishes in 3D are included in every Vistaire collection. Setup starts at $1,500 CAD, then $200 CAD a month, before taxes."
      },
      {
        question: "Does 3D replace photos?",
        answer:
          "No. The page always keeps its photo, text, price and allergens. 3D is added when it helps guests understand the dish."
      }
    ],
    service: {
      name: "Vistaire 3D/AR menu",
      serviceType: "Selective 3D/AR presentation for restaurant menus",
      description:
        "Dishes in 3D and augmented reality for restaurant menus, with a complete page on every phone."
    },
    primaryCta: {
      href: "/en/vistaire-menu",
      label: "View a dish page"
    },
    secondaryCta: {
      href: "/en/digital-restaurant-menu",
      label: "Back to digital menu"
    }
  },
  {
    locale: "en",
    slug: "menu-pdf-vs-menu-digital",
    path: "/en/pdf-vs-digital-menu",
    metadataTitle: "PDF menu vs digital restaurant menu | Vistaire",
    metadataDescription:
      "PDF menu or digital menu for your restaurant? Compare reading on a phone, photos, allergens, updates and the real cost.",
    cardDescription:
      "Zooming, fixed pages, files to rebuild: what changes when a menu is made for the phone.",
    relatedDescription:
      "PDF can be acceptable sometimes, but insufficient at the table: the concrete difference with a digital menu.",
    eyebrow: "PDF or digital",
    footerLabel: "PDF vs digital menu",
    linkTitle: "A PDF is not a digital menu",
    h1: "A PDF is not a digital menu.",
    answer: [
      "A PDF menu is a document with a fixed layout, made to be printed. A digital menu is a page made for the phone, with categories, a page for each dish, photos and prices that are easy to read. A QR code can open either one: what changes is what guests find after the scan.",
      "A PDF is enough for a short menu that rarely changes. A digital menu becomes the better choice when you want to show the dishes, display allergens, offer several languages or change a price without rebuilding a document."
    ],
    takeaway: {
      heading: "Direct answer",
      text:
        "Keep the PDF for printing. Choose a digital menu for the table: it reads without zooming, shows the dishes and changes without rebuilding the file."
    },
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Dessert presented in a digital menu instead of a PDF menu"
    },
    sections: [
      {
        heading: "What a PDF does well",
        body: [
          "It is easy to create, faithful to the printed menu and simple to send. For a caterer, an event or a one-page menu, it does the job.",
          "On a phone, it shows its limits: small type, columns, allergens far from the dish."
        ]
      },
      {
        heading: "What a digital menu adds",
        body: [
          "Guests tap a category, open a dish, see its photo and price. They switch languages without switching menus.",
          "Vistaire photographs the dishes at your restaurant, composes the menu and, if you wish, prepares stands in wood or acrylic for your tables."
        ],
        points: [
          "Reading without zooming",
          "A photo and a page for each dish",
          "Several languages in one menu"
        ]
      }
    ],
    comparison: {
      heading: "PDF menu or digital menu?",
      beforeLabel: "PDF menu",
      afterLabel: "Vistaire digital menu",
      rows: [
        {
          label: "On a phone",
          before: "A fixed page to zoom.",
          after: "A menu organized for the screen."
        },
        {
          label: "When a price changes",
          before: "A document to rebuild and publish again.",
          after: "One line to edit."
        },
        {
          label: "Photos and allergens",
          before: "Depending on the space left on the page.",
          after: "On the page of each dish."
        }
      ]
    },
    faq: [
      {
        question: "What is the difference between a PDF and a digital menu?",
        answer:
          "A PDF is a fixed-layout document. A digital menu organizes the menu for a phone screen with categories, dish pages and dedicated navigation."
      },
      {
        question: "Why can a PDF be difficult to read on mobile?",
        answer:
          "The page keeps its document dimensions. Depending on the layout, the guest may need to zoom, move around the page or search through reduced text."
      },
      {
        question: "Does a QR code turn a PDF into a digital menu?",
        answer:
          "No. The QR code makes the file easier to reach, but the destination remains a fixed document when the link opens a PDF."
      },
      {
        question: "What happens when the menu changes?",
        answer:
          "The PDF must be exported and replaced to include changes. A Vistaire menu is edited from menu data without recreating a document layout."
      },
      {
        question: "When is a PDF still suitable?",
        answer:
          "It can remain suitable for a short, stable menu designed with a layout that is readable enough on a phone."
      },
      {
        question: "Can the transition happen gradually?",
        answer:
          "Yes. The restaurant can begin with reliable information and signature dishes, then progressively enrich the remaining pages."
      }
    ],
    service: {
      name: "Alternative to a PDF menu",
      serviceType: "Digital menu to replace a PDF behind a QR code",
      description:
        "Phone-friendly digital menu with dish pages, photos, prices and allergens for restaurants."
    },
    primaryCta: {
      href: "/en/vistaire-menu",
      label: "Compare with the sample menu"
    },
    secondaryCta: {
      href: "/en/qr-code-restaurant-menu",
      label: "View the QR code menu"
    }
  }
];

export function getSeoPage(
  slug: SeoPageSlug,
  locale: Locale = "fr"
): SeoPageData {
  const pages = locale === "en" ? SEO_PAGES_EN : SEO_PAGES;
  const page = pages.find((candidate) => candidate.slug === slug);

  if (!page) {
    throw new Error(`Unknown SEO page: ${slug}`);
  }

  return page;
}

export function getRelatedSeoPages(
  currentSlug: SeoPageSlug,
  locale: Locale = "fr"
): SeoPageData[] {
  const pages = locale === "en" ? SEO_PAGES_EN : SEO_PAGES;

  return pages.filter((page) => page.slug !== currentSlug);
}
