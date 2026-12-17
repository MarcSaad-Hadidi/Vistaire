"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { createPortal } from "react-dom";
import {
  getGoogleReviewCta,
  normalizeGoogleReviewConfig,
  type PublicMenu
} from "@/lib/menu/publicMenuCore";
import { normalizePublicMenuLocale } from "@/lib/menu/publicMenuSettings";
import { resolveTrouvableCopy } from "./trouvableMenuControls";
import { trackGoogleReviewClick } from "./googleReviewTracking";
import styles from "./GoogleReviewButton.module.css";

type ReviewMenu = Pick<
  PublicMenu,
  | "googleReview"
  | "localizedUiCopy"
  | "menuId"
  | "name"
  | "restaurantId"
  | "source"
> &
  Partial<Pick<PublicMenu, "dishes">>;

type Variant = "bar" | "dish" | "custom";

const EXTRA_COPY = {
  fr: {
    bar: "Avis Google",
    dishTitles: [
      "{dish} en quelques mots ?",
      "Un coup de cœur, une surprise, une remarque ?",
      "Cette première bouchée, on veut la connaître",
      "Ce plat mérite ses étoiles ?",
      "{dish} : votre verdict ?",
      "Aidez les prochains gourmands à choisir",
      "Votre palais a le dernier mot",
      "Et si votre avis guidait la prochaine table ?",
    ],
    dishTexts: [
      "Laissez un mot sur Google",
      "Votre avis Google en quelques secondes",
      "Partagez votre impression sur Google",
      "Donnez votre note sur Google",
    ],
    close: "Fermer",
    demoTitle: "Aperçu de démo",
    demoText:
      "Dans votre menu, ce bouton ouvre directement la page d'avis Google de votre restaurant.",
  },
  en: {
    bar: "Google review",
    dishTitles: [
      "Describe {dish} in a few words",
      "A favourite, a surprise, a thought?",
      "How was that first bite?",
      "Does this dish earn its stars?",
      "{dish}: your verdict?",
      "Help the next guests choose",
      "Your palate gets the last word",
      "Could your review guide the next table?",
    ],
    dishTexts: [
      "Leave a note on Google",
      "Your Google review in seconds",
      "Share your impression on Google",
      "Give your rating on Google",
    ],
    close: "Close",
    demoTitle: "Demo preview",
    demoText:
      "In your menu, this button opens your restaurant's Google review page directly.",
  },
  es: {
    bar: "Reseña Google",
    dishTitles: [
      "Describe {dish} en pocas palabras",
      "¿Un favorito, una sorpresa, un comentario?",
      "¿Qué tal ese primer bocado?",
      "¿Merece este plato sus estrellas?",
      "{dish}: ¿tu veredicto?",
      "Ayuda a los próximos comensales a elegir",
      "Tu paladar tiene la última palabra",
      "¿Y si tu opinión guiara a la próxima mesa?",
    ],
    dishTexts: [
      "Deja unas palabras en Google",
      "Tu reseña en Google en segundos",
      "Comparte tu impresión en Google",
      "Da tu puntuación en Google",
    ],
    close: "Cerrar",
    demoTitle: "Vista previa de demo",
    demoText:
      "En tu menú, este botón abre directamente la página de reseñas de Google de tu restaurante.",
  },
  it: {
    bar: "Recensione Google",
    dishTitles: [
      "Descrivi {dish} in poche parole",
      "Un preferito, una sorpresa, un pensiero?",
      "Com'era il primo assaggio?",
      "Questo piatto merita le sue stelle?",
      "{dish}: il tuo verdetto?",
      "Aiuta i prossimi ospiti a scegliere",
      "L'ultima parola spetta al tuo palato",
      "E se la tua opinione guidasse il prossimo tavolo?",
    ],
    dishTexts: [
      "Lascia due parole su Google",
      "La tua recensione Google in pochi secondi",
      "Condividi la tua impressione su Google",
      "Dai il tuo voto su Google",
    ],
    close: "Chiudi",
    demoTitle: "Anteprima demo",
    demoText:
      "Nel tuo menu, questo pulsante apre direttamente la pagina recensioni Google del tuo ristorante.",
  },
  de: {
    bar: "Google-Bewertung",
    dishTitles: [
      "Beschreiben Sie {dish} in wenigen Worten",
      "Ein Favorit, eine Überraschung, ein Gedanke?",
      "Wie war der erste Bissen?",
      "Verdient dieses Gericht seine Sterne?",
      "{dish}: Ihr Urteil?",
      "Helfen Sie den nächsten Gästen bei der Wahl",
      "Ihr Gaumen hat das letzte Wort",
      "Und wenn Ihre Meinung den nächsten Tisch leitet?",
    ],
    dishTexts: [
      "Ein paar Worte auf Google",
      "Ihre Bewertung auf Google in Sekunden",
      "Teilen Sie Ihren Eindruck auf Google",
      "Vergeben Sie Ihre Note auf Google",
    ],
    close: "Schließen",
    demoTitle: "Demo-Vorschau",
    demoText:
      "In Ihrem Menü öffnet diese Schaltfläche direkt die Google-Bewertungsseite Ihres Restaurants.",
  },
  el: {
    bar: "Αξιολόγηση Google",
    dishTitles: [
      "Περιγράψτε {dish} με λίγες λέξεις",
      "Αγαπημένο, έκπληξη ή μια σκέψη;",
      "Πώς ήταν η πρώτη μπουκιά;",
      "Αξίζει αυτό το πιάτο τα αστέρια του;",
      "{dish}: η ετυμηγορία σας;",
      "Βοηθήστε τους επόμενους να διαλέξουν",
      "Ο ουρανίσκος σας έχει τον τελευταίο λόγο",
      "Κι αν η γνώμη σας οδηγούσε το επόμενο τραπέζι;",
    ],
    dishTexts: [
      "Αφήστε λίγα λόγια στο Google",
      "Η αξιολόγησή σας στο Google σε δευτερόλεπτα",
      "Μοιραστείτε την εντύπωσή σας στο Google",
      "Βαθμολογήστε στο Google",
    ],
    close: "Κλείσιμο",
    demoTitle: "Προεπισκόπηση demo",
    demoText:
      "Στο μενού σας, αυτό το κουμπί ανοίγει απευθείας τη σελίδα αξιολογήσεων Google του εστιατορίου σας.",
  },
  ar: {
    bar: "تقييم Google",
    dishTitles: [
      "صِف {dish} بكلمات قليلة",
      "طبق مفضل، مفاجأة، أم ملاحظة؟",
      "كيف كانت اللقمة الأولى؟",
      "هل يستحق هذا الطبق نجومه؟",
      "{dish}: ما حكمك؟",
      "ساعد الضيوف القادمين على الاختيار",
      "لذوقك الكلمة الأخيرة",
      "ماذا لو أرشد رأيك الطاولة التالية؟",
    ],
    dishTexts: [
      "اترك كلمة على Google",
      "تقييمك على Google في ثوانٍ",
      "شارك انطباعك على Google",
      "ضع تقييمك على Google",
    ],
    close: "إغلاق",
    demoTitle: "معاينة تجريبية",
    demoText: "في قائمتك، يفتح هذا الزر صفحة تقييمات Google لمطعمك مباشرة.",
  },
} as const;

const PROMPTED_KEY = "vistaire:google-review:prompted";
const START_KEY = "vistaire:google-review:start";
const DISHES_KEY = "vistaire:google-review:dishes";
const PROMPT_AFTER_MS = 10 * 60 * 1000;
const PROMPT_AFTER_DISHES = 5;
const PROMPT_VISIBLE_MS = 15_000;

// sessionStorage can throw (private mode, blocked storage); the reminder is optional, so fail closed.
function readSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

// The dialog is portaled to <body> (menu pages may be 3D-transformed), so it copies the host
// menu's tokens from the trigger, which inherits them.
function hostTheme(trigger: HTMLElement | null): CSSProperties {
  if (!trigger) return {};
  const computed = window.getComputedStyle(trigger);
  const pick = (...names: string[]) =>
    names.map((name) => computed.getPropertyValue(name).trim()).find(Boolean);
  const light =
    trigger.closest("[data-user-theme]")?.getAttribute("data-user-theme") ===
    "light";
  return {
    "--gr-accent": pick(
      "--elyse-gold",
      "--sn-bronze",
      "--trouvable-gold",
      "--menu-accent",
    ),
    "--gr-bg": light
      ? pick("--trouvable-light-bg")
      : pick("--elyse-bg", "--sn-paper", "--trouvable-dark-bg", "--menu-bg"),
    // The trigger's own text colour is always readable on its host surface.
    "--gr-text": computed.color,
    fontFamily: computed.fontFamily,
  } as CSSProperties;
}

function Stars() {
  return (
    <span className={styles.stars} aria-hidden="true">
      ★★★★★
    </span>
  );
}

function GoogleMark() {
  return (
    <svg
      className={styles.googleMark}
      viewBox="0 0 18 18"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.7H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.96 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3 2.33C4.67 5.16 6.66 3.58 9 3.58z"
      />
    </svg>
  );
}

/**
 * Google review entry point. Links straight to the restaurant's Google review form when one is
 * configured; demo menus without a link open a short explanation instead; real menus without a
 * link render nothing. `prompt` adds the one-time reminder (once per visit, after 10 min or 5 different dishes).
 */
export function GoogleReviewButton({
  children,
  className,
  demo = false,
  dishName = "",
  dishSlug,
  locale = "fr",
  menu,
  prompt = false,
  variant,
}: {
  children?: ReactNode;
  className?: string;
  /** Showcase renderer (e.g. Sauge Noire): explain the button when no Google link is set. */
  demo?: boolean;
  /** Dish shown in the detail card title, so each dish gets its own message. */
  dishName?: string;
  dishSlug?: string;
  locale?: string;
  menu: ReviewMenu;
  prompt?: boolean;
  variant: Variant;
}) {
  const [dialog, setDialogState] = useState<"prompt" | "demo" | null>(null);
  const [theme, setTheme] = useState<CSSProperties>({});
  const triggerRef = useRef<HTMLElement | null>(null);
  const setDialog = (next: "prompt" | "demo" | null) => {
    if (next) setTheme(hostTheme(triggerRef.current));
    setDialogState(next);
  };
  const titleId = useId();
  const resolvedLocale = normalizePublicMenuLocale(locale);
  const language = resolvedLocale.split("-")[0] as keyof typeof EXTRA_COPY;
  const extra = EXTRA_COPY[language] ?? EXTRA_COPY.en;
  const copy = resolveTrouvableCopy(resolvedLocale, menu.localizedUiCopy).copy
    .googleReview;
  const review = normalizeGoogleReviewConfig(menu.googleReview);
  const cta = getGoogleReviewCta(review);
  // Demo menus (local fixtures, or a "presentation only" Google config on vistaire.ca) explain
  // the button instead of linking; real menus without a link show nothing.
  const visible =
    Boolean(cta) ||
    demo ||
    menu.source === "demo" ||
    (review.enabled && review.presentationOnly === true);

  useEffect(() => {
    if (!visible || variant !== "dish" || !dishSlug) return;
    // Distinct dishes, so re-renders and going back to the same dish do not count twice.
    const seen = new Set(readSession(DISHES_KEY)?.split("|").filter(Boolean));
    seen.add(dishSlug);
    writeSession(DISHES_KEY, [...seen].join("|"));
  }, [visible, variant, dishSlug]);

  useEffect(() => {
    if (!visible || !prompt) return;
    if (!readSession(START_KEY)) writeSession(START_KEY, String(Date.now()));
    const check = () => {
      if (readSession(PROMPTED_KEY)) return;
      const elapsed = Date.now() - Number(readSession(START_KEY) ?? Date.now());
      const dishes = readSession(DISHES_KEY)?.split("|").filter(Boolean).length ?? 0;
      if (elapsed < PROMPT_AFTER_MS && dishes < PROMPT_AFTER_DISHES) return;
      writeSession(PROMPTED_KEY, "1");
      setTheme(hostTheme(triggerRef.current));
      setDialogState("prompt");
    };
    check();
    const timer = window.setInterval(check, 5_000);
    return () => window.clearInterval(timer);
  }, [visible, prompt]);

  useEffect(() => {
    if (dialog !== "prompt") return;
    const timer = window.setTimeout(
      () => setDialogState(null),
      PROMPT_VISIBLE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [dialog]);

  if (!visible) return null;

  // Each dish gets its own title and subtitle pairing: consecutive dishes never share a title,
  // and pairings only repeat after titles × subtitles dishes.
  const dishPosition = Math.max(
    0,
    menu.dishes?.findIndex((dish) => dish.slug === dishSlug) ?? 0,
  );
  const dishTitleIndex = dishPosition % extra.dishTitles.length;
  const dishTextIndex =
    Math.floor(dishPosition / extra.dishTitles.length) % extra.dishTexts.length;

  const label =
    children ??
    (variant === "bar" ? (
      <>
        <GoogleMark />
        <span>{extra.bar}</span>
      </>
    ) : variant === "dish" ? (
      <>
        <span className={styles.dishIcon}>
          <GoogleMark />
        </span>
        <span className={styles.dishCopy}>
          <strong>{extra.dishTitles[dishTitleIndex].replace("{dish}", dishName)}</strong>
          <small>{extra.dishTexts[dishTextIndex]}</small>
        </span>
        <ArrowUpRight aria-hidden="true" className={styles.dishArrow} size={20} strokeWidth={2.2} />
      </>
    ) : (
      <>
        <GoogleMark />
        <span>{copy.action}</span>
      </>
    ));
  const classes = [variant === "custom" ? "" : styles[variant], className]
    .filter(Boolean)
    .join(" ");
  const showDemoCopy = dialog === "demo" || !cta;

  function openGoogle() {
    trackGoogleReviewClick({
      dishSlug,
      menuId: menu.menuId,
      restaurantId: menu.restaurantId,
      source: menu.source,
    });
    setDialog(null);
  }

  return (
    <>
      {cta ? (
        <a
          ref={(node) => {
            triggerRef.current = node;
          }}
          className={classes}
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          data-google-review-entry={variant}
          onClick={openGoogle}
        >
          {label}
          <span className={styles.srOnly}>{copy.opensInNewTab}</span>
        </a>
      ) : (
        <button
          ref={(node) => {
            triggerRef.current = node;
          }}
          type="button"
          className={classes}
          data-google-review-demo="true"
          data-google-review-entry={variant}
          aria-haspopup="dialog"
          onClick={() => setDialog("demo")}
        >
          {label}
        </button>
      )}
      {dialog
        ? createPortal(
            <div
              className={styles.dialog}
              style={theme}
              role="dialog"
              aria-modal="false"
              aria-labelledby={titleId}
              data-google-review-dialog={dialog}
              data-no-dish-swipe="true"
            >
              <button
                type="button"
                className={styles.close}
                aria-label={extra.close}
                onClick={() => setDialog(null)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3 3l10 10M13 3 3 13" />
                </svg>
              </button>
              <p className={styles.dialogEyebrow}>
                <GoogleMark />
                <Stars />
              </p>
              <h2 id={titleId} className={styles.dialogTitle}>
                {showDemoCopy ? extra.demoTitle : copy.title}
              </h2>
              <p className={styles.dialogText}>
                {showDemoCopy ? extra.demoText : copy.text}
              </p>
              {cta ? (
                <a
                  className={styles.dialogAction}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-google-review-entry={variant}
                  onClick={openGoogle}
                >
                  <GoogleMark />
                  <span>{copy.action}</span>
                  <span className={styles.srOnly}>{copy.opensInNewTab}</span>
                </a>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
