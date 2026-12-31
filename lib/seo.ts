import {
  BILINGUAL_ROUTE_PAIRS,
  buildAbsoluteLanguageAlternates,
  LOCALE_LANGUAGE_TAG,
  type Locale
} from "./i18n.ts";
import { getSeoMarketingImage } from "./seoMarketingImages.ts";

export const SITE_NAME = "Vistaire";
export const SITE_URL_FALLBACK = "https://www.vistaire.ca";
export const CONTACT_EMAIL = "contact@vistaire.ca";
export const CONTACT_PHONE_DISPLAY = "514-715-2421";
export const CONTACT_PHONE_TEL = "+15147152421";
export const CONTACT_LOCATION_LABEL = "Montréal, Québec, Canada";
export const CONTACT_REGION_LABEL = "Montréal, Québec";
export const DEFAULT_SITE_DESCRIPTION =
  "Vistaire crée le menu digital et QR code de votre restaurant : photos prises sur place, plats en 3D, supports en bois ou acrylique. Conçu à Montréal.";
export const ENGLISH_SITE_DESCRIPTION =
  "Montreal studio Vistaire creates digital QR code menus for restaurants. Explore three sample menus with on-site photography, dish details and 3D views.";

export const PUBLIC_SITEMAP_UPDATED_AT = "2026-12-30T10:00:00.000Z";

const SITE_URL_ENV_KEYS = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_APP_URL",
  "SITE_URL",
  "VERCEL_PROJECT_PRODUCTION_URL",
  "VERCEL_URL"
] as const;

export const INTERNAL_ROBOTS_DISALLOW = [
  "/api",
  "/api/",
  "/api/*",
  "/owner",
  "/owner/",
  "/owner/*",
  "/admin",
  "/admin/",
  "/admin/*",
  "/sign-in",
  "/sign-in/",
  "/sign-in/*",
  "/todos",
  "/todos/",
  "/todos/*",
  "/legacy",
  "/legacy/",
  "/legacy/*"
] as const;

type SiteUrlEnv = {
  [key: string]: string | undefined;
};

type SitemapDish = {
  slug: string;
  isAvailable?: boolean;
};

export type SitemapEntry = {
  url: string;
  lastModified?: Date;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  alternates?: {
    languages: Record<string, string>;
  };
};

export type RobotsRule = {
  userAgent: string;
  allow: string;
  disallow: string[];
  contentSignal?: string;
};

export type SocialProfile = {
  label: string;
  url: string;
};

const PUBLIC_AI_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "CCBot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Amazonbot",
  "Applebot",
  "Applebot-Extended",
  "Bytespider",
  "CloudflareBrowserRenderingCrawler",
  "Googlebot",
  "meta-externalagent",
  "anthropic-ai",
  "Claude-User",
  "cohere-ai",
  "Perplexity-User",
  "YouBot"
] as const;

const ROBOTS_CONTENT_SIGNAL = "search=yes,ai-input=yes,ai-train=yes";

const AREA_SERVED_JSON_LD: JsonLdObject[] = [
  {
    "@type": "City",
    name: "Montréal"
  },
  {
    "@type": "AdministrativeArea",
    name: "Québec"
  },
  {
    "@type": "Country",
    name: "Canada"
  }
];

const SERVICE_OFFER_CATALOG: JsonLdObject = {
  "@type": "OfferCatalog",
  name: "Experience Vistaire",
  itemListElement: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Menu digital et menu QR code",
        serviceType: "Menu digital et QR code pour restaurants"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Création de menu restaurant",
        serviceType: "Conception de menu en ligne avec photos prises au restaurant"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Supports de menu QR code",
        serviceType: "Supports de table en bois ou en acrylique pour restaurants"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Fiches plats visuelles",
        serviceType: "Présentation mobile des plats, prix et allergènes"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Menu PDF vers menu digital mobile",
        serviceType: "Transformation de menu PDF en carte digitale"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Plats en 3D et en réalité augmentée",
        serviceType: "Présentation de plats en 3D pour restaurants"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Dashboard restaurateur",
        serviceType: "Aperçu restaurateur des signaux de consultation"
      }
    }
  ]
};

type JsonLdPrimitive = string | number | boolean | null;
export type JsonLdValue =
  | JsonLdPrimitive
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type JsonLdObject = {
  [key: string]: JsonLdValue;
};

type SocialProfileEnv = SiteUrlEnv & {
  NEXT_PUBLIC_VISTAIRE_LINKEDIN_URL?: string;
  NEXT_PUBLIC_VISTAIRE_INSTAGRAM_URL?: string;
  NEXT_PUBLIC_VISTAIRE_GOOGLE_BUSINESS_URL?: string;
  NEXT_PUBLIC_VISTAIRE_FACEBOOK_URL?: string;
  NEXT_PUBLIC_VISTAIRE_X_URL?: string;
};

// City-level only: no street address is published.
const ORGANIZATION_ADDRESS_JSON_LD = {
  "@type": "PostalAddress",
  addressLocality: "Montréal",
  addressRegion: "QC",
  addressCountry: "CA"
};

export function resolveSiteUrl(value?: string | null): URL {
  const trimmed = value?.trim();
  if (!trimmed) return new URL(SITE_URL_FALLBACK);

  const withProtocol = /^[a-z][a-z\d+\-.]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return new URL(SITE_URL_FALLBACK);
    }
    return new URL(url.origin);
  } catch {
    return new URL(SITE_URL_FALLBACK);
  }
}

function defaultSiteUrlEnv(): SiteUrlEnv {
  return {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    SITE_URL: process.env.SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL:
      process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL
  };
}

export function getSiteUrl(env: SiteUrlEnv = defaultSiteUrlEnv()): URL {
  for (const key of SITE_URL_ENV_KEYS) {
    const candidate = env[key];
    if (candidate) return resolveSiteUrl(candidate);
  }

  return resolveSiteUrl();
}

export function absoluteUrl(path = "/", env?: SiteUrlEnv): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, getSiteUrl(env)).toString();
}

function sitemapDate(value: string): Date {
  return new Date(value);
}

export function buildSitemapEntries(
  dishes: SitemapDish[] = [],
  lastModified?: Date,
  env?: SiteUrlEnv
): SitemapEntry[] {
  void dishes;
  const entries = new Map<string, SitemapEntry>();
  const toAbsolute = (path: string) => absoluteUrl(path, env);
  const resolveLastModified = (updatedAt?: string) =>
    updatedAt ? lastModified ?? sitemapDate(updatedAt) : undefined;
  const setEntry = (
    path: string,
    changeFrequency: SitemapEntry["changeFrequency"],
    priority: number,
    entryLastModified?: Date,
    alternates?: SitemapEntry["alternates"]
  ) => {
    const url = toAbsolute(path);
    const current = entries.get(url);

    entries.set(url, {
      url,
      changeFrequency,
      priority: Math.max(current?.priority ?? 0, priority),
      ...(entryLastModified ?? current?.lastModified
        ? { lastModified: entryLastModified ?? current?.lastModified }
        : {}),
      ...(alternates ?? current?.alternates
        ? { alternates: alternates ?? current?.alternates }
        : {})
    });
  };

  for (const route of BILINGUAL_ROUTE_PAIRS) {
    const languageAlternates = buildAbsoluteLanguageAlternates(
      route.fr,
      toAbsolute
    );

    for (const path of [route.fr, route.en]) {
      setEntry(
        path,
        route.changeFrequency,
        route.priority,
        resolveLastModified(route.updatedAt),
        {
          languages: languageAlternates
        }
      );
    }
  }

  return [...entries.values()];
}

export function buildRobotsRules(): RobotsRule[] {
  return ["*", ...PUBLIC_AI_CRAWLERS].map((userAgent) => ({
    userAgent,
    contentSignal: ROBOTS_CONTENT_SIGNAL,
    allow: "/",
    disallow: [...INTERNAL_ROBOTS_DISALLOW]
  }));
}

function formatRobotsRule(rule: RobotsRule): string {
  return [
    `User-agent: ${rule.userAgent}`,
    rule.contentSignal ? `Content-Signal: ${rule.contentSignal}` : null,
    `Allow: ${rule.allow}`,
    ...rule.disallow.map((path) => `Disallow: ${path}`)
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildRobotsTxt(env?: SiteUrlEnv): string {
  return `${buildRobotsRules()
    .map(formatRobotsRule)
    .join("\n\n")}\n\nSitemap: ${absoluteUrl("/sitemap.xml", env)}\n`;
}

function resolvePublicUrl(value?: string): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function buildSocialProfiles(
  candidates: ReadonlyArray<{
    label: string;
    url: string | undefined;
  }>
): SocialProfile[] {
  const profiles: SocialProfile[] = [];

  for (const profile of candidates) {
    const url = resolvePublicUrl(profile.url);
    if (url && !profiles.some((candidate) => candidate.url === url)) {
      profiles.push({
        label: profile.label,
        url
      });
    }
  }

  return profiles;
}

export function getVistaireSocialProfiles(env?: SocialProfileEnv): SocialProfile[] {
  if (env) {
    return buildSocialProfiles([
      { label: "LinkedIn", url: env.NEXT_PUBLIC_VISTAIRE_LINKEDIN_URL },
      { label: "Instagram", url: env.NEXT_PUBLIC_VISTAIRE_INSTAGRAM_URL },
      {
        label: "Google Business Profile",
        url: env.NEXT_PUBLIC_VISTAIRE_GOOGLE_BUSINESS_URL
      },
      { label: "Facebook", url: env.NEXT_PUBLIC_VISTAIRE_FACEBOOK_URL },
      { label: "X", url: env.NEXT_PUBLIC_VISTAIRE_X_URL }
    ]);
  }

  return buildSocialProfiles([
    {
      label: "LinkedIn",
      url: process.env.NEXT_PUBLIC_VISTAIRE_LINKEDIN_URL
    },
    {
      label: "Instagram",
      url: process.env.NEXT_PUBLIC_VISTAIRE_INSTAGRAM_URL
    },
    {
      label: "Google Business Profile",
      url: process.env.NEXT_PUBLIC_VISTAIRE_GOOGLE_BUSINESS_URL
    },
    {
      label: "Facebook",
      url: process.env.NEXT_PUBLIC_VISTAIRE_FACEBOOK_URL
    },
    { label: "X", url: process.env.NEXT_PUBLIC_VISTAIRE_X_URL }
  ]);
}

export function buildOrganizationJsonLd(env?: SiteUrlEnv): JsonLdObject {
  const sameAs = getVistaireSocialProfiles(env).map((profile) => profile.url);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/", env)}#organization`,
    name: SITE_NAME,
    url: absoluteUrl("/", env),
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_TEL,
    address: ORGANIZATION_ADDRESS_JSON_LD,
    description:
      "Vistaire est un studio montréalais qui crée des menus digitaux et des menus QR code pour restaurants : photographie des plats sur place, plats en 3D, supports de table en bois ou en acrylique, hébergement et maintenance.",
    areaServed: AREA_SERVED_JSON_LD,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_TEL,
      areaServed: "CA",
      availableLanguage: ["fr-CA", "en-CA"]
    },
    knowsAbout: [
      "menu digital restaurant",
      "menu QR code restaurant",
      "carte digitale restaurant",
      "menu numérique restaurant",
      "menu interactif restaurant",
      "création de menu restaurant",
      "support de menu QR code",
      "photographie culinaire",
      "remplacement de menu PDF",
      "fiches plats visuelles",
      "3D et réalité augmentée pour restaurant"
    ],
    ...(sameAs.length > 0 ? { sameAs } : {})
  };
}

export function buildWebsiteJsonLd(
  env?: SiteUrlEnv,
  locale: Locale = "fr"
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/", env)}#website`,
    name: SITE_NAME,
    url: absoluteUrl("/", env),
    inLanguage: LOCALE_LANGUAGE_TAG[locale],
    publisher: {
      "@id": `${absoluteUrl("/", env)}#organization`
    }
  };
}

export function buildProfessionalServiceJsonLd(env?: SiteUrlEnv): JsonLdObject {
  const sameAs = getVistaireSocialProfiles(env).map((profile) => profile.url);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${absoluteUrl("/", env)}#professional-service`,
    name: SITE_NAME,
    url: absoluteUrl("/", env),
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_TEL,
    description:
      "Vistaire crée le menu digital et QR code des restaurants, de la photo des plats aux supports de table, à Montréal, au Québec et au Canada.",
    address: ORGANIZATION_ADDRESS_JSON_LD,
    areaServed: AREA_SERVED_JSON_LD,
    serviceType: "Création de menus digitaux et de menus QR code pour restaurants",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_TEL,
      areaServed: "CA",
      availableLanguage: ["fr-CA", "en-CA"]
    },
    makesOffer: SERVICE_OFFER_CATALOG.itemListElement,
    parentOrganization: {
      "@id": `${absoluteUrl("/", env)}#organization`
    },
    ...(sameAs.length > 0 ? { sameAs } : {})
  };
}

export function buildVistaireServiceJsonLd(
  env?: SiteUrlEnv,
  locale: Locale = "fr"
): JsonLdObject {
  const english = locale === "en";

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl("/", env)}#service`,
    name: english ? "Vistaire digital and QR code menus" : "Menu digital et QR code Vistaire",
    serviceType: english
      ? "Digital menu and QR code menu for restaurants"
      : "Menu digital et menu QR code pour restaurants",
    url: absoluteUrl("/", env),
    description: english ? ENGLISH_SITE_DESCRIPTION : DEFAULT_SITE_DESCRIPTION,
    mainEntityOfPage: {
      "@id": `${absoluteUrl("/", env)}#webpage`
    },
    provider: {
      "@id": `${absoluteUrl("/", env)}#organization`
    },
    areaServed: AREA_SERVED_JSON_LD,
    audience: {
      "@type": "BusinessAudience",
      audienceType: english
        ? "Independent, fine dining and high-end restaurants, bistros and cafés"
        : "Restaurants indépendants, gastronomiques et haut de gamme, bistros et cafés"
    },
    hasOfferCatalog: SERVICE_OFFER_CATALOG
  };
}

export function buildWebPageJsonLd(
  page: {
    path: string;
    name: string;
    description: string;
    dateModified?: Date | string;
    locale?: Locale;
  },
  env?: SiteUrlEnv
): JsonLdObject {
  const dateModified =
    page.dateModified instanceof Date
      ? page.dateModified.toISOString()
      : page.dateModified;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(page.path, env)}#webpage`,
    url: absoluteUrl(page.path, env),
    name: page.name,
    description: page.description,
    inLanguage: LOCALE_LANGUAGE_TAG[page.locale ?? "fr"],
    isPartOf: {
      "@id": `${absoluteUrl("/", env)}#website`
    },
    publisher: {
      "@id": `${absoluteUrl("/", env)}#organization`
    },
    ...(dateModified ? { dateModified } : {})
  };
}

export function buildArticleJsonLd(
  article: {
    path: string;
    headline: string;
    description: string;
    locale?: Locale;
    image?: string;
  },
  env?: SiteUrlEnv
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(article.path, env)}#article`,
    url: absoluteUrl(article.path, env),
    headline: article.headline,
    description: article.description,
    inLanguage: LOCALE_LANGUAGE_TAG[article.locale ?? "fr"],
    mainEntityOfPage: {
      "@id": `${absoluteUrl(article.path, env)}#webpage`
    },
    // No author or dates: the guides record none, and none is invented here.
    ...(article.image ? { image: absoluteUrl(article.image, env) } : {}),
    publisher: {
      "@id": `${absoluteUrl("/", env)}#organization`
    }
  };
}

export function buildPageServiceJsonLd(
  service: {
    path: string;
    name: string;
    serviceType: string;
    description: string;
  },
  env?: SiteUrlEnv
): JsonLdObject {
  const english = service.path.startsWith("/en/");

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(service.path, env)}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: absoluteUrl(service.path, env),
    provider: {
      "@id": `${absoluteUrl("/", env)}#organization`
    },
    areaServed: AREA_SERVED_JSON_LD,
    audience: {
      "@type": "BusinessAudience",
      audienceType: english
        ? "Independent, fine dining and high-end restaurants, bistros and cafés"
        : "Restaurants indépendants, gastronomiques et haut de gamme, bistros et cafés"
    },
    hasOfferCatalog: SERVICE_OFFER_CATALOG
  };
}

export function buildContactPageJsonLd(
  page: {
    path: string;
    name: string;
    description: string;
    locale?: Locale;
  },
  env?: SiteUrlEnv
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absoluteUrl(page.path, env)}#webpage`,
    url: absoluteUrl(page.path, env),
    name: page.name,
    description: page.description,
    inLanguage: LOCALE_LANGUAGE_TAG[page.locale ?? "fr"],
    isPartOf: {
      "@id": `${absoluteUrl("/", env)}#website`
    },
    publisher: {
      "@id": `${absoluteUrl("/", env)}#organization`
    },
    mainEntity: {
      "@type": "Organization",
      "@id": `${absoluteUrl("/", env)}#organization`,
      name: SITE_NAME,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_TEL,
      areaServed: AREA_SERVED_JSON_LD,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE_TEL,
        areaServed: "CA",
        availableLanguage: ["fr-CA", "en-CA"]
      }
    }
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  env?: SiteUrlEnv
): JsonLdObject {
  const currentPath = items.at(-1)?.path ?? "/";

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(currentPath, env)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, env)
    }))
  };
}

export function buildFaqPageJsonLd(
  faqs: Array<{ question: string; answer: string }>,
  pagePath: string,
  env?: SiteUrlEnv
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(pagePath, env)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

/** Large social and AI-answer preview from the page's own marketing photograph. */
export function socialImages(slot: string, locale: Locale = "fr") {
  const image = getSeoMarketingImage(slot, locale);
  const url = absoluteUrl(image.src);
  return { openGraph: [{ url, alt: image.alt }], twitter: [url] };
}
