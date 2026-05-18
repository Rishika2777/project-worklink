import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, TrendingUp, BarChart3, Video, FileText, Sparkles, Target } from "lucide-react";
const aiCapabilities = [
    {
        icon: TrendingUp,
        title: "Placement Prediction",
        description: "AI predicts placement probability and suggests optimal career paths",
    },
    {
        icon: BarChart3,
        title: "Employability Scoring",
        description: "Comprehensive AI-driven scoring based on skills, academics, and market trends",
    },
    {
        icon: Video,
        title: "Lecture to Shorts",
        description: "AI converts lectures into engaging short-form content for better learning",
    },
    {
        icon: Target,
        title: "Smart Recommendations",
        description: "Personalized job and skill recommendations based on career goals",
    },
    {
        icon: Brain,
        title: "Recruiter Intelligence",
        description: "AI analyzes recruiter preferences for better candidate matching",
    },
    {
        icon: FileText,
        title: "AI-Generated Reports",
        description: "Automated insights and analytics reports for all stakeholders",
    },
];
export function AIEngine() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="ai-engine" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-500/5 to-background"/>
      <div className="absolute inset-0 grid-bg opacity-30"/>
      
      {/* Neural network background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (<motion.div key={i} className="absolute w-px h-32 bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" style={{
                left: `${(i / 20) * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 60 - 30}deg)`,
            }} animate={{
                opacity: [0.1, 0.5, 0.1],
                y: [0, 50, 0],
            }} transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
            }}/>))}
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400"/>
            <span className="text-sm text-purple-300">Powered by Advanced AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The Intelligence <span className="gradient-text">Behind the Platform</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our AI engine processes millions of data points to deliver actionable insights
          </p>
        </motion.div>

        {/* Main AI visualization */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="relative max-w-4xl mx-auto mb-16">
          <div className="glass-card rounded-3xl p-8 border border-purple-500/30 glow-purple">
            {/* Central AI visualization */}
            <div className="relative h-64 flex items-center justify-center">
              {/* Pulsing circles */}
              {[1, 2, 3].map((ring) => (<motion.div key={ring} className="absolute rounded-full border border-purple-500/30" style={{
                width: `${ring * 80}px`,
                height: `${ring * 80}px`,
            }} animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.1, 0.3],
            }} transition={{
                duration: 3,
                repeat: Infinity,
                delay: ring * 0.3,
            }}/>))}
              
              {/* Center brain icon */}
              <motion.div animate={{
            rotateY: [0, 360],
        }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center glow-purple">
                <Brain className="w-12 h-12 text-white"/>
              </motion.div>

              {/* Floating data points */}
              {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 100;
            return (<motion.div key={i} className="absolute w-3 h-3 rounded-full bg-purple-400" style={{
                    left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                    top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                }} animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                }} transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                }}/>);
        })}
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
              {[
            { label: "Data Points Processed", value: "10M+" },
            { label: "Prediction Accuracy", value: "94.7%" },
            { label: "Models Trained", value: "50+" },
        ].map((stat, i) => (<div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>))}
            </div>
          </div>
        </motion.div>

        {/* AI Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiCapabilities.map((capability, index) => (<motion.div key={capability.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }} className="group">
              <div className="glass-card rounded-2xl p-6 h-full border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                    <capability.icon className="w-6 h-6 text-purple-400"/>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{capability.title}</h3>
                    <p className="text-sm text-muted-foreground">{capability.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>))}
        </div>
      </div>
    </section>);
}
