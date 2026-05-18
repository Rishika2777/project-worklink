import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Building2, GraduationCap, Briefcase, IndianRupee } from "lucide-react";
const stats = [
    { icon: Users, value: 50000, suffix: "+", label: "Students", prefix: "" },
    { icon: Building2, value: 120, suffix: "+", label: "Recruiters", prefix: "" },
    { icon: GraduationCap, value: 35, suffix: "+", label: "Campuses", prefix: "" },
    { icon: Briefcase, value: 5000, suffix: "+", label: "Placements", prefix: "" },
    { icon: IndianRupee, value: 120, suffix: "Cr+", label: "Opportunities Created", prefix: "₹" },
];
function AnimatedCounter({ value, prefix = "", suffix = "" }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    useEffect(() => {
        if (isInView) {
            const duration = 2000;
            const steps = 60;
            const increment = value / steps;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                }
                else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);
            return () => clearInterval(timer);
        }
    }, [isInView, value]);
    return (<span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>);
}
export function Stats() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });
    return (<section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"/>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={containerRef} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Powering India&apos;s Largest <span className="gradient-text">Placement Network</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by institutions and recruiters across the country
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (<motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className="relative group">
              <div className="glass-card rounded-2xl p-6 text-center border border-white/5 hover:border-purple-500/30 transition-all duration-300 h-full">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition-all duration-300"/>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 text-purple-400"/>
                  </div>
                  <p className="text-3xl sm:text-4xl font-bold text-white mb-2">
                    <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix}/>
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>))}
        </div>
      </div>
    </section>);
}
