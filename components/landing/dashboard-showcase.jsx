import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { GraduationCap, Building2, Briefcase, Users, Activity, Calendar, Bell } from "lucide-react";
const tabs = [
    { id: "student", label: "Student", icon: GraduationCap },
    { id: "campus", label: "Campus", icon: Building2 },
    { id: "recruiter", label: "Recruiter", icon: Briefcase },
    { id: "alumni", label: "Alumni", icon: Users },
];
const dashboardContent = {
    student: {
        title: "Career Intelligence Dashboard",
        stats: [
            { label: "Employability Score", value: "92%", trend: "+5%" },
            { label: "Applications", value: "24", trend: "+8" },
            { label: "Interviews", value: "12", trend: "+3" },
            { label: "Offers", value: "4", trend: "+1" },
        ],
        cards: ["AI Career Recommendations", "Skill Gap Analysis", "Interview Prep", "Resume Score"],
    },
    campus: {
        title: "Placement Command Center",
        stats: [
            { label: "Students Placed", value: "2,847", trend: "+12%" },
            { label: "Active Recruiters", value: "89", trend: "+15" },
            { label: "Avg Package", value: "₹12.5L", trend: "+18%" },
            { label: "Completion Rate", value: "94%", trend: "+4%" },
        ],
        cards: ["Department Analytics", "Risk Alerts", "Recruiter Pipeline", "Training Modules"],
    },
    recruiter: {
        title: "Talent Discovery Hub",
        stats: [
            { label: "Candidate Pool", value: "15,420", trend: "+2.1K" },
            { label: "AI Matches", value: "342", trend: "+89" },
            { label: "Interviews", value: "156", trend: "+34" },
            { label: "Offers Made", value: "78", trend: "+12" },
        ],
        cards: ["Smart Search", "Campus Insights", "Hiring Analytics", "Pipeline Status"],
    },
    alumni: {
        title: "Network Dashboard",
        stats: [
            { label: "Connections", value: "1,247", trend: "+156" },
            { label: "Mentees", value: "12", trend: "+3" },
            { label: "Referrals", value: "8", trend: "+2" },
            { label: "Impact Score", value: "94", trend: "+8" },
        ],
        cards: ["Mentorship Requests", "Referral Opportunities", "Network Events", "Success Stories"],
    },
};
export function DashboardShowcase() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeTab, setActiveTab] = useState("student");
    const content = dashboardContent[activeTab];
    return (<section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Intuitive Dashboards for <span className="gradient-text">Everyone</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tailored experiences for each stakeholder with powerful analytics
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl glass-card border border-white/10">
            {tabs.map((tab) => (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${activeTab === tab.id
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                : "text-muted-foreground hover:text-white"}`}>
                <tab.icon className="w-4 h-4"/>
                {tab.label}
              </button>))}
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative">
          {/* Monitor Frame */}
          <div className="relative mx-auto max-w-5xl">
            {/* Screen glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl"/>
            
            {/* Monitor */}
            <div className="relative glass-card rounded-3xl border border-purple-500/20 overflow-hidden">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"/>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"/>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"/>
                </div>
                <div className="flex-1 mx-4">
                  <div className="w-64 h-6 rounded-md bg-white/5 flex items-center px-3">
                    <span className="text-xs text-muted-foreground">app.networkally.ai/{activeTab}</span>
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 sm:p-8 bg-gradient-to-br from-background to-purple-500/5">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{content.title}</h3>
                    <p className="text-sm text-muted-foreground">Welcome back! Here&apos;s your overview</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                      <Bell className="w-5 h-5 text-muted-foreground"/>
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                      <Calendar className="w-5 h-5 text-muted-foreground"/>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {content.stats.map((stat, i) => (<motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-xl p-4 border border-white/5">
                      <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                      <div className="flex items-end justify-between">
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <span className="text-xs text-green-400">{stat.trend}</span>
                      </div>
                    </motion.div>))}
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {content.cards.map((card, i) => (<motion.div key={card} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="glass-card rounded-xl p-4 border border-white/5 hover:border-purple-500/30 transition-colors cursor-pointer">
                      <div className="h-24 rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 mb-3 flex items-center justify-center">
                        <Activity className="w-8 h-8 text-purple-400/50"/>
                      </div>
                      <p className="text-sm font-medium text-white">{card}</p>
                    </motion.div>))}
                </div>
              </div>
            </div>

            {/* Monitor Stand */}
            <div className="relative mx-auto w-32 h-8 mt-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-gradient-to-b from-white/10 to-white/5 rounded-b-lg"/>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-2 bg-gradient-to-b from-white/10 to-transparent rounded-full"/>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);
}
