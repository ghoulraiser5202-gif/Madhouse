/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2, Send, Flame, Sparkles, MessageSquare, ShieldCheck, Heart, User, Trophy, BarChart2, Radio, Wallet, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  isCustom?: boolean;
  avatarColor: string;
  isSub?: boolean;
  isMod?: boolean;
}

const PRESET_MESSAGES = [
  { user: "NeonPulse", text: "This stream is running so incredibly fast! Latency is less than a second.", avatarColor: "text-cyan-400 bg-cyan-950/40", isSub: true },
  { user: "GamerGirl_99", text: "Wait, of course MADHOUSE has no mid-rolls! That's why I'm here", avatarColor: "text-purple-400 bg-purple-950/40" },
  { user: "ViperFan", text: "POGGG! Did you see that turn?! 🔥", avatarColor: "text-emerald-400 bg-emerald-950/40", isSub: true },
  { user: "X_Streamer", text: "Just applied for the Creator Pro plan. 90/10 split is too good to ignore.", avatarColor: "text-amber-400 bg-amber-950/40" },
  { user: "ModBot", text: "[Safety Shield] Chat running with intelligent AI auto-moderation active.", avatarColor: "text-pink-400 bg-pink-950/40", isMod: true },
  { user: "SilentNinja", text: "Is anyone watching in 1080p60? The quality is flawless.", avatarColor: "text-indigo-400 bg-indigo-950/40" },
  { user: "CodeRunner", text: "90/10 split? Finally, a platform that respects the hustle.", avatarColor: "text-rose-400 bg-rose-950/40" },
  { user: "HyperDrive", text: "MADHOUSE is literally the future. Kick and Twitch are sweating right now.", avatarColor: "text-teal-400 bg-teal-950/40", isSub: true }
];

export default function InteractivePlayer() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<"viewer" | "creator">("viewer");
  
  // Viewer Tab States
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [customUsername, setCustomUsername] = useState("MAD_Viewer");
  const [activeAlert, setActiveAlert] = useState<{ amount: number; user: string } | null>(null);
  
  // Audio state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Creator Tab States
  const [streamStatus, setStreamStatus] = useState<"online" | "offline">("online");
  const [modFilterSpam, setModFilterSpam] = useState(true);
  const [modFilterToxicity, setModFilterToxicity] = useState(true);
  const [subscriberGoal, setSubscriberGoal] = useState(412);
  const [concurrentViewers, setConcurrentViewers] = useState(12400);
  const [liveRevenue, setLiveRevenue] = useState(1450.75);

  // Initialize Chat Timer
  useEffect(() => {
    // Seed chat
    const seed = PRESET_MESSAGES.slice(0, 4).map((msg, idx) => ({
      id: `seed-${idx}-${Date.now()}`,
      user: msg.user,
      text: msg.text,
      avatarColor: msg.avatarColor,
      isSub: msg.isSub || false,
      isMod: msg.isMod || false
    }));
    setChatMessages(seed);

    const interval = setInterval(() => {
      if (!isPlaying) return;
      const roll = Math.floor(Math.random() * PRESET_MESSAGES.length);
      const chosen = PRESET_MESSAGES[roll];
      
      setChatMessages(prev => {
        const next = [...prev, {
          id: `msg-${Date.now()}`,
          user: chosen.user,
          text: chosen.text,
          avatarColor: chosen.avatarColor,
          isSub: chosen.isSub || false,
          isMod: chosen.isMod || false
        }];
        // Keep last 40 items
        if (next.length > 40) return next.slice(next.length - 40);
        return next;
      });
      
      // Randomly change viewer count slightly
      setConcurrentViewers(prev => prev + Math.floor(Math.random() * 21) - 10);
    }, 2800);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Scroll Chat to Bottom
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  // Render simulated stream onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let frame = 0;
    
    // Simple racing visualizer state
    let speed = 8;
    let trackX = canvas.width / 2;
    const trackWidth = 240;
    
    // Particles
    const terrainParticles: Array<{x: number, y: number, size: number, speed: number, color: string}> = [];
    for(let i=0; i<30; i++) {
      terrainParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 4 + 2,
        color: Math.random() > 0.5 ? '#7C3AED' : '#EC4899'
      });
    }

    const render = () => {
      if (!ctx || !canvas) return;
      
      // Update canvas dimensions dynamically if needed
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }

      ctx.fillStyle = "#090A0E";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (isPlaying) {
        frame++;
        
        // Draw cyber-grid floor
        ctx.strokeStyle = "rgba(124, 58, 237, 0.15)";
        ctx.lineWidth = 1;
        const gridStep = 40;
        const horizon = canvas.height * 0.45;
        
        // Moving prospective lines
        const vanishingX = canvas.width / 2;
        const vanishingY = horizon;
        
        ctx.beginPath();
        for (let x = -canvas.width; x < canvas.width * 2; x += 100) {
          ctx.moveTo(vanishingX, vanishingY);
          ctx.lineTo(x + Math.sin(frame * 0.01) * 20, canvas.height);
        }
        ctx.stroke();

        // Horizontal moving lines (cyber-grid waves)
        ctx.beginPath();
        const waveOffset = (frame * 5) % 150;
        for (let y = horizon; y < canvas.height; y += 45) {
          const depthY = y + waveOffset;
          if (depthY < canvas.height) {
            ctx.moveTo(0, depthY);
            ctx.lineTo(canvas.width, depthY);
          }
        }
        ctx.stroke();

        // Draw Ambient mountains in background with neon sunset
        const gradient = ctx.createLinearGradient(0, 0, 0, horizon);
        gradient.addColorStop(0, "#1F1135");
        gradient.addColorStop(0.6, "#15062c");
        gradient.addColorStop(1, "#090A0E");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, horizon);

        // Neon Radial Sunset glow
        const sunGlow = ctx.createRadialGradient(canvas.width/2, horizon, 5, canvas.width/2, horizon, 160);
        sunGlow.addColorStop(0, "rgba(236, 72, 153, 0.4)");
        sunGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.1)");
        sunGlow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(canvas.width/2, horizon, 160, 0, Math.PI * 2);
        ctx.fill();

        // Sun itself
        ctx.fillStyle = "#FF55AA";
        ctx.beginPath();
        ctx.arc(canvas.width/2, horizon, 40, Math.PI, 0); // half circle sun placement
        ctx.fill();

        // Draw sun stripes
        ctx.fillStyle = "#090A0E";
        ctx.fillRect(canvas.width/2 - 45, horizon - 15, 90, 4);
        ctx.fillRect(canvas.width/2 - 45, horizon - 28, 90, 4);

        // Draw particle terrain on left & right sides
        terrainParticles.forEach(p => {
          p.y += p.speed;
          if (p.y > canvas.height) {
            p.y = horizon;
            p.x = Math.random() * canvas.width;
          }
          // Perspective scale
          const perspectiveScale = (p.y - horizon) / (canvas.height - horizon);
          const drawRadius = p.size * perspectiveScale;
          
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, drawRadius > 0 ? drawRadius : 0.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.shadowBlur = 0; // reset shadow

        // Render "Streamer Car" in 3D perspective
        const carY = canvas.height - 75;
        const carX = canvas.width / 2 + Math.sin(frame * 0.05) * 110;
        
        // Draw trailing tail lights neon glows
        ctx.fillStyle = "rgba(236, 72, 153, 0.45)";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#EC4899";
        
        ctx.fillRect(carX - 25, carY + 15, 12, 5);
        ctx.fillRect(carX + 13, carY + 15, 12, 5);
        
        // Car Body (Futuristic cyber-racer)
        ctx.fillStyle = "#11131A";
        ctx.strokeStyle = "#EC4899";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(carX - 30, carY + 20);
        ctx.lineTo(carX - 25, carY - 5);
        ctx.lineTo(carX + 25, carY - 5);
        ctx.lineTo(carX + 30, carY + 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Car canopy neon Highlight
        ctx.fillStyle = "#22D3EE";
        ctx.beginPath();
        ctx.moveTo(carX - 15, carY - 5);
        ctx.lineTo(carX - 10, carY - 14);
        ctx.lineTo(carX + 10, carY - 14);
        ctx.lineTo(carX + 15, carY - 5);
        ctx.closePath();
        ctx.fill();

        // Platform Specs Overlay on live preview
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(17, 19, 26, 0.75)";
        ctx.strokeStyle = "rgba(124, 58, 237, 0.3)";
        ctx.lineWidth = 1;
        
        ctx.fillRect(16, 16, 210, 75);
        ctx.strokeRect(16, 16, 210, 75);

        ctx.font = "bold 9px 'JetBrains Mono', Courier, monospace";
        ctx.fillStyle = "#22D3EE";
        ctx.fillText("MADHOUSE ENGINE ULTRA-LIVE", 26, 32);

        ctx.font = "10px 'JetBrains Mono', Courier, monospace";
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(` LATENCY: 0.78s`, 26, 48);
        ctx.fillText(` FORMAT: 1080p60 fps`, 26, 62);
        ctx.fillText(` BITRATE: 11,400 kbps`, 26, 76);

        // Blinking indicator
        if (Math.floor(frame / 20) % 2 === 0) {
          ctx.fillStyle = "#EF4444";
          ctx.beginPath();
          ctx.arc(206, 30, 4, 0, Math.PI*2);
          ctx.fill();
        }

        // Mini HUD in middle - Game Score
        ctx.font = "9px 'JetBrains Mono', Courier, monospace";
        ctx.fillStyle = "#B7BED0";
        ctx.fillText("CURRENT SCORE", canvas.width - 130, 32);
        ctx.font = "bold 13px 'JetBrains Mono', Courier, monospace";
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(`${(frame * 24).toLocaleString()}`, canvas.width - 130, 48);

        // Simulated streamer camera in top right
        const camWidth = 110;
        const camHeight = 70;
        const camX = canvas.width - 126;
        const camY = canvas.height - 86;

        ctx.fillStyle = "rgba(23, 26, 35, 0.85)";
        ctx.strokeStyle = "rgba(236, 72, 153, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.fillRect(camX, camY, camWidth, camHeight);
        ctx.strokeRect(camX, camY, camWidth, camHeight);

        // Draw simplified cute waving stickfigure host / or face waves
        ctx.fillStyle = "rgba(236,72,153,0.1)";
        ctx.fillRect(camX + 5, camY + 5, camWidth - 10, camHeight - 10);
        
        // Draw stylized camera details
        ctx.strokeStyle = "#EC4899";
        ctx.lineWidth = 1;
        ctx.beginPath();
        // Face placeholder
        ctx.arc(camX + camWidth/2, camY + 28, 12, 0, Math.PI*2);
        ctx.stroke();
        // Body base
        ctx.beginPath();
        ctx.arc(camX + camWidth/2, camY + 68, 22, Math.PI, 0);
        ctx.stroke();

        // Interactive Mic Wave indicator
        ctx.fillStyle = "#22D3EE";
        const waveScale = Math.abs(Math.sin(frame * 0.15)) * 14 + 1;
        ctx.fillRect(camX + 8, camY + camHeight - 12, 2, -waveScale);
        ctx.fillRect(camX + 13, camY + camHeight - 12, 2, -waveScale * 0.7);
        ctx.fillRect(camX + 18, camY + camHeight - 12, 2, -waveScale * 0.4);

        ctx.font = "bold 8px 'JetBrains Mono', Courier, monospace";
        ctx.fillStyle = "#EC4899";
        ctx.fillText("CAM_01 LIVE", camX + 8, camY + 14);

        // Draw nice grid corner bounds on player screen
        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.lineWidth = 1;
        const borderSz = 15;
        // Top Left
        ctx.beginPath();
        ctx.moveTo(borderSz, 5); ctx.lineTo(5, 5); ctx.lineTo(5, borderSz);
        ctx.stroke();
        // Top Right
        ctx.beginPath();
        ctx.moveTo(canvas.width - borderSz, 5); ctx.lineTo(canvas.width - 5, 5); ctx.lineTo(canvas.width - 5, borderSz);
        ctx.stroke();
        // Bottom Left
        ctx.beginPath();
        ctx.moveTo(borderSz, canvas.height - 5); ctx.lineTo(5, canvas.height - 5); ctx.lineTo(5, canvas.height - borderSz);
        ctx.stroke();
        // Bottom Right
        ctx.beginPath();
        ctx.moveTo(canvas.width - borderSz, canvas.height - 5); ctx.lineTo(canvas.width - 5, canvas.height - 5); ctx.lineTo(canvas.width - 5, canvas.height - borderSz);
        ctx.stroke();

      } else {
        // Paused View Overlay
        ctx.fillStyle = "rgba(6, 7, 11, 0.75)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = "24px 'Space Grotesk', system-ui, sans-serif";
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.fillText("STREAM PAUSED", canvas.width / 2, canvas.height / 2 - 10);

        ctx.font = "13px 'Inter', system-ui, sans-serif";
        ctx.fillStyle = "#B7BED0";
        ctx.fillText("Click the Play button to activate sub-second performance", canvas.width / 2, canvas.height / 2 + 15);
        ctx.textAlign = "left"; // reset
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  // Handle Form Custom Chat Message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: `custom-msg-${Date.now()}`,
      user: customUsername,
      text: inputMessage,
      isCustom: true,
      avatarColor: "text-purple-300 bg-brand-primary"
    };

    setChatMessages(prev => [...prev, userMsg]);
    setInputMessage("");

    // Automatically trigger responsive answers in chat after 900ms to mimic under-1-second platform interactions!
    setTimeout(() => {
      const answers = [
        `Yo ${customUsername}! Nice to see you! Yes, this chat is real-time.`,
        `Welcome to the MADHOUSE creator stage, ${customUsername}! Real-time sub-second response is active.`,
        `Appreciate the vibes ${customUsername}! That Cyber-grid latency is exactly 0.78s custom WebRTC.`,
        `AeroViper: @${customUsername} Welcome! Glad you're here. The 90/10 split means I actually look at chat now instead of just running endless ads 😂.`
      ];
      const randomAns = answers[Math.floor(Math.random() * answers.length)];

      setChatMessages(prev => [...prev, {
        id: `reply-${Date.now()}`,
        user: "AeroViper",
        text: randomAns,
        avatarColor: "text-cyan-400 bg-cyan-950/40",
        isSub: true
      }]);
    }, 900);
  };

  // Trigger $25 Subscriber Alert
  const simulateTip = (amount: number) => {
    setActiveAlert({ amount, user: customUsername });
    setLiveRevenue(prev => prev + amount);

    // Blast celebration in Chat
    setChatMessages(prev => [
      ...prev,
      {
        id: `tip-chat-${Date.now()}`,
        user: "👑 MADHOUSE_ALERTS",
        text: `⚡ SUPER-TIP! ${customUsername} just tipped $${amount.toFixed(2)} to AeroViper! ⚡`,
        avatarColor: "text-[#EC4899] bg-[#EC4899]/15",
        isMod: true
      }
    ]);

    // Fast streamer response in chat
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          id: `tip-reply-${Date.now()}`,
          user: "AeroViper",
          text: `😭 THANK YOU @${customUsername} FOR THE $${amount} TIP! You are absolute royalty!`,
          avatarColor: "text-cyan-400 bg-cyan-950/40",
          isSub: true
        }
      ]);
      setActiveAlert(null);
    }, 4500);
  };

  return (
    <div id="interactive-player-demo" className="w-full bg-[#11131A]/90 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative backdrop-blur-md">
      {/* Title Header with tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-white/5 bg-[#141722]/40 px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center space-x-3 mb-2 sm:mb-0">
          <div className="w-2 h-2 bg-[#EF4444] rounded-full animate-pulse" />
          <h4 className="font-display font-bold text-sm tracking-wide text-white flex items-center gap-2">
            Interactive Product Showcase
            <span className="text-[10px] bg-[#7C3AED]/20 text-[#D8B4FE] font-mono px-2 py-0.5 rounded-full border border-white/5">Live Simulation</span>
          </h4>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex p-0.5 bg-[#06070B] rounded-full border border-white/5 max-w-fit">
          <button
            onClick={() => setActiveTab("viewer")}
            className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
              activeTab === "viewer"
                ? "bg-[#7C3AED] text-white shadow shadow-[#7C3AED]/35"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5 justify-center">
              <MessageSquare className="w-3.5 h-3.5" /> Viewer Experience
            </span>
          </button>
          <button
            onClick={() => setActiveTab("creator")}
            className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
              activeTab === "creator"
                ? "bg-[#7C3AED] text-white shadow shadow-[#7C3AED]/35"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5 justify-center">
              <BarChart2 className="w-3.5 h-3.5" /> Creator Studio Dash
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* VIEWER EXPERIENCE ACTIVE */}
        {activeTab === "viewer" && (
          <motion.div
            key="viewer-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]"
          >
            {/* Stream Player Area */}
            <div className="lg:col-span-8 bg-[#06070B] p-4 flex flex-col justify-between relative">
              
              {/* Alert Overlays - Immersive popup when tipping Gold */}
              <AnimatePresence>
                {activeAlert && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    className="absolute inset-x-8 top-16 z-50 pointer-events-none flex flex-col items-center justify-center p-6 bg-gradient-to-r from-brand-accent/25 via-[#EC4899]/35 to-violet-600/25 border-2 border-[#EC4899] rounded-2xl backdrop-blur-md shadow-[0_0_30px_rgba(236,72,153,0.5)]"
                  >
                    <div className="p-3 bg-brand-accent text-white rounded-full mb-3 shadow-lg flex items-center justify-center animate-bounce">
                      <Sparkles className="w-7 h-7" />
                    </div>
                    <h5 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-wider text-center flex items-center gap-2">
                       SUPER-TIP ACTIVATED!
                    </h5>
                    <p className="font-semibold text-lg text-[#22D3EE] mt-1 text-center animate-pulse tracking-wide font-mono">
                      {activeAlert.user} tipped ${activeAlert.amount.toFixed(2)}
                    </p>
                    <p className="text-xs text-white/70 mt-2 font-sans">
                      [Platform response: 0.78 seconds delivery achieved]
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Top Banner on video player */}
              <div className="flex items-center justify-between bg-[#11131A]/40 border border-white/5 rounded-xl px-4 py-2 mb-3 shadow z-10 backdrop-blur-sm">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="relative flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=100"
                      alt="Creator Avatar"
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#7C3AED]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#7C3AED] text-white rounded-full p-0.5">
                      <Radio className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white tracking-wide truncate">AeroViper</h4>
                      <span className="text-[10px] bg-[#EF4444]/15 text-[#F87171] font-mono px-1.5 py-0.5 rounded border border-[#EF4444]/35 font-bold animate-pulse">LIVE</span>
                    </div>
                    <p className="text-xs text-slate-400 font-sans truncate">Cyberpunk 2077: speedruns to maximum glory</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 font-mono px-2.5 py-1 bg-[#171A23]/50 rounded-lg border border-white/5">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{concurrentViewers.toLocaleString()} view</span>
                  </div>
                  <button 
                    onClick={() => simulateTip(25.00)} 
                    className="flex items-center gap-1 bg-gradient-to-r from-brand-accent to-[#EC4899] hover:from-[#EC4899] hover:to-brand-accent text-white font-heading font-extrabold text-xs px-3.5 py-1.5 rounded-full transition shadow-[0_0_15px_rgba(236,72,153,0.3)] animate-pulse cursor-pointer"
                  >
                    <Wallet className="w-3.5 h-3.5" /> Tip $25
                  </button>
                </div>
              </div>

              {/* Main Canvas Host Screen */}
              <div className="relative flex-grow min-h-[280px] md:min-h-[340px] rounded-xl overflow-hidden border border-white/5 group">
                <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" />
                
                {/* HUD controls inside on hover */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 bg-[#7C3AED] hover:bg-[#8B5CF6] text-white rounded-lg transition cursor-pointer">
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button onClick={() => setIsMuted(!isMuted)} className="p-2 bg-[#2D3142]/80 hover:bg-[#2D3142] text-white rounded-lg transition cursor-pointer">
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <span className="text-xs text-white/80 font-mono">0.78s local latency</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] bg-emerald-500/20 text-[#34D399] font-mono px-2 py-0.5 rounded border border-emerald-500/30">Auto AAC 320kbps</span>
                    <button className="p-2 bg-[#2D3142]/80 hover:bg-[#2D3142] text-white rounded-lg transition cursor-pointer">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Lower info bars */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs bg-[#241F35] text-brand-secondary px-2.5 py-1 rounded-md font-semibold border border-brand-primary/20">#Speedrun</span>
                <span className="text-xs bg-[#1F2735] text-cyan-400 px-2.5 py-1 rounded-md font-semibold border border-cyan-500/20">#Futuristic</span>
                <span className="text-xs bg-[#1F2D2A] text-emerald-400 px-2.5 py-1 rounded-md font-semibold border border-emerald-500/10">#DropsActive</span>
                <span className="text-xs bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-md font-semibold font-mono ml-auto">OBS Studio V31</span>
              </div>

            </div>

            {/* Chat Area Panel */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/5 bg-[#11131A]/40 p-4 flex flex-col justify-between h-[500px] lg:h-auto backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-2">
                <span className="text-xs font-heading font-extrabold tracking-wider text-[#A855F7] flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" /> STREAM CHAT
                </span>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full font-mono border border-emerald-500/35">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>AI Mod Active</span>
                </div>
              </div>

              {/* Chat messages feed */}
              <div className="flex-grow overflow-y-auto space-y-2.5 pr-1 py-2 text-xs scrollbar" style={{ maxHeight: "310px" }}>
                {chatMessages.map(msg => (
                  <div key={msg.id} className="p-2 rounded-lg bg-[#171A23]/30 hover:bg-[#1C1F2E]/50 transition border border-white/5 flex flex-col space-y-1">
                    <div className="flex items-center space-x-1.5 flex-wrap">
                      {msg.isMod && (
                        <span className="text-[10px] bg-[#EC4899]/15 text-[#EC4899] font-mono px-1 py-0.2 rounded border border-[#EC4899]/30 font-bold flex items-center gap-0.5">
                          <Zap className="w-2.5 h-2.5" /> MOD
                        </span>
                      )}
                      {msg.isSub && (
                        <span className="text-[10px] bg-[#7C3AED]/20 text-[#A855F7] font-mono px-1 py-0.2 rounded border border-[#7C3AED]/25 font-bold">
                          SUB
                        </span>
                      )}
                      <span className={`font-semibold cursor-pointer select-none px-1 rounded ${msg.isCustom ? 'text-[#D8B4FE] bg-[#7C3AED]/20 font-bold' : 'text-slate-300'}`}>
                        {msg.user}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">1M ago</span>
                    </div>
                    <p className="text-slate-200 mt-1 font-sans break-all">{msg.text}</p>
                  </div>
                ))}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input Controls */}
              <form onSubmit={handleSendMessage} className="mt-3 border-t border-white/5 pt-3 flex flex-col space-y-2">
                <div className="flex items-center justify-between bg-[#06070B] rounded-lg px-2 py-1.5 border border-white/5">
                  <span className="text-[10px] text-slate-400 font-mono">Chatting as:</span>
                  <input
                    type="text"
                    value={customUsername}
                    onChange={(e) => setCustomUsername(e.target.value.replace(/\s+/g, '_'))}
                    className="bg-transparent border-none text-[10px] text-brand-highlight text-right focus:outline-none w-24 font-mono font-bold"
                    placeholder="Username"
                    maxLength={15}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Send an message..."
                    className="flex-grow bg-[#06070B] border border-white/5 focus:border-[#7C3AED] rounded-lg px-3 py-2 text-xs text-white focus:outline-none placeholder-slate-500 font-sans"
                    maxLength={100}
                  />
                  <button type="submit" className="bg-[#7C3AED] hover:bg-[#8B5CF6] text-white p-2 rounded-lg transition cursor-pointer">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 px-1 mt-1">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-brand-accent" /> Custom response will trigger live responses.</span>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {/* CREATOR STUDIO DASHBOARD ACTIVE */}
        {activeTab === "creator" && (
          <motion.div
            key="creator-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-6 bg-[#11131A] min-h-[500px] flex flex-col justify-between"
          >
            {/* Upper Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-[#171A23] p-4.5 rounded-xl border border-[#232738] flex flex-col space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold tracking-wider">
                  <span>STREAM INGEST STATE</span>
                  <Radio className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex items-baseline space-x-2 pt-1">
                  <span className="text-2xl font-mono font-bold text-white">HEALTHY</span>
                  <span className="text-xs text-emerald-400 font-mono">1080p@60FPS</span>
                </div>
                <div className="w-full bg-[#06070B] h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-emerald-400 h-full w-[96%]" />
                </div>
                <p className="text-[10px] text-slate-500 font-mono pt-1">Bitrate variance: ~4% with zero frame loss</p>
              </div>

              <div className="bg-[#171A23] p-4.5 rounded-xl border border-[#232738] flex flex-col space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold tracking-wider">
                  <span>ACTIVE SUBSCRIBERS</span>
                  <Heart className="w-4 h-4 text-[#EC4899]" />
                </div>
                <div className="flex items-baseline space-x-2 pt-1">
                  <span className="text-2xl font-mono font-bold text-white">{subscriberGoal}</span>
                  <span className="text-xs text-[#EC4899] font-mono">Goal: 500 (82.4%)</span>
                </div>
                <div className="w-full bg-[#06070B] h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-brand-accent h-full w-[82.4%]" />
                </div>
                <p className="text-[10px] text-slate-500 font-mono pt-1">Last subscriber: @NeoGamer 4m ago</p>
              </div>

              <div className="bg-[#171A23] p-4.5 rounded-xl border border-[#232738] flex flex-col space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold tracking-wider">
                  <span>ESTIMATED PAYOUT BALANCE</span>
                  <Wallet className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="flex items-baseline space-x-2 pt-1">
                  <span className="text-2xl font-mono font-bold text-white">${liveRevenue.toFixed(2)}</span>
                  <span className="text-xs text-emerald-400 font-mono">90/10 Split active</span>
                </div>
                <div className="w-full bg-[#06070B] h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-brand-primary h-full w-[74%]" />
                </div>
                <p className="text-[10px] text-slate-500 font-mono pt-1">Next Settlement processing: June 15, 2026</p>
              </div>

            </div>

            {/* Dashboard body area splits */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              
              {/* Left Column: Visual Customizer */}
              <div className="lg:col-span-7 bg-[#171A23] p-5 rounded-xl border border-[#232738] flex flex-col justify-between">
                <div>
                  <h5 className="font-display font-bold text-sm text-white mb-2 tracking-wide">MODERATION FILTER HUB (MADBOT™)</h5>
                  <p className="text-xs text-slate-400 mb-4 font-sans">Toggle automated filters that evaluate streaming chats under 1.5ms using machine learning.</p>
                  
                  <div className="space-y-3.5 pt-1">
                    <div className="flex items-center justify-between p-3.5 bg-[#11131A] rounded-lg border border-[#1F2232]">
                      <div>
                        <span className="text-xs font-semibold text-white block">Prevent Caps-Lock Spam</span>
                        <span className="text-[10px] text-slate-400 italic">Automatically warns users typing {">"}80% capital letters</span>
                      </div>
                      <button 
                        onClick={() => setModFilterSpam(!modFilterSpam)}
                        className={`w-10 h-6 rounded-full transition-all relative ${modFilterSpam ? 'bg-brand-primary' : 'bg-slate-700'}`}
                      >
                        <div className={`w-4.5 h-4.5 bg-white rounded-full absolute top-0.75 transition-all ${modFilterSpam ? 'right-0.75' : 'left-0.75'}`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-3.5 bg-[#11131A] rounded-lg border border-[#1F2232]">
                      <div>
                        <span className="text-xs font-semibold text-white block">AI Toxic Phrase Detection</span>
                        <span className="text-[10px] text-slate-400 italic">Filters hostile, hateful chat triggers instantly</span>
                      </div>
                      <button 
                        onClick={() => setModFilterToxicity(!modFilterToxicity)}
                        className={`w-10 h-6 rounded-full transition-all relative ${modFilterToxicity ? 'bg-brand-primary' : 'bg-slate-700'}`}
                      >
                        <div className={`w-4.5 h-4.5 bg-white rounded-full absolute top-0.75 transition-all ${modFilterToxicity ? 'right-0.75' : 'left-0.75'}`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#2A2E42] pt-4.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white block">Live Subscriber Growth Rate</span>
                      <span className="text-[10px] text-slate-400 font-mono">Interactive mock chart (Trailing 7 Days)</span>
                    </div>
                    <span className="text-xs text-[#22D3EE] font-mono font-bold">+28%</span>
                  </div>

                  {/* SVG Chart */}
                  <div className="w-full h-24 mt-4 relative">
                    <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Area */}
                      <path
                        d="M 0,100 Q 50,85 100,82 T 200,60 T 300,45 T 400,20 T 500,10 L 500,100 L 0,100 Z"
                        fill="url(#chartGlow)"
                      />
                      {/* Line */}
                      <path
                        d="M 0,100 Q 50,85 100,82 T 200,60 T 300,45 T 400,20 T 500,10"
                        fill="none"
                        stroke="#A855F7"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      {/* Dot */}
                      <circle cx="500" cy="10" r="5" fill="#22D3EE" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="lg:col-span-5 bg-[#171A23] p-5 rounded-xl border border-[#232738] flex flex-col justify-between">
                <div>
                  <h5 className="font-display font-bold text-sm text-white mb-2 tracking-wide">STUDIO QUICK COMMANDS</h5>
                  <p className="text-xs text-slate-400 mb-4 font-sans">Test real-time streamer commands. These actions feed straight to your dashboard notifications.</p>

                  <div className="space-y-3">
                    <button 
                      onClick={() => {
                        setSubscriberGoal(p => p + 1);
                        setChatMessages(prev => [
                          ...prev,
                          {
                            id: `sub-alert-${Date.now()}`,
                            user: "🎉 MAD_SUBSCRIBERS",
                            text: `⭐ NEW SUBSCRIBER! User @GamerPrime just subbed with Creator Tier 1! ⭐`,
                            avatarColor: "text-brand-secondary bg-brand-primary/10",
                            isSub: true
                          }
                        ]);
                      }}
                      className="w-full text-left p-3.5 hover:p-3.5 rounded-lg border border-[#282C3D] bg-[#11131A] hover:bg-brand-primary/15 hover:border-brand-primary transition duration-200 flex items-center justify-between"
                    >
                      <div>
                        <span className="text-xs font-semibold text-white block">Add Sub simulation</span>
                        <span className="text-[10px] text-slate-400 font-sans">Fires celebratory subscriber webhook chat line</span>
                      </div>
                      <PlusIcon className="w-4 h-4 text-brand-secondary" />
                    </button>

                    <button 
                      onClick={() => {
                        setConcurrentViewers(p => p + 1500);
                        setLiveRevenue(p => p + 45.00);
                        setChatMessages(prev => [
                          ...prev,
                          {
                            id: `raid-alert-${Date.now()}`,
                            user: "🔥 MAD_RAIDERS",
                            text: `⚡ RAID ACTIVE! @CyberStar has raided your stage with 1,500 highly active viewers! ⚡`,
                            avatarColor: "text-[#EF4444] bg-[#EF4444]/10",
                            isMod: true
                          }
                        ]);
                      }}
                      className="w-full text-left p-3.5 rounded-lg border border-[#282C3D] bg-[#11131A] hover:bg-brand-primary/15 hover:border-brand-primary transition duration-200 flex items-center justify-between"
                    >
                      <div>
                        <span className="text-xs font-semibold text-white block">Simulate Raid event</span>
                        <span className="text-[10px] text-slate-400 font-sans">Instantly boosts viewers and adds tip pool</span>
                      </div>
                      <Flame className="w-4 h-4 text-brand-accent animate-pulse" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#06070B] p-3.5 rounded-lg border border-[#2F344C]/30 text-xs mt-6 text-[#9A9EB3] font-mono flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#22D3EE]" />
                  <span>Interactive overlay bounds calibrated. Live stream feed synced.</span>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  );
}
