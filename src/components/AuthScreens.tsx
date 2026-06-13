/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Zap, X, ShieldCheck, Mail, Lock, Sparkles, Key, Check, ChevronRight, User } from "lucide-react";

interface AuthProps {
  onClose: () => void;
  activeMode: "login" | "signup";
  onSuccess: (username: string) => void;
}

export default function AuthScreens({ onClose, activeMode, onSuccess }: AuthProps) {
  const [mode, setMode] = useState<"login" | "signup">(activeMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [currentStep, setCurrentStep] = useState(1); // For multi-step signup onboarding!

  // Multi-step signup fields
  const [streamHandle, setStreamHandle] = useState("");
  const [streamCategory, setStreamCategory] = useState("Gaming");
  const [streamKey, setStreamKey] = useState("live_920371_mad_key_x8291f0z9a");
  const [keyCopied, setKeyCopied] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    onSuccess(username || email.split("@")[0]);
    onClose();
  };

  const handleSignupNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === 1) {
      if (!email.trim() || !username.trim()) return;
      setStreamHandle(username.toLowerCase().replace(/\s+/g, "_"));
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3); // Go to Stream Key credentials!
    } else {
      onSuccess(username);
      onClose();
    }
  };

  const copyKey = () => {
    setKeyCopied(true);
    navigator.clipboard.writeText(streamKey);
    setTimeout(() => setKeyCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06070B]/95 backdrop-blur-md overflow-y-auto">
      
      {/* Outer Glow container */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-primary/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="bg-[#11131A]/95 border border-white/10 rounded-2xl max-w-lg w-full overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] relative p-6 md:p-8 mt-12 mb-12 backdrop-blur-xl">
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-2 mb-6 pointer-events-none select-none">
          <div className="flex items-center justify-center space-x-1 select-none">
            <Zap className="w-5.5 h-5.5 text-brand-primary fill-brand-primary text-center" />
            <span className="font-display font-black text-lg text-white tracking-widest uppercase">MADHOUSE LOGIN</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans">Stream Without Limits. Standard 90/10 Split.</p>
        </div>

        {mode === "login" ? (
          /* LOGIN SCREEN VIEW */
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-mono tracking-wider block">EMAIL ADDRESS</label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-slate-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. viper@stream.com"
                  className="w-full bg-[#06070B] text-xs text-white border border-white/5 rounded-full py-3.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-slate-400 font-mono tracking-wider block">PASSWORD</label>
                <a href="#reset" className="text-[9px] text-brand-secondary hover:underline font-mono">FORGOT?</a>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#06070B] text-xs text-white border border-white/5 rounded-full py-3.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-extrabold py-3.5 rounded-full transition mt-2 shadow cursor-pointer font-sans"
            >
              Secure Login Entry
            </button>

            <div className="text-center pt-4 border-t border-white/5 mt-4">
              <span className="text-xs text-slate-400 font-sans">
                Don't have a creator account?{" "}
                <button 
                  type="button" 
                  onClick={() => setMode("signup")}
                  className="text-[#7C3AED] font-bold hover:underline font-sans cursor-pointer"
                >
                  Apply to Waitlist
                </button>
              </span>
            </div>
          </form>
        ) : (
          /* MULTI STEP SIGNUP ONBOARDING SYSTEM */
          <div className="space-y-5">
            
            {/* Steps indicator */}
            <div className="flex items-center justify-center space-x-2 pb-2">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono ${
                    currentStep >= step 
                      ? "bg-[#7C3AED] text-white shadow shadow-[#7C3AED]/35" 
                      : "bg-[#06070B] text-slate-500 border border-white/5"
                  }`}>
                    {currentStep > step ? <Check className="w-3.5 h-3.5" /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-10 h-0.5 ml-2 ${currentStep > step ? "bg-[#7C3AED]" : "bg-white/5"}`} />
                  )}
                </div>
              ))}
            </div>

            {currentStep === 1 && (
              /* STEP 1: Account setup */
              <form onSubmit={handleSignupNext} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">CHOOSE A HANDLE / STREAMER NAME</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-slate-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. AeroViper"
                      className="w-full bg-[#06070B] text-xs text-white border border-white/5 rounded-full py-3.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">EMAIL ADDRESS</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-slate-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. contact@yourchannel.com"
                      className="w-full bg-[#06070B] text-xs text-white border border-white/5 rounded-full py-3.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-extrabold py-3.5 rounded-full transition mt-2 flex items-center justify-center gap-1 cursor-pointer font-sans"
                >
                  Continue Onboarding <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {currentStep === 2 && (
              /* STEP 2: Channel layout config */
              <form onSubmit={handleSignupNext} className="space-y-4">
                <h5 className="text-xs font-bold text-white tracking-wide">Configure Your Live Center</h5>
                
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">GENERATE RANDOM HANDLE LINK</label>
                  <div className="p-3 bg-[#06070B] border border-white/5 rounded-full text-xs font-mono text-brand-highlight select-none flex items-center gap-1">
                    <span>madhouse.live/</span>
                    <input 
                      type="text"
                      value={streamHandle}
                      onChange={(e) => setStreamHandle(e.target.value.toLowerCase().replace(/\s+/g, "_"))}
                      className="bg-transparent border-none text-brand-highlight focus:outline-none font-mono font-bold w-full"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">PRIMARY GENRE/CATEGORY</label>
                  <select
                    value={streamCategory}
                    onChange={(e) => setStreamCategory(e.target.value)}
                    className="w-full bg-[#06070B] text-xs text-white border border-white/5 rounded-full p-3.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                  >
                    <option>Gaming Hub</option>
                    <option>Music/Loops Live</option>
                    <option>Interactive Podcasts</option>
                    <option>Esports Broadcasts</option>
                    <option>IRL Events</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-extrabold py-3.5 rounded-full transition mt-2 flex items-center justify-center gap-1 cursor-pointer font-sans"
                >
                  Provision Stream Key <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {currentStep === 3 && (
              /* STEP 3: OBS Integration Stream key */
              <div className="space-y-4">
                <div className="p-3 bg-[#7C3AED]/10 border border-white/5 rounded-xl text-center space-y-1">
                  <Sparkles className="w-5.5 h-5.5 text-brand-secondary mx-auto animate-pulse" />
                  <h6 className="text-xs font-bold text-white font-sans">90/10 CORE SPLIT VERIFIED!</h6>
                  <p className="text-[10px] text-slate-400 font-sans">Grab your keys and connect direct to OBS Studio.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">INGEST RTMP INTEGRATION SERVER</label>
                  <div className="p-3 bg-[#06070B] border border-white/5 rounded-xl text-[10px] font-mono select-all text-slate-300">
                    rtmp://ingest.madhouse.live/live
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider block">STREAM SECURITY KEY</label>
                  <div className="flex bg-[#06070B] border border-white/5 rounded-full overflow-hidden select-none">
                    <div className="flex-grow p-3 text-[10px] font-mono text-[#D8B4FE] overflow-hidden truncate">
                      {streamKey}
                    </div>
                    <button 
                      onClick={copyKey}
                      className="bg-[#7C3AED]/20 text-[#A855F7] border-l border-white/5 px-4 font-mono text-xxs font-extrabold hover:bg-[#7C3AED]/30 transition text-center cursor-pointer"
                    >
                      {keyCopied ? "COPIED" : "COPY"}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleSignupNext}
                  className="w-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#8B5CF6] hover:to-[#F43F5E] text-white text-xs font-heading font-extrabold py-3.5 rounded-full transition mt-2 flex items-center justify-center gap-1 shadow-lg cursor-pointer font-sans"
                >
                  <ShieldCheck className="w-4 h-4" /> Finish Onboarding Setup
                </button>
              </div>
            )}

            <div className="text-center pt-4 border-t border-white/5 mt-4">
              <span className="text-xs text-slate-400 font-sans">
                {currentStep === 1 ? (
                  <>
                    Already waitlisted?{" "}
                    <button 
                      type="button" 
                      onClick={() => setMode("login")}
                      className="text-[#7C3AED] font-bold hover:underline font-sans cursor-pointer"
                    >
                      Secure Login
                    </button>
                  </>
                ) : (
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="text-slate-400 font-bold hover:underline text-xs font-sans cursor-pointer"
                  >
                    ← Back to step {currentStep - 1}
                  </button>
                )}
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
