import { ArrowRight, BadgeCheck, BarChart3, CreditCard, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";

export function Signup() {
  return (
    <main className="min-h-screen bg-[#070b0a] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_32%,rgba(124,58,237,0.28),transparent_34%),radial-gradient(circle_at_66%_12%,rgba(59,130,246,0.12),transparent_28%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <header className="relative z-10 flex items-center justify-between border-b border-white/5 px-6 py-4 lg:px-8">
        <Link to="/" className="text-xl font-semibold tracking-tight">
          Networkally.ai
        </Link>
        <div className="flex items-center gap-6 text-sm text-white/70">
          <span className="hidden sm:inline">Step 01 of 03</span>
          <Link
            to="/signin"
            className="rounded-xl border border-purple-400/30 bg-blue-500/10 px-5 py-2 text-white hover:bg-purple-500/15 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </header>

      <section className="relative z-10 grid min-h-[calc(100vh-73px)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-6 py-10 lg:px-10 xl:px-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl xl:text-6xl">
              Join the{" "}
              <span className="bg-gradient-to-r from-purple-300 via-purple-500 to-blue-400 bg-clip-text text-transparent">
                Intelligence Revolution
              </span>
              <br />
              Campus Employability
            </h1>

            <p className="mt-7 text-base leading-7 text-white/72 md:text-lg">
              Start your journey into the future of talent sourcing and career growth.
              Networkally.ai connects high-potential students with elite recruiters
              through neural placement matching.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-purple-950/20 backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-200">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/80">AI Insight</p>
              </div>
              <p className="text-sm italic leading-6 text-white/75">
                "Based on current market trends, your skill profile in Python and Data Ethics
                matches 12 active tier-1 recruitment cycles."
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                ["50K+", "Students"],
                ["35+", "Campuses"],
                ["120+", "Recruiters"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10 lg:px-10">
          <div className="w-full max-w-[520px]">
            <div className="mb-8 flex items-center gap-3">
              <span className="rounded-full border border-purple-300/30 bg-purple-300/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-purple-100">
                Step 01 of 03
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-purple-300 to-transparent" />
            </div>

            <div className="mb-7">
              <h2 className="text-3xl font-bold md:text-4xl">Create Your Account</h2>
              <p className="mt-3 text-white/55">Join the elite AI-powered placement ecosystem.</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: BadgeCheck, label: "Google" },
                { icon: User, label: "Profile" },
                { icon: CreditCard, label: "ID card" },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 hover:border-purple-400/40 hover:bg-purple-500/10 transition-colors"
                  aria-label={`Continue with ${item.label}`}
                >
                  <item.icon className="h-5 w-5" />
                </button>
              ))}
            </div>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs font-semibold uppercase tracking-widest text-white/55">or</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <form className="space-y-4">
              <Field icon={User} label="Full Name" placeholder="Enter your legal name" type="text" />
              <Field icon={Mail} label="Email Address" placeholder="name@university.edu" type="email" />
              <PasswordField label="Password" placeholder="••••••••" helper="Must include 8+ characters, one uppercase, and one symbol." />
              <PasswordField label="Confirm Password" placeholder="Re-enter your password" />

              <Link
                to="/role-selection"
                className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-400 via-purple-600 to-blue-700 px-6 py-4 font-semibold text-white shadow-2xl shadow-purple-700/30 hover:opacity-95 transition-opacity"
              >
                Create Account
                <ArrowRight className="h-5 w-5" />
              </Link>
            </form>

            <p className="mt-8 text-center text-sm text-white/60">
              Already have an account?{" "}
              <Link to="/signin" className="font-semibold text-white hover:text-purple-200">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 flex flex-col gap-4 border-t border-white/5 px-6 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/60 md:flex-row md:items-center md:justify-between lg:px-8">
        <span>Networkally.ai</span>
        <span>© 2024 Networkally.ai · Intelligence for Placement Excellence</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </footer>
    </main>
  );
}

function Field({ icon: Icon, label, placeholder, type }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-white/70">{label}</span>
      <span className="flex items-center gap-3 rounded-t-xl border border-white/10 border-b-white/25 bg-white/[0.04] px-4 py-4 focus-within:border-purple-400 transition-colors">
        <Icon className="h-5 w-5 text-white/35" />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent text-white outline-none placeholder:text-white/25"
        />
      </span>
    </label>
  );
}

function PasswordField({ label, placeholder, helper }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm text-white/70">
        {label}
        {label === "Password" && <span className="text-xs font-bold uppercase tracking-widest text-purple-300">Strong</span>}
      </span>
      <span className="block rounded-t-xl border border-white/10 border-b-purple-400/80 bg-white/[0.04] px-4 py-4 focus-within:border-purple-300 transition-colors">
        <input
          type="password"
          placeholder={placeholder}
          className="w-full bg-transparent text-white outline-none placeholder:text-white/25"
        />
      </span>
      {helper && <span className="mt-2 block text-xs text-white/40">{helper}</span>}
    </label>
  );
}
