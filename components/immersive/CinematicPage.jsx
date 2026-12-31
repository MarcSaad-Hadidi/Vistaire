"use client";

// One cinematic page outside the landing: the landing's Scene, chapter joins
// and assisted scroll, driven by a short list of chapters. Each chapter names
// a Scene shot (see Scene.jsx baseComposition) and carries server-rendered copy;
// the page's free-reading content (guide, FAQ, footer) follows as children.
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { resolvePublicModelUrl } from "../../lib/publicModelAssets.ts";
import { dishSceneModelUrl, presentationModelUrls, presentationOptions } from "./content.js";
import { createEntryScrollAssist } from "./EntryScrollAssist.js";
import { EARLY_SCROLL_HOLD, useDeferredScene, useScrollHold } from "./deferredScene.js";
import { useLinkIntent } from "./useLinkIntent.js";
import { pageShot } from "./PageShots.js";
import { bindJourneyViewport } from "./JourneyViewport.js";
import {
  CINEMATIC_TIMING,
  cinematicCopyWeights,
  measurePageTransitions,
  transitionAtScroll,
  transitionSceneFrame,
} from "./SceneDirector.js";
import "./styles.css";
import "./cinematic-page.css";

// The scene chunk (three.js) loads when the scene starts (useDeferredScene),
// after the page has painted.
const Scene = lazy(() => import("./Scene.jsx"));
const clamp = (value) => Math.max(0, Math.min(1, value));
const fetchHint = { as: "fetch", crossOrigin: "anonymous" };

// The object each pillar page opens on (their shots live in Scene.jsx, not PageShots).
const PILLAR_OPENINGS = { "qr-hero": "supportScale", "digital-hero": "phoneScale", "ar-hero": "dishScale", "pdf-flat": "pdfPhoneScale" };

export function CinematicPage({ chapters, scene = {}, children, footer, mainProps, locale = "fr" }) {
  preload("/immersive-assets/fonts/libertine-display.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/immersive-assets/fonts/biolinum.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  // Each page shows its own dish, stand and one restaurant's menu on every
  // phone shot (pagePhoneDemo, unlike the landing's demo picker).
  const { phoneDemo = "maison-elyse", ...objects } = scene;
  // What the opening shot shows downloads right after load, ahead of the
  // scene (see prefetch below): the reveal waits for it. Later shots load
  // after the reveal.
  const opening = pageShot(chapters[0].shot, 0, false, true)
    ?? { [PILLAR_OPENINGS[chapters[0].shot]]: 1 };
  // Chapters may own the stand's collection, the phone's restaurant or the
  // laptop's lid (pricing, demo and restaurant preview pages).
  const needsLaptop = chapters.some((chapter) => chapter.laptopLid);
  const stateRef = useRef({
    section: chapters[0].shot,
    progress: 0,
    flip: false,
    drag: 0.5,
    dish: "homard",
    pointer: { x: 0, y: 0 },
    sceneReady: false,
    ...objects,
    collection: chapters[0].scene?.collection ?? objects.collection ?? "acrylique",
    phoneDemo,
    pagePhoneDemo: phoneDemo,
    needsLaptop,
    preloadCollections: [],
  });
  const sectionRefs = useRef([]);
  const naturalRef = useRef(null);
  const mainRef = useRef(null);
  const assistRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [presentationErrors, setPresentationErrors] = useState({});
  const onSupportError = useCallback((error, id) => {
    setPresentationErrors((errors) => ({ ...errors, [id]: Boolean(error) }));
  }, []);
  const onReady = useCallback(() => {
    stateRef.current.sceneReady = true;
    setReady(true);
  }, []);
  const onError = useCallback(() => setFailed(true), []);
  // The page first paints its copy over the dimmed room still; the 3D starts
  // on the first input or a quiet spell and fades in once ready. Scrolling
  // waits for it meanwhile (released by a failure, a presentation model that
  // falls back to its photograph, or after 20 s), with a quiet cue.
  const started = useDeferredScene(() => {
    // The scene reuses these fetches (same URL and CORS mode).
    preload(resolvePublicModelUrl("immersive.restaurant.visible.textures-512"), fetchHint);
    if (opening.phoneScale > 0 || opening.pdfPhoneScale > 0) preload(resolvePublicModelUrl("immersive.phone"), fetchHint);
    if (opening.supportScale > 0)
      preload(presentationModelUrls[chapters[0].scene?.collection ?? objects.collection ?? "acrylique"], fetchHint);
    // The Draco decoder the room needs, fetched by three's FileLoader.
    for (const file of ["draco_wasm_wrapper.js", "draco_decoder.wasm"])
      preload(`/immersive-assets/draco/${file}`, fetchHint);
    // The opening dish's file depends on the viewport.
    if (opening.dishScale > 0) preload(dishSceneModelUrl(objects.dish ?? "homard", innerWidth < 768), fetchHint);
  });
  const presentationFailed = Object.values(presentationErrors).some(Boolean);
  const sceneLoading = useScrollHold(!ready && !failed && !presentationFailed);
  // A click to another page shows the loading screen at once (the next page
  // keeps its still until its own room is ready); 8 s releases a navigation
  // that never came.
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  useLinkIntent(leave, ready);
  const loading = leaving;
  useEffect(() => {
    if (!leaving) return;
    const release = setTimeout(() => setLeaving(false), 8000);
    return () => clearTimeout(release);
  }, [leaving]);
  useEffect(() => {
    if (!loading) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    // Keyboard focus stays out of the held page too (set here, not in the
    // server HTML, so crawlers and no-JS readers get a live page).
    const main = mainRef.current;
    if (main) main.inert = true;
    return () => {
      root.style.overflow = overflow;
      if (main) main.inert = false;
    };
  }, [loading]);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const release = bindJourneyViewport();
    return () => { release(); root.style.scrollBehavior = previous; };
  }, []);

  useEffect(() => {
    const state = stateRef.current;
    const base = { collection: objects.collection ?? "acrylique", phoneDemo: state.pagePhoneDemo, laptop: state.needsLaptop };
    let measurements = [];
    let transitions = [];
    let frames = {};
    let stageHeight = innerHeight;
    let naturalTop = Infinity;
    let guideStop = null;
    let frame = 0;
    let stopped = false;
    const written = new WeakMap();
    const write = (element, name, value) => {
      const previous = written.get(element) ?? {};
      if (previous[name] === value) return;
      previous[name] = value;
      written.set(element, previous);
      element.style.setProperty(name, value);
    };
    const measure = () => {
      const first = sectionRefs.current[0];
      if (!first) return;
      const frozenVh = Number.parseFloat(document.documentElement.style.getPropertyValue("--vistaire-journey-vh"));
      stageHeight = frozenVh > 0 ? frozenVh * 100
        : Number.parseFloat(getComputedStyle(first.firstElementChild).height) || innerHeight;
      measurements = chapters.map((chapter, index) => {
        const el = sectionRefs.current[index];
        const stage = el.firstElementChild;
        const bounds = el.getBoundingClientRect();
        const stageBounds = stage.getBoundingClientRect();
        const focus = el.querySelector(".scene-focus")?.getBoundingClientRect();
        return {
          id: chapter.shot,
          el,
          top: bounds.top + scrollY,
          travel: Math.max(1, bounds.height - stageHeight),
          sceneFrame: focus
            ? {
                x: (focus.left + focus.width / 2) / innerWidth,
                y: (focus.top - stageBounds.top + focus.height / 2) / stageHeight,
                width: focus.width / innerWidth,
                height: focus.height / stageHeight,
              }
            : null,
        };
      });
      frames = Object.fromEntries(measurements.map((m) => [m.id, m.sceneFrame]));
      transitions = measurePageTransitions(measurements, stageHeight);
      naturalTop = naturalRef.current ? naturalRef.current.getBoundingClientRect().top + scrollY : Infinity;
      // The guide's head arrives just below the fixed navigation bar.
      // The first rendered block (a page's JSON-LD script has no box).
      const guide = naturalRef.current?.querySelector(":scope > :not(script)")?.getBoundingClientRect();
      guideStop = guide ? guide.top + scrollY - 104 : null;
    };
    const update = (now) => {
      frame = 0;
      if (stopped || !measurements.length) return;
      const y = scrollY;
      let current = measurements[0];
      for (const m of measurements) {
        if (y >= m.top - 1) current = m;
        else break;
      }
      const transition = transitionAtScroll(transitions, y);
      // Chapter-owned objects change halfway through a join, while hidden.
      const ownerId = transition ? (transition.progress < 0.5 ? transition.from : transition.to) : current.id;
      const ownerIndex = Math.max(0, measurements.findIndex((m) => m.id === ownerId));
      const owner = chapters[ownerIndex];
      const ownerProgress = clamp((y - measurements[ownerIndex].top) / measurements[ownerIndex].travel);
      const lid = owner.laptopLid ?? [1, 1];
      measurements.forEach((m, index) => {
        const weights = (window) => window
          ? cinematicCopyWeights((y - window.start) / (window.end - window.start))
          : { incoming: 1, outgoing: 1 };
        const entrance = index === 0 ? 1 : weights(transitions.find((t) => t.to.id === m.id)).incoming;
        const alpha = entrance * weights(transitions.find((t) => t.from.id === m.id)).outgoing;
        write(m.el, "--copy-opacity", String(alpha));
        write(m.el, "--copy-shift", `${(1 - entrance) * 24}px`);
        // Pin only visible copy natively, as on the landing. The last chapter
        // stays sticky so the free-reading content scrolls in after it.
        write(m.el.firstElementChild, "position", alpha > 0 && index < measurements.length - 1 ? "fixed" : "sticky");
        if (m.el.inert !== alpha < 0.5) m.el.inert = alpha < 0.5;
      });
      Object.assign(state, {
        section: current.id,
        progress: clamp((y - current.top) / current.travel),
        transition,
        sceneFrames: frames,
        sceneFrame: transition ? transitionSceneFrame(transition, frames) : current.sceneFrame,
        scrollDistance: Math.max(0, (y - measurements[0].top) / stageHeight),
        pageScrollY: y,
        // Free reading covers the room: freeze the last pose behind it.
        sceneOccluded: y >= naturalTop,
        chapterProgress: {},
        collection: owner.scene?.collection ?? base.collection,
        preloadCollections: ownerProgress > 0.45
          ? [chapters[ownerIndex + 1]?.scene?.collection].filter(Boolean) : [],
        pagePhoneDemo: owner.scene?.phoneDemo ?? base.phoneDemo,
        laptopLid: base.laptop ? lid[0] + (lid[1] - lid[0]) * ownerProgress : undefined,
      });
      if (state.renderSceneFrame && Number.isFinite(now)) state.renderSceneFrame(now);
      else state.invalidateScene?.();
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const relayout = () => {
      const prior = measurements.map(({ top, travel }) => ({ top, travel }));
      const priorStage = stageHeight;
      const priorGuide = guideStop;
      measure();
      const moved = Math.abs(stageHeight - priorStage) > 0.5 ||
        measurements.length !== prior.length ||
        measurements.some((m, i) => !prior[i] || Math.abs(m.top - prior[i].top) > 0.5 || Math.abs(m.travel - prior[i].travel) > 0.5) ||
        Math.abs(guideStop - priorGuide) > 0.5;
      if (moved) assist.cancel("layout-geometry-changed");
      assist.syncTouchLock();
      queue();
    };
    measure();
    update();
    const assist = createEntryScrollAssist({
      getGeometry: () => {
        return {
          opening: measurements.length ? { top: measurements[0].top, motionTravel: 0, stageHeight } : null,
          transitions,
          naturalFrom: guideStop,
        };
      },
      isBlocked: () => stopped || !state.sceneReady,
      // Content pages join short scenes: every trip uses the fast landing pace.
      fastTrips: true,
    });
    assistRef.current = assist;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => { state.reducedMotion = reduced.matches; };
    motion();
    reduced.addEventListener("change", motion);
    addEventListener("scroll", queue, { passive: true });
    const observer = new ResizeObserver(relayout);
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    if (naturalRef.current) observer.observe(naturalRef.current);
    document.fonts?.ready.then(() => { if (!stopped) relayout(); });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      assistRef.current = null;
      assist.dispose();
      observer.disconnect();
      removeEventListener("scroll", queue);
      reduced.removeEventListener("change", motion);
    };
  }, [chapters, objects.collection]);

  useEffect(() => {
    // Without the loading hold, native panning owns touch until the scene can.
    assistRef.current?.setTouchSuppressed(!ready && !sceneLoading);
  }, [chapters, objects.collection, ready, sceneLoading]);

  return (
    <div data-immersive-vistaire className={`cinematic-page${ready ? " is-ready" : ""}`}>
      <script dangerouslySetInnerHTML={{ __html: EARLY_SCROLL_HOLD }} />
      <div className="world" aria-hidden="true">
        <Suspense fallback={null}>
          {!failed && started && <Scene stateRef={stateRef} onReady={onReady} onError={onError} onSupportError={onSupportError} />}
        </Suspense>
      </div>
      <noscript><style>{".cinematic-preloader{display:none}"}</style></noscript>
      {sceneLoading && started && !leaving && (
        <div className="poster-cue cinematic-cue" role="status">
          <div className="loading-line" />
          <span lang="fr">Préparons votre table.</span>
          <span lang="en">Preparing your table.</span>
        </div>
      )}
      {loading && (
        <div className="preloader cinematic-preloader" role="status">
          <div className="loading-word">Vistaire</div>
          <div className="loading-line" />
          <span lang="fr">Préparons votre table.</span>
          <span lang="en">Preparing your table.</span>
        </div>
      )}
      <main ref={mainRef} className="cinematic-main" {...mainProps}>
        {chapters.map((chapter, index) => {
          const presentation = presentationOptions.find((item) => item.id === (chapter.scene?.collection ?? objects.collection));
          const fallback = presentation && (failed || presentationErrors[presentation.id]) &&
            (pageShot(chapter.shot, 0.5, false, true)?.supportScale > 0 || PILLAR_OPENINGS[chapter.shot] === "supportScale");
          return (
          <section
            key={chapter.shot}
            id={chapter.id}
            ref={(el) => { sectionRefs.current[index] = el; }}
            className={`chapter cinematic-chapter align-${chapter.align ?? "left"}`}
            // The last chapter ends half a screen after its stop: no empty run
            // before the guide (one gesture reaches it).
            style={{ "--chapter-height": index === chapters.length - 1
              ? (1 + CINEMATIC_TIMING.edgeScreens + 0.5) * 100
              : CINEMATIC_TIMING.chapterHeightVh }}
            aria-labelledby={chapter.titleId}
          >
            <div className="stage">
              <div className="cinematic-copy">{chapter.content}</div>
              <div className="scene-focus" aria-hidden={fallback ? undefined : true}>
                {fallback && (
                  <figure className="presentation-fallback" role="status">
                    <img src={presentation.image} width="1536" height="1024" alt={locale === "en" ? `${presentation.name} presentation` : `Présentation ${presentation.name}`} />
                    <figcaption>{locale === "en" ? "3D preview unavailable. Photograph shown." : "Aperçu 3D indisponible. Photographie présentée."}</figcaption>
                  </figure>
                )}
              </div>
            </div>
          </section>
          );
        })}
        <div ref={naturalRef} className="cinematic-natural">{children}</div>
      </main>
      {footer}
    </div>
  );
}
