import { Calendar, MapPin, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const drives = [
  {
    id: 1,
    company: "TechNova Systems",
    type: "Assessment + interviews",
    when: "12 Feb · 09:00 – 17:00",
    venue: "Main auditorium + Lab C",
    students: 140,
    status: "confirmed",
  },
  {
    id: 2,
    company: "FinEdge Analytics",
    type: "Pre-placement talk",
    when: "18 Feb · 15:00",
    venue: "Seminar hall B",
    students: 220,
    status: "pending",
  },
  {
    id: 3,
    company: "Orbit Mobility",
    type: "Virtual drive · round 1",
    when: "22 Feb · Online",
    venue: "Zoom bridge (TPO hosted)",
    students: 95,
    status: "draft",
  },
];

export function CampusDrivesPage() {
  return (
    <main className="flex-1 space-y-6 overflow-auto bg-secondary/20 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Placement drive management</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Institution OS scope from the vision doc: <strong className="text-foreground">placement drive management</strong>{" "}
            — eligibility, assessments, interviews, and outcomes. Status here reflects campus-side readiness (demo).
          </p>
        </div>
        <Button className="shrink-0 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">Add drive slot</Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {drives.map((d) => (
          <Card key={d.id} className="border-border/80 bg-card shadow-md">
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
              <div className="min-w-0">
                <CardTitle className="text-lg font-semibold leading-tight">{d.company}</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">{d.type}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
                  d.status === "confirmed" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                  d.status === "pending" && "bg-amber-500/15 text-amber-800 dark:text-amber-300",
                  d.status === "draft" && "bg-muted text-muted-foreground"
                )}
              >
                {d.status}
              </span>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4 text-purple-400" aria-hidden />
                  {d.when}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-purple-400" aria-hidden />
                  {d.venue}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-4 text-purple-400" aria-hidden />
                  {d.students} students rostered
                </span>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-border/60 pt-3">
                <Button size="sm" variant="secondary">
                  Edit logistics
                </Button>
                <Button size="sm" variant="outline">
                  Notify batch
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
