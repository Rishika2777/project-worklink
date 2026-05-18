import * as React from "react";
import { Images, Link2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const slots = [
  {
    id: 1,
    title: "Campus placement week",
    placement: "Module carousel",
    cta: "Reserve a slot",
    status: "live",
    ends: "Ends in 12 days",
  },
  {
    id: 2,
    title: "Upskill cohort — AI interviews",
    placement: "Overview marquee",
    cta: "Launch cohort",
    status: "scheduled",
    ends: "Starts Feb 3",
  },
  {
    id: 3,
    title: "Employer spotlight series",
    placement: "Student home strip",
    cta: "Book a session",
    status: "paused",
    ends: "Paused by admin",
  },
];

export function AdminPublishAdvertisementPage() {
  const [headline, setHeadline] = React.useState("");
  const [subtitle, setSubtitle] = React.useState("");
  const [cta, setCta] = React.useState("");
  const [targetUrl, setTargetUrl] = React.useState("");
  const [placement, setPlacement] = React.useState("carousel");

  return (
    <main className="flex-1 space-y-6 overflow-auto p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Publish · Advertisements
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Sponsored placements with CTA and tracking link. Shown in carousels, strips, or the overview
            marquee depending on slot availability.
          </p>
        </div>
        <Button className="shrink-0 gap-2 bg-gradient-to-r from-primary to-pink-500 shadow-md">
          <Sparkles className="size-4" />
          Go live
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)]">
        <div className="space-y-6">
          <Card className="border-border/80 shadow-md">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex size-10 items-center justify-center rounded-lg bg-chart-4/15 text-chart-4">
                  <Images className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Sponsored creative</CardTitle>
                  <CardDescription>Headline, supporting line, button label, and destination.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="ad-headline">Headline</Label>
                <Input
                  id="ad-headline"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="e.g. Campus placement week"
                  className="border-border/80"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ad-sub">Supporting line</Label>
                <Textarea
                  id="ad-sub"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Short value proposition — appears under the headline."
                  className="min-h-[88px] border-border/80"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ad-cta">CTA label</Label>
                  <Input
                    id="ad-cta"
                    value={cta}
                    onChange={(e) => setCta(e.target.value)}
                    placeholder="e.g. Reserve a slot"
                    className="border-border/80"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Placement zone</Label>
                  <Select value={placement} onValueChange={setPlacement}>
                    <SelectTrigger className="border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="carousel">Module carousel (student / campus / company)</SelectItem>
                      <SelectItem value="marquee">Overview marquee</SelectItem>
                      <SelectItem value="sidebar">Sidebar spotlight</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ad-url">Destination URL</Label>
                <div className="relative">
                  <Link2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="ad-url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="https://"
                    className="border-border/80 pl-10"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ad-start">Run start</Label>
                  <Input id="ad-start" type="date" className="border-border/80" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ad-end">Run end</Label>
                  <Input id="ad-end" type="date" className="border-border/80" />
                </div>
              </div>
              <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-4 py-8 text-center">
                <p className="text-sm font-medium text-foreground">Hero image (optional)</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Drag a 16:9 image here or paste a CDN URL in a future build.
                </p>
                <Button type="button" variant="outline" size="sm" className="mt-4">
                  Choose file
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
                <Button type="button" variant="secondary">
                  Save draft
                </Button>
                <Button type="button" variant="outline">
                  Preview placement
                </Button>
                <Button type="button" className="gap-2">
                  <Sparkles className="size-4" />
                  Submit for review
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/80 shadow-md lg:sticky lg:top-20 lg:self-start">
          <CardHeader>
            <CardTitle className="text-base">Active &amp; scheduled slots</CardTitle>
            <CardDescription>Sponsored inventory across surfaces.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {slots.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-border/70 bg-gradient-to-br from-card to-secondary/25 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold leading-snug text-foreground">{s.title}</p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                      s.status === "live" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                      s.status === "scheduled" && "bg-sky-500/15 text-sky-800 dark:text-sky-300",
                      s.status === "paused" && "bg-muted text-muted-foreground"
                    )}
                  >
                    {s.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{s.placement}</p>
                <p className="mt-1 text-xs font-medium text-primary">CTA: {s.cta}</p>
                <p className="mt-2 text-xs text-foreground/75">{s.ends}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
