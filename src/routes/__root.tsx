import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import bodyFont from "../assets/fonts/geist-latin-wght-normal.woff2?url";
import headingFont from "../assets/fonts/orbitron-latin-wght-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { brand } from "../content/site";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { Starfield } from "../components/site/Starfield";
import { Cursor } from "../components/site/Cursor";
import { btnGhost, btnPrimary, container } from "../components/site/ui";

function NotFoundComponent() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div aria-hidden className="nebula absolute inset-0 -z-10 opacity-60" />
      <div className={`${container} py-32`}>
        <p className="label-mono text-muted-foreground">
          <span className="text-primary">404</span> — Lost in space
        </p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(3rem,9vw,7rem)]">This page drifted out of orbit.</h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          The page you are looking for does not exist or has moved. Head back and pick a new course.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className={btnPrimary}>
            Back to home
          </Link>
          <Link to="/help" className={btnGhost}>
            Visit the Help Center
          </Link>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const siteTitle = `${brand.name} – Official Website`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // Canonical and og:url always name the official address, whichever host served the page.
    const origin = brand.url;
    const path = matches[matches.length - 1]?.pathname.replace(/(.)\/$/, "$1") ?? "/";
    const url = `${origin}${path}`;
    return {
      // Each content route sets its own title and description. Never add og:image here.
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { title: siteTitle },
        { name: "description", content: brand.description },
        { name: "application-name", content: brand.name },
        { name: "author", content: "Mudasser Kleem & Hamza Najam · The Nexorians" },
        { name: "theme-color", content: "#0b0a12" },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:site_name", content: brand.name },
        { property: "og:title", content: siteTitle },
        { property: "og:description", content: brand.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:locale", content: "en_US" },
        { property: "og:url", content: url },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", sizes: "192x192", href: `${brand.url}${brand.mark}` },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: `${brand.url}/apple-touch-icon.png`,
        },
        // Fonts are local files (see @font-face in styles.css); the two used in the opening screen load early.
        { rel: "preload", as: "font", type: "font/woff2", href: bodyFont, crossOrigin: "anonymous" },
        { rel: "preload", as: "font", type: "font/woff2", href: headingFont, crossOrigin: "anonymous" },
        { rel: "canonical", href: url },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            name: brand.name,
            alternateName: ["NEXORA7 Official", "Nexora7"],
            url: `${origin}/`,
            description: brand.description,
            inLanguage: "en",
            publisher: { "@id": `${origin}/#organization` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${origin}/#organization`,
            name: brand.name,
            alternateName: `${brand.name} Official`,
            slogan: brand.tagline,
            email: brand.email,
            url: `${origin}/`,
            logo: { "@type": "ImageObject", url: `${origin}${brand.mark}`, width: 192, height: 192 },
            sameAs: [brand.whatsapp, brand.tiktok],
            founder: [
              { "@type": "Person", name: "Muhammad Mudasser Kleem" },
              { "@type": "Person", name: "Muhammad Hamza Najam" },
            ],
          }),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="js">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <style>{".reveal,.reveal-line>span{opacity:1!important;transform:none!important;filter:none!important}.loader{display:none}"}</style>
        </noscript>
        <div className="loader" aria-hidden>
          <div className="flex flex-col items-center gap-5">
            <span className="label-mono text-foreground">NEXORA7</span>
            <span className="loader-bar" />
          </div>
        </div>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  // The first page sits behind the loading curtain, so its fade-in would be drawn unseen;
  // only pages reached by navigating play it.
  const firstPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== firstPath.current) navigated.current = true;

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Starfield />
      <Cursor />
      <Header />
      {/* Keyed by path so each page fades in; nested routes render in the Outlet. */}
      <main id="main" key={pathname} className={navigated.current ? "page-enter" : undefined}>
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
