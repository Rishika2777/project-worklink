import { Link } from "react-router-dom";
import {
  Sparkles,
  Download,
  ListChecks,
  Lightbulb,
  TrendingUp,
  Award,
  Briefcase,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const benchmarkData = [
  { name: "DSA", you: 98, avg: 64 },
  { name: "Cloud", you: 92, avg: 51 },
];

const placementSteps = [
  { company: "Google", status: "Technical round 3", tone: "bg-primary/20 text-primary" },
  { company: "Microsoft", status: "Interview scheduled", tone: "bg-purple-500/20 text-purple-400" },
  { company: "Zomato", status: "Resume shortlisted", tone: "bg-muted text-muted-foreground" },
  { company: "Stripe", status: "Offer predicted", tone: "bg-emerald-500/15 text-emerald-400" },
];

const activity = [
  { title: "AWS Cloud Master Assessment", detail: "Scored 94%", when: "2 days ago", icon: Award },
  { title: "Applied to NVIDIA SDE II", detail: "Application sent", when: "4 days ago", icon: Briefcase },
  { title: "System Design Hackathon", detail: "1st place winner", when: "1 week ago", icon: Calendar },
];

function ReadinessRing({ value }) {
  const size = 96;
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-border"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-primary"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold tabular-nums">{value}%</span>
        <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
          readiness
        </span>
      </div>
    </div>
  );
}

function PlaceholderPanel({ title }) {
  return (
    <Card className="border-border/80 bg-card/80">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          This section is a shell for the full student profile module — wire data when backend is ready.
        </p>
      </CardContent>
    </Card>
  );
}

export function StudentOverviewPage() {
  return (
    <main className="flex-1 space-y-4 overflow-x-hidden overflow-y-auto bg-secondary/15 p-3 sm:space-y-6 sm:p-4 md:p-6">
      <Card className="overflow-hidden border-border/80 bg-gradient-to-br from-card via-card to-primary/5 shadow-lg">
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
            <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
              <div className="relative shrink-0">
                <Avatar className="size-14 ring-2 ring-primary/40 sm:size-16 md:size-20">
                  <AvatarImage src="" alt="Arjun Mehta" />
                  <AvatarFallback className="bg-primary/20 text-lg font-semibold text-primary">AM</AvatarFallback>
                </Avatar>
                <span className="absolute -bottom-1 -right-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground shadow">
                  840
                </span>
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <div className="min-w-0">
                  <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl md:text-3xl">
                    Arjun Mehta
                  </h1>
                  <p className="text-xs text-muted-foreground sm:text-sm">Computer Science, IIT Bombay</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["React", "Python", "AWS", "Machine Learning"].map((t) => (
                    <Badge key={t} variant="secondary" className="border-border/60 bg-secondary/60">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col gap-4 border-t border-border/40 pt-4 sm:border-t-0 sm:pt-0 lg:w-auto lg:max-w-md xl:max-w-none">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
                <ReadinessRing value={84} />
                <div className="w-full min-w-0 space-y-2 sm:flex-1">
                  <div className="rounded-xl border border-primary/25 bg-primary/10 px-3 py-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-primary">AI employability label</p>
                    <p className="text-sm font-semibold text-foreground">Top 1% · High potential</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Profile completion</span>
                      <span className="tabular-nums text-foreground">92%</span>
                    </div>
                    <Progress value={92} className="h-2 bg-secondary" />
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end lg:flex-col xl:flex-row">
                <Button
                  type="button"
                  className="h-11 w-full gap-2 rounded-xl border-0 bg-[#2a2a2a] px-4 font-medium text-white shadow-none hover:bg-[#333333] hover:text-white sm:w-auto sm:min-w-[10rem] sm:px-5"
                >
                  <Download className="size-4 shrink-0 opacity-90" />
                  Download resume
                </Button>
                <Button
                  type="button"
                  className="h-11 w-full gap-2 rounded-xl border-0 bg-gradient-to-br from-[#6366f1] to-[#4f46e5] px-4 font-bold text-white shadow-[0_4px_24px_-4px_rgba(99,102,241,0.65)] hover:brightness-110 hover:shadow-[0_6px_28px_-4px_rgba(99,102,241,0.75)] sm:w-auto sm:min-w-[10rem] sm:px-5"
                >
                  <ListChecks className="size-4 shrink-0 opacity-95" />
                  Shortlist for Drive
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-border/60 pt-3 sm:mt-6 sm:pt-4">
            <Tabs defaultValue="overview" className="w-full min-w-0">
              <div className="-mx-1 flex items-center gap-0 border-b border-border/60 pb-px sm:mx-0">
                <div className="scrollbar-hide flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain pr-1 sm:pr-0">
                  <TabsList className="inline-flex h-auto min-w-min flex-nowrap gap-0 bg-transparent p-0">
                    {["overview", "skills", "projects", "resume", "certifications", "placements"].map((id) => (
                      <TabsTrigger
                        key={id}
                        value={id}
                        className="shrink-0 rounded-none border-b-2 border-transparent px-2.5 py-2.5 text-xs capitalize text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none sm:px-3 sm:text-sm"
                      >
                        {id}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <Link
                    to="/dashboard/student/assessments"
                    className={cn(
                      "shrink-0 self-stretch whitespace-nowrap border-b-2 border-transparent px-2.5 py-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground sm:px-3 sm:text-sm",
                      "inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    )}
                  >
                    Assessments
                  </Link>
                </div>
              </div>

              <TabsContent value="overview" className="mt-4 space-y-4 outline-none sm:mt-6 sm:space-y-6">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <Card className="border-border/80 bg-card/90 shadow-md md:col-span-2 xl:col-span-1">
                    <CardHeader className="flex flex-col gap-1 space-y-0 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                      <CardTitle className="flex items-center gap-2 text-base font-semibold">
                        <Sparkles className="size-4 shrink-0 text-primary" />
                        AI career summary
                      </CardTitle>
                      <span className="text-[11px] text-muted-foreground sm:text-right">Generated 2h ago</span>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Arjun shows exceptional depth in distributed systems and cloud-native patterns with a{" "}
                        <span className="font-medium text-foreground">9.4 CGPA</span>. Interview feedback highlights
                        clarity under pressure; the next leverage point is advanced system design for Tier-1 backend
                        roles.
                      </p>
                      <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                        {[
                          { k: "Cognitive score", v: "98/100" },
                          { k: "Soft skills", v: "92/100" },
                          { k: "Domain proficiency", v: "95/100" },
                        ].map((x) => (
                          <div key={x.k} className="rounded-lg border border-border/60 bg-secondary/30 p-2.5 text-center sm:p-2">
                            <p className="text-[10px] font-medium leading-tight text-muted-foreground">{x.k}</p>
                            <p className="mt-1 text-sm font-bold tabular-nums text-foreground">{x.v}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 bg-card/90 shadow-md xl:col-span-1">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold">Activity feed</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {activity.map((a) => {
                        const Icon = a.icon;
                        return (
                          <div key={a.title} className="flex gap-3">
                            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                              <Icon className="size-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground">{a.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {a.detail} · {a.when}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 bg-card/90 shadow-md xl:col-span-1">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base font-semibold">
                        <Sparkles className="size-4 text-purple-400" />
                        Career Copilot
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-xl border border-border/70 bg-secondary/25 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Recommended path
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">Advanced system design</p>
                        <p className="mt-1 text-xs text-muted-foreground">CAP theorem, sharding, hot partitions</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Predicted match
                        </p>
                        <ul className="mt-2 space-y-2">
                          {[
                            { name: "NVIDIA", pct: 98 },
                            { name: "Stripe", pct: 96 },
                            { name: "Google", pct: 92 },
                          ].map((c) => (
                            <li
                              key={c.name}
                              className="flex items-center justify-between rounded-lg border border-border/50 bg-card/50 px-3 py-2 text-sm"
                            >
                              <span className="font-medium">{c.name}</span>
                              <span className="tabular-nums text-primary">{c.pct}%</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <Card className="border-border/80 bg-card/90 shadow-md">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold">Placement journey</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-3 overflow-x-auto overflow-y-hidden pb-1 [-webkit-overflow-scrolling:touch] sm:flex-wrap sm:overflow-x-visible">
                        {placementSteps.map((s) => (
                          <div
                            key={s.company}
                            className={cn(
                              "min-w-[9.5rem] shrink-0 snap-start rounded-xl border border-border/60 p-3 sm:min-w-[140px] sm:flex-1 sm:snap-none",
                              s.tone
                            )}
                          >
                            <p className="text-sm font-bold">{s.company}</p>
                            <p className="mt-1 text-xs opacity-90">{s.status}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 bg-card/90 shadow-md">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold">Readiness</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-3 text-sm font-medium text-foreground">
                        Ready for technical round 2
                      </div>
                      <div className="flex gap-2 rounded-lg border border-border/60 bg-secondary/20 p-3 text-sm text-muted-foreground">
                        <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-400" />
                        <p>
                          <span className="font-medium text-foreground">Advice:</span> Prepare for deep-dives into AWS
                          Lambda and cold-start optimizations.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <Card className="border-border/80 bg-card/90 shadow-md">
                    <CardHeader className="flex flex-col gap-2 space-y-0 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <CardTitle className="text-base font-semibold">Benchmarking analysis</CardTitle>
                      <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground sm:gap-3">
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 shrink-0 rounded-full bg-primary" /> Arjun
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 shrink-0 rounded-full bg-chart-4" /> Campus avg
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="h-52 pt-2 sm:h-56">
                      <div className="h-full w-full min-w-0">
                        <ResponsiveContainer width="100%" height="100%" minHeight={200}>
                        <BarChart data={benchmarkData} layout="vertical" margin={{ left: 4, right: 4, top: 4, bottom: 4 }}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" horizontal={false} />
                          <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                          <YAxis
                            type="category"
                            dataKey="name"
                            width={48}
                            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                          />
                          <Tooltip
                            cursor={{ fill: "var(--muted)", opacity: 0.15 }}
                            contentStyle={{
                              background: "var(--card)",
                              border: "1px solid var(--border)",
                              borderRadius: "8px",
                              fontSize: "12px",
                            }}
                          />
                          <Bar dataKey="you" name="You" fill="var(--color-primary, oklch(0.65 0.25 285))" radius={[0, 4, 4, 0]} barSize={10} />
                          <Bar dataKey="avg" name="Campus avg" fill="var(--color-chart-4, oklch(0.7 0.22 300))" radius={[0, 4, 4, 0]} barSize={10} />
                        </BarChart>
                      </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/80 bg-card/90 shadow-md">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold uppercase tracking-wide text-muted-foreground">
                        Success forecast
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-end">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold tabular-nums text-foreground sm:text-5xl">92%</span>
                          <span className="flex items-center gap-1 text-sm font-semibold text-emerald-400">
                            <TrendingUp className="size-4 shrink-0" />4%
                          </span>
                        </div>
                        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                          Probability of Tier-1 placement by end of Q3.
                        </p>
                      </div>
                      <div className="flex max-w-full flex-1 items-end justify-start gap-0.5 overflow-x-auto pb-1 sm:justify-end sm:gap-1 sm:pb-0 sm:overflow-visible">
                        {[40, 52, 48, 61, 58, 70, 78, 85, 88, 92].map((h, i) => (
                          <div
                            key={i}
                            className="w-2.5 shrink-0 rounded-t-sm bg-gradient-to-t from-primary/20 to-primary sm:w-4"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="skills" className="mt-6">
                <PlaceholderPanel title="Skills" />
              </TabsContent>
              <TabsContent value="projects" className="mt-6">
                <PlaceholderPanel title="Projects" />
              </TabsContent>
              <TabsContent value="resume" className="mt-6">
                <PlaceholderPanel title="Resume" />
              </TabsContent>
              <TabsContent value="certifications" className="mt-6">
                <PlaceholderPanel title="Certifications" />
              </TabsContent>
              <TabsContent value="placements" className="mt-6">
                <PlaceholderPanel title="Placements" />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
