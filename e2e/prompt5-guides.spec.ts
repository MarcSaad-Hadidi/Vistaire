import { expect, test, type Page } from "@playwright/test";

const renderedTest = test.extend({
  launchOptions: async ({ browserName }, provideOptions) => {
    await provideOptions(browserName === 'chromium'
      ? { args: ['--use-angle=swiftshader', '--use-gl=angle'] }
      : {});
  },
});

const routes = [
  {
    path: "/guides/anatomie-menu-digital-restaurant",
    fr: "/guides/anatomie-menu-digital-restaurant",
    en: "/en/guides/digital-restaurant-menu-anatomy",
    lang: "fr-CA",
    h1: "L’anatomie d’un menu digital de restaurant",
    experience: "guide-anatomy"
  },
  {
    path: "/en/guides/digital-restaurant-menu-anatomy",
    fr: "/guides/anatomie-menu-digital-restaurant",
    en: "/en/guides/digital-restaurant-menu-anatomy",
    lang: "en-CA",
    h1: "The anatomy of a digital restaurant menu",
    experience: "guide-anatomy"
  },
  {
    path: "/guides/menu-qr-mobile-sans-application",
    fr: "/guides/menu-qr-mobile-sans-application",
    en: "/en/guides/mobile-qr-menu-without-app",
    lang: "fr-CA",
    h1: "Un menu QR mobile sans application",
    experience: "guide-journey"
  },
  {
    path: "/en/guides/mobile-qr-menu-without-app",
    fr: "/guides/menu-qr-mobile-sans-application",
    en: "/en/guides/mobile-qr-menu-without-app",
    lang: "en-CA",
    h1: "A mobile QR menu without an app",
    experience: "guide-journey"
  },
  {
    path: "/guides/3d-restaurant-utile-vs-gadget",
    fr: "/guides/3d-restaurant-utile-vs-gadget",
    en: "/en/guides/restaurant-3d-useful-vs-gimmick",
    lang: "fr-CA",
    h1: "La 3D au restaurant : utile ou gadget ?",
    experience: "guide-decision"
  },
  {
    path: "/en/guides/restaurant-3d-useful-vs-gimmick",
    fr: "/guides/3d-restaurant-utile-vs-gadget",
    en: "/en/guides/restaurant-3d-useful-vs-gimmick",
    lang: "en-CA",
    h1: "Restaurant 3D: useful tool or gimmick?",
    experience: "guide-decision"
  }
] as const;

function pathOf(href: string | null) {
  return new URL(href ?? "", "https://www.vistaire.ca").pathname;
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(2);
}

for (const route of routes) for (const viewport of [
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 1366, height: 900 }
]) test(`${route.path} renders a complete, crawlable guide at ${viewport.width}px`, async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const badResponses: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400 && !response.url().includes("/__nextjs")) {
      badResponses.push(`${response.status()} ${response.url()}`);
    }
  });

      await page.setViewportSize(viewport);
      const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });
      expect(response?.status(), route.path).toBeLessThan(400);
      await expect(page.locator("html")).toHaveAttribute("lang", route.lang);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(route.h1);
      await expect(page.locator("main[data-seo-experience]")).toHaveAttribute("data-seo-experience", route.experience);
      if (route.experience === "guide-journey") {
        const checklist = page.locator("#checklist");
        const firstCheck = checklist.getByRole("checkbox").first();
        await expect(firstCheck).not.toBeChecked();
        await firstCheck.check();
        await expect(firstCheck).toBeChecked();
        await checklist.getByRole("button", { name: /réinitialiser la liste|reset the checklist/i }).click();
        await expect(firstCheck).not.toBeChecked();
      }
      // Breadcrumbs live in BreadcrumbList JSON-LD only, never as visible page chrome.
      await expect(page.getByRole("navigation", { name: /fil d’ariane|breadcrumb/i })).toHaveCount(0);
      await expect(page.locator("article")).toBeVisible();
      expect(await page.locator("article h2").count()).toBeGreaterThanOrEqual(7);
      await expect(page.locator("article li")).not.toHaveCount(0);
      await expect(page.locator("footer")).toHaveCount(1);

      const tableRegions = page.locator("[data-guide-table-scroll]");
      for (let index = 0; index < (await tableRegions.count()); index += 1) {
        const region = tableRegions.nth(index);
        await expect(region).toHaveAttribute("role", "region");
        await expect(region).toHaveAttribute("tabindex", "0");
        expect(await region.getAttribute("aria-label")).toBeTruthy();
      }

      const canonical = page.locator('link[rel="canonical"]');
      expect(pathOf(await canonical.getAttribute("href"))).toBe(route.path);
      const alternates = await page.locator('link[rel="alternate"]').evaluateAll((links) =>
        Object.fromEntries(links.map((link) => [
          link.getAttribute("hreflang"),
          link.getAttribute("href")
        ]))
      );
      expect(pathOf(alternates["fr-CA"])).toBe(route.fr);
      expect(pathOf(alternates["en-CA"])).toBe(route.en);
      expect(pathOf(alternates["x-default"])).toBe(route.fr);

      const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts.flatMap((script) => {
          const value = JSON.parse(script.textContent || "null");
          const queue = Array.isArray(value) ? [...value] : [value];
          const found: { type: string; image?: string }[] = [];
          while (queue.length) {
            const item = queue.shift();
            if (!item || typeof item !== "object") continue;
            if (typeof item["@type"] === "string") found.push({ type: item["@type"], image: item.image });
            queue.push(...Object.values(item).filter((child) => child && typeof child === "object"));
          }
          return found;
        })
      );
      const articles = schemas.filter(({ type }) => type === "Article");
      expect(articles).toHaveLength(1);
      const image = await page.locator('meta[property="og:image"]').getAttribute("content");
      expect(image).toMatch(/^https:\/\/www\.vistaire\.ca\/images\//);
      expect(articles[0].image).toBe(image);
      if (viewport.width === 390) {
        const asset = await page.request.get(pathOf(image));
        expect(asset.status()).toBe(200);
        expect(asset.headers()["content-type"]).toMatch(/^image\//);
      }
      expect(schemas.filter(({ type }) => type === "BreadcrumbList")).toHaveLength(1);
      await expectNoHorizontalOverflow(page);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(badResponses).toEqual([]);
});

renderedTest("localized landing guide links lead to all three editorial guides", async ({ page }) => {
  renderedTest.setTimeout(180_000);
  for (const [path, localeRoutes] of [
    ["/", routes.filter((route) => route.lang === "fr-CA")],
    ["/en", routes.filter((route) => route.lang === "en-CA")]
  ] as const) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.locator('.scene-canvas')).toHaveAttribute('data-ready', 'true', { timeout: 120_000 });
    await expect(page.locator(".preloader")).toHaveCount(0);
    const landingFooter = page.getByRole("contentinfo");
    await landingFooter.scrollIntoViewIfNeeded();
    const guidesLink = landingFooter.locator(`a[href="${localeRoutes[0].path}"]`);
    await expect(guidesLink).toBeVisible();
    await guidesLink.click();
    await expect(page).toHaveURL(new RegExp(`${localeRoutes[0].path}$`), { timeout: 30_000 });
    await expect(page.locator("article").first()).toBeVisible();
    const section = page.locator("footer#contact");
    await section.scrollIntoViewIfNeeded();
    for (const route of localeRoutes) {
      await expect(section.getByRole("region", { name: "Guides", exact: true }).locator(`a[href="${route.path}"]`)).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
  }
});
