// One shared download queue for every 3D/AR file of a visit. The menu warms the
// dishes on screen straight from Cloudflare; an opened dish always goes first.

export type DishAsset = {
  /** Site route or static file. Identifies the asset and is the last resort. */
  href: string;
  /** Public Cloudflare file behind `href`, when there is one. */
  directUrl?: string;
  /** Published uncompressed size. Unknown sizes wait for the dish to open. */
  bytes?: number;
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

async function fetchBlob(url: string, warmingLimit?: number): Promise<Blob> {
  const response = await fetch(url, { priority: warmingLimit === undefined ? "high" : "low" });
  if (!response.ok) throw new Error("Dish asset download failed.");
  if (warmingLimit === undefined) return response.blob();

  // Content-Length can be Brotli-compressed. Charge decoded bytes as they arrive.
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Missing dish asset stream.");
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    warmedBytes += value.byteLength;
    if (warmedBytes > warmingLimit) {
      await reader.cancel();
      throw new Error("Dish asset warming budget exceeded.");
    }
    chunks.push(value);
  }
  return new Blob(chunks, { type: response.headers.get("content-type") ?? "" });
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
  if (!directUrl) return fetchBlob(href);
  return fetchBlob(directUrl).catch(async () => {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    return fetchBlob(href);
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
  const fits = (limit: number) => ({ href, directUrl, bytes = 0 }: DishAsset) =>
    directUrl &&
    Number.isSafeInteger(bytes) && bytes > 0 && bytes <= limit - warmedBytes &&
    !warmed.has(href) &&
    !files.has(href) &&
    (failures.get(href) ?? 0) < MAX_WARMING_FAILURES;
  const visible = visibleAssets.find(fits(WARMING_BYTES));
  const asset = visible ?? nextAssets.find(fits(LOOK_AHEAD_BYTES));
  if (!asset?.directUrl) return;

  warming = true;
  const blob = fetchBlob(asset.directUrl, visible ? WARMING_BYTES : LOOK_AHEAD_BYTES);
  (keepWarmed ? remember(asset.href, blob) : blob).then(
    () => {
      warming = false;
      warmed.add(asset.href);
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
