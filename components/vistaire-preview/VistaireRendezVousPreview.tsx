import Link from "next/link";
import { CinematicPage, type CinematicChapter } from "@/components/immersive/CinematicPage.jsx";
import { CinematicFooter } from "@/components/immersive/pages/CinematicFooter";
import type { Locale } from "@/lib/i18n";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/seo";
import {
  getVistaireChromeRoutes,
  PreviewNav,
  type VistaireRouteMode,
} from "./VistairePreviewChrome";
import { VistaireContactForm } from "./VistaireContactForm";

const COPY = {
  en: {
    formLabel: "Book a call",
    kicker: "Let’s talk about Vistaire",
    h1: "Let’s talk about your",
    titleAccent: "restaurant.",
    proposition: "Book a call for your restaurant’s digital menu.",
    intro: "A simple conversation, without commitment. You show us your menu. We show you what it can become.",
    serviceLine: "Montreal · Laval · Brossard · Quebec",
    exchangeTitle: "We start with your current menu.",
    exchangeBody:
      "The dishes to photograph, the ones to show in 3D, the languages, the allergens, the stand that suits your tables. Then the price and the schedule, clearly stated.",
    directContact: "Direct contact",
    privacyPrefix: "Before using this form, please review how Vistaire handles the information you provide in our",
    privacyLink: "Privacy policy",
    toForm: "Go to the form",
    back: "Back to contact",
    closing: "A menu made for your tables.",
  },
  fr: {
    formLabel: "Prendre rendez-vous",
    kicker: "Parlons de Vistaire",
    h1: "Parlons de votre",
    titleAccent: "restaurant.",
    proposition: "Prendre rendez-vous pour le menu digital de votre restaurant.",
    intro: "Une conversation simple, sans engagement. Vous nous montrez votre carte. Nous vous montrons ce qu’elle peut devenir.",
    serviceLine: "Montréal · Laval · Brossard · Québec",
    exchangeTitle: "Nous partons de votre carte actuelle.",
    exchangeBody:
      "Les plats à photographier, ceux à montrer en 3D, les langues, les allergènes, le support qui convient à vos tables. Puis le prix et le calendrier, clairement.",
    directContact: "Contact direct",
    privacyPrefix: "Avant d’utiliser ce formulaire, consultez la façon dont Vistaire traite les renseignements que vous fournissez dans notre",
    privacyLink: "Politique de confidentialité",
    toForm: "Aller au formulaire",
    back: "Retour au contact",
    closing: "Une carte faite pour vos tables.",
  },
} as const;

// Booking page, "around your table": Sauge Noire's Carré stand and its menu,
// then the whole table seen from above, as reviewed during the call. The
// form follows in free reading so it is never pinned or animated.
export function VistaireRendezVousPreview({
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
      id: "rendez-vous-preview",
      shot: "book-hero",
      titleId: "rendez-vous-preview-title",
      content: (
        <>
          <span className="eyebrow">{copy.kicker}</span>
          <h1 id="rendez-vous-preview-title">{copy.proposition}</h1>
          <p><strong>{copy.h1} {copy.titleAccent}</strong></p>
          <p>{copy.intro}</p>
          <p className="cinematic-note">{copy.serviceLine}</p>
          <div className="cinematic-actions">
            <a className="action" href="#rendez-vous-form">{copy.toForm}</a>
          </div>
        </>
      ),
    },
    {
      id: "rendez-vous-echange",
      shot: "book-exchange",
      align: "right",
      titleId: "rendez-vous-exchange-title",
      content: (
        <>
          <h2 id="rendez-vous-exchange-title">{copy.exchangeTitle}</h2>
          <p>{copy.exchangeBody}</p>
          <p><strong>{copy.closing}</strong></p>
          <p className="cinematic-contact-line" aria-label={copy.directContact}>
            <span>{copy.directContact}</span>
            <a href="mailto:contact@vistaire.ca">contact@vistaire.ca</a>
            <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a>
          </p>
        </>
      ),
    },
  ];
  return (
    <>
      <PreviewNav
        activeSection="contact"
        contactHref={routes.contact}
        currentPath={routes.appointment}
        locale={locale}
        routeMode={routeMode}
      />
      <CinematicPage chapters={chapters} scene={{ dish: "chocolat-fume", phoneDemo: "sauge-noire", collection: "carre" }} footer={<CinematicFooter locale={locale} id="rendez-vous" />}>
        <section className="cinematic-guide">
          <section id="rendez-vous-form" className="cinematic-panel cinematic-form" aria-labelledby="rendez-vous-form-title">
            <h2 id="rendez-vous-form-title">{copy.formLabel}</h2>
            <p className="cinematic-note">
              {copy.privacyPrefix}{" "}
              <Link href={locale === "en" ? "/en/privacy-policy" : "/politique-de-confidentialite"} prefetch={false}>
                {copy.privacyLink}
              </Link>
              .
            </p>
            <VistaireContactForm locale={locale} />
            <Link className="cinematic-back" href={routes.contact} prefetch={false}>
              <span aria-hidden="true">←</span> {copy.back}
            </Link>
          </section>
        </section>
      </CinematicPage>
    </>
  );
}
