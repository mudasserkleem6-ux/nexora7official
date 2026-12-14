import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { moreNav } from "@/content/site";

export function moreTriggerClass(active: boolean) {
  return `group flex items-center gap-1.5 py-2 text-sm transition-colors duration-300 hover:text-foreground ${
    active ? "text-foreground" : "text-muted-foreground"
  }`;
}

/** The desktop "More" menu. Loaded on its own, only on wide screens (see Header). */
export default function MoreMenu({ active, defaultOpen }: { active: boolean; defaultOpen: boolean }) {
  return (
    <DropdownMenu modal={false} defaultOpen={defaultOpen}>
      <DropdownMenuTrigger className={moreTriggerClass(active)}>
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
  );
}
