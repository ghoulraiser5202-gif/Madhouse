/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Gamepad2, Menu, X, Download, UserPlus, LogIn, Search, Globe, ChevronDown, Zap } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSignup: () => void;
  onOpenLogin: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenSignup, onOpenLogin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [langOpen, setLangOpen] = useState(false);

  const navigation = [
    { name: "Discover", tab: "home" },
    { name: "Creators", tab: "creators" },
    { name: "Viewers", tab: "viewers" },
    { name: "Categories", tab: "categories" },
    { name: "Pricing", tab: "pricing" },
    { name: "Blog", tab: "blog" },
    { name: "Careers", tab: "careers" },
    { name: "About", tab: "about" },
    { name: "Contact", tab: "contact" }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#06070B]/70 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => { setActiveTab("home"); setIsOpen(false); }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-accent p-0.5 shadow-lg group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-[#06070B] rounded-[10px] flex items-center justify-center">
                <Zap className="w-5.5 h-5.5 text-brand-primary group-hover:text-brand-accent transition-colors fill-brand-primary" />
              </div>
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-white">
              MAD<span className="text-[#7C3AED]">HOUSE</span>
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center flex-1 max-w-xs mx-8 relative">
            <span className="absolute left-3 text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search streams, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchTerm.trim()) {
                  setActiveTab("categories");
                  setSearchTerm("");
                }
              }}
              className="w-full bg-[#11131A]/60 text-xs text-white placeholder-slate-500 border border-white/5 rounded-full py-2 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED] focus:border-[#7C3AED] transition-all font-sans"
            />
          </div>

          {/* Desktop Tabs links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.tab);
                  setIsOpen(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-heading font-semibold tracking-wide transition-all ${
                  activeTab === item.tab
                    ? "bg-[#7C3AED]/10 text-white border border-white/10"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* User Auth Buttons / Language Select */}
          <div className="hidden lg:flex items-center space-x-3.5 ml-4">
            
            {/* Install trigger download */}
            <button 
              onClick={() => setActiveTab("downloads")}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition"
              title="Download Desktop App"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)} 
                className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white p-2"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>EN</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-[#11131A] rounded-lg border border-white/5 shadow-xl p-1 text-xs font-sans text-slate-300 z-50">
                  <button onClick={() => setLangOpen(false)} className="w-full text-left px-3 py-1.5 hover:bg-white/5 hover:text-white rounded">English</button>
                  <button onClick={() => setLangOpen(false)} className="w-full text-left px-3 py-1.5 hover:bg-white/5 hover:text-white rounded">日本語</button>
                  <button onClick={() => setLangOpen(false)} className="w-full text-left px-3 py-1.5 hover:bg-white/5 hover:text-white rounded">Deutsch</button>
                </div>
              )}
            </div>

            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1.5 text-xs font-heading font-bold text-slate-300 hover:text-[#7C3AED] px-3.5 py-2 border border-white/5 rounded-lg bg-white/5 transition"
            >
              <LogIn className="w-3.5 h-3.5" /> Sign In
            </button>

            <button
              onClick={onOpenSignup}
              className="flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-heading font-extrabold px-5 py-2.5 rounded-full transition shadow-lg shadow-[#7C3AED]/20 font-sans"
            >
              <UserPlus className="w-3.5 h-3.5" /> Start Streaming
            </button>

          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center space-x-3">
             <button
               onClick={onOpenSignup}
               className="bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-[11px] font-heading font-extrabold px-3.5 py-2 rounded-full transition"
             >
               Go Live
             </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg border border-white/5"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu panel dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-[#06070B] border-b border-white/5 py-4.5 px-4 space-y-3.5 shadow-2xl relative z-40">
          
          <div className="relative">
            <span className="absolute left-3 top-3 text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search streams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchTerm.trim()) {
                  setActiveTab("categories");
                  setIsOpen(false);
                }
              }}
              className="w-full bg-[#11131A] text-xs text-white border border-white/5 rounded-lg py-2.5 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.tab);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide border transition-all ${
                  activeTab === item.tab
                    ? "bg-[#7C3AED]/10 text-white border-white/10"
                    : "text-slate-400 border-transparent hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="border-t border-white/5 pt-4 flex items-center justify-between space-x-3">
            <button
              onClick={() => { onOpenLogin(); setIsOpen(false); }}
              className="flex-1 text-center text-xs font-bold text-slate-300 hover:text-white px-3.5 py-2.5 border border-white/5 rounded-lg bg-[#11131A]/40"
            >
              Sign In
            </button>
            <button
              onClick={() => { onOpenSignup(); setIsOpen(false); }}
              className="flex-1 text-center bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-xs font-bold px-3.5 py-2.5 rounded-full"
            >
              Register Waitlist
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}
