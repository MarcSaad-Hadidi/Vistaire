// One shared download queue for every 3D/AR file of a visit. The menu warms the
// dishes on screen straight from Cloudflare; an opened dish always goes first.

export type DishAsset = {
  /** Site route or static file. Identifies the asset and is the last resort. */
  href: string;
  /** Public Cloudflare file behind `href`, when there is one. */
  directUrl?: string;
};

const RETRY_DELAY_MS = 600;
const MAX_KEPT_FILES = 30;
const MAX_WARMING_FAILURES = 3;
// Counted after decompression, so the network cost is lower.
const LOOK_AHEAD_BYTES = 25_000_000;
const WARMING_BYTES = 60_000_000;

const files = new Map<string, Promise<Blob>>();
const warmed = new Set<string>();
const failures = new Map<string, number>();
let visibleAssets: DishAsset[] = [];
let nextAssets: DishAsset[] = [];
let keepWarmed = true;
let warmedBytes = 0;
let warming = false;
let openedDownloads = 0;

async function fetchBlob(url: string, priority: "high" | "low"): Promise<Blob> {
  const response = await fetch(url, { priority });
  if (!response.ok) throw new Error("Dish asset download failed.");
  return response.blob();
}

function remember(href: string, blob: Promise<Blob>): Promise<Blob> {
  files.delete(href);
  files.set(href, blob);
  blob.catch(() => {
    if (files.get(href) === blob) files.delete(href);
  });
  // The browser cache still holds an evicted file, only its memory is freed.
  while (files.size > MAX_KEPT_FILES) files.delete(files.keys().next().value!);
  return blob;
}

function downloadOpened({ href, directUrl }: DishAsset): Promise<Blob> {
  if (!directUrl) return fetchBlob(href, "high");
  return fetchBlob(directUrl, "high").catch(async () => {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    return fetchBlob(href, "high");
  });
}

/** The file when it is already downloaded or on its way. */
export function peekDishAsset(href: string): Promise<Blob> | undefined {
  return files.get(href);
}

/** Downloads a file for a dish the client opened, ahead of any warming. */
export function loadDishAsset(asset: DishAsset): Promise<Blob> {
  const known = files.get(asset.href);
  const blob = remember(
    asset.href,
    known ? known.catch(() => downloadOpened(asset)) : downloadOpened(asset),
  );
  openedDownloads += 1;
  const done = () => {
    openedDownloads -= 1;
    warmNext();
  };
  blob.then(done, done);
  return blob;
}

function warmNext() {
  if (warming || openedDownloads > 0) return;
  const isMissing = ({ href, directUrl }: DishAsset) =>
    directUrl &&
    !warmed.has(href) &&
    !files.has(href) &&
    (failures.get(href) ?? 0) < MAX_WARMING_FAILURES;
  const asset =
    (warmedBytes < WARMING_BYTES
      ? visibleAssets.find(isMissing)
      : undefined) ??
    (warmedBytes < LOOK_AHEAD_BYTES ? nextAssets.find(isMissing) : undefined);
  if (!asset?.directUrl) return;

  warming = true;
  const blob = fetchBlob(asset.directUrl, "low");
  (keepWarmed ? remember(asset.href, blob) : blob).then(
    ({ size }) => {
      warming = false;
      warmed.add(asset.href);
      warmedBytes += size;
      warmNext();
    },
    () => {
      // Probably offline: the next scroll tries again.
      warming = false;
      failures.set(asset.href, (failures.get(asset.href) ?? 0) + 1);
    },
  );
}

/**
 * Sets which files to warm, most useful first. Replaces the previous list and
 * never uses the site route, so browsing a menu costs no server function.
 * Without `keep`, files only stay in the browser cache.
 */
export function warmDishAssets(
  visible: DishAsset[],
  next: DishAsset[],
  keep = true,
) {
  keepWarmed = keep;
  visibleAssets = visible;
  nextAssets = next;
  warmNext();
}
