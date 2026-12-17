import { expect, test } from "@playwright/test";
import {
  PRIVACY_CONSENT_STORAGE_KEY,
  VISTAIRE_ANALYTICS_SESSION_KEY
} from "../lib/privacy/consent";
import { privacyEmptyStorageState } from "./support/privacy-consent";

test.use({ storageState: privacyEmptyStorageState() });

test("fresh visitors can refuse, accept, and revoke optional analytics", async ({
  page
}) => {
  const clarityRequests: string[] = [];
  const analyticsRequests: string[] = [];

  await page.route("https://www.clarity.ms/**", (route) => route.abort());
  page.on("request", (request) => {
    if (request.url().includes("clarity.ms/")) clarityRequests.push(request.url());
    if (new URL(request.url()).pathname === "/api/analytics/events") {
      analyticsRequests.push(request.url());
    }
  });

  const menuPath = "/menu/maison-elyse?table=12&zone=terrasse";
  // Restaurant menus carry the consent notice but not the site legal bar.
  const openSitePreferences = async () => {
    await page.goto("/politique-de-confidentialite", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Préférences de confidentialité" }).click();
  };
  await page.goto(menuPath, {
    waitUntil: "networkidle"
  });
  const banner = page.getByTestId("privacy-consent");
  await expect(banner).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Légal et confidentialité" })).toHaveCount(0);
  expect(
    await page.evaluate((key) => localStorage.getItem(key), PRIVACY_CONSENT_STORAGE_KEY)
  ).toBeNull();
  expect(
    await page.evaluate(
      (key) => sessionStorage.getItem(key),
      VISTAIRE_ANALYTICS_SESSION_KEY
    )
  ).toBeNull();
  expect(clarityRequests).toEqual([]);
  expect(analyticsRequests).toEqual([]);

  const seedLegacyClarityCookies = () => page.context().addCookies(
    ["_clck", "_clsk", "necessary-session"].map((name) => ({
      name, value: "pre-consent-sentinel", url: new URL(page.url()).origin
    }))
  );
  const expectLegacyClarityCookiesCleared = async () => {
    const cookies = await page.context().cookies();
    expect(cookies.filter(({ name }) => name === "_clck" || name === "_clsk")).toEqual([]);
    expect(cookies.some(({ name }) => name === "necessary-session")).toBe(true);
  };
  await seedLegacyClarityCookies();
  await page.evaluate((key) => sessionStorage.setItem(key, "pre-consent-sentinel"), VISTAIRE_ANALYTICS_SESSION_KEY);
  await banner.getByRole("button", { name: "Tout refuser" }).click();
  await expect(banner).toBeHidden();
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), PRIVACY_CONSENT_STORAGE_KEY)
  ).toEqual({ version: 1, analytics: false });
  expect(
    await page.evaluate(
      (key) => sessionStorage.getItem(key),
      VISTAIRE_ANALYTICS_SESSION_KEY
    )
  ).toBeNull();
  await expectLegacyClarityCookiesCleared();

  await openSitePreferences();
  await seedLegacyClarityCookies();
  await expect(banner).toBeVisible();
  const analyticsToggle = banner.getByRole("checkbox");
  await analyticsToggle.check();
  await banner.getByRole("button", { name: "Enregistrer mes choix" }).click();
  await expect(banner).toBeHidden();
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), PRIVACY_CONSENT_STORAGE_KEY)
  ).toEqual({ version: 1, analytics: true });
  await expectLegacyClarityCookiesCleared();
  await page.goto(menuPath, { waitUntil: "networkidle" });
  await expect.poll(() => analyticsRequests.length).toBeGreaterThan(0);

  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("privacy-consent")).toHaveCount(0);
  expect(analyticsRequests.length).toBeGreaterThan(0);
  expect(
    await page.evaluate(
      (key) => Boolean(sessionStorage.getItem(key)),
      VISTAIRE_ANALYTICS_SESSION_KEY
    )
  ).toBe(true);

  await openSitePreferences();
  const revokeToggle = page.getByTestId("privacy-consent").getByRole("checkbox");
  await revokeToggle.uncheck();
  await page.getByTestId("privacy-consent").getByRole("button", { name: "Enregistrer mes choix" }).click();
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), PRIVACY_CONSENT_STORAGE_KEY)
  ).toEqual({ version: 1, analytics: false });
  expect(
    await page.evaluate(
      (key) => sessionStorage.getItem(key),
      VISTAIRE_ANALYTICS_SESSION_KEY
    )
  ).toBeNull();

  const requestsBeforeReload = analyticsRequests.length;
  const clarityRequestsBeforeReload = clarityRequests.length;
  await page.goto(menuPath, { waitUntil: "networkidle" });
  expect(analyticsRequests.length).toBe(requestsBeforeReload);
  expect(clarityRequests.length).toBe(clarityRequestsBeforeReload);
});
