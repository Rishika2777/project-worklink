import { ModuleAnnouncementCarousel } from "@/components/dashboard/admin/module/ModuleAnnouncementCarousel";
import { ModuleFilterBar } from "@/components/dashboard/admin/module/ModuleFilterBar";
import { ModuleRegisteredGrid } from "@/components/dashboard/admin/module/ModuleRegisteredGrid";
import { campusTpoStudentsConfig } from "@/components/dashboard/campus/campusModulePresets";

export function CampusStudentsPage() {
  const c = campusTpoStudentsConfig;
  return (
    <main className="flex-1 overflow-auto bg-secondary/20 p-4 sm:p-6 lg:p-8">
      <div className="mb-8 max-w-4xl space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-purple-400">People &amp; operations</p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Student intelligence grid</h1>
        <p className="text-sm text-muted-foreground">
          Maps to the architecture doc: <strong className="text-foreground">Student Intelligence Grid</strong> plus
          department analytics — operational twin of the individual Career OS placement readiness engine, with bulk
          actions for TPO teams.
        </p>
      </div>
      <div className="w-full max-w-full space-y-8">
        <ModuleAnnouncementCarousel feedLabel={c.feedLabel} slides={c.slides} />
        <ModuleFilterBar variant="campus" />
        <ModuleRegisteredGrid
          title={c.gridTitle}
          subtitle={c.gridSubtitle}
          primaryLine={c.primaryLine}
          secondaryLine={c.secondaryLine}
          defaultAvatarSrc={c.defaultAvatarSrc}
        />
      </div>
    </main>
  );
}
