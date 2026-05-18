import { Sparkles } from "lucide-react";

const segments = [
  "Placement drive registrations close this Friday — remind final-year students to complete profiles.",
  "New AI mock interviews are live for the Google cohort.",
  "Campus Command: bulk upload assessment scores before Monday sync.",
  "Employer session: FinTech hiring panel — Tuesday 4 PM, Auditorium A.",
  "120 CSE-A students flagged for DSA prep — assign remedial modules from Learning Hub.",
];

function MarqueeTrack({ trackId, hidden }) {
  return (
    <div
      className="flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={hidden ? true : undefined}
    >
      {segments.map((text, i) => (
        <span
          key={`${trackId}-${i}`}
          className="inline-flex items-center gap-3 text-sm font-medium text-foreground/90"
        >
          <Sparkles className="size-4 shrink-0 text-primary" aria-hidden />
          <span className="whitespace-nowrap">{text}</span>
        </span>
      ))}
    </div>
  );
}

export function AdminMarquee() {
  return (
    <div
      className="relative shrink-0 overflow-hidden border-b border-primary/20 bg-gradient-to-r from-card via-secondary/40 to-card py-2.5"
      role="region"
      aria-label="Campus announcements"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-admin-marquee">
        <MarqueeTrack trackId="a" />
        <MarqueeTrack trackId="b" hidden />
      </div>
    </div>
  );
}
