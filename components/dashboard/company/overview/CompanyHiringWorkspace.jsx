import { Link } from "react-router-dom";
import { ArrowRight, CalendarRange, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const activeDrives = [
  { campus: "RVCE", role: "SDE", stage: "Interviews", fill: 72, date: "Wed · Onsite", status: "live" },
  { campus: "VIT", role: "Cloud intern", stage: "Shortlisting", fill: 45, date: "Fri · Virtual", status: "live" },
  {
    campus: "SRM",
    role: "Data analyst",
    stage: "Panel confirm",
    fill: 30,
    date: "Due Tue EOD",
    status: "action",
  },
];

const campusPipeline = [
  { name: "RVCE", shortlisted: 14, interviews: 8, offers: 3 },
  { name: "VIT", shortlisted: 22, interviews: 5, offers: 1 },
  { name: "SRM", shortlisted: 12, interviews: 2, offers: 0 },
];

export function CompanyHiringWorkspace() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <CalendarRange className="size-5 text-chart-2" />
              Active hiring drives
            </CardTitle>
            <CardDescription>Campus visits and roles you are running right now.</CardDescription>
          </div>
          <Button
            asChild
            size="sm"
            className="bg-gradient-to-r from-chart-2 to-sky-600 text-white hover:opacity-95"
          >
            <Link to="/dashboard/company/drives">All drives</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {activeDrives.map((d) => (
            <div
              key={d.campus + d.role}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3",
                d.status === "action"
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-border/70 bg-secondary/20"
              )}
            >
              <div className="min-w-0">
                <p className="font-semibold text-foreground">
                  {d.role} · {d.campus}
                </p>
                <p className="text-xs text-muted-foreground">
                  {d.stage} · {d.date}
                </p>
              </div>
              <div className="flex min-w-[140px] flex-col items-end gap-1.5">
                <Badge variant="secondary" className="bg-chart-2/10 font-normal text-chart-2">
                  {d.stage}
                </Badge>
                <p className="text-xs tabular-nums text-muted-foreground">{d.fill}% filled</p>
                <Progress value={d.fill} className="h-1.5 w-full bg-secondary [&>div]:bg-chart-2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <MapPin className="size-5 text-chart-2" />
              Campus pipeline
            </CardTitle>
            <CardDescription>Shortlist and interview load by partner campus.</CardDescription>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-chart-2 hover:text-chart-2">
            <Link to="/dashboard/company/pipeline">
              Open pipeline
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {campusPipeline.map((c) => (
            <div
              key={c.name}
              className="rounded-xl border border-border/70 bg-gradient-to-br from-chart-2/10 via-secondary/30 to-transparent p-4"
            >
              <p className="text-sm font-semibold text-foreground">{c.name}</p>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shortlisted</dt>
                  <dd className="font-medium tabular-nums text-foreground">{c.shortlisted}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Interviews</dt>
                  <dd className="font-medium tabular-nums text-foreground">{c.interviews}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Offers</dt>
                  <dd className="font-medium tabular-nums text-chart-2">{c.offers}</dd>
                </div>
              </dl>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
