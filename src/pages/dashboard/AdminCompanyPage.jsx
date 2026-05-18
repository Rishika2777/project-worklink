import * as React from "react";
import { AdminAddCompanyDialog } from "@/components/dashboard/admin/AdminAddCompanyDialog";
import { ModuleAnnouncementCarousel } from "@/components/dashboard/admin/module/ModuleAnnouncementCarousel";
import { ModuleFilterBar } from "@/components/dashboard/admin/module/ModuleFilterBar";
import { ModuleRegisteredGrid } from "@/components/dashboard/admin/module/ModuleRegisteredGrid";
import { adminCompanyConfig } from "@/components/dashboard/admin/module/adminModulePresets";

export function AdminCompanyPage() {
  const c = adminCompanyConfig;
  const [addOpen, setAddOpen] = React.useState(false);

  return (
    <main className="flex-1 overflow-auto bg-secondary/25 p-4 sm:p-6 lg:p-8">
      <AdminAddCompanyDialog open={addOpen} onOpenChange={setAddOpen} />
      <div className="w-full max-w-full space-y-8">
        <ModuleAnnouncementCarousel feedLabel={c.feedLabel} slides={c.slides} />
        <ModuleFilterBar variant="company" onAdd={() => setAddOpen(true)} />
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
