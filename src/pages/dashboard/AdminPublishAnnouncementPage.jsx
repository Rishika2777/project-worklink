import * as React from "react";
import { CalendarClock, Megaphone, Send } from "lucide-react";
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

const recent = [
  {
    id: 1,
    title: "Winter drive registration opens",
    audience: "Students",
    when: "Scheduled · Mon, 9:00 AM",
    status: "scheduled",
  },
  {
    id: 2,
    title: "Resume workshop — mandatory for final year",
    audience: "Students · CSE",
    when: "Live since yesterday",
    status: "live",
  },
  {
    id: 3,
    title: "Employer town hall — Q&A with TechNova",
    audience: "All roles",
    when: "Ended · 3 days ago",
    status: "ended",
  },
];

export function AdminPublishAnnouncementPage() {
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");
  const [audience, setAudience] = React.useState("all");
  const [priority, setPriority] = React.useState("normal");

  return (
    <main className="flex-1 space-y-6 overflow-auto p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Publish · Announcements
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Broadcast official notices to students, campus teams, or recruiters. Scheduled posts appear in
            feeds and the admin digest.
          </p>
        </div>
        <Button className="shrink-0 gap-2 shadow-md">
          <Send className="size-4" />
          Publish now
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)]">
        <Card className="border-border/80 shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Megaphone className="size-5" />
              </div>
              <div>
                <CardTitle className="text-lg">Compose announcement</CardTitle>
                <CardDescription>Headline, body, audience, and priority.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="ann-title">Title</Label>
              <Input
                id="ann-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Placement week briefing — all final-year students"
                className="border-border/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ann-body">Message</Label>
              <Textarea
                id="ann-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Full announcement text. Supports line breaks; rich formatting can be added later."
                className="min-h-[140px] border-border/80"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Audience</Label>
                <Select value={audience} onValueChange={setAudience}>
                  <SelectTrigger className="border-border/80">
                    <SelectValue placeholder="Choose audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All roles</SelectItem>
                    <SelectItem value="student">Students only</SelectItem>
                    <SelectItem value="campus">Campus (TPO)</SelectItem>
                    <SelectItem value="company">Companies / recruiters</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger className="border-border/80">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="important">Important</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ann-start">Publish date</Label>
                <Input id="ann-start" type="date" className="border-border/80" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ann-time">Time</Label>
                <Input id="ann-time" type="time" className="border-border/80" defaultValue="09:00" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
              <Button type="button" variant="secondary" className="gap-2">
                <CalendarClock className="size-4" />
                Save draft
              </Button>
              <Button type="button" className="gap-2">
                <Send className="size-4" />
                Queue send
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 shadow-md lg:sticky lg:top-20 lg:self-start">
          <CardHeader>
            <CardTitle className="text-base">Recent &amp; scheduled</CardTitle>
            <CardDescription>Last broadcasts and what is still queued.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recent.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border/70 bg-secondary/20 p-4 transition-colors hover:bg-secondary/35"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold leading-snug text-foreground">{item.title}</p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                      item.status === "live" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                      item.status === "scheduled" && "bg-amber-500/15 text-amber-800 dark:text-amber-300",
                      item.status === "ended" && "bg-muted text-muted-foreground"
                    )}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{item.audience}</p>
                <p className="mt-2 text-xs font-medium text-foreground/80">{item.when}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
