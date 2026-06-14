"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // On inner pages, always show the solid navbar
  const showSolid = !isHome || scrolled;

  const links = [
    { name: "iSOC Center", href: "/services/isoc" },
    { name: "POPS Platform", href: "/services/pops" },
    { name: "Tech Solutions", href: "/services/technology" },
    { name: "Guarding", href: "/services/guarding" },
    { name: "Global Risk", href: "/services/global-risk" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b backdrop-blur-xl ${
        showSolid
          ? "bg-background/80 border-accent-base/20 shadow-sm py-4"
          : "bg-transparent border-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-3 group"
        >
          <Shield className={`w-8 h-8 transition-colors duration-300 ${showSolid ? 'text-foreground' : 'text-white'}`} />
          <span className={`font-black text-xl tracking-[0.2em] hidden sm:block uppercase transition-colors duration-300 ${showSolid ? 'text-foreground' : 'text-white'}`}>
            Valora
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-bold uppercase tracking-widest transition-colors duration-300 hover:text-accent-gold ${showSolid ? 'text-foreground' : 'text-white'}`}
            >
              {item.name}
            </Link>
          ))}
          
          <button className="px-6 py-2.5 bg-accent-gold text-foreground text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 border border-transparent hover:border-accent-gold">
            Get Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            className={`w-10 h-10 flex items-center justify-center transition-colors ${showSolid ? 'text-foreground' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-accent-base/20 md:hidden shadow-lg"
          >
            <div className="flex flex-col px-6 py-6 gap-6">
              {links.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground hover:text-accent-gold text-lg font-bold uppercase tracking-wider transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <button className="w-full px-6 py-4 bg-accent-gold text-foreground font-bold uppercase tracking-widest hover:bg-foreground hover:text-white transition-colors duration-300">
                Get Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

