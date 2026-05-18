import * as React from "react";
import { AdminAddCampusDialog } from "@/components/dashboard/admin/AdminAddCampusDialog";
import { ModuleAnnouncementCarousel } from "@/components/dashboard/admin/module/ModuleAnnouncementCarousel";
import { ModuleFilterBar } from "@/components/dashboard/admin/module/ModuleFilterBar";
import { ModuleRegisteredGrid } from "@/components/dashboard/admin/module/ModuleRegisteredGrid";
import { adminCampusConfig } from "@/components/dashboard/admin/module/adminModulePresets";

export function AdminCampusPage() {
  const c = adminCampusConfig;
  const [addOpen, setAddOpen] = React.useState(false);

  return (
    <main className="flex-1 overflow-auto bg-secondary/25 p-4 sm:p-6 lg:p-8">
      <AdminAddCampusDialog open={addOpen} onOpenChange={setAddOpen} />
      <div className="w-full max-w-full space-y-8">
        <ModuleAnnouncementCarousel feedLabel={c.feedLabel} slides={c.slides} />
        <ModuleFilterBar variant="campus" onAdd={() => setAddOpen(true)} />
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
