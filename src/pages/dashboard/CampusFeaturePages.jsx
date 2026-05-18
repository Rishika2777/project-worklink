import { Fragment, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Download,
  FileText,
  Image as ImageIcon,
  LineChart,
  Megaphone,
  Shield,
  Sparkles,
  Plus,
  Upload,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CampusAddFacultyDialog } from "@/components/dashboard/campus/CampusAddFacultyDialog";
import { CampusAddDepartmentDialog } from "@/components/dashboard/campus/CampusAddDepartmentDialog";
import { CampusUploadProspectusDialog } from "@/components/dashboard/campus/CampusUploadProspectusDialog";
import { CampusFeatureShell } from "@/components/dashboard/campus/CampusFeatureShell";
import { cn } from "@/lib/utils";

/* —— 22. Campus Portfolio —— */
export function CampusPortfolioPage() {
  return (
    <CampusFeatureShell
      eyebrow="Institution"
      title="Campus portfolio"
      description="Public digital identity for your institution — rankings, accreditations, and placement highlights that echo the vision of a verified, lifelong educational ecosystem. Publish to marketing sites or share as a branded microsite."
      actions={
        <>
          <Button variant="outline">Preview public page</Button>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">Publish updates</Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "NAAC", value: "A+", hint: "Accreditation tier" },
          { label: "NIRF band", value: "151–200", hint: "Engineering (demo)" },
          { label: "Avg. package", value: "₹12.4 LPA", hint: "Last graduating batch" },
        ].map((s) => (
          <Card key={s.label} className="border-border/80 bg-card shadow-sm">
            <CardHeader className="pb-2">
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-2xl font-bold tabular-nums">{s.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">{s.hint}</CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base">Featured stories</CardTitle>
          <CardDescription>Placement wins, research awards, and employer partnerships shown on the portfolio.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {["National hackathon win", "Industry-sponsored lab", "Record offers — CSE"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/80 bg-secondary/40 px-3 py-1 text-xs font-medium text-foreground"
            >
              {t}
            </span>
          ))}
        </CardContent>
      </Card>
    </CampusFeatureShell>
  );
}

/* —— 23. Prospectus & Brochure Vault —— */
export function CampusVaultPage() {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <>
      <CampusUploadProspectusDialog open={uploadOpen} onOpenChange={setUploadOpen} />
      <CampusFeatureShell
        eyebrow="Institution"
        title="Prospectus &amp; brochure vault"
        description="Campus-facing slice of DocVault from the architecture: secure digital documents, AI parsing, and controlled sharing for prospectuses, brochures, and employer packs — with verified credential workflows when you connect the backend."
        actions={
          <Button
            type="button"
            className="gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90"
            onClick={() => setUploadOpen(true)}
          >
            <Upload className="size-4" />
            Upload document
          </Button>
        }
      >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { name: "UG Prospectus 2025–26", type: "PDF · 4.2 MB", status: "Published" },
          { name: "MBA brochure", type: "PDF · 1.1 MB", status: "Draft" },
          { name: "Employer partnership deck", type: "PDF · 2.8 MB", status: "Internal" },
          { name: "Campus tour video", type: "MP4 · 120 MB", status: "Published" },
        ].map((f) => (
          <Card key={f.name} className="border-border/80 bg-card shadow-sm">
            <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
              <div className="min-w-0">
                <CardTitle className="text-base font-semibold leading-snug">{f.name}</CardTitle>
                <CardDescription className="mt-1">{f.type}</CardDescription>
              </div>
              <Button size="icon" variant="ghost" aria-label="Download">
                <Download className="size-4" />
              </Button>
            </CardHeader>
            <CardContent className="text-xs font-medium text-purple-400">{f.status}</CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
    </>
  );
}

/* —— 25. Department Analytics —— */
const DEFAULT_DEPARTMENTS = ["CSE", "ECE", "Mechanical", "IT"];

export function CampusDepartmentAnalyticsPage() {
  const [addDepartmentOpen, setAddDepartmentOpen] = useState(false);
  const [departments, setDepartments] = useState(DEFAULT_DEPARTMENTS);

  const handleDepartmentAdded = ({ name }) => {
    const label = name.trim();
    if (!label) return;
    setDepartments((prev) => (prev.includes(label) ? prev : [...prev, label]));
  };

  return (
    <>
      <CampusAddDepartmentDialog
        open={addDepartmentOpen}
        onOpenChange={setAddDepartmentOpen}
        onAdded={handleDepartmentAdded}
      />
      <CampusFeatureShell
      eyebrow="Analytics"
      title="Department analytics"
      description="Exactly as in the Institution OS brief: placement readiness, recruiter demand, and performance department-wise — with AI summaries to intervene before drives (ties to Student Intelligence Grid + Career OS readiness signals)."
      actions={[
        <Button
          key="add-dept"
          type="button"
          className="gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90"
          onClick={() => setAddDepartmentOpen(true)}
        >
          <Plus className="size-4" aria-hidden />
          Add Department
        </Button>,
        <Button key="export-dept" type="button" variant="outline">
          Export department pack
        </Button>,
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {departments.map((dept) => (
          <Card key={dept} className="border-border/80 bg-card shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{dept}</CardTitle>
              <CardDescription>Readiness vs recruiter interest (demo)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Eligible students</span>
                <span className="font-semibold text-foreground">{180 + dept.length * 7}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shortlists / offers</span>
                <span className="font-semibold text-foreground">{42 + dept.length * 3} / {18 + dept.length}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-chart-2"
                  style={{ width: `${55 + (dept.length % 4) * 10}%` }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
    </>
  );
}

/* —— 26. Faculty Management —— */
export function CampusFacultyPage() {
  const [addFacultyOpen, setAddFacultyOpen] = useState(false);

  return (
    <>
      <CampusAddFacultyDialog open={addFacultyOpen} onOpenChange={setAddFacultyOpen} />
      <CampusFeatureShell
        eyebrow="People"
        title="Faculty management"
        description="Profiles, mentorship load, workshops delivered, and expertise tags for recruiter matching. Sync with HRIS when available."
        actions={
          <Button
            type="button"
            className="bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90"
            onClick={() => setAddFacultyOpen(true)}
          >
            Add faculty
          </Button>
        }
      >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { name: "Dr. Meera Iyer", role: "DSA mentor · CSE", load: "12 mentees" },
          { name: "Prof. Vikram Shah", role: "Aptitude workshops", load: "6 sessions / term" },
        ].map((f) => (
          <Card key={f.name} className="border-border/80 bg-card shadow-md">
            <CardHeader>
              <CardTitle className="text-base">{f.name}</CardTitle>
              <CardDescription>{f.role}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{f.load}</CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
    </>
  );
}

/* —— 29. Bulk Operations —— */
export function CampusBulkOperationsPage() {
  return (
    <CampusFeatureShell
      eyebrow="Operations"
      title="Bulk operations"
      description="CSV import and validation for students, alumni, departments, and placement records. Dry-run mode and error logs reduce bad data entering drives."
      actions={
        <Button variant="outline" className="gap-2">
          <FileText className="size-4" />
          Download templates
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {[
          { title: "Students & eligibility", hint: "Roll number, department, CGPA, backlog flags" },
          { title: "Alumni outcomes", hint: "Grad year, employer, role, salary band (optional)" },
          { title: "Department metadata", hint: "HOD mapping, programme codes, seat intake" },
        ].map((b) => (
          <Card key={b.title} className="border-dashed border-border/80 bg-card/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">{b.title}</CardTitle>
              <CardDescription>{b.hint}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-border/60 bg-secondary/30 px-4 py-10 text-center text-sm text-muted-foreground">
                Drop CSV here or choose file
              </div>
              <Button className="mt-4 w-full" variant="secondary">
                Validate upload
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
  );
}

/* —— 30. Historical Placement Records —— */
export function CampusPlacementHistoryPage() {
  return (
    <CampusFeatureShell
      eyebrow="Placement"
      title="Historical placement records"
      description="Year-wise offers, median packages, and recruiter participation. Benchmark departments and show accreditation-ready reports."
      actions={<Button variant="outline">Generate accreditation PDF</Button>}
    >
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base">Year-over-year snapshot</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Academic year</th>
                <th className="pb-3 pr-4 font-medium">Students placed</th>
                <th className="pb-3 pr-4 font-medium">Median CTC</th>
                <th className="pb-3 font-medium">Recruiters</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              {[
                ["2024–25", "612", "₹11.8 L", "118"],
                ["2023–24", "584", "₹10.9 L", "102"],
                ["2022–23", "551", "₹9.6 L", "89"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-border/60">
                  <td className="py-3 pr-4 font-medium">{row[0]}</td>
                  <td className="py-3 pr-4">{row[1]}</td>
                  <td className="py-3 pr-4">{row[2]}</td>
                  <td className="py-3">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </CampusFeatureShell>
  );
}

/* —— 31. Placement Heatmaps —— */
export function CampusHeatmapsPage() {
  const depts = ["CSE", "ECE", "IT", "ME", "CE"];
  const weeks = ["W1", "W2", "W3", "W4", "W5", "W6"];
  return (
    <CampusFeatureShell
      eyebrow="Analytics"
      title="Placement heatmaps"
      description="Visual blend of readiness scores and recruiter activity by department and week. Darker cells indicate higher intensity in this demo view."
      actions={<Button variant="outline">Switch metric: shortlists</Button>}
    >
      <Card className="border-border/80 bg-card p-4 shadow-md">
        <div className="overflow-x-auto">
          <div className="inline-grid gap-1" style={{ gridTemplateColumns: `auto repeat(${weeks.length}, minmax(2.5rem,1fr))` }}>
            <div />
            {weeks.map((w) => (
              <div key={w} className="text-center text-[10px] font-bold uppercase text-muted-foreground">
                {w}
              </div>
            ))}
            {depts.map((d, ri) => (
              <Fragment key={d}>
                <div className="pr-2 text-xs font-semibold text-foreground">{d}</div>
                {weeks.map((_, ci) => {
                  const v = ((ri + ci) % 5) + 3;
                  return (
                    <div
                      key={`${d}-${ci}`}
                      className={cn("aspect-square rounded-sm", v >= 6 && "ring-1 ring-purple-500/60")}
                      style={{
                        background: `color-mix(in oklab, rgb(168 85 247 / 0.5) ${v * 14}%, transparent)`,
                      }}
                      title={`Intensity ${v}`}
                    />
                  );
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </Card>
    </CampusFeatureShell>
  );
}

/* —— 32. AI Risk Detection —— */
export function CampusAIRiskPage() {
  return (
    <CampusFeatureShell
      eyebrow="Intelligence"
      title="AI risk detection"
      description="Uses the AI Engine pattern from the doc — placement prediction and early warning on low readiness, weak skills, or at-risk cohorts before they miss drive windows."
      actions={
        <Button className="gap-2 bg-amber-600 text-white hover:bg-amber-600/90">
          <AlertTriangle className="size-4" />
          Run full scan
        </Button>
      }
    >
      <div className="space-y-3">
        {[
          {
            title: "CSE — DSA gap before TechNova drive",
            sev: "high",
            text: "120 students below rubric threshold; mock slots filling slowly.",
          },
          {
            title: "ECE — resume quality",
            sev: "medium",
            text: "38 students missing vetted resume; deadline in 3 days.",
          },
          {
            title: "IT — interview no-shows",
            sev: "low",
            text: "Trend up 6% vs last drive; consider nudges + calendar sync.",
          },
        ].map((r) => (
          <Card
            key={r.title}
            className={cn(
              "border-l-4 bg-card shadow-sm",
              r.sev === "high" && "border-l-destructive",
              r.sev === "medium" && "border-l-amber-500",
              r.sev === "low" && "border-l-chart-2"
            )}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Shield className="size-4 text-muted-foreground" />
                <CardTitle className="text-base">{r.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{r.text}</CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
  );
}

/* —— 33. Campus Feed —— */
export function CampusInternalFeedPage() {
  return (
    <CampusFeatureShell
      eyebrow="Communication"
      title="Campus feed"
      description="Internal communication channel for announcements, drives, events, and wins — supports the vision of a living, context-aware campus workspace (not static admin panels)."
      actions={<Button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">New post</Button>}
    >
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-base">Compose</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea placeholder="Share an update with campus…" className="min-h-[100px] border-border/80" />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary">
              Attach file
            </Button>
            <Button size="sm">Publish to feed</Button>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-3">
        {[
          { who: "Placement office", when: "Today · 09:12", msg: "FinEdge NOC uploaded — drive registration opens tomorrow." },
          { who: "CSE faculty coordinator", when: "Yesterday", msg: "Mock interview lab moved to Block C for Wednesday slot." },
        ].map((p) => (
          <Card key={p.msg} className="border-border/80 bg-card/90 shadow-sm">
            <CardContent className="flex gap-3 pt-6">
              <Megaphone className="mt-0.5 size-5 shrink-0 text-purple-400" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {p.who} <span className="font-normal text-muted-foreground">· {p.when}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{p.msg}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </CampusFeatureShell>
  );
}

/* —— 34. Campus Gallery —— */
export function CampusGalleryPage() {
  return (
    <CampusFeatureShell
      eyebrow="Institution"
      title="Campus gallery"
      description="Institutional media aligned with FocVault / Memory Vault in the vision: batch galleries, event timelines, and digital yearbook moments — curated for public portfolio pages and internal culture."
      actions={
        <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">
          <ImageIcon className="size-4" />
          Upload media
        </Button>
      }
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-[4/3] items-end rounded-xl border border-border/70 bg-gradient-to-br from-secondary to-muted p-3 text-xs font-medium text-muted-foreground"
          >
            Album slot {i + 1}
          </div>
        ))}
      </div>
    </CampusFeatureShell>
  );
}

/* —— 35. AI Institutional Reports —— */
export function CampusAIReportsPage() {
  return (
    <CampusFeatureShell
      eyebrow="Intelligence"
      title="AI institutional reports"
      description="Narrative and data exports for leadership and accreditation — powered by the same AI Engine themes: placement prediction, recruiter intelligence, and personalized institutional insights when data is connected."
      actions={
        <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md">
          <Sparkles className="size-4" />
          Generate report
        </Button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { title: "Monthly placement digest", icon: LineChart, desc: "Offers, declines, pipeline health, recruiter SLAs." },
          { title: "Accreditation evidence pack", icon: BookOpen, desc: "Outcome tables, employer letters, cohort commentary." },
          { title: "Employer satisfaction brief", icon: Users, desc: "Survey rollups + qualitative themes from recruiters." },
          { title: "Skill gap & curriculum note", icon: BarChart3, desc: "Alignment between coursework and hiring rubrics." },
        ].map((r) => {
          const Icon = r.icon;
          return (
          <Card key={r.title} className="group border-border/80 bg-card shadow-md transition-colors hover:border-purple-500/40">
            <CardHeader className="flex flex-row items-start gap-3 space-y-0">
              <div className="rounded-lg bg-primary/15 p-2 text-primary">
                <Icon className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <CardTitle className="text-base leading-snug">{r.title}</CardTitle>
                <CardDescription className="mt-1">{r.desc}</CardDescription>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </CardHeader>
          </Card>
          );
        })}
      </div>
    </CampusFeatureShell>
  );
}
