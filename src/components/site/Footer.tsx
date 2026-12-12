import { Link } from "@tanstack/react-router";
import { brand, mainNav, moreNav, team } from "@/content/site";
import { Wordmark } from "./Header";
import { container } from "./ui";

export function Footer() {
  const link = "link-line text-sm text-muted-foreground hover:text-foreground";
  return (
    <footer className="border-t border-border">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div className="flex flex-col gap-5">
          <Wordmark />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {brand.tagline}. An all-in-one digital command center by {brand.team}.
          </p>
          <a href={`mailto:${brand.email}`} className={`${link} w-fit break-all`}>
            {brand.email}
          </a>
        </div>
        <nav aria-label="Discover" className="flex flex-col gap-3">
          <h2 className="label-mono mb-2 text-foreground">Discover</h2>
          {mainNav.map((item) => (
            <Link key={item.to} to={item.to} className={`${link} w-fit`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Resources" className="flex flex-col gap-3">
          <h2 className="label-mono mb-2 text-foreground">Resources</h2>
          {moreNav.map((item) => (
            <Link key={item.to} to={item.to} className={`${link} w-fit`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3">
          <h2 className="label-mono mb-2 text-foreground">Nexorians</h2>
          {team.map((person) => (
            <Link key={person.name} to="/about" className={`${link} w-fit`}>
              {person.short}
            </Link>
          ))}
          <a href={brand.whatsapp} target="_blank" rel="noreferrer" className={`${link} mt-3 w-fit`}>
            WhatsApp channel
          </a>
          <a href={brand.tiktok} target="_blank" rel="noreferrer" className={`${link} w-fit`}>
            TikTok
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className={`${container} flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between`}>
          <span>© 2026 NEXORA7 Technologies. Est. 2026.</span>
          <span>Developed by Mudasser &amp; Hamza</span>
        </div>
      </div>
    </footer>
  );
}
