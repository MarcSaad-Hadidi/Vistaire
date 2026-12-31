import { CONTACT_PHONE_DISPLAY } from "./seo.ts";

export const ABOUT_PAGE = {
  en: {
    badge: "About Vistaire",
    title: "Your cuisine deserves more than a",
    titleAccent: "PDF.",
    proposition: "Vistaire creates digital menus and QR code menus for restaurants.",
    intro:
      "We photograph your dishes, design the menu around your restaurant and prepare the stand for your tables. Guests scan and discover.",
    appointment: "Book a call",
    discover: "Discover Vistaire",
    visionBadge: "Our vision",
    visionTitle: "A Montreal studio. One craft: the restaurant menu.",
    visionA:
      "A restaurant takes care of the light, the plates and the welcome. Then guests scan a code and land on a document made for a printer. Vistaire was created to give the menu the same care as the room.",
    visionB:
      "We come to your restaurant, photograph your dishes and compose the menu with you. You approve every screen. We then host it and keep it running, in Montreal, across Quebec and in Canada.",
    serviceTitle: "What we look after.",
    values: [
      { title: "On-site photos", body: "Your dishes photographed at your restaurant, as they are served." },
      { title: "Up to 5 dishes in 3D", body: "Guests turn the dish around before they order it." },
      { title: "No app", body: "Your menu opens directly from the table QR code." },
    ],
    closing: "Your cuisine. Your world.",
    closingAccent: "Another dimension.",
    explore: "Explore the menus",
    faq: [
      { question: "What is Vistaire?", answer: "Vistaire is a Montreal studio that creates digital and QR code menus for restaurants. It photographs the dishes on site, designs the menu, prepares wood or acrylic table stands and presents selected dishes in 3D." },
      { question: "Where is Vistaire based?", answer: "Vistaire is based in Montreal. The studio works with restaurants in Montreal, Laval, Brossard, across Quebec and in Canada." },
      { question: "Do guests need to install an app?", answer: "No. The menu opens directly from the table QR code, in the guest’s phone browser." },
      { question: "Is every dish shown in 3D?", answer: "No. Up to five dishes are included in 3D, chosen with the restaurant. The others keep their photo, price and description." },
    ],
  },
  fr: {
    badge: "À propos de Vistaire",
    title: "Votre cuisine mérite mieux qu’un",
    titleAccent: "PDF.",
    proposition: "Vistaire crée des menus digitaux et des menus QR code pour restaurants.",
    intro:
      "Nous photographions vos plats, composons la carte à votre image et préparons le support de vos tables. Le client scanne et découvre.",
    appointment: "Prendre rendez-vous",
    discover: "Découvrir Vistaire",
    visionBadge: "Notre vision",
    visionTitle: "Un studio montréalais. Un seul métier : la carte.",
    visionA:
      "Un restaurant soigne la lumière, l’assiette et l’accueil. Puis le client scanne un code et tombe sur un document fait pour l’imprimante. Vistaire est né pour donner à la carte le même soin qu’à la salle.",
    visionB:
      "Nous venons au restaurant, photographions vos plats et composons la carte avec vous. Vous validez chaque écran. Nous l’hébergeons et l’entretenons ensuite, à Montréal, au Québec et au Canada.",
    serviceTitle: "Ce dont nous prenons soin.",
    values: [
      { title: "Photos sur place", body: "Vos plats photographiés dans votre restaurant, tels qu’ils sont servis." },
      { title: "Jusqu’à 5 plats en 3D", body: "Le client fait le tour du plat avant de le commander." },
      { title: "Sans application", body: "Votre carte s’ouvre directement depuis le QR code de la table." },
    ],
    closing: "Votre cuisine. Votre univers.",
    closingAccent: "Une autre dimension.",
    explore: "Explorer les cartes",
    faq: [
      { question: "Qu’est-ce que Vistaire ?", answer: "Vistaire est un studio montréalais qui crée des menus digitaux et des menus QR code pour restaurants. Il photographie les plats sur place, compose la carte, prépare des supports de table en bois ou en acrylique et présente certains plats en 3D." },
      { question: "Où se trouve Vistaire ?", answer: "Vistaire est établi à Montréal. Le studio travaille avec des restaurants de Montréal, de Laval, de Brossard, du Québec et du Canada." },
      { question: "Le client doit-il installer une application ?", answer: "Non. La carte s’ouvre directement depuis le QR code de la table, dans le navigateur du téléphone." },
      { question: "Tous les plats sont-ils en 3D ?", answer: "Non. Jusqu’à cinq plats en 3D sont compris, choisis avec le restaurant. Les autres gardent leur photo, leur prix et leur description." },
    ],
  },
} as const;

export const CONTACT_PAGE = {
  en: {
    badge: "Vistaire contact",
    title: "Let’s talk about your",
    titleAccent: "restaurant.",
    contactBody: "Write, call or book a time. Tell us about your restaurant and we will tell you what your menu needs.",
    restaurantBadge: "For restaurants",
    bodyA: "Vistaire creates your restaurant's digital menu: photos taken on site, a QR code for the table, and no app for your guests.",
    bodyB: "Send us your current menu, even as a PDF. We look at the dishes to photograph, the languages, the allergens, the 3D dishes and the stand for your tables.",
    bodyC: "We travel to restaurants in Montreal, Laval, Brossard and the surrounding area.",
    appointment: "Book a call",
    contactTitle: "Contact Vistaire",
    email: "Email",
    company: "Company",
    region: "Region",
    regionValue: "Montreal, Quebec, Canada",
    phone: "Phone",
    closing: "A menu made for",
    closingAccent: "your tables.",
    explore: "Discover the Vistaire menus",
    faq: [
      { question: "How can I reach Vistaire?", answer: `By email at contact@vistaire.ca or by phone at ${CONTACT_PHONE_DISPLAY}. You can also book a call online.` },
      { question: "What do we discuss in a first call?", answer: "Your current menu, the dishes to photograph, the languages, the 3D dishes, the stand and the price. You leave with a clear idea of the project." },
    ],
  },
  fr: {
    badge: "Contact Vistaire",
    title: "Parlons de votre",
    titleAccent: "restaurant.",
    contactBody: "Écrivez, appelez ou réservez un moment. Parlez-nous de votre restaurant, nous vous dirons ce dont votre carte a besoin.",
    restaurantBadge: "Pour les restaurants",
    bodyA: "Vistaire crée le menu digital de votre restaurant : photos prises sur place, QR code pour la table, aucune application pour vos clients.",
    bodyB: "Envoyez votre carte actuelle, même en PDF. Nous regardons les plats à photographier, les langues, les allergènes, les plats en 3D et le support de vos tables.",
    bodyC: "Nous nous déplaçons à Montréal, à Laval, à Brossard et dans les environs.",
    appointment: "Prendre rendez-vous",
    contactTitle: "Contacter Vistaire",
    email: "Courriel",
    company: "Entreprise",
    region: "Région",
    regionValue: "Montréal, Québec, Canada",
    phone: "Téléphone",
    closing: "Une carte faite pour",
    closingAccent: "vos tables.",
    explore: "Découvrir les cartes Vistaire",
    faq: [
      { question: "Comment joindre Vistaire ?", answer: `Par courriel à contact@vistaire.ca ou par téléphone au ${CONTACT_PHONE_DISPLAY}. Vous pouvez aussi prendre rendez-vous en ligne.` },
      { question: "De quoi parle-t-on lors d’un premier échange ?", answer: "De votre carte actuelle, des plats à photographier, des langues, des plats en 3D, du support et du prix. Vous repartez avec une idée claire du projet." },
    ],
  },
} as const;
