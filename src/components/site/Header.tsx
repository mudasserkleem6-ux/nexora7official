import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { brand, mainNav, moreNav } from "@/content/site";
import { container } from "./ui";

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={brand.mark} alt="" width={64} height={64} className="size-8" />
      <span className="text-[0.95rem] font-semibold tracking-[0.22em] text-foreground">
        NEXORA<span className="text-primary">7</span>
      </span>
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const moreActive = moreNav.some((item) => pathname.startsWith(item.to));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass =
    "relative py-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-500 data-[status=active]:after:scale-x-100";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-border bg-background/80 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <Link to="/" aria-label="NEXORA7 home" className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((item) => (
              <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} className={linkClass}>
                {item.label}
              </Link>
            ))}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger
                className={`group flex items-center gap-1.5 py-2 text-sm transition-colors duration-300 hover:text-foreground ${
                  moreActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                More
                <ChevronDown className="size-3.5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" sideOffset={14} className="w-72 rounded-sm border-border bg-card p-1.5">
                {moreNav.map((item) => (
                  <DropdownMenuItem key={item.to} asChild className="cursor-pointer rounded-sm px-3 py-2.5 focus:bg-muted">
                    <Link to={item.to} className="flex flex-col items-start gap-0.5">
                      <span className="text-sm text-foreground">{item.label}</span>
                      <span className="text-xs text-muted-foreground">{item.note}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/downloads"
              className="hidden h-9 items-center rounded-sm border border-input px-4 text-sm text-foreground transition-colors duration-300 hover:border-foreground sm:inline-flex"
            >
              Download
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label-mono flex h-11 items-center gap-3 text-foreground lg:hidden"
            >
              {open ? "Close" : "Menu"}
              <span aria-hidden className="relative block h-3 w-6">
                <span
                  className={`absolute inset-x-0 top-0 h-px bg-foreground transition-transform duration-500 ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-foreground transition-transform duration-500 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-background pt-16 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className={`${container} flex min-h-full flex-col justify-between gap-10 pb-10 pt-8`}>
          <ul>
            {[...mainNav, ...moreNav].map((item, i) => (
              <li key={item.to} className="overflow-hidden border-b border-border">
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                  className={`flex items-baseline justify-between py-4 transition-[transform,opacity,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] data-[status=active]:text-primary ${
                    open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                >
                  <span className="display text-[2rem]">{item.label}</span>
                  <span className="label-mono text-muted-foreground">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="label-mono">{brand.tagline}</span>
            <a href={`mailto:${brand.email}`} className="break-all text-foreground">
              {brand.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
