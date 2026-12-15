import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { btnPrimary, container } from "@/components/site/ui";
import { brand, helpArticles, helpSections } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";
import { textParams } from "@/lib/search-params";

const faq = helpArticles.filter((a) => a.section === "Common Questions");

export const Route = createFileRoute("/help")({
  validateSearch: textParams("q"),
  head: () => ({
    ...seo(
      "NEXORA7 Help Center — User Guide and FAQ",
      "The NEXORA7 Help Center: getting started, installing the PC version, OS Edition or Web Edition, common questions, troubleshooting and contacting support.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((a) => ({
            "@type": "Question",
            name: a.title,
            acceptedAnswer: { "@type": "Answer", text: a.body.join(" ") },
          })),
        }),
      },
    ],
  }),
  component: HelpPage,
});

const slug = (section: string) => section.toLowerCase().replace(/[^a-z]+/g, "-");

function HelpPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");
  const needle = (search.q ?? "").trim().toLowerCase();
  const matches = helpArticles.filter(
    (a) => !needle || `${a.section} ${a.title} ${a.body.join(" ")}`.toLowerCase().includes(needle),
  );
  const sections = helpSections
    .map((name) => ({ name, articles: matches.filter((a) => a.section === name) }))
    .filter((s) => s.articles.length > 0);

  function onQuery(value: string) {
    setQuery(value);
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: value.trim() ? { q: value } : {},
    });
  }

  return (
    <>
      <PageHero
        index="06"
        label="Help Center"
        title={["Quick answers to", "everything NEXORA7."]}
        lede="Find guides, tips and solutions to common questions."
      >
        <label className="relative mt-10 block max-w-xl">
          <span className="sr-only">Search the help center</span>
          <Search aria-hidden className="pointer-events-none absolute left-0 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search guides, for example “install”"
            className="h-14 w-full border-b border-input bg-transparent pl-9 text-lg text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus:border-foreground"
          />
        </label>
      </PageHero>

      <section>
        <div className={`${container} grid gap-12 py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20 lg:py-20`}>
          <nav aria-label="Help sections" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="label-mono mb-4 text-muted-foreground" aria-live="polite">
              {needle ? `${matches.length} ${matches.length === 1 ? "result" : "results"}` : "Contents"}
            </p>
            <ul className="flex gap-x-5 gap-y-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {sections.map((s) => (
                <li key={s.name} className="shrink-0">
                  <a
                    href={`#${slug(s.name)}`}
                    className="flex items-baseline justify-between gap-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.name}
                    <span className="label-mono hidden lg:inline">{s.articles.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {sections.length === 0 ? (
              <div className="border-t border-border py-20">
                <p className="display text-4xl">No guide matches “{search.q}”.</p>
                <p className="mt-4 max-w-md text-muted-foreground">
                  Try a shorter word, or ask the team directly and we will help.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link to="/contact" className={btnPrimary}>
                    Contact support
                  </Link>
                  <button type="button" onClick={() => onQuery("")} className="link-line pb-1 text-sm text-foreground">
                    Clear search
                  </button>
                </div>
              </div>
            ) : (
              sections.map((s) => (
                <section key={s.name} id={slug(s.name)} className="scroll-mt-28 border-t border-border py-10 first:pt-0 first:border-t-0">
                  <h2 className="display text-4xl sm:text-5xl">{s.name}</h2>
                  <div className="mt-6">
                    {s.articles.map((a) => (
                      <details key={a.id} open={Boolean(needle) || s.name !== "Common Questions"} className="group border-t border-border">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                          {a.title}
                          <span aria-hidden className="relative size-3 shrink-0">
                            <span className="absolute inset-x-0 top-1/2 h-px bg-foreground" />
                            <span className="absolute inset-y-0 left-1/2 w-px bg-foreground transition-transform duration-300 group-open:scale-y-0" />
                          </span>
                        </summary>
                        <div className="max-w-2xl space-y-3 pb-7 leading-relaxed text-muted-foreground">
                          {a.body.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                          {a.id === "support" && (
                            <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                              <Link to="/contact" className="link-line text-foreground">
                                Open Contact &amp; Feedback
                              </Link>
                              <a href={`mailto:${brand.email}`} className="link-line break-all text-foreground">
                                {brand.email}
                              </a>
                            </p>
                          )}
                          {a.id === "install-pc" && (
                            <p className="pt-2 text-sm">
                              <Link to="/downloads" className="link-line text-foreground">
                                Go to Downloads
                              </Link>
                            </p>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
        </div>
      </section>
      <Related paths={["/downloads", "/features", "/contact"]} />
    </>
  );
}
