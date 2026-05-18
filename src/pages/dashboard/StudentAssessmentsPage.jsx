import * as React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const speedData = [
  { bucket: "Easy", you: 88, campus: 72 },
  { bucket: "Medium", you: 76, campus: 61 },
  { bucket: "Hard", you: 64, campus: 48 },
];

const languages = [
  { name: "Python", level: "Advanced", value: 98 },
  { name: "Java", level: "Intermediate", value: 72 },
  { name: "C++", level: "Proficient", value: 85 },
];

const skillTags = [
  { label: "Algorithms", size: "lg" },
  { label: "Data structures", size: "md" },
  { label: "Problem solving", size: "md" },
  { label: "Python", size: "sm" },
  { label: "Java", size: "sm" },
  { label: "SQL", size: "sm" },
  { label: "Communication", size: "md" },
];

function ScoreGauge({ value, label, hint }) {
  const gradId = React.useId().replace(/:/g, "");
  const size = 112;
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <Card className="border-border/80 bg-card/90 shadow-md">
      <CardContent className="flex flex-col items-center gap-2 p-4 sm:p-5">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.65 0.25 285)" />
                <stop offset="100%" stopColor="oklch(0.6 0.2 265)" />
              </linearGradient>
            </defs>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              className="stroke-border/80"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold tabular-nums text-foreground">{value}</span>
          </div>
        </div>
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-center text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

function ConsistencyHeatmap() {
  const weeks = 14;
  const days = 7;
  const cells = Array.from({ length: weeks * days }, (_, i) => {
    const t = (i * 17) % 100;
    if (t < 20) return "bg-border/40";
    if (t < 45) return "bg-primary/25";
    if (t < 70) return "bg-primary/45";
    return "bg-primary/70";
  });
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
      {cells.map((cls, i) => (
        <div key={i} className={cn("size-3 rounded-sm sm:size-3.5", cls)} />
      ))}
    </div>
  );
}

export function StudentAssessmentsPage() {
  return (
    <main className="flex-1 space-y-4 overflow-x-hidden overflow-y-auto bg-secondary/15 p-3 sm:space-y-5 sm:p-4 md:p-6">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Student assessments</p>
        <h1 className="mt-1 text-lg font-bold tracking-tight sm:text-xl md:text-2xl">Technical & aptitude intelligence</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Demo layout aligned with the Networkally assessment cockpit — coding depth, aptitude, communication, and AI
          copilot guidance in one view.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 md:grid-cols-3">
        <ScoreGauge value={92} label="Coding score" hint="Top 2% globally" />
        <ScoreGauge value={85} label="Aptitude" hint="Above campus avg (72)" />
        <ScoreGauge value={78} label="Communication" hint="Tier-1 ready" />
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(260px,320px)] xl:items-start xl:gap-5">
        <Card className="min-w-0 border-border/80 bg-card/90 shadow-lg">
          <CardHeader className="space-y-1 pb-2 sm:pb-3">
            <CardTitle className="text-base font-semibold sm:text-lg">Coding analytics</CardTitle>
            <p className="text-xs text-muted-foreground sm:text-sm">Deep-dive into technical proficiency</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid min-w-0 gap-6 md:gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Language proficiency</p>
                <div className="space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{lang.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {lang.level} ·{" "}
                          <span className="tabular-nums font-semibold text-foreground">{lang.value}%</span>
                        </span>
                      </div>
                      <Progress value={lang.value} className="h-2 bg-secondary" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border/60 bg-secondary/30 p-3 text-center">
                    <p className="text-[11px] font-medium text-muted-foreground">Efficiency</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-foreground">94%</p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-secondary/30 p-3 text-center">
                    <p className="text-[11px] font-medium text-muted-foreground">Readability</p>
                    <p className="mt-1 text-xl font-bold tabular-nums text-foreground">88%</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Solve speed vs. campus avg
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">Medium–hard problem mix</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0 text-[10px]">
                    Live benchmark
                  </Badge>
                </div>
                <div className="h-48 w-full min-w-0 sm:h-52">
                  <ResponsiveContainer width="100%" height="100%" minHeight={180}>
                    <BarChart data={speedData} margin={{ top: 8, right: 4, left: -12, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                      <XAxis dataKey="bucket" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <YAxis width={32} domain={[0, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{
                          background: "var(--card)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Bar dataKey="you" name="Arjun" fill="oklch(0.65 0.25 285)" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="campus" name="Campus avg" fill="oklch(0.55 0.18 250)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">32%</span> faster than peers on medium–hard problems.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-secondary/20 p-3 sm:p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Consistency heatmap</p>
              <p className="mt-1 text-xs text-muted-foreground">Practice streak intensity (last 14 weeks)</p>
              <div className="mt-3 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]">
                <div className="inline-block min-w-[300px] sm:min-w-0 sm:w-full">
                  <ConsistencyHeatmap />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <Card className="border-border/80 bg-card/90 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Sparkles className="size-4 text-primary" />
                Career Copilot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Key recommendation:</span> Strengthen system design
                fundamentals to unlock Tier-1 backend roles.
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Predicted readiness
                </p>
                <ul className="mt-2 space-y-2">
                  <li className="flex justify-between text-sm">
                    <span>Fintech firms</span>
                    <span className="font-semibold tabular-nums text-primary">92%</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span>FAANG+</span>
                    <span className="font-semibold tabular-nums text-primary">74%</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border/60 bg-secondary/30 p-3 text-center text-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Global benchmarking</p>
                <p className="mt-1 font-semibold text-foreground">Top 5% in algorithmic efficiency</p>
              </div>
              <Button variant="secondary" className="w-full gap-2 border border-border bg-card/60">
                Full career roadmap
                <ArrowRight className="size-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/80 bg-card/90 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Skill strength cloud</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skillTags.map((t) => (
                  <span
                    key={t.label}
                    className={cn(
                      "rounded-full border border-primary/20 bg-primary/10 font-medium text-primary",
                      t.size === "lg" && "px-4 py-2 text-sm",
                      t.size === "md" && "px-3 py-1.5 text-xs",
                      t.size === "sm" && "px-2.5 py-1 text-[11px]"
                    )}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="min-w-0 border-border/80 bg-card/90 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Aptitude & reasoning</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="relative" style={{ width: 100, height: 100 }}>
              <svg width={100} height={100} className="-rotate-90">
                <circle cx={50} cy={50} r={42} fill="none" className="stroke-border/80" strokeWidth={8} />
                <circle
                  cx={50}
                  cy={50}
                  r={42}
                  fill="none"
                  className="stroke-chart-2"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 42}
                  strokeDashoffset={2 * Math.PI * 42 * (1 - 0.9)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold tabular-nums">90</span>
                <span className="text-[9px] uppercase text-muted-foreground">quant</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Quantitative reasoning</p>
              <p className="mt-1 text-sm text-muted-foreground">Exceptional in probability &amp; expectation</p>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0 border-border/80 bg-card/90 shadow-md">
          <CardHeader className="flex flex-col gap-2 space-y-0 pb-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base font-semibold leading-snug">Communication (AI analysis)</CardTitle>
            <Badge className="w-fit bg-purple-500/20 text-[10px] text-purple-400">Real-time analysis</Badge>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="text-4xl font-bold tabular-nums text-foreground sm:text-5xl">9.2</div>
            <div>
              <p className="text-sm text-muted-foreground">Mock interview composite</p>
              <p className="mt-1 text-2xl font-semibold text-foreground">9.2 / 10</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Pace, structure, and technical articulation trending above cohort median.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
