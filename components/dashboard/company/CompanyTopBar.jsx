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
  { test: (p) => p.endsWith("/profile"), title: "Company profile" },
  { test: (p) => p === "/dashboard/company", title: "Talent hub · Overview" },
  { test: (p) => p.endsWith("/hiring-needs"), title: "Hiring needs" },
  { test: (p) => p.endsWith("/discover"), title: "Discover talent" },
  { test: (p) => p.endsWith("/pipeline"), title: "Candidate pipeline" },
  { test: (p) => p.endsWith("/drives"), title: "Hiring drives" },
  { test: (p) => p.endsWith("/interviews"), title: "Interviews & offers" },
  { test: (p) => p.endsWith("/campuses"), title: "Campus partners" },
  { test: (p) => p.endsWith("/analytics"), title: "Hiring analytics" },
  { test: (p) => p.endsWith("/ai"), title: "AI matching" },
  { test: (p) => p.endsWith("/messages"), title: "Recruiter inbox" },
  { test: (p) => p.endsWith("/settings"), title: "Team & settings" },
];

function useCompanySectionTitle() {
  const { pathname } = useLocation();
  const base = pathname.replace(/\/$/, "") || "/dashboard/company";
  const rule = TITLE_RULES.find((r) => r.test(base));
  return rule?.title ?? "Company";
}

export function CompanyTopBar() {
  const sectionTitle = useCompanySectionTitle();

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-card/60 px-4 backdrop-blur-md sm:px-6">
      <span className="w-28 shrink-0 truncate text-[11px] font-bold uppercase tracking-wide text-foreground sm:w-44 sm:text-sm">
        {sectionTitle}
      </span>
      <div className="relative min-w-0 max-w-2xl flex-1">
        <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="h-10 border-border/80 bg-secondary/40 pl-4 pr-10 text-sm placeholder:text-muted-foreground"
          placeholder="Search candidates, drives, campuses…"
        />
      </div>

      <Button
        size="sm"
        className="hidden shrink-0 gap-2 rounded-full bg-gradient-to-r from-chart-2 to-sky-600 px-4 text-white shadow-md sm:inline-flex"
      >
        <Sparkles className="size-4" />
        Hiring AI
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-1.5 border-border bg-card/40">
            Hiring cycle
            <ChevronDown className="size-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem>Q2 2026</DropdownMenuItem>
          <DropdownMenuItem>Q1 2026</DropdownMenuItem>
          <DropdownMenuItem>Archive</DropdownMenuItem>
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
          <Link to="/dashboard/company" aria-label="Company dashboard home">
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
          <AvatarImage src="" alt="Recruiter" />
          <AvatarFallback className="bg-chart-2/20 text-sm font-medium text-chart-2">
            PS
          </AvatarFallback>
        </Avatar>
        <div className="hidden min-w-0 text-left md:block">
          <div className="truncate text-sm font-medium text-foreground">Priya Sharma</div>
          <div className="truncate text-xs text-muted-foreground">Head of Talent Acquisition</div>
        </div>
      </div>
    </header>
  );
}
