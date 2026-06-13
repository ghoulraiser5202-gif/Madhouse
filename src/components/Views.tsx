/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Gamepad2, Trophy, Music, Mic, Sparkles, MapPin, Cpu, Palette,
  Monitor, Smartphone, Tv, ArrowRight, Check, CheckCircle2, Star, 
  HelpCircle, ChevronDown, Clock, Search, Send, User, ChevronRight, 
  BookOpen, Heart, ShieldCheck, Mail, Map, ArrowUpRight, Zap, Download,
  Coins, Filter, Award, Target, Eye, Users, FileText, Briefcase, Network, X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import InteractivePlayer from "./InteractivePlayer";
import CreatorHub from "./CreatorHub";
import { faqCategories } from "../App";
import { FAQ_DATA, CREATORS_DATA, MOCK_STREAMS, STREAM_CATEGORIES, PRICING_PLANS, BLOG_POSTS, CAREERS_DATA } from "../data";

interface ViewsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSignup: () => void;
  onOpenLogin: () => void;
}

export default function Views({ activeTab, setActiveTab, onOpenSignup, onOpenLogin }: ViewsProps) {
  
  // HomeView states
  const [faqOpen, setFaqOpen] = useState<string | null>("faq-1");
  const [selectedFaqCat, setSelectedFaqCat] = useState("All");

  // Blog states
  const [selectedPost, setSelectedPost] = useState<typeof BLOG_POSTS[0] | null>(null);
  const [blogCategory, setBlogCategory] = useState("All");

  // Careers states
  const [selectedJob, setSelectedJob] = useState<typeof CAREERS_DATA[0] | null>(null);
  const [jobName, setJobName] = useState("");
  const [jobEmail, setJobEmail] = useState("");
  const [jobSubmitted, setJobSubmitted] = useState(false);

  // Recommendations Viewer State
  const [viewerPoints, setViewerPoints] = useState(1250);
  const [claimedReward, setClaimedReward] = useState<string | null>(null);

  // ROI Calculator in Pricing
  const [subsCount, setSubsCount] = useState(250);

  // Search filter for Discover category
  const [gSearch, setGSearch] = useState("");

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobName || !jobEmail) return;
    setJobSubmitted(true);
    setTimeout(() => {
      setJobSubmitted(false);
      setSelectedJob(null);
      setJobName("");
      setJobEmail("");
    }, 3000);
  };

  // Add a simulation background tick for reward accumulation on the viewer page!
  useEffect(() => {
    if (activeTab === "viewers") {
      const interval = setInterval(() => {
        setViewerPoints(prev => prev + 5);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  return (
    <div className="w-full relative">
      
      {/* 1. HOMEPAGE VIEW */}
      {activeTab === "home" && (
        <div className="space-y-24 pb-20">
          
          {/* Ambient header sunset graphic glow */}
          <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-[#7C3AED]/15 via-transparent to-transparent pointer-events-none" />

          {/* Hero Section */}
          <section className="relative px-4 sm:px-6 lg:px-8 pt-12 md:pt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Headline blocks */}
              <div className="lg:col-span-6 space-y-6 text-left relative z-10">
                
                {/* Micro announcement pill */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-primary/10 to-brand-accent/15 border border-[#7C3AED]/25 rounded-full px-3 py-1 text-xs">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                  </span>
                  <span className="text-[#D8B4FE] font-mono text-[10px] font-bold uppercase tracking-wider">
                    MADHOUSE PROTOCOL 2.0 IS LIVE
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl text-white tracking-tighter leading-none">
                  Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#22D3EE]">Happens</span> Here.
                </h1>

                <p className="text-sm md:text-base text-[#B7BED0] font-sans max-w-lg leading-relaxed">
                  Join millions of viewers and creators on the world's fastest-growing livestream ecosystem. No intrusive ads, an unbeatable 90/10 split, and sub-second delivery.
                </p>

                {/* Main Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab("creators")}
                    className="flex-1 sm:flex-none text-center bg-[#7C3AED] hover:bg-[#8B5CF6] text-white font-heading font-extrabold text-sm px-8 py-4 rounded-full transition shadow-lg shadow-[#7C3AED]/20 flex items-center justify-center gap-2 cursor-pointer font-sans"
                  >
                    Start Streaming <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={onOpenSignup}
                    className="flex-1 sm:flex-none text-center bg-[#11131A] hover:bg-[#11131A]/70 text-slate-250 font-heading font-extrabold text-sm px-8 py-4 rounded-full border border-white/5 transition flex items-center justify-center gap-2 cursor-pointer font-sans"
                  >
                    Watch Live Previews
                  </button>
                </div>

                {/* Trust Indicators */}
                <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-6">
                  <div className="flex -space-x-2.5">
                    {CREATORS_DATA.map((c, i) => (
                      <img 
                        key={c.id} 
                        src={c.avatar} 
                        alt={c.name} 
                        className="w-8.5 h-8.5 rounded-full border-2 border-[#06070B] object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <div className="text-left font-sans text-xs text-slate-400">
                    <div className="flex items-center text-yellow-500 font-bold mb-0.5">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-white ml-1 font-mono">5.0</span>
                    </div>
                    <span>Trusted by 45,000+ top independent broadcasters</span>
                  </div>
                </div>

              </div>

              {/* Right Media mockup frame preview */}
              <div className="lg:col-span-6 relative">
                {/* Decorative glow panel backgrounds */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-primary/10 rounded-full blur-[100px] select-none" />
                
                <div className="relative border border-white/5 rounded-2xl p-1 bg-[#11131A]/30 backdrop-blur-md shadow-2xl overflow-hidden leading-none">
                  <InteractivePlayer />
                </div>
              </div>

            </div>
          </section>

          {/* Social Proof Statistics Counters */}
          <section className="bg-[#11131A]/40 border-y border-white/5 py-10 relative backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                
                <div className="space-y-1">
                  <span className="text-[10px] text-brand-primary font-mono font-bold tracking-widest block uppercase">GLOBAL VIEWERS</span>
                  <p className="text-3xl md:text-4xl font-mono font-black text-white">4,293,101</p>
                  <span className="text-[10px] text-slate-500 font-mono">Active account profiles</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-brand-secondary font-mono font-bold tracking-widest block uppercase">PARTNERED CREATORS</span>
                  <p className="text-3xl md:text-4xl font-mono font-black text-white">45,214</p>
                  <span className="text-[10px] text-slate-500 font-mono">Streaming monthly live</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-brand-accent font-mono font-bold tracking-widest block uppercase">HOURS BROADCASTED</span>
                  <p className="text-3xl md:text-4xl font-mono font-black text-white">82,109,482</p>
                  <span className="text-[10px] text-slate-500 font-mono">Flawless low-latency feeds</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-brand-highlight font-mono font-bold tracking-widest block uppercase">REVENUE DELIVERED</span>
                  <p className="text-3xl md:text-4xl font-mono font-black text-white">$148.4M</p>
                  <span className="text-[10px] text-slate-500 font-mono">Paid direct to Stripe accounts</span>
                </div>

              </div>
            </div>
          </section>

          {/* Advanced Feature Showcase Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center space-y-3">
              <span className="text-xs bg-brand-primary/10 text-[#D8B4FE] font-mono px-3 py-1 rounded-full border border-brand-primary/25 font-bold uppercase tracking-wider">
                Uncompromising Architectural Foundations
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">
                Designed to Outperform in Every Category
              </h2>
              <p className="text-xs text-slate-400 font-sans max-w-lg mx-auto leading-relaxed">
                Whether you stream FPS games, electronic sound sets, or live podcasts, MADHOUSE supplies the tooling required to scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-[#11131A] p-6.5 rounded-2xl border border-[#1D2130] flex flex-col justify-between group hover:border-brand-primary transition-all">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-brand-primary/15 rounded-xl border border-brand-primary/25 text-[#A855F7] flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">Sub-0.8s Global Latency</h4>
                  <p className="text-xs text-slate-400 font-sans leading-normal">
                    Deliver stream content instantly worldwide using customized WebRTC pathways with zero buffering issues.
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#A855F7] mt-6 flex items-center gap-1">
                  READ PROTOCOLS <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              <div className="bg-[#11131A] p-6.5 rounded-2xl border border-[#1D2130] flex flex-col justify-between group hover:border-brand-accent transition-all">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-[#EC4899]/15 rounded-xl border border-[#EC4899]/25 text-[#EC4899] flex items-center justify-center font-bold">
                    <Coins className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">Industry Default 90/10 Split</h4>
                  <p className="text-xs text-slate-400 font-sans leading-normal">
                    Keep 90% of your earnings on all subscriber tiers and tips. Zero hidden caps. Boost your scaling potential today.
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#EC4899] mt-6 flex items-center gap-1" onClick={() => setActiveTab("creators")}>
                  CALCULATE INCOME <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              <div className="bg-[#11131A] p-6.5 rounded-2xl border border-[#1D2130] flex flex-col justify-between group hover:border-brand-highlight transition-all">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-cyan-950/40 rounded-xl border border-cyan-800/30 text-cyan-400 flex items-center justify-center font-bold">
                    <Search className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">AI Audience Recommendations</h4>
                  <p className="text-xs text-slate-400 font-sans leading-normal">
                    Break out of платформа stagnation with algorithmic category discovery that aligns streams with real interest matrices.
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 mt-6 flex items-center gap-1">
                  EXPLORE DISCOVERY <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              <div className="bg-[#11131A] p-6.5 rounded-2xl border border-[#1D2130] flex flex-col justify-between group hover:border-brand-secondary transition-all">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-xl border border-purple-500/25 text-purple-400 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">Intelligent AI Auto-Mod</h4>
                  <p className="text-xs text-slate-400 font-sans leading-normal">
                    Deploy safe spaces with chat-level toxic filters, automated spam inhibitors, and rapid user moderation.
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-purple-400 mt-6 flex items-center gap-1">
                  SAFETY CHARTER <ChevronRight className="w-3 h-3" />
                </span>
              </div>

            </div>
          </section>

          {/* Live Streaming Content Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="text-left space-y-1">
                <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                  🔥 Trending Live Broadcasts
                </h3>
                <p className="text-xs text-slate-400">
                  Select a stream below. Play directly inside our interactive testing engine viewport.
                </p>
              </div>

              <button 
                onClick={() => setActiveTab("categories")}
                className="text-xs font-sans font-semibold text-slate-200 hover:text-white flex items-center gap-1 border border-white/5 bg-[#11131A] px-4 py-2 rounded-full cursor-pointer transition hover:bg-white/5"
              >
                Browse All Categories <ArrowUpRight className="w-3.5 h-3.5 text-[#EC4899]" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_STREAMS.slice(0, 6).map((str) => (
                <div 
                  key={str.id}
                  onClick={() => {
                    const el = document.getElementById("interactive-player-demo");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#11131A] border border-[#1D2130] rounded-xl overflow-hidden cursor-pointer group hover:border-[#7C3AED]/40 transition duration-300 relative flex flex-col justify-between"
                >
                  
                  {/* Thumbnail and Tags */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={str.thumbnail}
                      alt={str.title}
                      className="w-full h-full object-cover group-hover:scale-104 transition duration-300"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Viewer Counter Overlay */}
                    <div className="absolute top-3 left-3 bg-red-600 text-white font-mono text-[9px] px-2 py-0.5 rounded font-extrabold flex items-center gap-1 shadow-lg">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                      <span>LIVE</span>
                    </div>

                    <div className="absolute top-3 right-3 bg-[#06070B]/85 backdrop-blur text-white font-mono text-[9px] px-2 py-0.5 rounded border border-slate-705 shadow">
                      {str.viewers.toLocaleString()} view
                    </div>

                    {/* Tags overlay */}
                    <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
                      {str.tags.slice(0, 2).map((tg) => (
                        <span key={tg} className="text-[9px] px-1.5 py-0.5 bg-[#06070B]/85 text-slate-300 rounded font-mono border border-slate-700/50">
                          #{tg}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Creator Info details */}
                  <div className="p-4 flex items-start space-x-3.5 bg-gradient-to-t from-[#11131A] to-[#12151D] flex-grow">
                    <img
                      src={str.avatar}
                      alt={str.creator}
                      className="w-10 h-10 rounded-full object-cover border-2 border-brand-primary"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-0.5 overflow-hidden">
                      <h5 className="text-xs font-bold text-white group-hover:text-brand-secondary transition truncate">
                        {str.title}
                      </h5>
                      <span className="text-[11px] text-slate-400 block font-heading font-semibold">{str.creator}</span>
                      <span className="text-[9px] text-[#A855F7] font-mono block font-medium">{str.category} • {str.game}</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </section>

          {/* MADHOUSE vs Twitch vs Kick Comparison Table */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center space-y-3">
              <span className="text-xs bg-brand-accent/15 text-brand-accent font-mono px-3 py-1 rounded-full border border-brand-accent/20 font-bold uppercase tracking-wider">
                Unmatched Creator Equity
              </span>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                Why Broadcasters Migrate to MADHOUSE
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No contracts. No arbitrary bans. Straightforward revenue and tools.
              </p>
            </div>

            <div className="bg-[#11131A] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#171A23] border-b border-white/5 font-heading font-extrabold text-[#7C3AED] tracking-wider">
                    <tr>
                      <th className="px-6 py-4.5 font-bold uppercase">FEATURE / CAPABILITY</th>
                      <th className="px-6 py-4.5 bg-[#7C3AED]/10 text-brand-highlight font-black border-x border-[#7C3AED]/15 text-center">MADHOUSE</th>
                      <th className="px-6 py-4.5 text-center">TWITCH</th>
                      <th className="px-6 py-4.5 text-center">KICK</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    
                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Default Revenue Split</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">90% - 95%</td>
                      <td className="px-6 py-4 text-center text-slate-500 font-mono">50%</td>
                      <td className="px-6 py-4 text-center text-slate-400 font-mono">95%*</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Global Latency Cap</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">Under 0.8s (WebRTC)</td>
                      <td className="px-6 py-4 text-center text-slate-500 font-mono">3.5s - 6s</td>
                      <td className="px-6 py-4 text-center text-slate-500 font-mono">2.5s - 4.2s</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Organic Discovery Assistance</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">AI Context Interest Matching</td>
                      <td className="px-6 py-4 text-center text-slate-500">None (Payout Bias)</td>
                      <td className="px-6 py-4 text-center text-slate-500">Manual Directory Grid</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Direct Stream Syncing Tool</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">Yes (1-click sync emotes)</td>
                      <td className="px-6 py-4 text-center text-slate-505 font-mono">No</td>
                      <td className="px-6 py-4 text-center text-slate-505 font-mono">No</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">In-App Sponsorship marketplace</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">Verified Brand Deals Hub</td>
                      <td className="px-6 py-4 text-center text-slate-500">None (Manual Agencies)</td>
                      <td className="px-6 py-4 text-center text-slate-500">None</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Interrupted Mid-Roll Ad Policy</td>
                      <td className="px-6 py-4 bg-brand-primary/10 border-x border-brand-primary/20 text-center font-mono font-bold text-emerald-400">Zero Mid-rolls</td>
                      <td className="px-6 py-4 text-center text-slate-500">Forced (high bounce)</td>
                      <td className="px-6 py-4 text-center text-slate-500">Forced</td>
                    </tr>

                    <tr>
                      <td className="px-6 py-4 font-semibold text-white">Payout Schedule speed</td>
                      <td className="px-6 py-4 bg-[#7C3AED]/10 border-x border-[#7C3AED]/15 text-center font-mono font-bold text-emerald-400">Bi-weekly / Fast Pro Express</td>
                      <td className="px-6 py-4 text-center text-slate-500">Net-45 Days</td>
                      <td className="px-6 py-4 text-center text-slate-500">Net-30 Days</td>
                    </tr>

                  </tbody>
                </table>
              </div>
              <div className="bg-[#171A23] p-4 text-center text-[10px] text-slate-500 font-mono border-t border-white/5">
                *Kick lacks intelligent recommendations, resulting in extreme discoverability limits on top streamer grids.
              </div>
            </div>
          </section>

          {/* Testimonies Case Studies Carousel */}
          <section className="bg-gradient-to-r from-brand-primary/5 via-transparent to-brand-accent/5 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              
              <div className="text-center space-y-3">
                <span className="text-xs bg-brand-primary/15 text-[#D8B4FE] font-mono px-3 py-1 rounded-full border border-brand-primary/20 font-bold uppercase tracking-wider">
                  Verified Creator Case Studies
                </span>
                <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                  Creators Moving Beyond Old Limits
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {CREATORS_DATA.slice(0, 2).map((c) => (
                  <div key={c.id} className="bg-[#11131A] p-6.5 rounded-2xl border border-[#1D2130] flex flex-col justify-between space-y-6">
                    <p className="text-xs text-slate-300 italic font-sans leading-relaxed">
                      "{c.testimonial}"
                    </p>

                    <div className="flex items-center justify-between border-t border-[#1F2232] pt-4.5">
                      <div className="flex items-center space-x-3">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-11 h-11 rounded-full object-cover border-2 border-brand-secondary"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h5 className="text-xs font-bold text-white font-heading">{c.name}</h5>
                          <span className="text-[10px] text-slate-500 font-mono">@{c.handle} • {c.category} Partner</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-emerald-400 block">{c.metrics.followersGrowth}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{c.metrics.splitAdvantage} Takehome</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* Interactive Mobile Platform Mockup and Benefits */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#11131A] border border-[#1F2232] rounded-2xl p-8 md:p-12 overflow-hidden relative">
              
              <div className="absolute -top-12 -right-12 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Left benefit bullet */}
                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="text-xs bg-cyan-950/40 text-cyan-400 font-mono px-3 py-1 rounded-full border border-cyan-800/20 font-bold uppercase tracking-wider">
                    Smart Mobile App Ecosystem
                  </span>
                  
                  <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight leading-none">
                    Take MADHOUSE Streaming Anywhere.
                  </h3>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Download our native mobile apps for iOS and Android. Chat with absolute real-time stream speeds, support creators, and buy gold directly on our optimized checkout pipelines.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="flex items-start space-x-2.5">
                      <div className="p-1.5 bg-brand-primary/10 rounded-lg text-brand-secondary mt-0.5">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">Custom PiP Support</span>
                        <span className="text-[10px] text-slate-500 font-sans">Picture-in-picture plays smoothly during texting.</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2.5">
                      <div className="p-1.5 bg-brand-primary/10 rounded-lg text-brand-secondary mt-0.5">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">Haptic Interactions</span>
                        <span className="text-[10px] text-slate-500 font-sans">Vibrate feedback triggers on tipping.</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button 
                      onClick={() => setActiveTab("downloads")} 
                      className="bg-[#06070B] hover:bg-slate-900 text-white font-heading font-bold text-xs px-6 py-3 rounded-xl border border-[#1F2232] transition flex items-center gap-2"
                    >
                      <Smartphone className="w-4 h-4 text-brand-secondary" /> App Store Download
                    </button>
                    <button 
                      onClick={() => setActiveTab("downloads")} 
                      className="bg-[#06070B] hover:bg-slate-900 text-white font-heading font-bold text-xs px-6 py-3 rounded-xl border border-[#1F2232] transition flex items-center gap-2"
                    >
                      <Tv className="w-4 h-4 text-cyan-400" /> Android TV App
                    </button>
                  </div>

                </div>

                {/* Right phone mockup framing */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative border-4 border-slate-700/50 bg-[#06070B] rounded-[36px] w-64 h-[440px] shadow-2xl p-3 flex flex-col justify-between overflow-hidden relative">
                    {/* Speaker notch */}
                    <div className="absolute top-0 inset-x-0 h-4.5 flex justify-center">
                      <div className="w-20 bg-slate-700/50 h-3 rounded-b-xl" />
                    </div>

                    {/* Simulated screen components inside mockup */}
                    <div className="pt-4.5 space-y-4 h-full flex flex-col justify-between pb-2">
                      <div className="flex items-center justify-between border-b border-[#1F2232] pb-1.5 pt-1">
                        <span className="text-[9px] font-mono font-bold text-slate-400">12:30 PM</span>
                        <Zap className="w-3.5 h-3.5 text-brand-primary fill-brand-primary" />
                        <span className="text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-0.5">● LIVE</span>
                      </div>

                      {/* Stream frame video window in phone mockup */}
                      <div className="bg-[#11131A] rounded-xl aspect-video overflow-hidden border border-[#1F2232] relative flex items-center justify-center shadow">
                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300')` }} />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-brand-primary animate-pulse" />
                        </div>
                        <span className="absolute bottom-1 right-1.5 text-[7px] font-mono text-white/90 bg-black/60 px-1 rounded">1080p@60</span>
                      </div>

                      {/* Ticking chats elements inside mockup */}
                      <div className="flex-grow overflow-y-auto space-y-2 rounded-lg bg-[#11131A]/30 p-2 text-xxs leading-relaxed">
                        <div className="text-slate-300"><strong className="text-brand-secondary font-mono">X_Stream:</strong> Payout sync cleared!</div>
                        <div className="text-slate-300"><strong className="text-cyan-400 font-mono">Ninja_V:</strong> Latency is amazing in pip</div>
                        <div className="text-slate-300"><strong className="text-pink-400 font-mono">Mod_Y:</strong> Keep it clean guys</div>
                      </div>

                      {/* Bottom typing bar in mockup */}
                      <div className="flex items-center space-x-1 border-t border-[#1F2232] pt-2">
                        <div className="flex-grow bg-[#11131A] text-[9px] p-1.5 rounded-lg border border-[#1F2232] text-slate-500 font-sans">
                          Send dynamic chat...
                        </div>
                        <button className="bg-brand-primary p-1.5 rounded-lg text-white">
                          <Send className="w-2.5 h-2.5" />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 20 High-Converting FAQ section with search filters */}
          <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            <div className="text-center space-y-3">
              <span className="text-xs bg-brand-primary/10 text-[#D8B4FE] font-mono px-3 py-1 rounded-full border border-brand-primary/25 font-bold uppercase tracking-wider">
                Support Knowledge Base
              </span>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                Frequently Asked Inquiries
              </h3>
              <p className="text-xs text-slate-400 font-sans max-w-sm mx-auto">
                Select specific category filters to parse through specific questions.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 border-b border-[#1F2232] pb-4">
              {["All", "Monetization", "Technical Specs", "Getting Started", "Creator Program", "Moderation"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedFaqCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide border transition-all ${
                    selectedFaqCat === cat 
                      ? "bg-brand-primary text-white border-brand-primary" 
                      : "bg-[#11131A] text-slate-400 border-transparent hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Accordion elements list */}
            <div className="space-y-4">
              {FAQ_DATA.filter(item => selectedFaqCat === "All" || item.category === selectedFaqCat).map((faq) => {
                const isOpen = faqOpen === faq.id;
                return (
                  <div key={faq.id} className="bg-[#11131A] border border-[#1F2232] rounded-xl overflow-hidden shadow">
                    
                    <button
                      onClick={() => setFaqOpen(isOpen ? null : faq.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between text-xs font-bold text-white font-heading tracking-wide hover:bg-slate-850 transition"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4.5 h-4.5 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-[#7C3AED]" : ""}`} />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-[#1C1F2D]/50 text-xs text-slate-300 font-sans leading-relaxed">
                        <p>{faq.answer}</p>
                        <span className="text-[9px] text-[#A855F7] font-mono font-medium block mt-3 uppercase">INDEX: {faq.category} SUPPORT LINE</span>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

          </section>

          {/* Large Final CTA registration panel */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] rounded-3xl p-8 md:p-14 text-center space-y-6 relative overflow-hidden shadow-2xl">
              
              {/* Overlay abstract matrix grid lines */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

              <div className="space-y-3 relative z-10">
                <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tighter leading-none max-w-2xl mx-auto">
                   Ready to Keep What You Earn?
                </h2>
                <p className="text-xs md:text-sm text-white/90 max-w-lg mx-auto font-sans leading-relaxed">
                  Join our waitlist or launch your channel Pro tier instantly. No exclusivities, no ads. Just authentic streaming entertainment.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 pt-2 relative z-10">
                <button 
                  onClick={() => setActiveTab("creators")}
                  className="bg-white text-black hover:bg-[#F3F4F6] text-xs font-heading font-extrabold px-8 py-4.5 rounded-xl transition shadow flex items-center gap-2"
                >
                  Start Stream Setup <ArrowRight className="w-4 h-4 text-black" />
                </button>
                <button 
                  onClick={onOpenLogin}
                  className="bg-black/30 hover:bg-black/45 text-white text-xs font-heading font-extrabold px-8 py-4.5 border border-white/20 rounded-xl transition flex items-center gap-2"
                >
                  Join Viewers Hub
                </button>
              </div>

              <div className="text-[10px] text-white/70 font-mono tracking-widest relative z-10">
                NO PLATFORM INGRESS FEE • SECURE STRIPE payouts IN 24H
              </div>

            </div>
          </section>

        </div>
      )}

      {/* 2. CREATORS DETAILS PAGE */}
      {activeTab === "creators" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-primary/15 text-[#A855F7] font-mono px-3 py-1 rounded-full border border-brand-primary/25 font-bold uppercase tracking-wider">
              Creator-First Revolution
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
              Earn 1.8x More Revenue.
            </h2>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              We charge a straightforward 10% platform maintain fee on subscriptions, letting you keep 90% direct. No hidden tiers, complex multipliers or arbitrary exclusivity bans.
            </p>
          </div>

          <CreatorHub />

        </div>
      )}

      {/* 3. VIEWER EXPERIENCE DETAILS PAGE */}
      {activeTab === "viewers" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 pb-20">
          
          {/* Hero Viewer Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-cyan-950/40 text-cyan-400 font-mono px-3 py-1 rounded-full border border-cyan-800/20 font-bold uppercase tracking-wider">
              Viewer Gamification Engine
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-none">
              Live Watching, Gamified.
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Spend time supporting your favorite creators and accumulate platform Gold tokens to trigger interactive overlay events. We hate ads, we love community.
            </p>
          </div>

          {/* Interactive Viewer points box banner */}
          <div className="bg-[#11131A] border border-[#1F2232] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[10px] text-[#22D3EE] font-mono font-bold uppercase tracking-wider block">YOUR SIMULATED WALLET BALANCE</span>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Coins className="w-8 h-8 text-yellow-400 animate-spin" />
                <span className="text-3xl font-mono font-black text-white">{viewerPoints} Gold Tokens</span>
              </div>
              <p className="text-[10px] text-slate-400 italic">
                *Mock points accumulating at +5 per 3.5 seconds. Leave open to multiply balance!
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => {
                  if (viewerPoints >= 250) {
                    setViewerPoints(p => p - 250);
                    setClaimedReward("BadgeUnlocked");
                    setTimeout(() => setClaimedReward(null), 3000);
                  }
                }}
                disabled={viewerPoints < 250}
                className="bg-[#06070B] hover:bg-slate-900 text-white font-heading font-extrabold text-xs px-5 py-3 rounded-lg border border-[#1F2232] transition disabled:opacity-40"
              >
                Claim Premium Chat Badge (250 Gold)
              </button>
              <button 
                onClick={() => {
                  if (viewerPoints >= 1000) {
                    setViewerPoints(p => p - 1000);
                    setClaimedReward("AdFreeUnlocked");
                    setTimeout(() => setClaimedReward(null), 3000);
                  }
                }}
                disabled={viewerPoints < 1000}
                className="bg-brand-primary hover:bg-brand-secondary text-white font-heading font-extrabold text-xs px-5 py-3 rounded-lg transition disabled:opacity-40"
              >
                Unlock 24h Ad-Free Watching (1000 Gold)
              </button>
            </div>

          </div>

          <AnimatePresence>
            {claimedReward && (
              <div className="fixed top-24 right-6 z-50 bg-emerald-950/80 border-2 border-emerald-500 rounded-xl p-4 text-emerald-400 shadow-2xl flex items-center gap-2.5 backdrop-blur font-sans text-xs">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 animate-bounce" />
                <div>
                  <strong className="block text-white uppercase text-[10px]">Reward Redeemed!</strong>
                  <span>Your profile has successfully claimed {claimedReward === "BadgeUnlocked" ? "the Royal Crown Chat Badge" : "24h Premium Ad-Free watch privileges"}.</span>
                </div>
              </div>
            )}
          </AnimatePresence>

          {/* Viewer Benefits grid info columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#11131A] p-6 rounded-xl border border-[#1D2130] space-y-4">
              <div className="w-9 h-9 bg-brand-primary/10 text-brand-secondary rounded-lg flex items-center justify-center font-bold">
                <Star className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white">Interactive Gold Drops</h4>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Unlock platform Gold coins automatically by viewing, chatting actively, and following streamers. Spend Gold directly to trigger overlay effects in OBS.
              </p>
            </div>

            <div className="bg-[#11131A] p-6 rounded-xl border border-[#1D2130] space-y-4">
              <div className="w-9 h-9 bg-[#EC4899]/15 text-[#EC4899] rounded-lg flex items-center justify-center font-bold">
                <Coins className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white">Full 1085p60 For Everyone</h4>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                We never throttle client resolution. Standard viewers access streams in native 1080p60 fps with crystal-clear high quality streaming capabilities.
              </p>
            </div>

            <div className="bg-[#11131A] p-6 rounded-xl border border-[#1D2130] space-y-4">
              <div className="w-9 h-9 bg-cyan-950/40 text-cyan-400 rounded-lg flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-sm text-white">Zero Mandatory Post-Rolls</h4>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                We believe in clean entertainment. Watch live content seamlessly without commercial interruptions in crucial gameplay speedruns or concert sets.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* 4. PRICING DETAILS PAGE */}
      {activeTab === "pricing" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-accent/15 text-brand-accent font-mono px-3 py-1 rounded-full border border-brand-accent/20 font-bold uppercase tracking-wider">
              Transparent Pricing Scales
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-none">
              Simple Terms. Standard Splits.
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Choose the package that aligns with your scale. Standard Pro accounts are ready in less than 2 minutes.
            </p>
          </div>

          {/* Pricing Grid cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div 
                key={plan.name}
                className={`flex flex-col justify-between p-6 rounded-2xl bg-[#11131A] border transition duration-200 relative ${
                  plan.isPopular 
                    ? "border-brand-primary shadow-[0_0_25px_rgba(124,58,237,0.25)]" 
                    : "border-[#1D2130]"
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-primary text-white font-mono text-xxs font-extrabold px-3 py-1 rounded-full uppercase border border-brand-secondary/30">
                    MOST POPULAR CHANNELS
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">{plan.revSplit}</span>
                    <h4 className="font-display font-extrabold text-[#D8B4FE] text-base">{plan.name}</h4>
                  </div>

                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-mono font-black text-white">{plan.price}</span>
                    <span className="text-xs text-slate-400 font-sans">/{plan.billing}</span>
                  </div>

                  <p className="text-xs text-slate-400 italic font-sans">{plan.tagline}</p>

                  <div className="border-t border-[#1F2232] pt-4.5 space-y-2.5">
                    {plan.features.map((ft) => (
                      <div key={ft} className="flex items-start space-x-2 text-xxs block leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300 font-sans">{ft}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((ft) => (
                      <div key={ft} className="flex items-start space-x-2 text-xxs block leading-relaxed opacity-45">
                        <X className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-500 font-sans">{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={onOpenSignup}
                  className={`w-full text-xs font-heading font-extrabold py-3 rounded-xl transition mt-8 ${
                    plan.isPopular
                      ? "bg-brand-primary hover:bg-brand-secondary text-white shadow"
                      : "bg-[#06070B] border border-[#1F2232] text-slate-300 hover:text-white"
                  }`}
                >
                  {plan.ctaText}
                </button>

              </div>
            ))}
          </div>

          {/* Interactive ROI Calculator for Pricing */}
          <div className="bg-[#06070B] border border-[#1F2232] rounded-2xl p-6.5 max-w-3xl mx-auto space-y-6 shadow-xl">
            <h4 className="font-display font-black text-base text-white text-center">Creator Pro Monthly ROI Estimator</h4>
            
            <div className="space-y-3.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Estimated Channel Subscriptions:</span>
                <span className="font-mono text-[#D8B4FE] font-bold">{subsCount} Subscribers</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={subsCount}
                onChange={(e) => setSubsCount(parseInt(e.target.value))}
                className="w-full h-1.5 bg-[#11131A] rounded-lg appearance-none cursor-pointer accent-brand-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#1C1F2D] pt-4 text-center">
              <div>
                <span className="text-[10px] text-slate-500 font-mono block">YOUR VALUE (90%)</span>
                <span className="text-xl font-mono font-black text-white">${((subsCount * 4.99) * 0.90).toFixed(0)}/mo</span>
                <span className="text-[9px] text-emerald-400 font-mono block">+${((subsCount * 4.99) * 0.40).toFixed(0)} vs Twitch</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono block">PLATFORM FEE (10%)</span>
                <span className="text-xl font-mono font-black text-slate-400">${((subsCount * 4.99) * 0.10).toFixed(0)}/mo</span>
                <span className="text-[9px] text-[#A855F7] font-mono block">We maintain RTMP feeds</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 5. STREAM CATEGORIES PAGE */}
      {activeTab === "categories" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 pb-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1F2232] pb-6">
            <div className="text-left space-y-1">
              <span className="text-xs text-brand-secondary font-mono tracking-widest block font-bold uppercase">STREAM HUB DIRECTORIES</span>
              <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
                Live Channels
              </h2>
              <p className="text-xs text-slate-400 font-sans max-w-sm">
                Explore thousands of dynamic RTMP stream signals across custom categories.
              </p>
            </div>

            {/* Local search filter input inside Categories view */}
            <div className="relative w-full max-w-xs">
              <span className="absolute left-3 top-3 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Filter categories..."
                value={gSearch}
                onChange={(e) => setGSearch(e.target.value)}
                className="w-full bg-[#11131A] text-xs text-white border border-[#1F2232] rounded-lg py-2.5 pl-9 pr-4 focus:outline-none"
              />
            </div>
          </div>

          {/* Categories Grid list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {STREAM_CATEGORIES.filter(cat => cat.name.toLowerCase().includes(gSearch.toLowerCase())).map((cat) => (
              <div 
                key={cat.id}
                onClick={onOpenSignup}
                className="bg-[#11131A] border border-[#1D2130] rounded-xl overflow-hidden cursor-pointer group hover:border-brand-primary/45 transition duration-300 relative"
              >
                
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-104 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#06070B]/80 text-white font-mono text-[9px] px-2 py-0.5 rounded border border-slate-705">
                    {cat.streamCount}
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-t from-[#11131A] to-[#141721] space-y-1">
                  <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-secondary transition">
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-sans leading-normal line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="pt-2">
                    <span className="text-[8px] text-slate-500 uppercase font-mono block">TRENDING STREAMERS:</span>
                    <span className="text-[9px] text-[#A855F7] font-mono leading-none font-bold">
                      {cat.trendingCreators.join(", ")}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* 6. DOWNLOAD APP PAGE */}
      {activeTab === "downloads" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-primary/15 text-[#D8B4FE] font-mono px-3 py-1 rounded-full border border-brand-primary/20 font-bold uppercase tracking-wider">
              Native Client Downloads
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
              Uncompromising Quality.
            </h2>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Experience stream feeds at maximum AAC audio bitrates with hardware acceleration. Custom overlays and hotkeys enabled by default.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Desktop App Download */}
            <div className="bg-[#11131A] border border-[#1D2130] rounded-2xl p-6 md:p-8 space-y-6 transition hover:border-[#7C3AED]/35">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 bg-brand-primary/10 text-brand-secondary rounded-xl">
                  <Monitor className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Desktop Application (EXE / DMG)</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Format: Win64 / macOS Universal • Size: 82MB</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Unlock high performance overlays, hotkey macro actions, OBS direct stream key integration, and multi-threaded background decoding setups.
              </p>

              <button 
                onClick={onOpenLogin}
                className="w-full bg-brand-primary hover:bg-brand-secondary text-white text-xs font-heading font-extrabold py-3.5 rounded-xl transition flex items-center justify-center gap-1 shadow"
              >
                <Download className="w-4 h-4" /> Download MADHOUSE Desktop App
              </button>
            </div>

            {/* Mobile App Download */}
            <div className="bg-[#11131A] border border-[#1D2130] rounded-2xl p-6 md:p-8 space-y-6 transition hover:border-[#EC4899]/35">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 bg-[#EC4899]/10 text-[#EC4899] rounded-xl">
                  <Smartphone className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Mobile Application (iOS / APK)</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Format: iOS Native / Android Package • Size: 44MB</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Absolute picture-in-picture stream rendering, local text system chat popups, fast checkout token integrations, and offline background alerts.
              </p>

              <button 
                onClick={onOpenLogin}
                className="w-full bg-gradient-to-r from-brand-accent to-purple-600 hover:from-purple-600 hover:to-brand-accent text-white text-xs font-heading font-extrabold py-3.5 rounded-xl transition flex items-center justify-center gap-1 shadow"
              >
                <Download className="w-4 h-4" /> Download MADHOUSE Mobile App
              </button>
            </div>

          </div>

        </div>
      )}

      {/* 7. BLOG PUBLICATIONS PAGE */}
      {activeTab === "blog" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 pb-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1F2232] pb-6">
            <div className="text-left space-y-1">
              <span className="text-xs text-[#EC4899] font-mono tracking-widest block uppercase font-bold">MADHOUSE PUBLICATION</span>
              <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
                Streaming Insights
              </h2>
              <p className="text-xs text-slate-400">
                Explore tutorials, monetization deep-dives, and creator optimizations engineered by our strategy team.
              </p>
            </div>

            <div className="flex bg-[#11131A] p-0.5 rounded-lg border border-[#1F2232] max-w-md w-full sm:w-auto">
              {["All", "Creator Growth", "Streaming Tips", "Platform Updates"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setBlogCategory(cat)}
                  className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-md font-sans text-xxs font-extrabold tracking-wide transition ${blogCategory === cat ? "bg-brand-primary text-white" : "text-slate-400"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.filter(post => blogCategory === "All" || post.category === blogCategory).map((post) => (
              <div 
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="bg-[#11131A] border border-[#1D2130] rounded-xl overflow-hidden cursor-pointer group hover:border-[#7C3AED]/40 transition duration-300 relative flex flex-col justify-between"
              >
                
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-brand-primary/90 text-white font-mono text-[9px] px-2.5 py-0.5 rounded border border-brand-secondary/30 font-bold uppercase">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-secondary transition tracking-wide">
                      {post.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-sans leading-normal line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Author Box */}
                  <div className="flex items-center space-x-3.5 border-t border-[#1C1F2D] pt-4 mt-5">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="leading-none overflow-hidden">
                      <span className="text-xs font-bold text-white block truncate">{post.author.name}</span>
                      <span className="text-[9px] text-slate-500 font-sans block truncate mt-0.5">{post.author.role}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Expanded Modal Blog Article view */}
          <AnimatePresence>
            {selectedPost && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06070B]/95 backdrop-blur-md overflow-y-auto">
                <div className="bg-[#11131A] border border-[#1F2232] rounded-2xl max-w-2xl w-full p-6 md:p-8 relative mt-12 mb-12 my-auto shadow-2xl space-y-6">
                  
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-850 rounded-full transition"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-4">
                    <span className="text-xxs bg-brand-primary/10 text-brand-secondary font-mono px-2.5 py-1 rounded-full border border-brand-primary/20 font-bold">{selectedPost.category}</span>
                    <h3 className="font-display font-black text-xl md:text-2xl text-white tracking-tight mt-2">{selectedPost.title}</h3>
                    
                    <div className="flex items-center space-x-3 text-xs text-slate-500 font-mono pb-2 border-b border-[#1F2232]">
                      <img src={selectedPost.author.avatar} alt={selectedPost.author.name} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <strong className="text-slate-300 block font-sans">{selectedPost.author.name}</strong>
                        <span>{selectedPost.author.role} • {selectedPost.date}</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-300 font-sans space-y-4 leading-relaxed pt-2">
                      {selectedPost.content.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="w-full bg-[#06070B] border border-[#1F2232] hover:bg-slate-900 text-white rounded-xl py-3 text-xs font-bold transition mt-4"
                  >
                    Close Article
                  </button>

                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}

      {/* 8. ABOUT COMPANY PAGE */}
      {activeTab === "about" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-primary/15 text-[#D8B4FE] font-mono px-3 py-1 rounded-full border border-brand-primary/20 font-bold uppercase tracking-wider">
              Aesthetic Platform Manifesto
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-none">
              Where Live Entertainment Lives.
            </h2>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              We started MADHOUSE with a clear mission: empower streamers financially, secure and protect broadcasting communities, and deploy sub-second video pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#11131A] border border-[#1F2232] rounded-2xl p-6 md:p-10 shadow-2xl relative">
            <div className="space-y-4 text-left">
              <span className="text-[10px] text-[#A855F7] font-mono font-bold tracking-widest uppercase block">OUR ROADMAP STORY</span>
              <h4 className="font-display font-extrabold text-white text-lg tracking-wide leading-tight">Founded on Creator Freedom.</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Traditional broadcasting networks became massive conglomerates that focused entirely on forced mid-roll ads and aggressive 50% subscription margins. 
              </p>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                By designing fully self-contained WebRTC ingestion tunnels and keeping local engineering operating costs minimal, MADHOUSE is able to route 90% direct payouts to Stripe Connect bank routes globally.
              </p>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden border border-[#2B2E42]">
              <img
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600"
                alt="Madhouse Founder"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Organization Leadership Core board */}
          <div className="space-y-8">
            <h4 className="font-display font-extrabold text-center text-sm tracking-wider text-white">THE REBELLIOUS BRAINS BEHIND THE TEAM</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Kyler Wilde", role: "Co-Founder & CEO", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" },
                { name: "Livia Vance", role: "VP of Product Engineering", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" },
                { name: "Sloan Sterling", role: "Principal Systems Architect", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" },
                { name: "Ren Thorne", role: "Lead UX Researcher", avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=150" }
              ].map(lead => (
                <div key={lead.name} className="bg-[#11131A] p-4.5 rounded-xl border border-[#1D2130] text-center space-y-3.5">
                  <img src={lead.avatar} alt={lead.name} className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-brand-primary" referrerPolicy="no-referrer" />
                  <div>
                    <h5 className="text-xs font-bold text-white font-heading">{lead.name}</h5>
                    <span className="text-[10px] text-slate-500 font-mono">{lead.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 9. CAREERS PAGE */}
      {activeTab === "careers" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-primary/15 text-brand-secondary font-mono px-3 py-1 rounded-full border border-brand-primary/25 font-bold uppercase tracking-wider">
              Remote Live Careers
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-none">
              Reprogram Live Entertainment.
            </h2>
            <p className="text-xs text-slate-400 font-sans max-w-lg mx-auto leading-relaxed">
              We operate asynchronous, fully remote workloads internationally. Claim beautiful equity shares, home-office workspace stipends, and absolute workflow trust.
            </p>
          </div>

          {/* Job listings */}
          <div className="max-w-3xl mx-auto space-y-5">
            <h4 className="text-xs font-heading font-extrabold text-[#A855F7] tracking-widest uppercase">OPEN ROLES</h4>
            {CAREERS_DATA.map((job) => (
              <div 
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="bg-[#11131A] border border-[#1D2130] rounded-xl p-5 cursor-pointer hover:border-[#7C3AED]/45 transition duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] text-brand-highlight font-mono font-bold block uppercase">{job.department}</span>
                  <h5 className="text-xs font-bold text-white mt-1 font-heading">{job.title}</h5>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono mt-1">
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.type}</span>
                    <span>•</span>
                    <span>{job.salary}</span>
                  </div>
                </div>

                <button 
                  className="bg-[#06070B] hover:bg-slate-900 border border-[#1F2232] text-white text-xs font-heading font-bold px-4 py-2 rounded-lg transition"
                >
                  Review Details
                </button>
              </div>
            ))}
          </div>

          {/* Application popup form modal */}
          <AnimatePresence>
            {selectedJob && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06070B]/95 backdrop-blur-md overflow-y-auto">
                <div className="bg-[#11131A] border border-[#1F2232] rounded-2xl max-w-xl w-full p-6 md:p-8 relative mt-12 mb-12 my-auto shadow-2xl space-y-6">
                  
                  <button 
                    onClick={() => setSelectedJob(null)}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-850 rounded-full transition"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-4 text-left">
                    <span className="text-xxs bg-cyan-950/40 text-cyan-400 font-mono px-2.5 py-1 rounded-full border border-cyan-800/30 font-bold">{selectedJob.department}</span>
                    <h3 className="font-display font-black text-xl text-white tracking-tight mt-1">{selectedJob.title}</h3>
                    
                    <div className="text-[10px] text-slate-400 font-mono border-y border-[#1C1F2D] py-2 flex flex-wrap gap-4">
                      <span>LOCATION: {selectedJob.location}</span>
                      <span>TYPE: {selectedJob.type}</span>
                      <span>COMP: {selectedJob.salary}</span>
                    </div>

                    <div className="space-y-1.5">
                      <strong className="text-xs font-semibold text-white block">Role Description:</strong>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">{selectedJob.description}</p>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-xs font-semibold text-white block">Core Requirements:</strong>
                      <ul className="space-y-1.5 pl-4.5 list-disc text-xxs leading-relaxed font-sans text-slate-400">
                        {selectedJob.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Job application input form */}
                    {jobSubmitted ? (
                      <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl space-y-2 text-[#10B981] animate-pulse">
                        <CheckCircle2 className="w-6 h-6 mx-auto" />
                        <h4 className="font-display font-bold text-xs text-center">APPLICATION TRANSMITTED SUCCESSFULLY!</h4>
                        <p className="text-[10px] text-slate-400 text-center font-sans">
                          We've registered your candidate credentials for review. Representative feedback will route to <strong>{jobEmail}</strong>.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleJobSubmit} className="border-t border-[#1F2232] pt-4 mt-2 space-y-4.5">
                        <h4 className="text-xs font-heading font-extrabold text-[#A855F7] tracking-widest uppercase">APPLY TO POSITION NOW</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Full Candidate Name"
                            value={jobName}
                            onChange={(e) => setJobName(e.target.value)}
                            className="bg-[#06070B] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Candidate Email"
                            value={jobEmail}
                            onChange={(e) => setJobEmail(e.target.value)}
                            className="bg-[#06070B] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none"
                          />
                        </div>

                        <input
                          type="url"
                          required
                          placeholder="GitHub / Portfolio / LinkedIn Link"
                          className="w-full bg-[#06070B] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none"
                        />

                        <button
                          type="submit"
                          className="w-full bg-brand-primary hover:bg-brand-secondary text-white rounded-xl py-3 text-xs font-heading font-extrabold transition shadow"
                        >
                          Submit Applications Document
                        </button>
                      </form>
                    )}

                  </div>

                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}

      {/* 10. CONTACT DETAILS PAGE */}
      {activeTab === "contact" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-20">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs bg-brand-primary/15 text-brand-secondary font-mono px-3 py-1 rounded-full border border-brand-primary/25 font-bold uppercase tracking-wider">
              Platform Relations Portal
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-none">
              Reach Out Directly.
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Have a support ticket, developer API request, or partner sponsorships inquiry? Reach our 24/7 team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-4xl mx-auto items-stretch">
            
            {/* Contact Information */}
            <div className="lg:col-span-5 bg-[#11131A] border border-[#1D2130] rounded-2xl p-6.5 text-left space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] text-brand-primary font-mono font-bold tracking-widest block uppercase">WORLDWIDE FOUNDATIONS</span>
                <h4 className="font-display font-extrabold text-white text-base">MADHOUSE HQ</h4>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  543 Cybercity Link Street, <br />
                  Suite 400, Silicon Valley,<br />
                  CA - United States
                </p>
              </div>

              <div className="space-y-1.5 font-mono text-xxs text-slate-500 pt-4 border-t border-[#1C1F2D]">
                <span>SUPPORT HOTLINE: support@madhouse.live</span>
                <span className="block">DEVELOPER API STACKS: api.madhouse.live/v2</span>
                <span>SPONSORS DEALS: brands@madhouse.live</span>
              </div>
            </div>

            {/* Direct message submit */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert("Message recorded dynamically!");
              }} 
              className="lg:col-span-7 bg-[#06070B] border border-[#1F2232] rounded-2xl p-6.5 space-y-4.5"
            >
              <h5 className="font-display font-extrabold text-white text-sm">TRANSMIT DIRECT INQUIRY</h5>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="bg-[#11131A] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="bg-[#11131A] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                />
              </div>

              <select className="w-full bg-[#11131A] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary font-sans">
                <option>Sponsorship deals / Brand Inquiry</option>
                <option>Broadcasting account support</option>
                <option>Developer API configuration help</option>
              </select>

              <textarea
                required
                rows={4}
                placeholder="What are you trying to accomplish with MADHOUSE?"
                className="w-full bg-[#11131A] text-xs text-white border border-[#1F2232] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary font-sans"
              />

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-secondary text-white py-3 rounded-lg text-xs font-heading font-extrabold transition shadow"
              >
                Transmit Encrypted Support Message
              </button>
            </form>

          </div>

        </div>
      )}

    </div>
  );
}
