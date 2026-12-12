import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; phase: number; speed: number; depth: number; tint: 0 | 1 | 2 };

/** Site-wide star backdrop on a single 2D canvas: slow drift, soft twinkle, slight scroll parallax. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const tints = [
      css.getPropertyValue("--foreground").trim(),
      css.getPropertyValue("--accent").trim(),
      css.getPropertyValue("--primary").trim(),
    ];
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 768 ? 70 : 170;
      stars = Array.from({ length: count }, () => {
        const roll = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.1 + 0.25,
          a: Math.random() * 0.55 + 0.15,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.6 + 0.2,
          depth: Math.random() * 0.8 + 0.2,
          tint: roll > 0.92 ? 2 : roll > 0.82 ? 1 : 0,
        };
      });
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      const t = time / 1000;
      for (const s of stars) {
        const y = (((s.y - scroll * s.depth * 0.06) % h) + h) % h;
        const x = (s.x + t * s.depth * 1.6) % w;
        ctx!.globalAlpha = reduced ? s.a : s.a * (0.65 + 0.35 * Math.sin(t * s.speed + s.phase));
        ctx!.fillStyle = tints[s.tint] ?? "white";
        ctx!.beginPath();
        ctx!.arc(x, y, s.r, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function loop(time: number) {
      raf = requestAnimationFrame(loop);
      if (document.hidden || time - last < 33) return; // ~30fps is plenty for slow stars
      last = time;
      draw(time);
    }

    function onResize() {
      build();
      draw(performance.now());
    }

    build();
    draw(0);
    if (!reduced) raf = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
