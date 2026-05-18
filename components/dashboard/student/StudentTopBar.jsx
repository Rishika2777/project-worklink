import { Link, useLocation } from "react-router-dom";
import { Menu, Search, Sparkles, Bell, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const STUDENT = {
  name: "Arjun Mehta",
  program: "B.Tech CS · Batch of 2024",
  avatar: "",
  initials: "AM",
};

/**
 * @param {object} props
 * @param {() => void} [props.onOpenMobileNav]
 */
export function StudentTopBar({ onOpenMobileNav }) {
  const { pathname } = useLocation();
  const isAssessments = pathname.replace(/\/$/, "").endsWith("/assessments");

  return (
    <header className="shrink-0 border-b border-border bg-card/60 px-3 py-2 backdrop-blur-md sm:px-4 md:px-6 md:py-0">
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-3 md:py-2.5 lg:gap-4">
        <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3 md:w-auto md:shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 lg:hidden"
            aria-label="Open menu"
            onClick={onOpenMobileNav}
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </Button>

          {isAssessments ? (
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 md:flex-initial">
              <Avatar className="size-9 shrink-0 ring-2 ring-primary/35 sm:size-10">
                <AvatarImage src={STUDENT.avatar} alt={STUDENT.name} />
                <AvatarFallback className="bg-primary/20 text-sm font-medium text-primary">
                  {STUDENT.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{STUDENT.name}</p>
                <p className="truncate text-xs text-muted-foreground">{STUDENT.program}</p>
              </div>
            </div>
          ) : null}

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:ml-0 md:order-last md:ml-auto">
            <Button
              type="button"
              size="sm"
              className="h-9 gap-1.5 rounded-full bg-gradient-to-r from-primary to-pink-500 px-3 text-white shadow-md sm:h-8 sm:gap-2 sm:px-4"
            >
              <Sparkles className="size-4 shrink-0" />
              <span className="hidden sm:inline">AI Copilot</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 text-muted-foreground sm:size-8"
              aria-label="Notifications"
            >
              <Bell className="size-5 sm:size-[1.15rem]" strokeWidth={1.5} />
            </Button>
            {!isAssessments ? (
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground sm:size-8"
                asChild
                aria-label="Account"
              >
                <Link to="/dashboard/student">
                  <User className="size-5 sm:size-[1.15rem]" strokeWidth={1.5} />
                </Link>
              </Button>
            ) : (
              <Avatar className="size-9 shrink-0 ring-2 ring-border sm:size-8">
                <AvatarImage src="" alt="" />
                <AvatarFallback className="bg-secondary text-[10px] font-medium sm:text-xs">You</AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>

        <div
          className={cn(
            "relative min-w-0 md:flex-1",
            isAssessments ? "md:max-w-xl lg:max-w-2xl" : "md:mx-auto md:max-w-2xl lg:max-w-3xl"
          )}
        >
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-10 w-full min-w-0 border-border/80 bg-secondary/40 pl-10 pr-3 text-sm placeholder:text-muted-foreground"
            placeholder={
              isAssessments
                ? "Search assessments, skills, or insights…"
                : "AI Command: Search student records or generate insights."
            }
          />
        </div>
      </div>
    </header>
  );
}
