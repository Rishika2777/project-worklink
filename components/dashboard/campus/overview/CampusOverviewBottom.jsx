import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const funnel = [
  { stage: "Registered for drives", count: 2184 },
  { stage: "Shortlisted", count: 920 },
  { stage: "In interview", count: 410 },
  { stage: "Offer accepted", count: 312 },
];

const recruiterPulse = [
  { name: "TechNova Systems", visits: 3, offers: 84, status: "Active" },
  { name: "FinEdge Capital", visits: 1, offers: 22, status: "NOC pending" },
  { name: "CloudServe India", visits: 2, offers: 31, status: "Shortlisting" },
];

export function CampusOverviewBottom() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Your campus hiring funnel</CardTitle>
          <p className="text-sm text-muted-foreground">
            Conversion across all live drives this academic year.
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
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500"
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
            <CardTitle className="text-base font-semibold">Recruiter activity</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Partners engaged with your campus this quarter.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="shrink-0 text-purple-400">
            <Link to="/dashboard/campus/recruiters">CRM</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {recruiterPulse.map((r) => (
            <div
              key={r.name}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 bg-secondary/15 px-3 py-2.5"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{r.name}</p>
                <p className="text-xs text-muted-foreground">
                  {r.visits} visits · {r.offers} offers
                </p>
              </div>
              <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 text-xs font-medium text-purple-400">
                {r.status}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
