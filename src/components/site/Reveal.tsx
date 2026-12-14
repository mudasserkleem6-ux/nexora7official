import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type Gsap = typeof import("gsap").gsap;
let gsapReady: Promise<Gsap> | undefined;

/** GSAP is fetched once, after the page is interactive, instead of shipping in the first script. */
function loadGsap() {
  gsapReady ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([core, st]) => {
    core.gsap.registerPlugin(st.ScrollTrigger);
    return core.gsap;
  });
  return gsapReady;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "p";
  /** Play on load instead of waiting for scroll; for content already on screen. Runs in CSS, so it never waits for scripts. */
  immediate?: boolean;
};

/** Sweeps its content up out of a blur, growing into place, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = "div", immediate = false }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (immediate || !el || prefersReducedMotion()) return;
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    loadGsap()
      .then((gsap) => {
        if (cancelled) return;
        tween = gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.4,
          delay,
          ease: "expo.out",
          // Inline "none" beats the hidden-state CSS; clearing the prop would bring the blur back.
          onComplete: () => {
            el.style.filter = "none";
          },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      })
      .catch(() => {
        // The motion script failed to load: show the content as it is.
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [delay, immediate]);

  if (immediate) {
    return createElement(
      as,
      { className: `reveal-now ${className ?? ""}`, style: { animationDelay: `${delay}s` } satisfies CSSProperties },
      children,
    );
  }
  return createElement(as, { ref, className: `reveal ${className ?? ""}` }, children);
}

type RevealTextProps = {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "p";
  delay?: number;
  immediate?: boolean;
};

const LINE_STAGGER = 0.16;

/** Headline whose lines swing up from behind a mask, one after another. */
export function RevealText({ lines, className, as = "h2", delay = 0, immediate = false }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (immediate || !el || prefersReducedMotion()) return;
    const spans = el.querySelectorAll<HTMLElement>(".reveal-line > span");
    let cancelled = false;
    let tween: gsap.core.Tween | undefined;
    loadGsap()
      .then((gsap) => {
        if (cancelled) return;
        tween = gsap.to(spans, {
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          delay,
          stagger: LINE_STAGGER,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      })
      .catch(() => {
        spans.forEach((span) => {
          span.style.opacity = "1";
          span.style.transform = "none";
        });
      });
    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [delay, immediate]);

  return createElement(
    as,
    { ref, className },
    lines.map((line, i) => (
      <span key={i} className={`reveal-line ${immediate ? "reveal-line-now" : "reveal-line-wait"}`}>
        <span style={immediate ? { animationDelay: `${delay + i * LINE_STAGGER}s` } : undefined}>{line}</span>
      </span>
    )),
  );
}
