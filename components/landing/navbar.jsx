import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
const navItems = [
    { label: "Features", href: "/#features" },
    { label: "Solutions", href: "/#solutions" },
    { label: "AI Engine", href: "/#ai-engine" },
    { label: "Alumni Network", href: "/#alumni" },
    { label: "Resources", href: "/#resources" },
    { label: "Pricing", href: "/#pricing" },
];
export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (<>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? "glass border-b border-white/5"
            : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg rotate-45 group-hover:rotate-[55deg] transition-transform duration-300"/>
                <div className="absolute inset-1 bg-background rounded-md rotate-45 group-hover:rotate-[55deg] transition-transform duration-300"/>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-white">
                Networkally<span className="text-purple-400">.ai</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (<a key={item.label} href={item.href} className="px-4 py-2 text-sm text-muted-foreground hover:text-white transition-colors relative group">
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"/>
                </a>))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button asChild variant="ghost" className="text-muted-foreground hover:text-white hover:bg-white/5">
                <Link to="/signin">
                  Login
                </Link>
              </Button>
              <Button asChild className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white border-0 glow-purple">
                <Link to="/signup">
                Sign Up
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-white">
              {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (<motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-40 lg:hidden pt-20">
            <div className="absolute inset-0 bg-background/95 backdrop-blur-xl"/>
            <div className="relative p-6 space-y-4">
              {navItems.map((item, index) => (<motion.div key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                  <a href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-lg text-muted-foreground hover:text-white transition-colors border-b border-white/5">
                    {item.label}
                  </a>
                </motion.div>))}
              <div className="pt-4 space-y-3">
                <Button asChild variant="outline" className="w-full border-white/10 text-white">
                  <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  Request Demo
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>)}
      </AnimatePresence>
    </>);
}
