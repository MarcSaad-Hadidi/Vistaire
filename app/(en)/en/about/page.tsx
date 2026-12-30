import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { VistaireAboutPreview } from "@/components/vistaire-preview/VistaireAboutPreview";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";
import { socialImages, absoluteUrl, buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo";

const canonicalPath = "/en/about";
const title = "About Vistaire";
const description =
  "Vistaire is a Montreal studio creating digital and QR code menus for restaurants, from dish photography to the stand on the table.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("ABOUT:hero", "en").openGraph,
    url: absoluteUrl(canonicalPath),
    title,
    description:
      "A digital menu that extends the restaurant experience without replacing service.",
    locale: LOCALE_OPEN_GRAPH.en,
    type: "website"
  },
  twitter: {
    images: socialImages("ABOUT:hero", "en").twitter,
    card: "summary_large_image",
    title,
    description:
      "A digital menu that extends the restaurant experience without replacing service."
  }
};

export default function AboutPageEn() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            path: canonicalPath,
            name: title,
            description,
            locale: "en"
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "About", path: canonicalPath }
          ])
        ]}
      />
      <VistaireAboutPreview locale="en" routeMode="production" />
    </>
  );
}
