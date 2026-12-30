import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { VistaireRendezVousPreview } from "@/components/vistaire-preview/VistaireRendezVousPreview";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";
import { socialImages,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPageServiceJsonLd,
  buildWebPageJsonLd
} from "@/lib/seo";

const canonicalPath = "/prendre-rendez-vous";
const title = "Prendre rendez-vous avec Vistaire";
const description =
  "Prenez rendez-vous avec Vistaire pour parler du menu digital de votre restaurant : QR code, photos sur place et supports de table.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("BOOK:panel", "fr").openGraph,
    url: absoluteUrl(canonicalPath),
    title,
    description:
      "Une conversation simple, sans engagement. Vous nous montrez votre carte. Nous vous montrons ce qu'elle peut devenir.",
    locale: LOCALE_OPEN_GRAPH.fr,
    type: "website"
  },
  twitter: {
    images: socialImages("BOOK:panel", "fr").twitter,
    card: "summary_large_image",
    title: "Prendre rendez-vous avec Vistaire",
    description:
      "Une conversation simple, sans engagement. Vous nous montrez votre carte. Nous vous montrons ce qu'elle peut devenir."
  }
};

export default function PrendreRendezVousPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            path: canonicalPath,
            name: title,
            description
          }),
          buildPageServiceJsonLd({
            path: canonicalPath,
            name: "Rendez-vous Vistaire",
            serviceType: "Rendez-vous pour un menu digital et QR code de restaurant",
            description
          }),
          buildBreadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Prendre rendez-vous", path: canonicalPath }
          ])
        ]}
      />
      <VistaireRendezVousPreview routeMode="production" />
    </>
  );
}
