import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Building2, Briefcase, Users } from "lucide-react";
const features = [
    {
        icon: GraduationCap,
        title: "Student Career OS",
        description: "Empower students with AI-driven career intelligence and placement tracking",
        highlights: ["AI career copilot", "Placement tracking", "Resume intelligence", "Skill analytics"],
        gradient: "from-purple-500/20 to-pink-500/10",
        borderColor: "border-purple-500/30",
        route: "/student",
        cta: "Open Student Page",
    },
    {
        icon: Building2,
        title: "Campus Command Center",
        description: "Centralized placement operations with real-time analytics and AI insights",
        highlights: ["Placement operations", "Department analytics", "AI risk detection", "Training management"],
        gradient: "from-blue-500/20 to-cyan-500/10",
        borderColor: "border-blue-500/30",
        route: "/campus",
        cta: "Open Campus Page",
    },
    {
        icon: Briefcase,
        title: "Recruiter Intelligence Hub",
        description: "Discover and match with top talent using AI-powered candidate matching",
        highlights: ["Talent discovery", "AI candidate matching", "Hiring pipeline", "Campus analytics"],
        gradient: "from-purple-500/20 to-blue-500/10",
        borderColor: "border-purple-500/30",
        route: "/company",
        cta: "Open Company Page",
    },
    {
        icon: Users,
        title: "Alumni Network",
        description: "Leverage alumni connections for mentorship, referrals, and hiring",
        highlights: ["Mentorship programs", "Referral system", "Alumni hiring", "Networking events"],
        gradient: "from-blue-500/20 to-purple-500/10",
        borderColor: "border-blue-500/30",
    },
];
export function Features() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="features" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30"/>
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]"/>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Powerful Features for <span className="gradient-text">Every Stakeholder</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive platform designed to serve students, campuses, recruiters, and alumni
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (<motion.div key={feature.title} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.15 }} className="group relative">
              <div className={`glass-card rounded-3xl p-8 h-full border ${feature.borderColor} hover:border-opacity-50 transition-all duration-500`}>
                {/* Gradient background */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}/>
                
                <div className="relative z-10">
                  {feature.route && (<Link to={feature.route} className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white hover:border-purple-500/50 hover:bg-purple-500/15 transition-all" aria-label={feature.cta}>
                      <ArrowRight className="w-5 h-5"/>
                    </Link>)}

                  {/* Icon */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} border ${feature.borderColor}`}>
                      <feature.icon className="w-8 h-8 text-white"/>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 text-lg">{feature.description}</p>

                  {/* Highlights */}
                  <div className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight, i) => (<motion.div key={highlight} initial={{ opacity: 0, x: -10 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.3, delay: 0.5 + index * 0.15 + i * 0.1 }} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"/>
                        <span className="text-sm text-white/80">{highlight}</span>
                      </motion.div>))}
                  </div>

                </div>
              </div>
            </motion.div>))}
        </div>
      </div>
    </section>);
}
