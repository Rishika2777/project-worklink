import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";
export function Analytics() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Placement Intelligence <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Deep insights into placement trends, salary analytics, and hiring patterns
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Placement Funnel */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="glass-card rounded-3xl p-6 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <TrendingUp className="w-5 h-5 text-purple-400"/>
              </div>
              <h3 className="text-lg font-semibold text-white">Placement Funnel</h3>
            </div>
            
            {/* Funnel visualization */}
            <div className="space-y-3">
              {[
            { label: "Eligible Students", value: 5000, width: 100, color: "from-purple-500 to-purple-600" },
            { label: "Applied", value: 4200, width: 84, color: "from-purple-500 to-blue-500" },
            { label: "Shortlisted", value: 2800, width: 56, color: "from-blue-500 to-blue-600" },
            { label: "Interviewed", value: 1500, width: 30, color: "from-blue-500 to-cyan-500" },
            { label: "Placed", value: 1200, width: 24, color: "from-cyan-500 to-green-500" },
        ].map((stage, i) => (<motion.div key={stage.label} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }} className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">{stage.label}</span>
                    <span className="text-sm font-medium text-white">{stage.value.toLocaleString()}</span>
                  </div>
                  <div className="h-8 rounded-lg bg-white/5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${stage.width}%` } : {}} transition={{ duration: 1, delay: 0.5 + i * 0.1 }} className={`h-full rounded-lg bg-gradient-to-r ${stage.color}`}/>
                  </div>
                </motion.div>))}
            </div>
          </motion.div>

          {/* Salary Trends */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="glass-card rounded-3xl p-6 border border-blue-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <BarChart3 className="w-5 h-5 text-blue-400"/>
              </div>
              <h3 className="text-lg font-semibold text-white">Salary Trends (in LPA)</h3>
            </div>

            {/* Bar chart visualization */}
            <div className="flex items-end justify-between h-48 gap-2 px-4">
              {[
            { year: "2021", value: 8.2 },
            { year: "2022", value: 9.5 },
            { year: "2023", value: 10.8 },
            { year: "2024", value: 11.5 },
            { year: "2025", value: 12.5 },
        ].map((item, i) => (<div key={item.year} className="flex flex-col items-center gap-2 flex-1">
                  <motion.div initial={{ height: 0 }} animate={isInView ? { height: `${(item.value / 15) * 100}%` } : {}} transition={{ duration: 0.8, delay: 0.6 + i * 0.1 }} className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-purple-500 relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="px-2 py-1 rounded bg-white/10 text-xs text-white whitespace-nowrap">
                        ₹{item.value}L
                      </div>
                    </div>
                  </motion.div>
                  <span className="text-xs text-muted-foreground">{item.year}</span>
                </div>))}
            </div>
          </motion.div>

          {/* Department Heatmap */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="glass-card rounded-3xl p-6 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <PieChart className="w-5 h-5 text-purple-400"/>
              </div>
              <h3 className="text-lg font-semibold text-white">Department Performance</h3>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
            { dept: "CSE", rate: 95 },
            { dept: "ECE", rate: 88 },
            { dept: "ME", rate: 75 },
            { dept: "CE", rate: 70 },
            { dept: "EE", rate: 82 },
            { dept: "IT", rate: 91 },
            { dept: "AIDS", rate: 93 },
            { dept: "MBA", rate: 85 },
        ].map((item, i) => (<motion.div key={item.dept} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.6 + i * 0.05 }} className={`aspect-square rounded-xl flex flex-col items-center justify-center ${item.rate >= 90 ? "bg-green-500/20 border border-green-500/30" :
                item.rate >= 80 ? "bg-blue-500/20 border border-blue-500/30" :
                    item.rate >= 70 ? "bg-yellow-500/20 border border-yellow-500/30" :
                        "bg-red-500/20 border border-red-500/30"}`}>
                  <span className="text-sm font-medium text-white">{item.dept}</span>
                  <span className="text-lg font-bold text-white">{item.rate}%</span>
                </motion.div>))}
            </div>
          </motion.div>

          {/* Recruiter Engagement */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.5 }} className="glass-card rounded-3xl p-6 border border-blue-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <Activity className="w-5 h-5 text-blue-400"/>
              </div>
              <h3 className="text-lg font-semibold text-white">Top Recruiters</h3>
            </div>

            <div className="space-y-3">
              {[
            { name: "TechCorp India", hires: 156, growth: "+24%" },
            { name: "Global Systems", hires: 134, growth: "+18%" },
            { name: "InnovateTech", hires: 98, growth: "+32%" },
            { name: "DataDriven Co", hires: 87, growth: "+15%" },
            { name: "CloudFirst Ltd", hires: 76, growth: "+28%" },
        ].map((recruiter, i) => (<motion.div key={recruiter.name} initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.7 + i * 0.1 }} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                      {i + 1}
                    </div>
                    <span className="text-sm font-medium text-white">{recruiter.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{recruiter.hires} hires</p>
                    <p className="text-xs text-green-400">{recruiter.growth}</p>
                  </div>
                </motion.div>))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>);
}
