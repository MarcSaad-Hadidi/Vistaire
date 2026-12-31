import { withEditorialQueryEvidence } from "./seoGeoEvidence.ts";
import type { SeoGeoInternalLink, SeoGeoPageDraft } from "./seoGeoTypes.ts";

const coreLinks = {
  digital: { href: "/menu-digital-restaurant", label: "Menu digital restaurant" },
  qr: { href: "/menu-qr-code-restaurant", label: "Menu QR code restaurant" },
  pdf: { href: "/menu-pdf-vs-menu-digital", label: "PDF vs menu digital" },
  pricing: {
    href: "/tarifs-menu-digital-restaurant",
    label: "Tarifs Vistaire"
  },
  sampleMenu: { href: "/demo", label: "Voir le menu exemple" },
  meeting: { href: "/prendre-rendez-vous", label: "Parler de votre menu" }
} as const;

const defaultIncluded = [
  {
    title: "QR code",
    text: "Un code à vos couleurs. Le client le scanne avec son appareil photo, sans application."
  },
  {
    title: "Carte mobile",
    text: "Vos catégories, vos plats et vos prix, à la bonne taille sur chaque téléphone."
  },
  {
    title: "Fiches plats",
    text: "Une page par plat, avec sa photo, sa description, son prix et ses options."
  },
  {
    title: "Photos prises sur place",
    text: "Vistaire vient photographier vos plats au restaurant, tels qu'ils sont servis."
  },
  {
    title: "Allergènes",
    text: "Les allergènes que vous déclarez, affichés sur la fiche du plat."
  },
  {
    title: "Jusqu'à 5 plats en 3D",
    text: "Le client fait tourner le plat, puis le voit sur sa table si son téléphone le permet."
  }
] as const;

function links(...links: SeoGeoInternalLink[]): SeoGeoInternalLink[] {
  return links;
}

const SEO_GEO_PAGE_DRAFTS: SeoGeoPageDraft[] = [
  {
    slug: "menu-qr-sans-pdf",
    path: "/menu-qr-sans-pdf",
    type: "aeo",
    cluster: "QR code sans PDF",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.81,
    queries: [
      "menu QR code sans PDF",
      "QR code menu digital restaurant",
      "menu sans contact QR code restaurant"
    ],
    metadataTitle: "Menu QR sans PDF pour restaurant | Vistaire",
    metadataDescription:
      "Menu QR sans PDF pour restaurant : le client scanne et lit une carte faite pour son téléphone, avec photos, prix, allergènes et plats en 3D.",
    h1: "Menu QR sans PDF. La carte s'ouvre, le client choisit.",
    eyebrow: "QR sans PDF",
    directAnswer:
      "Un menu QR sans PDF ouvre une vraie carte mobile au lieu d'un fichier à zoomer. Avec Vistaire, le client parcourt des catégories lisibles, ouvre la fiche d'un plat, voit sa photo, son prix et ses allergènes, puis découvre certains plats en 3D. Aucune application à installer.",
    context: {
      heading: "Un PDF est fait pour l'imprimante",
      body: [
        "Sur un téléphone, une page A4 devient minuscule. Le client agrandit, glisse, perd sa place, puis demande une carte papier.",
        "Une carte faite pour le téléphone suit l'ordre du repas. Une catégorie, un plat, une photo, un prix. La main fait le reste."
      ],
      points: [
        "Texte lisible sans agrandir",
        "Une photo pour les plats qui comptent",
        "Le même QR code quand la carte change"
      ]
    },
    productProof: {
      heading: "Ce que le client voit après le scan",
      body:
        "Votre nom, vos catégories, vos plats. Il ouvre une fiche, lit les allergènes, change de langue et découvre certains plats en 3D. Tout se passe dans son navigateur.",
      points: [
        "Catégories claires",
        "Fiches plats",
        "Plusieurs langues"
      ]
    },
    comparison: {
      heading: "QR code vers un PDF ou vers un menu digital ?",
      basicLabel: "QR code vers un PDF",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Lecture",
          basic: "Une page à agrandir et à déplacer.",
          vistaire: "Un texte à la bonne taille, dès l'ouverture."
        },
        {
          label: "Photos",
          basic: "Fixées dans la mise en page.",
          vistaire: "Sur la fiche de chaque plat, en grand."
        },
        {
          label: "Mise à jour",
          basic: "Un fichier à refaire et à publier de nouveau.",
          vistaire: "Un prix ou un plat se change, le QR code reste."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Fiche plat Vistaire ouverte depuis un QR code sans PDF"
    },
    faq: [
      {
        question: "Peut-on faire un menu QR code sans PDF ?",
        answer:
          "Oui. Le QR code contient une adresse web. Elle peut ouvrir une carte faite pour le téléphone au lieu d'un fichier."
      },
      {
        question: "Faut-il réimprimer le QR code quand la carte change ?",
        answer:
          "Non. L'adresse reste la même. Seul le contenu du menu est modifié."
      },
      {
        question: "Peut-on partir de notre PDF actuel ?",
        answer:
          "Oui. Vistaire reprend vos plats, vos prix et vos descriptions, puis recompose la carte pour le téléphone."
      },
      {
        question: "Peut-on garder un PDF ou une carte imprimée ?",
        answer:
          "Oui. Les deux peuvent exister ensemble. Certains clients préfèrent le papier, et c'est très bien ainsi."
      },
      {
        question: "Combien coûte un menu QR sans PDF ?",
        answer:
          "Avec Vistaire, à partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les photos prises au restaurant sont comprises."
      }
    ],
    service: {
      name: "Menu QR sans PDF Vistaire",
      serviceType: "Menu QR code sans PDF pour restaurants",
      description:
        "Création d'une carte mobile ouverte par QR code, sans PDF à agrandir."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(coreLinks.qr, coreLinks.digital, coreLinks.pdf, coreLinks.pricing)
  },
  {
    slug: "menu-digital-sans-application",
    path: "/menu-digital-sans-application",
    type: "aeo",
    cluster: "Menu digital sans application",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.79,
    queries: [
      "menu digital sans application",
      "menu restaurant sur téléphone",
      "menu mobile restaurant"
    ],
    metadataTitle: "Menu digital sans application | Vistaire",
    metadataDescription:
      "Un menu digital sans application pour restaurant : un scan, et la carte s'ouvre dans le navigateur avec photos, prix, allergènes et plats en 3D.",
    h1: "Menu digital sans application. On scanne, c'est ouvert.",
    eyebrow: "Sans application",
    directAnswer:
      "Un menu digital sans application est une page web que le client ouvre en scannant un QR code avec l'appareil photo de son téléphone. Il n'y a rien à installer et aucun compte à créer. Avec Vistaire, il trouve les catégories, les fiches plats, les prix, les allergènes, plusieurs langues et certains plats en 3D.",
    context: {
      heading: "Personne n'installe une application pour choisir un plat",
      body: [
        "Un client assis à table a faim. Un téléchargement, un mot de passe ou une permission de trop, et il repose son téléphone.",
        "L'appareil photo suffit. Il vise le code, touche le lien, et la carte est là."
      ],
      points: [
        "Aucune application à installer",
        "Aucun compte à créer",
        "iPhone et Android"
      ]
    },
    productProof: {
      heading: "Une page web, le soin d'une vraie carte",
      body:
        "Vos couleurs, vos photos, vos mots. Le menu s'ouvre comme un site, se lit comme une carte et se partage par un simple lien, avant même la réservation.",
      points: [
        "Ouverture dans le navigateur",
        "Lien à partager",
        "Une fiche par plat"
      ]
    },
    comparison: {
      heading: "Application ou menu dans le navigateur ?",
      basicLabel: "Application",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Accès",
          basic: "Une boutique, un téléchargement, parfois un compte.",
          vistaire: "Un scan, puis la carte."
        },
        {
          label: "Visite ponctuelle",
          basic: "Beaucoup d'étapes pour un seul repas.",
          vistaire: "Utile dès la première visite."
        },
        {
          label: "Mise à jour",
          basic: "Le client doit parfois installer une nouvelle version.",
          vistaire: "Chacun voit la carte du moment."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Menu digital Vistaire consulté sans application à installer"
    },
    faq: [
      {
        question: "Comment ouvrir un menu digital sans application ?",
        answer:
          "Le client pointe l'appareil photo de son téléphone vers le QR code, puis touche le lien affiché. Le menu s'ouvre dans son navigateur."
      },
      {
        question: "Le menu fonctionne-t-il sur iPhone et sur Android ?",
        answer:
          "Oui, avec un navigateur récent. La réalité augmentée dépend ensuite de l'appareil."
      },
      {
        question: "Le client doit-il créer un compte ?",
        answer:
          "Non. Il lit la carte sans donner son nom ni son courriel."
      },
      {
        question: "Que faire si un client n'a pas de téléphone ?",
        answer:
          "Gardez quelques cartes imprimées en salle, ou laissez l'équipe présenter les plats. Le menu digital ne remplace pas l'accueil."
      },
      {
        question: "Peut-on partager le menu en dehors du restaurant ?",
        answer:
          "Oui. Le même lien peut aller sur votre site, votre fiche Google ou vos réseaux sociaux."
      }
    ],
    service: {
      name: "Menu digital sans application Vistaire",
      serviceType: "Carte mobile web pour restaurants",
      description:
        "Menu digital accessible par QR code dans le navigateur, sans installation d'application."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(coreLinks.digital, coreLinks.qr, coreLinks.pricing)
  },
  {
    slug: "remplacer-menu-pdf-restaurant",
    path: "/remplacer-menu-pdf-restaurant",
    type: "aeo",
    cluster: "Remplacer menu PDF",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.83,
    queries: [
      "remplacer menu PDF restaurant",
      "arrêter menu PDF restaurant",
      "transformer menu PDF en menu digital"
    ],
    metadataTitle: "Remplacer un menu PDF restaurant | Vistaire",
    metadataDescription:
      "Remplacez le menu PDF de votre restaurant par une carte digitale : même QR code sur la table, photos prises sur place, prix, allergènes et plats en 3D.",
    h1: "Remplacer un menu PDF par une carte qui se lit à table.",
    eyebrow: "PDF vers Vistaire",
    directAnswer:
      "Pour remplacer un menu PDF de restaurant, il ne suffit pas de changer le lien du QR code. Il faut recomposer la carte pour le téléphone : catégories, prix lisibles, fiches plats, allergènes et photos. Vistaire part de votre PDF, photographie les plats et prépare la nouvelle carte, que vous validez avant sa mise en ligne.",
    context: {
      heading: "Changer le lien ne suffit pas",
      body: [
        "Une carte pensée pour le papier garde ses colonnes et ses petits caractères, même sur un téléphone. Il faut la recomposer, pas la recopier.",
        "Votre PDF reste un bon point de départ. Il contient déjà les plats, les prix et l'ordre de la carte."
      ],
      points: [
        "Reprendre les plats et les prix",
        "Regrouper les catégories",
        "Photographier les plats en premier"
      ]
    },
    productProof: {
      heading: "Quatre étapes, avec vous",
      body:
        "Vous envoyez le PDF. Nous relevons ce qui doit changer, photographions les plats au restaurant et composons la carte. Vous validez la maquette. Le nouveau menu est mis en ligne.",
      points: [
        "Lecture du PDF",
        "Photos sur place",
        "Maquette validée",
        "Mise en ligne"
      ]
    },
    comparison: {
      heading: "Garder le PDF ou le remplacer ?",
      basicLabel: "PDF en ligne",
      vistaireLabel: "Menu digital Vistaire",
      rows: [
        {
          label: "Sur téléphone",
          basic: "La page imprimée, en petit.",
          vistaire: "Une carte recomposée pour l'écran."
        },
        {
          label: "Allergènes",
          basic: "Une légende en bas de page.",
          vistaire: "Sur la fiche du plat."
        },
        {
          label: "Changement de prix",
          basic: "Un document à refaire.",
          vistaire: "Une ligne à modifier."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Dessert présenté dans une carte digitale qui remplace un PDF restaurant"
    },
    faq: [
      {
        question: "Comment remplacer un menu PDF par un menu digital ?",
        answer:
          "Relevez les plats, les prix et les allergènes à jour. Regroupez-les en catégories. Photographiez les plats. Créez les fiches, vérifiez-les sur téléphone, puis reliez le menu à un QR code."
      },
      {
        question: "Faut-il refaire toutes les photos ?",
        answer:
          "Vistaire photographie les plats au restaurant pendant la mise en place. Vos photos actuelles peuvent servir si elles montrent les vrais plats."
      },
      {
        question: "Combien de temps faut-il ?",
        answer:
          "Généralement environ deux semaines après la validation des maquettes et la réception des éléments nécessaires."
      },
      {
        question: "Que devient notre ancien QR code ?",
        answer:
          "S'il pointe vers une adresse que vous contrôlez, elle peut être redirigée. Sinon, un nouveau QR code est préparé avec le menu."
      },
      {
        question: "Pouvons-nous garder le PDF ?",
        answer:
          "Oui, pour l'impression ou les événements. Assurez-vous seulement que les prix sont les mêmes partout."
      }
    ],
    service: {
      name: "Remplacement de menu PDF Vistaire",
      serviceType: "Transformation de menu PDF en carte digitale restaurant",
      description:
        "Transformation d'un menu PDF en carte digitale avec QR code, photos et fiches plats."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.pdf,
    relatedLinks: links(
      { href: "/alternative-menu-pdf-restaurant", label: "Alternative au menu PDF" },
      { href: "/menu-qr-sans-pdf", label: "Menu QR sans PDF" },
      coreLinks.pricing,
      coreLinks.sampleMenu
    )
  },
  {
    slug: "alternative-menu-pdf-restaurant",
    path: "/alternative-menu-pdf-restaurant",
    type: "aeo",
    cluster: "Alternative menu PDF",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.8,
    queries: [
      "alternative menu PDF restaurant",
      "meilleure alternative au menu PDF restaurant",
      "menu PDF pas pratique restaurant"
    ],
    metadataTitle: "Alternative menu PDF restaurant | Vistaire",
    metadataDescription:
      "Comment remplacer le menu PDF de votre restaurant ? Partez de votre carte actuelle pour créer des fiches avec photos, prix et allergènes, lisibles sans zoom.",
    h1: "L'alternative au menu PDF, pensée pour le téléphone.",
    eyebrow: "Alternative au PDF",
    directAnswer:
      "La bonne alternative à un menu PDF dépend de votre carte. Une page web simple peut suffire si elle est courte. Si vos plats méritent d'être montrés, une carte digitale avec fiches, photos, prix et allergènes se lit mieux à table. Vistaire la crée avec vous, photos comprises.",
    context: {
      heading: "Trois façons de remplacer un PDF",
      body: [
        "Une page de votre site suffit pour une carte courte. Un créateur en ligne convient si vous avez le temps de tout préparer. Un service complet s'en occupe pour vous.",
        "La bonne question est simple : qui prendra les photos, écrira les fiches et tiendra la carte à jour ?"
      ],
      points: [
        "Une page simple pour une carte courte",
        "Un créateur en ligne pour tout faire soi-même",
        "Un service complet pour être accompagné"
      ]
    },
    productProof: {
      heading: "Le plat d'abord",
      body:
        "Un menu Vistaire montre la cuisine avant la technique. Une photo prise chez vous, une description courte, un prix clair. La 3D s'ajoute aux plats qui le méritent.",
      points: [
        "Photos sur place",
        "Prix lisibles",
        "Allergènes déclarés",
        "Supports de table"
      ]
    },
    comparison: {
      heading: "Page simple ou menu Vistaire ?",
      basicLabel: "Page simple",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Préparation",
          basic: "À écrire et à mettre en page vous-même.",
          vistaire: "Composée pour vous, puis validée avec vous."
        },
        {
          label: "Photos",
          basic: "Les vôtres, si vous en avez.",
          vistaire: "Prises au restaurant, comprises."
        },
        {
          label: "Sur la table",
          basic: "Un code à imprimer.",
          vistaire: "Un support en bois ou en acrylique, selon la collection."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/maison-elyse-n1.png",
      alt: "Fiche plat Vistaire, une alternative au menu PDF d'un restaurant"
    },
    faq: [
      {
        question: "Quelle est la meilleure alternative à un menu PDF ?",
        answer:
          "Pour une carte courte, une page web simple. Pour des plats à montrer, plusieurs langues et des allergènes par plat, un menu digital complet se lit mieux."
      },
      {
        question: "Un menu PDF est-il gênant sur téléphone ?",
        answer:
          "Souvent, oui. Le client doit agrandir la page et la déplacer pour lire un plat, son prix et sa description."
      },
      {
        question: "Peut-on créer un menu QR code gratuit ?",
        answer:
          "Oui. Un générateur gratuit peut ouvrir un PDF ou une page simple. Vistaire s'adresse aux restaurants qui veulent aussi les photos, les supports et l'entretien."
      },
      {
        question: "Vistaire prend-il les commandes ou les paiements ?",
        answer:
          "Non. Vistaire présente votre carte. La commande et le paiement restent avec votre équipe et vos outils actuels."
      },
      {
        question: "Quand vaut-il mieux garder le PDF ?",
        answer:
          "Quand la carte tient sur une page, change rarement et se lit surtout imprimée."
      }
    ],
    service: {
      name: "Alternative au menu PDF Vistaire",
      serviceType: "Alternative au menu PDF pour restaurants",
      description:
        "Carte digitale mobile pour remplacer l'expérience PDF par une présentation plus claire et visuelle."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/remplacer-menu-pdf-restaurant", label: "Remplacer un PDF" },
      coreLinks.pdf,
      coreLinks.digital,
      coreLinks.pricing
    )
  },
  {
    slug: "fiche-plat-digitale-restaurant",
    path: "/fiche-plat-digitale-restaurant",
    type: "aeo",
    cluster: "Fiche plat digitale",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.78,
    queries: [
      "fiche plat digitale restaurant",
      "menu restaurant avec fiches plats",
      "fiche plat menu digital"
    ],
    metadataTitle: "Fiche plat digitale restaurant | Vistaire",
    metadataDescription:
      "La fiche plat digitale réunit photo, description, prix, allergènes et vue 3D d'un plat sur une page. Vistaire la prépare et photographie vos plats.",
    h1: "La fiche plat digitale. Un plat, une page, une envie.",
    eyebrow: "Fiches plats",
    directAnswer:
      "Une fiche plat digitale est la page d'un plat dans un menu en ligne. Elle réunit sa photo, son nom, sa description, son prix, ses allergènes et ses options. Le client l'ouvre depuis la carte, sur son téléphone. Vistaire prépare ces fiches avec vous et photographie les plats dans votre restaurant.",
    context: {
      heading: "Une ligne ne raconte pas un plat",
      body: [
        "« Ravioles, chèvre, miel. » Le serveur sait ce que c'est. Le client, pas toujours.",
        "La fiche répond avant qu'il pose la question : à quoi ça ressemble, ce qu'il y a dedans, combien ça coûte."
      ],
      points: [
        "Une photo du vrai plat",
        "Trois lignes suffisent",
        "Le prix, toujours visible"
      ]
    },
    productProof: {
      heading: "Que mettre sur une fiche plat ?",
      body:
        "Un nom clair, une courte description, un prix, les allergènes déclarés et les options. Ajoutez une photo quand elle aide. Ouvrez la 3D quand la forme du plat mérite qu'on en fasse le tour.",
      points: [
        "Nom et description",
        "Prix et options",
        "Allergènes",
        "Photo ou 3D"
      ]
    },
    comparison: {
      heading: "Une ligne ou une fiche ?",
      basicLabel: "Ligne de menu",
      vistaireLabel: "Fiche plat Vistaire",
      rows: [
        {
          label: "Le plat",
          basic: "Un nom, quelques ingrédients.",
          vistaire: "Une photo, une description, un prix."
        },
        {
          label: "Les allergènes",
          basic: "Dans une légende, ou à demander.",
          vistaire: "Sur la page du plat."
        },
        {
          label: "Le volume",
          basic: "À imaginer.",
          vistaire: "À voir en 3D pour les plats choisis."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Fiche plat digitale Vistaire avec prix, description et visuel"
    },
    faq: [
      {
        question: "Qu'est-ce qu'une fiche plat digitale ?",
        answer:
          "C'est la page d'un plat dans un menu en ligne, avec sa photo, sa description, son prix, ses allergènes et ses options."
      },
      {
        question: "Quelle est la différence avec une fiche technique de cuisine ?",
        answer:
          "La fiche technique sert à la brigade : quantités, coûts, étapes. La fiche plat digitale s'adresse au client et l'aide à choisir."
      },
      {
        question: "Quelle longueur pour la description d'un plat ?",
        answer:
          "Une à trois phrases. Le produit principal, la cuisson, puis ce qui rend le plat différent."
      },
      {
        question: "Chaque plat doit-il avoir une photo ?",
        answer:
          "Non. Commencez par les signatures, les desserts et les plats difficiles à imaginer. Une fiche sans photo reste complète."
      },
      {
        question: "La fiche peut-elle montrer le plat en 3D ?",
        answer:
          "Oui, pour les plats choisis avec vous. Vistaire comprend jusqu'à cinq plats en 3D."
      }
    ],
    service: {
      name: "Fiches plats digitales Vistaire",
      serviceType: "Fiches plats mobiles pour menus digitaux de restaurants",
      description:
        "Une page par plat dans le menu en ligne : photo, description, prix, allergènes et vue 3D pour les plats choisis."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-restaurant-photos", label: "Menu avec photos" },
      { href: "/menu-restaurant-allergenes", label: "Menu avec allergènes" },
      coreLinks.digital,
      coreLinks.pricing
    )
  },
  {
    slug: "menu-restaurant-photos",
    path: "/menu-restaurant-photos",
    type: "aeo",
    cluster: "Menu avec photos",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.76,
    queries: [
      "menu restaurant avec photos",
      "menu digital restaurant avec photos",
      "menu restaurant avec photos et prix"
    ],
    metadataTitle: "Menu restaurant avec photos | Vistaire",
    metadataDescription:
      "Menu de restaurant avec photos : Vistaire photographie vos plats sur place, puis les présente avec leur prix, leur description et leurs allergènes.",
    h1: "Un menu de restaurant avec photos. Vos vrais plats, rien d'autre.",
    eyebrow: "Photos et plats",
    directAnswer:
      "Un menu de restaurant avec photos aide le client à choisir, à condition que les images montrent les vrais plats. Vistaire vient les photographier au restaurant, dans une même lumière, puis les place sur des fiches simples avec le prix, la description et les allergènes. La prise de vue fait partie de la mise en place.",
    context: {
      heading: "On choisit d'abord avec les yeux",
      body: [
        "Une bonne photo dit la cuisson, la taille et la matière. Trop d'images inégales font l'effet inverse. Mieux vaut quelques plats bien montrés.",
        "La photo ne doit rien promettre que l'assiette ne tient pas. Nous photographions donc les plats chez vous, tels qu'ils sont servis."
      ],
      points: [
        "Une même lumière pour toute la carte",
        "Aucune image de banque de photos",
        "Les signatures en premier"
      ]
    },
    productProof: {
      heading: "La séance se passe au restaurant",
      body:
        "Nous choisissons les plats avec vous et convenons d'un moment qui respecte votre service. Les images sont ensuite préparées pour le téléphone et placées sur chaque fiche.",
      points: [
        "Séance sur place",
        "Images préparées pour le web",
        "Fiches avec prix et allergènes"
      ]
    },
    comparison: {
      heading: "Photos dispersées ou carte illustrée ?",
      basicLabel: "Photos dispersées",
      vistaireLabel: "Carte Vistaire",
      rows: [
        {
          label: "Regard",
          basic: "Plusieurs lumières, plusieurs styles.",
          vistaire: "Une même lumière et un même regard."
        },
        {
          label: "Vérité",
          basic: "Parfois une image générique.",
          vistaire: "Le plat servi chez vous."
        },
        {
          label: "Utilité",
          basic: "Une galerie à part.",
          vistaire: "La photo à côté du prix et de la description."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Photo de dessert intégrée dans un menu restaurant Vistaire"
    },
    faq: [
      {
        question: "Faut-il mettre des photos sur un menu de restaurant ?",
        answer:
          "Oui, si elles montrent les vrais plats et se ressemblent entre elles. Elles aident surtout pour les signatures, les desserts et les plats peu connus."
      },
      {
        question: "Combien de plats faut-il photographier ?",
        answer:
          "Commencez par ceux que vous voulez faire connaître. Une dizaine de belles images vaut mieux qu'une carte entière de photos inégales."
      },
      {
        question: "Qui prend les photos ?",
        answer:
          "Vistaire, dans votre restaurant. La prise de vue est comprise dans la mise en place."
      },
      {
        question: "Peut-on utiliser nos photos existantes ?",
        answer:
          "Oui, si elles vont ensemble et montrent les plats que vous servez aujourd'hui."
      },
      {
        question: "Les photos ralentissent-elles le menu ?",
        answer:
          "Pas si elles sont préparées pour le web. Vistaire adapte leur format et leur poids au téléphone."
      }
    ],
    service: {
      name: "Menu restaurant avec photos Vistaire",
      serviceType: "Carte digitale visuelle avec photos de plats",
      description:
        "Photographie des plats au restaurant et intégration dans un menu digital avec fiches plats."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/fiche-plat-digitale-restaurant", label: "Fiches plats digitales" },
      { href: "/menu-restaurant-allergenes", label: "Allergènes par plat" },
      coreLinks.digital
    )
  },
  {
    slug: "menu-restaurant-allergenes",
    path: "/menu-restaurant-allergenes",
    type: "aeo",
    cluster: "Menu avec allergènes",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.76,
    queries: [
      "menu restaurant avec allergènes",
      "menu digital allergènes restaurant",
      "allergènes menu QR code"
    ],
    metadataTitle: "Menu restaurant allergènes | Vistaire",
    metadataDescription:
      "Affichez les allergènes dans votre menu digital : une fiche par plat, des mentions claires, un QR code sur la table et une équipe qui confirme.",
    h1: "Allergènes au menu. Clairs, sur chaque plat.",
    eyebrow: "Allergènes",
    directAnswer:
      "Pour afficher les allergènes sur un menu de restaurant, indiquez-les sur la fiche de chaque plat, avec des mots simples et les mêmes termes partout. Invitez ensuite le client à prévenir l'équipe. Avec Vistaire, les allergènes que vous déclarez apparaissent près de la photo, du prix et de la description du plat.",
    context: {
      heading: "L'information doit être là où l'on choisit",
      body: [
        "Une légende en bas de page oblige le client à chercher. Un chiffre à côté d'un plat l'oblige à traduire. Un mot clair suffit.",
        "Le menu informe, la cuisine confirme. Une personne allergique doit toujours pouvoir parler à votre équipe."
      ],
      points: [
        "Un mot, pas un code",
        "Les mêmes termes sur toute la carte",
        "Une invitation à parler à l'équipe"
      ]
    },
    productProof: {
      heading: "Vous déclarez, nous présentons",
      body:
        "Vous fournissez les allergènes de chaque plat et vous les validez. Vistaire les place sur les fiches, dans les langues du menu. Quand une recette change, l'information se modifie.",
      points: [
        "Déclarés par le restaurant",
        "Affichés par plat",
        "Modifiables"
      ]
    },
    comparison: {
      heading: "Légende ou fiche plat ?",
      basicLabel: "Légende dans un PDF",
      vistaireLabel: "Fiche plat Vistaire",
      rows: [
        {
          label: "Où chercher",
          basic: "En bas de page ou à la fin.",
          vistaire: "Sur la page du plat."
        },
        {
          label: "Compréhension",
          basic: "Des numéros ou des symboles à décoder.",
          vistaire: "Des mots, dans la langue du client."
        },
        {
          label: "Mise à jour",
          basic: "Un fichier complet à refaire.",
          vistaire: "La fiche concernée."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Fiche plat Vistaire avec informations allergènes lisibles"
    },
    faq: [
      {
        question: "Comment afficher les allergènes sur un menu ?",
        answer:
          "Plat par plat, avec des mots simples. Précisez les ingrédients concernés et invitez les clients allergiques à prévenir l'équipe avant de commander."
      },
      {
        question: "Quels allergènes faut-il surveiller au Canada ?",
        answer:
          "Santé Canada suit notamment les arachides, les noix, le lait, les œufs, le blé, le soja, le sésame, la moutarde, les poissons, les crustacés, les mollusques et les sulfites."
      },
      {
        question: "Le menu suffit-il pour un client allergique ?",
        answer:
          "Non. Il doit confirmer avec l'équipe, car le risque de contact entre aliments dépend de la cuisine."
      },
      {
        question: "Qui est responsable des informations affichées ?",
        answer:
          "Le restaurant les déclare et les valide. Vistaire les met en forme et les publie."
      },
      {
        question: "Peut-on les modifier après la mise en ligne ?",
        answer:
          "Oui. Quand une recette change, la fiche du plat se met à jour sans changer le QR code."
      }
    ],
    service: {
      name: "Menu restaurant allergènes Vistaire",
      serviceType: "Menu digital avec allergènes par fiche plat",
      description:
        "Carte mobile avec mentions allergènes lisibles et validées au niveau des fiches plats."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/fiche-plat-digitale-restaurant", label: "Fiche plat digitale" },
      { href: "/menu-restaurant-photos", label: "Menu avec photos" },
      coreLinks.digital
    )
  },
  {
    slug: "menu-digital-restaurant-montreal",
    path: "/menu-digital-restaurant-montreal",
    type: "local",
    cluster: "Local Montréal",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: [
      "menu digital restaurant Montréal",
      "menu QR code restaurant Montréal",
      "création menu QR code Montréal"
    ],
    metadataTitle: "Menu digital et QR code restaurant Montréal | Vistaire",
    metadataDescription:
      "Menu digital et QR code pour restaurants à Montréal : photos prises chez vous, carte bilingue, plats en 3D et supports de table en bois. Service clé en main.",
    h1: "Menu digital et QR code pour restaurants à Montréal.",
    eyebrow: "Montréal",
    directAnswer:
      "Vistaire crée des menus digitaux et des menus QR code pour les restaurants de Montréal. Nous venons photographier vos plats, composons une carte à votre image et préparons des supports pour vos tables. Le client scanne et lit votre menu dans sa langue, sans application. La mise en place commence à 1 500 $.",
    context: {
      heading: "Conçu à Montréal, pour les tables d'ici",
      body: [
        "Une même salle accueille des habitués, des voisins et des visiteurs du monde entier. La carte s'ouvre en français, en anglais ou dans d'autres langues, avec les prix dans la devise choisie.",
        "Du Vieux-Montréal au Plateau, de Griffintown à Saint-Laurent, nous nous déplaçons pour photographier les plats dans votre restaurant et parler de votre carte avec vous."
      ],
      points: [
        "Photos prises dans votre restaurant",
        "Carte en français, en anglais et plus",
        "Supports en bois ou en acrylique"
      ]
    },
    productProof: {
      heading: "Une seule équipe, de la photo au QR code",
      body:
        "Vous transmettez votre carte. Vistaire s'occupe des photos, de la mise en page, des plats en 3D, du QR code et des supports choisis. Vous approuvez la maquette avant la mise en ligne.",
      points: ["Service clé en main", "Jusqu'à 5 plats en 3D", "Hébergement et maintenance compris"]
    },
    comparison: {
      heading: "Outil en ligne ou service montréalais ?",
      basicLabel: "Outil en ligne",
      vistaireLabel: "Vistaire à Montréal",
      rows: [
        {
          label: "Photos",
          basic: "À fournir vous-même.",
          vistaire: "Prises sur place, dans votre restaurant."
        },
        {
          label: "Création",
          basic: "Un gabarit à remplir.",
          vistaire: "Une carte composée pour votre établissement."
        },
        {
          label: "Accompagnement",
          basic: "Une aide à distance, selon le forfait.",
          vistaire: "Une équipe d'ici, du premier échange à la mise en ligne."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/maison-elyse-n1.png",
      alt: "Plat signature présenté dans un menu digital conçu à Montréal"
    },
    faq: [
      {
        question: "Qui crée des menus QR code pour restaurants à Montréal ?",
        answer:
          "Vistaire photographie vos plats sur place à Montréal et crée votre carte avec QR code. Pour voir le résultat sur téléphone, ouvrez le menu de démonstration de Maison Élyse et la fiche des ravioles de chèvre frais au miel de Montérégie."
      },
      {
        question: "Combien coûte un menu digital à Montréal ?",
        answer:
          "Avec Vistaire, à partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les collections avec supports de table commencent à 2 000 $ CAD de mise en place."
      },
      {
        question: "Le menu peut-il être bilingue ?",
        answer:
          "Oui. Le menu peut être présenté en français, en anglais et dans d'autres langues. Le client choisit la sienne."
      },
      {
        question: "Vous déplacez-vous au restaurant ?",
        answer:
          "Oui. Vistaire photographie les plats directement chez vous. La prise de vue fait partie de la mise en place."
      },
      {
        question: "Combien de temps avant la mise en ligne ?",
        answer:
          "Généralement environ deux semaines après la validation des maquettes et la réception des éléments nécessaires."
      }
    ],
    service: {
      name: "Menu digital restaurant Montréal Vistaire",
      serviceType: "Menu digital et menu QR code pour restaurants à Montréal",
      description:
        "Création de menus digitaux avec QR code pour restaurants montréalais : photos sur place, carte bilingue, plats en 3D et supports de table."
    },
    areaServed: [
      "Montréal",
      "Vieux-Montréal",
      "Griffintown",
      "Le Plateau-Mont-Royal",
      "Outremont",
      "Westmount",
      "Saint-Laurent"
    ],
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-digital-restaurant-laval", label: "Menu digital à Laval" },
      { href: "/menu-digital-restaurant-brossard", label: "Menu digital à Brossard" },
      coreLinks.digital,
      coreLinks.pricing
    )
  },
  {
    slug: "menu-digital-restaurant-laval",
    path: "/menu-digital-restaurant-laval",
    type: "local",
    cluster: "Local Laval",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.74,
    queries: [
      "menu digital restaurant Laval",
      "menu QR code restaurant Laval",
      "service menu digital restaurant Laval"
    ],
    metadataTitle: "Menu digital et QR code restaurant Laval | Vistaire",
    metadataDescription:
      "Menu digital et QR code pour restaurants à Laval : photos prises sur place, carte lisible en groupe, allergènes, plats en 3D et supports de table.",
    h1: "Menu digital et QR code pour restaurants à Laval.",
    eyebrow: "Laval",
    directAnswer:
      "Vistaire crée des menus digitaux avec QR code pour les restaurants de Laval. En famille ou en groupe, chaque client ouvre la carte sur son propre téléphone, sans attendre un menu ni installer d'application. Photos prises sur place, fiches plats, allergènes et plats en 3D : tout est préparé avec vous.",
    context: {
      heading: "Une grande table, une carte pour chacun",
      body: [
        "En famille, entre collègues, après un spectacle : à Laval, on mange souvent à plusieurs. Chacun ouvre la carte sur son téléphone et choisit à son rythme.",
        "Vistaire se déplace à Laval pour photographier vos plats et préparer la carte avec vous. Vous approuvez la maquette avant la mise en ligne."
      ],
      points: [
        "Photos prises dans votre restaurant",
        "Lecture facile pour les groupes",
        "Supports en bois ou en acrylique"
      ]
    },
    productProof: {
      heading: "De votre cuisine à leur téléphone",
      body:
        "Vous transmettez la carte et choisissez les plats à montrer. Nous nous occupons des photos, de la mise en page, des langues, du QR code et des supports.",
      points: [
        "Laval et Rive-Nord",
        "Carte bilingue",
        "Service clé en main"
      ]
    },
    comparison: {
      heading: "QR code simple ou menu Vistaire à Laval ?",
      basicLabel: "QR code simple",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Après le scan",
          basic: "Souvent un PDF ou une liste.",
          vistaire: "Une carte faite pour le téléphone."
        },
        {
          label: "Les plats",
          basic: "Des noms et des prix.",
          vistaire: "Des photos prises chez vous."
        },
        {
          label: "Sur la table",
          basic: "Un code à disposer soi-même.",
          vistaire: "Un support assorti, selon la collection."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/ravioles-chevre-miel-monteregie.png",
      alt: "Carte digitale Vistaire pour restaurant à Laval"
    },
    faq: [
      {
        question: "Qui crée des menus digitaux pour restaurants à Laval ?",
        answer:
          "Vistaire, un studio de Montréal qui se déplace à Laval. Le service comprend les photos, le menu, le QR code, l'hébergement et la maintenance."
      },
      {
        question: "Combien coûte un menu QR code à Laval ?",
        answer:
          "À partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les collections avec supports commencent à 2 000 $ CAD de mise en place."
      },
      {
        question: "Le menu convient-il aux grands groupes ?",
        answer:
          "Oui. Chacun ouvre le menu sur son téléphone. Dans le menu de démonstration de Trouvable, une personne peut consulter la fiche du Pesto Burrata Verde pendant que les autres parcourent la carte."
      },
      {
        question: "Le menu peut-il être bilingue ?",
        answer:
          "Oui. Français, anglais et d'autres langues peuvent être proposés dans la même carte."
      },
      {
        question: "Le QR code est-il inclus ?",
        answer:
          "Oui, dans chaque collection. Les collections physiques comprennent aussi jusqu'à 20 supports de table personnalisés."
      }
    ],
    service: {
      name: "Menu digital restaurant Laval Vistaire",
      serviceType: "Menu digital et menu QR code pour restaurants à Laval",
      description:
        "Carte mobile QR pour restaurants lavallois avec fiches plats, prix, photos et allergènes."
    },
    areaServed: ["Laval", "Rive-Nord", "Québec", "Canada"],
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-digital-restaurant-montreal", label: "Menu digital à Montréal" },
      { href: "/menu-digital-restaurant-brossard", label: "Menu digital à Brossard" },
      coreLinks.qr
    )
  },
  {
    slug: "menu-digital-restaurant-brossard",
    path: "/menu-digital-restaurant-brossard",
    type: "local",
    cluster: "Local Brossard",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.74,
    queries: [
      "menu digital restaurant Brossard",
      "menu QR code restaurant Brossard",
      "carte digitale restaurant Brossard"
    ],
    metadataTitle: "Menu digital et QR code restaurant Brossard | Vistaire",
    metadataDescription:
      "Menu digital et QR code pour restaurants à Brossard : photos prises sur place, fiches plats, allergènes, plats en 3D et supports de table en bois.",
    h1: "Menu digital et QR code pour restaurants à Brossard.",
    eyebrow: "Brossard",
    directAnswer:
      "Vistaire crée des menus digitaux avec QR code pour les restaurants de Brossard et de la Rive-Sud. Le client scanne le support posé sur la table, choisit sa langue et découvre les plats en photo, avec leurs prix et leurs allergènes. La prise de vue se fait chez vous, sans application pour vos clients.",
    context: {
      heading: "La soirée commence avant le premier plat",
      body: [
        "On vient à Brossard pour manger, magasiner et passer la soirée. Une carte qui s'ouvre tout de suite laisse le temps de s'installer et de choisir.",
        "La carte garde les couleurs et le ton du lieu. Vistaire vient photographier les plats sur place, puis vous fait valider chaque écran."
      ],
      points: [
        "Photos prises chez vous",
        "Une carte dans la langue du client",
        "Supports en bois ou en acrylique"
      ]
    },
    productProof: {
      heading: "Un service complet sur la Rive-Sud",
      body:
        "Du quartier DIX30 au boulevard Taschereau, nous nous déplaçons pour la prise de vue. Le menu, le QR code et les supports sont ensuite préparés pour votre salle.",
      points: [
        "Brossard et Rive-Sud",
        "Jusqu'à 5 plats en 3D",
        "Hébergement compris"
      ]
    },
    comparison: {
      heading: "PDF ou menu digital à Brossard ?",
      basicLabel: "PDF par QR code",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Première impression",
          basic: "Un document à agrandir.",
          vistaire: "Votre nom, vos couleurs, vos plats."
        },
        {
          label: "Détails",
          basic: "Tout au même niveau.",
          vistaire: "Une fiche pour chaque plat à montrer."
        },
        {
          label: "Langues",
          basic: "Un fichier par langue.",
          vistaire: "Une seule carte, plusieurs langues."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Tarte citron et basilic dans un menu digital pour restaurant à Brossard"
    },
    faq: [
      {
        question: "Qui crée des menus QR code pour restaurants à Brossard ?",
        answer:
          "Vistaire, un studio de Montréal qui se déplace à Brossard et sur la Rive-Sud pour photographier les plats et préparer le menu."
      },
      {
        question: "Quel est le prix d'un menu digital à Brossard ?",
        answer:
          "À partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les collections avec supports de table commencent à 2 000 $ CAD de mise en place."
      },
      {
        question: "Peut-on remplacer notre PDF actuel ?",
        answer:
          "Oui. Vistaire reprend vos plats et vos prix, puis recompose la carte pour le téléphone."
      },
      {
        question: "Le menu peut-il garder l'identité du restaurant ?",
        answer:
          "Oui. Vous validez les couleurs, les photos et les textes. Dans le menu de démonstration de Sauge Noire, la fiche de la Betterave sous la cendre reprend les couleurs de la carte et présente les accompagnements du plat."
      },
      {
        question: "Combien de temps avant la mise en ligne ?",
        answer:
          "Généralement environ deux semaines après la validation des maquettes et la réception des éléments nécessaires."
      }
    ],
    service: {
      name: "Menu digital restaurant Brossard Vistaire",
      serviceType: "Menu digital et menu QR code pour restaurants à Brossard",
      description:
        "Création de menus digitaux avec QR code pour restaurants de Brossard et de la Rive-Sud."
    },
    areaServed: ["Brossard", "Rive-Sud", "Montérégie", "Québec", "Canada"],
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-digital-restaurant-montreal", label: "Menu digital à Montréal" },
      { href: "/menu-digital-restaurant-laval", label: "Menu digital à Laval" },
      coreLinks.pdf
    )
  },
  {
    slug: "menu-digital-restaurant-haut-de-gamme",
    path: "/menu-digital-restaurant-haut-de-gamme",
    type: "vertical",
    cluster: "Haut de gamme",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: [
      "menu digital restaurant haut de gamme",
      "menu QR code restaurant haut de gamme",
      "menu interactif restaurant"
    ],
    metadataTitle: "Menu digital restaurant haut de gamme | Vistaire",
    metadataDescription:
      "Menu digital pour restaurant haut de gamme : supports en bois, photos prises sur place, fiches plats et créations à découvrir en 3D. Conçu à Montréal.",
    h1: "Menu digital pour restaurant haut de gamme. À la hauteur de la table.",
    eyebrow: "Haut de gamme",
    directAnswer:
      "Un menu digital de restaurant haut de gamme se fait remarquer par sa justesse. Le support a sa place sur la table, la photo respecte l'assiette, le texte dit l'essentiel. Vistaire compose cette carte pour votre maison : prise de vue sur place, supports en bois ou en acrylique et créations à découvrir en 3D.",
    context: {
      heading: "La carte fait partie du service",
      body: [
        "Elle arrive avec le pain et l'eau. Elle a un poids, une matière, un ton. À l'écran, elle doit garder cette tenue.",
        "Peu d'effets. De l'espace autour des mots. Une photo qui respecte l'assiette. Et une équipe qui raconte le reste."
      ],
      points: [
        "Supports en bois ou en acrylique",
        "Plats photographiés chez vous",
        "Quelques créations à découvrir en 3D"
      ]
    },
    productProof: {
      heading: "Le détail, jusque dans la main du client",
      body:
        "Une photo juste. Un mot précis. Un geste simple pour ouvrir un plat. La carte suit le ton de votre maison, de la table à l'écran, et laisse toute la place à l'accueil.",
      points: [
        "Photos sur place",
        "Bois et acrylique",
        "Plats en 3D",
        "À votre image"
      ]
    },
    comparison: {
      heading: "Un menu en ligne ou votre carte ?",
      basicLabel: "Menu en ligne courant",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "L'objet",
          basic: "Un autocollant ou un chevalet.",
          vistaire: "Un support choisi pour votre table."
        },
        {
          label: "La photo",
          basic: "Une vignette.",
          vistaire: "Le plat, dans sa lumière."
        },
        {
          label: "Le ton",
          basic: "Le même pour tous.",
          vistaire: "Celui de votre maison."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/maison-elyse-n1.png",
      alt: "Menu digital Vistaire pour restaurant haut de gamme"
    },
    faq: [
      {
        question: "Un QR code a-t-il sa place dans un restaurant haut de gamme ?",
        answer:
          "Oui, s'il est bien présenté et si la carte qu'il ouvre a le même soin que la salle. Le support, la photo et le texte comptent autant que le code."
      },
      {
        question: "Peut-on proposer la carte imprimée et la carte digitale ?",
        answer:
          "Oui. La carte imprimée accueille, la carte digitale montre les plats, les langues et les allergènes. Vous choisissez leur place."
      },
      {
        question: "Le menu portera-t-il l'identité de la maison ?",
        answer:
          "Oui. Les couleurs, la typographie, les photos et les textes sont composés pour votre restaurant, puis validés avec vous."
      },
      {
        question: "Quels supports conviennent à une belle table ?",
        answer:
          "Les collections Sculpté, Carré et Signature sont en bois. La collection Acrylique repose sur une base en bois."
      },
      {
        question: "Faut-il montrer tous les plats en 3D ?",
        answer:
          "Non. Choisissez ceux dont le dressage mérite qu'on en fasse le tour. Jusqu'à cinq plats en 3D sont compris."
      }
    ],
    service: {
      name: "Menu digital haut de gamme Vistaire",
      serviceType: "Menu digital pour restaurants haut de gamme",
      description:
        "Menu digital, photographie sur place, supports de table et plats en 3D pour restaurants haut de gamme."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-digital-restaurant-gastronomique", label: "Restaurant gastronomique" },
      coreLinks.digital,
      coreLinks.qr,
      coreLinks.pricing
    )
  },
  {
    slug: "menu-digital-restaurant-gastronomique",
    path: "/menu-digital-restaurant-gastronomique",
    type: "vertical",
    cluster: "Restaurant gastronomique",
    commercialIntent: "high",
    priority: "P1",
    sitemapPriority: 0.78,
    queries: [
      "menu digital restaurant gastronomique",
      "carte digitale restaurant gastronomique",
      "menu digital restaurant chic"
    ],
    metadataTitle: "Menu digital restaurant gastronomique | Vistaire",
    metadataDescription:
      "Menu digital pour restaurant gastronomique : chaque création présentée en peu de mots, avec photo, allergènes, langues et quelques plats en 3D.",
    h1: "Menu digital pour restaurant gastronomique. Le mot juste, le plat juste.",
    eyebrow: "Gastronomique",
    directAnswer:
      "Un menu digital pour restaurant gastronomique présente chaque création avec peu de mots : le produit, le geste, le prix, les allergènes. Une photo ou une vue en 3D complète le texte quand elle apporte quelque chose. Vistaire prépare cette carte avec le chef et la salle, photographie les plats sur place et la fait évoluer avec les saisons.",
    context: {
      heading: "Peu de mots, beaucoup de précision",
      body: [
        "Une carte gastronomique suggère. Elle nomme un produit, un geste, une saison. Le maître d'hôtel fait le reste.",
        "Le digital doit respecter ce silence. Il montre ce qu'on lui demande, puis s'efface."
      ],
      points: [
        "Des descriptions courtes",
        "Les allergènes sur chaque création",
        "Une carte qui suit les saisons"
      ]
    },
    productProof: {
      heading: "Votre menu dégustation, à l'écran",
      body:
        "Les services s'enchaînent dans l'ordre. Une création peut s'ouvrir pour montrer son dressage ou un accord. Les autres gardent leur mystère.",
      points: [
        "Ordre des services",
        "Accords mets et vins",
        "Quelques créations en 3D"
      ]
    },
    comparison: {
      heading: "Carte papier ou menu Vistaire ?",
      basicLabel: "Carte papier",
      vistaireLabel: "Menu Vistaire",
      rows: [
        {
          label: "Saison",
          basic: "Une nouvelle impression.",
          vistaire: "Une création remplacée quand elle change."
        },
        {
          label: "Langues",
          basic: "Une carte par langue.",
          vistaire: "La langue du client, dans la même carte."
        },
        {
          label: "Allergènes",
          basic: "Demandés à l'équipe.",
          vistaire: "Déclarés sur la fiche, confirmés par l'équipe."
        }
      ]
    },
    included: [...defaultIncluded],
    visualImage: {
      src: "/images/demo/dishes/homard-bleu-bisque-fenouil.png",
      alt: "Carte digitale Vistaire pour restaurant gastronomique"
    },
    faq: [
      {
        question: "Un restaurant gastronomique a-t-il besoin d'un menu digital ?",
        answer:
          "Pas toujours. Il devient utile si la carte change souvent, si vos clients parlent plusieurs langues ou si certaines créations gagnent à être montrées."
      },
      {
        question: "Peut-on garder la carte papier ?",
        answer:
          "Oui. Le papier peut servir l'accueil, et le digital les langues, les allergènes et les photos."
      },
      {
        question: "Comment présenter un menu dégustation ?",
        answer:
          "Suivez l'ordre des services. Donnez à chacun un titre court, son produit principal et ses allergènes."
      },
      {
        question: "La 3D convient-elle à la gastronomie ?",
        answer:
          "Oui, pour quelques créations dont le volume ou le dressage se comprend mal en photo."
      },
      {
        question: "Un menu digital respecte-t-il le rythme d'un repas gastronomique ?",
        answer:
          "Oui, s'il reste discret. Le client lit, choisit, puis pose son téléphone. L'équipe garde le récit et le conseil."
      }
    ],
    service: {
      name: "Menu digital restaurant gastronomique Vistaire",
      serviceType: "Menu digital pour restaurants gastronomiques",
      description:
        "Menu digital pour restaurants gastronomiques : fiches plats, allergènes, plusieurs langues et quelques créations en 3D."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      { href: "/menu-digital-restaurant-haut-de-gamme", label: "Restaurant haut de gamme" },
      { href: "/fiche-plat-digitale-restaurant", label: "Fiches plats" },
      coreLinks.digital,
      coreLinks.pricing
    )
  },
  {
    slug: "creation-menu-restaurant",
    path: "/creation-menu-restaurant",
    type: "aeo",
    cluster: "Création de menu restaurant",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.83,
    queries: [
      "création menu restaurant",
      "conception menu restaurant",
      "menu restaurant en ligne"
    ],
    metadataTitle: "Création de menu restaurant en ligne | Vistaire",
    metadataDescription:
      "Création de menu restaurant clé en main : photos prises sur place, menu en ligne, QR code, langues, allergènes et plats en 3D. Dès 1 500 $ et 200 $ par mois.",
    h1: "Création de menu restaurant, de la photo à la table.",
    eyebrow: "Création de menu",
    directAnswer:
      "La création d'un menu de restaurant en ligne comprend quatre étapes : photographier les plats, organiser la carte, la mettre en page pour le téléphone, puis la relier à un QR code. Vistaire s'occupe des quatre. Vous validez la maquette avant la mise en ligne, généralement environ deux semaines après la réception des éléments nécessaires.",
    context: {
      heading: "Vous cuisinez. Nous préparons la carte.",
      body: [
        "Un menu se prépare rarement entre deux services. Vistaire vient photographier vos plats au restaurant, reprend votre carte actuelle et compose un menu à votre image.",
        "Votre carte papier ou votre PDF suffit pour commencer. Nous reprenons les catégories, les plats, les prix, les descriptions et les allergènes que vous déclarez. Rien n'est publié avant votre accord."
      ],
      points: [
        "Photos de vos plats prises sur place",
        "Maquette validée avec vous",
        "Mise en ligne et QR code inclus"
      ]
    },
    productProof: {
      heading: "Une carte complète, pas un gabarit",
      body:
        "Vos couleurs, vos plats, vos mots. La carte s'ouvre dans le navigateur, sans application, avec des fiches plats, plusieurs langues et jusqu'à cinq plats en 3D.",
      points: ["Fiches plats avec photos", "Plusieurs langues et devises", "Jusqu'à 5 plats en 3D"]
    },
    comparison: {
      heading: "Créer son menu soi-même ou le confier ?",
      basicLabel: "Le faire soi-même",
      vistaireLabel: "Avec Vistaire",
      rows: [
        {
          label: "Photos",
          basic: "À prendre, trier et retoucher vous-même.",
          vistaire: "Prises au restaurant par Vistaire."
        },
        {
          label: "Mise en page",
          basic: "Un gabarit à adapter à votre carte.",
          vistaire: "Un menu composé selon votre identité."
        },
        {
          label: "Votre temps",
          basic: "Vous gérez chaque étape.",
          vistaire: "Vous transmettez la carte et validez."
        },
        {
          label: "Hébergement et entretien",
          basic: "Selon l'outil et le forfait choisis.",
          vistaire: "Compris dans l'abonnement."
        }
      ]
    },
    included: [
      { title: "1. Photos et préparation", text: "Vistaire photographie vos plats sur place et réunit les éléments de votre carte." },
      { title: "2. Maquette", text: "Nous composons le menu numérique et, avec une collection physique, les supports de table." },
      { title: "3. Validation", text: "Vous vérifiez et approuvez tout avant la production finale." },
      { title: "4. Production", text: "Le menu est finalisé. Les supports choisis sont fabriqués." },
      { title: "5. Mise en ligne", text: "Vistaire active le menu et son QR code lorsque tout est prêt." },
      { title: "Le prix", text: "Mise en place dès 1 500 $ CAD, puis 200 $ CAD par mois avec hébergement et maintenance. Taxes et options en sus." }
    ],
    visualImage: {
      src: "/images/demo/dishes/risotto-cepes-parmesan.png",
      alt: "Risotto aux cèpes photographié pour un menu de restaurant en ligne"
    },
    faq: [
      {
        question: "Combien coûte la création d'un menu de restaurant en ligne ?",
        answer:
          "Avec Vistaire, la mise en place commence à 1 500 $ CAD et l'abonnement est de 200 $ CAD par mois, avant taxes. Les photos sur place, le menu, le QR code, l'hébergement et la maintenance sont compris."
      },
      {
        question: "Combien de temps faut-il pour créer un menu de restaurant ?",
        answer:
          "Généralement environ deux semaines après la validation des maquettes et la réception des éléments nécessaires. Le délai varie selon la taille de la carte et la fabrication des supports."
      },
      {
        question: "Que faut-il fournir pour commencer ?",
        answer:
          "Votre carte actuelle, papier ou PDF, avec les prix et les allergènes à jour. Vistaire prend les photos des plats au restaurant."
      },
      {
        question: "Peut-on créer un menu en plusieurs langues ?",
        answer:
          "Oui. Le menu peut être présenté en plusieurs langues et afficher plusieurs devises."
      },
      {
        question: "Peut-on modifier un prix après la mise en ligne ?",
        answer:
          "Oui. La carte évolue sans réimprimer le QR code : il garde la même adresse."
      },
      {
        question: "Vistaire imprime-t-il aussi des menus papier ?",
        answer:
          "Non. Vistaire crée le menu digital et des supports QR pour la table. Votre carte papier peut rester en service à côté."
      }
    ],
    service: {
      name: "Création de menu restaurant Vistaire",
      serviceType: "Création et conception de menu de restaurant en ligne",
      description:
        "Photos sur place, conception du menu digital, QR code, hébergement et maintenance pour restaurants."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      coreLinks.pricing,
      coreLinks.digital,
      { href: "/menu-restaurant-photos", label: "Menu avec photos" },
      { href: "/support-menu-qr-code-restaurant", label: "Supports de menu QR code" }
    )
  },
  {
    slug: "support-menu-qr-code-restaurant",
    path: "/support-menu-qr-code-restaurant",
    type: "aeo",
    cluster: "Support menu et QR code",
    commercialIntent: "very-high",
    priority: "P0",
    sitemapPriority: 0.82,
    queries: [
      "support menu restaurant",
      "support QR code restaurant",
      "porte menu restaurant bois",
      "support QR code table"
    ],
    metadataTitle: "Support menu QR code restaurant en bois | Vistaire",
    metadataDescription:
      "Supports de menu QR code pour tables de restaurant : bois, acrylique, quatre collections personnalisées. Jusqu'à 20 supports avec votre menu digital.",
    h1: "Supports de menu QR code, en bois et en acrylique.",
    eyebrow: "Supports de table",
    directAnswer:
      "Un support de menu QR code se pose sur la table et ouvre la carte du restaurant sur le téléphone du client. Vistaire propose quatre collections : Acrylique, Sculpté, Carré et Signature. Chacune comprend jusqu'à 20 supports personnalisés, le menu digital et les photos des plats prises sur place.",
    context: {
      heading: "Le premier geste se fait à table.",
      body: [
        "Avant le menu, le client voit le support. Sa matière et ses lignes doivent aller avec la table, le couvert et la lumière de la salle.",
        "Le bois apporte sa chaleur. L'acrylique laisse respirer la table. Les maquettes sont préparées pour votre restaurant, puis validées avec vous avant la fabrication."
      ],
      points: [
        "Quatre collections, deux matières",
        "QR code personnalisé",
        "Maquette approuvée avant fabrication"
      ]
    },
    productProof: {
      heading: "Quatre collections. Une seule carte.",
      body:
        "La forme change, l'expérience reste la même : le client scanne, votre menu s'ouvre dans le navigateur. Aucune application à installer.",
      points: ["Acrylique, sur base en bois", "Sculpté et Carré, en bois", "Signature, à insert noir amovible"]
    },
    comparison: {
      heading: "Autocollant, chevalet ou support Vistaire ?",
      basicLabel: "Autocollant ou chevalet standard",
      vistaireLabel: "Support Vistaire",
      rows: [
        {
          label: "Matière",
          basic: "Souvent papier, carton ou plastique.",
          vistaire: "Bois ou acrylique, selon la collection."
        },
        {
          label: "Présence",
          basic: "Un accessoire posé sur la table.",
          vistaire: "Un élément du dressage, à votre image."
        },
        {
          label: "Après le scan",
          basic: "Le menu reste à créer séparément.",
          vistaire: "Le menu digital et ses photos sont compris."
        },
        {
          label: "Changement de carte",
          basic: "À réimprimer si l'adresse du menu change.",
          vistaire: "La carte change, le QR code reste."
        }
      ]
    },
    included: [
      { title: "Acrylique", text: "Une plaque verticale transparente sur une base en bois. Mise en place à partir de 2 000 $ CAD." },
      { title: "Sculpté", text: "Une silhouette verticale en bois, à l'angle arrondi et travaillé. Mise en place à partir de 2 050 $ CAD." },
      { title: "Carré", text: "Un format compact en bois, avec le QR code intégré au support. Mise en place à partir de 2 100 $ CAD." },
      { title: "Signature", text: "Une présentation horizontale en bois, avec un insert QR noir amovible. Mise en place à partir de 2 200 $ CAD." },
      { title: "Compris avec chaque collection", text: "Jusqu'à 20 supports personnalisés, le menu digital, les photos sur place et jusqu'à 5 plats en 3D." },
      { title: "Abonnement", text: "200 $ CAD par mois pour toutes les collections, avec hébergement et maintenance. Taxes et options en sus." }
    ],
    visualImage: {
      src: "/images/demo/dishes/negroni-vieilli-fut.png",
      alt: "Negroni vieilli en fût servi près d'un support de menu QR code"
    },
    faq: [
      {
        question: "Quel support choisir pour un menu QR code de restaurant ?",
        answer:
          "Choisissez selon votre table. L'acrylique convient à un décor épuré, le bois à une ambiance chaleureuse. Un format bas comme Signature libère la vue, un format vertical se repère vite."
      },
      {
        question: "Les supports sont-ils personnalisés ?",
        answer:
          "Oui. Une maquette est préparée pour votre restaurant et vous l'approuvez avant la fabrication."
      },
      {
        question: "Combien de supports sont compris ?",
        answer:
          "Jusqu'à 20 avec les collections physiques. Des supports supplémentaires peuvent être commandés selon la collection."
      },
      {
        question: "Faut-il changer les supports quand le menu change ?",
        answer:
          "Non. Le QR code garde la même adresse. Vos plats et vos prix changent en ligne."
      },
      {
        question: "Peut-on utiliser ses propres supports ?",
        answer:
          "Oui. Avec Vistaire Digital, le QR code est livré en fichier pour votre menu papier ou vos supports actuels. La mise en place est de 1 500 $ CAD."
      },
      {
        question: "Un porte-menu QR code remplace-t-il la carte papier ?",
        answer:
          "Il peut la remplacer ou l'accompagner. Plusieurs restaurants gardent quelques cartes papier pour les clients qui les préfèrent."
      }
    ],
    service: {
      name: "Supports de menu QR code Vistaire",
      serviceType: "Supports de table en bois et en acrylique avec menu QR code",
      description:
        "Quatre collections de supports QR personnalisés pour tables de restaurant, livrées avec un menu digital."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: { href: "/tarifs-menu-digital-restaurant", label: "Voir les collections" },
    relatedLinks: links(
      coreLinks.qr,
      coreLinks.pricing,
      { href: "/creation-menu-restaurant", label: "Création de menu restaurant" },
      { href: "/menu-qr-code-gratuit-ou-payant", label: "QR code gratuit ou payant" }
    )
  },
  {
    slug: "menu-qr-code-gratuit-ou-payant",
    path: "/menu-qr-code-gratuit-ou-payant",
    type: "aeo",
    cluster: "Menu QR code gratuit",
    commercialIntent: "high",
    priority: "P0",
    sitemapPriority: 0.81,
    queries: [
      "menu QR code gratuit",
      "créer un QR code pour menu restaurant gratuit",
      "menu restaurant gratuit en ligne"
    ],
    metadataTitle: "Menu QR code gratuit ou payant ? Comparatif | Vistaire",
    metadataDescription:
      "Créer un menu QR code gratuit : la méthode, les limites et le vrai travail. Comparez avec un service complet : photos, supports, 3D, langues et suivi.",
    h1: "Menu QR code gratuit ou payant : que choisir ?",
    eyebrow: "Gratuit ou payant",
    directAnswer:
      "Oui, un menu QR code peut être gratuit : mettez votre PDF en ligne, copiez son adresse, puis créez un QR code avec un générateur gratuit. C'est suffisant pour une carte courte ou un dépannage. Un service payant se justifie quand vous voulez de vraies photos, une carte lisible, des supports de table et quelqu'un qui s'en occupe.",
    context: {
      heading: "Le code est gratuit. Le menu, c'est le travail.",
      body: [
        "Générer un QR code prend une minute. Photographier les plats, écrire la carte, la rendre lisible sur téléphone, la traduire et la tenir à jour prend bien plus longtemps.",
        "Pour le faire vous-même : préparez votre menu dans l'outil de votre choix, publiez-le à une adresse stable, créez le QR code, puis testez-le sur plusieurs téléphones avant d'imprimer. Si l'adresse change et que le code est statique, il faudra tout réimprimer."
      ],
      points: [
        "Vérifiez que l'adresse du menu ne changera pas",
        "Lisez les limites du forfait gratuit",
        "Testez le code dans la lumière de votre salle"
      ]
    },
    productProof: {
      heading: "Ce que vous payez vraiment",
      body:
        "Avec Vistaire, vous ne payez pas un QR code. Vous payez une carte photographiée chez vous, mise en page, hébergée et entretenue, avec des supports pour vos tables si vous le souhaitez.",
      points: ["Photos de vos plats sur place", "Jusqu'à 5 plats en 3D", "Une personne qui vous accompagne"]
    },
    comparison: {
      heading: "Outil gratuit ou Vistaire ?",
      basicLabel: "Outil gratuit",
      vistaireLabel: "Vistaire",
      rows: [
        {
          label: "Prix",
          basic: "0 $, avec votre temps.",
          vistaire: "Dès 1 500 $ de mise en place, puis 200 $ par mois."
        },
        {
          label: "Photos",
          basic: "À fournir vous-même.",
          vistaire: "Prises au restaurant par Vistaire."
        },
        {
          label: "Lecture",
          basic: "Souvent un PDF ou un gabarit.",
          vistaire: "Une carte composée pour le téléphone."
        },
        {
          label: "Sur la table",
          basic: "Un code à imprimer.",
          vistaire: "Jusqu'à 20 supports en bois ou en acrylique avec une collection physique."
        },
        {
          label: "3D",
          basic: "Rarement comprise.",
          vistaire: "Jusqu'à 5 plats compris."
        },
        {
          label: "Langues",
          basic: "Selon l'outil et le forfait.",
          vistaire: "Plusieurs langues et devises."
        },
        {
          label: "Entretien",
          basic: "À votre charge.",
          vistaire: "Hébergement et maintenance compris."
        }
      ]
    },
    included: [
      { title: "Le gratuit suffit si…", text: "Votre carte est courte, change peu, et un PDF lisible répond à vos clients." },
      { title: "Un outil abordable convient si…", text: "Vous avez déjà de bonnes photos et du temps pour monter et tenir la carte vous-même." },
      { title: "Vistaire vaut le prix si…", text: "Vos plats méritent d'être vus, votre salle a une identité, et vous préférez confier le travail." },
      { title: "Première année, sans surprise", text: "Vistaire Digital : 1 500 $ de mise en place et 12 mois à 200 $, soit 3 900 $ CAD avant taxes et options." },
      { title: "Ce que ce prix remplace", text: "Une séance photo, une mise en page, des productions 3D, un hébergement et un entretien, souvent achetés séparément." },
      { title: "Un calcul simple", text: "Un abonnement de 200 $ par mois représente environ 6,60 $ par jour. Comparez-le à la marge d'un plat ou d'un dessert de plus." }
    ],
    visualImage: {
      src: "/images/demo/dishes/tarte-citron-basilic-pourpre.png",
      alt: "Tarte citron et basilic pourpre présentée dans un menu QR code"
    },
    faq: [
      {
        question: "Comment créer un QR code gratuit pour un menu de restaurant ?",
        answer:
          "Publiez votre menu à une adresse stable, collez cette adresse dans un générateur de QR code gratuit, téléchargez l'image, puis testez-la sur plusieurs téléphones avant de l'imprimer."
      },
      {
        question: "Un QR code gratuit expire-t-il ?",
        answer:
          "Un QR code statique n'expire pas : il contient directement l'adresse. Un code dynamique dépend du service qui le gère et de ses conditions. Vérifiez-les avant d'imprimer."
      },
      {
        question: "Peut-on faire un menu QR code avec Canva ou un PDF ?",
        answer:
          "Oui. Vous pouvez concevoir la carte, la publier et créer un QR code vers elle. Vérifiez surtout la taille du texte : un format papier oblige souvent le client à zoomer."
      },
      {
        question: "Pourquoi payer pour un menu QR code ?",
        answer:
          "Pour ce qui vient après le scan : les photos, la lisibilité, les langues, les fiches plats, les supports et l'entretien. Si un PDF vous suffit, un outil gratuit est le bon choix."
      },
      {
        question: "Combien coûte un menu QR code avec Vistaire ?",
        answer:
          "À partir de 1 500 $ CAD de mise en place et 200 $ CAD par mois, avant taxes. Les collections avec supports de table commencent à 2 000 $ CAD de mise en place."
      },
      {
        question: "Vistaire garantit-il plus de ventes ?",
        answer:
          "Non. Aucun menu ne peut le garantir. Vistaire montre mieux vos plats ; le résultat dépend aussi de votre carte, de vos prix et de votre service."
      }
    ],
    service: {
      name: "Menu QR code Vistaire",
      serviceType: "Menu QR code clé en main pour restaurants",
      description:
        "Menu QR code avec photos sur place, plats en 3D, plusieurs langues, hébergement et maintenance."
    },
    primaryCta: coreLinks.meeting,
    secondaryCta: coreLinks.sampleMenu,
    relatedLinks: links(
      coreLinks.pricing,
      coreLinks.qr,
      { href: "/menu-qr-sans-pdf", label: "Menu QR sans PDF" },
      { href: "/creation-menu-restaurant", label: "Création de menu restaurant" }
    )
  }
];

export const SEO_GEO_PAGES = withEditorialQueryEvidence(SEO_GEO_PAGE_DRAFTS);
