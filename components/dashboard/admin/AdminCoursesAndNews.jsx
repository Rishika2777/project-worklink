import * as React from "react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { Building2, Briefcase, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

const STAKEHOLDER_META = {
  campus: {
    label: "Campus",
    title: "Campus drive throughput",
    description: "Completed placement drives vs scheduled — by institution network.",
    Icon: Building2,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(var(--chart-2))",
  },
  company: {
    label: "Company",
    title: "Recruiter pipeline",
    description: "Shortlists, interviews, and offers initiated through employer accounts.",
    Icon: Briefcase,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(var(--chart-4))",
  },
  student: {
    label: "Student",
    title: "Placement velocity",
    description: "Offers accepted and onboarding milestones across the student cohort.",
    Icon: GraduationCap,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(var(--primary))",
  },
};

const PERIODS = [
  { id: "day", label: "Day" },
  { id: "month", label: "Month" },
  { id: "year", label: "Year" },
];

function seriesFor(period, stakeholder) {
  const bump = stakeholder === "campus" ? 0 : stakeholder === "company" ? 7 : 14;
  if (period === "day") {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((name, i) => ({
      name,
      value: 32 + bump + i * 9 + (i % 2) * 4,
      highlight: i === days.length - 1,
    }));
  }
  if (period === "month") {
    const months = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
    return months.map((name, i) => ({
      name,
      value: 48 + bump + i * 11 + (i === 2 ? -6 : 0),
      highlight: name === "Jan",
    }));
  }
  const years = ["2022", "2023", "2024", "2025"];
  return years.map((name, i) => ({
    name,
    value: 210 + bump * 3 + i * 58,
    highlight: i === years.length - 1,
  }));
}

const chartConfig = {
  value: { label: "Activity", color: "hsl(var(--primary))" },
};

const newsPages = [
  {
    id: 1,
    source: "campus",
    title: "Campus placement calendar",
    lines: [
      "New employer sessions are scheduled for next week — share with final-year cohorts.",
      "Placement office hours moved to Block A, Room 204 this Friday.",
    ],
  },
  {
    id: 2,
    source: "company",
    title: "Recruiter network",
    lines: [
      "TechNova posted 12 new roles — eligibility filters updated for CSE & IT.",
      "Drive shortlists for the fintech cohort will publish Monday 10:00 IST.",
    ],
  },
  {
    id: 3,
    source: "student",
    title: "Student activity",
    lines: [
      "Mock interview slots for the Google drive are filling quickly.",
      "Reminder: upload updated resumes before Sunday midnight.",
    ],
  },
];

const SOURCE_COPY = {
  campus: {
    badge: "Campus feed",
    origin: "Campus TPO & placement workspace",
    detail: "Updates posted by campus admins and syndicated into this overview.",
  },
  company: {
    badge: "Company feed",
    origin: "Recruiter & employer accounts",
    detail: "Notices from hiring managers and drive coordinators on the company portal.",
  },
  student: {
    badge: "Student feed",
    origin: "Student app & cohort channels",
    detail: "Reminders, deadlines, and alerts generated from student-facing workflows.",
  },
};

function SourceBadge({ source }) {
  const meta = STAKEHOLDER_META[source];
  const copy = SOURCE_COPY[source];
  const Icon = meta.Icon;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm backdrop-blur-sm">
        <Icon className="size-3.5 shrink-0 text-white" aria-hidden />
        {copy.badge}
      </span>
    </div>
  );
}

export function AdminCoursesAndNews() {
  const [stakeholder, setStakeholder] = React.useState("student");
  const [period, setPeriod] = React.useState("month");
  const [newsApi, setNewsApi] = React.useState();
  const [newsPage, setNewsPage] = React.useState(0);

  const chartData = React.useMemo(
    () => seriesFor(period, stakeholder),
    [period, stakeholder]
  );
  const sm = STAKEHOLDER_META[stakeholder];

  React.useEffect(() => {
    if (!newsApi) return;
    const onSelect = () => setNewsPage(newsApi.selectedScrollSnap());
    onSelect();
    newsApi.on("select", onSelect);
    return () => newsApi.off("select", onSelect);
  }, [newsApi]);

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="flex flex-col gap-4 space-y-0 pb-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-lg font-semibold text-foreground">{sm.title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed">{sm.description}</CardDescription>
          </div>
          <div
            className="flex shrink-0 flex-wrap gap-1 rounded-full border border-border/80 bg-muted/40 p-1"
            role="tablist"
            aria-label="View by stakeholder"
          >
            {(Object.keys(STAKEHOLDER_META)).map((key) => {
              const m = STAKEHOLDER_META[key];
              const Icon = m.Icon;
              const active = stakeholder === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStakeholder(key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-background/80 hover:text-foreground"
                  )}
                >
                  <Icon className="size-3.5 opacity-90" aria-hidden />
                  {m.label}
                </button>
              );
            })}
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-0">
          <div className="flex flex-wrap items-center justify-end gap-1 rounded-full border border-border/80 bg-muted/30 p-1">
            {PERIODS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriod(p.id)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  period === p.id
                    ? "bg-primary/20 text-foreground shadow-inner ring-1 ring-primary/35"
                    : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <ChartContainer config={chartConfig} className="aspect-auto h-[min(280px,42vw)] w-full min-h-[220px]">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis hide domain={["dataMin - 8", "dataMax + 12"]} />
              <ChartTooltip cursor={{ fill: "hsl(var(--muted) / 0.2)" }} content={<ChartTooltipContent />} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={48}>
                {chartData.map((entry, i) => (
                  <Cell key={`cell-${i}`} fill={entry.highlight ? sm.barActive : sm.barMuted} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Demo time series — connect your analytics API to stream live campus, company, and student metrics.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="space-y-2 pb-3">
          <CardTitle className="text-lg font-semibold text-foreground">News &amp; updates</CardTitle>
          <CardDescription>
            Items are labeled by origin:{" "}
            <span className="font-medium text-foreground">campus</span>,{" "}
            <span className="font-medium text-foreground">company</span>, or{" "}
            <span className="font-medium text-foreground">student</span> channels. Each slide shows which feed it
            came from and how it entered the admin digest.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-hidden rounded-xl ring-1 ring-primary/30">
            <Carousel setApi={setNewsApi} opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-0">
                {newsPages.map((page) => {
                  const origin = SOURCE_COPY[page.source];
                  return (
                    <CarouselItem key={page.id} className="pl-0 basis-full">
                      <div className="min-h-[200px] bg-gradient-to-br from-primary via-primary/90 to-chart-2 px-5 py-5 sm:px-6 sm:py-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <SourceBadge source={page.source} />
                            <h3 className="mt-3 text-base font-semibold text-primary-foreground">{page.title}</h3>
                          </div>
                        </div>
                        <p className="mt-2 text-xs font-medium text-primary-foreground/85">{origin.origin}</p>
                        <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">{origin.detail}</p>
                        <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-primary-foreground/90">
                          {page.lines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
            <div className="flex items-center justify-center gap-2 border-t border-primary-foreground/15 bg-primary/95 py-3">
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded border border-primary-foreground/30 text-primary-foreground transition hover:bg-primary-foreground/10"
                onClick={() => newsApi?.scrollPrev()}
                aria-label="Previous news"
              >
                <ChevronLeft className="size-4" />
              </button>
              {newsPages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => newsApi?.scrollTo(i)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded border text-xs font-medium text-primary-foreground transition",
                    newsPage === i
                      ? "border-primary-foreground bg-primary-foreground/20"
                      : "border-primary-foreground/25 hover:bg-primary-foreground/10"
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded border border-primary-foreground/30 text-primary-foreground transition hover:bg-primary-foreground/10"
                onClick={() => newsApi?.scrollNext()}
                aria-label="Next news"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
