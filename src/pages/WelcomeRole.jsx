import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

const welcomeContent = {
  student: {
    title: "Welcome to Student Career OS",
    subtitle: "Your career profile is ready to become smarter with AI.",
    description:
      "Complete your student setup, add skills, upload resume, and start matching with opportunities built around your goals.",
    icon: GraduationCap,
    route: "/student",
    cta: "Explore Student Page",
    gradient: "from-purple-500 to-blue-500",
    steps: [
      { icon: Target, title: "Build your profile", text: "Add education, skills, interests, and career goals." },
      { icon: BarChart3, title: "Check readiness", text: "Review skill gaps and employability intelligence." },
      { icon: Users, title: "Connect & apply", text: "Explore jobs, alumni mentors, and interview preparation." },
    ],
  },
  campus: {
    title: "Welcome to Campus Command Center",
    subtitle: "Your placement ecosystem setup starts here.",
    description:
      "Set up institute details, departments, placement teams, and recruiter workflows before launching campus operations.",
    icon: Building2,
    route: "/dashboard/campus/profile",
    cta: "Continue to campus dashboard",
    gradient: "from-blue-500 to-cyan-400",
    steps: [
      { icon: Building2, title: "Create institute profile", text: "Add campus information, departments, and batches." },
      { icon: Users, title: "Organize students", text: "Prepare student pools and placement readiness segments." },
      { icon: BarChart3, title: "Track outcomes", text: "Monitor drives, offers, analytics, and recruiter activity." },
    ],
  },
  company: {
    title: "Welcome to Company Talent Hub",
    subtitle: "Start discovering campus-ready talent with precision.",
    description:
      "Set hiring preferences, define target skills, and move toward AI-powered candidate discovery across campuses.",
    icon: BriefcaseBusiness,
    route: "/dashboard/company/profile",
    cta: "Continue to company dashboard",
    gradient: "from-blue-500 to-cyan-400",
    steps: [
      { icon: BriefcaseBusiness, title: "Set company profile", text: "Add hiring brand, roles, and recruitment focus." },
      { icon: Target, title: "Define talent needs", text: "Choose skills, locations, experience level, and role criteria." },
      { icon: CheckCircle2, title: "Shortlist faster", text: "Use AI matches to discover and schedule top candidates." },
    ],
  },
};

export function WelcomeRole() {
  const { role = "student" } = useParams();
  const page = welcomeContent[role] ?? welcomeContent.student;
  const PageIcon = page.icon;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d18] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_30%,rgba(124,58,237,0.28),transparent_34%),radial-gradient(circle_at_82%_20%,rgba(59,130,246,0.18),transparent_32%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <header className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-purple-400 to-blue-600 text-xs font-bold">
            N
          </span>
          Networkally.ai
        </Link>
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">Step 03 of 03</span>
      </header>

      <section className="relative z-10 flex min-h-[calc(100vh-84px)] items-center justify-center px-6 pb-12">
        <div className="w-full max-w-5xl rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/35 backdrop-blur-xl md:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <div className={`mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${page.gradient} shadow-2xl shadow-purple-700/30`}>
                <PageIcon className="h-10 w-10 text-white" />
              </div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-100">
                <Sparkles className="h-4 w-4" />
                Welcome Setup
              </div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">{page.title}</h1>
              <p className="mt-4 text-lg text-white/65">{page.subtitle}</p>
              <p className="mt-5 max-w-xl leading-7 text-white/55">{page.description}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={page.route}
                  className={`inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r ${page.gradient} px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-purple-700/25 hover:opacity-95 transition-opacity`}
                >
                  {page.cta}
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/role-selection"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white/80 hover:bg-white/[0.07] transition-colors"
                >
                  Change Role
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {page.steps.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-white/10 bg-black/15 p-5">
                  <div className="flex gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${page.gradient}`}>
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/35">Setup {index + 1}</p>
                      <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/55">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
