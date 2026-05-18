import { Link, useLocation } from "react-router-dom";
import { Search, Sparkles, Bell, ChevronDown, Megaphone, Home, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function useAdminSectionTitle() {
  const { pathname } = useLocation();
  const base = pathname.replace(/\/$/, "");
  if (base.endsWith("/student")) return "Student";
  if (base.endsWith("/campus")) return "Campus";
  if (base.endsWith("/company")) return "Company";
  if (base.includes("/publish/announcements")) return "Publish · Announcement";
  if (base.includes("/publish/advertisements")) return "Publish · Advertisement";
  return "Overview";
}

export function AdminTopBar() {
  const sectionTitle = useAdminSectionTitle();

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-card/60 px-4 backdrop-blur-md sm:px-6">
      <span className="w-20 shrink-0 truncate text-[11px] font-bold uppercase tracking-wide text-foreground sm:w-36 sm:text-sm">
        {sectionTitle}
      </span>
      <div className="relative min-w-0 flex-1 max-w-2xl">
        <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="h-10 border-border/80 bg-secondary/40 pl-4 pr-10 text-sm placeholder:text-muted-foreground"
          placeholder="Search students, drives, or AI insights..."
        />
      </div>

      <Button
        size="sm"
        className="hidden shrink-0 gap-2 rounded-full bg-gradient-to-r from-primary to-chart-2 px-4 text-primary-foreground shadow-md sm:inline-flex"
      >
        <Sparkles className="size-4" />
        AI Copilot
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-1.5 border-border bg-card/40">
            Campus Switcher
            <ChevronDown className="size-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem>Main campus</DropdownMenuItem>
          <DropdownMenuItem>North satellite</DropdownMenuItem>
          <DropdownMenuItem>Engineering block</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex shrink-0 items-center gap-0.5 border-l border-border pl-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          aria-label="Announcements"
        >
          <Megaphone className="size-5" strokeWidth={1.5} />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-5" strokeWidth={1.5} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          asChild
        >
          <Link to="/dashboard/admin" aria-label="Dashboard home">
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
        <Avatar className="size-9 ring-2 ring-primary/30">
          <AvatarImage src="" alt="Dean" />
          <AvatarFallback className="bg-primary/20 text-sm font-medium text-primary">
            SJ
          </AvatarFallback>
        </Avatar>
        <div className="hidden min-w-0 text-left md:block">
          <div className="truncate text-sm font-medium text-foreground">Dr. Sarah Jenkins</div>
          <div className="truncate text-xs text-muted-foreground">Dean of Placements</div>
        </div>
      </div>
    </header>
  );
}
