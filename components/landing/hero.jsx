import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Building2 } from "lucide-react";
import { FloatingDashboard } from "./floating-dashboard";
import { ParticleField } from "./particle-field";
export function Hero() {
    return (<section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg"/>
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse-glow"/>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1s" }}/>
      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            {/* Badge */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/20">
              <Sparkles className="w-4 h-4 text-purple-400"/>
              <span className="text-sm text-purple-300">AI-Powered Placement Platform</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-white">AI Infrastructure for</span>
              <br />
              <span className="gradient-text glow-text">Campus Employability</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Connect students, campuses, recruiters, and alumni through an intelligent placement ecosystem powered by AI.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-lg px-8 py-6 glow-purple group">
                Request Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-white/5 text-lg px-8 py-6 group">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform"/>
                Explore Platform
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 space-y-4">
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Trusted by leading institutions</p>
              <div className="flex flex-wrap gap-4">
                {[
            { icon: Users, label: "50K+ Students", value: "Active" },
            { icon: Building2, label: "35+ Campuses", value: "Partner" },
            { icon: TrendingUp, label: "₹120Cr+", value: "Placements" },
        ].map((stat, index) => (<motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + index * 0.1 }} className="flex items-center gap-2 px-4 py-2 rounded-lg glass-card border border-white/5">
                    <stat.icon className="w-4 h-4 text-purple-400"/>
                    <span className="text-white font-semibold">{stat.label}</span>
                  </motion.div>))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - Floating Dashboard */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative hidden lg:block">
            <FloatingDashboard />
          </motion.div>
        </div>
      </div>
    </section>);
}
