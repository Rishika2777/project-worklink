import { Briefcase, CalendarRange, Target, UserCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const metrics = [
  {
    id: "drives",
    label: "Live drives",
    value: "3",
    sub: "2 campus visits this month",
    icon: CalendarRange,
    card: "border-sky-500/25 bg-gradient-to-br from-sky-500/30 via-sky-950/50 to-zinc-950",
    orb: "bg-sky-400/25",
    iconWrap: "bg-sky-400/15 text-sky-300 ring-sky-400/20",
    chip: "text-sky-200 bg-sky-500/20",
    chipText: "Active now",
  },
  {
    id: "shortlisted",
    label: "Shortlisted",
    value: "48",
    sub: "+12 this week",
    icon: UserCheck,
    card: "border-violet-500/25 bg-gradient-to-br from-violet-500/28 via-violet-950/45 to-zinc-950",
    orb: "bg-violet-400/20",
    iconWrap: "bg-violet-400/15 text-violet-300 ring-violet-400/20",
    chip: "text-violet-200 bg-violet-500/20",
    chipText: "Pipeline",
  },
  {
    id: "pipeline",
    label: "In pipeline",
    value: "126",
    sub: "Across 4 campuses",
    icon: Target,
    card: "border-cyan-500/25 bg-gradient-to-br from-cyan-500/28 via-cyan-950/40 to-zinc-950",
    orb: "bg-cyan-400/20",
    iconWrap: "bg-cyan-400/15 text-cyan-300 ring-cyan-400/20",
    chip: "text-cyan-200 bg-cyan-500/20",
    chipText: "4 campuses",
  },
  {
    id: "offers",
    label: "Offers",
    value: "9",
    sub: "Q2 hiring cycle",
    icon: Briefcase,
    card: "border-emerald-500/25 bg-gradient-to-br from-emerald-500/28 via-emerald-950/40 to-zinc-950",
    orb: "bg-emerald-400/20",
    iconWrap: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/20",
    chip: "text-emerald-200 bg-emerald-500/20",
    chipText: "YTD",
  },
];

export function CompanyOverviewKpiCards() {
  return (
    <section aria-label="Hiring snapshot">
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
    </section>
  );
}
