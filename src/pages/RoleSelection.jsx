import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Github,
  GraduationCap,
  Linkedin,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const roles = [
  {
    icon: Building2,
    id: "campus",
    title: "Campus / Institution",
    description: "Manage placements & corporate relations",
  },
  {
    icon: BriefcaseBusiness,
    id: "company",
    title: "Company / Recruiter",
    description: "Discover top talent across campuses",
  },
  {
    icon: GraduationCap,
    id: "student",
    title: "Student / Aspirant",
    description: "Build your profile & apply for roles",
  },
];

export function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState("student");

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09101f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_38%,rgba(124,58,237,0.28),transparent_34%),radial-gradient(circle_at_80%_18%,rgba(59,130,246,0.18),transparent_30%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-purple-400 to-blue-600 text-xs font-bold">
            N
          </span>
          Networkally.ai
        </Link>
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-white/55">
          <span>Already a member?</span>
          <Link to="/signin" className="text-white hover:text-purple-200">
            Sign In
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-70px)] w-full max-w-6xl items-center gap-10 px-6 pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-16">
        <div className="max-w-lg">
          <h1 className="text-5xl font-bold leading-[0.95] md:text-6xl lg:text-[4.25rem]">
            AI
            <br />
            Infrastructure
            <br />
            for{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Campus
              <br />
              Employability.
            </span>
          </h1>

          <p className="mt-8 max-w-sm text-base leading-7 text-white/65">
            Join the ecosystem where AI intelligently orchestrates the future of talent sourcing,
            matching students with their dream careers in milliseconds.
          </p>

          <div className="mt-9 space-y-5">
            {[
              {
                icon: Zap,
                title: "AI Placement Intelligence",
                text: "Deep learning models that optimize placement strategies for institutions.",
              },
              {
                icon: BriefcaseBusiness,
                title: "Recruiter Matching",
                text: "Targeted talent discovery with high-precision enterprise filters.",
              },
              {
                icon: ShieldCheck,
                title: "Career Copilot",
                text: "24/7 AI-driven resume review and interview preparation.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <item.icon className="mt-1 h-5 w-5 text-purple-400" />
                <div>
                  <h3 className="text-sm font-bold text-white/85">{item.title}</h3>
                  <p className="mt-1 max-w-md text-xs leading-5 text-white/50">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 grid max-w-sm grid-cols-3 gap-5 border-t border-white/10 pt-6">
            {[
              ["50K+", "Students"],
              ["35+", "Campuses"],
              ["120+", "Recruiters"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-[460px] rounded-3xl border border-white/8 bg-[#151b31]/90 p-7 shadow-2xl shadow-black/35 backdrop-blur-xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-purple-400">
                Step 02 of 03
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-purple-500/60 to-transparent" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/35">
                Role Selection
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold">Choose your role</h2>
              <p className="mt-2 text-sm text-white/50">Tell us how you'll be using Networkally.ai.</p>
            </div>

            <div className="space-y-4">
              {roles.map((role) => (
                <button
                  key={role.title}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                    selectedRole === role.id
                      ? "border-purple-500 bg-purple-500/10 shadow-[0_0_0_1px_rgba(168,85,247,0.2)]"
                      : "border-white/8 bg-white/[0.055] hover:border-purple-400/35 hover:bg-white/[0.075]"
                  }`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-500/14 text-purple-300">
                    <role.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">{role.title}</span>
                    <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-white/40">
                      {role.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <Link
              to={`/welcome/${selectedRole}`}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 px-6 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-2xl shadow-purple-600/25 hover:opacity-95 transition-opacity"
            >
              Continue to Registration
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/35">or continue with</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: BadgeCheck, label: "Google" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Github, label: "GitHub" },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex items-center justify-center gap-2 rounded-lg bg-white/[0.07] px-3 py-3 text-[10px] font-bold uppercase text-white/75 hover:bg-white/10 transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
