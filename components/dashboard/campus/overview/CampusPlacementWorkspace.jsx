import { Link } from "react-router-dom";
import { ArrowRight, CalendarRange, FileWarning, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const activeDrives = [
  {
    company: "TechNova Systems",
    stage: "Assessment",
    date: "Wed · Lab C",
    eligible: 140,
    status: "live",
  },
  {
    company: "FinEdge Capital",
    stage: "NOC pending",
    date: "Due Tue EOD",
    eligible: 86,
    status: "action",
  },
  {
    company: "CloudServe India",
    stage: "Shortlist review",
    date: "Fri · 10:00",
    eligible: 52,
    status: "live",
  },
];

const departments = [
  { code: "CSE", readiness: 88, eligible: 620, offers: 51 },
  { code: "ECE", readiness: 76, eligible: 480, offers: 42 },
  { code: "IT", readiness: 82, eligible: 394, offers: 48 },
  { code: "Mech", readiness: 71, eligible: 310, offers: 28 },
];

const pendingActions = [
  { label: "Upload signed NOC — FinEdge drive", to: "/dashboard/campus/drives", urgent: true },
  { label: "Publish TechNova assessment roster", to: "/dashboard/campus/students", urgent: false },
  { label: "Update CSE eligibility after backlog review", to: "/dashboard/campus/bulk", urgent: false },
  { label: "Share prospectus with new recruiter", to: "/dashboard/campus/vault", urgent: false },
];

export function CampusPlacementWorkspace() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <CalendarRange className="size-5 text-purple-400" />
              Active placement drives
            </CardTitle>
            <CardDescription>What your TPO team is running right now.</CardDescription>
          </div>
          <Button asChild size="sm" className="bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">
            <Link to="/dashboard/campus/drives">All drives</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {activeDrives.map((d) => (
            <div
              key={d.company}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3",
                d.status === "action"
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-border/70 bg-secondary/20"
              )}
            >
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{d.company}</p>
                <p className="text-xs text-muted-foreground">
                  {d.stage} · {d.date}
                </p>
              </div>
              <div className="text-right text-xs">
                <p className="font-medium tabular-nums text-foreground">{d.eligible} eligible</p>
                {d.status === "action" ? (
                  <p className="font-semibold text-amber-700 dark:text-amber-300">Needs action</p>
                ) : (
                  <p className="text-purple-400">On track</p>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <PieChart className="size-5 text-purple-400" />
              Department readiness
            </CardTitle>
            <CardDescription>Programme-wise snapshot before the next drive window.</CardDescription>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-purple-400">
            <Link to="/dashboard/campus/departments">Analytics</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {departments.map((d) => (
            <div key={d.code}>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-foreground">{d.code}</span>
                <span className="text-xs text-muted-foreground">
                  {d.eligible} eligible · <span className="text-foreground">{d.offers} offers</span>
                </span>
              </div>
              <Progress value={d.readiness} className="h-2 bg-secondary [&>div]:bg-chart-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <FileWarning className="size-5 text-amber-500" />
            TPO pending actions
          </CardTitle>
          <CardDescription>Mandatory follow-ups before drives go live.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {pendingActions.map((a) => (
            <Link
              key={a.label}
              to={a.to}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                a.urgent
                  ? "border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/15"
                  : "border-border/60 bg-secondary/15 hover:border-purple-500/30 hover:bg-purple-500/5"
              )}
            >
              <span className="font-medium text-foreground">{a.label}</span>
              <ArrowRight className="size-4 shrink-0 text-purple-400" />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
