import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  BookOpen,
  LineChart,
  Building2,
  ClipboardCheck,
  Sparkles,
  FileBarChart,
  Settings,
  GraduationCap,
  Plus,
  UserCircle,
} from "lucide-react";

const profileNav = {
  to: "/dashboard/student/profile",
  label: "My profile",
  icon: UserCircle,
};

const items = [
  { to: "/dashboard/student", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/student/assessments", label: "Assessments", icon: ClipboardCheck },
  { disabled: true, label: "Learning Hub", icon: BookOpen },
  { disabled: true, label: "Placement intelligence", icon: LineChart },
  { disabled: true, label: "Companies & drives", icon: Building2 },
  { disabled: true, label: "AI center", icon: Sparkles },
  { disabled: true, label: "Reports", icon: FileBarChart },
  { disabled: true, label: "Settings", icon: Settings },
];

/**
 * @param {object} props
 * @param {string} [props.className]
 * @param {boolean} [props.isProfileComplete] — when false, dashboard links stay disabled until profile is saved
 * @param {() => void} [props.onNavigate] — e.g. close mobile sheet after route change
 */
export function StudentSidebar({ className, isProfileComplete = true, onNavigate }) {
  const ProfileIcon = profileNav.icon;
  return (
    <aside
      className={cn(
        "flex w-[17rem] shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      <div className="border-b border-sidebar-border px-4 py-5 sm:px-5 sm:py-6">
        <Link to="/student" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="relative size-9 shrink-0">
            <div className="absolute inset-0 rotate-45 rounded-lg bg-gradient-to-br from-primary to-chart-2" />
            <div className="absolute inset-1 rotate-45 rounded-md bg-sidebar" />
            <GraduationCap className="absolute inset-0 m-auto size-4 text-primary" aria-hidden />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold leading-tight text-foreground">
              Networkally<span className="text-primary">.ai</span>
            </div>
            <div className="text-[11px] text-muted-foreground">Career OS</div>
          </div>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto overflow-x-hidden p-3">
        <div className="mb-1 px-0.5">
          <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/90">
            My profile
          </p>
          <NavLink
            to={profileNav.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex w-full min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] leading-snug transition-colors sm:min-h-0",
                isActive
                  ? "bg-gradient-to-r from-primary to-chart-2 font-medium text-white shadow-md"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )
            }
          >
            <ProfileIcon className="size-4 shrink-0 opacity-90" />
            <span className="min-w-0 flex-1 truncate">{profileNav.label}</span>
          </NavLink>
        </div>

        <div className="mx-1 my-2 h-px bg-sidebar-border" />

        <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/90">
          Dashboard
        </p>

        {items.map((item) => {
          const Icon = item.icon;
          if (item.disabled) {
            return (
              <div
                key={item.label}
                className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-muted-foreground/45"
                title="Coming soon"
              >
                <Icon className="size-4 shrink-0 opacity-50" />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </div>
            );
          }
          const lockedByProfile = !isProfileComplete;
          if (lockedByProfile) {
            return (
              <div
                key={item.to}
                className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-muted-foreground/45"
                title="Save My profile first to unlock this section"
              >
                <Icon className="size-4 shrink-0 opacity-50" />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </div>
            );
          }
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex w-full min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] leading-snug transition-colors sm:min-h-0",
                  isActive
                    ? "bg-gradient-to-r from-primary to-chart-2 font-medium text-white shadow-md"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )
              }
            >
              <Icon className="size-4 shrink-0 opacity-90" />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          type="button"
          disabled={!isProfileComplete}
          title={!isProfileComplete ? "Save My profile first to unlock" : undefined}
          className="h-11 w-full rounded-lg bg-gradient-to-r from-primary to-chart-2 font-medium text-white shadow-md hover:opacity-95 disabled:pointer-events-none disabled:opacity-40 sm:h-10"
        >
          <Plus className="size-4" />
          New mock interview
        </Button>
      </div>
    </aside>
  );
}
