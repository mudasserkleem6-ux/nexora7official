import type { ReactNode } from "react";
import { Reveal, RevealText } from "./Reveal";
import { container } from "./ui";

/** Opening block shared by every inner page: index label, large serif title, short lede. */
export function PageHero({
  index,
  label,
  title,
  lede,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode[];
  lede: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div aria-hidden className="nebula absolute inset-x-0 -top-40 -z-10 h-[34rem] opacity-70" />
      <div className={container}>
        <p className="label-mono flex items-center gap-4 text-muted-foreground">
          <span className="text-primary">{index}</span>
          <span aria-hidden className="h-px w-10 bg-border" />
          {label}
        </p>
        <RevealText
          as="h1"
          immediate
          lines={title}
          className="display mt-7 max-w-4xl text-[clamp(2.75rem,8vw,6rem)] text-balance"
        />
        <Reveal immediate delay={0.25}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lede}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label-mono flex items-center self-start gap-4 text-muted-foreground">
      <span className="text-primary">{index}</span>
      <span aria-hidden className="h-px w-10 bg-border" />
      {children}
    </p>
  );
}
