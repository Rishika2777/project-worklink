import * as React from "react";
import { Link } from "react-router-dom";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import {
  ArrowRight,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  PieChart,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

const VIEW_META = {
  drives: {
    label: "Drives",
    title: "Placement drive throughput",
    description: "Scheduled vs completed milestones across your active calendar.",
    Icon: CalendarRange,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(280 70% 60%)",
  },
  departments: {
    label: "Departments",
    title: "Department readiness",
    description: "Average readiness score by programme (demo aggregate).",
    Icon: PieChart,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(var(--primary))",
  },
  students: {
    label: "Students",
    title: "Student pipeline",
    description: "Eligible → shortlisted → interview → offer conversion.",
    Icon: LayoutGrid,
    barMuted: "hsl(var(--muted) / 0.42)",
    barActive: "hsl(var(--chart-4))",
  },
};

const PERIODS = [
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
  { id: "term", label: "Term" },
];

function chartSeries(view, period) {
  if (view === "departments") {
    return [
      { name: "CSE", value: 88, highlight: true },
      { name: "ECE", value: 76, highlight: false },
      { name: "IT", value: 82, highlight: false },
      { name: "Mech", value: 71, highlight: false },
    ];
  }
  if (view === "students") {
    return [
      { name: "Eligible", value: 2184, highlight: false },
      { name: "Shortlisted", value: 920, highlight: false },
      { name: "Interview", value: 410, highlight: false },
      { name: "Offer", value: 312, highlight: true },
    ];
  }
  const labels =
    period === "week"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : period === "month"
        ? ["W1", "W2", "W3", "W4"]
        : ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
  return labels.map((name, i) => ({
    name,
    value: 12 + i * 4 + (period === "term" && i > 3 ? 8 : 0),
    highlight: i === labels.length - 1,
  }));
}

const chartConfig = { value: { label: "Activity", color: "hsl(280 70% 60%)" } };

const announcements = [
  {
    id: 1,
    title: "TechNova assessment — Wed",
    lines: [
      "Lab block C · 140 students rostered. Invigilator list synced to faculty view.",
      "Upload NOC for FinEdge drive by Tuesday EOD.",
    ],
  },
  {
    id: 2,
    title: "Resume clinic — Fri",
    lines: [
      "Open drop-in for ECE & IT batches, 2–5 PM.",
      "12 students flagged at risk in CSE-A — DSA refresher recommended before Google drive.",
    ],
  },
  {
    id: 3,
    title: "Recruiter sync",
    lines: [
      "TechNova posted 12 new roles — eligibility filters updated for CSE & IT.",
      "Placement AI summary available in institutional reports.",
    ],
  },
];

const shortcuts = [
  {
    label: "Student intelligence grid",
    desc: "Operational analytics, AI columns, and bulk actions",
    to: "/dashboard/campus/students",
  },
  {
    label: "Department analytics",
    desc: "Readiness vs recruiter demand by programme",
    to: "/dashboard/campus/departments",
  },
  {
    label: "Drive management",
    desc: "Eligibility, assessments, interviews, outcomes",
    to: "/dashboard/campus/drives",
  },
  {
    label: "Recruiter CRM",
    desc: "Partnerships, hiring history, recruiter intelligence",
    to: "/dashboard/campus/recruiters",
  },
];

export function CampusCommandCenterMain() {
  const [view, setView] = React.useState("drives");
  const [period, setPeriod] = React.useState("month");
  const [newsApi, setNewsApi] = React.useState();
  const [newsPage, setNewsPage] = React.useState(0);

  const meta = VIEW_META[view];
  const ViewIcon = meta.Icon;
  const chartData = React.useMemo(() => chartSeries(view, period), [view, period]);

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
            <CardTitle className="text-lg font-semibold text-foreground">{meta.title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed">{meta.description}</CardDescription>
          </div>
          <div
            className="flex shrink-0 flex-wrap gap-1 rounded-full border border-border/80 bg-muted/40 p-1"
            role="tablist"
            aria-label="Analytics view"
          >
            {Object.keys(VIEW_META).map((key) => {
              const m = VIEW_META[key];
              const Icon = m.Icon;
              const active = view === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-sm"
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
          {view === "drives" ? (
            <div className="flex flex-wrap items-center justify-end gap-1 rounded-full border border-border/80 bg-muted/30 p-1">
              {PERIODS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPeriod(p.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    period === p.id
                      ? "bg-purple-500/20 text-foreground ring-1 ring-purple-500/35"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          ) : null}

          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[min(260px,40vw)] w-full min-h-[200px]"
          >
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis hide domain={["dataMin - 8", "dataMax + 12"]} />
              <ChartTooltip
                cursor={{ fill: "hsl(var(--muted) / 0.2)" }}
                content={<ChartTooltipContent />}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={48}>
                {chartData.map((entry, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={entry.highlight ? meta.barActive : meta.barMuted}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <ViewIcon className="size-3.5 text-purple-400" aria-hidden />
            Demo metrics — connect placement APIs for live campus data.
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Placement announcements</CardTitle>
          <CardDescription>TPO digest, drive alerts, and cohort reminders for this week.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-hidden rounded-xl ring-1 ring-purple-500/30">
            <Carousel setApi={setNewsApi} opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-0">
                {announcements.map((page) => (
                  <CarouselItem key={page.id} className="basis-full pl-0">
                    <div className="min-h-[180px] bg-gradient-to-br from-chart-2 via-sky-600 to-cyan-600 px-5 py-5 sm:px-6">
                      <h3 className="text-base font-semibold text-white">{page.title}</h3>
                      <div className="mt-4 space-y-2 text-sm leading-relaxed text-white/90">
                        {page.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <div className="flex items-center justify-center gap-2 border-t border-white/15 bg-purple-500/95 py-3">
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded border border-white/30 text-white hover:bg-white/10"
                onClick={() => newsApi?.scrollPrev()}
                aria-label="Previous"
              >
                <ChevronLeft className="size-4" />
              </button>
              {announcements.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => newsApi?.scrollTo(i)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded border text-xs font-medium text-white",
                    newsPage === i
                      ? "border-white bg-white/20"
                      : "border-white/25 hover:bg-white/10"
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded border border-white/30 text-white hover:bg-white/10"
                onClick={() => newsApi?.scrollNext()}
                aria-label="Next"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Quick actions</CardTitle>
          <CardDescription>Jump into the modules you use every placement season.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {shortcuts.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-secondary/20 px-4 py-3.5 transition-colors hover:border-purple-500/40 hover:bg-purple-500/5"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground group-hover:text-purple-400">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-purple-400 opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
