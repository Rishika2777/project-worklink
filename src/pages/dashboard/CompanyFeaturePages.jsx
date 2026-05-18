import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Calendar,
  MapPin,
  Users,
  Search,
  Sparkles,
  Plus,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CompanyFeatureShell } from "@/components/dashboard/company/CompanyFeatureShell";
import { writeCompanySetupStep } from "@/lib/companySetupGate";
import { cn } from "@/lib/utils";

export function CompanyHiringNeedsPage() {
  const [roles, setRoles] = useState("SDE, Cloud Engineer, Data Analyst");
  const [skills, setSkills] = useState("DSA, React, AWS, SQL");
  const [locations, setLocations] = useState("Bengaluru, Hyderabad, Remote");
  const [saved, setSaved] = useState(false);

  return (
    <CompanyFeatureShell
      eyebrow="Recruiting · Required"
      title="Hiring needs"
      description="Define what you hire for — roles, skills, experience, and locations. This powers AI matching and campus shortlists."
      actions={
        <Button
          className="bg-chart-2 text-white hover:bg-chart-2/90"
          onClick={() => {
            writeCompanySetupStep("hiringNeeds", true);
            setSaved(true);
          }}
        >
          {saved ? "Saved" : "Save hiring needs"}
        </Button>
      }
    >
      <Card className="border-border/80 bg-card shadow-md">
        <CardContent className="grid gap-5 p-6 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="roles">Primary roles hiring for</Label>
            <Textarea id="roles" value={roles} onChange={(e) => setRoles(e.target.value)} rows={2} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="skills">Must-have skills</Label>
            <Input id="skills" value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="exp">Experience band</Label>
            <Input id="exp" defaultValue="0–3 years (campus)" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cgpa">Minimum CGPA</Label>
            <Input id="cgpa" defaultValue="7.0" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="locations">Preferred locations</Label>
            <Input id="locations" value={locations} onChange={(e) => setLocations(e.target.value)} />
          </div>
        </CardContent>
      </Card>
    </CompanyFeatureShell>
  );
}

export function CompanyDiscoverPage() {
  const candidates = [
    { name: "Arjun M.", campus: "RVCE", skill: "React · DSA", score: 94 },
    { name: "Sneha K.", campus: "VIT", skill: "Cloud · Python", score: 91 },
    { name: "Rohan P.", campus: "SRM", skill: "Data · SQL", score: 88 },
  ];
  return (
    <CompanyFeatureShell
      eyebrow="Recruiting"
      title="Discover talent"
      description="Search campus-ready students by skills, assessments, department, and placement readiness."
      actions={<Button className="bg-chart-2 text-white hover:bg-chart-2/90"><Search className="size-4" /> Smart search</Button>}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {candidates.map((c) => (
          <Card key={c.name} className="border-border/80 bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{c.name}</CardTitle>
              <CardDescription>{c.campus}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{c.skill}</span>
              <Badge className="bg-chart-2/15 text-chart-2">{c.score}% match</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </CompanyFeatureShell>
  );
}

export function CompanyPipelinePage() {
  const stages = [
    { stage: "Applied", count: 126 },
    { stage: "Shortlisted", count: 48 },
    { stage: "Interview", count: 22 },
    { stage: "Offer", count: 9 },
  ];
  return (
    <CompanyFeatureShell
      eyebrow="Recruiting"
      title="Candidate pipeline"
      description="Track every candidate from application to offer across campuses and drives."
    >
      <div className="grid gap-4 sm:grid-cols-4">
        {stages.map((s) => (
          <Card key={s.stage} className="border-border/80 bg-card text-center">
            <CardContent className="p-4">
              <p className="text-2xl font-bold tabular-nums text-chart-2">{s.count}</p>
              <p className="text-sm text-muted-foreground">{s.stage}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </CompanyFeatureShell>
  );
}

const drives = [
  {
    id: 1,
    role: "SDE · Full-time",
    campus: "RVCE Bengaluru",
    when: "12 Mar · On-campus",
    students: 140,
    status: "live",
  },
  {
    id: 2,
    role: "Cloud intern",
    campus: "VIT Vellore",
    when: "18 Mar · Hybrid",
    students: 85,
    status: "draft",
  },
];

export function CompanyDrivesPage() {
  const [created, setCreated] = useState(false);

  return (
    <CompanyFeatureShell
      eyebrow="Recruiting · Required"
      title="Hiring drives"
      description="Post campus drives with eligibility, assessment rounds, interview panels, and offer timelines."
      actions={
        <Button
          className="bg-chart-2 text-white hover:bg-chart-2/90"
          onClick={() => {
            writeCompanySetupStep("firstDrive", true);
            setCreated(true);
          }}
        >
          <Plus className="size-4" />
          {created ? "Drive posted" : "Post new drive"}
        </Button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {drives.map((d) => (
          <Card key={d.id} className="border-border/80 bg-card shadow-md">
            <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
              <div>
                <CardTitle className="text-lg">{d.role}</CardTitle>
                <CardDescription>{d.campus}</CardDescription>
              </div>
              <Badge className={cn(d.status === "live" && "bg-chart-2/15 text-chart-2")}>{d.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar className="size-4 text-chart-2" /> {d.when}
              </span>
              <span className="flex items-center gap-2">
                <Users className="size-4 text-chart-2" /> {d.students} applicants
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </CompanyFeatureShell>
  );
}

export function CompanyInterviewsPage() {
  return (
    <CompanyFeatureShell
      eyebrow="Recruiting"
      title="Interviews & offers"
      description="Schedule panels, collect feedback, and manage offer letters in one workflow."
    >
      <Card className="border-border/80 bg-card">
        <CardContent className="p-6 text-sm text-muted-foreground">
          6 interviews scheduled this week · 3 offers pending candidate acceptance.
        </CardContent>
      </Card>
    </CompanyFeatureShell>
  );
}

const campusPartners = [
  { name: "RV College of Engineering", city: "Bengaluru", status: "connected" },
  { name: "VIT Vellore", city: "Vellore", status: "pending" },
  { name: "SRM Institute", city: "Chennai", status: "connected" },
];

export function CompanyCampusesPage() {
  const [connected, setConnected] = useState(false);

  return (
    <CompanyFeatureShell
      eyebrow="Recruiting · Required"
      title="Campus partners"
      description="Connect with TPO teams, approve MOUs, and manage which campuses you recruit from."
      actions={
        <Button
          className="bg-chart-2 text-white hover:bg-chart-2/90"
          onClick={() => {
            writeCompanySetupStep("campuses", true);
            setConnected(true);
          }}
        >
          {connected ? "Partnerships saved" : "Confirm partnerships"}
        </Button>
      }
    >
      <div className="space-y-3">
        {campusPartners.map((c) => (
          <Card key={c.name} className="border-border/80 bg-card">
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                <Building2 className="size-5 text-chart-2" />
                <div>
                  <p className="font-medium text-foreground">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.city}</p>
                </div>
              </div>
              <Badge variant={c.status === "connected" ? "default" : "secondary"} className={c.status === "connected" ? "bg-chart-2/15 text-chart-2" : ""}>
                {c.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </CompanyFeatureShell>
  );
}

export function CompanyAnalyticsPage() {
  return (
    <CompanyFeatureShell
      eyebrow="Intelligence"
      title="Hiring analytics"
      description="Conversion funnel, time-to-hire, campus ROI, and offer acceptance trends."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Time to hire", value: "18 days" },
          { label: "Offer acceptance", value: "82%" },
          { label: "Campus ROI", value: "4.2×" },
        ].map((m) => (
          <Card key={m.label} className="border-border/80 bg-card">
            <CardHeader>
              <CardDescription>{m.label}</CardDescription>
              <CardTitle className="text-2xl">{m.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </CompanyFeatureShell>
  );
}

export function CompanyAIMatchingPage() {
  return (
    <CompanyFeatureShell
      eyebrow="Intelligence"
      title="AI matching"
      description="Rank best-fit students using skills, assessments, and drive eligibility."
      actions={<Button className="bg-chart-2 text-white hover:bg-chart-2/90"><Sparkles className="size-4" /> Run match</Button>}
    >
      <Card className="border-chart-2/30 bg-chart-2/5">
        <CardContent className="p-6 text-sm">
          AI recommends 14 high-intent matches for your active SDE drive at RVCE.
        </CardContent>
      </Card>
    </CompanyFeatureShell>
  );
}

export function CompanyMessagesPage() {
  return (
    <CompanyFeatureShell
      eyebrow="Operations"
      title="Recruiter inbox"
      description="Messages from TPO teams, interview panels, and candidate updates."
    >
      <Card className="border-border/80 bg-card">
        <CardContent className="p-6 text-sm text-muted-foreground">No unread messages.</CardContent>
      </Card>
    </CompanyFeatureShell>
  );
}

export function CompanySettingsPage() {
  return (
    <CompanyFeatureShell
      eyebrow="Operations"
      title="Team & settings"
      description="Invite recruiters, manage permissions, and configure notification preferences."
      actions={
        <Button asChild variant="outline">
          <Link to="/dashboard/company/profile">Edit company profile</Link>
        </Button>
      }
    >
      <Card className="border-border/80 bg-card">
        <CardContent className="flex items-center gap-3 p-6">
          <CheckCircle2 className="size-5 text-emerald-500" />
          <p className="text-sm text-muted-foreground">Team invites and SSO — configure when backend is connected.</p>
        </CardContent>
      </Card>
    </CompanyFeatureShell>
  );
}
