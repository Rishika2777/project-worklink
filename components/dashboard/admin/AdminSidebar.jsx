import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, School, Briefcase, Plus, Megaphone, Images } from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", to: "/dashboard/admin", icon: LayoutDashboard, end: true },
  { id: "student", label: "Student", to: "/dashboard/admin/student", icon: Users },
  { id: "campus", label: "Campus", to: "/dashboard/admin/campus", icon: School },
  { id: "company", label: "Company", to: "/dashboard/admin/company", icon: Briefcase },
];

export function AdminSidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative size-9 shrink-0">
            <div className="absolute inset-0 rotate-45 rounded-lg bg-gradient-to-br from-primary to-chart-2" />
            <div className="absolute inset-1 rotate-45 rounded-md bg-sidebar" />
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary-foreground">
              N
            </span>
          </div>
          <div>
            <div className="text-sm font-bold leading-tight text-foreground">
              Networkally<span className="text-primary">.ai</span>
            </div>
            <div className="text-[11px] text-muted-foreground">Campus Command</div>
          </div>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )
              }
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-sidebar-border p-3">
        <div>
          <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Publish
          </p>
          <div className="flex flex-col gap-0.5">
            <NavLink
              to="/dashboard/admin/publish/announcements"
              className={({ isActive }) =>
                cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground ring-1 ring-primary/35"
                    : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground"
                )
              }
            >
              <Megaphone className="size-4 shrink-0 text-primary" />
              <span className="truncate">Announcement</span>
            </NavLink>
            <NavLink
              to="/dashboard/admin/publish/advertisements"
              className={({ isActive }) =>
                cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground ring-1 ring-chart-4/40"
                    : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground"
                )
              }
            >
              <Images className="size-4 shrink-0 text-chart-4" />
              <span className="truncate">Advertisement</span>
            </NavLink>
          </div>
        </div>
        <Button
          className="w-full rounded-lg bg-primary/15 font-medium text-foreground hover:bg-primary/25"
          variant="outline"
        >
          <Plus className="size-4" />
          New Placement Drive
        </Button>
      </div>
    </aside>
  );
}
