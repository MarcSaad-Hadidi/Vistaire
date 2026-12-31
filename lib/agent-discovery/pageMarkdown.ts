// Public page summaries and structured content for text/markdown and /llms-full.txt.
import { buildHomepageMarkdown } from "./index.ts";
import { ABOUT_PAGE, CONTACT_PAGE } from "../studioPages.ts";
import { SUPPORTED_LOCALES, type Locale } from "../i18n.ts";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_LOCATION_LABEL, SITE_NAME, absoluteUrl } from "../seo.ts";
import { SEO_PAGES, SEO_PAGES_EN, type SeoPageData } from "../seoPages.ts";
import { SEO_GEO_PAGES, SEO_GEO_PAGES_EN, type SeoGeoPageData } from "../seoGeoPages.ts";
import { EDITORIAL_GUIDES, type EditorialGuide } from "../editorialGuides.ts";
import { PRICING_PAGE, PRICING_PAGE_EN, type PricingPageContent } from "../pricingPage.ts";
import { DEVELOPERS_PAGE, type DevelopersPageContent } from "../developersPage.ts";
import { calculateFirstYearCost, formatSetupAmount } from "../pricingCalculator.ts";

const list = (items: string[] = []) => items.map((item) => `- ${item}`);
const link = (href: string, label: string) => `[${label}](${href.startsWith("http") ? href : absoluteUrl(href)})`;
const footer = (path: string) => [
  "",
  "---",
  "",
  `Source: ${absoluteUrl(path)}`,
  `${SITE_NAME} · ${CONTACT_LOCATION_LABEL} · ${CONTACT_EMAIL} · ${CONTACT_PHONE_DISPLAY}`,
];

function pillarMarkdown(page: SeoPageData) {
  return [
    `# ${page.h1}`,
    "",
    page.metadataDescription,
    "",
    ...page.answer.flatMap((paragraph) => [paragraph, ""]),
    `**${page.takeaway.heading}** ${page.takeaway.text}`,
    ...page.sections.flatMap((section) => ["", `## ${section.heading}`, "", ...section.body.flatMap((p) => [p, ""]), ...list(section.points)]),
    "",
    `## ${page.comparison.heading}`,
    "",
    `| | ${page.comparison.beforeLabel} | ${page.comparison.afterLabel} |`,
    "| --- | --- | --- |",
    ...page.comparison.rows.map((row) => `| ${row.label} | ${row.before} | ${row.after} |`),
    "",
    "## FAQ",
    ...page.faq.flatMap((item) => ["", `### ${item.question}`, "", item.answer]),
    "",
    link(page.primaryCta.href, page.primaryCta.label),
    ...footer(page.path),
  ];
}

function geoMarkdown(page: SeoGeoPageData) {
  return [
    `# ${page.h1}`,
    "",
    page.directAnswer,
    "",
    `## ${page.context.heading}`,
    "",
    ...page.context.body.flatMap((p) => [p, ""]),
    ...list(page.context.points),
    "",
    `## ${page.productProof.heading}`,
    "",
    page.productProof.body,
    "",
    ...list(page.productProof.points),
    "",
    `## ${page.comparison.heading}`,
    "",
    `| | ${page.comparison.basicLabel} | ${page.comparison.vistaireLabel} |`,
    "| --- | --- | --- |",
    ...page.comparison.rows.map((row) => `| ${row.label} | ${row.basic} | ${row.vistaire} |`),
    "",
    ...page.included.map((item) => `- **${item.title}** ${item.text}`),
    ...(page.areaServed?.length ? ["", `Zones desservies : ${page.areaServed.join(", ")}`] : []),
    "",
    "## FAQ",
    ...page.faq.flatMap((item) => ["", `### ${item.question}`, "", item.answer]),
    "",
    link(page.primaryCta.href, page.primaryCta.label),
    ...footer(page.path),
  ];
}

function guideMarkdown(guide: EditorialGuide) {
  return [
    `# ${guide.h1}`,
    "",
    guide.dek,
    "",
    `> ${guide.definition}`,
    ...guide.sections.flatMap((section) => [
      "",
      `## ${section.title}`,
      "",
      ...section.paragraphs.flatMap((p) => [p, ""]),
      ...list(section.bullets),
      ...(section.table
        ? ["", `| ${section.table.headers.join(" | ")} |`, "| --- | --- | --- |", ...section.table.rows.map((row) => `| ${row.join(" | ")} |`)]
        : []),
    ]),
    "",
    `## ${guide.checklist.title}`,
    "",
    guide.checklist.introduction,
    "",
    ...list(guide.checklist.items),
    "",
    `${guide.cta.text} ${link(guide.cta.href, guide.cta.label)}`,
    ...footer(guide.path),
  ];
}

function pricingMarkdown(page: PricingPageContent) {
  const locale = page.path === PRICING_PAGE_EN.path ? "en" : "fr";
  return [
    `# ${page.h1}`,
    "",
    page.subtitle,
    "",
    ...page.collections.map((c) => {
      const firstYearCost = calculateFirstYearCost({ setupAmount: c.setupAmount, monthlyAmount: page.monthlyAmount });
      const firstYearLabel = locale === "en" ? "First year before taxes and options" : "Première année hors taxes et options";
      return `- **${c.name}** (${c.label}) : ${c.setupPrice} · ${c.monthlyPrice}. ${c.description} ${firstYearLabel} : ${formatSetupAmount(firstYearCost, locale)}.`;
    }),
    "",
    `## ${page.included.title}`,
    "",
    page.included.body,
    "",
    page.included.priceDifference,
    "",
    ...page.includedGroups.flatMap((group) => [`### ${group.title}`, "", ...list(group.items), ""]),
    `## ${page.threeDAddOns.title}`,
    "",
    page.threeDAddOns.body,
    "",
    ...page.threeDAddOns.packs.map((pack) => `- ${pack.label} : ${pack.price}`),
    `- ${page.threeDAddOns.individualLabel} : ${page.threeDAddOns.individualPrice}`,
    "",
    `## ${page.pilotage.title}`,
    "",
    `${page.pilotage.price}. ${page.pilotage.body}`,
    "",
    ...list(page.pilotage.features),
    "",
    `## ${page.workflow.title}`,
    "",
    page.workflow.body,
    "",
    ...page.workflow.steps.map((step) => `${step.index}. **${step.title}** ${step.body}`),
    "",
    page.workflow.leadTime,
    "",
    `## ${page.commercialTerms.title}`,
    "",
    ...list(page.commercialTerms.items),
    ...footer(page.path),
  ];
}

type Entry = { path: string; build: () => string[] };
function developersMarkdown(page: DevelopersPageContent) {
  return [
    `# ${page.title}`,
    "",
    page.intro,
    ...page.sections.flatMap((section) => [
      "",
      `## ${section.heading}`,
      "",
      ...(section.paragraphs ?? []).flatMap((p) => [p, ""]),
      ...list(section.items),
      ...(section.code ? ["", "```", section.code, "```"] : []),
    ]),
    "",
    `## ${page.resourcesHeading}`,
    "",
    ...list(page.resources.map((resource) => `${link(resource.path, resource.path)}: ${resource.text}`)),
    "",
    `${page.booking.text} ${link(page.booking.path, page.booking.label)}`,
    ...footer(page.path),
  ];
}

function studioEntries(locale: Locale): Entry[] {
  const en = locale === "en";
  const about = ABOUT_PAGE[locale];
  const contact = CONTACT_PAGE[locale];
  const booking = en ? "/en/book-a-call" : "/prendre-rendez-vous";
  const demo = en ? "/en/vistaire-menu" : "/demo";
  const entry = (path: string, lines: string[]): Entry => ({ path, build: () => [...lines, ...footer(path)] });
  const faq = (items: readonly { question: string; answer: string }[]) =>
    ["## FAQ", ...items.flatMap(({ question, answer }) => ["", `### ${question}`, "", answer])];

  return [
    entry(en ? "/en" : "/", [buildHomepageMarkdown(locale)]),
    entry(en ? "/en/about" : "/a-propos", [
      `# ${about.badge}`, "", about.proposition, "", about.intro, "", about.visionB, "",
      ...list(about.values.map(({ title, body }) => `**${title}** ${body}`)), "",
      ...faq(about.faq), "", link(demo, about.explore),
    ]),
    entry(en ? "/en/contact" : "/contact", [
      `# ${contact.contactTitle}`, "", contact.contactBody, "", contact.bodyB, "", contact.bodyC, "",
      ...faq(contact.faq), "", link(booking, contact.appointment),
    ]),
    entry(demo, [
      en ? "# Three Vistaire restaurant menus" : "# Trois menus de démonstration Vistaire", "",
      en ? "Explore Maison Élyse, Trouvable and Sauge Noire. Open a dish to see its photo, price and details. Selected dishes also offer 3D and AR on compatible devices."
        : "Découvrez Maison Élyse, Trouvable et Sauge Noire. Ouvrez une fiche pour voir la photo, le prix et les détails du plat. Certains plats se découvrent aussi en 3D et en réalité augmentée sur appareil compatible.",
      "", link(demo, about.explore),
    ]),
    entry(booking, [
      en ? "# Book a call with Vistaire" : "# Prendre rendez-vous avec Vistaire", "",
      en ? "Bring your current menu. We’ll review dishes to photograph or show in 3D, languages, allergens and table stands, then discuss pricing and timing."
        : "Apportez votre carte actuelle. Nous regarderons ensemble les plats à photographier ou à montrer en 3D, les langues, les allergènes et les supports de table, puis le tarif et le calendrier.",
      "", link(booking, contact.appointment),
    ]),
    entry(en ? "/en/restaurant-preview" : "/apercu-restaurateur", [
      en ? "# Vistaire Studio for restaurants" : "# Le Studio Vistaire pour les restaurateurs", "",
      en ? "The video walkthrough shows charts, dishes, planning and exports using fictional data."
        : "La vidéo présente les statistiques, les plats, le planning et les exports du Studio à partir de données fictives.",
      "", link(booking, contact.appointment),
    ]),
  ];
}

const ENTRIES: Entry[] = [
  ...SUPPORTED_LOCALES.flatMap(studioEntries),
  ...Object.values(DEVELOPERS_PAGE).map((page) => ({ path: page.path, build: () => developersMarkdown(page) })),
  ...[PRICING_PAGE, PRICING_PAGE_EN].map((page) => ({ path: page.path, build: () => pricingMarkdown(page) })),
  ...[...SEO_PAGES, ...SEO_PAGES_EN].map((page) => ({ path: page.path, build: () => pillarMarkdown(page) })),
  ...[...SEO_GEO_PAGES, ...SEO_GEO_PAGES_EN].map((page) => ({ path: page.path, build: () => geoMarkdown(page) })),
  ...EDITORIAL_GUIDES.map((guide) => ({ path: guide.path, build: () => guideMarkdown(guide) })),
];
const BY_PATH = new Map(ENTRIES.map((entry) => [entry.path, entry]));

/** Markdown for one public page, or null when the path has no structured twin. */
export function buildPageMarkdown(pathname: string): string | null {
  const entry = BY_PATH.get(pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname);
  return entry ? entry.build().join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n" : null;
}

// Asks the app itself (as HTML) whether the path renders, so no route list can drift:
// only a real 404 earns the markdown 404. Network failures fall back to Next's own response.
export async function isMissingRoute(url: URL, fetchImpl: typeof fetch = fetch): Promise<boolean> {
  // The probe runs the route's GET: API keeps its JSON errors, and /q/<token> would count a second QR scan.
  if (/^\/api(\/|$)|^\/q\/[^/]+\/?$/.test(url.pathname)) return false;
  try {
    const response = await fetchImpl(url, { method: "HEAD", redirect: "manual", headers: { accept: "text/html" } });
    return response.status === 404;
  } catch {
    return false;
  }
}

export function buildNotFoundMarkdown(pathname: string): string {
  return [
    "# Page not found",
    "",
    `No Vistaire page exists at \`${pathname}\`.`,
    "",
    `- Site overview for agents: ${absoluteUrl("/llms.txt")}`,
    `- All public pages: ${absoluteUrl("/sitemap.xml")}`,
    `- Homepage: ${absoluteUrl("/")}`,
    ""
  ].join("\n");
}

/** Every structured page, once, for agents that read the whole site in one request. */
export function buildLlmsFullText(): string {
  return [
    `# ${SITE_NAME} · Pages publiques FR / EN`,
    "",
    `> Résumés, tarifs, guides et FAQ de ${SITE_NAME}, menu digital et QR code pour restaurants (${CONTACT_LOCATION_LABEL}).`,
    "",
    ...[...BY_PATH.keys()].flatMap((path) => [buildPageMarkdown(path) ?? "", ""]),
  ].join("\n");
}
