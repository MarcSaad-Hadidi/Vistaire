import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ImmersiveLanding } from "@/components/immersive/ImmersiveLanding";
import { ENGLISH_SITE_DESCRIPTION, socialImages, absoluteUrl, buildVistaireServiceJsonLd, buildWebPageJsonLd } from "@/lib/seo";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";

export const revalidate = 60;

const canonicalPath = "/en";
const title = "Digital and QR Code Menus for Restaurants, Montreal";
const description = ENGLISH_SITE_DESCRIPTION;

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("DIGITAL:hero", "en").openGraph,
    url: absoluteUrl(canonicalPath),
    title: "Digital and QR Code Menus for Restaurants, Montreal | Vistaire",
    description,
    locale: LOCALE_OPEN_GRAPH.en
  },
  twitter: {
    images: socialImages("DIGITAL:hero", "en").twitter,
    card: "summary_large_image",
    title: "Digital and QR Code Menus for Restaurants, Montreal | Vistaire",
    description
  }
};

export default function EnglishHome() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            path: canonicalPath,
            name: "Digital and QR Code Menus for Restaurants, Montreal | Vistaire",
            description,
            locale: "en"
          }),
          buildVistaireServiceJsonLd(undefined, "en")
        ]}
      />
      <ImmersiveLanding locale="en" />
    </>
  );
}
