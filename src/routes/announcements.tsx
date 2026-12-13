import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Share2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { container } from "@/components/site/ui";
import { announcementCategories, announcements, formatDate, type Announcement } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";
import shareImage from "@/assets/share-announcements.jpg.asset.json";

export const Route = createFileRoute("/announcements")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () =>
    seo(
      "NEXORA7 Announcements — Release News and Updates",
      "Official NEXORA7 announcements from The Nexorians: the v7.0 release date, version updates, the official demo video and development news.",
      { path: shareImage.url, alt: "Still from the NEXORA7 v7.0 release date announcement video" },
    ),
  component: AnnouncementsPage,
});

const chip =
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-sm border px-4 text-sm transition-colors duration-300 border-input text-muted-foreground hover:text-foreground hover:border-foreground data-[on=true]:border-foreground data-[on=true]:bg-foreground data-[on=true]:text-background";

function categoryLabel(id: string) {
  return announcementCategories.find((c) => c.id === id)?.label ?? id;
}

function ShareButton({ item }: { item: Announcement }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}/announcements#${item.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `NEXORA7 — ${item.title}`, text: item.body, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // The visitor closed the share sheet; nothing to report.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="link-line inline-flex items-center gap-2 pb-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <Share2 className="size-4" />
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}

function Media({ item, eager }: { item: Announcement; eager?: boolean }) {
  if (item.video) {
    return (
      <video
        controls
        preload="none"
        poster={item.video.poster}
        width={item.video.width}
        height={item.video.height}
        aria-label={`${item.title} video`}
        className="aspect-video w-full rounded-sm border border-border bg-card object-cover"
      >
        <source src={item.video.src} type="video/mp4" />
      </video>
    );
  }
  if (item.image) {
    return (
      <img
        src={item.image.src}
        alt={item.image.alt}
        width={900}
        height={900}
        loading={eager ? undefined : "lazy"}
        className="aspect-square w-full rounded-sm border border-border object-cover"
      />
    );
  }
  return null;
}

function AnnouncementsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");
  const active = announcementCategories.find((c) => c.id === search.category)?.id;
  const needle = (search.q ?? "").trim().toLowerCase();

  const results = announcements.filter(
    (a) =>
      (!active || a.category === active) &&
      (!needle || `${a.title} ${a.body} ${a.kicker}`.toLowerCase().includes(needle)),
  );
  const filtering = Boolean(active || needle);
  const featured = filtering ? undefined : results[0];
  const rest = featured ? results.slice(1) : results;

  function onQuery(value: string) {
    setQuery(value);
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const next = { ...prev };
        delete next.q;
        return value.trim() ? { ...next, q: value } : next;
      },
    });
  }

  return (
    <>
      <PageHero
        index="03"
        label="Announcements"
        title={["NEXORA7 news from", "The Nexorians."]}
        lede="Release announcements, version updates and development news for NEXORA7. Never miss an important announcement."
      />

      <div className="border-b border-border">
        <div className={`${container} flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between`}>
          <nav aria-label="Announcement categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <Link
              to="/announcements"
              search={(prev) => (prev.q ? { q: prev.q } : {})}
              resetScroll={false}
              data-on={!active}
              className={chip}
            >
              All <span className="opacity-60">{announcements.length}</span>
            </Link>
            {announcementCategories.map((c) => (
              <Link
                key={c.id}
                to="/announcements"
                search={(prev) => ({ ...prev, category: c.id })}
                resetScroll={false}
                data-on={active === c.id}
                className={chip}
              >
                {c.label}
                <span className="opacity-60">{announcements.filter((a) => a.category === c.id).length}</span>
              </Link>
            ))}
          </nav>
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search announcements</span>
            <Search aria-hidden className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search announcements"
              className="h-11 w-full border-b border-input bg-transparent pl-7 text-sm text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus:border-foreground"
            />
          </label>
        </div>
      </div>

      {featured && (
        <section className="border-b border-border">
          <article id={featured.id} className={`${container} grid scroll-mt-24 gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24`}>
            <div>
              <p className="label-mono text-muted-foreground">
                <span className="text-primary">Featured</span> · {formatDate(featured.date)} · {featured.kicker}
              </p>
              <h2 className="display mt-6 text-[clamp(2.75rem,6.5vw,5.5rem)]">{featured.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{featured.body}</p>
              {featured.note && <p className="mt-4 max-w-xl text-sm text-muted-foreground">{featured.note}</p>}
              <div className="mt-8 flex items-center gap-6">
                <span className="text-sm text-muted-foreground">NEXORA7 Team</span>
                <ShareButton item={featured} />
              </div>
            </div>
            <Media item={featured} eager />
          </article>
        </section>
      )}

      <section>
        <div className={`${container} py-12 lg:py-16`}>
          <h2 className="label-mono text-muted-foreground" aria-live="polite">
            {filtering
              ? `${results.length} ${results.length === 1 ? "result" : "results"}`
              : "Latest updates"}
          </h2>

          {rest.length === 0 && filtering ? (
            <div className="mt-8 border-t border-border py-20 text-center">
              <p className="display text-4xl">Nothing here yet.</p>
              <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
                {needle
                  ? `No announcement matches “${search.q}”${active ? ` in ${categoryLabel(active)}` : ""}.`
                  : `There are no ${categoryLabel(active ?? "").toLowerCase()} yet.`}
              </p>
              <Link
                to="/announcements"
                search={{}}
                onClick={() => setQuery("")}
                className="link-line mt-8 inline-block pb-1 text-sm text-foreground"
              >
                Show all announcements
              </Link>
            </div>
          ) : (
            <ul className="mt-8">
              {rest.map((item) => (
                <Reveal as="li" key={item.id}>
                  <article
                    id={item.id}
                    className="grid scroll-mt-24 gap-8 border-t border-border py-12 md:grid-cols-[9rem_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-12"
                  >
                    <div className="label-mono flex flex-row gap-4 text-muted-foreground md:flex-col md:gap-2">
                      <time dateTime={item.date ?? undefined}>{formatDate(item.date)}</time>
                      <span className="text-primary">{categoryLabel(item.category)}</span>
                    </div>
                    <div>
                      <p className="label-mono text-muted-foreground">{item.kicker}</p>
                      <h3 className="display mt-3 text-4xl sm:text-5xl">{item.title}</h3>
                      <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{item.body}</p>
                      {item.note && <p className="mt-3 text-sm text-muted-foreground">{item.note}</p>}
                      <div className="mt-6 flex items-center gap-6">
                        <span className="text-sm text-muted-foreground">NEXORA7 Team</span>
                        <ShareButton item={item} />
                      </div>
                    </div>
                    <Media item={item} />
                  </article>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Related paths={["/downloads", "/features", "/about"]} />
    </>
  );
}
