/** Shared class recipes so every button and container reads the same across pages. */
export const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12";

const btnBase =
  "group/btn inline-flex h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-medium tracking-tight transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98] disabled:pointer-events-none aria-disabled:pointer-events-none";

export const btnPrimary = `${btnBase} bg-foreground text-background hover:bg-primary`;
export const btnGhost = `${btnBase} border border-input text-foreground hover:border-foreground`;
export const btnDisabled = `${btnBase} border border-dashed border-input text-muted-foreground cursor-not-allowed`;

export const sectionY = "py-20 sm:py-28 lg:py-36";
