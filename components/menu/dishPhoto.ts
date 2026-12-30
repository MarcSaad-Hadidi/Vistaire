import { useEffect, useState, type SyntheticEvent } from "react";
import { preload } from "react-dom";
import type { PublicMenuDish } from "@/lib/menu/publicMenuCore";

/** Props of a dish photo: when Cloudflare fails, the site route finds another copy. */
export function sitePhotoFallback(dish: PublicMenuDish) {
  const fallBack = (image: HTMLImageElement) => {
    if (dish.imageUrl && image.getAttribute("src") !== dish.imageUrl) {
      image.src = dish.imageUrl;
    }
  };
  return {
    onError: (event: SyntheticEvent<HTMLImageElement>) =>
      fallBack(event.currentTarget),
    // A photo that failed before hydration never calls onError.
    ref: (image: HTMLImageElement | null) => {
      if (image?.getAttribute("src") && image.complete && !image.naturalWidth) {
        fallBack(image);
      }
    },
  };
}

/** Large photo shown as a CSS background: requested early, with the same fallback. */
export function useDishBackgroundPhoto(dish: PublicMenuDish | undefined): string {
  const directUrl = dish?.directImageUrl;
  const [failedUrl, setFailedUrl] = useState("");

  useEffect(() => {
    if (!directUrl) return undefined;
    const probe = new Image();
    probe.onerror = () => setFailedUrl(directUrl);
    probe.src = directUrl;
    return () => {
      probe.onerror = null;
    };
  }, [directUrl]);

  if (!directUrl || failedUrl === directUrl) return dish?.imageUrl ?? "";
  preload(directUrl, { as: "image", fetchPriority: "high" });
  return directUrl;
}
