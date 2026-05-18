import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
const testimonials = [
    {
        name: "Dr. Rajesh Kumar",
        role: "Training & Placement Officer",
        organization: "IIT Delhi",
        content: "Networkally.ai has transformed our placement process. The AI-driven insights have helped us achieve a 40% improvement in placement rates. The platform's analytics give us unprecedented visibility into student employability.",
        rating: 5,
        type: "tpo",
    },
    {
        name: "Sneha Patel",
        role: "Final Year Student",
        organization: "NIT Trichy",
        content: "The AI career copilot helped me identify skill gaps I never knew I had. Within 3 months of focused preparation using the platform's recommendations, I landed my dream job at a top tech company.",
        rating: 5,
        type: "student",
    },
    {
        name: "Amit Saxena",
        role: "HR Director",
        organization: "TechCorp India",
        content: "As a recruiter, the quality of candidates we receive through Networkally.ai is exceptional. The AI matching saves us countless hours, and the campus analytics help us make data-driven hiring decisions.",
        rating: 5,
        type: "recruiter",
    },
    {
        name: "Priya Menon",
        role: "Alumni & Mentor",
        organization: "Google",
        content: "Being able to give back to my alma mater through the alumni network has been incredibly rewarding. I've mentored 15 students and referred 8 for positions. The platform makes it seamless.",
        rating: 5,
        type: "alumni",
    },
    {
        name: "Prof. Sunita Sharma",
        role: "Dean of Placements",
        organization: "BITS Pilani",
        content: "The campus command center gives us real-time visibility into our placement operations. We can now predict at-risk students early and intervene with targeted training programs.",
        rating: 5,
        type: "tpo",
    },
    {
        name: "Vikram Singh",
        role: "Campus Recruitment Lead",
        organization: "Microsoft India",
        content: "Networkally.ai's recruiter hub has streamlined our campus hiring. We've reduced time-to-hire by 60% while improving candidate quality. The AI recommendations are spot-on.",
        rating: 5,
        type: "recruiter",
    },
];
export function Testimonials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [currentIndex, setCurrentIndex] = useState(0);
    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };
    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };
    return (<section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"/>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            See what our users say about transforming their placement experience
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="max-w-4xl mx-auto mb-12">
          <div className="relative glass-card rounded-3xl p-8 md:p-12 border border-purple-500/20 glow-purple">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-purple-500/20"/>
            
            <motion.div key={currentIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="relative z-10">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (<Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400"/>))}
              </div>

              <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">
                &quot;{testimonials[currentIndex].content}&quot;
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                    {testimonials[currentIndex].name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonials[currentIndex].name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                    <p className="text-sm text-purple-400">{testimonials[currentIndex].organization}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={prevTestimonial} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <ChevronLeft className="w-5 h-5 text-white"/>
                  </button>
                  <button onClick={nextTestimonial} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <ChevronRight className="w-5 h-5 text-white"/>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (<button key={i} onClick={() => setCurrentIndex(i)} className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? "w-8 bg-purple-500" : "bg-white/20"}`}/>))}
            </div>
          </div>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (<motion.div key={testimonial.name} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }} className="glass-card rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 transition-all">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400"/>))}
              </div>
              <p className="text-muted-foreground mb-4 line-clamp-4">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                  {testimonial.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.organization}</p>
                </div>
              </div>
            </motion.div>))}
        </div>
      </div>
    </section>);
}
