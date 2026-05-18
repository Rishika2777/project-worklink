import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check, AlertCircle, Sparkles } from "lucide-react";
const traditionalProblems = [
    "Fragmented tools across departments",
    "Manual, time-consuming operations",
    "Disconnected alumni networks",
    "Poor recruiter visibility",
    "No employability intelligence",
    "Outdated placement tracking",
];
const networkallySolutions = [
    "AI-driven placement workflows",
    "Automated recruiter intelligence",
    "Connected alumni referral network",
    "Real-time employability analytics",
    "Unified campus operating system",
    "Predictive placement insights",
];
export function Problem() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="solutions" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-50"/>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px]"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400"/>
            <span className="text-sm text-purple-300">The Transformation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            From Chaos to <span className="gradient-text">Intelligence</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            See how Networkally.ai transforms traditional placement systems into an AI-powered ecosystem
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Traditional Systems */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
            <div className="glass-card rounded-3xl p-8 border border-red-500/20 h-full">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/5 to-transparent"/>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                    <AlertCircle className="w-6 h-6 text-red-400"/>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Traditional Systems</h3>
                    <p className="text-sm text-muted-foreground">Outdated & Fragmented</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {traditionalProblems.map((problem, index) => (<motion.li key={problem} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }} className="flex items-center gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10">
                      <div className="p-1 rounded-full bg-red-500/20">
                        <X className="w-4 h-4 text-red-400"/>
                      </div>
                      <span className="text-muted-foreground">{problem}</span>
                    </motion.li>))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Networkally Solution */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="relative">
            <div className="glass-card rounded-3xl p-8 border border-purple-500/20 h-full glow-purple">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/5"/>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <Sparkles className="w-6 h-6 text-purple-400"/>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Networkally.ai</h3>
                    <p className="text-sm text-purple-300">AI-Powered Intelligence</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {networkallySolutions.map((solution, index) => (<motion.li key={solution} initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }} className="flex items-center gap-3 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                      <div className="p-1 rounded-full bg-gradient-to-br from-purple-500 to-blue-500">
                        <Check className="w-4 h-4 text-white"/>
                      </div>
                      <span className="text-white">{solution}</span>
                    </motion.li>))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);
}
