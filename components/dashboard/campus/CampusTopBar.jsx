import { Link, useLocation } from "react-router-dom";
import { Search, Sparkles, Bell, ChevronDown, Home, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TITLE_RULES = [
  { test: (p) => p.endsWith("/profile"), title: "Campus profile" },
  { test: (p) => p === "/dashboard/campus", title: "Institution OS · Command" },
  { test: (p) => p.endsWith("/portfolio"), title: "Campus portfolio" },
  { test: (p) => p.endsWith("/vault"), title: "Prospectus vault" },
  { test: (p) => p.endsWith("/gallery"), title: "Campus gallery" },
  { test: (p) => p.endsWith("/students"), title: "Student intelligence" },
  { test: (p) => p.endsWith("/faculty"), title: "Faculty management" },
  { test: (p) => p.endsWith("/departments"), title: "Department analytics" },
  { test: (p) => p.endsWith("/bulk"), title: "Bulk operations" },
  { test: (p) => p.endsWith("/drives"), title: "Drive management" },
  { test: (p) => p.endsWith("/recruiters"), title: "Recruiter CRM" },
  { test: (p) => p.endsWith("/history"), title: "Placement history" },
  { test: (p) => p.endsWith("/heatmaps"), title: "Placement heatmaps" },
  { test: (p) => p.endsWith("/risk"), title: "AI risk detection" },
  { test: (p) => p.endsWith("/reports"), title: "AI reports" },
  { test: (p) => p.endsWith("/feed"), title: "Campus feed" },
];

function useCampusSectionTitle() {
  const { pathname } = useLocation();
  const base = pathname.replace(/\/$/, "") || "/dashboard/campus";
  const rule = TITLE_RULES.find((r) => r.test(base));
  return rule?.title ?? "Campus";
}

export function CampusTopBar() {
  const sectionTitle = useCampusSectionTitle();

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-card/60 px-4 backdrop-blur-md sm:px-6">
      <span className="w-28 shrink-0 truncate text-[11px] font-bold uppercase tracking-wide text-foreground sm:w-44 sm:text-sm">
        {sectionTitle}
      </span>
      <div className="relative min-w-0 max-w-2xl flex-1">
        <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="h-10 border-border/80 bg-secondary/40 pl-4 pr-10 text-sm placeholder:text-muted-foreground"
          placeholder="Search students, departments, drives, recruiters…"
        />
      </div>

      <Button
        size="sm"
        className="hidden shrink-0 gap-2 rounded-full bg-gradient-to-r from-chart-2 to-sky-600 px-4 text-white shadow-md sm:inline-flex"
      >
        <Sparkles className="size-4" />
        Placement AI
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-1.5 border-border bg-card/40">
            Academic year
            <ChevronDown className="size-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem>2025–26</DropdownMenuItem>
          <DropdownMenuItem>2024–25</DropdownMenuItem>
          <DropdownMenuItem>2023–24 (archive)</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex shrink-0 items-center gap-0.5 border-l border-border pl-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-5" strokeWidth={1.5} />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" asChild>
          <Link to="/dashboard/campus" aria-label="Campus dashboard home">
            <Home className="size-5" strokeWidth={1.5} />
          </Link>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          aria-label="Settings"
        >
          <Settings className="size-5" strokeWidth={1.5} />
        </Button>
      </div>

      <div className="flex shrink-0 items-center gap-3 pl-4">
        <Avatar className="size-9 ring-2 ring-chart-2/35">
          <AvatarImage src="" alt="TPO" />
          <AvatarFallback className="bg-chart-2/20 text-sm font-medium text-chart-2">
            AR
          </AvatarFallback>
        </Avatar>
        <div className="hidden min-w-0 text-left md:block">
          <div className="truncate text-sm font-medium text-foreground">Ananya Rao</div>
          <div className="truncate text-xs text-muted-foreground">Training &amp; Placement Officer</div>
        </div>
      </div>
    </header>
  );
}
