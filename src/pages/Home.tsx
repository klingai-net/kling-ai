import { useEffect, useRef } from 'react';
import {
  Sparkles,
  Video,
  ChevronDown,
  Star,
  Play,
  ArrowRight,
  Upload,
  Edit3,
  Share2,
  BarChart3,
  Heart,
} from 'lucide-react';

export default function Home({ onNavigate }: { onNavigate?: (page: string) => void }) {
  

  const projectBgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = projectBgRef.current;
    if (!el) return;

    const onScroll = () => {
      const offset = window.scrollY * 0.18; // subtle movement
      el.style.transform = `translateY(${offset}px)`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const testimonials = [
    {
      name: 'Melissa J.',
      role: 'Content Strategist',
      content:
        'Kling AI cut my editing time by nearly 70%. The automated enhancements look studio-grade, and the distribution tools helped me triple my engagement across platforms.',
      avatar: '/pic/14.svg',
    },
    {
      name: 'Kaveen R.',
      role: 'Video Producer',
      content:
        'The AI editing engine is unbelievably precise. From captions to color correction, everything feels premium and effortless—like having a full production team in one dashboard.',
      avatar: '/pic/13.svg',
    },
    {
      name: 'Alisha Fernando',
      role: 'Digital Creator',
      content:
        'I’ve never used a tool this intuitive. Upload, refine, publish—Kling AI handles the heavy work while I focus on creating. My workflow has never been smoother.',
      avatar: '/pic/11.svg',
    },
  ];

  // screenshots array removed (was unused)

  const howItWorksSteps = [
    {
      icon: Upload,
      title: 'Upload Your Content',
      description: 'Add raw footage or a script—Kling AI instantly analyzes your creative intent.',
      color: 'from-[#BA64D0] to-[#5A2879]',
    },
    {
      icon: Edit3,
      title: 'AI Edits & Enhances',
      description: 'Automatic cutting, color grading, audio balancing, captions & content upgrades in seconds.',
      color: 'from-[#58EEFA] to-[#BA64D0]',
    },
    {
      icon: Share2,
      title: 'Customize & Refine',
      description: 'Make quick adjustments with sleek, intuitive controls—or let AI finalize the video.',
      color: 'from-[#5A2879] to-[#58EEFA]',
    },
    {
      icon: BarChart3,
      title: 'Publish & Track',
      description: 'Distribute across all social platforms and monitor real-time performance with intelligent analytics.',
      color: 'from-[#BA64D0] to-[#58EEFA]',
    },
  ];

  // Removed auto-advancing step/screenshot state (was unused)

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Custom Fonts and Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600;700&family=Space+Grotesk:wght@300;400;600;700&family=JetBrains+Mono:wght@400;600;800&display=swap');

        .font-orbitron { font-family: 'Orbitron', monospace; }
        .font-rajdhani { font-family: 'Rajdhani', sans-serif; }
        .font-space { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-delay {
          0% { transform: translate(0); }
          20% { transform: translate(1px, 1px); }
          40% { transform: translate(1px, -1px); }
          60% { transform: translate(-1px, -1px); }
          80% { transform: translate(-1px, 1px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-delay-2 {
          0% { transform: translate(0); }
          20% { transform: translate(-1px, -1px); }
          40% { transform: translate(-1px, 1px); }
          60% { transform: translate(1px, 1px); }
          80% { transform: translate(1px, -1px); }
          100% { transform: translate(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes scroll {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delay {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delay-2 {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(100px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes highlight {
          0% { box-shadow: 0 0 0 rgba(186, 100, 208, 0); }
          50% { box-shadow: 0 0 30px rgba(186, 100, 208, 0.5); }
          100% { box-shadow: 0 0 0 rgba(186, 100, 208, 0); }
        }
        @keyframes pulse-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes wave {
          0% { transform: translateX(0); }
          50% { transform: translateX(10px); }
          100% { transform: translateX(0); }
        }
        @keyframes shift {
          from { background-position: 0 0; }
          to { background-position: 60px 30px; }
        }
        @keyframes morph {
          0%, 100% { border-radius: 50%; }
          25% { border-radius: 25% 75% 50% 50%; }
          50% { border-radius: 75% 25% 50% 50%; }
          75% { border-radius: 50% 50% 25% 75%; }
        }
        @keyframes zigzag {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) translateY(-5px); }
          50% { transform: translateX(5px) translateY(-10px); }
          75% { transform: translateX(-5px) translateY(-5px); }
        }
        @keyframes rotate3d {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          25% { transform: rotateX(90deg) rotateY(0deg); }
          50% { transform: rotateX(90deg) rotateY(90deg); }
          75% { transform: rotateX(0deg) rotateY(90deg); }
          100% { transform: rotateX(0deg) rotateY(0deg); }
        }
        .animate-glitch { animation: glitch 2s infinite; }
        .animate-glitch-delay { animation: glitch-delay 2s infinite 0.5s; }
        .animate-glitch-delay-2 { animation: glitch-delay-2 2s infinite 1s; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-bob { animation: bob 4s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2s infinite; }
        .animate-scroll { animation: scroll 2s infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-fade-in-delay { animation: fade-in-delay 1s ease-out 0.5s forwards; }
        .animate-fade-in-delay-2 { animation: fade-in-delay-2 1s ease-out 1s forwards; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; }
        .animate-highlight { animation: highlight 2s infinite; }
        .animate-pulse-subtle { animation: pulse-subtle 2s infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 2s infinite; }
        .animate-wave { animation: wave 3s ease-in-out infinite; }
        .animate-shift { animation: shift 20s linear infinite; }
        .animate-morph { animation: morph 8s ease-in-out infinite; }
        .animate-zigzag { animation: zigzag 4s ease-in-out infinite; }
        .animate-rotate3d { animation: rotate3d 6s ease-in-out infinite; }
        .parallax { transform: translateZ(0); will-change: transform; }
        .glow { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
        .glow-cyan { box-shadow: 0 0 20px rgba(88, 238, 250, 0.5); }
        .gradient-text { background: linear-gradient(135deg, #BA64D0, #58EEFA, #5A2879); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        /* Ensure headings' descenders are not clipped across sections */
        section h1, section h2, section h3 {
          overflow: visible !important;
          line-height: 1.25 !important;
          padding-bottom: 0.25rem !important;
        }
        /* Slightly tighter on very small screens to avoid large wrapping */
        @media (max-width: 640px) {
          section h1, section h2, section h3 { line-height: 1.12 !important; padding-bottom: 0.125rem !important; }
        }
      `}</style>

      {/* Hero Section - Modern & Clean */}
      <section className="relative min-h-screen flex items-center justify-center overflow-visible bg-black pt-20">
        <div className="absolute inset-0 bg-[url('/pic/home1.svg')] bg-cover bg-center opacity-30 pointer-events-none"></div>
        <div className="w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen px-4 sm:px-6 lg:px-12">
            {/* Left Side - Hero Content */}
            <div className="text-left max-w-2xl w-full overflow-visible">
              {/* Pre-headline with unique styling */}
              <div className="mb-8 inline-block mt-12 w-auto overflow-visible">
                <div className="relative overflow-visible">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full blur-xl opacity-40"></div>
                  <span className="relative z-10 text-xs sm:text-sm font-bold text-[#58EEFA] uppercase tracking-[2px] sm:tracking-[3px] px-3 sm:px-6 py-2 sm:py-3 bg-[#5A2879]/30 backdrop-blur-md rounded-full border border-[#BA64D0]/40 inline-block hover:border-[#58EEFA]/60 hover:shadow-[0_0_30px_rgba(88,238,250,0.4)] transition-all duration-300 whitespace-nowrap">
                    ✨ AI-Powered Video Creation
                  </span>
                </div>
              </div>

              {/* Main Heading with Enhanced Animation */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-12 leading-[1.25] tracking-tight overflow-visible">
                <span className="block text-white drop-shadow-lg">Create Magnetic</span>
                <span className="block bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] bg-clip-text text-transparent bg-[length:200%_100%] drop-shadow-lg overflow-visible" style={{ lineHeight: 1.25 }}>
                   Trend-Ready Visuals
                </span>
                <span className="block text-white drop-shadow-lg"> with AI</span>
              </h1>

              {/* Decorative divider */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-1 w-16 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full"></div>
                <div className="w-2 h-2 bg-[#58EEFA] rounded-full"></div>
              </div>

              {/* Subheading */}
              <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light">
                Turn your ideas into social ready videos in minutes, not hours. Just drop your clips in, and let advanced Kling AI craft sharp, cinematic, algorithm-ready videos and publish that actually performs.
              </p>

              {/* CTA Buttons with Enhanced Styling */}
              <div className="flex flex-col sm:flex-row gap-5 mb-16">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-[#BA64D0] via-[#5A2879] to-[#BA64D0] text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-[0_0_50px_rgba(186,100,208,0.8)] transition-all duration-500 hover:scale-110 flex items-center justify-center gap-2 overflow-hidden glow" onClick={() => window.open('https://app.kling-ai.net/signin', '_blank', 'noopener,noreferrer')}>
                  <span className="relative z-10 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 group-hover:animate-spin" />
                    Create in Minutes
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-full group-hover:translate-x-0"></div>
                </button>
                <button className="group px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-[#58EEFA]/50 text-white rounded-xl font-bold text-lg hover:bg-[#58EEFA]/10 hover:border-[#58EEFA] hover:shadow-[0_0_40px_rgba(88,238,250,0.6)] transition-all duration-500 hover:scale-105 flex items-center justify-center gap-2 glow-cyan" onClick={() => document.getElementById('kling-ai-advantage')?.scrollIntoView({ behavior: 'smooth' })}>
                  <Play className="w-5 h-5 group-hover:scale-125 transition-transform" />
                  Preview AI Magic 
                </button>
              </div>

              {/* Stats Row with Enhanced Design */}
              <div className="grid grid-cols-3 gap-6 max-w-xl">
                <div className="group bg-gradient-to-br from-[#BA64D0]/10 to-transparent backdrop-blur-sm rounded-xl p-4 border border-[#BA64D0]/30 hover:border-[#BA64D0]/60 hover:bg-[#BA64D0]/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(186,100,208,0.3)]">
                  <div className="text-3xl font-black text-[#BA64D0]">10x</div>
                  <p className="text-sm text-gray-400 mt-2 group-hover:text-gray-300">Quick Turnaround</p>
                </div>
                <div className="group bg-gradient-to-br from-[#58EEFA]/10 to-transparent backdrop-blur-sm rounded-xl p-4 border border-[#58EEFA]/30 hover:border-[#58EEFA]/60 hover:bg-[#58EEFA]/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(88,238,250,0.3)]">
                  <div className="text-3xl font-black text-[#58EEFA]">AI Precision</div>
                  <p className="text-sm text-gray-400 mt-2 group-hover:text-gray-300">Sharper Cuts. Smarter Results.</p>
                </div>
                <div className="group bg-gradient-to-br from-[#BA64D0]/10 to-transparent backdrop-blur-sm rounded-xl p-4 border border-[#BA64D0]/30 hover:border-[#BA64D0]/60 hover:bg-[#BA64D0]/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(186,100,208,0.3)]">
                  <div className="text-3xl font-black text-[#BA64D0]">Viral Mode</div>
                  <p className="text-sm text-gray-400 mt-2 group-hover:text-gray-300">
Content Built to Take Off
</p>
                </div>
              </div>
            </div>

            {/* Right Side - Enhanced Image Placeholder */}
            <div className="flex items-center justify-center relative h-[300px] sm:h-[400px] lg:h-[600px]">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Render only the hero SVG full-size. Place `public/1.svg` in project/public/ */}
                <div className="w-full h-full overflow-hidden">
                  <img
                    src="/pic/home.svg"
                    alt="Hero Graphic"
                    className="w-full h-full object-contain block"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
          <div className="w-8 h-12 border-2 border-gradient-to-b from-[#BA64D0] to-[#58EEFA] rounded-full flex justify-center pt-2 shadow-lg">
            <div className="w-1.5 h-2 bg-gradient-to-b from-[#BA64D0] to-[#58EEFA] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Kling-AI Section */}
      <section className="py-32 bg-gradient-to-br from-[#0a0015] via-[#1a0b2e] to-black text-white relative overflow-hidden parallax">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-24 animate-slide-up">
            <div className="inline-block mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] blur-3xl opacity-30 animate-pulse"></div>
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4 relative animate-shimmer">
                Why Choose Kling-AI
              </h2>
            </div>
            <p className="text-2xl md:text-3xl text-gray-300 max-w-5xl mx-auto leading-relaxed mb-8">
              Experience the future of AI-powered video creation with cutting-edge technology and unmatched innovation.
            </p>
            
            {/* Animated separator */}
            <div className="flex justify-center items-center gap-3 mt-12">
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-[#BA64D0] to-[#BA64D0] rounded-full animate-pulse"></div>
              <div className="relative">
                <div className="w-3 h-3 bg-[#58EEFA] rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-[#58EEFA] rounded-full"></div>
              </div>
              <div className="w-32 h-0.5 bg-gradient-to-l from-transparent via-[#BA64D0] to-[#BA64D0] rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Card 1: Precision Performance (already updated) */}
            <div
              className="group relative bg-gradient-to-br from-white/5 via-[#BA64D0]/5 to-transparent backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_8px_32px_rgba(186,100,208,0.2)] border border-white/10 hover:shadow-[0_20px_60px_rgba(186,100,208,0.4)] hover:-translate-y-8 hover:rotate-2 transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '0ms', transform: 'perspective(1000px)' }}
            >
              {/* 3D Floating Background Elements */}
              <div className="absolute inset-0 opacity-60">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-[#BA64D0]/40 to-transparent rounded-full blur-2xl animate-float"></div>
                <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-tl from-[#58EEFA]/40 to-transparent rounded-full blur-2xl animate-bob"></div>
                <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-[#BA64D0]/20 rounded-full blur-xl animate-pulse"></div>
              </div>

              {/* Animated Border Glow */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-[#BA64D0]/0 via-[#BA64D0]/50 to-[#BA64D0]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>

              <div className="relative z-10">
                {/* Icon Container (image 1) */}
                <div className="mb-8 relative">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 rounded-3xl blur-xl opacity-40 bg-gradient-to-br from-[#BA64D0] to-[#58EEFA]"></div>
                    <div className="relative w-full h-full rounded-3xl flex items-center justify-center overflow-hidden">
                      <img loading="lazy" src="/pic/1.svg" alt="Proprietary AI Engine" className="w-16 h-16" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-3xl font-bold text-white mb-4 text-center">
                  Precision Performance
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  Built with ultra-fast architecture that delivers seamless speed, zero lag, and flawless user flow—every interaction feels premium.
                </p>

                {/* Animated Stats */}
                <div className="flex justify-center gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#BA64D0] animate-pulse">99.9%</div>
                    <div className="text-sm text-gray-400">Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#58EEFA] animate-pulse">10M+</div>
                    <div className="text-sm text-gray-400">Videos</div>
                  </div>
                </div>

                {/* Dynamic Progress Indicator */}
                <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] bg-[length:200%_100%] animate-shift"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave"></div>
                </div>
              </div>
            </div>

            {/* Card 2: Adaptive Intelligence */}
            <div
              className="group relative bg-gradient-to-br from-[#58EEFA]/10 via-black/90 to-[#BA64D0]/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_50px_rgba(88,238,250,0.2)] border-2 border-[#58EEFA]/30 hover:border-[#58EEFA] hover:shadow-[0_0_80px_rgba(88,238,250,0.5)] hover:-translate-y-8 hover:rotate-[-2deg] transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '200ms' }}
            >
              {/* Animated Cyberpunk Grid */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(88,238,250,0.1)_1px,transparent_1px),linear-gradient(rgba(88,238,250,0.1)_1px,transparent_1px)] bg-[size:30px_30px] animate-shift"></div>
                {/* Scanning Line Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#58EEFA]/20 to-transparent h-32 animate-scan" style={{ animationDuration: '3s' }}></div>
              </div>

              {/* Corner Brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#58EEFA] animate-pulse"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#58EEFA] animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#58EEFA] animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#58EEFA] animate-pulse" style={{ animationDelay: '1.5s' }}></div>

              <div className="relative z-10">
                {/* Holographic Icon */}
                <div className="mb-8">
                  <div className="relative w-28 h-28 mx-auto">
                    {/* Multiple Glowing Rings */}
                    <div className="absolute inset-0 border-4 border-[#58EEFA]/30 rounded-full animate-ping"></div>
                    <div className="absolute inset-0 border-2 border-[#BA64D0]/40 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-2 border-2 border-[#58EEFA]/50 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '10s' }}></div>
                    
                      {/* Center Icon (image 2) */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(88,238,250,0.6)] group-hover:scale-110 transition-all duration-500">
                        <img loading="lazy" src="/pic/2.svg" alt="Creator-First" className="w-14 h-14" />
                      </div>

                    {/* Orbiting Data Points */}
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-2 h-2"
                        style={{
                          transform: `rotate(${i * 60}deg) translateY(-60px)`,
                        }}
                      >
                        <div className="w-2 h-2 bg-[#58EEFA] rounded-full animate-twinkle shadow-[0_0_10px_rgba(88,238,250,0.8)]" style={{ animationDelay: `${i * 0.2}s` }}></div>
                      </div>
                    ))}
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-white mb-4 text-center">
                  Adaptive Intelligence
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  Your users get tailor-made experiences powered by advanced machine learning—refining content, and engagement in real time.
                </p>

                {/* Metrics Display */}
                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                  <div>
                    <div className="text-xl font-bold text-[#58EEFA]">5★</div>
                    <div className="text-sm text-gray-400">Rating</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#BA64D0]">24/7</div>
                    <div className="text-xs text-gray-400">Support</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#58EEFA]">1M+</div>
                    <div className="text-xs text-gray-400">Users</div>
                  </div>
                </div>

                {/* Animated Energy Bar */}
                <div className="relative h-3 bg-black/50 rounded-full overflow-hidden border border-[#58EEFA]/30">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA] via-[#BA64D0] to-[#58EEFA] bg-[length:200%_100%] animate-shift"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Card 3: Secure Framework */}
            <div
              className="group relative bg-gradient-to-br from-[#BA64D0]/5 via-black/90 to-[#5A2879]/5 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_0_40px_rgba(186,100,208,0.3)] border border-[#BA64D0]/40 hover:shadow-[0_0_100px_rgba(186,100,208,0.6)] hover:-translate-y-8 hover:scale-105 transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '400ms' }}
            >
              {/* Liquid Metal Background */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BA64D0]/20 to-[#58EEFA]/20 animate-morph"></div>
                <div className="absolute inset-0 opacity-40">
                  {/* Metallic Blobs */}
                  <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-[#BA64D0]/60 to-transparent rounded-full blur-3xl animate-blob"></div>
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-[#5A2879]/60 to-transparent rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
                  <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-[#58EEFA]/40 to-transparent rounded-full blur-2xl animate-blob" style={{ animationDelay: '4s' }}></div>
                </div>
                {/* Liquid Waves */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 50 Q25 30 50 50 T100 50 V100 H0 Z" fill="url(#liquidGradient)" className="animate-wave">
                    <animate attributeName="d" dur="5s" repeatCount="indefinite" values="M0 50 Q25 30 50 50 T100 50 V100 H0 Z;M0 50 Q25 70 50 50 T100 50 V100 H0 Z;M0 50 Q25 30 50 50 T100 50 V100 H0 Z" />
                  </path>
                  <defs>
                    <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#BA64D0" />
                      <stop offset="100%" stopColor="#5A2879" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="relative z-10">
                {/* Speed Icon (image 3) */}
                <div className="mb-8">
                  <div className="relative w-28 h-28 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#BA64D0] to-[#58EEFA] opacity-30"></div>
                    <div className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden">
                      <img loading="lazy" src="/pic/3.svg" alt="Lightning Fast" className="w-14 h-14" />
                    </div>
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-center mb-4">Secure Framework</h3>

                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  Enterprise-grade security with encrypted layers designed to protect high-value data and ensure complete digital trust.
                </p>

                {/* Speed Metrics */}
                <div className="flex justify-around mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#BA64D0] animate-pulse">10x</div>
                    <div className="text-xs text-gray-400">Faster</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#58EEFA] animate-pulse">60s</div>
                    <div className="text-xs text-gray-400">Avg Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#BA64D0] animate-pulse">99%</div>
                    <div className="text-xs text-gray-400">Uptime</div>
                  </div>
                </div>

                {/* Liquid Progress Bar */}
                <div className="relative h-3 bg-black/50 rounded-full overflow-hidden border border-[#BA64D0]/30">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] via-[#5A2879] to-[#BA64D0] bg-[length:200%_100%] animate-shift"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-wave"></div>
                </div>
              </div>
            </div>

            {/* Card 4: Refined Experience */}
            <div
              className="group relative bg-gradient-to-br from-[#5A2879]/10 via-black/95 to-[#58EEFA]/10 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_0_60px_rgba(90,40,121,0.4)] border border-[#5A2879]/50 hover:shadow-[0_0_120px_rgba(90,40,121,0.7)] hover:-translate-y-8 hover:rotate-1 transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '600ms' }}
            >
              {/* Cosmic Background */}
              <div className="absolute inset-0">
                {/* Starfield */}
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-0.5 h-0.5 bg-white rounded-full animate-twinkle"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      opacity: 0.3 + Math.random() * 0.7,
                    }}
                  />
                ))}
                
                {/* Portal Vortex */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-[#5A2879]/30 animate-ping"
                      style={{
                        width: `${100 + i * 40}px`,
                        height: `${100 + i * 40}px`,
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: '3s',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                {/* Heart Icon (image 4) */}
                <div className="mb-8">
                  <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#5A2879] to-[#58EEFA] opacity-30"></div>
                    <div className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden">
                      <img loading="lazy" src="/pic/4.svg" alt="Trusted by Millions" className="w-16 h-16" />
                    </div>
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-center mb-4 text-white">Refined Experience</h3>

                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  Minimalist, elegant, and purposefully crafted—every pixel reflects sophistication and luxury design principles.
                </p>

                {/* Community Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#BA64D0] animate-pulse">2.5M+</div>
                    <div className="text-sm text-gray-400">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#58EEFA] animate-pulse">98%</div>
                    <div className="text-sm text-gray-400">Satisfaction</div>
                  </div>
                </div>

                {/* Cosmic Energy Bar */}
                <div className="relative h-3 bg-black/60 rounded-full overflow-hidden border border-[#5A2879]/40">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#5A2879] via-[#BA64D0] to-[#58EEFA] bg-[length:200%_100%] animate-shift"></div>
                  <div className="absolute inset-0">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="absolute top-0 left-0 w-1 h-full bg-white/60 animate-wave" style={{ left: `${i * 25}%`, animationDelay: `${i * 0.2}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5: Scalable Power */}
            <div
              className="group relative bg-gradient-to-br from-[#58EEFA]/5 via-black/90 to-[#BA64D0]/5 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_0_50px_rgba(88,238,250,0.3)] border-2 border-[#58EEFA]/40 hover:border-[#BA64D0]/60 hover:shadow-[0_0_100px_rgba(186,100,208,0.5)] hover:-translate-y-8 hover:rotate-[-1deg] transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '800ms' }}
            >
              {/* Diamond Matrix Background */}
              <div className="absolute inset-0">
                {/* Rotating Diamond Grid */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <defs>
                      <pattern id="diamondGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M10 0 L20 10 L10 20 L0 10 Z" stroke="#58EEFA" strokeWidth="0.5" fill="none" opacity="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#diamondGrid)" className="animate-shift" />
                  </svg>
                </div>
                
                {/* Light Refraction Beams */}
                <div className="absolute inset-0">
                  {[0, 60, 120, 180, 240, 300].map((rotation, i) => (
                    <div
                      key={i}
                      className="absolute top-1/2 left-1/2 w-1 h-32 bg-gradient-to-t from-transparent via-[#58EEFA]/30 to-transparent animate-spin-slow"
                      style={{
                        transform: `rotate(${rotation}deg) translateY(-50%)`,
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: '20s',
                      }}
                    />
                  ))}
                </div>
                
                {/* Prismatic Layers */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#58EEFA]/10 via-transparent to-[#BA64D0]/10 transform rotate-45 animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-tl from-[#BA64D0]/10 via-transparent to-[#58EEFA]/10 transform -rotate-45 animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>

              <div className="relative z-10">
                {/* Diamond Code Icon (image 5) */}
                <div className="mb-8">
                  <div className="relative w-28 h-28 mx-auto">
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#58EEFA] via-[#BA64D0] to-[#58EEFA] opacity-20"></div>
                    <div className="relative w-full h-full rounded-lg flex items-center justify-center overflow-hidden">
                      <img loading="lazy" src="/pic/5.svg" alt="API Integration" className="w-14 h-14" />
                    </div>
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-center mb-4">Scalable Power</h3>

                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  From 100 users to 1 million, your platform expands effortlessly—without sacrificing quality or performance.
                </p>

                {/* Prismatic Progress */}
                <div className="relative h-3 bg-black/60 rounded-full overflow-hidden border border-[#58EEFA]/30">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA] via-[#BA64D0] to-[#58EEFA] bg-[length:200%_100%] animate-shift"></div>
                  <div className="absolute inset-0 flex items-center justify-around">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-px h-full bg-white/40 animate-wave" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 6: Future Ready */}
            <div
              className="group relative bg-gradient-to-br from-[#BA64D0]/5 via-black/95 to-[#58EEFA]/5 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_0_70px_rgba(186,100,208,0.4)] border-2 border-[#BA64D0]/50 hover:border-[#58EEFA]/60 hover:shadow-[0_0_120px_rgba(88,238,250,0.6)] hover:-translate-y-8 hover:rotate-2 transition-all duration-700 animate-slide-up overflow-hidden min-h-[500px]"
              style={{ animationDelay: '1000ms' }}
            >
              {/* Infinite Spectrum Background */}
              <div className="absolute inset-0">
                {/* Rainbow Spectrum Waves */}
                <div className="absolute inset-0 opacity-30">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] opacity-20 animate-wave"
                      style={{
                        clipPath: `inset(${i * 20}% 0 ${80 - i * 20}% 0)`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
                
                {/* Radial Quantum Circles */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="absolute border border-[#BA64D0]/20 rounded-full animate-pulse"
                      style={{
                        width: `${80 + i * 50}px`,
                        height: `${80 + i * 50}px`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
                
                {/* Floating Spectrum Particles */}
                {[...Array(15)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full animate-float"
                    style={{
                      background: `hsl(${(i * 360) / 15}, 70%, 60%)`,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.2}s`,
                      animationDuration: `${3 + Math.random() * 3}s`,
                      boxShadow: `0 0 10px hsl(${(i * 360) / 15}, 70%, 60%)`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                {/* Aperture Icon (image 6) */}
                <div className="mb-8">
                  <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] opacity-20"></div>
                    <div className="relative w-full h-full rounded-full flex items-center justify-center overflow-hidden">
                      <img loading="lazy" src="/pic/6.svg" alt="Endless Possibilities" className="w-16 h-16" />
                    </div>
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-center mb-4">Future Ready</h3>

                <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                  Built on next-gen technologies that keep your brand ahead of trends rather than following them.
                </p>

                {/* Content Type Badges */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {['Short-form', 'Long-form', 'Social', 'Cinema'].map((type, i) => (
                    <div
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: `linear-gradient(135deg, hsl(${(i * 90)}, 70%, 30%), hsl(${(i * 90) + 45}, 70%, 40%))`,
                        borderColor: `hsl(${(i * 90)}, 70%, 50%)`,
                        color: 'white',
                      }}
                    >
                      {type}
                    </div>
                  ))}
                </div>

                {/* Spectrum Progress Bar */}
                <div className="relative h-3 bg-black/60 rounded-full overflow-hidden border border-[#BA64D0]/40">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] via-[#BA64D0] via-[#58EEFA] to-[#BA64D0] bg-[length:300%_100%] animate-shift"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview Section */}
      <section id="kling-ai-advantage" className="py-32 bg-gradient-to-br from-black via-[#5A2879]/10 to-black relative overflow-hidden parallax">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 opacity-10">
          {/* Subtle photographic background to add depth (parallax via JS) */}
          <div
            ref={projectBgRef}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=2000&q=60')] bg-cover bg-center mix-blend-overlay"
            style={{ opacity: 0.12, transform: 'translateY(0px)', transition: 'transform 0.1s linear' }}
          />
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#BA64D0_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#58EEFA_0%,transparent_50%)]"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#BA64D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          {/* Floating Orbs with Enhanced Animation */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-6 h-6 bg-gradient-to-r from-[#BA64D0]/40 to-[#58EEFA]/40 rounded-full animate-float blur-sm"
              style={{
                right: `${i * 8}%`,
                bottom: `${i * 7}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${6 + Math.random() * 4}s`
              }}
            />
          ))}
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg fill%3D%22none%22 fill-rule%3D%22evenodd%22%3E%3Cg fill%3D%22%23BA64D0%22 fill-opacity%3D%220.4%22%3E%3Ccircle cx%3D%2230%22 cy%3D%2230%22 r%3D%221.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] animate-shift"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 animate-slide-up">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full flex items-center justify-center animate-pulse glow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold gradient-text animate-shimmer">
                Kling-AI Advantage
              </h2>
            </div>
            <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Kling-AI.net is a premium AI-powered platform built for creators and brands that demand precision, speed, and intelligent automation. From production to publishing, every step is optimized for next-level performance.
            </p>
            <div className="flex justify-center gap-2 mt-8">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#BA64D0] to-transparent rounded-full animate-pulse"></div>
              <div className="w-4 h-1 bg-[#58EEFA] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#BA64D0] to-transparent rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Enhanced Visual/Image Section */}
            <div className="relative animate-slide-up" style={{ animationDelay: '900ms' }}>
              <div className="relative group">
                {/* Main Visual Container */}
                <div className="bg-gradient-to-br from-[#BA64D0]/30 via-[#5A2879]/20 to-[#58EEFA]/30 rounded-3xl p-12 backdrop-blur-xl border border-[#BA64D0]/40 shadow-2xl hover:shadow-[0_0_80px_rgba(186,100,208,0.6)] transition-all duration-1000 hover:scale-110 glow-cyan overflow-hidden">
                  {/* Image Placeholder - Replace with actual image */}
                  <div className="relative w-full h-80 bg-gradient-to-br from-[#BA64D0]/20 to-[#58EEFA]/20 rounded-2xl overflow-hidden mb-8 group-hover:shadow-[0_0_40px_rgba(88,238,250,0.5)] transition-all duration-700">
                    {/* Replace the stock photo with project/public/7.svg */}
                    <img
                      src="/pic/7.svg"
                      alt="Next-Gen AI Platform"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 mx-auto"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-transparent"></div>
                    {/* Floating Elements Over Image */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-[#58EEFA]/80 rounded-full animate-bounce flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-black" />
                    </div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 bg-[#BA64D0]/80 rounded-full animate-pulse flex items-center justify-center">
                      <Play className="w-3 h-3 text-white" />
                    </div>
                    {/* Unique Wave Effect */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Cpath d=%27M0 50 Q25 0 50 50 T100 50 V100 H0 Z%27 fill=%27%2358EEFA%27 opacity=%270.3%27/%3E%3C/svg%3E')] animate-wave"></div>
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="text-4xl font-bold text-white mb-4 group-hover:text-[#58EEFA] transition-colors duration-500">
                      Next-Gen AI Platform
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      Enterprise-grade interactivity for high-end tech solutions with advanced AI capabilities.
                    </p>

                    {/* Enhanced Interactive Elements */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="flex gap-2">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="w-3 h-3 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-pulse"
                            style={{ animationDelay: `${i * 0.3}s` }}
                          ></div>
                        ))}
                      </div>
                      <div className="text-sm text-gray-400 animate-pulse">Live Demo</div>
                    </div>

                    {/* Orbiting Rings with Enhanced Animation */}
                    <div className="relative flex items-center justify-center">
                      <div className="relative">
                        <div className="w-20 h-20 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full flex items-center justify-center shadow-2xl animate-pulse glow">
                          <Video className="w-10 h-10 text-white" />
                        </div>
                        {/* Multiple Orbiting Rings */}
                        <div className="absolute inset-0 w-28 h-28 border-2 border-[#BA64D0]/40 rounded-full animate-spin-slow"></div>
                        <div className="absolute inset-0 w-36 h-36 border-2 border-[#58EEFA]/40 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }}></div>
                        <div className="absolute inset-0 w-44 h-44 border-2 border-[#BA64D0]/20 rounded-full animate-spin-slow" style={{ animationDuration: '35s' }}></div>
                        {/* Unique Floating Dots */}
                        <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#58EEFA] rounded-full animate-float"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#BA64D0] rounded-full animate-bob"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#BA64D0] rounded-full animate-float opacity-60 blur-sm"></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-[#58EEFA] rounded-full animate-bob opacity-40 blur-sm"></div>
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-[#BA64D0]/60 rounded-full animate-twinkle"></div>
                <div className="absolute bottom-1/4 -right-8 w-6 h-6 bg-[#58EEFA]/60 rounded-full animate-pulse"></div>
                {/* Unique Morphing Shape */}
                <div className="absolute top-1/4 right-1/4 w-10 h-10 bg-[#BA64D0]/30 rounded-full animate-morph"></div>
              </div>
            </div>

            {/* Right Side - Enhanced Feature Cards */}
            <div className="space-y-8">
              {[
                {
                  icon: '/pic/8.svg',
                  title: 'Creator Acceleration',
                  desc: 'Transform raw footage into polished content faster than ever, with automation built to amplify productivity.',
                  color: 'from-[#BA64D0] to-[#5A2879]',
                  delay: '0ms',
                  miniLeft: 'Progress: 95%',
                  miniRight: 'AI Optimized'
                },
                {
                  icon: '/pic/9.svg',
                  title: 'Ultra-Modern Infrastructure',
                  desc: 'A high-performance AI foundation engineered for flawless speed, strong security, and limitless scaling.',
                  color: 'from-[#58EEFA] to-[#BA64D0]',
                  delay: '300ms',
                  miniLeft: 'Progress: 95%',
                  miniRight: 'AI Optimized'
                },
                {
                  icon: '/pic/10.svg',
                  title: 'Hyper-Responsive Processing',
                  desc: 'Lightning-fast task completion powered by intelligent load distribution and next-gen model optimization.',
                  color: 'from-[#5A2879] to-[#58EEFA]',
                  delay: '600ms',
                  miniLeft: 'Avg Time: 6-7d',
                  miniRight: 'Agile Delivery'
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-br from-black/60 to-[#5A2879]/20 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-[#BA64D0]/30 hover:shadow-[0_0_60px_rgba(186,100,208,0.4)] hover:-translate-y-6 hover:scale-105 transition-all duration-700 animate-slide-up glow"
                  style={{ animationDelay: item.delay }}
                >
                  <div className="flex items-start gap-6 mb-4">
                    <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 group-hover:rotate-180 group-hover:scale-125 transition-all duration-700 shadow-2xl glow`}>
                      <img loading="lazy" src={item.icon} alt={item.title} className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-white group-hover:text-[#BA64D0] transition-colors duration-500 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-300 text-lg leading-relaxed group-hover:text-gray-200 transition-colors">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  {/* Animated Progress Bar */}
                  <div className="w-full h-1 bg-[#BA64D0]/20 rounded-full overflow-hidden mt-6">
                    <div className="h-full bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-progress group-hover:w-full transition-all duration-1000 w-0"></div>
                  </div>
                  {/* Unique Mini Stats */}
                  <div className="flex justify-between mt-4 text-sm text-gray-400">
                    <span>{item.miniLeft}</span>
                    <span>{item.miniRight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-[#5A2879] via-black to-[#2a0f3a] text-white relative overflow-hidden parallax">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#BA64D0] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#58EEFA] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg fill%3D%22none%22 fill-rule%3D%22evenodd%22%3E%3Cg fill%3D%22%23BA64D0%22 fill-opacity%3D%220.1%22%3E%3Ccircle cx%3D%2230%22 cy%3D%2230%22 r%3D%222%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] animate-shift"></div>
          {/* Enhanced Floating Orbs */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-float glow"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
              How Kling AI Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              An optimized, performance-driven system designed to accelerate production and elevate your brand’s digital presence.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Unique Timeline Layout */}
            <div className="space-y-12">
              {howItWorksSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={`group relative flex items-center gap-8 ${
                    idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } animate-slide-up`}
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  {/* Step Content */}
                  <div className={`flex-1 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className={`group bg-gradient-to-br opacity-100 group-hover:opacity-100 transition-opacity rounded-3xl glow ${step.color} p-8`}>
                      <h3 className="text-2xl font-bold mb-2 text-black">{step.title}</h3>
                      <p className="text-black text-base">{step.description}</p>
                    </div>
                  </div>

                  {/* Central Icon and Connector */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center group-hover:scale-125 transition-all duration-500 shadow-xl glow animate-bounce-subtle`}>
                      <step.icon className="w-10 h-10 text-white group-hover:animate-spin-slow" />
                    </div>
                    {/* Connecting Line */}
                    {idx < howItWorksSteps.length - 1 && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-[#BA64D0] to-[#58EEFA] animate-pulse"></div>
                    )}
                  </div>

                  {/* Placeholder for Alternating Layout */}
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>

            {/* Enhanced Background Elements for Timeline */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#BA64D0]/10 rounded-full blur-xl animate-float"></div>
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-[#58EEFA]/10 rounded-full blur-xl animate-bob"></div>
              {/* Unique Zigzag Path */}
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 600">
                <path
                  d="M200 0 Q150 100 200 200 Q250 300 200 400 Q150 500 200 600"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  className="animate-pulse"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#BA64D0" />
                    <stop offset="100%" stopColor="#58EEFA" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gradient-to-br from-black via-[#BA64D0]/5 to-[#58EEFA]/5 text-white relative overflow-hidden parallax">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 animate-slide-up">
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full flex items-center justify-center animate-pulse glow">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold gradient-text animate-shimmer">
                Trusted by Modern Creators
              </h2>
            </div>
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience-driven results from professionals who use Kling AI to elevate their content, streamline production, and scale their creative workflow.
            </p>
            <div className="flex justify-center gap-3 mt-8">
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#BA64D0] to-transparent rounded-full animate-pulse"></div>
              <div className="w-6 h-1 bg-[#58EEFA] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#BA64D0] to-transparent rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-[#BA64D0]/10 to-[#58EEFA]/10 backdrop-blur-xl rounded-3xl p-8 border border-[#BA64D0]/20 shadow-2xl hover:shadow-[0_0_60px_rgba(186,100,208,0.4)] transition-all duration-700 animate-slide-up glow"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#BA64D0] to-[#58EEFA] flex items-center justify-center shadow-2xl transition-all duration-500 glow animate-bounce-subtle overflow-hidden">
                      <img loading="lazy" src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 object-cover rounded-full" />
                    </div>
                    {/* Orbiting Rings */}
                    <div className="absolute inset-0 w-32 h-32 border-2 border-[#BA64D0]/40 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-0 w-40 h-40 border-2 border-[#58EEFA]/40 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }}></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{testimonial.name}</h3>
                  <p className="text-[#58EEFA] text-lg font-semibold mb-4">{testimonial.role}</p>
                  <p className="text-gray-300 text-base leading-relaxed italic">"{testimonial.content}"</p>
                  {/* Rating Stars */}
                  <div className="flex justify-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#58EEFA] fill-current animate-twinkle glow-cyan" style={{ animationDelay: `${i * 200}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Enhanced */}
      <section className="py-32 bg-gradient-to-br from-[#0a0015] via-[#2a0f3a] to-black text-white relative overflow-hidden parallax">
        {/* Ultra Enhanced Background */}
        <div className="absolute inset-0">
          {/* Animated gradient orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#BA64D0]/40 to-transparent rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#58EEFA]/40 to-transparent rounded-full blur-3xl animate-bob"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#BA64D0]/20 to-[#58EEFA]/20 rounded-full blur-3xl animate-pulse"></div>
          
          {/* Floating particles with various sizes */}
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-float glow"
              style={{
                width: `${2 + Math.random() * 5}px`,
                height: `${2 + Math.random() * 5}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
                opacity: 0.4 + Math.random() * 0.6,
              }}
            />
          ))}
          
          {/* Animated light beams */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/3 w-1.5 h-full bg-gradient-to-b from-transparent via-[#BA64D0]/40 to-transparent animate-pulse"></div>
            <div className="absolute top-0 right-1/3 w-1.5 h-full bg-gradient-to-b from-transparent via-[#58EEFA]/40 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(186,100,208,0.1)_1px,transparent_1px),linear-gradient(rgba(186,100,208,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-shift"></div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Decorative top element */}
          <div className="text-center mb-8 animate-slide-up">
            <div className="inline-flex items-center justify-center gap-3 mb-6">
              <div className="h-1 w-12 bg-gradient-to-r from-transparent to-[#BA64D0]"></div>
              <Sparkles className="w-6 h-6 text-[#58EEFA] animate-spin-slow" />
              <div className="h-1 w-12 bg-gradient-to-l from-transparent to-[#58EEFA]"></div>
            </div>
          </div>

          {/* Main Content Card */}
          <div className="relative animate-slide-up" style={{ animationDelay: '100ms' }}>
            {/* Card Container with Glassmorphism */}
            <div className="relative bg-gradient-to-br from-white/10 via-[#BA64D0]/5 to-[#58EEFA]/5 backdrop-blur-2xl rounded-3xl p-12 md:p-16 shadow-[0_20px_80px_rgba(186,100,208,0.2)] border border-white/10 hover:border-[#BA64D0]/30 transition-all duration-700 group overflow-hidden">
              {/* Inner glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#BA64D0]/0 via-[#BA64D0]/5 to-[#58EEFA]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>

              {/* Floating decorative elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-br from-[#58EEFA]/20 to-transparent rounded-full blur-xl animate-float"></div>
              <div className="absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-tl from-[#BA64D0]/20 to-transparent rounded-full blur-xl animate-bob"></div>

              <div className="relative z-10">
                {/* Main Heading */}
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center leading-tight">
                  <span className="gradient-text animate-shimmer">Ready to Produce </span>
                  <br />
                  <span className="text-white">Like Pros?</span>
                </h2>

                {/* Decorative line */}
                <div className="flex justify-center mb-8">
                  <div className="h-0.5 w-24 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] animate-pulse"></div>
                </div>

                {/* Description */}
                <p className="text-xl md:text-2xl text-gray-300 text-center mb-12 max-w-3xl mx-auto leading-relaxed">
                  Join a growing world of creators using AI to produce faster, publish smarter, and elevate their content beyond traditional limits.
                </p>

                {/* Stats or Features Row */}
                <div className="grid grid-cols-3 gap-6 mb-12">
                  <div className="text-center group/stat">
                    <div className="text-4xl font-bold gradient-text mb-2 group-hover/stat:scale-110 transition-transform">5K+</div>
                    <div className="text-sm text-gray-400">Active Creators</div>
                  </div>
                  <div className="text-center group/stat">
                    <div className="text-4xl font-bold gradient-text mb-2 group-hover/stat:scale-110 transition-transform">10M+</div>
                    <div className="text-sm text-gray-400">Videos Created</div>
                  </div>
                  <div className="text-center group/stat">
                    <div className="text-4xl font-bold gradient-text mb-2 group-hover/stat:scale-110 transition-transform">99%</div>
                    <div className="text-sm text-gray-400">Satisfaction Rate</div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                  <button
                    onClick={() => window.open('https://app.kling-ai.net/signin', '_blank', 'noopener,noreferrer')}
                    className="group/btn px-10 py-4 bg-gradient-to-r from-[#BA64D0] via-[#5A2879] to-[#BA64D0] text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-[0_0_60px_rgba(186,100,208,0.8)] transition-all duration-500 hover:scale-110 flex items-center justify-center gap-3 overflow-hidden glow relative"
                  >
                    <span className="relative z-10">Start Free</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-2 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA]/50 to-[#BA64D0]/50 opacity-0 group-hover/btn:opacity-100 transition-opacity -translate-x-full group-hover/btn:translate-x-0 duration-700"></div>
                  </button>
                  <button
                    onClick={() => onNavigate ? onNavigate('features') : window.location.href = '/features'}
                    className="px-10 py-4 bg-white/5 backdrop-blur-md border-2 border-[#58EEFA]/50 text-white rounded-full font-bold text-lg hover:bg-[#58EEFA]/10 hover:border-[#58EEFA] hover:shadow-[0_0_40px_rgba(88,238,250,0.5)] transition-all duration-500 hover:scale-105 flex items-center justify-center gap-3 glow-cyan"
                  >
                    <span>Explore Tools</span>
                    <ChevronDown className="w-5 h-5 transform -rotate-90" />
                  </button>
                </div>

                {/* Bottom text */}
                <p className="text-center text-gray-400 text-sm mt-8">
                  No credit card required. Free access to core features. Cancel anytime.
                </p>
              </div>
            </div>

            {/* Outer glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#BA64D0]/0 via-[#BA64D0]/5 to-[#58EEFA]/0 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

// `currentStep` state is implemented above; remove the accidental stub implementation.
