import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FeatureGlyph } from "@/components/site/FeatureGlyph";
import { HeroCore } from "@/components/site/HeroCore";
import { SectionLabel } from "@/components/site/PageHero";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { btnGhost, btnPrimary, container, sectionY } from "@/components/site/ui";
import { announcements, brand, features, formatDate, overview, pcDownload, team, vision } from "@/content/site";
import { seo } from "@/lib/seo";
import shareImage from "@/assets/share-home.jpg.asset.json";

// The share image is a 1200x630 capture of this page's own opening screen.
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "NEXORA7 Official — Digital Platform by The Nexorians",
      "The official NEXORA7 digital platform by The Nexorians: search, news, sports, weather, AI tools and games in one place. v7.0 launches 1 January 2027.",
      { path: shareImage.url, alt: "The NEXORA7 3D core above the NEXORA7 name, with the tagline Next Level Aura" },
    ),
  component: Index,
});

const selected = ["ai-tools", "world-news", "islam-07", "nexus-arena"];

function Index() {
  const latest = announcements[0];
  const picks = features.filter((f) => selected.includes(f.id));

  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
        <div aria-hidden className="nebula absolute inset-0 -z-10" />
        <HeroCore className="absolute inset-x-0 top-[8svh] -z-10 h-[44svh] sm:top-[6svh] sm:h-[68svh]" />

        <div className={`${container} mt-auto pb-8 pt-[46svh] sm:pb-14 sm:pt-[58svh]`}>
          <p className="label-mono text-muted-foreground">
            <span className="text-primary">{brand.tagline}</span> · {brand.team}
          </p>
          <RevealText
            as="h1"
            immediate
            delay={0.9}
            lines={["NEXORA7"]}
            className="display mt-3 text-[clamp(4.5rem,17vw,15rem)] leading-[0.82]"
          />
          <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <Reveal immediate delay={1.2}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Why switch between twenty apps when everything you need can live in one beautiful place? Search, news,
                sports, weather, AI tools, platforms and games, flowing together.
              </p>
            </Reveal>
            <Reveal immediate delay={1.35} className="flex flex-col gap-3 sm:flex-row">
              <a href="#introduction" className={btnPrimary}>
                Explore NEXORA7
                <ArrowDown className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
              </a>
              <Link to="/downloads" className={btnGhost}>
                Download
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="introduction" className={`${sectionY} scroll-mt-16`}>
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
          <SectionLabel index="01">Introduction</SectionLabel>
          <div>
            <RevealText
              lines={["Your all-in-one", "digital command center."]}
              className="display text-[clamp(2.25rem,5.5vw,4.5rem)]"
            />
            <div className="mt-10 grid gap-8 text-muted-foreground sm:grid-cols-2">
              <Reveal>
                <p className="leading-relaxed">
                  Born from a simple idea: why switch between 20+ apps when everything you need can be in one beautiful
                  place? NEXORA7 was created by Hamza and Mudasser, The Nexorians.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  No more juggling between tabs, apps or websites. Everything essential flows together in one smooth,
                  intuitive interface.
                </p>
              </Reveal>
            </div>
            <dl className="mt-12">
              {overview.map((item, i) => (
                <Reveal
                  key={item.term}
                  delay={i * 0.08}
                  className="grid gap-2 border-t border-border py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
                >
                  <dt className="label-mono pt-1 text-foreground">{item.term}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{item.body}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal className="mt-10">
              <Link to="/about" className="link-line inline-flex items-center gap-2 pb-1 text-sm text-foreground">
                Read our story <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="02">Platform highlights</SectionLabel>
          <ol className="mt-12 grid gap-x-16 md:grid-cols-2">
            {vision.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className="border-t border-border py-8">
                <div className="flex items-baseline gap-6">
                  <span className="label-mono text-muted-foreground">0{i + 1}</span>
                  <div>
                    <h3 className="display text-3xl">{item.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="03">Selected features</SectionLabel>
              <RevealText lines={["Ten features.", "One place."]} className="display mt-8 text-[clamp(2.25rem,5.5vw,4.5rem)]" />
            </div>
            <Link to="/features" className={btnGhost}>
              See all ten features
            </Link>
          </div>
          <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((feature, i) => (
              <Reveal
                as="li"
                key={feature.id}
                delay={i * 0.07}
                className="group relative border-t border-border py-8 sm:pr-8 lg:border-l lg:border-t-0 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <div style={{ "--hue": feature.hue } as CSSProperties}>
                  <FeatureGlyph
                    id={feature.id}
                    className="text-feature size-12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
                  />
                  <h3 className="mt-8 text-lg font-medium">{feature.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {latest && (
        <section className="border-t border-border">
          <div className={`${container} ${sectionY} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
            <SectionLabel index="04">Latest announcement</SectionLabel>
            <Reveal>
              <p className="label-mono text-muted-foreground">
                {formatDate(latest.date)} · {latest.kicker}
              </p>
              <h2 className="display mt-5 text-[clamp(2.25rem,5.5vw,4.5rem)]">{latest.title}</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{latest.body}</p>
              <Link
                to="/announcements"
                className="link-line mt-8 inline-flex items-center gap-2 pb-1 text-sm text-foreground"
              >
                Open the announcement center <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="05">Download</SectionLabel>
          <div className="mt-12 grid md:grid-cols-2">
            <Reveal className="border-t border-border py-10 md:pr-12">
              <p className="label-mono text-muted-foreground">PC version</p>
              <h3 className="display mt-4 text-5xl">NEXORA7 {brand.version}</h3>
              <p className="mt-4 text-muted-foreground">
                {pcDownload.size} · {pcDownload.format} · launching {brand.launchLabel}
              </p>
              <Link to="/downloads" className={`${btnPrimary} mt-8`}>
                Get the PC edition
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="border-t border-border py-10 md:border-l md:pl-12">
              <p className="label-mono text-muted-foreground">Mobile version</p>
              <h3 className="display mt-4 text-5xl text-muted-foreground">In development</h3>
              <p className="mt-4 text-muted-foreground">There is no mobile file to download yet.</p>
              <Link to="/downloads" className={`${btnGhost} mt-8`}>
                See details
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="06">Meet the Nexorians</SectionLabel>
          <ul className="mt-12">
            {team.map((person, i) => (
              <Reveal as="li" key={person.name} delay={i * 0.08}>
                <Link
                  to="/about"
                  className="group grid gap-3 border-t border-border py-8 transition-colors duration-500 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-baseline"
                >
                  <span className="display text-[clamp(2rem,5vw,4rem)] transition-[letter-spacing,color] duration-700 group-hover:text-primary">
                    {person.name}
                  </span>
                  <span className="text-sm text-muted-foreground">{person.role}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
