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
import { ABOUT_PAGE as COPY } from "@/lib/studioPages";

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
