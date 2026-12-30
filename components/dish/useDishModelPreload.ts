import { useEffect } from "react";
import type { PublicMenuDish } from "@/lib/menu/publicMenuCore";

// Leaves the dish photo first in line and skips dishes that are only swiped past.
const PRELOAD_DELAY_MS = 800;

/** Starts the 3D/AR downloads as soon as a dish page or sheet is open. */
export function useDishModelPreload(dish: PublicMenuDish | null) {
  const slug = dish?.slug;
  const model3dUrl = dish?.model3dUrl ?? "";
  const webModel3dUrl = dish?.webModel3dUrl;
  const arModel3dUrl = dish?.arModel3dUrl;
  const arUsdzUrl = dish?.arUsdzUrl || dish?.usdzUrl;
  const directWebModel3dUrl = dish?.directWebModel3dUrl;
  const directArUsdzUrl = dish?.directArUsdzUrl;

  // Depends on the URLs, not on the dish object, which changes with the language.
  useEffect(() => {
    if (!slug) return undefined;
    let stop: (() => void) | undefined;
    let left = false;
    const timer = window.setTimeout(() => {
      void import("@/components/dish/DishModelViewer").then(
        (mod) => {
          if (left) return;
          stop = mod.preloadDishModel({
            slug,
            model3dUrl,
            webModel3dUrl,
            arModel3dUrl,
            arUsdzUrl,
            directWebModel3dUrl,
            directArUsdzUrl,
            image: "",
          });
        },
        () => {},
      );
    }, PRELOAD_DELAY_MS);
    return () => {
      left = true;
      window.clearTimeout(timer);
      stop?.();
    };
  }, [
    slug,
    model3dUrl,
    webModel3dUrl,
    arModel3dUrl,
    arUsdzUrl,
    directWebModel3dUrl,
    directArUsdzUrl,
  ]);
}
