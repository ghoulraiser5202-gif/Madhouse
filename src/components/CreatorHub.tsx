/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sliders, DollarSign, ArrowRight, ShieldCheck, Heart, User, Rocket, Award, Info, AlertCircle, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function CreatorHub() {
  // Input states for slider calculations
  const [subscribers, setSubscribers] = useState(450);
  const [avgTips, setAvgTips] = useState(250);
  const [sponsorDeals, setSponsorDeals] = useState(1000);
  
  // Waitlist program applications states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [socialLink, setSocialLink] = useState("");
  const [category, setCategory] = useState("Gaming");
  const [avgViewers, setAvgViewers] = useState("0-50");
  const [hasStreamed, setHasStreamed] = useState("Twitch");
  const [messageSubmitted, setMessageSubmitted] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationProgress, setEvaluationProgress] = useState(0);

  // Split calculations
  const subCost = 4.99;
  const subTotalRev = subscribers * subCost;

  // MADHOUSE Split: 90% on subs, 90% on tips, 100% on sponsored deals
  const madhouseMonthlyTakeHome = (subTotalRev * 0.90) + (avgTips * 0.90) + sponsorDeals;
  // Twitch Split: average 50% on subs, 70% on tips (minus cheer payout platform cuts), 100% on sponsor deals
  const twitchMonthlyTakeHome = (subTotalRev * 0.50) + (avgTips * 0.70) + sponsorDeals;
  // Kick Split: 95% on subs, 95% on tips, 100% on sponsor deals
  const kickMonthlyTakeHome = (subTotalRev * 0.95) + (avgTips * 0.95) + sponsorDeals;

  const annualGainOverTwitch = (madhouseMonthlyTakeHome - twitchMonthlyTakeHome) * 12;

  // Simulate automatic Partner application review
  const handleAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsEvaluating(true);
    setEvaluationProgress(10);

    const interval = setInterval(() => {
      setEvaluationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsEvaluating(false);
          setMessageSubmitted(true);
          return 100;
        }
        return prev + 15;
      });
    }, 280);
  };

  return (
    <div className="space-y-16">
      
      {/* Interactive Revenue Calculator Segment */}
      <section id="revenue-calculator" className="bg-[#11131A] border border-[#1F2232] rounded-2xl p-6 md:p-10 shadow-2xl relative">
        <div className="absolute top-0 right-0 w-[240px] h-[240px] bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Sliders Input Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <span className="text-xs bg-brand-primary/10 text-brand-secondary font-mono px-3 py-1 rounded-full border border-brand-primary/20 font-bold uppercase tracking-wider">
                Revenue Multiplier Engine
              </span>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight mt-3">
                Do the math. Reclaim your income.
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-2">
                Slide the parameters below to see how much more you keep on MADHOUSE compared to old-school industry percentages.
              </p>
            </div>

            {/* Sub slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5 font-sans">
                  Active Subscriber Base ($4.99/sub tier)
                </span>
                <span className="font-mono text-brand-highlight font-bold bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded">
                  {subscribers} Subs (${(subscribers * subCost).toFixed(0)}/mo)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="5000"
                step="25"
                value={subscribers}
                onChange={(e) => setSubscribers(parseInt(e.target.value))}
                className="w-full h-1.5 bg-[#06070B] rounded-lg appearance-none cursor-pointer accent-brand-primary"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0</span>
                <span>2,500</span>
                <span>5,000 Subs</span>
              </div>
            </div>

            {/* Tips slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5 font-sans">
                  Average Direct Tips & Donations
                </span>
                <span className="font-mono text-brand-secondary font-bold bg-purple-950/40 border border-purple-800/30 px-2 py-0.5 rounded">
                  ${avgTips.toLocaleString()}/mo
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="10000"
                step="50"
                value={avgTips}
                onChange={(e) => setAvgTips(parseInt(e.target.value))}
                className="w-full h-1.5 bg-[#06070B] rounded-lg appearance-none cursor-pointer accent-brand-secondary"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>$0</span>
                <span>$5,000</span>
                <span>$10,000/mo</span>
              </div>
            </div>

            {/* Sponsor slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5 font-sans">
                  In-App Sponsored Banners & Deals
                </span>
                <span className="font-mono text-brand-accent font-bold bg-pink-950/40 border border-pink-800/20 px-2 py-0.5 rounded">
                  ${sponsorDeals.toLocaleString()}/mo
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="25000"
                step="250"
                value={sponsorDeals}
                onChange={(e) => setSponsorDeals(parseInt(e.target.value))}
                className="w-full h-1.5 bg-[#06070B] rounded-lg appearance-none cursor-pointer accent-brand-accent"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>$0</span>
                <span>$12,500</span>
                <span>$25,000/mo</span>
              </div>
            </div>

            <div className="bg-[#171A23] p-4.5 rounded-xl border border-[#232738] text-[11px] text-[#B7BED0] font-mono flex items-center gap-3">
              <Info className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <span>
                Standard platforms claim up to 50% of your subscriber value, plus arbitrary processing fees. MADHOUSE charges a fixed 10% platform fee—giving you the resources to grow.
              </span>
            </div>
          </div>

          {/* Recalculating Report Column */}
          <div className="lg:col-span-5 bg-[#06070B] rounded-xl border border-[#232738] p-6 flex flex-col justify-between shadow-inner">
            <div className="space-y-5">
              <h4 className="font-display font-extrabold text-[#A855F7] text-xs uppercase tracking-widest">
                TAKE-HOME ESTIMATOR
              </h4>

              {/* MADHOUSE take home */}
              <div className="bg-brand-primary/10 border border-brand-primary/30 rounded-xl p-4.5 flex flex-col justify-between">
                <span className="text-[10px] text-brand-secondary font-mono font-bold tracking-wider">MADHOUSE TAKE HOME (90%)</span>
                <div className="flex items-baseline space-x-2.5 mt-1.5">
                  <span className="text-3xl font-mono font-black text-white">${Math.floor(madhouseMonthlyTakeHome).toLocaleString()}</span>
                  <span className="text-xs text-slate-400 font-sans">/mo</span>
                </div>
              </div>

              {/* Twitch take home */}
              <div className="bg-[#171A23] border border-[#232738] rounded-xl p-4.5 flex flex-col justify-between opacity-80">
                <span className="text-[10px] text-[#EF4444] font-mono font-bold tracking-wider">TWITCH TAKE HOME (50%/70%)</span>
                <div className="flex items-baseline space-x-2.5 mt-1.5">
                  <span className="text-xl font-mono font-black text-slate-300">${Math.floor(twitchMonthlyTakeHome).toLocaleString()}</span>
                  <span className="text-xs text-slate-500 font-sans">/mo</span>
                </div>
              </div>

              {/* Kick take home */}
              <div className="bg-[#171A23] border border-[#232738] rounded-xl p-4.5 flex flex-col justify-between opacity-80">
                <span className="text-[10px] text-emerald-400 font-mono font-bold tracking-wider">KICK TAKE HOME (95%*)</span>
                <div className="flex items-baseline space-x-2.5 mt-1.5">
                  <span className="text-xl font-mono font-black text-slate-300">${Math.floor(kickMonthlyTakeHome).toLocaleString()}</span>
                  <span className="text-xs text-slate-500 font-sans">/mo</span>
                </div>
                <span className="text-[9px] text-slate-500 italic mt-1 font-sans">*Kick lacks search discovery, leading to fewer subscribers.</span>
              </div>
            </div>

            {/* Bottom comparison analysis */}
            <div className="border-t border-[#1C1F2D] pt-6 mt-6 flex flex-col space-y-4">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold block">EXTRA INCOME EARNED ON MADHOUSE:</span>
                <span className="text-lg font-mono font-extrabold text-white">
                  +${Math.floor(madhouseMonthlyTakeHome - twitchMonthlyTakeHome).toLocaleString()} / month
                </span>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-3 text-xs text-emerald-400 flex items-center gap-2.5">
                <Zap className="w-5 h-5 text-emerald-400 flex-shrink-0 animate-pulse" />
                <span>
                  That's <strong>${Math.floor(annualGainOverTwitch).toLocaleString()}</strong> in extra earnings each year to invest back in your quality setups!
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Multi Step Waitlist Application Form */}
      <section id="creator-waitlist" className="bg-[#11131A]/90 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative backdrop-blur-md">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center space-y-3 mb-8">
            <span className="text-xs bg-brand-accent/15 text-[#EC4899] font-mono px-3 py-1 rounded-full border border-brand-accent/25 font-bold uppercase tracking-wider">
              Apply For Creator Elite Benefits
            </span>
            <h4 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
              Join Our Partner Acceleration Program
            </h4>
            <p className="text-xs text-slate-400 max-w-lg mx-auto font-sans leading-relaxed">
              Submit your application link below. Our automated validation engine sweeps your metrics over Twitch/Kick API to review fast eligibility for 95/5 splits.
            </p>
          </div>

          {messageSubmitted ? (
            <div className="text-center p-8 bg-[#171A23] border border-[#7C3AED]/30 rounded-xl space-y-4">
              <div className="w-12 h-12 bg-[#7C3AED]/10 text-brand-secondary rounded-full flex items-center justify-center mx-auto text-xl border border-white/10 shadow-inner">
                <ShieldCheck className="w-6 h-6 animate-pulse text-[#7C3AED]" />
              </div>
              <h5 className="font-display font-extrabold text-white text-lg tracking-wide">APPLICATION REGISTERED!</h5>
              <p className="text-xs text-slate-300 max-w-sm mx-auto font-sans">
                AeroSweep™ algorithm successfully verified. An onboarding invitation has been routed to <strong>{email}</strong> instantly. Welcome, elite broadcaster!
              </p>
              <button 
                onClick={() => setMessageSubmitted(false)} 
                className="text-xs font-mono font-semibold text-[#22D3EE] hover:underline pt-2 inline-block cursor-pointer"
              >
                Submit another stream channel link
              </button>
            </div>
          ) : (
            <form onSubmit={handleAppSubmit} className="bg-[#06070B] border border-white/5 rounded-2xl p-6 md:p-8 space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">NAME / HANDLE</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. AeroViper"
                    className="bg-[#11131A] text-xs text-white border border-white/5 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] focus:border-[#7C3AED] font-sans"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. viper@stream.com"
                    className="bg-[#11131A] text-xs text-white border border-white/5 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] focus:border-[#7C3AED] font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">TWITCH OR KICK CHANNEL LINK</label>
                  <input
                    type="url"
                    required
                    value={socialLink}
                    onChange={(e) => setSocialLink(e.target.value)}
                    placeholder="e.g. twitch.tv/yourchannel"
                    className="bg-[#11131A] text-xs text-white border border-white/5 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] focus:border-[#7C3AED] font-sans"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider font-semibold">CATERGORY / NICHE</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-[#11131A] text-xs text-white border border-white/5 rounded-lg px-3 py-2.5 shadow focus:outline-none focus:ring-1 focus:ring-[#7C3AED] font-sans"
                  >
                    <option>Gaming</option>
                    <option>Music</option>
                    <option>Esports</option>
                    <option>Podcasts</option>
                    <option>IRL / Lifestyle</option>
                    <option>Digital Art</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-white/5 pt-4.5">
                <div className="flex flex-col space-y-1.5 col-span-1 md:col-span-2">
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider">CURRENT PLATFORM</span>
                  <div className="flex bg-[#11131A] p-0.5 rounded-lg border border-white/5 max-w-xs">
                    {["Twitch", "Kick", "YouTube Live"].map(plat => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setHasStreamed(plat)}
                        className={`flex-1 text-center py-1 rounded font-sans text-[10px] font-semibold tracking-wide transition ${hasStreamed === plat ? "bg-[#7C3AED] text-white" : "text-slate-400"}`}
                      >
                        {plat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider">AVG CONCURRENT VIEWERS</span>
                  <select
                    value={avgViewers}
                    onChange={(e) => setAvgViewers(e.target.value)}
                    className="bg-[#11131A] text-xs text-white border border-white/5 rounded-lg px-3 py-2 transition focus:ring-1 focus:ring-[#7C3AED] font-sans"
                  >
                    <option>0 - 50 CCV</option>
                    <option>51 - 250 CCV</option>
                    <option>251 - 1000 CCV</option>
                    <option>1000+ CCV (Fast Elite Program)</option>
                  </select>
                </div>
              </div>

              {isEvaluating ? (
                <div className="pt-4 space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-[#EC4899] font-mono">
                    <span className="flex items-center gap-1.5"><Rocket className="w-3.5 h-3.5 animate-bounce" /> AEROPRE-SWEEP RUNNING MODEL...</span>
                    <span>{evaluationProgress}%</span>
                  </div>
                  <div className="w-full bg-[#11131A] h-1.5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] h-full transition-all duration-300" 
                      style={{ width: `${evaluationProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-extrabold py-3.5 rounded-full transition shadow-lg shadow-[#7C3AED]/25 mt-4 flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                >
                  Verify Channel & Lock 90/10 Split <ArrowRight className="w-4 h-4" />
                </button>
              )}

            </form>
          )}

        </div>
      </section>

    </div>
  );
}
