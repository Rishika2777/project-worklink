import * as React from "react";
import { ChevronLeft, ChevronRight, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;
const TOTAL_ITEMS = 18;

/**
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {string} props.primaryLine
 * @param {string} props.secondaryLine
 * @param {string} props.defaultAvatarSrc
 */
export function ModuleRegisteredGrid({
  title,
  subtitle,
  primaryLine,
  secondaryLine,
  defaultAvatarSrc,
}) {
  const [page, setPage] = React.useState(1);
  const mock = React.useMemo(
    () =>
      Array.from({ length: TOTAL_ITEMS }, (_, i) => ({
        id: i + 1,
        primaryLine,
        secondaryLine,
      })),
    [primaryLine, secondaryLine]
  );
  const totalPages = Math.ceil(mock.length / PAGE_SIZE);
  const slice = mock.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">{title}</h2>
        <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((s) => (
          <article
            key={s.id}
            className="group relative flex gap-4 overflow-hidden rounded-2xl border border-border/70 bg-card/90 p-5 shadow-sm ring-1 ring-inset ring-primary/5 transition-all duration-200 hover:border-primary/25 hover:shadow-[0_12px_40px_-24px_rgba(0,0,0,0.45)] hover:ring-primary/15"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-muted shadow-lg ring-1 ring-border/60 ring-offset-0">
              <img
                src={defaultAvatarSrc}
                alt=""
                width={72}
                height={72}
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
              <div className="space-y-1">
                <p className="text-base font-semibold leading-tight text-foreground">{s.primaryLine}</p>
                <p className="text-sm text-muted-foreground">{s.secondaryLine}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="h-9 flex-1 gap-1.5 rounded-lg px-3 text-xs font-semibold shadow-md shadow-primary/20"
                >
                  <Eye className="size-3.5 opacity-90" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 flex-1 gap-1.5 rounded-lg border-border/80 bg-background/40 px-3 text-xs font-semibold text-foreground backdrop-blur-sm hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center pt-1">
        <div className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/80 p-1.5 shadow-sm backdrop-blur-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full text-muted-foreground hover:bg-primary/15 hover:text-foreground"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-sm font-semibold transition-all",
                page === n
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {n}
            </button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full text-muted-foreground hover:bg-primary/15 hover:text-foreground"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
