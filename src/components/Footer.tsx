/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Zap, Github, Twitter, Youtube, Trophy, Mail, ShieldCheck } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 2500);
  };

  const internalLinks = [
    { title: "Platform", items: [
      { name: "Live Streams", tab: "home" },
      { name: "Creator Studio", tab: "creators" },
      { name: "Reward Program", tab: "viewers" },
      { name: "Categories Hub", tab: "categories" },
      { name: "Pricing Specs", tab: "pricing" }
    ] },
    { title: "Resources", items: [
      { name: "Growth Blog", tab: "blog" },
      { name: "Support FAQs", tab: "home" },
      { name: "Developer APIs", tab: "contact" },
      { name: "Desktop App", tab: "downloads" }
    ] },
    { title: "Company", items: [
      { name: "Aesthetic Mission", tab: "about" },
      { name: "Remote Careers", tab: "careers" },
      { name: "Brand Press Kit", tab: "about" },
      { name: "Direct Relations", tab: "contact" }
    ] }
  ];

  return (
    <footer className="bg-[#06070B] border-t border-white/5 pt-16 pb-12 relative overflow-hidden">
      
      {/* Aurora Ambient light trail */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Brand Presentation Left Box */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-6 h-6 text-[#7C3AED] fill-[#7C3AED]" />
              <span className="font-display font-black text-xl text-white tracking-tight">MADHOUSE</span>
            </div>
            
            <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-sm">
              MADHOUSE is the world's fastest streaming hub, empowering creators with an unmatched 90/10 revenue split, sub-second latency, and organic AI-driven discovery engines.
            </p>

            <div className="flex items-center space-x-3.5 pt-2">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg border border-white/5 transition">
                <Twitter className="w-3.8 h-3.8" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2.2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg border border-white/5 transition">
                <Youtube className="w-3.8 h-3.8" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2.2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg border border-white/5 transition">
                <Github className="w-3.8 h-3.8" />
              </a>
            </div>
          </div>

          {/* Sitemaps */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6">
            {internalLinks.map((cat) => (
              <div key={cat.title} className="flex flex-col space-y-3">
                <h5 className="text-[11px] font-heading font-extrabold text-[#A855F7] tracking-wider uppercase">{cat.title}</h5>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item.name}>
                      <button
                        onClick={() => setActiveTab(item.tab)}
                        className="text-xs text-slate-400 hover:text-[#7C3AED] transition font-sans hover:translate-x-1 duration-150 inline-block"
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h5 className="text-[11px] font-heading font-extrabold text-[#7C3AED] tracking-wider uppercase flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> Newsletter Capture
            </h5>
            <p className="text-xs text-slate-400 font-sans leading-normal">
              Get creator-growth analytics, platform upgrades, and exclusive waitlist alerts delivered straight weekly.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/40 text-[#10B981] rounded-lg border border-emerald-500/30 text-xs font-semibold tracking-wide animate-pulse flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Subscribed! Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your creator email..."
                  required
                  className="bg-white/5 text-xs text-white border border-white/5 rounded-full px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                />
                <button
                  type="submit"
                  className="bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-bold py-2.5 rounded-full transition"
                >
                  Join the Network Letter
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Lower row */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-slate-500 font-mono">
            © 2026 MADHOUSE INC. ALL RIGHTS RESERVED. BROKEN PATTERNS REPROGRAMMED.
          </p>
          <div className="flex space-x-5 text-[10px] text-slate-400 font-mono">
            <a href="#privacy" className="hover:text-white transition">PRIVACY CHARTER</a>
            <a href="#terms" className="hover:text-white transition">STREAMING COMPLIANCE TERMS</a>
            <a href="#dmca" className="hover:text-white transition">DMCA SAFE HARBOR ACT</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
