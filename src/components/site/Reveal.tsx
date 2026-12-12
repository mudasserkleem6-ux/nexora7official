import { createElement, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "p";
  /** Play on load instead of waiting for scroll; for content already on screen. */
  immediate?: boolean;
};

/** Sweeps its content up out of a blur, growing into place, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = "div", immediate = false }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(el, {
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
      ...(immediate ? {} : { scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, immediate]);

  return createElement(as, { ref, className: `reveal ${className ?? ""}` }, children);
}

type RevealTextProps = {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "p";
  delay?: number;
  immediate?: boolean;
};

/** Headline whose lines swing up from behind a mask, one after another. */
export function RevealText({ lines, className, as = "h2", delay = 0, immediate = false }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(el.querySelectorAll(".reveal-line > span"), {
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 1.5,
      delay,
      stagger: 0.16,
      ease: "expo.out",
      ...(immediate ? {} : { scrollTrigger: { trigger: el, start: "top 92%", once: true } }),
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, immediate]);

  return createElement(
    as,
    { ref, className },
    lines.map((line, i) => (
      <span key={i} className="reveal-line">
        <span>{line}</span>
      </span>
    )),
  );
}
