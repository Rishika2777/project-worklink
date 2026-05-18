import { Twitter, Linkedin, Youtube, Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
const footerLinks = {
    product: {
        title: "Product",
        links: [
            { label: "Features", href: "#features" },
            { label: "AI Engine", href: "#ai-engine" },
            { label: "Pricing", href: "#pricing" },
            { label: "Integrations", href: "#" },
            { label: "API", href: "#" },
        ],
    },
    solutions: {
        title: "Solutions",
        links: [
            { label: "For Students", href: "#" },
            { label: "For Campuses", href: "#" },
            { label: "For Recruiters", href: "#" },
            { label: "For Alumni", href: "#" },
            { label: "Enterprise", href: "#" },
        ],
    },
    resources: {
        title: "Resources",
        links: [
            { label: "Blog", href: "#" },
            { label: "Documentation", href: "#" },
            { label: "Help Center", href: "#" },
            { label: "Webinars", href: "#" },
            { label: "Case Studies", href: "#" },
        ],
    },
    company: {
        title: "Company",
        links: [
            { label: "About Us", href: "#" },
            { label: "Careers", href: "#" },
            { label: "Press", href: "#" },
            { label: "Contact", href: "#" },
            { label: "Partners", href: "#" },
        ],
    },
};
const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Instagram, href: "#", label: "Instagram" },
];
export function Footer() {
    return (<footer className="relative border-t border-white/5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-black/50"/>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg rotate-45"/>
                <div className="absolute inset-1 bg-background rounded-md rotate-45"/>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-white">
                Networkally<span className="text-purple-400">.ai</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-xs">
              AI Infrastructure for Campus Employability. Transforming how students, campuses, recruiters, and alumni connect.
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-white">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <Input type="email" placeholder="Enter your email" className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground"/>
                <Button className="bg-purple-600 hover:bg-purple-500">
                  <ArrowRight className="w-4 h-4"/>
                </Button>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (<div key={section.title}>
              <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (<li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>))}
              </ul>
            </div>))}
        </div>

        {/* Contact Bar */}
        <div className="py-8 border-t border-white/5">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400"/>
                <span>hello@networkally.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400"/>
                <span>+91 80 1234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400"/>
                <span>Bangalore, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (<a key={social.label} href={social.href} className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-purple-500/10 hover:border-purple-500/30 transition-all" aria-label={social.label}>
                  <social.icon className="w-4 h-4 text-muted-foreground hover:text-white"/>
                </a>))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Networkally.ai. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>);
}
