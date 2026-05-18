import { BarChart3, BriefcaseBusiness, Lock, Mail, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function Signin() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_38%,rgba(124,58,237,0.22),transparent_32%),radial-gradient(circle_at_86%_85%,rgba(37,99,235,0.12),transparent_30%)]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <header className="relative z-10 flex items-center justify-between px-6 py-7 lg:px-10">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-purple-400 to-blue-600 text-xs font-bold">
            N
          </span>
          Networkally.ai
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] w-full max-w-6xl items-center gap-12 px-6 pb-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="max-w-lg">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-purple-400">
            Precision Intelligence
          </p>
          <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl lg:text-[4.15rem]">
            Elevate Your
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Career
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
              Engine.
            </span>
          </h1>

          <div className="mt-8 border-l-4 border-purple-500 pl-5">
            <p className="text-sm italic text-white/70">"Your employability intelligence starts here."</p>
          </div>

          <div className="relative mt-10 h-40 max-w-sm">
            <div className="absolute left-0 top-0 w-64 rounded-2xl border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-purple-950/20 backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs text-white/55">Placement Rate</p>
                <p className="text-xs font-bold text-purple-300">+12.8%</p>
              </div>
              <div className="flex h-16 items-end gap-3">
                <span className="h-8 w-10 rounded-t bg-blue-900/70" />
                <span className="h-12 w-10 rounded-t bg-blue-700/70" />
                <span className="h-10 w-10 rounded-t bg-purple-800/80" />
                <span className="h-16 w-10 rounded-t bg-purple-500" />
              </div>
            </div>

            <div className="absolute left-36 top-20 w-60 rounded-2xl border border-white/10 bg-[#101113]/95 p-4 shadow-2xl shadow-purple-950/30">
              <p className="mb-3 text-xs text-white/50">Skill Accuracy</p>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-400/40 text-xs text-purple-200">
                  89%
                </span>
                <span className="h-2 flex-1 rounded-full bg-white/10">
                  <span className="block h-full w-[89%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center lg:mt-0">
          <div className="w-full max-w-[440px] rounded-3xl border border-white/10 bg-[#111418]/90 p-8 shadow-2xl shadow-black/45 backdrop-blur-xl">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold">Welcome Back</h2>
              <p className="mt-2 text-sm text-white/50">Enter your credentials to access your insights</p>
            </div>

            <form className="space-y-5">
              <Field label="Email Address or Username" placeholder="name@company.com" type="email" icon={Mail} />
              <PasswordField />

              <label className="flex items-center gap-3 text-xs text-white/55">
                <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-transparent accent-purple-500" />
                Keep me logged in
              </label>

              <Link
                to="/"
                className="w-full rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-400 px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-purple-600/30 hover:opacity-95 transition-opacity"
              >
                Login to Networkally
              </Link>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/35">or continue with</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-xl bg-white/[0.07] px-4 py-3 text-sm text-white/75 hover:bg-white/10 transition-colors">
                <BarChart3 className="h-4 w-4" />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-white/[0.07] px-4 py-3 text-sm text-white/75 hover:bg-white/10 transition-colors">
                <BriefcaseBusiness className="h-4 w-4" />
                SSO
              </button>
            </div>

            <p className="mt-7 text-center text-xs text-white/45">
              Don't have an account?{" "}
              <Link to="/signup" className="font-semibold text-purple-300 hover:text-purple-200">
                Request Access
              </Link>
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 flex flex-col gap-3 px-6 pb-6 text-[10px] uppercase tracking-widest text-white/35 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex gap-5">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">AI Ethics</a>
        </div>
        <span>© 2024 Networkally.ai. All rights reserved.</span>
      </footer>
    </main>
  );
}

function Field({ label, placeholder, type, icon: Icon }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/60">{label}</span>
      <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 focus-within:border-purple-500/60 transition-colors">
        <Icon className="h-4 w-4 text-white/30" />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/28"
        />
      </span>
    </label>
  );
}

function PasswordField() {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-xs font-medium text-white/60">
        Password
        <a href="#" className="text-[10px] font-bold text-purple-300 hover:text-purple-200">
          Forgot password?
        </a>
      </span>
      <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 focus-within:border-purple-500/60 transition-colors">
        <Lock className="h-4 w-4 text-white/30" />
        <input
          type="password"
          placeholder="••••••••"
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/28"
        />
        <ShieldCheck className="h-4 w-4 text-purple-300" />
      </span>
    </label>
  );
}
