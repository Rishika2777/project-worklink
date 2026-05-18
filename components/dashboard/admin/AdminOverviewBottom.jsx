import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const departments = [
  { name: "Computer Science", score: 88 },
  { name: "Electronics & Comm.", score: 76 },
  { name: "Mechanical", score: 71 },
  { name: "Civil", score: 64 },
];

const funnel = [
  { stage: "Applied", count: 1840 },
  { stage: "Shortlisted", count: 920 },
  { stage: "Interview", count: 410 },
  { stage: "Offer", count: 156 },
];

export function AdminOverviewBottom() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border/80 bg-card">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Department health</CardTitle>
          <p className="text-sm text-muted-foreground">
            Readiness index blended from assessments and mock interviews.
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          {departments.map((d) => (
            <div key={d.name}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-medium text-foreground">{d.name}</span>
                <span className="text-muted-foreground">{d.score}%</span>
              </div>
              <Progress value={d.score} className="h-2 bg-secondary" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Hiring funnel</CardTitle>
          <p className="text-sm text-muted-foreground">Aggregate across active drives this month.</p>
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
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-chart-2 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {i < funnel.length - 1 && (
                    <div className="mx-auto my-1 h-3 w-px bg-border" aria-hidden />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
