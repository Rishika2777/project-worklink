import { useState } from "react";
import { AlertTriangle, Sparkles, Send, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const quickActions = [
  "Compare CSE vs ECE performance",
  "Identify students for Fintech roles",
  "Generate week-end drive report",
];

export function CampusInsightsPanel() {
  const [copilotOpen, setCopilotOpen] = useState(true);

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden border-border/80 bg-card shadow-md lg:sticky lg:top-6 lg:max-h-[calc(100vh-5rem)]">
      <CardHeader className="border-b border-border/60 pb-4">
        <div className="flex items-start gap-2">
          <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <CardTitle className="text-lg font-semibold text-foreground">Campus Insights</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Live signals and AI-assisted recommendations for your cohort.
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-0 overflow-hidden p-0">
        <div className="shrink-0 p-5 pb-4">
          <div
            className="rounded-xl border border-destructive/50 bg-destructive/20 p-4 shadow-inner"
            role="alert"
          >
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-destructive">Critical alert</p>
                  <span className="text-xs text-muted-foreground">2m ago</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  <span className="font-semibold text-foreground">120 students in CSE-A</span> need
                  immediate DSA training to qualify for the upcoming Google drive.
                </p>
              </div>
            </div>
          </div>
        </div>

        {copilotOpen ? (
          <div className="mt-auto flex min-h-0 flex-1 flex-col border-t border-border/60">
            <div className="flex items-center justify-between gap-2 border-b border-border/60 bg-gradient-to-r from-primary/25 to-chart-2/15 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Campus Copilot</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
                aria-label="Close Copilot"
                onClick={() => setCopilotOpen(false)}
              >
                <X className="size-4" />
              </Button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-secondary/15 p-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hello Dr. Jenkins! I&apos;ve analyzed the latest assessment scores. Ready for a
                breakdown of today&apos;s drive?
              </p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((label) => (
                  <button
                    key={label}
                    type="button"
                    className="rounded-full border border-border bg-card/90 px-3 py-1.5 text-left text-xs font-medium text-foreground shadow-sm transition hover:border-primary/40 hover:bg-primary/10"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-auto flex gap-2 pt-2">
                <Input
                  className="h-10 flex-1 border-border/80 bg-background/90"
                  placeholder="Ask AI anything..."
                />
                <Button size="icon" className="size-10 shrink-0 rounded-full shadow-md">
                  <Send className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="border-t border-border/60 p-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full gap-2 border-primary/30"
              onClick={() => setCopilotOpen(true)}
            >
              <Sparkles className="size-4 text-primary" />
              Open Campus Copilot
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
