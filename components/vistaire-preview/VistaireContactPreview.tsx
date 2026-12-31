import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CinematicPage, type CinematicChapter } from "@/components/immersive/CinematicPage.jsx";
import { CinematicFooter } from "@/components/immersive/pages/CinematicFooter";
import { SeoFaq } from "@/components/seo/SeoFaq";
import type { Locale } from "@/lib/i18n";
import { buildFaqPageJsonLd, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/seo";
import {
  getVistaireChromeRoutes,
  PreviewNav,
  type VistaireRouteMode,
} from "./VistairePreviewChrome";
import { CONTACT_PAGE as COPY } from "@/lib/studioPages";

// Contact page, "let's talk": Trouvable's menu turns toward the guest, then
// rests beside its burger while the restaurant's questions are answered.
export function VistaireContactPreview({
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
      id: "contact-preview",
      shot: "contact-hero",
      titleId: "contact-preview-title",
      content: (
        <>
          <span className="eyebrow">{copy.badge}</span>
          <h1 id="contact-preview-title">{copy.title} <em>{copy.titleAccent}</em></h1>
          <p>{copy.contactBody}</p>
          <dl aria-label={copy.contactTitle} className="cinematic-contact">
            <div><dt>{copy.email}</dt><dd><a href="mailto:contact@vistaire.ca">contact@vistaire.ca</a></dd></div>
            <div><dt>{copy.phone}</dt><dd><a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a></dd></div>
            <div><dt>{copy.region}</dt><dd>{copy.regionValue}</dd></div>
            <div><dt>{copy.company}</dt><dd>Vistaire</dd></div>
          </dl>
          <div className="cinematic-actions">
            <Link className="action" href={routes.appointment} prefetch={false}>{copy.appointment}</Link>
          </div>
        </>
      ),
    },
    {
      id: "contact-restaurants",
      shot: "contact-table",
      align: "right",
      titleId: "contact-restaurants-title",
      content: (
        <>
          <span className="eyebrow">{copy.restaurantBadge}</span>
          <h2 id="contact-restaurants-title">{copy.closing} <em>{copy.closingAccent}</em></h2>
          <p>{copy.bodyA}</p>
          <p>{copy.bodyB}</p>
          <p><strong>{copy.bodyC}</strong></p>
          <div className="cinematic-actions">
            <Link className="action" href={routes.appointment} prefetch={false}>{copy.appointment}</Link>
            <Link className="action action-dark" href={routes.menu} prefetch={false}>{copy.explore}</Link>
          </div>
        </>
      ),
    },
  ];
  return (
    <>
      <PreviewNav activeSection="contact" currentPath={routes.contact} locale={locale} routeMode={routeMode} />
      <CinematicPage chapters={chapters} scene={{ dish: "burger", phoneDemo: "trouvable" }} footer={<CinematicFooter locale={locale} id="contact" />}>
        <JsonLd data={buildFaqPageJsonLd([...copy.faq], routes.contact)} />
        <section className="cinematic-guide" aria-label={copy.contactTitle}>
          <section className="landing-faq cinematic-faq" aria-labelledby="contact-faq-title">
            <div className="landing-faq-heading">
              <span className="pricing-eyebrow">FAQ</span>
              <h2 id="contact-faq-title">{locale === "en" ? "Your questions." : "Vos questions."}</h2>
            </div>
            <SeoFaq className="landing-faq-items" layout="stack" locale={locale} faqs={[...copy.faq]} />
          </section>
        </section>
      </CinematicPage>
    </>
  );
}
