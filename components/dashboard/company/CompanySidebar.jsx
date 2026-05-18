import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCompanySetupGate } from "@/hooks/useCompanySetupGate";
import {
  LayoutDashboard,
  Search,
  Users,
  CalendarRange,
  LineChart,
  Sparkles,
  Settings,
  BriefcaseBusiness,
  Plus,
  UserCircle,
  Target,
  Building2,
  ClipboardList,
  MessageSquare,
} from "lucide-react";

const profileNav = {
  to: "/dashboard/company/profile",
  label: "My profile",
  icon: UserCircle,
  required: true,
};

const overviewItems = [
  { to: "/dashboard/company", label: "Talent hub", icon: LayoutDashboard, end: true },
];

const recruitingItems = [
  { to: "/dashboard/company/hiring-needs", label: "Hiring needs", icon: Target, required: true },
  { to: "/dashboard/company/discover", label: "Discover talent", icon: Search },
  { to: "/dashboard/company/pipeline", label: "Candidate pipeline", icon: Users },
  { to: "/dashboard/company/drives", label: "Hiring drives", icon: CalendarRange, required: true },
  { to: "/dashboard/company/interviews", label: "Interviews & offers", icon: ClipboardList },
  { to: "/dashboard/company/campuses", label: "Campus partners", icon: Building2, required: true },
];

const intelligenceItems = [
  { to: "/dashboard/company/analytics", label: "Hiring analytics", icon: LineChart },
  { to: "/dashboard/company/ai", label: "AI matching", icon: Sparkles },
];

const opsItems = [
  { to: "/dashboard/company/messages", label: "Recruiter inbox", icon: MessageSquare },
  { to: "/dashboard/company/settings", label: "Team & settings", icon: Settings },
];

function NavItem({ item, isProfileComplete, onNavigate }) {
  const Icon = item.icon;
  if (!isProfileComplete) {
    return (
      <div
        className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-muted-foreground/45"
        title="Save My profile first to unlock this section"
      >
        <Icon className="size-4 shrink-0 opacity-50" />
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {item.required ? (
          <span className="shrink-0 text-[9px] font-bold uppercase text-amber-600/80">Req</span>
        ) : null}
      </div>
    );
  }
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] leading-snug transition-colors",
          isActive
            ? "bg-chart-2 font-medium text-white shadow-sm"
            : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )
      }
    >
      <Icon className="size-4 shrink-0 opacity-90" />
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.required ? (
        <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-700 dark:text-amber-400">
          Req
        </span>
      ) : null}
    </NavLink>
  );
}

function NavSection({ title, items, isProfileComplete, onNavigate }) {
  return (
    <div>
      <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-col gap-0.5">
        {items.map((item) => (
          <NavItem
            key={item.to + item.label}
            item={item}
            isProfileComplete={isProfileComplete}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * @param {object} props
 * @param {string} [props.className]
 * @param {boolean} [props.isProfileComplete]
 * @param {() => void} [props.onNavigate]
 */
export function CompanySidebar({ className, isProfileComplete = true, onNavigate }) {
  const { mandatoryDone, mandatoryTotal } = useCompanySetupGate();
  const ProfileIcon = profileNav.icon;

  return (
    <aside
      className={cn(
        "flex w-[17rem] shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      <div className="border-b border-sidebar-border px-4 py-5 sm:px-5 sm:py-6">
        <Link to="/company" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="relative size-9 shrink-0">
            <div className="absolute inset-0 rotate-45 rounded-lg bg-gradient-to-br from-chart-2 to-sky-500" />
            <div className="absolute inset-1 rotate-45 rounded-md bg-sidebar" />
            <BriefcaseBusiness className="absolute inset-0 m-auto size-4 text-chart-2" aria-hidden />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold leading-tight text-foreground">
              Networkally<span className="text-chart-2">.ai</span>
            </div>
            <div className="text-[11px] text-muted-foreground">Company Talent Hub</div>
          </div>
        </Link>
      </div>

      {!isProfileComplete ? (
        <div className="mx-3 mb-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-foreground">
          <span className="font-semibold">Setup:</span> {mandatoryDone}/{mandatoryTotal} mandatory steps
        </div>
      ) : null}

      <nav className="flex flex-1 flex-col gap-3 overflow-y-auto p-3">
        <div>
          <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            My profile
          </p>
          <NavLink
            to={profileNav.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] leading-snug transition-colors",
                isActive
                  ? "bg-chart-2 font-medium text-white shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )
            }
          >
            <ProfileIcon className="size-4 shrink-0 opacity-90" />
            <span className="min-w-0 flex-1 truncate">{profileNav.label}</span>
            <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-700 dark:text-amber-400">
              Req
            </span>
          </NavLink>
        </div>

        <div className="mx-1 h-px bg-sidebar-border" />

        <NavSection title="Overview" items={overviewItems} isProfileComplete={isProfileComplete} onNavigate={onNavigate} />
        <NavSection title="Recruiting" items={recruitingItems} isProfileComplete={isProfileComplete} onNavigate={onNavigate} />
        <NavSection title="Intelligence" items={intelligenceItems} isProfileComplete={isProfileComplete} onNavigate={onNavigate} />
        <NavSection title="Operations" items={opsItems} isProfileComplete={isProfileComplete} onNavigate={onNavigate} />
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          asChild={isProfileComplete}
          type="button"
          disabled={!isProfileComplete}
          title={!isProfileComplete ? "Save My profile first to unlock" : undefined}
          className="w-full rounded-lg border-chart-2/30 bg-chart-2/10 font-medium text-foreground hover:bg-chart-2/20 disabled:pointer-events-none disabled:opacity-40"
          variant="outline"
        >
          {isProfileComplete ? (
            <Link to="/dashboard/company/drives" onClick={onNavigate}>
              <Plus className="size-4" />
              Post new drive
            </Link>
          ) : (
            <>
              <Plus className="size-4" />
              Post new drive
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
