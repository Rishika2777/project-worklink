import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Award, Briefcase, MessageSquare, ArrowRight } from "lucide-react";
const alumniProfiles = [
    {
        name: "Priya Sharma",
        role: "Senior Engineer",
        company: "Google",
        year: "2019",
        image: "PS",
        mentees: 12,
        referrals: 8,
    },
    {
        name: "Rahul Verma",
        role: "Product Manager",
        company: "Microsoft",
        year: "2018",
        image: "RV",
        mentees: 8,
        referrals: 15,
    },
    {
        name: "Anita Desai",
        role: "Data Scientist",
        company: "Amazon",
        year: "2020",
        image: "AD",
        mentees: 6,
        referrals: 4,
    },
    {
        name: "Karthik Iyer",
        role: "Tech Lead",
        company: "Meta",
        year: "2017",
        image: "KI",
        mentees: 15,
        referrals: 22,
    },
];
const companyLogos = [
    "Google", "Microsoft", "Amazon", "Meta", "Apple",
    "Flipkart", "Swiggy", "Razorpay", "Stripe", "Netflix"
];
export function Alumni() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (<section id="alumni" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20"/>
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[150px]"/>
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[150px]"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The Power of <span className="gradient-text">Alumni Network</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Connect with successful alumni for mentorship, referrals, and career guidance
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { icon: Users, label: "Active Alumni", value: "25,000+" },
            { icon: MessageSquare, label: "Mentorship Sessions", value: "15,000+" },
            { icon: Briefcase, label: "Successful Referrals", value: "3,500+" },
            { icon: Award, label: "Companies Represented", value: "500+" },
        ].map((stat, i) => (<div key={stat.label} className="glass-card rounded-2xl p-5 border border-white/5 text-center">
              <stat.icon className="w-6 h-6 text-purple-400 mx-auto mb-2"/>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>))}
        </motion.div>

        {/* Alumni Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {alumniProfiles.map((alumni, index) => (<motion.div key={alumni.name} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }} className="group">
              <div className="glass-card rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 h-full">
                {/* Profile */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                    {alumni.image}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{alumni.name}</h3>
                    <p className="text-sm text-muted-foreground">{alumni.role}</p>
                    <p className="text-sm text-purple-400">{alumni.company}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">{alumni.mentees}</p>
                    <p className="text-xs text-muted-foreground">Mentees</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">{alumni.referrals}</p>
                    <p className="text-xs text-muted-foreground">Referrals</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">{alumni.year}</p>
                    <p className="text-xs text-muted-foreground">Batch</p>
                  </div>
                </div>

                {/* Connect button */}
                <button className="w-full mt-4 py-2 rounded-xl bg-white/5 text-sm text-white hover:bg-purple-500/20 transition-colors flex items-center justify-center gap-2 group-hover:bg-purple-500/10">
                  Connect
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                </button>
              </div>
            </motion.div>))}
        </div>

        {/* Company Logos */}
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.6 }}>
          <p className="text-center text-sm text-muted-foreground mb-6">
            Alumni working at top companies worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {companyLogos.map((company, i) => (<motion.div key={company} initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.7 + i * 0.05 }} className="px-6 py-3 rounded-xl bg-white/5 border border-white/5 text-muted-foreground hover:text-white hover:border-purple-500/30 transition-all">
                {company}
              </motion.div>))}
          </div>
        </motion.div>
      </div>
    </section>);
}
