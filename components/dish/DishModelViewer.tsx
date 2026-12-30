"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  type PublicMenuAnalyticsContext,
} from "@/lib/analytics/client";
import {
  buildDemoDish3dManifest,
  isSafe3dAssetUrl,
  selectImmersiveVariant,
  type ImmersiveBrowser,
  type ImmersiveDevice,
} from "@/lib/dish3dManifest";
import type { Dish } from "@/lib/demoMenuData";
import {
  classifyArBrowser,
  isSceneViewerFallbackHash,
  readLiveArClientSnapshot,
  resolveArExperience,
  type ArExperiencePhase,
  type ArRuntimeSignal,
} from "@/lib/ar/arExperience";
import { configureModelViewerAssetDecoders } from "@/lib/modelViewerAssetDecoders";
import type { PublicMenuDish } from "@/lib/menu/publicMenuCore";
import {
  loadDishAsset,
  peekDishAsset,
  warmDishAssets,
  type DishAsset,
} from "./dishAssetLoader";
import { useModelTelemetry } from "./useModelTelemetry";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { getSafeCurrentPageUrl } from "@/lib/menu/arBrowserHandoff";
import {
  ArFallbackPanel,
  type ArFallbackPanelVariant,
} from "@/components/dish/ArFallbackPanel";

export { configureModelViewerAssetDecoders } from "@/lib/modelViewerAssetDecoders";

const MV_INIT_TIMEOUT_MS = 12_000;
const MODEL_LOAD_TIMEOUT_MS = 15_000;
const LOADER_REVEAL_DELAY_MS = 700;
const AR_READY_CAMERA_ORBIT = "0deg 68deg 145%";
const AR_READY_CAMERA_TARGET = "0m 0.015m 0m";
const AR_READY_FIELD_OF_VIEW = "34deg";
const MODEL_FRAME_CLASS =
  "h-[min(58vh,420px)] min-h-[280px] w-full rounded-xl bg-[#10100e] ring-1 ring-white/8 sm:h-[min(65vh,460px)] sm:min-h-[340px]";
const MODEL_VIEWER_SHELL_CLASS =
  "min-h-[350px] w-full overflow-hidden rounded-xl bg-[#10100e] ring-1 ring-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:min-h-[430px]";
const MODEL_VIEWER_CANVAS_CLASS =
  "h-[min(48vh,350px)] min-h-[250px] w-full bg-[#10100e] sm:h-[min(55vh,380px)] sm:min-h-[310px]";
const ALLOWED_3D_CDN_ORIGINS = (
  process.env.NEXT_PUBLIC_VISTAIRE_3D_CDN_ORIGINS ?? ""
)
  .split(/[,\s]+/)
  .map((entry) => entry.trim().replace(/\/+$/, ""))
  .filter(Boolean);

export type DishModelViewerCopy = Partial<{
  loadingTitle: string;
  loadingBody: string;
  arHelp: string;
  quickLookCta: string;
  shareText: string;
  sizeDisclaimer: string;
  loadFailureTitle: string;
  loadFailureBodyWithAr: string;
  loadFailureBody: string;
  retry: string;
  close: string;
  returnToDish: string;
  slowNetworkTitle: string;
  slowNetworkBody: string;
  slowNetworkCta: string;
  noModelQuiet: string;
  noModelIos: string;
  noModelIosHandoff: string;
  noModelSoon: string;
  safariTitle: string;
  copyLink: string;
  linkCopied: string;
  share: string;
  iosUsdzMissing: string;
  desktopArHint: string;
  arAndroidBrowser: string;
  arIosHandoff: string;
  arUnsupportedDeviceTitle: string;
  arUnsupportedDeviceBody: string;
  arAssetUnavailableTitle: string;
  arAssetUnavailableBody: string;
  arAndroidHandoffTitle: string;
  arAndroidHandoffBody: string;
  copyError: string;
  manualCopyLabel: string;
  selectLink: string;
  modelAlt: (dishName: string) => string;
}>;

export type ArFallbackReason =
  | "ar-status-failed"
  | "activate-ar-failed"
  | "scene-viewer-fallback"
  | "ios-handoff"
  | "android-handoff"
  | "android-fallback"
  | "unsupported-device"
  | "activation-failed"
  | "asset-unavailable"
  | "missing-ios-usdz";

type ResolvedDishModelViewerCopy = Required<DishModelViewerCopy>;

const DEFAULT_MODEL_VIEWER_COPY = {
  loadingTitle: "Préparation de la vue immersive...",
  loadingBody: "Quelques secondes peuvent être nécessaires selon le réseau.",
  arHelp:
    "Faites tourner le plat en 3D. En AR, placez-le une fois : il reste fixe à cet endroit (sans rotation automatique ni redimensionnement).",
  quickLookCta: "Afficher devant moi",
  shareText: "Découvrez ce plat en 3D.",
  sizeDisclaimer:
    "Visuel indicatif : la taille affichée en 3D peut différer de la taille réelle du plat. Cette vue sert seulement à montrer l'apparence du plat.",
  loadFailureTitle: "La vue 3D n'a pas pu être chargée pour le moment.",
  loadFailureBodyWithAr:
    "Vous pouvez réessayer la 3D ou placer le plat devant vous depuis Safari.",
  loadFailureBody:
    "Vous pouvez réessayer maintenant ou revenir à la fiche du plat.",
  retry: "Réessayer",
  close: "Fermer",
  returnToDish: "Revenir à la fiche du plat",
  slowNetworkTitle: "Réseau lent détecté : charger la vue 3D ?",
  slowNetworkBody:
    "La photo du plat reste disponible, et la vue 3D peut être lancée quand vous le souhaitez.",
  slowNetworkCta: "Charger la vue 3D",
  noModelQuiet: "Vue 3D indisponible pour le moment.",
  noModelIos:
    "La vue 3D sera bientôt disponible ici. Vous pouvez déjà placer le plat devant vous dans Safari.",
  noModelIosHandoff:
    "La vue 3D sera bientôt disponible ici. Pour placer le plat devant vous, ouvrez cette fiche dans Safari.",
  noModelSoon: "Ce plat sera bientôt disponible en 3D.",
  safariTitle: "Réalité augmentée disponible dans Safari",
  copyLink: "Copier le lien",
  linkCopied: "Lien copié",
  share: "Partager",
  iosUsdzMissing:
    "Pour activer l'AR iPhone, ajoutez un fichier USDZ à ce plat.",
  desktopArHint:
    "La réalité augmentée se lance depuis un téléphone compatible.",
  arAndroidBrowser:
    "Votre navigateur ne permet pas la réalité augmentée ici. Vous pouvez quand même faire tourner le plat en 3D.",
  arIosHandoff:
    "Pour placer le plat devant vous, ouvrez cette fiche dans Safari sur iPhone.",
  arUnsupportedDeviceTitle:
    "La réalité augmentée n'est pas disponible sur cet appareil",
  arUnsupportedDeviceBody:
    "La réalité augmentée n'est pas disponible sur cet appareil pour le moment. Vous pouvez continuer à explorer le plat en 3D.",
  arAssetUnavailableTitle:
    "La réalité augmentée n'est pas disponible pour ce plat",
  arAssetUnavailableBody:
    "La réalité augmentée n'est pas encore disponible pour ce plat. Vous pouvez continuer à explorer le plat en 3D.",
  arAndroidHandoffTitle: "Ouvrez cette fiche dans Chrome",
  arAndroidHandoffBody:
    "Ce navigateur ne peut pas lancer la réalité augmentée. Copiez le lien de cette fiche, ouvrez Chrome, puis collez-le dans la barre d'adresse.",
  copyError:
    "La copie automatique a échoué. Sélectionnez le lien ci-dessous et copiez-le manuellement.",
  manualCopyLabel: "Lien de la fiche",
  selectLink: "Sélectionner le lien",
  modelAlt: (dishName: string) => `Vue du plat : ${dishName}`,
} satisfies ResolvedDishModelViewerCopy;

export type DishModelViewerProps = {
  dish: Pick<
    Dish,
    | "slug"
    | "categorySlug"
    | "name"
    | "model3dUrl"
    | "webModel3dUrl"
    | "arModel3dUrl"
    | "arUsdzUrl"
    | "image"
    | "imageObjectPosition"
    | "imageObjectPositionDetail"
  >;
  /** Chrome minimal : titres et aide fournis par le parent si besoin. */
  minimalChrome?: boolean;
  /**
   * Cache l'aide décorative (titre interne, texte d'usage, bouton de retour).
   * N'a aucun effet sur les fallbacks AR critiques (handoff, appareil, échec).
   */
  quietChrome?: boolean;
  copy?: DishModelViewerCopy;
  onReturnToDish?: () => void;
  onViewerMounted?: () => void;
  onArFallbackNeeded?: (reason: ArFallbackReason) => void;
  onArFallbackCleared?: () => void;
  /**
   * `inline` (défaut) : le panneau est superposé dans le viewer.
   * `below` : le panneau partagé est rendu sous le viewer dans le flux normal.
   * `external` : le parent rend le panneau à partir de onArFallbackNeeded.
   */
  fallbackPresentation?: "inline" | "below" | "external";
  fallbackPanelVariant?: ArFallbackPanelVariant;
  analyticsContext?: PublicMenuAnalyticsContext;
  /** Only explicitly public menu viewers may emit analytics. */
  analyticsEnabled?: boolean;
};

function resolveModelViewerCopy(
  copy?: DishModelViewerCopy,
): ResolvedDishModelViewerCopy {
  return {
    ...DEFAULT_MODEL_VIEWER_COPY,
    ...copy,
    modelAlt: copy?.modelAlt ?? DEFAULT_MODEL_VIEWER_COPY.modelAlt,
  };
}

async function ensureModelViewerLoaded(): Promise<void> {
  configureModelViewerAssetDecoders();
  await import("@google/model-viewer");
  if (!customElements.get("model-viewer")) {
    await customElements.whenDefined("model-viewer");
  }
  configureModelViewerAssetDecoders();
}

type ModelViewerElement = HTMLElement & {
  loaded?: boolean;
  canActivateAR?: boolean;
  cameraOrbit?: string;
  cameraTarget?: string;
  fieldOfView?: string;
  activateAR?: () => Promise<void>;
  jumpCameraToGoal?: () => void;
};

function prepareModelViewerForAr(node: ModelViewerElement | null): void {
  if (!node) return;
  node.removeAttribute("auto-rotate");
  node.cameraOrbit = AR_READY_CAMERA_ORBIT;
  node.cameraTarget = AR_READY_CAMERA_TARGET;
  node.fieldOfView = AR_READY_FIELD_OF_VIEW;
  node.jumpCameraToGoal?.();
}

type ModelViewerProgressEvent = Event & {
  detail?: {
    totalProgress?: number;
  };
};

type ModelViewerArStatusEvent = Event & {
  detail?: {
    status?: "not-presenting" | "session-started" | "object-placed" | "failed";
  };
};

function arFallbackReasonForPhase(
  phase: ArExperiencePhase,
): ArFallbackReason | null {
  if (phase.kind === "handoff") {
    return phase.recommendedBrowser === "safari"
      ? "ios-handoff"
      : "android-handoff";
  }
  if (phase.kind === "unsupported-device") return "unsupported-device";
  if (phase.kind === "activation-failed") return "activation-failed";
  if (phase.kind === "asset-unavailable") return "asset-unavailable";
  if (phase.kind === "missing-usdz") return "missing-ios-usdz";
  return null;
}

type ClientConnection = {
  effectiveType?: string;
  saveData?: boolean;
};

function fallbackPanelCopy(
  phase: Extract<
    ArExperiencePhase,
    | { kind: "handoff" }
    | { kind: "unsupported-device" }
    | { kind: "activation-failed" }
    | { kind: "asset-unavailable" }
    | { kind: "missing-usdz" }
    | { kind: "desktop-hint" }
  >,
  copy: ResolvedDishModelViewerCopy,
) {
  if (phase.kind === "handoff" && phase.recommendedBrowser === "safari") {
    return {
      title: copy.safariTitle,
      body: copy.arIosHandoff,
      copyLink: copy.copyLink,
      linkCopied: copy.linkCopied,
      share: copy.share,
      copyError: copy.copyError,
      manualCopyLabel: copy.manualCopyLabel,
      selectLink: copy.selectLink,
    };
  }
  if (phase.kind === "handoff") {
    return {
      title: copy.arAndroidHandoffTitle,
      body: copy.arAndroidHandoffBody,
      copyLink: copy.copyLink,
      linkCopied: copy.linkCopied,
      share: copy.share,
      copyError: copy.copyError,
      manualCopyLabel: copy.manualCopyLabel,
      selectLink: copy.selectLink,
    };
  }
  if (phase.kind === "asset-unavailable") {
    return {
      title: copy.arAssetUnavailableTitle,
      body: copy.arAssetUnavailableBody,
      copyLink: copy.copyLink,
      linkCopied: copy.linkCopied,
      share: copy.share,
      copyError: copy.copyError,
      manualCopyLabel: copy.manualCopyLabel,
      selectLink: copy.selectLink,
    };
  }
  if (phase.kind === "missing-usdz") {
    return {
      title: copy.iosUsdzMissing,
      body: copy.iosUsdzMissing,
      copyLink: copy.copyLink,
      linkCopied: copy.linkCopied,
      share: copy.share,
      copyError: copy.copyError,
      manualCopyLabel: copy.manualCopyLabel,
      selectLink: copy.selectLink,
    };
  }
  if (phase.kind === "desktop-hint") {
    return {
      title: copy.desktopArHint,
      body: copy.desktopArHint,
      copyLink: copy.copyLink,
      linkCopied: copy.linkCopied,
      share: copy.share,
      copyError: copy.copyError,
      manualCopyLabel: copy.manualCopyLabel,
      selectLink: copy.selectLink,
    };
  }
  return {
    title: copy.arUnsupportedDeviceTitle,
    body: copy.arUnsupportedDeviceBody,
    copyLink: copy.copyLink,
    linkCopied: copy.linkCopied,
    share: copy.share,
    copyError: copy.copyError,
    manualCopyLabel: copy.manualCopyLabel,
    selectLink: copy.selectLink,
  };
}

function readClientConnection(): ClientConnection {
  if (typeof navigator === "undefined") return {};
  const connection = (
    navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean };
    }
  ).connection;
  return {
    effectiveType: connection?.effectiveType,
    saveData: connection?.saveData,
  };
}

function readClientViewport(): { width: number; height: number } {
  if (typeof window === "undefined") return { width: 0, height: 0 };
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

function browserForSelection(
  arBrowser: ReturnType<typeof classifyArBrowser>,
): ImmersiveBrowser {
  if (arBrowser === "ios-safari") return "safari";
  if (arBrowser === "ios-other" || arBrowser === "android-other")
    return "unknown";
  return "chrome";
}

function deviceForSelection(
  arBrowser: ReturnType<typeof classifyArBrowser>,
): ImmersiveDevice {
  if (arBrowser === "ios-safari" || arBrowser === "ios-other") return "ios";
  if (arBrowser === "android-chrome" || arBrowser === "android-other")
    return "android";
  return "desktop";
}

function selectDishAssets(
  manifest: ReturnType<typeof buildDemoDish3dManifest>,
  arBrowser: ReturnType<typeof classifyArBrowser>,
  connection: ClientConnection,
  prefersReducedMotion = false,
) {
  const input = {
    manifest,
    device: deviceForSelection(arBrowser),
    browser: browserForSelection(arBrowser),
    viewport: readClientViewport(),
    connection,
    prefersReducedMotion,
    allowedExternalOrigins: ALLOWED_3D_CDN_ORIGINS,
  };
  const modelSelection = selectImmersiveVariant({ ...input, userIntent: "view3d" });
  const arSelection = selectImmersiveVariant({ ...input, userIntent: "ar" });
  const androidArReady =
    input.device === "android" &&
    (arSelection.kind === "web" || arSelection.kind === "arLite") &&
    Boolean(arSelection.url);
  return {
    modelSelection,
    androidArReady,
    // Scene Viewer reads the viewer's src. Keep it on the selected Android
    // asset before the user clicks, without an async source swap during launch.
    modelSrc: androidArReady
      ? arSelection.url
      : modelSelection.shouldLoadModel
        ? modelSelection.url
        : "",
    usdzSrc:
      arBrowser === "ios-safari" && arSelection.kind === "iosUsdz"
        ? arSelection.url
        : "",
  };
}

function getCurrentPageUrl(): string {
  return getSafeCurrentPageUrl();
}

function getPosterPosition(
  dish: Pick<Dish, "imageObjectPosition" | "imageObjectPositionDetail">,
): string {
  return (
    dish.imageObjectPositionDetail ?? dish.imageObjectPosition ?? "center 44%"
  );
}

function isDynamicPublicDishPhoto(src: string): boolean {
  return /^\/api\/public\/menu-dishes\/[^/]+\/photo(?:[?#].*)?$/.test(src);
}

function DishBackdropImage({
  src,
  objectPosition,
}: {
  src: string;
  objectPosition: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const handleImageRef = useCallback((node: HTMLImageElement | null) => {
    if (!node) return;
    window.requestAnimationFrame(() => {
      if (node.complete && node.naturalWidth === 0) setImageFailed(true);
    });
  }, []);

  if (imageFailed) return null;

  const isDynamicPhoto = isDynamicPublicDishPhoto(src);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      ref={handleImageRef}
      src={src}
      alt=""
      className="absolute inset-0 h-full w-full object-cover opacity-80"
      style={{ objectPosition }}
      aria-hidden="true"
      decoding="async"
      data-dynamic-public-dish-photo={isDynamicPhoto ? true : undefined}
      onError={() => setImageFailed(true)}
    />
  );
}

function PremiumDishBackdrop({
  dish,
}: {
  dish: Pick<
    Dish,
    "name" | "image" | "imageObjectPosition" | "imageObjectPositionDetail"
  >;
}) {
  const objectPosition = getPosterPosition(dish);

  return (
    <>
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#2a1f18] via-[#16100c] to-[#080706]"
        aria-hidden
      />
      {dish.image ? (
        <DishBackdropImage
          key={dish.image}
          src={dish.image}
          objectPosition={objectPosition}
        />
      ) : null}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#080706]/20 via-[#080706]/68 to-[#080706]/94"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(217,184,121,0.18),transparent_48%)]"
        aria-hidden
      />
    </>
  );
}

function PremiumLoadingState({
  dish,
  copy,
  progress = 0,
}: {
  dish: Pick<
    Dish,
    "name" | "image" | "imageObjectPosition" | "imageObjectPositionDetail"
  >;
  copy: ResolvedDishModelViewerCopy;
  progress?: number;
}) {
  const progressPercent = Math.max(
    8,
    Math.min(100, Math.round(progress * 100)),
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 isolate flex flex-col justify-end overflow-hidden rounded-xl px-5 py-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <PremiumDishBackdrop dish={dish} />
      <div className="relative">
        <p className="font-display text-lg leading-tight text-cream sm:text-xl">
          {copy.loadingTitle}
        </p>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#d6c7af] sm:text-sm">
          {copy.loadingBody}
        </p>
        <div className="mt-5 h-px w-full overflow-hidden rounded-full bg-white/12">
          <div
            className="h-full rounded-full bg-gradient-to-r from-champagne/70 via-champagne to-[#f0dca5] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

let openViewers = 0;

type PreloadableDish = Parameters<typeof buildDemoDish3dManifest>[0] & {
  directWebModel3dUrl?: string;
  directArUsdzUrl?: string;
  webModel3dBytes?: number;
  arUsdzBytes?: number;
};

/** Files the 3D view, then Quick Look on iOS Safari, will need for a dish. */
function dishFiles(dish: PreloadableDish) {
  const arBrowser = classifyArBrowser(readLiveArClientSnapshot());
  const { modelSrc, usdzSrc } = selectDishAssets(
    buildDemoDish3dManifest(dish),
    arBrowser,
    readClientConnection(),
  );
  const files: DishAsset[] = [];
  if (modelSrc) {
    files.push({
      href: modelSrc,
      bytes: dish.webModel3dBytes,
      directUrl:
        modelSrc === dish.webModel3dUrl ? dish.directWebModel3dUrl : undefined,
    });
    if (usdzSrc) {
      files.push({ href: usdzSrc, directUrl: dish.directArUsdzUrl, bytes: dish.arUsdzBytes });
    }
  }
  return { files, isAndroid: deviceForSelection(arBrowser) === "android" };
}

/** Warms the files of the dishes on screen, then of the following ones. */
export function warmDishModels(
  visible: PublicMenuDish[],
  next: PublicMenuDish[],
) {
  const { isAndroid } = dishFiles({ slug: "", model3dUrl: "", image: "" });
  const filesOf = (dish: PublicMenuDish) =>
    dishFiles({
      ...dish,
      arUsdzUrl: dish.arUsdzUrl || dish.usdzUrl,
      image: "",
    }).files;
  // Android reads the real URL again, so the browser cache is enough there.
  warmDishAssets(visible.flatMap(filesOf), next.flatMap(filesOf), !isAndroid);
}

/**
 * Downloads the files of an opened dish. They are kept when the client leaves,
 * so coming back to the dish does not wait again.
 */
export function preloadDishModel(dish: PreloadableDish): () => void {
  const {
    files: [model, usdz],
    isAndroid,
  } = dishFiles(dish);
  // An open viewer already downloads these files itself.
  if (!model || openViewers > 0) return () => {};

  void ensureModelViewerLoaded().catch(() => {});

  if (isAndroid) {
    // Scene Viewer needs the real URL, so the viewer cannot use a blob. Same
    // request mode as the viewer's own fetch, so Chromium reuses this one.
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = model.href;
    document.head.append(link);
    return () => link.remove();
  }

  // WebKit downloads same-origin and redirected preload links a second time.
  let left = false;
  void loadDishAsset(model)
    .catch(() => {})
    .then(() => {
      if (!left && usdz) return loadDishAsset(usdz);
    })
    .catch(() => {});
  return () => {
    left = true;
  };
}

/** Source for the viewer: the page's own download when there is one. */
function useViewerSrc(modelSrc: string, isRetry: boolean): string {
  const [preload] = useState(() => ({
    href: modelSrc,
    blob: peekDishAsset(modelSrc),
  }));
  const [preloadedSrc, setPreloadedSrc] = useState("");
  const shared =
    !isRetry && preload.href === modelSrc ? preload.blob : undefined;

  useEffect(() => {
    openViewers += 1;
    return () => {
      openViewers -= 1;
    };
  }, []);

  useEffect(() => {
    if (!shared) return undefined;
    let cancelled = false;
    let objectUrl = "";
    void shared.then(
      (blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setPreloadedSrc(objectUrl);
      },
      () => {
        if (!cancelled) setPreloadedSrc(modelSrc);
      },
    );
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [modelSrc, shared]);

  return shared ? preloadedSrc : modelSrc;
}

function IosQuickLookArLink({
  href,
  className,
  label,
  onClick,
  preload = false,
  preloadingLabel = label,
}: {
  href: string;
  className: string;
  label: string;
  onClick: () => void;
  preload?: boolean;
  preloadingLabel?: string;
}) {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  // Empty while the USDZ downloads, then a blob URL (or href if it failed).
  const [readyHref, setReadyHref] = useState(preload ? "" : href);
  const [openRequested, setOpenRequested] = useState(false);

  useEffect(() => {
    if (!preload) return undefined;
    let cancelled = false;
    let objectUrl = "";
    void loadDishAsset({ href }).then(
      (blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setReadyHref(objectUrl);
      },
      () => {
        if (!cancelled) setReadyHref(href);
      },
    );
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [href, preload]);

  useEffect(() => {
    if (readyHref && openRequested) linkRef.current?.click();
  }, [readyHref, openRequested]);

  const isWaiting = openRequested && !readyHref;

  return (
    <a
      ref={linkRef}
      href={readyHref || href}
      rel="ar"
      className={className}
      aria-busy={isWaiting}
      onClick={(event) => {
        if (!readyHref) {
          event.preventDefault();
          setOpenRequested(true);
          return;
        }
        setOpenRequested(false);
        onClick();
      }}
    >
      {/* Safari Quick Look exige un enfant img/picture sur les liens rel="ar". */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute h-px w-px opacity-0"
      />
      <span className={isWaiting ? "whitespace-normal" : "whitespace-nowrap"}>
        {isWaiting ? preloadingLabel : label}
      </span>
    </a>
  );
}

function PremiumFailureState({
  dish,
  copy,
  onRetry,
  onReturnToDish,
  quickLookHref,
  onQuickLookClick,
  quietChrome = false,
}: {
  dish: Pick<
    Dish,
    "name" | "image" | "imageObjectPosition" | "imageObjectPositionDetail"
  >;
  copy: ResolvedDishModelViewerCopy;
  onRetry: () => void;
  onReturnToDish?: () => void;
  quickLookHref?: string;
  onQuickLookClick?: () => void;
  quietChrome?: boolean;
}) {
  const hasDirectAr = Boolean(quickLookHref && onQuickLookClick);

  return (
    <div
      className={`relative isolate flex ${MODEL_FRAME_CLASS} flex-col justify-end overflow-hidden px-5 py-6 text-left`}
      role="status"
      aria-live="polite"
    >
      <PremiumDishBackdrop dish={dish} />
      <div className="relative">
        <p className="font-display text-lg leading-tight text-cream sm:text-xl">
          {copy.loadFailureTitle}
        </p>
        {!quietChrome ? (
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#d6c7af] sm:text-sm">
            {hasDirectAr ? copy.loadFailureBodyWithAr : copy.loadFailureBody}
          </p>
        ) : null}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          {hasDirectAr ? (
            <IosQuickLookArLink
              href={quickLookHref!}
              label={copy.quickLookCta}
              onClick={onQuickLookClick!}
              className="relative inline-flex min-h-10 items-center justify-center rounded-full border border-champagne/45 bg-champagne px-4 text-xs font-semibold text-[#17100a] transition hover:bg-[#e3c785] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            />
          ) : null}
          <button
            type="button"
            className={`inline-flex min-h-10 items-center justify-center rounded-full px-4 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
              hasDirectAr
                ? "border border-white/18 bg-black/35 text-cream hover:bg-white/10"
                : "border border-champagne/45 bg-champagne text-[#17100a] hover:bg-[#e3c785]"
            }`}
            onClick={onRetry}
          >
            {copy.retry}
          </button>
          <button
            type="button"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/18 bg-black/35 px-4 text-xs font-semibold text-cream transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            onClick={onReturnToDish}
          >
            {quietChrome ? copy.close : copy.returnToDish}
          </button>
        </div>
      </div>
    </div>
  );
}

export function DishModelViewer({
  dish,
  minimalChrome = false,
  quietChrome = false,
  copy: customCopy,
  onReturnToDish,
  onViewerMounted,
  onArFallbackNeeded,
  onArFallbackCleared,
  fallbackPresentation = "inline",
  fallbackPanelVariant = "default",
  analyticsContext,
  analyticsEnabled = false,
}: DishModelViewerProps) {
  const copy = resolveModelViewerCopy(customCopy);
  const titleId = useId();
  const helpId = useId();
  const [mvReady, setMvReady] = useState(false);
  const [initTimedOut, setInitTimedOut] = useState(false);
  const [modelLoadError, setModelLoadError] = useState(false);
  const [modelLoadTimedOut, setModelLoadTimedOut] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelProgress, setModelProgress] = useState(0);
  const [runtimeSignal, setRuntimeSignal] = useState<ArRuntimeSignal>("none");
  const [loaderRevealed, setLoaderRevealed] = useState(false);
  const [modelAttempt, setModelAttempt] = useState(0);
  const [arSessionActive, setArSessionActive] = useState(false);
  const [handoffDismissed, setHandoffDismissed] = useState(false);
  const [slowNetworkConfirmed, setSlowNetworkConfirmed] = useState(false);
  const loadWatchRef = useRef<ModelViewerElement | null>(null);
  const arCtaButtonRef = useRef<HTMLButtonElement | null>(null);
  const listenerCleanupRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const runtimeArFailed =
    runtimeSignal === "scene-viewer-unavailable" ||
    runtimeSignal === "activation-rejected" ||
    runtimeSignal === "ar-status-failed";

  useLayoutEffect(() => {
    onViewerMounted?.();
  }, [onViewerMounted]);

  const arBrowser = classifyArBrowser(readLiveArClientSnapshot());
  const isAndroid =
    arBrowser === "android-chrome" || arBrowser === "android-other";
  const isIos = arBrowser === "ios-safari" || arBrowser === "ios-other";
  const needsIosHandoff = arBrowser === "ios-other";
  const manifest = useMemo(() => buildDemoDish3dManifest(dish), [dish]);
  const iosSrc = manifest.variants.iosUsdz?.url ?? "";
  const missingIosAr = isIos && !iosSrc;
  const baseConnection = readClientConnection();
  const effectiveConnection = slowNetworkConfirmed
    ? { ...baseConnection, effectiveType: "4g", saveData: false }
    : baseConnection;
  const {
    modelSelection,
    androidArReady,
    modelSrc,
    usdzSrc: directIosQuickLookHref,
  } = selectDishAssets(
    manifest,
    arBrowser,
    effectiveConnection,
    prefersReducedMotion,
  );
  const viewerSrc = useViewerSrc(modelSrc, modelAttempt > 0);
  const hasModel = Boolean(modelSrc);
  const shouldConfirmSlowNetwork =
    modelSelection.requiresConfirmation && !slowNetworkConfirmed;
  const dishHasAndroidAr =
    isSafe3dAssetUrl(
      manifest.variants.web?.url ?? "",
      ALLOWED_3D_CDN_ORIGINS,
      "web",
    ) ||
    isSafe3dAssetUrl(
      manifest.variants.arLite?.url ?? "",
      ALLOWED_3D_CDN_ORIGINS,
      "arLite",
    );
  const iosNativeArEnabled = arBrowser === "ios-safari" && !missingIosAr;
  const androidNativeArEnabled =
    arBrowser === "android-chrome" && androidArReady;
  const showNoModelIosHandoff =
    !hasModel &&
    needsIosHandoff &&
    Boolean(iosSrc) &&
    !shouldConfirmSlowNetwork;

  const {
    bindNode: bindTelemetryNode,
    arIntent: observeArIntent,
    arOutcome: observeArOutcome,
  } = useModelTelemetry({
    enabled: analyticsEnabled,
    context: analyticsContext,
    dishSlug: dish.slug,
    categorySlug: dish.categorySlug,
    attempt: modelAttempt,
    modelSource: modelSrc,
    hasModel,
    loaded: modelLoaded,
    failure:
      initTimedOut || modelLoadTimedOut
        ? "timeout"
        : modelLoadError
          ? "load-failed"
          : null,
  });

  const markModelLoaded = useCallback(() => {
    setModelLoaded(true);
    setModelLoadError(false);
    setModelLoadTimedOut(false);
    setModelProgress(1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    void ensureModelViewerLoaded().then(
      () => {
        if (!cancelled) setMvReady(true);
      },
      () => {
        if (!cancelled) setInitTimedOut(true);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [modelAttempt]);

  const bindModelViewerRef = useCallback(
    (node: ModelViewerElement | null) => {
      listenerCleanupRef.current?.();
      listenerCleanupRef.current = null;
      loadWatchRef.current = node;
      bindTelemetryNode(node);
      setModelLoaded(false);
      setModelProgress(0);
      if (!node) return;

      const onLoad = () => markModelLoaded();
      const onError = () => {
        setModelLoadError(true);
        setModelLoadTimedOut(false);
        setModelLoaded(false);
      };
      const onProgress = (event: Event) => {
        const totalProgress =
          (event as ModelViewerProgressEvent).detail?.totalProgress ?? 0;
        setModelProgress((current) => Math.max(current, totalProgress));
      };
      const onArStatus = (event: Event) => {
        const status = (event as ModelViewerArStatusEvent).detail?.status;
        if (status === "failed") {
          observeArOutcome("failed");
          setRuntimeSignal("ar-status-failed");
          setArSessionActive(false);
          return;
        }
        if (status === "session-started" || status === "object-placed") {
          observeArOutcome(status);
          setRuntimeSignal("active");
          setArSessionActive(true);
          onArFallbackCleared?.();
          prepareModelViewerForAr(node);
          return;
        }
        if (status === "not-presenting") {
          observeArOutcome("ended");
          setArSessionActive(false);
          window.requestAnimationFrame(() => {
            arCtaButtonRef.current?.focus();
          });
        }
      };

      node.addEventListener("load", onLoad);
      node.addEventListener("error", onError);
      node.addEventListener("progress", onProgress);
      node.addEventListener("ar-status", onArStatus);

      listenerCleanupRef.current = () => {
        node.removeEventListener("load", onLoad);
        node.removeEventListener("error", onError);
        node.removeEventListener("progress", onProgress);
        node.removeEventListener("ar-status", onArStatus);
      };

      // Modèle déjà en cache : pas toujours un nouveau événement load.
      queueMicrotask(() => {
        if (node.loaded === true) onLoad();
      });
    },
    [markModelLoaded, onArFallbackCleared, bindTelemetryNode, observeArOutcome],
  );

  useEffect(
    () => () => {
      listenerCleanupRef.current?.();
      listenerCleanupRef.current = null;
    },
    [],
  );

  useEffect(() => {
    const onHashChange = () => {
      if (!isSceneViewerFallbackHash(window.location.hash)) return;
      observeArOutcome("failed");
      setRuntimeSignal("scene-viewer-unavailable");
      setArSessionActive(false);
      const { pathname, search } = window.location;
      window.history.replaceState(
        window.history.state,
        "",
        `${pathname}${search}`,
      );
    };

    window.addEventListener("hashchange", onHashChange);
    onHashChange();

    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [observeArOutcome]);

  useEffect(() => {
    if (!hasModel || mvReady) return;
    const t = window.setTimeout(
      () => setInitTimedOut(true),
      MV_INIT_TIMEOUT_MS,
    );
    return () => window.clearTimeout(t);
  }, [hasModel, mvReady, modelAttempt]);

  useEffect(() => {
    if (
      !hasModel ||
      !mvReady ||
      modelLoaded ||
      modelLoadError ||
      modelLoadTimedOut
    ) {
      return undefined;
    }
    const syncLoaded = window.setInterval(() => {
      if (loadWatchRef.current?.loaded === true) {
        markModelLoaded();
      }
    }, 250);
    const t = window.setTimeout(() => {
      setModelLoadTimedOut(true);
    }, MODEL_LOAD_TIMEOUT_MS);
    return () => {
      window.clearInterval(syncLoaded);
      window.clearTimeout(t);
    };
  }, [
    hasModel,
    mvReady,
    modelLoaded,
    modelLoadError,
    modelLoadTimedOut,
    modelAttempt,
    markModelLoaded,
  ]);

  const trackArIntent = useCallback(() => {
    prepareModelViewerForAr(loadWatchRef.current);
    try {
      observeArIntent();
    } catch {
      // Analytics must never block Safari Quick Look navigation.
    }
  }, [observeArIntent]);

  const handleModelViewerArClick = useCallback(() => {
    trackArIntent();
    setRuntimeSignal("launching");
    try {
      const activation = loadWatchRef.current?.activateAR?.();
      if (activation && typeof activation.then === "function") {
        void activation.catch(() => {
          observeArOutcome("failed");
          setRuntimeSignal("activation-rejected");
          setArSessionActive(false);
        });
      }
    } catch {
      observeArOutcome("failed");
      setRuntimeSignal("activation-rejected");
      setArSessionActive(false);
    }
  }, [trackArIntent, observeArOutcome]);

  const handleRetry = useCallback(() => {
    setInitTimedOut(false);
    setModelLoadError(false);
    setModelLoadTimedOut(false);
    setModelLoaded(false);
    setModelProgress(0);
    setRuntimeSignal("none");
    setLoaderRevealed(false);
    setHandoffDismissed(false);
    setModelAttempt((attempt) => attempt + 1);
  }, []);

  const showInitFail = !mvReady && initTimedOut;
  const showLoadFailure = showInitFail || modelLoadError || modelLoadTimedOut;
  const isLoadingModel =
    hasModel && !showLoadFailure && (!mvReady || (mvReady && !modelLoaded));
  const showLoader = isLoadingModel && loaderRevealed;
  const showArReady = modelLoaded && !showLoadFailure;
  const arExperience = resolveArExperience({
    browser: arBrowser,
    modelReady: showArReady,
    hasAndroidModel: dishHasAndroidAr,
    hasUsdz: Boolean(iosSrc),
    runtime: runtimeSignal,
    // canActivateAR is intentionally omitted: model-viewer 4.2 reports false
    // until AR init finishes, which would hide a valid Chrome Android CTA.
  });
  const canOpenDirectIosQuickLook =
    iosNativeArEnabled && Boolean(directIosQuickLookHref);
  const showIosQuickLookButton =
    showArReady &&
    canOpenDirectIosQuickLook &&
    arExperience.kind === "cta" &&
    arExperience.platform === "ios";
  const showAndroidSceneViewerButton =
    showArReady &&
    androidNativeArEnabled &&
    arExperience.kind === "cta" &&
    arExperience.platform === "android";
  const shouldReserveArActionRail =
    hasModel &&
    !showLoadFailure &&
    (showIosQuickLookButton || showAndroidSceneViewerButton);
  const visibleFallbackPhase =
    showArReady &&
    !handoffDismissed &&
    fallbackPresentation !== "external" &&
    (arExperience.kind === "handoff" ||
      arExperience.kind === "unsupported-device" ||
      arExperience.kind === "activation-failed" ||
      arExperience.kind === "asset-unavailable" ||
      arExperience.kind === "missing-usdz" ||
      (arExperience.kind === "desktop-hint" && !quietChrome))
      ? arExperience
      : null;
  const notifiedFallbackPhase =
    showArReady &&
    !handoffDismissed &&
    (arExperience.kind === "handoff" ||
      arExperience.kind === "unsupported-device" ||
      arExperience.kind === "activation-failed" ||
      arExperience.kind === "asset-unavailable" ||
      arExperience.kind === "missing-usdz")
      ? arExperience
      : null;
  const arModes = isAndroid
    ? "scene-viewer webxr quick-look"
    : "webxr scene-viewer quick-look";
  const shouldEnableModelViewerAr = androidNativeArEnabled && !runtimeArFailed;

  const notifiedFallbackReason = showNoModelIosHandoff
    ? "ios-handoff"
    : notifiedFallbackPhase
      ? arFallbackReasonForPhase(notifiedFallbackPhase)
      : null;

  useEffect(() => {
    if (notifiedFallbackReason) {
      onArFallbackNeeded?.(notifiedFallbackReason);
      return;
    }
    if (showArReady && arExperience.kind === "cta") {
      onArFallbackCleared?.();
    }
  }, [
    arExperience.kind,
    notifiedFallbackReason,
    onArFallbackCleared,
    onArFallbackNeeded,
    showArReady,
  ]);

  useEffect(() => {
    if (!isLoadingModel) return undefined;
    const t = window.setTimeout(
      () => setLoaderRevealed(true),
      LOADER_REVEAL_DELAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [isLoadingModel, modelAttempt]);

  if (shouldConfirmSlowNetwork) {
    return (
      <section
        className="overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#14100c] via-[#0f0b08] to-[#080706] shadow-inner"
        aria-labelledby={titleId}
      >
        <div
          className={`relative isolate flex ${MODEL_FRAME_CLASS} flex-col justify-end overflow-hidden px-5 py-6 text-left`}
          role="status"
          aria-live="polite"
        >
          <PremiumDishBackdrop dish={dish} />
          <div className="relative">
            <p
              id={titleId}
              className="font-display text-lg leading-tight text-cream sm:text-xl"
            >
              {copy.slowNetworkTitle}
            </p>
            {!quietChrome ? (
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#d6c7af] sm:text-sm">
                {copy.slowNetworkBody}
              </p>
            ) : null}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-champagne/45 bg-champagne px-4 text-xs font-semibold text-[#17100a] transition hover:bg-[#e3c785] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                onClick={() => setSlowNetworkConfirmed(true)}
              >
                {copy.slowNetworkCta}
              </button>
              {onReturnToDish ? (
                <button
                  type="button"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/18 bg-black/35 px-4 text-xs font-semibold text-cream transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  onClick={onReturnToDish}
                >
                  {quietChrome ? copy.close : copy.returnToDish}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!hasModel) {
    return (
      <section
        className="overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#14100c] via-[#0f0b08] to-[#080706] shadow-inner"
        aria-labelledby={titleId}
      >
        <div className="flex min-h-[200px] flex-col items-center justify-center px-5 py-10 text-center sm:min-h-[240px]">
          <div
            className="mb-5 h-20 w-20 rounded-2xl border border-dashed border-champagne/28 bg-black/40 shadow-[inset_0_0_36px_rgba(217,184,121,0.05)]"
            aria-hidden
          />
          <p
            id={titleId}
            className="max-w-md font-display text-base leading-relaxed text-[#d8caba] sm:text-lg"
          >
            {canOpenDirectIosQuickLook
              ? quietChrome
                ? copy.noModelQuiet
                : copy.noModelIos
              : showNoModelIosHandoff
                ? copy.noModelIosHandoff
                : copy.noModelSoon}
          </p>
          {canOpenDirectIosQuickLook ? (
            <IosQuickLookArLink
              href={directIosQuickLookHref}
              label={copy.quickLookCta}
              onClick={trackArIntent}
              className="relative mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-champagne/45 bg-champagne px-5 text-sm font-semibold text-[#17100a] transition hover:bg-[#e3c785] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            />
          ) : null}
          {showNoModelIosHandoff && fallbackPresentation !== "external" ? (
            <div className="mt-5 w-full max-w-md text-left">
              <ArFallbackPanel
                phase={{ kind: "handoff", recommendedBrowser: "safari" }}
                copy={fallbackPanelCopy(
                  { kind: "handoff", recommendedBrowser: "safari" },
                  copy,
                )}
                pageUrl={getCurrentPageUrl()}
                shareText={copy.shareText}
                dishName={dish.name}
                variant={fallbackPanelVariant}
              />
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section
      className="overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-b from-[#14100c] to-[#070605] p-3 shadow-[inset_0_1px_0_rgba(217,184,121,0.08)] transition-opacity duration-300 sm:p-4"
      aria-labelledby={minimalChrome ? undefined : titleId}
    >
      {!minimalChrome ? (
        <div className="mb-2 text-center sm:mb-3">
          <h3
            id={titleId}
            className="font-display text-lg text-cream sm:text-xl"
          >
            {dish.name}
          </h3>
        </div>
      ) : null}

      <div className="relative mx-auto w-full max-w-lg">
        {showLoadFailure ? (
          <PremiumFailureState
            dish={dish}
            copy={copy}
            onRetry={handleRetry}
            onReturnToDish={onReturnToDish}
            quickLookHref={
              canOpenDirectIosQuickLook ? directIosQuickLookHref : undefined
            }
            onQuickLookClick={
              canOpenDirectIosQuickLook ? trackArIntent : undefined
            }
            quietChrome={quietChrome}
          />
        ) : (
          <div className="relative">
            <div
              className={`relative flex ${MODEL_VIEWER_SHELL_CLASS} flex-col touch-none overscroll-contain [contain:layout_paint]`}
            >
              {mvReady ? (
                /* GLB en mètres réalistes ; ar-scale fixed évite l’auto-scale agressif sur Android */
                <model-viewer
                  key={`${modelSrc}-${modelAttempt}`}
                  ref={bindModelViewerRef}
                  src={viewerSrc || undefined}
                  {...(iosSrc ? { "ios-src": iosSrc } : {})}
                  alt={copy.modelAlt(dish.name)}
                  aria-describedby={quietChrome ? undefined : helpId}
                  camera-controls
                  {...(!prefersReducedMotion && !arSessionActive
                    ? { "auto-rotate": true }
                    : {})}
                  {...(shouldEnableModelViewerAr ? { ar: true } : {})}
                  ar-modes={arModes}
                  ar-placement="floor"
                  ar-scale="fixed"
                  xr-environment
                  interaction-prompt="none"
                  shadow-intensity="1"
                  exposure="1.05"
                  loading="auto"
                  reveal="auto"
                  touch-action="none"
                  camera-orbit="0deg 68deg 145%"
                  camera-target="0m 0.015m 0m"
                  field-of-view="34deg"
                  min-camera-orbit="auto auto 65%"
                  max-camera-orbit="auto auto 175%"
                  className={`mx-auto block touch-none ${MODEL_VIEWER_CANVAS_CLASS}`}
                  style={{ "--ar-button-display": "none" } as CSSProperties}
                />
              ) : (
                <div className={MODEL_VIEWER_CANVAS_CLASS} aria-hidden />
              )}
              {shouldReserveArActionRail ? (
                <div className="relative z-30 flex min-h-[76px] items-center justify-center border-t border-white/10 bg-[#080706]/64 px-4 py-4">
                  {showAndroidSceneViewerButton ? (
                    <button
                      ref={arCtaButtonRef}
                      type="button"
                      className="inline-flex min-h-11 max-w-full items-center justify-center whitespace-nowrap rounded-full border border-champagne/55 bg-champagne px-6 text-center text-sm font-semibold text-[#17100a] shadow-[0_14px_40px_rgba(0,0,0,0.34)] transition hover:bg-[#e3c785] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-[#10100e]"
                      onClick={handleModelViewerArClick}
                    >
                      {copy.quickLookCta}
                    </button>
                  ) : null}
                  {showIosQuickLookButton ? (
                    <IosQuickLookArLink
                      key={directIosQuickLookHref}
                      href={directIosQuickLookHref}
                      preload
                      preloadingLabel={copy.loadingTitle}
                      label={copy.quickLookCta}
                      onClick={trackArIntent}
                      className="relative inline-flex min-h-11 max-w-full items-center justify-center whitespace-nowrap rounded-full border border-champagne/55 bg-champagne px-6 text-center text-sm font-semibold text-[#17100a] shadow-[0_14px_40px_rgba(0,0,0,0.34)] transition hover:bg-[#e3c785] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-[#10100e]"
                    />
                  ) : null}
                </div>
              ) : null}
              {showLoader ? (
                <PremiumLoadingState
                  dish={dish}
                  copy={copy}
                  progress={modelProgress}
                />
              ) : null}
              {visibleFallbackPhase && fallbackPresentation === "inline" ? (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 p-3">
                  <div className="pointer-events-auto">
                    <ArFallbackPanel
                      phase={visibleFallbackPhase}
                      copy={fallbackPanelCopy(visibleFallbackPhase, copy)}
                      pageUrl={getCurrentPageUrl()}
                      shareText={copy.shareText}
                      dishName={dish.name}
                      variant={fallbackPanelVariant}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {visibleFallbackPhase && fallbackPresentation === "below" ? (
              <div className="mt-3">
                <ArFallbackPanel
                  phase={visibleFallbackPhase}
                  copy={fallbackPanelCopy(visibleFallbackPhase, copy)}
                  pageUrl={getCurrentPageUrl()}
                  shareText={copy.shareText}
                  dishName={dish.name}
                  variant={fallbackPanelVariant}
                />
              </div>
            ) : null}

            {!quietChrome ? (
              <div className="mt-3 space-y-1.5 px-1 text-center text-xs leading-relaxed text-[#bba88f] sm:text-sm">
                <p id={helpId}>{copy.arHelp}</p>
                {onReturnToDish ? (
                  <button
                    type="button"
                    className="mt-2 inline-flex min-h-10 items-center justify-center rounded-full border border-white/18 bg-black/35 px-4 text-xs font-semibold text-cream transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    onClick={onReturnToDish}
                  >
                    {copy.returnToDish}
                  </button>
                ) : null}
              </div>
            ) : null}
            <p className="mt-2 px-1 text-center text-[0.72rem] leading-relaxed text-[#a9977c] sm:text-xs">
              {copy.sizeDisclaimer}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
