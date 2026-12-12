import type { ReactNode } from "react";

/** One hand-drawn line glyph per feature, sharing a 48px grid and stroke weight. */
const glyphs: Record<string, ReactNode> = {
  "world-news": (
    <>
      <circle cx="24" cy="24" r="15" />
      <ellipse cx="24" cy="24" rx="6.5" ry="15" />
      <path d="M9 24h30M11.5 16h25M11.5 32h25" />
    </>
  ),
  "sports-news": (
    <>
      <circle cx="24" cy="24" r="15" />
      <path d="M24 16l7 5-2.7 8.2h-8.6L17 21z" />
      <path d="M24 16V9M31 21l6.5-2.5M28.3 29.2l4.2 6M19.7 29.2l-4.2 6M17 21l-6.5-2.5" />
    </>
  ),
  "weather-updates": (
    <>
      <circle cx="17" cy="17" r="5.5" />
      <path d="M17 6v2.5M6 17h2.5M9.2 9.2l1.8 1.8M24.8 9.2 23 11" />
      <path d="M17 36h17a6 6 0 0 0 .8-11.9A9 9 0 0 0 17.6 26 5.2 5.2 0 0 0 17 36z" />
      <path d="M21 40.5l-1 2.5M28 40.5l-1 2.5" />
    </>
  ),
  "ai-tools": (
    <>
      <path d="M24 7l3.6 9.8L37 20l-9.4 3.2L24 33l-3.6-9.8L11 20l9.4-3.2z" />
      <path d="M37 31l1.3 3.2L41.5 35.5 38.3 36.8 37 40l-1.3-3.2-3.2-1.3 3.2-1.3zM11 31v6M8 34h6" />
    </>
  ),
  searching: (
    <>
      <circle cx="21" cy="21" r="12" />
      <path d="M30 30l10 10" />
      <path d="M15 21a6 6 0 0 1 6-6" />
      <circle cx="21" cy="21" r="1.2" />
    </>
  ),
  platforms: (
    <>
      <rect x="6" y="10" width="27" height="18" rx="1.5" />
      <path d="M14 34h11M19.5 28v6" />
      <rect x="29" y="18" width="13" height="22" rx="2" />
      <path d="M34 36h3" />
    </>
  ),
  games: (
    <>
      <path d="M14 16h20a9 9 0 0 1 9 9v2.5a6.5 6.5 0 0 1-11.6 4L30 29H18l-1.4 2.5A6.5 6.5 0 0 1 5 27.5V25a9 9 0 0 1 9-9z" />
      <path d="M13 21v6M10 24h6" />
      <circle cx="33" cy="21.5" r="1.3" />
      <circle cx="36.5" cy="25.5" r="1.3" />
    </>
  ),
  "offline-mode": (
    <>
      <path d="M8 19a23 23 0 0 1 32 0M13.5 25a15 15 0 0 1 21 0M19 31a7.5 7.5 0 0 1 10 0" />
      <circle cx="24" cy="37" r="1.5" />
      <path d="M8 8l32 34" />
    </>
  ),
  "islam-07": (
    <>
      <path d="M31 8.5A16.5 16.5 0 1 0 40 30a13 13 0 0 1-9-21.5z" />
      <path d="M34 15l1.5 3.6 3.9.3-3 2.5 1 3.8L34 23.1l-3.4 2.1 1-3.8-3-2.5 3.9-.3z" />
    </>
  ),
  "nexus-arena": (
    <>
      <path d="M24 5l16.5 9.5v19L24 43 7.5 33.500v-19z" />
      <path d="M24 15l8 4.600v9.200L24 33.400l-8-4.600v-9.200z" />
      <path d="M24 5v10M40.500 14.500 32 19.600M7.500 14.500 16 19.600M24 33.400V43" />
    </>
  ),
};

export function FeatureGlyph({ id, className }: { id: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {glyphs[id]}
    </svg>
  );
}
