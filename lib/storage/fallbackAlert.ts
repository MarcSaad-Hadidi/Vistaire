import { Resend } from "resend";

import { CONTACT_EMAIL } from "../contactEmails.ts";

export type StorageFallbackEvent = {
  bucket: string;
  storagePath: string;
  reason: "missing" | "unavailable";
  /** True when the Supabase copy was served in place of the R2 object. */
  served: boolean;
};

/** Logs every fallback and emails the owner, at most once per bucket, reason and hour. */
export async function alertStorageFallback(
  event: StorageFallbackEvent,
  now = Date.now()
): Promise<void> {
  console.error("R2 storage fallback", event);
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (process.env.VERCEL_ENV !== "production" || !apiKey) return;

  const cause = event.reason === "missing"
    ? "Le fichier est introuvable dans Cloudflare R2."
    : "Cloudflare R2 ne répond pas correctement.";
  const effect = event.served
    ? "La copie Supabase a pris le relais : le client voit bien le fichier."
    : "Supabase n'a pas pu prendre le relais : le client ne voit pas le fichier.";
  try {
    // Resend drops repeats of the same key, across every server instance.
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: `Vistaire <${CONTACT_EMAIL}>`,
        to: CONTACT_EMAIL,
        subject: event.served
          ? "Alerte Vistaire : Supabase remplace Cloudflare"
          : "Alerte Vistaire : fichier indisponible",
        text: [
          cause,
          effect,
          "",
          `Fichier : ${event.bucket}/${event.storagePath}`,
          `Heure : ${new Date(now).toISOString()}`,
          "",
          "Une seule alerte par heure pour un même problème. D'autres fichiers peuvent être touchés : les journaux Vercel les listent tous (« R2 storage fallback »)."
        ].join("\n")
      },
      {
        idempotencyKey: `storage-fallback/${event.bucket}/${event.reason}/${Math.floor(now / 3_600_000)}`
      }
    );
    if (error && error.name !== "invalid_idempotent_request") throw error;
  } catch (error) {
    console.error("Storage fallback alert not sent", {
      name: (error as { name?: unknown } | null)?.name
    });
  }
}
