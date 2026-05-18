import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CircleDot,
  LayoutGrid,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pending = [
  {
    text: "Review RVCE shortlist (14 candidates)",
    to: "/dashboard/company/pipeline",
    urgent: true,
  },
  {
    text: "Confirm VIT interview panel — Fri",
    to: "/dashboard/company/interviews",
    urgent: true,
  },
  {
    text: "Send offer letters (2 pending)",
    to: "/dashboard/company/interviews",
    urgent: false,
  },
];

const quickLinks = [
  { label: "Discover campuses", icon: Search, to: "/dashboard/company/discover" },
  { label: "Candidate pipeline", icon: Users, to: "/dashboard/company/pipeline" },
  { label: "AI matching", icon: Sparkles, to: "/dashboard/company/ai" },
];

export function CompanyRecruiterSidePanel() {
  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <CircleDot className="size-5 text-chart-2" />
            Needs attention
          </CardTitle>
          <CardDescription>Tasks blocking your next hiring milestone.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {pending.map((item) => (
            <Link
              key={item.text}
              to={item.to}
              className={cn(
                "block rounded-lg border p-3 transition-colors hover:border-chart-2/40",
                item.urgent
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-border/60 bg-secondary/20"
              )}
            >
              <p className="text-sm font-medium text-foreground">{item.text}</p>
            </Link>
          ))}
          <Button
            asChild
            className="mt-2 w-full bg-gradient-to-r from-chart-2 to-sky-600 text-white hover:opacity-95"
          >
            <Link to="/dashboard/company/pipeline">Open pipeline</Link>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <CalendarDays className="size-5 text-chart-2" />
            Recruiter shortcuts
          </CardTitle>
          <CardDescription>Jump to the tools you use every day.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center justify-between gap-2 rounded-lg border border-border/60 px-3 py-2.5 transition hover:border-chart-2/40 hover:bg-chart-2/5"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Icon className="size-4 text-chart-2" />
                  {link.label}
                </span>
                <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-chart-2" />
              </Link>
            );
          })}
          <Link
            to="/dashboard/company/drives"
            className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-dashed border-chart-2/40 py-2.5 text-sm font-medium text-chart-2 hover:bg-chart-2/10"
          >
            <LayoutGrid className="size-4" />
            Manage all drives
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
