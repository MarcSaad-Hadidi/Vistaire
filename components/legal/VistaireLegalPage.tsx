import Link from "next/link";
import type { ReactNode } from "react";
import { CinematicPage, type CinematicChapter } from "@/components/immersive/CinematicPage.jsx";
import { CinematicFooter } from "@/components/immersive/pages/CinematicFooter";
import { PreviewNav } from "@/components/vistaire-preview/VistairePreviewChrome";
import type { Locale } from "@/lib/i18n";
import styles from "./VistaireLegalPage.module.css";

// Legal and developer pages: the site's room, nav and footer around a quiet
// reading sheet, like the editorial guides.
export function VistaireLegalPage({
  children,
  eyebrow,
  intro,
  languageHref,
  languageLabel,
  locale,
  path,
  title,
  updatedLabel
}: {
  children: ReactNode;
  eyebrow?: string;
  intro: string;
  languageHref: string;
  languageLabel: string;
  locale: Locale;
  path: string;
  title: string;
  updatedLabel: string;
}) {
  const en = locale === "en";
  const chapters: CinematicChapter[] = [
    {
      id: "legal-introduction",
      shot: "about-room",
      titleId: "legal-title",
      content: (
        <>
          <span className="eyebrow">{eyebrow ?? (en ? "Vistaire · Legal" : "Vistaire · Légal")}</span>
          <h1 id="legal-title">{title}</h1>
          <p>{intro}</p>
          <div className="cinematic-actions">
            <a className="action" href="#texte">{en ? "Read the text" : "Lire le texte"}</a>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <PreviewNav
        currentPath={path}
        languagePaths={en ? { fr: languageHref, en: path } : { fr: path, en: languageHref }}
        locale={locale}
        routeMode="production"
      />
      <CinematicPage chapters={chapters} footer={<CinematicFooter locale={locale} id="legal" />}>
        <div className={`${styles.page} cinematic-article-sheet`} data-public-vistaire>
          <article aria-labelledby="legal-title" className={styles.article} id="texte" tabIndex={-1}>
            <aside className={styles.meta}>
              <p className={styles.metaLabel}>Document</p>
              <p className={styles.metaTitle}>{title}</p>
              <p className={styles.updated}>{updatedLabel}</p>
              <Link className={styles.metaLink} href={languageHref} prefetch={false} lang={en ? "fr-CA" : "en-CA"}>
                {languageLabel === "FR" ? "Lire en français" : "Read in English"}
              </Link>
              <p className={styles.metaLabel}>{en ? "Questions" : "Une question ?"}</p>
              <a className={styles.metaLink} href="mailto:contact@vistaire.ca">contact@vistaire.ca</a>
            </aside>
            <div className={styles.content}>{children}</div>
          </article>
        </div>
      </CinematicPage>
    </>
  );
}
