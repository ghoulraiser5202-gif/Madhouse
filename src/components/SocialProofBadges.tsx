/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Zap, Heart, MessageSquare, Radio, CheckCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface NotificationItem {
  id: string;
  avatar: string;
  name: string;
  action: string;
  metric: string;
  iconType: "zap" | "heart" | "chat" | "live";
}

const NOTIFICATIONS_POOL: NotificationItem[] = [
  { id: "not-1", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=80", name: "DJ Nova", action: "earned direct subscribers tier", metric: "+$2,450", iconType: "heart" },
  { id: "not-2", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=80", name: "Streamer_Joe", action: "just imported 40 custom emotes", metric: "Twitch Sync", iconType: "zap" },
  { id: "not-3", avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=80", name: "Toko Wanderer", action: "just launched 1080p60 stream in Tokyo", metric: "0.78s Latency", iconType: "live" },
  { id: "not-4", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=80", name: "Aria_Synth", action: "just submitted waitlist profile", metric: "Creator Pro", iconType: "zap" },
  { id: "not-5", avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=80", name: "AeroViper", action: "reached a new record concurrent peak", metric: "14,205 view", iconType: "live" },
  { id: "not-6", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=80", name: "ZenGamer", action: "activated MADBOT AI auto-moderation", metric: "Secure Ingest", iconType: "chat" }
];

export default function SocialProofBadges() {
  const [currentNotification, setCurrentNotification] = useState<NotificationItem | null>(null);

  useEffect(() => {
    // Show first notice after 5 seconds
    const startTimeout = setTimeout(() => {
      triggerNotice();
    }, 4000);

    const interval = setInterval(() => {
      triggerNotice();
    }, 14000); // Trigger a new notification every 14 seconds

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, []);

  const triggerNotice = () => {
    const roll = Math.floor(Math.random() * NOTIFICATIONS_POOL.length);
    const chosen = NOTIFICATIONS_POOL[roll];
    // Give unique ID to trigger animation
    const item = { ...chosen, id: `${chosen.id}-${Date.now()}` };
    
    setCurrentNotification(item);

    // Auto close after 4.5 seconds
    setTimeout(() => {
      setCurrentNotification(null);
    }, 4500);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "zap": return <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />;
      case "heart": return <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />;
      case "chat": return <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />;
      case "live": return <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />;
      default: return <CheckCircle className="w-3.5 h-3.5 text-brand-primary" />;
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      <AnimatePresence>
        {currentNotification && (
          <motion.div
            initial={{ opacity: 0, x: -30, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -30, scale: 0.9 }}
            className="pointer-events-auto bg-[#11131A]/95 border border-[#1F2232] rounded-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur flex items-center space-x-3.5 relative overflow-hidden"
          >
            {/* Glowing left strip */}
            <div className="absolute left-0 inset-y-0 w-1 bg-brand-primary" />

            <div className="flex-shrink-0 relative">
              <img
                src={currentNotification.avatar}
                alt="Notifier Avatar"
                className="w-10 h-10 rounded-full object-cover border border-[#2B2E42]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#06070B] rounded-full p-1 border border-[#1F2232]">
                {getIcon(currentNotification.iconType)}
              </div>
            </div>

            <div className="flex-grow space-y-0.5 min-w-0 pr-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white truncate font-sans">{currentNotification.name}</span>
                <span className="text-[9px] text-[#A855F7] font-mono leading-none bg-[#1C1235] px-1.5 py-0.5 rounded border border-[#7C3AED]/25 font-bold flex-shrink-0 ml-1.5">{currentNotification.metric}</span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans leading-tight">
                {currentNotification.action}
              </p>
            </div>

            {/* Micro progress line expiring */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary/20">
              <motion.div 
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 4.5, easing: "linear" }}
                className="h-full bg-brand-primary" 
              />
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
