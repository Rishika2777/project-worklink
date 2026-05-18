import {
  AlertTriangle,
  CalendarRange,
  GraduationCap,
  Target,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const metrics = [
  {
    id: "readiness",
    label: "Placement readiness",
    value: "78%",
    sub: "Institution-wide cohort index",
    icon: TrendingUp,
    card: "border-sky-500/25 bg-gradient-to-br from-sky-500/30 via-sky-950/50 to-zinc-950",
    orb: "bg-sky-400/25",
    iconWrap: "bg-sky-400/15 text-sky-300 ring-sky-400/20",
    chip: "text-sky-200 bg-sky-500/20",
    chipText: "+4.1% this month",
  },
  {
    id: "eligible",
    label: "Eligible students",
    value: "2,184",
    sub: "Cleared for current drive season",
    icon: GraduationCap,
    card: "border-violet-500/25 bg-gradient-to-br from-violet-500/28 via-violet-950/45 to-zinc-950",
    orb: "bg-violet-400/20",
    iconWrap: "bg-violet-400/15 text-violet-300 ring-violet-400/20",
    chip: "text-violet-200 bg-violet-500/20",
    chipText: "+142 vs last term",
  },
  {
    id: "drives",
    label: "Live placement drives",
    value: "6",
    sub: "2 assessments scheduled this week",
    icon: CalendarRange,
    card: "border-cyan-500/25 bg-gradient-to-br from-cyan-500/28 via-cyan-950/40 to-zinc-950",
    orb: "bg-cyan-400/20",
    iconWrap: "bg-cyan-400/15 text-cyan-300 ring-cyan-400/20",
    chip: "text-cyan-200 bg-cyan-500/20",
    chipText: "2 starting this week",
  },
  {
    id: "offers",
    label: "Offers accepted",
    value: "312",
    sub: "18 pending document upload",
    icon: Target,
    card: "border-emerald-500/25 bg-gradient-to-br from-emerald-500/28 via-emerald-950/40 to-zinc-950",
    orb: "bg-emerald-400/20",
    iconWrap: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/20",
    chip: "text-emerald-200 bg-emerald-500/20",
    chipText: "YTD accepted",
  },
];

export function CampusOverviewKpiCards() {
  return (
    <section aria-label="Campus placement snapshot">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Card
              key={m.id}
              className={cn(
                "relative overflow-hidden border shadow-md transition-shadow hover:shadow-lg",
                m.card
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute -right-8 -top-10 size-32 rounded-full blur-3xl",
                  m.orb
                )}
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent"
                aria-hidden
              />

              <CardContent className="relative flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "flex size-11 items-center justify-center rounded-2xl ring-1 ring-inset backdrop-blur-sm",
                      m.iconWrap
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide",
                      m.chip
                    )}
                  >
                    {m.chipText}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {m.label}
                  </p>
                  <p className="mt-1 text-3xl font-bold tabular-nums tracking-tight text-white">
                    {m.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{m.sub}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-4 overflow-hidden border border-red-500/20 bg-gradient-to-r from-red-950/40 via-zinc-950 to-zinc-950 shadow-sm">
        <CardContent className="relative flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400 ring-1 ring-red-500/25">
            <AlertTriangle className="size-4" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">47 students need intervention</p>
            <p className="mt-0.5 text-xs text-zinc-400">
              CSE-A DSA readiness below Google drive cutoff — assign refresher before Wednesday
              assessment.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-400 ring-1 ring-red-500/20">
            Action required
          </span>
        </CardContent>
      </Card>
    </section>
  );
}
