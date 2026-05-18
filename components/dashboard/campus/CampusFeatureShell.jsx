import { cn } from "@/lib/utils";

/**
 * Consistent layout for campus module pages (portfolio, vault, analytics, etc.).
 */
export function CampusFeatureShell({
  eyebrow,
  title,
  description,
  actions,
  children,
  className,
}) {
  return (
    <main className={cn("flex-1 overflow-auto bg-secondary/20 p-6", className)}>
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2">
            {eyebrow ? (
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-purple-400">{eyebrow}</p>
            ) : null}
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
            {description ? (
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
        </div>
        {children}
      </div>
    </main>
  );
}
