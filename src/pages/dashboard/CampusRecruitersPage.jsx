import { ModuleAnnouncementCarousel } from "@/components/dashboard/admin/module/ModuleAnnouncementCarousel";
import { ModuleFilterBar } from "@/components/dashboard/admin/module/ModuleFilterBar";
import { ModuleRegisteredGrid } from "@/components/dashboard/admin/module/ModuleRegisteredGrid";
import { campusRecruitersConfig } from "@/components/dashboard/campus/campusModulePresets";

export function CampusRecruitersPage() {
  const c = campusRecruitersConfig;
  return (
    <main className="flex-1 overflow-auto bg-secondary/20 p-4 sm:p-6 lg:p-8">
      <div className="mb-8 max-w-3xl space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-purple-400">Placement</p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Recruiter CRM</h1>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Recruiter CRM</strong> from the Institution Operating System — company
          relationships, hiring history, and communication. Pairs with the AI Engine&apos;s{" "}
          <strong className="text-foreground">recruiter intelligence</strong> and placement prediction when integrated.
        </p>
      </div>
      <div className="w-full max-w-full space-y-8">
        <ModuleAnnouncementCarousel feedLabel={c.feedLabel} slides={c.slides} />
        <ModuleFilterBar variant="company" />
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
