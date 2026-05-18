import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  LayoutDashboard,
  Globe,
  Library,
  Images,
  LayoutGrid,
  UserCog,
  PieChart,
  UploadCloud,
  CalendarRange,
  BriefcaseBusiness,
  History,
  Flame,
  ShieldAlert,
  FileBarChart,
  Rss,
  Plus,
  School,
  UserCircle,
  ChevronDown,
} from "lucide-react";

const profileNav = {
  to: "/dashboard/campus/profile",
  label: "My profile",
  icon: UserCircle,
};

const overviewSection = {
  title: "Overview",
  items: [
    { to: "/dashboard/campus", label: "Command center", icon: LayoutDashboard, end: true },
  ],
};

const collapsibleSections = [
  {
    title: "Institution",
    items: [
      { to: "/dashboard/campus/portfolio", label: "Campus portfolio", icon: Globe },
      { to: "/dashboard/campus/vault", label: "Prospectus vault", icon: Library },
      { to: "/dashboard/campus/gallery", label: "Campus gallery", icon: Images },
    ],
  },
  {
    title: "People & ops",
    items: [
      { to: "/dashboard/campus/students", label: "Student intelligence", icon: LayoutGrid },
      { to: "/dashboard/campus/faculty", label: "Faculty management", icon: UserCog },
      { to: "/dashboard/campus/departments", label: "Department analytics", icon: PieChart },
      { to: "/dashboard/campus/bulk", label: "Bulk operations", icon: UploadCloud },
    ],
  },
  {
    title: "Placement",
    items: [
      { to: "/dashboard/campus/drives", label: "Drive management", icon: CalendarRange },
      { to: "/dashboard/campus/recruiters", label: "Recruiter CRM", icon: BriefcaseBusiness },
      { to: "/dashboard/campus/history", label: "Placement history", icon: History },
      { to: "/dashboard/campus/heatmaps", label: "Placement heatmaps", icon: Flame },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { to: "/dashboard/campus/risk", label: "AI risk detection", icon: ShieldAlert },
      { to: "/dashboard/campus/reports", label: "AI institutional reports", icon: FileBarChart },
    ],
  },
  {
    title: "Communication",
    items: [{ to: "/dashboard/campus/feed", label: "Campus feed", icon: Rss }],
  },
];

function isItemActive(pathname, item) {
  const path = pathname.replace(/\/$/, "");
  const to = item.to.replace(/\/$/, "");
  if (item.end) return path === to;
  return path === to || path.startsWith(`${to}/`);
}

function sectionIsActive(pathname, section) {
  return section.items.some((item) => isItemActive(pathname, item));
}

function NavItem({ item, isProfileComplete, nested = false }) {
  const Icon = item.icon;
  const pad = nested ? "py-2 pl-8 pr-2.5" : "px-2.5 py-2";
  if (!isProfileComplete) {
    return (
      <div
        className={cn(
          "flex cursor-not-allowed items-center gap-2.5 rounded-lg text-left text-[13px] text-muted-foreground/45",
          pad
        )}
        title="Save My profile first to unlock this section"
      >
        <Icon className="size-4 shrink-0 opacity-50" />
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
      </div>
    );
  }
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          "flex w-full items-center gap-2.5 rounded-lg text-left text-[13px] leading-snug transition-colors",
          pad,
          isActive
            ? "bg-chart-2 font-medium text-white shadow-sm"
            : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )
      }
    >
      <Icon className="size-4 shrink-0 opacity-90" />
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
    </NavLink>
  );
}

function StaticSection({ title, items, isProfileComplete }) {
  return (
    <div>
      <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-col gap-0.5">
        {items.map((item) => (
          <NavItem key={item.to + item.label} item={item} isProfileComplete={isProfileComplete} />
        ))}
      </div>
    </div>
  );
}

/**
 * @param {object} props
 * @param {string} [props.className]
 * @param {boolean} [props.isProfileComplete] — when false, dashboard links stay disabled until profile is saved
 */
export function CampusSidebar({ className, isProfileComplete = true }) {
  const location = useLocation();
  const ProfileIcon = profileNav.icon;

  const [openSections, setOpenSections] = useState(() => {
    const initial = new Set();
    collapsibleSections.forEach((section) => {
      if (sectionIsActive(location.pathname, section)) {
        initial.add(section.title);
      }
    });
    if (initial.size === 0) initial.add("Institution");
    return initial;
  });

  useEffect(() => {
    collapsibleSections.forEach((section) => {
      if (sectionIsActive(location.pathname, section)) {
        setOpenSections((prev) => {
          if (prev.has(section.title)) return prev;
          const next = new Set(prev);
          next.add(section.title);
          return next;
        });
      }
    });
  }, [location.pathname]);

  const toggleSection = (title, open) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (open) next.add(title);
      else next.delete(title);
      return next;
    });
  };

  return (
    <aside
      className={cn(
        "flex w-[17rem] shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      <div className="border-b border-sidebar-border px-4 py-5 sm:px-5 sm:py-6">
        <Link to="/campus" className="flex items-center gap-2.5">
          <div className="relative size-9 shrink-0">
            <div className="absolute inset-0 rotate-45 rounded-lg bg-gradient-to-br from-chart-2 to-sky-500" />
            <div className="absolute inset-1 rotate-45 rounded-md bg-sidebar" />
            <School className="absolute inset-0 m-auto size-4 text-chart-2" aria-hidden />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold leading-tight text-foreground">
              Networkally<span className="text-chart-2">.ai</span>
            </div>
            <div className="text-[11px] text-muted-foreground">Institution OS</div>
          </div>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-3 overflow-y-auto p-3">
        <div>
          <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            My profile
          </p>
          <NavLink
            to={profileNav.to}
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
          </NavLink>
        </div>

        <StaticSection
          title={overviewSection.title}
          items={overviewSection.items}
          isProfileComplete={isProfileComplete}
        />

        <div className="mx-1 h-px bg-sidebar-border" />

        <div className="flex flex-col gap-1">
          {collapsibleSections.map((section) => {
            const isOpen = openSections.has(section.title);
            const hasActiveChild = sectionIsActive(location.pathname, section);

            return (
              <Collapsible
                key={section.title}
                open={isOpen}
                onOpenChange={(open) => toggleSection(section.title, open)}
              >
                <CollapsibleTrigger
                  className={cn(
                    "group flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left transition-colors",
                    "hover:bg-sidebar-accent/60",
                    hasActiveChild && !isOpen && "text-chart-2"
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-[0.14em]",
                      hasActiveChild ? "text-chart-2" : "text-muted-foreground group-hover:text-foreground"
                    )}
                  >
                    {section.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground",
                      isOpen && "rotate-180",
                      hasActiveChild && "text-chart-2"
                    )}
                    aria-hidden
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="mt-0.5 flex flex-col gap-0.5 border-l border-chart-2/20 ml-3 pl-1">
                    {section.items.map((item) => (
                      <NavItem
                        key={item.to + item.label}
                        item={item}
                        isProfileComplete={isProfileComplete}
                        nested
                      />
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          type="button"
          disabled={!isProfileComplete}
          title={!isProfileComplete ? "Save My profile first to unlock" : undefined}
          className="w-full rounded-lg border-chart-2/30 bg-chart-2/10 font-medium text-foreground hover:bg-chart-2/20 disabled:pointer-events-none disabled:opacity-40"
          variant="outline"
        >
          <Plus className="size-4" />
          New placement drive
        </Button>
      </div>
    </aside>
  );
}
