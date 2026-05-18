import { motion } from "framer-motion";
import { Users, Briefcase, Brain, ChevronUp, Star, Zap } from "lucide-react";
export function FloatingDashboard() {
    return (<div className="relative w-full h-[600px]">
      {/* Main Dashboard Card */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 right-0 glass-card rounded-2xl p-6 border border-purple-500/20 glow-purple">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-semibold">Placement Analytics</h3>
            <p className="text-sm text-muted-foreground">Real-time insights</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
            <span className="text-xs text-green-400">Live</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            { label: "Placed", value: "2,847", change: "+12%", icon: Briefcase, color: "purple" },
            { label: "In Process", value: "1,234", change: "+8%", icon: Users, color: "blue" },
            { label: "AI Matches", value: "5,621", change: "+24%", icon: Brain, color: "purple" },
            { label: "Offers", value: "892", change: "+15%", icon: Star, color: "blue" },
        ].map((stat, index) => (<motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className={`p-4 rounded-xl bg-gradient-to-br ${stat.color === "purple"
                ? "from-purple-500/10 to-transparent border border-purple-500/20"
                : "from-blue-500/10 to-transparent border border-blue-500/20"}`}>
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-4 h-4 ${stat.color === "purple" ? "text-purple-400" : "text-blue-400"}`}/>
                <span className="text-xs text-green-400 flex items-center">
                  <ChevronUp className="w-3 h-3"/>
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>))}
        </div>

        {/* Chart Placeholder */}
        <div className="h-32 rounded-xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/5 p-4">
          <div className="flex items-end justify-between h-full gap-1">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (<motion.div key={i} initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ delay: i * 0.05, duration: 0.5 }} className="flex-1 rounded-t bg-gradient-to-t from-purple-500/50 to-blue-500/50"/>))}
          </div>
        </div>
      </motion.div>

      {/* Floating AI Insight Card */}
      <motion.div animate={{ y: [0, 8, 0], x: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-32 -right-8 w-64 glass-card rounded-xl p-4 border border-blue-500/20 glow-blue">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-blue-500/10">
            <Zap className="w-4 h-4 text-blue-400"/>
          </div>
          <span className="text-sm font-medium text-white">AI Insight</span>
        </div>
        <p className="text-xs text-muted-foreground">
          78% of CS students match with tech recruiters. Consider expanding fintech partnerships.
        </p>
      </motion.div>

      {/* Student Card */}
      <motion.div animate={{ y: [0, -8, 0], x: [0, 5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-24 -left-4 w-56 glass-card rounded-xl p-4 border border-purple-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
            AS
          </div>
          <div>
            <p className="text-sm font-medium text-white">Arjun Sharma</p>
            <p className="text-xs text-muted-foreground">Top 5% Candidate</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-2 rounded-full bg-white/10">
            <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500"/>
          </div>
          <span className="text-xs text-purple-400">92%</span>
        </div>
      </motion.div>

      {/* Recruiter Match Card */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="absolute bottom-0 right-8 w-48 glass-card rounded-xl p-3 border border-green-500/20">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
          <span className="text-xs text-green-400">New Match</span>
        </div>
        <p className="text-sm text-white font-medium">TechCorp India</p>
        <p className="text-xs text-muted-foreground">15 candidates matched</p>
      </motion.div>
    </div>);
}
