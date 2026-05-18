import * as React from "react";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * @param {{ title: string, body: string }[]} slides
 * @param {string} [feedLabel]
 */
export function ModuleAnnouncementCarousel({ slides, feedLabel = "Campus feed" }) {
  const [api, setApi] = React.useState();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

  return (
    <section className="w-full" aria-label="Announcements">
      <div className="flex w-full items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-9 shrink-0 rounded-full border-border/80 bg-card/90 text-foreground shadow-sm hover:bg-secondary"
          aria-label="Previous announcement"
          onClick={() => api?.scrollPrev()}
        >
          <ChevronLeft className="size-4" />
        </Button>

        <div className="min-w-0 flex-1 overflow-hidden rounded-2xl ring-1 ring-border/40">
          <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-0">
              {slides.map((slide, i) => (
                <CarouselItem key={i} className="pl-0 basis-full">
                  <div className="relative overflow-hidden border border-primary-foreground/10 bg-gradient-to-r from-chart-2 via-primary to-chart-3 p-6 text-primary-foreground shadow-[0_16px_40px_-20px_rgba(0,0,0,0.45)] sm:p-8">
                    <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 -left-12 size-56 rounded-full bg-chart-2/40 blur-2xl" />

                    <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                          {feedLabel}
                        </p>
                        <h2 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">{slide.title}</h2>
                        <p className="mt-3 text-sm leading-relaxed text-primary-foreground/88 sm:text-[15px]">
                          {slide.body}
                        </p>
                      </div>

                      <div className="relative flex shrink-0 items-center justify-center lg:w-40">
                        <div className="relative flex size-24 items-center justify-center rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 shadow-inner backdrop-blur-md sm:size-28">
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-foreground/15 to-transparent" />
                          <Sparkles
                            className="relative size-10 text-primary-foreground/90 sm:size-11"
                            strokeWidth={1.25}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-9 shrink-0 rounded-full border-border/80 bg-card/90 text-foreground shadow-sm hover:bg-secondary"
          aria-label="Next announcement"
          onClick={() => api?.scrollNext()}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Announcement ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              current === i
                ? "w-9 bg-primary shadow-[0_0_16px_rgba(139,92,246,0.45)]"
                : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/55"
            )}
          />
        ))}
      </div>
    </section>
  );
}
