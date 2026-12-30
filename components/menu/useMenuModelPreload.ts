import { useEffect, type RefObject } from "react";
import type { PublicMenuDish } from "@/lib/menu/publicMenuCore";

// Leaves photos first in line and skips dishes that are only scrolled past.
const SETTLE_DELAY_MS = 500;
const LOOK_AHEAD_DISHES = 12;
const DISH_SELECTOR = "[data-dish-id], [data-analytics-dish]";

/**
 * Warms the 3D/AR files of the dishes on screen, then of the following ones, so
 * that opening a dish rarely waits. Only runs for files served by Cloudflare.
 */
export function useMenuModelPreload(
  rootRef: RefObject<HTMLElement | null>,
  dishes: PublicMenuDish[],
  enabled: boolean,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (
      !enabled ||
      !root ||
      typeof IntersectionObserver === "undefined" ||
      !dishes.some((dish) => dish.directWebModel3dUrl)
    ) {
      return undefined;
    }

    let left = false;
    let started = false;
    let timer = 0;
    const observed = new Set<Element>();
    const onScreen = new Set<Element>();

    const warm = () => {
      const keys = new Set<string | null>();
      for (const element of onScreen) {
        keys.add(
          element.getAttribute("data-dish-id") ??
            element.getAttribute("data-analytics-dish"),
        );
      }
      const isVisible = (dish: PublicMenuDish) =>
        keys.has(dish.id) || keys.has(dish.slug);
      const lastVisible = dishes.findLastIndex(isVisible);
      // A cover or hero shows no dish yet: start with the first ones.
      if (lastVisible < 0 && started) return;
      started = true;
      void import("@/components/dish/DishModelViewer").then(
        (mod) => {
          if (left) return;
          mod.warmDishModels(
            dishes.filter(isVisible),
            dishes.slice(lastVisible + 1, lastVisible + 1 + LOOK_AHEAD_DISHES),
          );
        },
        () => {},
      );
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(warm, SETTLE_DELAY_MS);
    };

    const visibility = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      schedule();
    });
    // Filters, languages and turned pages replace the cards.
    const scan = () => {
      for (const element of observed) {
        if (root.contains(element)) continue;
        visibility.unobserve(element);
        observed.delete(element);
        onScreen.delete(element);
      }
      for (const element of root.querySelectorAll(DISH_SELECTOR)) {
        if (observed.has(element)) continue;
        observed.add(element);
        visibility.observe(element);
      }
    };
    scan();
    schedule();
    const cards = new MutationObserver(scan);
    cards.observe(root, { childList: true, subtree: true });

    return () => {
      left = true;
      window.clearTimeout(timer);
      visibility.disconnect();
      cards.disconnect();
    };
  }, [rootRef, dishes, enabled]);
}
