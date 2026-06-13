/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Views from "./components/Views";
import ExitModal from "./components/ExitModal";
import SocialProofBadges from "./components/SocialProofBadges";
import AuthScreens from "./components/AuthScreens";
import { Sparkles, Trophy, X, ArrowRight, Zap, Gift } from "lucide-react";

export const faqCategories = [
  "All",
  "Monetization",
  "Technical Specs",
  "Getting Started",
  "Creator Program",
  "Moderation"
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  
  // Auth screen triggers
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  
  // Logged-in simulated user key-value
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  // Sticky conversion CTA dismiss state
  const [stickyDismissed, setStickyDismissed] = useState(false);

  // On page state navigation, scroll to top automatically for realistic SPA feel!
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  const handleOpenLogin = () => {
    setAuthMode("login");
    setAuthOpen(true);
  };

  const handleOpenSignup = () => {
    setAuthMode("signup");
    setAuthOpen(true);
  };

  const handleAuthSuccess = (username: string) => {
    setCurrentUser(username);
  };

  return (
    <div className="relative min-h-screen bg-[#06070B] text-[#FFFFFF] font-sans selection:bg-brand-primary selection:text-white flex flex-col justify-between overflow-x-hidden">
      
      {/* Background radial aurora accent glows */}
      <div className="absolute top-[20%] left-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute top-[60%] right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none select-none" />

      {/* Primary Global Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenSignup={handleOpenSignup} 
        onOpenLogin={handleOpenLogin} 
      />

      {/* Core Dynamic Content Container mapping SEO details */}
      <main className="flex-grow w-full relative z-10">
        <Views 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onOpenSignup={handleOpenSignup} 
          onOpenLogin={handleOpenLogin} 
        />
      </main>

      {/* Sticky Bottom Conversion Conversion CTA Drawer */}
      {!stickyDismissed && activeTab !== "creators" && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-md z-45 bg-[#11131A]/90 border border-white/10 rounded-2xl p-4 md:p-5 shadow-[0_10px_40px_rgba(124,58,237,0.3)] backdrop-blur-xl animate-slide-up flex flex-col space-y-3">
          
          <button 
            onClick={() => setStickyDismissed(true)} 
            className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start space-x-3 pr-4">
            <div className="p-2 sm:p-2.5 bg-[#7C3AED]/10 border border-white/5 rounded-xl text-brand-secondary flex-shrink-0">
              <Gift className="w-5 h-5 animate-pulse" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[9px] bg-[#EC4899]/15 text-[#EC4899] font-mono px-1.5 py-0.2 rounded border border-[#EC4899]/20 font-bold uppercase">PRO MO</span>
                <span className="text-xs font-bold text-white tracking-wide">EXCLUSIVE 90/10 CORE SPLIT REGISTER</span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                Unlock instant OBS server keys, direct payouts, and zero mid-rolls by submitting your channel link today. 
              </p>
            </div>
          </div>

          <div className="flex space-x-2 pt-1">
            <button 
              onClick={() => { setActiveTab("creators"); setStickyDismissed(true); }}
              className="flex-1 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-full py-2.2 text-xxs font-heading font-extrabold text-center hover:opacity-90 transition flex items-center justify-center gap-1 font-sans cursor-pointer shadow-md shadow-[#7C3AED]/10"
            >
              Estimate Income <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => { handleOpenSignup(); setStickyDismissed(true); }}
              className="px-4.5 border border-white/5 bg-white/5 text-slate-300 hover:text-white rounded-full text-xxs font-semibold font-sans cursor-pointer"
            >
              Sign Up
            </button>
          </div>

        </div>
      )}

      {/* Global conversion widgets on backdrop */}
      <ExitModal onOpenSignup={handleOpenSignup} />
      <SocialProofBadges />

      {/* Auth Screen Overlay Popup Trigger */}
      {authOpen && (
        <AuthScreens 
          activeMode={authMode} 
          onClose={() => setAuthOpen(false)} 
          onSuccess={handleAuthSuccess} 
        />
      )}

      {/* Global Interactive Navigation Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
