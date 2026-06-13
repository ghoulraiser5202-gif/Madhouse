/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Sparkles, Rocket, ArrowRight, ShieldCheck } from "lucide-react";

interface ExitModalProps {
  onOpenSignup: () => void;
}

export default function ExitModal({ onOpenSignup }: ExitModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // If pointer is moving past top margin (indicates tab exit or closing intent)
      if (e.clientY < 20 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 2800);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#11131A]/90 border border-white/10 rounded-2xl max-w-md w-full overflow-hidden shadow-[0_0_50px_rgba(124,58,237,0.35)] relative p-6 md:p-8 backdrop-blur-xl">
        
        {/* Close trigger */}
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-4">
          <div className="w-11 h-11 bg-white/5 text-brand-secondary rounded-full flex items-center justify-center mx-auto text-lg border border-white/10">
            <Sparkles className="w-5.5 h-5.5 text-[#EC4899] animate-pulse" />
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-[#EC4899] font-mono tracking-widest uppercase font-bold">LIMITED TIME OFF-STAMP PROMO</span>
            <h4 className="font-display font-black text-xl md:text-2xl text-white tracking-tight leading-none">
              Wait! Claim Your $100 Credit!
            </h4>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Before you leave, enter your creator email to secure your free 30-day Pro Upgrade waitlist placement plus <strong>$100</strong> direct ad campaign credits.
            </p>
          </div>

          {submitted ? (
            <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl space-y-2 text-[#10B981] animate-pulse">
              <ShieldCheck className="w-6 h-6 mx-auto" />
              <h5 className="font-display font-bold text-xs">CREDIT LOCKED SUCCESSFULLY!</h5>
              <p className="text-[10px] text-slate-300 font-sans">
                We've stored your credit reservation for <strong>{email}</strong>. Check your inbox for instructions shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleClaim} className="space-y-3.5 mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your broadcaster email..."
                className="w-full bg-[#06070B] text-xs text-center text-white border border-white/5 rounded-full px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
              />
              
              <div className="flex space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsVisible(false)}
                  className="flex-1 border border-white/5 bg-white/5 text-slate-400 hover:text-white rounded-full py-2.5 text-xs font-semibold cursor-pointer"
                >
                  No, I'm okay
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#8B5CF6] hover:to-[#F43F5E] text-white rounded-full py-2.5 text-xs font-heading font-extrabold flex items-center justify-center gap-1.5 shadow"
                >
                  Lock My Credit <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          <div className="text-[9px] text-slate-500 font-mono">
            *Exclusivity contract is not required. Promo active today June 2026.
          </div>

        </div>

      </div>
    </div>
  );
}
