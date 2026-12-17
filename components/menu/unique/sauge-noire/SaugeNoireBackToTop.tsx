"use client";

import { useEffect, useState, type RefObject } from "react";

import styles from "./SaugeNoireBookMenu.module.css";

const ACTIVE_PAGE = '[data-sauge-reading-surface="true"][data-sauge-scroll-owner="true"]';
const LABELS: Record<string, string> = {
  fr: "Retour en haut",
  en: "Back to top",
  es: "Volver arriba",
  it: "Torna in alto",
  ar: "العودة إلى الأعلى",
};

/** Shown only once the page the guest is reading has been scrolled down. */
export function SaugeNoireBackToTop({
  locale,
  rootRef,
}: {
  locale: string;
  rootRef: RefObject<HTMLElement | null>;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Page flips swap which page owns the scroll, so re-check on that too, not only on scroll.
    const update = () => {
      const page = root.querySelector<HTMLElement>(ACTIVE_PAGE);
      setVisible(Math.max(window.scrollY, page?.scrollTop ?? 0) > 180);
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-sauge-scroll-owner"],
      subtree: true,
    });
    window.addEventListener("scroll", update, { passive: true });
    root.addEventListener("scroll", update, { passive: true, capture: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      root.removeEventListener("scroll", update, { capture: true });
    };
  }, [rootRef]);

  if (!visible) return null;
  const label = LABELS[locale.trim().toLowerCase().split(/[-_]/)[0]] ?? LABELS.en;
  return (
    <button
      type="button"
      className={styles.backToTop}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        rootRef.current
          ?.querySelector<HTMLElement>(ACTIVE_PAGE)
          ?.scrollTo({ top: 0, behavior: "smooth" });
      }}
      aria-label={label}
    >
      <span aria-hidden="true">↑</span>
      {label}
    </button>
  );
}
