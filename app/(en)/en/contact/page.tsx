import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { VistaireContactPreview } from "@/components/vistaire-preview/VistaireContactPreview";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";
import { socialImages,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd
} from "@/lib/seo";

const canonicalPath = "/en/contact";
const title = "Contact us";
const description =
  "Contact Vistaire in Montreal to create your restaurant's digital menu and QR code, with photos taken on site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("CONTACT:hero", "en").openGraph,
    url: absoluteUrl(canonicalPath),
    title,
    description:
      "Talk to Vistaire about your menu, dish pages and mobile experience.",
    locale: LOCALE_OPEN_GRAPH.en,
    type: "website"
  },
  twitter: {
    images: socialImages("CONTACT:hero", "en").twitter,
    card: "summary_large_image",
    title,
    description:
      "Talk to Vistaire about your menu, dish pages and mobile experience."
  }
};

export default function ContactPageEn() {
  return (
    <>
      <JsonLd
        data={[
          buildContactPageJsonLd({
            path: canonicalPath,
            name: title,
            description,
            locale: "en"
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Contact", path: canonicalPath }
          ])
        ]}
      />
      <VistaireContactPreview locale="en" routeMode="production" />
    </>
  );
}
