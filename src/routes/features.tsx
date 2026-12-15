import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FeatureGlyph } from "@/components/site/FeatureGlyph";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Tilt } from "@/components/site/Tilt";
import { container } from "@/components/site/ui";
import { featureCategories, features } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";
import { textParams } from "@/lib/search-params";

export const Route = createFileRoute("/features")({
  validateSearch: textParams("category"),
  head: () =>
    seo(
      "NEXORA7 Features — All Ten Tools in One Platform",
      "Explore all ten NEXORA7 features: World News, Sports News, Weather Updates, AI Tools, Searching, Platforms, Games, Offline Mode, Islam-07 and Nexus Arena.",
    ),
  component: FeaturesPage,
});

const chip =
  "inline-flex h-10 items-center rounded-sm border px-4 text-sm transition-colors duration-300 border-input text-muted-foreground hover:text-foreground hover:border-foreground data-[on=true]:border-foreground data-[on=true]:bg-foreground data-[on=true]:text-background";

function FeaturesPage() {
  const { category } = Route.useSearch();
  const active = featureCategories.find((c) => c.id === category)?.id;
  const groups = featureCategories.filter((c) => !active || c.id === active);

  return (
    <>
      <PageHero
        index="02"
        label="Features"
        title={["NEXORA7 features,", "in one interface."]}
        lede="Ten capabilities, organized into four families. Every feature listed here is working in NEXORA7 v7.0."
      />

      <div className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <nav aria-label="Feature categories" className={`${container} flex gap-2 overflow-x-auto py-3`}>
          <Link to="/features" search={{}} data-on={!active} className={`${chip} shrink-0`}>
            All features
          </Link>
          {featureCategories.map((c) => (
            <Link
              key={c.id}
              to="/features"
              search={{ category: c.id }}
              data-on={active === c.id}
              className={`${chip} shrink-0`}
            >
              {c.label}
            </Link>
          ))}
        </nav>
      </div>

      {groups.map((group) => {
        const list = features.filter((f) => f.category === group.id);
        return (
          <section key={group.id} className="border-b border-border">
            <div className={`${container} grid gap-10 py-16 lg:grid-cols-[1fr_2.4fr] lg:py-24`}>
              <div className="lg:sticky lg:top-36 lg:self-start">
                <p className="label-mono text-muted-foreground">
                  {String(list.length).padStart(2, "0")} {list.length === 1 ? "feature" : "features"}
                </p>
                <h2 className="display mt-4 text-5xl">{group.label}</h2>
                <p className="mt-4 max-w-xs text-muted-foreground">{group.blurb}</p>
              </div>
              <ul>
                {list.map((feature) => (
                  <Reveal as="li" key={feature.id}>
                    <article
                      style={{ "--hue": feature.hue } as CSSProperties}
                      className="group relative grid gap-6 border-t border-border py-9 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-10"
                    >
                      <span
                        aria-hidden
                        className="bg-feature absolute inset-x-0 -top-px h-px origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      />
                      <Tilt max={10} className="size-20 sm:size-24">
                        <div className="grid size-full place-items-center rounded-sm border border-border bg-card transition-colors duration-500 group-hover:border-input">
                          <FeatureGlyph id={feature.id} className="text-feature size-11 sm:size-12" />
                        </div>
                      </Tilt>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                          <h3 className="display text-4xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                            {feature.name}
                          </h3>
                          <p className="label-mono flex items-center gap-2 text-success">
                            <span aria-hidden className="size-1.5 rounded-full bg-success" />
                            {feature.status}
                          </p>
                        </div>
                        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{feature.description}</p>
                        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                          {feature.tags.map((tag) => (
                            <li key={tag} className="label-mono text-feature">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section>
        <div className={`${container} flex flex-col items-start gap-6 py-20 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="display text-4xl">Try them in NEXORA7 v7.0.</p>
          <Link
            to="/downloads"
            className="inline-flex h-12 items-center rounded-sm bg-foreground px-6 text-sm font-medium text-background transition-colors duration-300 hover:bg-primary"
          >
            Go to downloads
          </Link>
        </div>
      </section>
      <Related paths={["/downloads", "/announcements", "/help"]} />
    </>
  );
}
