import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Bell, Award, Calendar, Briefcase, Heart, MessageSquare, Share2 } from "lucide-react";
const feedItems = [
    {
        type: "announcement",
        icon: Bell,
        title: "Microsoft Campus Drive",
        content: "Microsoft is visiting our campus on 15th Feb for SDE roles. Registration open now!",
        time: "2 hours ago",
        engagement: { likes: 234, comments: 45 },
        color: "purple",
    },
    {
        type: "achievement",
        icon: Award,
        title: "New Milestone",
        content: "Congratulations to Batch 2024! 500+ students placed with average package of ₹12.5 LPA",
        time: "5 hours ago",
        engagement: { likes: 567, comments: 89 },
        color: "blue",
    },
    {
        type: "workshop",
        icon: Calendar,
        title: "AI/ML Workshop",
        content: "Join us for a 3-day intensive workshop on Machine Learning fundamentals. Register now!",
        time: "1 day ago",
        engagement: { likes: 189, comments: 32 },
        color: "purple",
    },
    {
        type: "placement",
        icon: Briefcase,
        title: "Placement Update",
        content: "Google has extended 15 offers to our students with packages up to ₹45 LPA. Proud moment!",
        time: "2 days ago",
        engagement: { likes: 892, comments: 156 },
        color: "blue",
    },
];
export function CampusFeed() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="resources" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Campus <span className="gradient-text">Communication Hub</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Stay connected with real-time updates, announcements, and achievements
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {feedItems.map((item, index) => (<motion.div key={item.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }} className="group">
              <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 transition-all duration-300">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl ${item.color === "purple"
                ? "bg-purple-500/10 border border-purple-500/20"
                : "bg-blue-500/10 border border-blue-500/20"}`}>
                    <item.icon className={`w-5 h-5 ${item.color === "purple" ? "text-purple-400" : "text-blue-400"}`}/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground capitalize">{item.type}</p>
                  </div>
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-4">{item.content}</p>

                {/* Engagement */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-purple-400 transition-colors">
                      <Heart className="w-4 h-4"/>
                      {item.engagement.likes}
                    </button>
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-400 transition-colors">
                      <MessageSquare className="w-4 h-4"/>
                      {item.engagement.comments}
                    </button>
                  </div>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors">
                    <Share2 className="w-4 h-4"/>
                    Share
                  </button>
                </div>
              </div>
            </motion.div>))}
        </div>

        {/* Load More */}
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }} className="text-center mt-8">
          <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-purple-500/10 hover:border-purple-500/30 transition-all">
            View All Updates
          </button>
        </motion.div>
      </div>
    </section>);
}
