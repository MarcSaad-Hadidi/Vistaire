import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { VistaireAboutPreview } from "@/components/vistaire-preview/VistaireAboutPreview";
import { buildPageAlternates, LOCALE_OPEN_GRAPH } from "@/lib/i18n";
import { socialImages, absoluteUrl, buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo";

const canonicalPath = "/a-propos";
const title = "À propos de Vistaire";
const description =
  "Vistaire est un studio montréalais qui crée des menus digitaux et QR code pour restaurants, de la photo des plats au support posé sur la table.";

export const metadata: Metadata = {
  title,
  description,
  alternates: buildPageAlternates(canonicalPath),
  openGraph: {
    images: socialImages("ABOUT:hero", "fr").openGraph,
    url: absoluteUrl(canonicalPath),
    title,
    description:
      "Un menu digital qui prolonge l'expérience du restaurant sans remplacer le service.",
    locale: LOCALE_OPEN_GRAPH.fr,
    type: "website"
  },
  twitter: {
    images: socialImages("ABOUT:hero", "fr").twitter,
    card: "summary_large_image",
    title: "À propos de Vistaire",
    description:
      "Un menu digital qui prolonge l'expérience du restaurant sans remplacer le service."
  }
};

export default function AProposPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            path: canonicalPath,
            name: title,
            description
          }),
          buildBreadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "À propos", path: canonicalPath }
          ])
        ]}
      />
      <VistaireAboutPreview routeMode="production" />
    </>
  );
}
