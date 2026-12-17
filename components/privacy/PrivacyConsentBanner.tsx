"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { PrivacyConsent } from "@/lib/privacy/consent";
import {
  isRestaurantMenuRoute,
  shouldShowPrivacyControls
} from "@/lib/privacy/privacyRoutes";
import styles from "./PrivacyConsent.module.css";

const copy = {
  fr: {
    eyebrow: "Votre vie privée",
    title: "Vos choix de confidentialité",
    description:
      "Vistaire utilise des outils d'analyse facultatifs pour comprendre l'utilisation du site et améliorer l'expérience. Ils restent désactivés tant que vous ne les acceptez pas.",
    reject: "Tout refuser",
    manage: "Gérer mes choix",
    accept: "Accepter",
    save: "Enregistrer mes choix",
    close: "Fermer",
    necessary: "Nécessaires",
    necessaryDescription:
      "Fonctions indispensables au site, à la sécurité et à la mémorisation de votre choix de confidentialité.",
    alwaysActive: "Toujours actifs",
    analytics: "Analyse",
    analyticsDescription:
      "Microsoft Clarity, Vercel Web Analytics et l'analyse interne Vistaire. Ces outils peuvent mesurer les interactions, les pages consultées et la performance d'utilisation.",
    privacy: "Politique de confidentialité"
  },
  en: {
    eyebrow: "Your privacy",
    title: "Your privacy choices",
    description:
      "Vistaire uses optional analytics tools to understand site usage and improve the experience. They remain disabled until you accept them.",
    reject: "Reject all",
    manage: "Manage choices",
    accept: "Accept",
    save: "Save my choices",
    close: "Close",
    necessary: "Necessary",
    necessaryDescription:
      "Functions required for the site, security and remembering your privacy choice.",
    alwaysActive: "Always active",
    analytics: "Analytics",
    analyticsDescription:
      "Microsoft Clarity, Vercel Web Analytics and Vistaire first-party analytics. These tools may measure interactions, viewed pages and usage performance.",
    privacy: "Privacy policy"
  }
} as const;

// Each menu keeps its palette in its own tokens; the first one set on the menu root wins.
const MENU_TOKENS = {
  "--consent-bg": ["--elyse-surface", "--trouvable-ink", "--sn-paper", "--menu-surface"],
  "--consent-muted": ["--elyse-muted", "--trouvable-muted", "--sn-muted", "--menu-muted"],
  "--consent-accent": ["--elyse-gold", "--trouvable-gold", "--sn-bronze", "--menu-accent"],
  "--consent-line": ["--elyse-gold-border", "--trouvable-line", "--sn-line", "--menu-border"]
} as const;

function applyMenuTheme(banner: HTMLElement) {
  const root = document.querySelector<HTMLElement>(
    "[data-public-menu-renderer], #contenu [data-theme]"
  );
  if (!root) return;

  const rootStyle = getComputedStyle(root);
  for (const [target, sources] of Object.entries(MENU_TOKENS)) {
    const value = sources
      .map((source) => rootStyle.getPropertyValue(source).trim())
      .find(Boolean);
    if (value) banner.style.setProperty(target, value);
  }
  const heading = root.querySelector("h1, h2") ?? root;
  banner.style.setProperty("--consent-text", rootStyle.color);
  banner.style.setProperty("--consent-font", rootStyle.fontFamily);
  banner.style.setProperty("--consent-display-font", getComputedStyle(heading).fontFamily);
  banner.dataset.menuTheme = "true";
}

export function PrivacyConsentBanner({
  consent,
  locale,
  onClose,
  onSave,
  preferencesOpen
}: {
  consent: PrivacyConsent | null;
  locale: Locale;
  onClose: () => void;
  onSave: (analytics: boolean) => void;
  preferencesOpen: boolean;
}) {
  const pathname = usePathname();
  const bannerRef = useRef<HTMLElement>(null);
  const text = copy[locale];
  const [expanded, setExpanded] = useState(preferencesOpen);
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const privacyHref =
    locale === "en" ? "/en/privacy-policy" : "/politique-de-confidentialite";
  const onMenu = isRestaurantMenuRoute(pathname);

  // Before paint, so a menu never flashes the site palette.
  useLayoutEffect(() => {
    if (onMenu && bannerRef.current) applyMenuTheme(bannerRef.current);
  }, [onMenu]);

  if (!shouldShowPrivacyControls(pathname)) return null;

  return (
    <section
      aria-label={text.title}
      className={styles.banner}
      data-testid="privacy-consent"
      ref={bannerRef}
    >
      <div className={styles.bannerHeader}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        {consent ? (
          <button
            aria-label={text.close}
            className={styles.closeButton}
            onClick={onClose}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        ) : null}
      </div>
      <h2 className={styles.title}>{text.title}</h2>
      <p className={styles.description}>{text.description}</p>

      {expanded ? (
        <div className={styles.preferences}>
          <div className={styles.preferenceRow}>
            <div>
              <strong>{text.necessary}</strong>
              <p>{text.necessaryDescription}</p>
            </div>
            <span className={styles.alwaysActive}>{text.alwaysActive}</span>
          </div>
          <label className={styles.preferenceRow}>
            <div>
              <strong>{text.analytics}</strong>
              <p>{text.analyticsDescription}</p>
            </div>
            <input
              checked={analytics}
              className={styles.toggle}
              onChange={(event) => setAnalytics(event.target.checked)}
              type="checkbox"
            />
          </label>
        </div>
      ) : null}

      <div className={styles.actions}>
        {expanded ? (
          <button
            className={styles.choiceButton}
            onClick={() => onSave(analytics)}
            type="button"
          >
            {text.save}
          </button>
        ) : (
          <>
            <button
              className={styles.choiceButton}
              onClick={() => onSave(false)}
              type="button"
            >
              {text.reject}
            </button>
            <button
              className={styles.choiceButton}
              onClick={() => onSave(true)}
              type="button"
            >
              {text.accept}
            </button>
          </>
        )}
      </div>

      <div className={styles.links}>
        {expanded ? null : (
          <button
            className={styles.textButton}
            onClick={() => setExpanded(true)}
            type="button"
          >
            {text.manage}
          </button>
        )}
        <Link className={styles.policyLink} href={privacyHref} prefetch={false}>
          {text.privacy}
        </Link>
      </div>
    </section>
  );
}
