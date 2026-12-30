import type { Metadata } from "next";
import QRCode from "qrcode";
import { JsonLd } from "@/components/JsonLd";
import { VistaireRestaurateurDashboardPreview } from "@/components/vistaire-preview/VistaireRestaurateurDashboardPreview";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";
import { socialImages,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPageServiceJsonLd,
  buildWebPageJsonLd
} from "@/lib/seo";

const canonicalPath = "/en/restaurant-preview";
const title = "Vistaire restaurant preview";
const description =
  "Watch a Vistaire restaurant Studio walkthrough: metrics, charts, dishes, planning and exports with fictional demonstration data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("DIGITAL:premium", "en").openGraph,
    url: absoluteUrl(canonicalPath),
    title: `${title} | Vistaire`,
    description,
    locale: LOCALE_OPEN_GRAPH.en,
    type: "website"
  },
  twitter: {
    images: socialImages("DIGITAL:premium", "en").twitter,
    card: "summary_large_image",
    title: `${title} | Vistaire`,
    description
  }
};

export default async function RestaurantPreviewPageEn() {
  const demoMenuUrl = absoluteUrl("/en/vistaire-menu");
  const demoQrSvg = await QRCode.toString(demoMenuUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 3,
    width: 172,
    color: {
      dark: "#0d0805",
      light: "#fff7ea"
    }
  });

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
          buildPageServiceJsonLd({
            path: canonicalPath,
            name: "Vistaire restaurant preview",
            serviceType: "Restaurant dashboard demonstration for a digital restaurant menu",
            description
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/en" },
            { name: "Restaurant preview", path: canonicalPath }
          ])
        ]}
      />
      <VistaireRestaurateurDashboardPreview
        demoQrSvg={demoQrSvg}
        locale="en"
        routeMode="production"
      />
    </>
  );
}
