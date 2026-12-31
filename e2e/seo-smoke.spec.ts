import { expect, test, type Page } from "@playwright/test";

const seoPages = [
  "/menu-digital-restaurant",
  "/menu-qr-code-restaurant",
  "/menu-3d-ar-restaurant",
  "/menu-pdf-vs-menu-digital"
];

const englishSeoPages = [
  "/en/digital-restaurant-menu",
  "/en/qr-code-restaurant-menu",
  "/en/3d-ar-restaurant-menu",
  "/en/pdf-vs-digital-menu"
];

const seoGeoPages = [
  "/menu-qr-sans-pdf",
  "/menu-digital-sans-application",
  "/remplacer-menu-pdf-restaurant",
  "/alternative-menu-pdf-restaurant",
  "/fiche-plat-digitale-restaurant",
  "/menu-restaurant-photos",
  "/menu-restaurant-allergenes",
  "/menu-digital-restaurant-montreal",
  "/menu-digital-restaurant-laval",
  "/menu-digital-restaurant-brossard",
  "/menu-digital-restaurant-haut-de-gamme",
  "/menu-digital-restaurant-gastronomique",
  "/creation-menu-restaurant",
  "/support-menu-qr-code-restaurant",
  "/menu-qr-code-gratuit-ou-payant"
];

const englishSeoGeoPages = [
  "/en/qr-menu-without-pdf",
  "/en/digital-menu-without-app",
  "/en/replace-restaurant-pdf-menu",
  "/en/restaurant-pdf-menu-alternative",
  "/en/digital-dish-page-restaurant",
  "/en/restaurant-menu-photos",
  "/en/restaurant-menu-allergens",
  "/en/digital-restaurant-menu-montreal",
  "/en/digital-restaurant-menu-laval",
  "/en/digital-restaurant-menu-brossard",
  "/en/high-end-restaurant-digital-menu",
  "/en/fine-dining-restaurant-digital-menu",
  "/en/restaurant-menu-design",
  "/en/restaurant-qr-code-menu-stands",
  "/en/free-vs-paid-qr-code-menu"
];

const publicProductPages = [
  "/a-propos",
  "/contact",
  "/prendre-rendez-vous",
  "/apercu-restaurateur"
];

const englishProductPages = [
  "/en/about",
  "/en/contact",
  "/en/book-a-call",
  "/en/restaurant-preview"
];

const editorialGuidePages = [
  "/guides/anatomie-menu-digital-restaurant",
  "/guides/menu-qr-mobile-sans-application",
  "/guides/3d-restaurant-utile-vs-gadget"
];

const englishEditorialGuidePages = [
  "/en/guides/digital-restaurant-menu-anatomy",
  "/en/guides/mobile-qr-menu-without-app",
  "/en/guides/restaurant-3d-useful-vs-gimmick"
];

const seoGeoSmokeRoutes = [
  {
    path: "/menu-qr-sans-pdf",
    fr: "/menu-qr-sans-pdf",
    en: "/en/qr-menu-without-pdf",
    ctaHref: "/prendre-rendez-vous"
  },
  {
    path: "/remplacer-menu-pdf-restaurant",
    fr: "/remplacer-menu-pdf-restaurant",
    en: "/en/replace-restaurant-pdf-menu",
    ctaHref: "/prendre-rendez-vous"
  },
  {
    path: "/menu-digital-restaurant-montreal",
    fr: "/menu-digital-restaurant-montreal",
    en: "/en/digital-restaurant-menu-montreal",
    ctaHref: "/prendre-rendez-vous"
  },
  {
    path: "/menu-digital-restaurant-haut-de-gamme",
    fr: "/menu-digital-restaurant-haut-de-gamme",
    en: "/en/high-end-restaurant-digital-menu",
    ctaHref: "/prendre-rendez-vous"
  },
  {
    path: "/en/qr-menu-without-pdf",
    fr: "/menu-qr-sans-pdf",
    en: "/en/qr-menu-without-pdf",
    ctaHref: "/en/book-a-call"
  },
  {
    path: "/en/replace-restaurant-pdf-menu",
    fr: "/remplacer-menu-pdf-restaurant",
    en: "/en/replace-restaurant-pdf-menu",
    ctaHref: "/en/book-a-call"
  },
  {
    path: "/en/digital-restaurant-menu-montreal",
    fr: "/menu-digital-restaurant-montreal",
    en: "/en/digital-restaurant-menu-montreal",
    ctaHref: "/en/book-a-call"
  },
  {
    path: "/en/high-end-restaurant-digital-menu",
    fr: "/menu-digital-restaurant-haut-de-gamme",
    en: "/en/high-end-restaurant-digital-menu",
    ctaHref: "/en/book-a-call"
  }
];

const mobileViewports = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-430", width: 430, height: 932 }
] as const;

const desktopViewport = { name: "desktop", width: 1366, height: 900 } as const;

const forbiddenJsonLdTypes = [
  "Restaurant",
  "LocalBusiness",
  "MenuItem",
  "AggregateRating",
  "Review"
];

function unique(values: string[]) {
  return Array.from(new Set(values));
}

function pathnameFromHref(href: string | null | undefined) {
  expect(href).toBeTruthy();
  return new URL(href as string, "https://www.vistaire.ca").pathname || "/";
}

function attachPageGuards(page: Page, expectedConsoleErrors: readonly string[] = []) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const badResponses: string[] = [];
  const requestFailures: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error" && !expectedConsoleErrors.includes(message.text())) {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText ?? "unknown";
    if (!failure.includes("ERR_ABORTED")) {
      requestFailures.push(`${failure} ${request.url()}`);
    }
  });
  page.on("response", (response) => {
    const status = response.status();
    const url = response.url();
    if (status >= 400 && !url.includes("/__nextjs")) {
      badResponses.push(`${status} ${url}`);
    }
  });

  return () => {
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(badResponses).toEqual([]);
    expect(requestFailures).toEqual([]);
  };
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(2);
}

// Pages that play in the shared 3D room load its GLBs; their AR models (USDZ)
// still wait for explicit intent. Without WebGL, no model loads at all.
async function expectNoEarlyModelAssets(page: Page, { room = false } = {}) {
  const modelResources = await page.evaluate((pattern) =>
    performance
      .getEntriesByType("resource")
      .map((entry) => entry.name)
      .filter((name) => new RegExp(pattern, "i").test(name)),
    room ? "\\.usdz(\\?|$)" : "\\.(glb|usdz)(\\?|$)"
  );
  expect(modelResources).toEqual([]);
}

async function expectCanonicalPath(page: Page, expectedPath: string) {
  const href = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(pathnameFromHref(href)).toBe(expectedPath);
}

async function expectLanguageAlternates(page: Page, frPath: string, enPath: string) {
  const alternates = await page.locator('link[rel="alternate"]').evaluateAll((links) =>
    links.map((link) => ({
      href: link.getAttribute("href"),
      hreflang: link.getAttribute("hreflang")
    }))
  );
  const byLanguage = new Map(
    alternates.map((entry) => [entry.hreflang, entry.href])
  );

  expect(pathnameFromHref(byLanguage.get("fr-CA"))).toBe(frPath);
  expect(pathnameFromHref(byLanguage.get("en-CA"))).toBe(enPath);
  expect(pathnameFromHref(byLanguage.get("x-default"))).toBe(frPath);
}

async function expectSeoMetadata(page: Page, expectedPath: string) {
  await expectCanonicalPath(page, expectedPath);
  const title = await page.title();
  const description = await page.locator('meta[name="description"]').getAttribute("content");

  expect(title).toContain("Vistaire");
  expect(description?.trim().length ?? 0).toBeGreaterThan(80);
  expect(description?.trim().length ?? 0).toBeLessThanOrEqual(170);
}

async function collectJsonLdTypes(page: Page) {
  return page.evaluate(() => {
    function visit(value: unknown, types: string[]) {
      if (!value || typeof value !== "object") return;
      if (Array.isArray(value)) {
        for (const item of value) visit(item, types);
        return;
      }

      const record = value as Record<string, unknown>;
      const type = record["@type"];
      if (typeof type === "string") types.push(type);
      if (Array.isArray(type)) {
        for (const item of type) {
          if (typeof item === "string") types.push(item);
        }
      }
      for (const child of Object.values(record)) visit(child, types);
    }

    const types: string[] = [];
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      visit(JSON.parse(script.textContent || "null"), types);
    }
    return types;
  });
}

async function expectSeoGeoRoute(
  page: Page,
  route: (typeof seoGeoSmokeRoutes)[number]
) {
  const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });
  expect(response?.status(), route.path).toBeLessThan(400);

  await expectSeoMetadata(page, route.path);
  await expectLanguageAlternates(page, route.fr, route.en);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('script[type="application/ld+json"]')).not.toHaveCount(0);
  await expect(page.locator("[data-public-navigation-open]")).toBeVisible();
  await expect(page.locator('[aria-label="Langue"], [aria-label="Language"]').first()).toBeVisible();
  await expect(page.locator(`#accueil a[href="${route.ctaHref}"]`).first()).toBeVisible();

  const slug = route.path.split("/").filter(Boolean).at(-1);
  await expect(page.locator(`#${slug}-faq-title`)).toBeVisible();
  const visibleFaqCount = await page
    .locator(`section[aria-labelledby="${slug}-faq-title"] [data-seo-faq-question]`)
    .count();
  expect(visibleFaqCount, route.path).toBeGreaterThanOrEqual(5);

  const jsonLdTypes = await collectJsonLdTypes(page);
  expect(jsonLdTypes).toEqual(
    expect.arrayContaining(["WebPage", "BreadcrumbList", "Service", "FAQPage"])
  );
  for (const forbiddenType of forbiddenJsonLdTypes) {
    expect(jsonLdTypes).not.toContain(forbiddenType);
  }

  await expectNoHorizontalOverflow(page);
  await expectNoEarlyModelAssets(page, { room: true });
}

test.describe("Vistaire SEO smoke", () => {
  test("each restaurant need has its own composition and three unique visual placements", async ({ page }) => {
    test.setTimeout(120_000);
    const assertNoUnexpectedBrowserIssues = attachPageGuards(page);
    await page.setViewportSize({ width: 390, height: 844 });
    const compositions = new Set<string>();
    for (const path of seoGeoPages) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const experience = page.locator("[data-seo-composition]");
      await expect(experience).toHaveCount(1);
      const composition = await experience.getAttribute("data-seo-composition");
      expect(composition).toBeTruthy();
      compositions.add(composition!);
      await expect(page.locator("h1")).toHaveCount(1);
      const slots = await experience.locator("[data-seo-photo-slot]").evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-seo-photo-slot"))
      );
      expect(slots).toHaveLength(3);
      expect(new Set(slots).size).toBe(3);
      await expectNoHorizontalOverflow(page);
      await expectNoEarlyModelAssets(page, { room: true });
    }
    expect(compositions.size).toBe(seoGeoPages.length);
    assertNoUnexpectedBrowserIssues();
  });

  test("migration preparation and allergen explanations work with native keyboard controls", async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 932 });
    await page.goto("/remplacer-menu-pdf-restaurant");
    await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 60_000 });
    const checklist = page.getByRole("group", { name: "Préparer votre carte" });
    const first = checklist.getByRole("checkbox").first();
    await first.scrollIntoViewIfNeeded();
    await first.focus();
    await first.press("Space");
    await expect(first).toBeChecked();
    await checklist.getByRole("button", { name: "Recommencer" }).click();
    await expect(first).not.toBeChecked();
    await page.goto("/menu-restaurant-allergenes");
    await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 60_000 });
    const detail = page.locator("[data-allergen-service-note]");
    await detail.scrollIntoViewIfNeeded();
    await detail.locator("summary").focus();
    await detail.locator("summary").press("Enter");
    await expect(detail).toHaveAttribute("open", "");
    await expect(page.locator('[data-seo-photo-slot="G7:proof"]')).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test("robots, llms, sitemap and legacy redirect expose only public SEO surfaces", { tag: '@critical' }, async ({
    request
  }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(robots.headers()["content-type"]).toContain("text/plain");
    const robotsText = await robots.text();

    expect(robotsText).toContain("Sitemap:");
    expect(robotsText).toContain(
      "Content-Signal: search=yes,ai-input=yes,ai-train=yes"
    );
    for (const userAgent of [
      "GPTBot",
      "ClaudeBot",
      "CCBot",
      "Google-Extended",
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot"
    ]) {
      expect(robotsText).toContain(`User-agent: ${userAgent}`);
    }
    for (const path of [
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
      "/todos",
      "/todos/"
    ]) {
      expect(robotsText).toContain(`Disallow: ${path}`);
    }
    expect(robotsText).not.toContain("Disallow: /demo");

    const removedCardRoute = await request.get("/carte-vistaire", {
      maxRedirects: 0
    });
    expect(removedCardRoute.status()).toBe(308);
    expect(
      new URL(removedCardRoute.headers()["location"] ?? "", "https://www.vistaire.ca")
        .pathname
    ).toBe("/demo");

    const llms = await request.get("/llms.txt");
    expect(llms.status()).toBe(200);
    expect(llms.headers()["content-type"]).toContain("text/plain");
    const llmsText = await llms.text();
    expect(llmsText).toContain("# Vistaire");
    expect(llmsText).toContain("contact@vistaire.ca");
    expect(llmsText).toContain("514-715-2421");
    expect(llmsText).toContain("https://www.vistaire.ca/menu-digital-restaurant");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(sitemap.headers()["content-type"]).toContain("xml");
    const sitemapText = await sitemap.text();
    const sitemapUrls = unique(
      [...sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)].map(
        (match) => new URL(match[1]).pathname || "/"
      )
    );

    expect(sitemapUrls).toEqual([
      "/",
      "/en",
      "/demo",
      "/en/vistaire-menu",
      "/tarifs-menu-digital-restaurant",
      "/en/pricing-digital-restaurant-menu",
      ...seoPages.flatMap((path, index) => [path, englishSeoPages[index]]),
      ...publicProductPages.flatMap((path, index) => [
        path,
        englishProductPages[index]
      ]),
      ...editorialGuidePages.flatMap((path, index) => [
        path,
        englishEditorialGuidePages[index]
      ]),
      ...seoGeoPages.flatMap((path, index) => [path, englishSeoGeoPages[index]]),
      "/developers",
      "/en/developers"
    ]);
    expect(sitemapText).not.toContain("/carte-vistaire");
    expect(sitemapText).not.toContain("/admin");
    expect(sitemapText).not.toContain("/owner");
  });

  test("homepage retains canonical metadata and honest recovery when WebGL is unavailable", async ({
    page
  }) => {
    const assertNoUnexpectedBrowserIssues = attachPageGuards(page, [
      "THREE.WebGLRenderer: Error creating WebGL context."
    ]);
    // Verify truthful failure and unchanged SSR metadata after scene startup.
    // Healthy menu/guide navigation uses the real renderer in landing-redesign.
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        return type.startsWith("webgl") ? null : Reflect.apply(original, this, [type, ...args]);
      } as typeof original;
    });

    for (const viewport of mobileViewports) {
      await page.setViewportSize(viewport);
      const response = await page.goto("/", { waitUntil: "domcontentloaded" });
      expect(response?.status(), viewport.name).toBeLessThan(400);

      await expect(page).toHaveTitle(/Menu digital et QR code pour restaurant/);
      await expectCanonicalPath(page, "/");
      await expectLanguageAlternates(page, "/", "/en");
      await expect(page.locator('script[type="application/ld+json"]')).not.toHaveCount(0);
      expect(await collectJsonLdTypes(page)).toEqual(
        expect.arrayContaining(["Organization", "WebSite", "WebPage", "Service"])
      );
      await expectNoHorizontalOverflow(page);
      await expect(page.locator("[data-immersive-vistaire]")).toBeVisible();
      await expect(page.locator("h1")).toHaveText("Menu digital et QR code pour restaurant");
      await page.mouse.wheel(0, 120);
      const notice = page.getByRole("status", { name: "L’expérience 3D est indisponible." });
      await expect(notice).toBeVisible({ timeout: 15_000 });
      await expect(page.locator('.fallback-film, .world-fallback')).toHaveCount(0);
      await expect(page.locator(".preloader")).toHaveCount(0);
      // The HTML preloads the room and phone for WebGL visitors; AR models
      // (USDZ) still never load without intent.
      await expectNoEarlyModelAssets(page, { room: true });

      const menu = notice.getByRole('link', { name: 'Explorer la carte' });
      await expect(menu).toHaveAttribute('href', '/demo');
      await menu.click();
      await expect(page).toHaveURL(/\/demo$/);
    }

    assertNoUnexpectedBrowserIssues();
  });

  for (const route of seoGeoSmokeRoutes) for (const viewport of [...mobileViewports, desktopViewport]) {
  test(`${route.path} has metadata, hreflang, FAQ and safe network behavior at ${viewport.width}px`, {
    tag: [seoGeoSmokeRoutes[0].path, seoGeoSmokeRoutes[4].path].includes(route.path) && viewport.width < 500 ? '@critical' : [],
  }, async ({
    page
  }) => {
    const assertNoUnexpectedBrowserIssues = attachPageGuards(page);

        await page.setViewportSize(viewport);
        await expectSeoGeoRoute(page, route);

    assertNoUnexpectedBrowserIssues();
  });
  }
});
