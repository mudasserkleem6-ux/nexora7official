import { lazy, Suspense, useEffect, useState } from "react";

// three.js is browser-only and heavy: it is fetched only once the page's text is on screen
// and the browser is idle, so it never competes with the first paint.
const NexoraCore = lazy(() => import("./NexoraCore"));

export function HeroCore({ className }: { className?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setShow(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className={className} aria-hidden>
      {show && (
        <Suspense fallback={null}>
          <NexoraCore />
        </Suspense>
      )}
    </div>
  );
}
