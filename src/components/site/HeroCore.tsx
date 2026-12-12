import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// three.js is browser-only and heavy: load it after the page's text is on screen.
const NexoraCore = lazy(() => import("./NexoraCore"));

export function HeroCore({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <NexoraCore />
        </Suspense>
      </ClientOnly>
    </div>
  );
}
