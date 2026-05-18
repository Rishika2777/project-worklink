import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpenCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Handshake,
  LineChart,
  MessageSquare,
  GraduationCap,
  Network,
  Search,
  Sparkles,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";

const content = {
  student: {
    badge: "Student Career OS",
    title: "AI-powered career journey for every student.",
    description:
      "A dedicated student landing page for profile building, skill gap tracking, placement readiness, job matching, and mentorship.",
    icon: GraduationCap,
    gradient: "from-purple-500 to-blue-500",
    stats: [
      { value: "92%", label: "Employability clarity" },
      { value: "24/7", label: "AI career support" },
      { value: "3x", label: "Faster preparation" },
    ],
    cards: [
      { icon: Target, title: "Career roadmap", text: "Personalized next steps based on goals, skills, and placement readiness." },
      { icon: BookOpenCheck, title: "Skill analytics", text: "Show missing skills and recommended learning paths before applications." },
      { icon: Users, title: "Alumni guidance", text: "Connect students with mentors, referrals, and real interview insights." },
    ],
    workflowTitle: "From profile to placement",
    workflow: [
      { icon: FileText, title: "Build AI profile", text: "Add academics, resume, projects, certifications, and preferred career tracks." },
      { icon: LineChart, title: "Improve readiness", text: "See employability score, weak areas, and learning actions in one place." },
      { icon: CalendarCheck, title: "Apply confidently", text: "Track applications, interviews, feedback, and offers without losing context." },
    ],
    outcomes: ["Resume intelligence", "Job recommendations", "Interview preparation", "Mentor connections"],
    spotlight: {
      label: "Student dashboard",
      title: "Your personal career command center",
      text: "A focused dashboard helps students understand what to learn, where to apply, and how to prepare for every opportunity.",
    },
  },
  campus: {
    badge: "Campus Command Center",
    title: "A smarter landing page for campus placement teams.",
    description:
      "A dedicated campus landing page for placement analytics, department performance, recruiter pipelines, and student outcomes.",
    icon: Building2,
    gradient: "from-blue-500 to-cyan-400",
    stats: [
      { value: "35+", label: "Campus partners" },
      { value: "40%", label: "Workflow lift" },
      { value: "78%", label: "Insight accuracy" },
    ],
    cards: [
      { icon: BarChart3, title: "Placement analytics", text: "Track offers, departments, drives, and hiring performance in real time." },
      { icon: Network, title: "Unified operations", text: "Bring TPO teams, students, recruiters, and alumni into one workflow." },
      { icon: Sparkles, title: "AI risk detection", text: "Highlight placement gaps early and plan better campus actions." },
    ],
    workflowTitle: "Placement operations made intelligent",
    workflow: [
      { icon: ClipboardCheck, title: "Organize batches", text: "Manage departments, eligibility, student profiles, and placement readiness." },
      { icon: Handshake, title: "Run recruiter drives", text: "Coordinate job posts, campus drives, interviews, shortlists, and results." },
      { icon: BarChart3, title: "Report outcomes", text: "Share placement analytics, salary trends, recruiter activity, and risks." },
    ],
    outcomes: ["Department analytics", "Drive management", "Student readiness", "AI placement reports"],
    spotlight: {
      label: "Campus dashboard",
      title: "One command center for placement teams",
      text: "TPO teams can see every student, recruiter, department, and drive from a single intelligent operating layer.",
    },
  },
  company: {
    badge: "Company Talent Hub",
    title: "Find campus-ready talent with intelligent matching.",
    description:
      "A dedicated company landing page for recruiters to discover students, shortlist talent, and schedule hiring drives faster.",
    icon: Briefcase,
    gradient: "from-blue-500 to-cyan-400",
    stats: [
      { value: "120+", label: "Recruiter network" },
      { value: "10M+", label: "Data points" },
      { value: "5K+", label: "Placements" },
    ],
    cards: [
      { icon: Users, title: "Talent discovery", text: "Find candidates by skills, readiness, location, and career fit." },
      { icon: CheckCircle2, title: "Smart shortlisting", text: "AI helps recruiters focus on best-fit students quickly." },
      { icon: Briefcase, title: "Hiring drives", text: "Plan campus drives, interviews, updates, and hiring decisions." },
    ],
    workflowTitle: "Hire campus talent with precision",
    workflow: [
      { icon: Search, title: "Discover candidates", text: "Search talent pools by skill, department, location, score, and readiness." },
      { icon: UserCheck, title: "Shortlist with AI", text: "Rank best-fit students and reduce manual screening across campuses." },
      { icon: MessageSquare, title: "Schedule interviews", text: "Move candidates from shortlist to interview, feedback, and offer stages." },
    ],
    outcomes: ["AI matching", "Candidate pipeline", "Interview scheduling", "Hiring analytics"],
    spotlight: {
      label: "Recruiter dashboard",
      title: "A smarter way to source early talent",
      text: "Companies can reach high-intent students faster and make data-driven hiring decisions across multiple campuses.",
    },
  },
};

export function ModuleLanding({ type }) {
  const page = content[type] ?? content.student;
  const PageIcon = page.icon;

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm text-purple-200 mb-6">
                <Sparkles className="w-4 h-4" />
                {page.badge}
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                {page.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
                {page.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {type === "campus" ? (
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-6`}
                  >
                    <Link to="/dashboard/campus/profile">
                      Open TPO dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                ) : type === "student" ? (
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-6`}
                  >
                    <Link to="/dashboard/student/profile">
                      Open student dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                ) : type === "company" ? (
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-6`}
                  >
                    <Link to="/dashboard/company/profile">
                      Open recruiter dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                ) : (
                  <Button className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-6`}>
                    Start Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
                <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 px-6">
                  View Demo
                </Button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <div className="glass-card rounded-3xl border border-white/10 p-6 md:p-8 glow-purple">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${page.gradient} flex items-center justify-center mb-8`}>
                  <PageIcon className="w-8 h-8 text-white" />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-8">
                  {page.stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  {page.cards.map((card) => (
                    <div key={card.title} className="flex gap-4 rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                      <card.icon className="w-5 h-5 text-purple-300 shrink-0 mt-1" />
                      <div>
                        <h3 className="text-white font-semibold">{card.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{card.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.08),transparent_35%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300 mb-4">
                {page.spotlight.label}
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                {page.spotlight.title}
              </h2>
              <p className="mt-5 text-muted-foreground text-lg leading-8">
                {page.spotlight.text}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {page.outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-card rounded-2xl border border-white/10 p-5 hover:border-purple-500/30 transition-colors"
                >
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${page.gradient}`}>
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{outcome}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Built into the platform experience with clean tracking, AI signals, and action-focused workflows.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300 mb-4">
              Workflow
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {page.workflowTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {page.workflow.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative glass-card rounded-3xl border border-white/10 p-7"
              >
                <div className="absolute right-6 top-6 text-5xl font-bold text-white/[0.04]">
                  0{index + 1}
                </div>
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${page.gradient}`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-muted-foreground leading-7">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-[2rem] border border-white/10 p-8 md:p-12 overflow-hidden relative">
            <div className={`absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br ${page.gradient} opacity-20 blur-3xl`} />
            <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300 mb-4">
                  Ready to launch
                </p>
                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  Turn this module into a full product experience.
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground text-lg">
                  This landing page can connect to dashboards, onboarding forms, profile setup, and analytics workflows as your platform grows.
                </p>
              </div>
              {type === "campus" ? (
                <Button
                  asChild
                  className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-7 py-6`}
                >
                  <Link to="/dashboard/campus/profile">
                    Open campus workspace
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              ) : type === "student" ? (
                <Button
                  asChild
                  className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-7 py-6`}
                >
                  <Link to="/dashboard/student/profile">
                    Open student workspace
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              ) : type === "company" ? (
                <Button
                  asChild
                  className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-7 py-6`}
                >
                  <Link to="/dashboard/company/profile">
                    Open company workspace
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              ) : (
                <Button className={`bg-gradient-to-r ${page.gradient} hover:opacity-90 text-white border-0 px-7 py-6`}>
                  Start Building
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
