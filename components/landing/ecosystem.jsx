import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Users, GraduationCap, Building2, UserCheck } from "lucide-react";
const nodes = [
    { icon: GraduationCap, label: "Students", position: "top", color: "purple" },
    { icon: Building2, label: "Campuses", position: "right", color: "blue" },
    { icon: Users, label: "Recruiters", position: "bottom", color: "purple" },
    { icon: UserCheck, label: "Alumni", position: "left", color: "blue" },
];
export function Ecosystem() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The Connected <span className="gradient-text">Ecosystem</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            AI Engine at the core, connecting all stakeholders seamlessly
          </p>
        </motion.div>

        {/* Ecosystem Visualization */}
        <div className="relative max-w-3xl mx-auto aspect-square">
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
            {/* Animated lines from center to nodes */}
            {[45, 135, 225, 315].map((angle, i) => {
            const x2 = 200 + 140 * Math.cos((angle * Math.PI) / 180);
            const y2 = 200 + 140 * Math.sin((angle * Math.PI) / 180);
            return (<motion.line key={angle} x1="200" y1="200" x2={x2} y2={y2} stroke="url(#lineGradient)" strokeWidth="2" initial={{ pathLength: 0, opacity: 0 }} animate={isInView ? { pathLength: 1, opacity: 1 } : {}} transition={{ duration: 1, delay: 0.5 + i * 0.2 }}/>);
        })}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4"/>
              </linearGradient>
            </defs>
          </svg>

          {/* Center AI Engine */}
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              {/* Outer glow rings */}
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -inset-8 rounded-full bg-purple-500/20"/>
              <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.05, 0.2] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="absolute -inset-16 rounded-full bg-blue-500/10"/>
              
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center glow-purple">
                <div className="absolute inset-1 rounded-full bg-background flex items-center justify-center">
                  <div className="text-center">
                    <Brain className="w-10 h-10 text-purple-400 mx-auto mb-1"/>
                    <span className="text-xs font-semibold text-white">AI Engine</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Surrounding Nodes */}
          {nodes.map((node, index) => {
            const positions = {
                top: "top-4 left-1/2 -translate-x-1/2",
                right: "top-1/2 right-4 -translate-y-1/2",
                bottom: "bottom-4 left-1/2 -translate-x-1/2",
                left: "top-1/2 left-4 -translate-y-1/2",
            };
            return (<motion.div key={node.label} initial={{ scale: 0, opacity: 0 }} animate={isInView ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.7 + index * 0.15 }} className={`absolute ${positions[node.position]} z-10`}>
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }} className={`glass-card rounded-2xl p-5 border ${node.color === "purple" ? "border-purple-500/30" : "border-blue-500/30"}`}>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`p-3 rounded-xl ${node.color === "purple"
                    ? "bg-purple-500/10 border border-purple-500/20"
                    : "bg-blue-500/10 border border-blue-500/20"}`}>
                      <node.icon className={`w-6 h-6 ${node.color === "purple" ? "text-purple-400" : "text-blue-400"}`}/>
                    </div>
                    <span className="text-sm font-medium text-white">{node.label}</span>
                  </div>
                </motion.div>
              </motion.div>);
        })}

          {/* Data flow particles */}
          {[0, 1, 2, 3].map((i) => (<motion.div key={i} className="absolute w-2 h-2 rounded-full bg-purple-400" initial={{ opacity: 0 }} animate={isInView ? {
                opacity: [0, 1, 0],
                x: [0, (i % 2 === 0 ? 100 : -100) * (i < 2 ? 1 : -1)],
                y: [0, (i < 2 ? -100 : 100) * (i % 2 === 0 ? 1 : -1)],
            } : {}} transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "linear",
            }} style={{
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
            }}/>))}
        </div>
      </div>
    </section>);
}
