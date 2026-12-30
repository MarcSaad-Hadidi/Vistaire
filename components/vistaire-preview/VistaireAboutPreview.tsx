import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CinematicPage, type CinematicChapter } from "@/components/immersive/CinematicPage.jsx";
import { CinematicFooter } from "@/components/immersive/pages/CinematicFooter";
import { SeoFaq } from "@/components/seo/SeoFaq";
import type { Locale } from "@/lib/i18n";
import { buildFaqPageJsonLd } from "@/lib/seo";
import {
  getVistaireChromeRoutes,
  PreviewNav,
  type VistaireRouteMode,
} from "./VistairePreviewChrome";

const COPY = {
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

// About page, "a Montreal house for restaurants": the room seen from afar,
// the plate up close, the three values side by side, the table from above.
export function VistaireAboutPreview({
  locale = "fr",
  routeMode = "production",
}: {
  locale?: Locale;
  routeMode?: VistaireRouteMode;
}) {
  const routes = getVistaireChromeRoutes(routeMode, locale);
  const copy = COPY[locale];
  const chapters: CinematicChapter[] = [
    {
      id: "a-propos",
      shot: "about-room",
      titleId: "about-preview-title",
      content: (
        <>
          <span className="eyebrow">{copy.badge}</span>
          <h1 id="about-preview-title">{copy.title} <em>{copy.titleAccent}</em></h1>
          <p><strong>{copy.proposition}</strong></p>
          <p>{copy.intro}</p>
          <div className="cinematic-actions">
            <Link className="action" href={routes.appointment} prefetch={false}>{copy.appointment}</Link>
            <Link className="action action-dark" href="#vision" prefetch={false}>{copy.discover}</Link>
          </div>
        </>
      ),
    },
    {
      id: "vision",
      shot: "about-vision",
      align: "right",
      titleId: "about-vision-title",
      content: (
        <>
          <span className="eyebrow">{copy.visionBadge}</span>
          <h2 id="about-vision-title">{copy.visionTitle}</h2>
          <p>{copy.visionA}</p>
          <p>{copy.visionB}</p>
        </>
      ),
    },
    {
      id: "service",
      shot: "about-values",
      align: "center",
      titleId: "about-service-title",
      content: (
        <>
          <h2 id="about-service-title">{copy.serviceTitle}</h2>
          <dl className="cinematic-values">
            {copy.values.map((value, index) => (
              <div key={value.title}>
                <dt><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{value.title}</dt>
                <dd>{value.body}</dd>
              </div>
            ))}
          </dl>
        </>
      ),
    },
    {
      id: "univers",
      shot: "about-closing",
      titleId: "about-closing-title",
      content: (
        <>
          <h2 id="about-closing-title">{copy.closing}<br /><em>{copy.closingAccent}</em></h2>
          <div className="cinematic-actions">
            <Link className="action" href={routes.menu} prefetch={false}>{copy.explore}</Link>
            <Link className="action action-dark" href={routes.appointment} prefetch={false}>{copy.appointment}</Link>
          </div>
        </>
      ),
    },
  ];
  return (
    <>
      <PreviewNav activeSection="about" currentPath={routes.about} locale={locale} routeMode={routeMode} />
      <CinematicPage chapters={chapters} scene={{ dish: "huitres", phoneDemo: "sauge-noire", collection: "acrylique" }} footer={<CinematicFooter locale={locale} id="about" />}>
        <JsonLd data={buildFaqPageJsonLd([...copy.faq], routes.about)} />
        <section className="cinematic-guide" aria-label={copy.badge}>
          <section className="landing-faq cinematic-faq" aria-labelledby="about-faq-title">
            <div className="landing-faq-heading">
              <span className="pricing-eyebrow">FAQ</span>
              <h2 id="about-faq-title">{locale === "en" ? "Your questions." : "Vos questions."}</h2>
            </div>
            <SeoFaq className="landing-faq-items" layout="stack" locale={locale} faqs={[...copy.faq]} />
          </section>
        </section>
      </CinematicPage>
    </>
  );
}
