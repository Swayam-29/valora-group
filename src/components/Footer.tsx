"use client";

import { Shield } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-foreground border-t border-accent-gold/20 py-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 group">
          <Shield className="w-6 h-6 text-accent-gold group-hover:text-white transition-colors duration-300" />
          <span className="text-white font-bold text-lg tracking-widest uppercase">
            Valora Group
          </span>
        </Link>
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <p className="text-white/40 text-sm font-light">
            &copy; {new Date().getFullYear()} Valora Group Intelligence. All rights reserved.
          </p>
        </div>
        <div className="flex gap-6">
          <Link href="/privacy" className="text-white/40 hover:text-white text-sm transition-colors uppercase tracking-widest">
            Privacy
          </Link>
          <Link href="/terms" className="text-white/40 hover:text-white text-sm transition-colors uppercase tracking-widest">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
