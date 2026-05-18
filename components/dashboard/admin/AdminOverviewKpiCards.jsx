import {
  Building2,
  Briefcase,
  GraduationCap,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Demo KPIs — swap for API data when backend is wired. */
const overviewKpis = {
  studentRegistrations: {
    value: "18,426",
    label: "Student registrations",
    hint: "Active profiles across all linked campuses",
    delta: "+6.2%",
    deltaLabel: "vs last 30 days",
    positive: true,
  },
  campusRegistrations: {
    value: "42",
    label: "Campus registrations",
    hint: "Institutions onboarded or in pilot",
    delta: "+3",
    deltaLabel: "new this quarter",
    positive: true,
  },
  topCompany: {
    name: "TechNova Systems",
    hint: "Most drive invites & accepted offers YTD",
    metrics: [
      { k: "Drives hosted", v: "28" },
      { k: "Offers extended", v: "412" },
      { k: "Avg. package (LPA)", v: "14.2" },
    ],
  },
  topCourses: {
    hint: "Weighted by ratings, completions & placement outcomes",
    items: [
      { name: "Full-stack & cloud capstone", score: "4.9", enrollments: "2.1k" },
      { name: "DSA for product interviews", score: "4.85", enrollments: "3.4k" },
      { name: "Behavioural & HR readiness", score: "4.8", enrollments: "1.8k" },
    ],
  },
  regions: {
    hint: "Share of activity in the last 90 days",
    campus: [{ region: "Bengaluru cluster", pct: "26%" }, { region: "Hyderabad", pct: "19%" }],
    company: [{ region: "NCR (recruiter HQs)", pct: "31%" }, { region: "Mumbai metro", pct: "22%" }],
    student: [{ region: "Andhra Pradesh & Telangana", pct: "24%" }, { region: "Tamil Nadu", pct: "21%" }],
  },
};

function DeltaBadge({ children, positive }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-xs font-medium",
        positive
          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
          : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
      )}
    >
      <TrendingUp className={cn("size-3", !positive && "rotate-180")} aria-hidden />
      {children}
    </span>
  );
}

export function AdminOverviewKpiCards() {
  const s = overviewKpis.studentRegistrations;
  const c = overviewKpis.campusRegistrations;
  const co = overviewKpis.topCompany;
  const courses = overviewKpis.topCourses;
  const geo = overviewKpis.regions;

  return (
    <section className="w-full" aria-label="Platform overview metrics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <Card className="border-border/80 bg-card shadow-md">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <div className="rounded-lg bg-primary/10 p-2">
                <Users className="size-4 text-primary" aria-hidden />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">{s.value}</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{s.hint}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <DeltaBadge positive={s.positive}>{s.delta}</DeltaBadge>
              <span className="text-xs text-muted-foreground">{s.deltaLabel}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card shadow-md">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
              <div className="rounded-lg bg-chart-2/15 p-2">
                <Building2 className="size-4 text-chart-2" aria-hidden />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">{c.value}</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{c.hint}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <DeltaBadge positive={c.positive}>{c.delta}</DeltaBadge>
              <span className="text-xs text-muted-foreground">{c.deltaLabel}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card shadow-md">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top company</CardTitle>
              <div className="rounded-lg bg-chart-4/15 p-2">
                <Briefcase className="size-4 text-chart-4" aria-hidden />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <div>
              <p className="text-lg font-semibold leading-snug text-foreground">{co.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{co.hint}</p>
            </div>
            <dl className="grid grid-cols-3 gap-2 border-t border-border/60 pt-3 text-center">
              {co.metrics.map((m) => (
                <div key={m.k} className="min-w-0">
                  <dt className="truncate text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    {m.k}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">{m.v}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card shadow-md">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top rated courses</CardTitle>
              <div className="rounded-lg bg-amber-500/10 p-2">
                <GraduationCap className="size-4 text-amber-600 dark:text-amber-400" aria-hidden />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <p className="text-xs text-muted-foreground">{courses.hint}</p>
            <ol className="space-y-2.5">
              {courses.items.map((item, i) => (
                <li
                  key={item.name}
                  className="flex items-start gap-2 rounded-lg border border-border/50 bg-secondary/20 px-2.5 py-2"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium leading-snug text-foreground">{item.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      <span className="font-semibold text-foreground">{item.score}</span> / 5 ·{" "}
                      {item.enrollments} learners
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card shadow-md sm:col-span-2 lg:col-span-1 xl:col-span-1">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top regions</CardTitle>
              <div className="rounded-lg bg-sky-500/10 p-2">
                <MapPin className="size-4 text-sky-600 dark:text-sky-400" aria-hidden />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <p className="text-xs text-muted-foreground">{geo.hint}</p>
            <div className="space-y-3 text-xs">
              <div>
                <p className="font-semibold text-foreground">By campus</p>
                <ul className="mt-1 space-y-1 text-muted-foreground">
                  {geo.campus.map((row) => (
                    <li key={row.region} className="flex justify-between gap-2">
                      <span className="min-w-0 truncate">{row.region}</span>
                      <span className="shrink-0 font-medium tabular-nums text-foreground">{row.pct}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border/60 pt-2">
                <p className="font-semibold text-foreground">By company</p>
                <ul className="mt-1 space-y-1 text-muted-foreground">
                  {geo.company.map((row) => (
                    <li key={row.region} className="flex justify-between gap-2">
                      <span className="min-w-0 truncate">{row.region}</span>
                      <span className="shrink-0 font-medium tabular-nums text-foreground">{row.pct}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border/60 pt-2">
                <p className="font-semibold text-foreground">By student origin</p>
                <ul className="mt-1 space-y-1 text-muted-foreground">
                  {geo.student.map((row) => (
                    <li key={row.region} className="flex justify-between gap-2">
                      <span className="min-w-0 truncate">{row.region}</span>
                      <span className="shrink-0 font-medium tabular-nums text-foreground">{row.pct}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
