import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  LayoutGrid,
  Megaphone,
  PieChart,
  UploadCloud,
  UserCog,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const thisWeek = [
  { when: "Wed", title: "TechNova assessment", detail: "Lab block C · 140 rostered", urgent: false },
  { when: "Thu", title: "Faculty mock panel", detail: "CSE batch · 3 rooms", urgent: false },
  { when: "Fri", title: "Resume clinic", detail: "ECE & IT open drop-in", urgent: false },
  { when: "Tue", title: "FinEdge NOC deadline", detail: "Upload signed copy", urgent: true },
];

const quickLinks = [
  { label: "Add department", icon: PieChart, to: "/dashboard/campus/departments" },
  { label: "Upload prospectus", icon: UploadCloud, to: "/dashboard/campus/vault" },
  { label: "Faculty roster", icon: UserCog, to: "/dashboard/campus/faculty" },
  { label: "Campus feed", icon: Megaphone, to: "/dashboard/campus/feed" },
];

export function CampusTpoSidePanel() {
  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <CalendarDays className="size-5 text-purple-400" />
            This week on campus
          </CardTitle>
          <CardDescription>Drives, clinics, and hard deadlines for your team.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {thisWeek.map((item) => (
            <div
              key={item.title}
              className={cn(
                "rounded-lg border p-3",
                item.urgent
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-border/60 bg-secondary/20"
              )}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-purple-400">{item.when}</p>
              <p className="mt-1 text-sm font-medium text-foreground">{item.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
            </div>
          ))}
          <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">
            <Link to="/dashboard/campus/drives">Open drive calendar</Link>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-md">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">TPO shortcuts</CardTitle>
          <CardDescription>Common tasks during placement season.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center justify-between gap-2 rounded-lg border border-border/60 px-3 py-2.5 transition hover:border-purple-500/40 hover:bg-purple-500/5"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Icon className="size-4 text-purple-400" />
                  {link.label}
                </span>
                <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-purple-400" />
              </Link>
            );
          })}
          <Link
            to="/dashboard/campus/students"
            className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-dashed border-purple-500/40 py-2.5 text-sm font-medium text-purple-400 hover:bg-purple-500/10"
          >
            <LayoutGrid className="size-4" />
            Open student intelligence grid
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
