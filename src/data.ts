/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Creator, Stream, StreamCategory, PricingPlan, BlogPost, JobPosition, FAQItem } from "./types";

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is the MADHOUSE Creator Revenue Split?",
    answer: "MADHOUSE offers an industry-leading 90/10 revenue split by default on all creator subscriptions, tips, and direct support. No complex tiers, no hoops, and no requirements to hit arbitrary milestones. Standard accounts receive 90% of their earned revenue directly.",
    category: "Monetization"
  },
  {
    id: "faq-2",
    question: "How do I start streaming on MADHOUSE?",
    answer: "Starting is simple! Click 'Start Streaming' to register your account, select your preferred resolution, grab your custom Stream Key from the Creator Studio, and paste it into OBS Studio, Streamlabs, or Prism Live. You will be live in less than 2 minutes.",
    category: "Getting Started"
  },
  {
    id: "faq-3",
    question: "What streaming resolutions and bitrates do you support?",
    answer: "We support high-fidelity 1080p60 streaming up to 12,000 kbps for all creators, and are currently rolling out 4K60 AV1 codec beta-testing for Creator Elite partners. Enjoy ultra-crisp visuals with zero artificial capping.",
    category: "Technical Specs"
  },
  {
    id: "faq-4",
    question: "How does MADHOUSE keep stream latency so low?",
    answer: "We utilize our proprietary custom WebRTC and Sub-Second HLS custom streaming engine. This delivers an average latency of under 0.8 seconds worldwide, enabling real-time chat interactions, instant stream-command polls, and active viewer triggers.",
    category: "Technical Specs"
  },
  {
    id: "faq-5",
    question: "Is there a contract or exclusivity clause to stream on MADHOUSE?",
    answer: "No! MADHOUSE believes in creator freedom. There are zero exclusivity locks on standard and Pro accounts. You remain in complete control of your content and can stream wherever and whenever you choose.",
    category: "Legal"
  },
  {
    id: "faq-6",
    question: "Can I import my community, statistics, and emotes from Twitch/Kick?",
    answer: "Yes! Our automated Direct-Import Sync tool pulls your Twitch emotes, Kick chat configurations, list of active subscribers, and streaming badges with one click, letting your core fans transition flawlessly without losing their tier ranks.",
    category: "Monetization"
  },
  {
    id: "faq-7",
    question: "How are creators paid, and how quickly?",
    answer: "We process payments bi-weekly (the 1st and 15th of each month) via Stripe Connect, PayPal, or Direct Bank Transfer. The minimum payout threshold is just $10, which means instant accessibility for smaller broadcasters.",
    category: "Monetization"
  },
  {
    id: "faq-8",
    question: "Does MADHOUSE run mid-roll ads or interrupt streams?",
    answer: "Never without your explicit consent. We hate intrusive mid-roll ads that ruin live moments. We prioritize clean creator-selected sponsor integrations, interactive overlay banners, and customizable stream triggers instead of auto-injected ads.",
    category: "Viewer Experience"
  },
  {
    id: "faq-9",
    question: "What is the MADHOUSE Creator Partner Program?",
    answer: "Our Partner Program accepts creators who demonstrate consistent stream engagement and high community standards. Partners enjoy a custom 95/5 split, priority stream discovery, custom merchandise storefronts, and 24/7 dedicated support representative access.",
    category: "Creator Program"
  },
  {
    id: "faq-10",
    question: "What tools are available for chat moderation?",
    answer: "We offer an advanced, real-time AI Auto-Mod system paired with standard moderation roles, customizable dictionary blacklists, automated spam mitigations, regex keyword controls, and chat-command shortcuts.",
    category: "Moderation"
  },
  {
    id: "faq-11",
    question: "How does AI-powered stream discovery work?",
    answer: "Unlike other platforms that only push top streamers, our AI Discovery Engine matches streams with viewers based on deep contextual interest indices, specific in-game challenges, chat velocity, and positive community sentiment markers.",
    category: "Viewer Experience"
  },
  {
    id: "faq-12",
    question: "Can I stream music or perform live DJ sets?",
    answer: "Absolutely! We have preloaded licensed sound libraries and direct integrations with Monstercat and other leading dmca-free publishers, keeping your live broadcasts safe from automated copyright strikes.",
    category: "Categories"
  },
  {
    id: "faq-13",
    question: "What are Viewer Gold and Interactive Tips?",
    answer: "Viewer Gold is our microcurrency. Viewers buy Gold to direct-tip creators, unlock dynamic full-screen chat badges, configure priority text callouts, or activate customized overlay animations that occur inside your streaming workspace.",
    category: "Viewer Experience"
  },
  {
    id: "faq-14",
    question: "Does MADHOUSE have mobile apps?",
    answer: "Yes! The gorgeous, full-featured MADHOUSE App is available for download on iOS (App Store) and Android (Google Play Store), alongside smart TV apps for Apple TV and Android TV.",
    category: "Getting Started"
  },
  {
    id: "faq-15",
    question: "How do subscriptions work on MADHOUSE?",
    answer: "Subscriptions are split into three tiers: Tier 1 ($4.99), Tier 2 ($9.99), and Tier 3 ($24.99). Subscribers receive custom emotes, ad-free viewing, custom sub-badges, priority discord access, and exclusive sub-only custom streams.",
    category: "Monetization"
  },
  {
    id: "faq-16",
    question: "What is the referral program?",
    answer: "Refer another streamer to MADHOUSE and receive 2% of our 10% platform share for their first 18-months of streaming, while they receive a $100 onboarding credit. It is a win-win for creators growing together.",
    category: "Creator Program"
  },
  {
    id: "faq-17",
    question: "How do you enforce safety in stream chats?",
    answer: "We take safety extremely seriously. MADHOUSE combines a 24/7 global trust & safety team with instant automated reporting tools, localized verification procedures, and hardware-level ban protocols for malicious actors.",
    category: "Moderation"
  },
  {
    id: "faq-18",
    question: "Can multiple creators stream together on a single broadcast?",
    answer: "Yes! Our 'MADHouse Squad' feature lets up to 4 creators easily combine their audio/video outputs into a single low-latency interactive viewer screen with shared chat capability, boosting direct cross-promotion.",
    category: "Technical Specs"
  },
  {
    id: "faq-19",
    question: "What is the Affiliate path on MADHOUSE?",
    answer: "To become an Affiliate and unlock subscriptions, you only need 50 followers, 15 hours streamed total, and an average of 3 concurrent viewers over the last 30 days. It is designed to be achievable for passionate newcomers.",
    category: "Creator Program"
  },
  {
    id: "faq-20",
    question: "How are corporate sponsors verified on the platform?",
    answer: "Our direct Brand Deals Hub allows verified corporate sponsors to bid on sponsorship campaigns transparently. Broadcasters can review, accept, and deploy automated sponsor banners seamlessly onto their streams directly, and track metrics transparently.",
    category: "Monetization"
  }
];

export const CREATORS_DATA: Creator[] = [
  {
    id: "creator-1",
    name: "AeroViper",
    handle: "aeroviper",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200",
    category: "Gaming",
    viewers: 14205,
    game: "Cyberpunk 2077: Phantom Liberty",
    isPlaying: true,
    accent: "from-cyan-500 to-blue-600",
    metrics: {
      followersGrowth: "+45% MoM",
      avgViewers: "12,400 concurrent",
      monthlyRevenue: "$48,500",
      splitAdvantage: "+ $19,400 vs Twitch"
    },
    testimonial: "The 90/10 split means my stream is finally profitable. Discovery actually works—I reached 10,000 active sub tiers in my first 45 days. The live chat latency is absolutely unreal."
  },
  {
    id: "creator-2",
    name: "DJ Nova",
    handle: "djnova",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    category: "Music",
    viewers: 9480,
    game: "Synthesizer live loops & techno sets",
    isPlaying: true,
    accent: "from-purple-500 to-pink-500",
    metrics: {
      followersGrowth: "+62% MoM",
      avgViewers: "8,100 concurrent",
      monthlyRevenue: "$32,100",
      splitAdvantage: "+ $12,840 vs Twitch"
    },
    testimonial: "MADHOUSE is a goldmine for audio lovers. The audio stream operates at 320kbps AAC, and I've never had a copyright strike on my live loops because of their pre-cleared legal libraries."
  },
  {
    id: "creator-3",
    name: "Chronicle Pod",
    handle: "chronicle",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    category: "Podcasts",
    viewers: 7210,
    game: "The AI Revolution: What's Next?",
    isPlaying: true,
    accent: "from-indigo-500 to-violet-500",
    metrics: {
      followersGrowth: "+28% MoM",
      avgViewers: "6,800 concurrent",
      monthlyRevenue: "$21,400",
      splitAdvantage: "+ $8,560 vs Twitch"
    },
    testimonial: "Interactive community features like instant audience polling, text submissions, and voice triggers have completely gamified our live podcast. We converted 18% of live viewers into active tier sponsors!"
  },
  {
    id: "creator-4",
    name: "Synthea",
    handle: "synthea",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    category: "Art",
    viewers: 12100,
    game: "Virtual Reality Painting & Sculpting",
    isPlaying: true,
    accent: "from-amber-400 to-rose-500",
    metrics: {
      followersGrowth: "+74% MoM",
      avgViewers: "10,200 concurrent",
      monthlyRevenue: "$41,000",
      splitAdvantage: "+ $16,400 vs Twitch"
    },
    testimonial: "I can stream directly from my VR rig in 1080p60 high bitrate. Since joining MADHOUSE Elite, the discovery mechanics display my creative setups directly on the homepage of gaming fans."
  }
];

export const MOCK_STREAMS: Stream[] = [
  {
    id: "stream-1",
    title: "🔥 TOP 10 RANKED SPEEDRUNS IN CYBERPUNK 2077 🔥",
    creator: "AeroViper",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=100",
    game: "Cyberpunk 2077",
    category: "Gaming",
    viewers: 14205,
    tags: ["Speedrun", "Hardcore", "Interactive", "ENG"],
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
    isLive: true
  },
  {
    id: "stream-2",
    title: "Ambient Sunset Live House Sets 🌌 [320kbps High Fidelity]",
    creator: "DJ Nova",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    game: "Live Music DJ Set",
    category: "Music",
    viewers: 9480,
    tags: ["House", "Techno", "Vibe", "LiveLoops"],
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600",
    isLive: true
  },
  {
    id: "stream-3",
    title: "EP #104: How AI Is Reshaping Game Engines dynamically 🤯",
    creator: "Chronicle Pod",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    game: "Talk Show",
    category: "Podcasts",
    viewers: 7210,
    tags: ["Tech", "Debate", "Interactive", "Sponsors"],
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600",
    isLive: true
  },
  {
    id: "stream-4",
    title: "Challenging myself: Master Painting a futuristic landscape!",
    creator: "Synthea",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
    game: "VR Sculpting",
    category: "Art",
    viewers: 12100,
    tags: ["VR", "Art", "Cozy", "DigitalArt"],
    thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600",
    isLive: true
  },
  {
    id: "stream-5",
    title: "Grand Finals: VCT Madrid Rebroadcast & Expert Analysis",
    creator: "Omega Esports",
    avatar: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=100",
    game: "Valorant",
    category: "Esports",
    viewers: 32040,
    tags: ["Tournament", "Finals", "DropsActive", "Highlights"],
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600",
    isLive: true
  },
  {
    id: "stream-6",
    title: "Live Walkthrough: Shibuya Cybercity Tokyo Night Shift 🇯🇵",
    creator: "Toko Wanderer",
    avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=100",
    game: "IRL City Walks",
    category: "IRL",
    viewers: 5590,
    tags: ["Tokyo", "Japan", "IRL", "ChatInteractive"],
    thumbnail: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=600",
    isLive: true
  }
];

export const STREAM_CATEGORIES: StreamCategory[] = [
  {
    id: "gaming",
    name: "Gaming",
    icon: "Gamepad2",
    streamCount: "1,240 Streams",
    trendingCreators: ["AeroViper", "Zeus_Gaming", "Valkyrie"],
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=400",
    description: "Battle Royales, RPGs, speedruns and modern hardcore competitive action."
  },
  {
    id: "esports",
    name: "Esports",
    icon: "Trophy",
    streamCount: "84 Streams Live",
    trendingCreators: ["Omega Esports", "Vanguard_Arena"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400",
    description: "Pro leagues, international championships, and hyper-dynamic casting events."
  },
  {
    id: "music",
    name: "Music",
    icon: "Music",
    streamCount: "348 Streams",
    trendingCreators: ["DJ Nova", "Beats_Collective"],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400",
    description: "Live DJ house sets, production tutorials, synthesizers loops & instrumentalists."
  },
  {
    id: "podcasts",
    name: "Podcasts",
    icon: "Mic",
    streamCount: "112 Live Talks",
    trendingCreators: ["Chronicle Pod", "Think_Tank"],
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400",
    description: "Rich dialogues, tech philosophy, true-crime storytelling, and active panels."
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    icon: "Sparkles",
    streamCount: "295 Streams",
    trendingCreators: ["ChilledVibe", "Zoe_Aura"],
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400",
    description: "Fashion, fitness, daily vlogging setups, culinary workshops, and personal Q&As."
  },
  {
    id: "irl",
    name: "IRL",
    icon: "MapPin",
    streamCount: "512 Streams",
    trendingCreators: ["Toko Wanderer", "Neo_Explorer"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=400",
    description: "Strolling downtown streets worldwide, live action adventures, and traveling streams."
  },
  {
    id: "technology",
    name: "Technology",
    icon: "Cpu",
    streamCount: "184 Streams",
    trendingCreators: ["ByteSize", "Hardware_Labs"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400",
    description: "Live web development builds, retro hardware recovery, and system overclocks."
  },
  {
    id: "art",
    name: "Art",
    icon: "Palette",
    streamCount: "155 Streams",
    trendingCreators: ["Synthea", "PenPaper_Magic"],
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=400",
    description: "Live 3D asset modeling, digital watercolors, illustrations, and charcoal sketching."
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic Viewer",
    price: "$0",
    billing: "Forever Free",
    tagline: "Uncompromising high quality for live entertainment lovers.",
    features: [
      "Access all streams in full 1080p60 quality",
      "Dynamic real-time low latency chat",
      "Interactive audience polls & basic widgets",
      "Standard viewer reward tokens accumulation",
      "Multi-stream viewing up to 2 streams"
    ],
    notIncluded: [
      "Broadcasting capabilities (Creator tools)",
      "Tier 1 subscriber exclusive emotes & badges",
      "Premium zero-ad interactive viewing tier",
      "Dedicated creator support portal"
    ],
    ctaText: "Start Watching Now",
    revSplit: "N/A"
  },
  {
    name: "Creator Pro",
    price: "$29",
    billing: "per month",
    tagline: "The absolute standard for growing creators craving true independence.",
    features: [
      "90/10 subscription revenue split",
      "Dedicated 1080p60 up to 12,000kbps bitrate",
      "Full emotes design creator suite (50 slots)",
      "Automated automated twitch/kick emote sync",
      "Complete advanced dashboard insights",
      "Stream overlays and AI auto moderation",
      "Instant Stripe fast-payout approval"
    ],
    notIncluded: [
      "95/5 super partner split tier",
      "Custom brand sponsorship deals manager",
      "4K AV1 super-high fidelity streaming",
      "Custom branded merch storefront integrations"
    ],
    isPopular: true,
    ctaText: "Launch Creator Pro",
    revSplit: "90 / 10 Split"
  },
  {
    name: "Creator Elite",
    price: "$149",
    billing: "per month",
    tagline: "Full powerhouse configuration for large-scale broadcasting companies.",
    features: [
      "95/5 subscription revenue split tier",
      "Stripe Express 24h bank settlements",
      "Full 4K60 AV1 next-gen streaming capabilities",
      "Unlimited custom emote configurations",
      "Direct Brand Deals and Sponsorship Hub access",
      "Dynamic custom merch storefront design integration",
      "Priority 'MADHOUSE Partner' visual search placement",
      "24/7 Priority support hotline with dedicated manager"
    ],
    notIncluded: [],
    ctaText: "Upgrade to Elite",
    revSplit: "95 / 5 Split"
  },
  {
    name: "Enterprise Networks",
    price: "Custom",
    billing: "tailored layout",
    tagline: "Custom white-label architectures & live production distribution.",
    features: [
      "High volume concurrent viewership distribution",
      "White-labeled video streaming overlays",
      "Custom server ingest distribution configs",
      "Tailored API and webhook endpoints access",
      "Dedicated global SLA agreements",
      "Complete custom visual stream overlays and custom rules"
    ],
    notIncluded: [],
    ctaText: "Contact Platform Sales",
    revSplit: "Custom Split"
  }
];

export const PLATFORM_COMPARISON = {
  features: [
    { name: "Subscription Revenue Split", madhouse: "90% - 95% (Creator)", twitch: "50% - 70% (Tiers)", kick: "95% (Hard-locked)" },
    { name: "Global Delivery Latency", madhouse: "Under 0.8 seconds (Ultra)", twitch: "3.5 - 6.5 seconds", kick: "2.5 - 5.0 seconds" },
    { name: "Organic Stream Discovery", madhouse: "AI Interest Discovery Match", twitch: "Saturated (Top-Streamer Bias)", kick: "Limited (Manual Category Grid)" },
    { name: "Direct Twitch/Kick Sync", madhouse: "Yes (Emotes, Sub badging, Data)", twitch: "No (Closed System)", kick: "Partial (Manual sync request)" },
    { name: "Sponsorship In-App Marketplace", madhouse: "Direct Hub (Zero fees, Instant match)", twitch: "No (Must negotiate third-party)", kick: "None (Closed agencies)" },
    { name: "Intrusive Mid-Roll Ads", madhouse: "Zero (Strictly creator's hand)", twitch: "Frequent / Auto-injected", kick: "Frequent" },
    { name: "Fast Payout Frequency", madhouse: "Bi-weekly / Instant Express Pro", twitch: "Net-45 Days (Slow)", kick: "Net-30 Days" },
    { name: "Bitrate Cap Limit", madhouse: "12,000 kbps (1080p60) / 4K beta", twitch: "6,000 - 8,000 kbps (Artifacting)", kick: "8,000 kbps" }
  ]
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "How to Build a High-Converting Stream Layout in 2026",
    excerpt: "Discover the exact layout, chat placement, and interactive visual overlays that converted 40% more casual viewers into active subscribers.",
    category: "Creator Growth",
    date: "June 10, 2026",
    readTime: "5 min read",
    author: {
      name: "Marcus Vance",
      role: "Director of Stream Optimization",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
    },
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
    content: [
      "Modern streaming is no longer about just broadcasting gameplay; it is about absolute interactive engagement. Viewers stay on live channels that make them feel heard.",
      "First, keep your overlay clean. Cluttering the page with massive widgets decreases visual retention. Your camera box should occupy less than 12% of the total canvas screen, positioned with eye-contact alignment near the top center.",
      "Second, utilize MADHOUSE ultra-low latency alerts. When a viewer tips on MADHOUSE, the animation occurs instantly in 0.8 seconds. Integrate automated chat triggers that read tips back to keep user satisfaction high.",
      "Finally, implement visual progress bounds. Display subscription goals directly below your channel title rather than obstructing the central video workspace layout."
    ]
  },
  {
    id: "blog-2",
    title: "Understanding the Multiplier Effect of the MADHOUSE 90/10 Split",
    excerpt: "A deep financial breakdown of how receiving 90% instead of 50% changes your streaming budget, tax write-offs, and scaling abilities.",
    category: "Streaming Tips",
    date: "May 28, 2026",
    readTime: "8 min read",
    author: {
      name: "Elsa Sterling",
      role: "Creator Financial Strategist",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
    },
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600",
    content: [
      "When evaluating a streaming platform, many compare subscription revenue linearly. However, receiving 90% of earned income instead of 50% is a 1.8x instantaneous multiplier.",
      "With a typical 500-subscriber community, standard platforms yield approximately $1,250 a month (excluding fees). On MADHOUSE, the same community yields $2,245 a month.",
      "This extra $995 allows standard creator-partners to instantly upgrade their microphone (e.g. Shure SM7B), hire custom highlight clip editors on Fiverr, or purchase a premium stream deck.",
      "These structural upgrades accelerate organic channel growth exponentially, turning a passionate side-hustle into a highly lucrative full-time job."
    ]
  },
  {
    id: "blog-3",
    title: "The Death of Intrusive Ads: Why Interactive Sponsorships are the Future",
    excerpt: "Auto-injected mid-roll ads destroy audience retention. Read how our custom Sponsorships Hub replaces standard commercial breaks smoothly.",
    category: "Platform Updates",
    date: "April 15, 2026",
    readTime: "6 min read",
    author: {
      name: "Kyler Thorne",
      role: "VP of Product Engineering",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    },
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600",
    content: [
      "Mid-roll ads are the single leading cause of live stream viewer bounce rates. When an ad injects during a crucial in-game team fight, the user instantly closes the tab.",
      "At MADHOUSE, we engineered a completely new approach: the Direct Brand Deals Hub. Verified sponsors post campaigns looking for dynamic fits.",
      "Creators can opt-in to display non-obstructive dynamic interactive overlays (e.g., custom sponsored widgets) that do not break the high-definition video stream.",
      "Brands receive higher direct-click conversion rates, while viewers remain perfectly engaged without being subjected to standard TV commercials."
    ]
  }
];

export const CAREERS_DATA: JobPosition[] = [
  {
    id: "job-1",
    title: "Lead WebRTC Streaming Systems Engineer",
    department: "Infrastructure Engineering",
    location: "San Francisco, CA / Remote (US/EU)",
    type: "Full-Time",
    salary: "$180,000 - $240,000 + Equity",
    description: "Develop, optimize, and distribute our sub-second real-time streaming video ingestion networks across our secondary CDN infrastructure worldwide.",
    requirements: [
      "5+ years engineering WebRTC protocols, HLS, RTMP ingestion pathways, or advanced audio-video codec standards (H.264, AV1).",
      "Deep competency programming in Go, Rust, or C++ with automated memory management models.",
      "Prior workspace contributions to live interactive systems operating at scale (>100k concurrent client streams)."
    ]
  },
  {
    id: "job-2",
    title: "Principal Creator Analytics Product Designer",
    department: "Product UX/UI Team",
    location: "London, UK / Remote (Global)",
    type: "Full-Time",
    salary: "$145,000 - $190,000 + Equity",
    description: "Architect the next generation of our Creator Studio analytics dashboard to help streamers track click conversions, viewer retention maps, and subscription velocities.",
    requirements: [
      "4+ years designing data-rich web applications with extensive charts, dashboard panels, and custom analytics components.",
      "Expertise creating interactive prototypes using Figma and translating layouts into perfect React tailwind structures.",
      "Strong historical portfolio illustrating elegant mobile-optimized dashboard layouts."
    ]
  },
  {
    id: "job-3",
    title: "Senior AI Discovery Systems Architect",
    department: "Data Intelligence",
    location: "Tokyo, JP / Remote",
    type: "Full-Time",
    salary: "$160,000 - $210,000 + Equity",
    description: "Train, refine, and scale our content interest discovery algorithms, connecting newly launched creators with contextually aligned livestream audiences.",
    requirements: [
      "Expert understanding of recommendation neural networks, collaborative filtering, or vector embedding matches.",
      "Experience optimizing large-scale live database queries running on Firestore or Spanner systems.",
      "Strong background coding in Python or Rust with dynamic machine learning frameworks."
    ]
  }
];
