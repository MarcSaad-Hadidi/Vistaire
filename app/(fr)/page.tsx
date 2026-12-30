import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ImmersiveLanding } from "@/components/immersive/ImmersiveLanding";
import { socialImages,
  DEFAULT_SITE_DESCRIPTION,
  absoluteUrl,
  buildVistaireServiceJsonLd,
  buildWebPageJsonLd
} from "@/lib/seo";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menu digital et QR code pour restaurant à Montréal | Vistaire",
  description: DEFAULT_SITE_DESCRIPTION,
  alternates: buildPageAlternates("/"),
  openGraph: {
    type: "website",
    images: socialImages("DIGITAL:hero", "fr").openGraph,
    url: absoluteUrl("/"),
    title: "Menu digital et QR code pour restaurant à Montréal | Vistaire",
    description: DEFAULT_SITE_DESCRIPTION,
    locale: LOCALE_OPEN_GRAPH.fr
  },
  twitter: {
    images: socialImages("DIGITAL:hero", "fr").twitter,
    card: "summary_large_image",
    title: "Menu digital et QR code pour restaurant à Montréal | Vistaire",
    description: DEFAULT_SITE_DESCRIPTION
  }
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            path: "/",
            name: "Menu digital et QR code pour restaurant à Montréal | Vistaire",
            description: DEFAULT_SITE_DESCRIPTION
          }),
          buildVistaireServiceJsonLd()
        ]}
      />
      <ImmersiveLanding />
    </>
  );
}
