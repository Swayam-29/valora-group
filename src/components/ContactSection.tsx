"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full bg-alternate py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Contact Info */}
        <div className="w-full lg:w-1/3">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight">
            Secure Your Business Today
          </h2>
          <div className="w-16 h-1 bg-accent-gold mb-8" />
          <p className="text-secondary text-lg mb-10 font-light">
            Contact us for a confidential consultation. Our security specialists are available 24/7 to assess your vulnerabilities and design a custom protection plan.
          </p>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-background border border-accent-base flex items-center justify-center group-hover:bg-accent-gold transition-colors duration-300">
                <Phone className="text-foreground w-5 h-5" />
              </div>
              <span className="text-foreground font-medium text-lg">+1 (800) 555-0199</span>
            </div>
            
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-background border border-accent-base flex items-center justify-center group-hover:bg-accent-gold transition-colors duration-300">
                <Mail className="text-foreground w-5 h-5" />
              </div>
              <span className="text-foreground font-medium text-lg">operations@aquilaprotective.com</span>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-background border border-accent-base flex items-center justify-center group-hover:bg-accent-gold transition-colors duration-300">
                <MapPin className="text-foreground w-5 h-5" />
              </div>
              <span className="text-foreground font-medium text-lg">400 Commerce St, NY 10014</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full lg:w-2/3 bg-background p-10 lg:p-14 border border-white shadow-lg relative">
          <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-accent-gold pointer-events-none" />
          
          <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-secondary font-semibold">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-alternate border-b-2 border-transparent focus:border-accent-gold px-4 py-3 outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-secondary font-semibold">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-alternate border-b-2 border-transparent focus:border-accent-gold px-4 py-3 outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-secondary font-semibold">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-alternate border-b-2 border-transparent focus:border-accent-gold px-4 py-3 outline-none transition-colors"
                placeholder="john@company.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-secondary font-semibold">Message / Request</label>
              <textarea 
                rows={4}
                className="w-full bg-alternate border-b-2 border-transparent focus:border-accent-gold px-4 py-3 outline-none transition-colors resize-none"
                placeholder="Describe your security requirements..."
              />
            </div>

            <button className="mt-4 px-8 py-4 bg-foreground text-white font-bold uppercase tracking-widest hover:bg-accent-gold hover:text-foreground transition-colors duration-300 flex items-center justify-center gap-2 group">
              Submit Inquiry
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
