import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pageNotes, type PagePath } from "@/content/site";
import { container } from "./ui";

/** Closing block of an inner page: links to the pages a reader is most likely to want next. */
export function Related({ paths }: { paths: PagePath[] }) {
  return (
    <nav aria-labelledby="related-title" className="border-t border-border">
      <div className={`${container} py-16 lg:py-20`}>
        <h2 id="related-title" className="label-mono text-muted-foreground">
          Keep exploring
        </h2>
        <ul className="mt-8 grid md:grid-cols-3 md:gap-10">
          {paths.map((path) => (
            <li key={path} className="border-t border-border">
              <Link to={path} className="group flex items-start justify-between gap-6 py-6">
                <span className="min-w-0">
                  <span className="block text-lg font-medium text-foreground transition-colors duration-300 group-hover:text-primary">
                    {pageNotes[path].label}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{pageNotes[path].note}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
