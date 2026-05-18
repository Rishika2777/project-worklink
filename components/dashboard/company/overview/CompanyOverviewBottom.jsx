import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const funnel = [
  { stage: "Applications screened", count: 840 },
  { stage: "Shortlisted", count: 48 },
  { stage: "In interview", count: 22 },
  { stage: "Offers extended", count: 9 },
];

const campusPartners = [
  { name: "RVCE", drives: 2, pipeline: 86, status: "Interviews" },
  { name: "VIT", drives: 1, pipeline: 52, status: "Shortlisting" },
  { name: "SRM", drives: 1, pipeline: 34, status: "Panel pending" },
];

export function CompanyOverviewBottom() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Hiring funnel</CardTitle>
          <p className="text-sm text-muted-foreground">
            Conversion across all active drives this quarter.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {funnel.map((row, i) => {
              const max = funnel[0].count;
              const pct = Math.round((row.count / max) * 100);
              return (
                <div key={row.stage}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-foreground">{row.stage}</span>
                    <span className="tabular-nums text-muted-foreground">{row.count}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-chart-2 to-sky-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {i < funnel.length - 1 ? (
                    <div className="mx-auto my-1 h-3 w-px bg-border" aria-hidden />
                  ) : null}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
          <div>
            <CardTitle className="text-base font-semibold">Campus partners</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Institutions where you are actively hiring.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="shrink-0 text-chart-2">
            <Link to="/dashboard/company/campuses">All campuses</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {campusPartners.map((c) => (
            <div
              key={c.name}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 bg-secondary/15 px-3 py-2.5"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">
                  {c.drives} drives · {c.pipeline} in pipeline
                </p>
              </div>
              <span className="rounded-full bg-chart-2/15 px-2.5 py-0.5 text-xs font-medium text-chart-2">
                {c.status}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
