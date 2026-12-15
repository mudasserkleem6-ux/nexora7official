<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (NEXORA7 site)

- All site copy and facts live in `src/content/site.ts`; pages read from it. Why: one place to keep product facts truthful and in sync.
- Shared site pieces live in `src/components/site/`; pages in `src/routes/` compose them. Why: consistent spacing, motion and navigation.
- Scroll motion goes through `Reveal` / `RevealText` (GSAP ScrollTrigger); never hide content with CSS unless those components reveal it. Why: content must stay visible without JS and with reduced motion.
- three.js is loaded only through `HeroCore` (lazy, client-only). Why: it is browser-only and heavy.
- Filters and search text live in URL search params with optional fields. Why: shareable, crawlable views. Validate them with `textParams` from `src/lib/search-params.ts`, not a schema library in a route file. Why: route options load on every page.
- Colours for WebGL are constants in `NexoraCore.tsx` mirroring tokens in `src/styles.css`; everything else uses semantic tokens. Why: WebGL cannot read CSS variables.
- Contact messages are saved by `src/lib/contact.functions.ts` and emailed to `brand.email` through the linked Gmail connection (`src/lib/gmail.server.ts`), with the owner notification as fallback; validation rules live in `src/lib/contact.schema.ts` and are tested in `src/test/contact-schema.test.ts`.
- Canonical, og:url, the sitemap, robots.txt and JSON-LD all build URLs from `brand.url` in `src/content/site.ts`; never read the request host. Why: one preferred domain, even when a preview host serves the page.
- Share images go through `seo(title, description, image)` on leaf routes only, as a 1200x630 rendition of a picture that page shows.
- An inner page ends with `<Related paths={[...]} />`; a `SectionLabel` that is a section's only heading takes `as="h2"`. Why: internal links and a heading outline with no skipped level.
- Heading font is a local `@font-face` in `src/styles.css` with `size-adjust`; resize headings there and body text via the `--text-*` tokens, not per-page classes. Why: one place controls type scale.
- First-load script stays small: GSAP loads only inside `Reveal` (dynamic import), the desktop More dropdown through lazy `MoreMenu`, three.js through `HeroCore` after idle; content on screen at load animates with the CSS `reveal-now` / `reveal-line-now` classes (`immediate` prop). Why: mobile speed.
- All fonts are local files in `src/assets/fonts/`, declared by `@font-face` in `src/styles.css` with `font-display: swap`; no Google Fonts links. `src/start.ts` leaves out the backend auth attacher because the site has no sign-in.
- `public/google38deb9056530920b.html` is the owner's Google Search Console proof: never delete, rename or edit it.
