import {
  Scissors,
  TrendingUp,
  MessageSquare,
  Image as ImageIcon,
  Sparkles,
  BarChart3,
  Users,
  
} from 'lucide-react';

export default function Features() {

  const features = [
    {
      icon: Scissors,
      title: 'Smart Auto-Editing',
      description:
        'Instantly cleans and structures your video with one tap.',
      details: [
        'Auto trim unwanted parts',
        'Smooth transitions added',
        'Color fixed automatically',
        'Audio balanced',
        'Ready-to-preview edit',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Instant Captions & Subtitles',
      description:
        'Adds accurate captions in seconds for higher engagement.',
      details: [
        'Auto transcription',
        'Multiple styles',
        'Emoji-friendly captions',
        'Export separately',
        'One-click apply',
      ],
    },
    {
      icon: ImageIcon,
      title: 'Template-Based Video Styles',
      description:
        'Choose a style and your video adapts instantly.',
      details: [
        'Trend templates',
        'Social-first designs',
        'Text overlays',
        'Fast customization',
        'Platform presets',
      ],
    },
    {
      icon: Sparkles,
      title: 'Auto Thumbnails Generator',
      description:
        'Creates eye-catching thumbnails designed for more clicks.',
      details: [
        'Bold text styles',
        'Face detection',
        'Color boost',
        'Multiple layouts',
        'Quick export',
      ],
    },
    {
      icon: TrendingUp,
      title: 'One-Click Social Posting',
      description:
        'Publish everywhere without switching apps.',
      details: [
        'TikTok publishing',
        'YouTube upload',
        'Instagram Reel export',
        'Auto format resize',
        'Add captions/descriptions',
      ],
    },
    {
      icon: BarChart3,
      title: 'Drag-and-Drop Media Builder',
      description:
        'Build videos simply by dragging clips into place.',
      details: [
        'Reorder easily',
        'Trim in timeline',
        'Add overlays',
        'Drop in transitions',
        'Faster assembly',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes glitch { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(-2px, -2px); } 60% { transform: translate(2px, 2px); } 80% { transform: translate(2px, -2px); } 100% { transform: translate(0); } }
        @keyframes glitch-delay { 0% { transform: translate(0); } 20% { transform: translate(1px, 1px); } 40% { transform: translate(1px, -1px); } 60% { transform: translate(-1px, -1px); } 80% { transform: translate(-1px, 1px); } 100% { transform: translate(0); } }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(180deg); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in-delay { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; }
        .parallax { transform: translateZ(0); will-change: transform; }

        /* Corner SVG animations */
        @keyframes corner-bob {
          0%, 100% { transform: translateX(12px) translateY(-24px) rotate(-6deg) scale(1); }
          50% { transform: translateX(12px) translateY(-16px) rotate(-7deg) scale(1.02); }
        }

        @keyframes corner-sway {
          0%, 100% { transform: translateX(-12px) translateY(-24px) rotate(6deg) scale(1); }
          50% { transform: translateX(-12px) translateY(-30px) rotate(4deg) scale(1.02); }
        }

        @keyframes corner-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(186, 100, 208, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(186, 100, 208, 0.6)); }
        }

        .corner-left-anim { animation: corner-bob 8s ease-in-out infinite, corner-glow 4s ease-in-out infinite; transform-origin: center; }
        .corner-right-anim { animation: corner-sway 9s ease-in-out infinite, corner-glow 5s ease-in-out infinite; transform-origin: center; }

        .corner-left-anim:hover, .corner-right-anim:hover { transition: transform 300ms ease; transform: scale(1.03); }

        @media (prefers-reduced-motion: reduce) {
          .corner-left-anim, .corner-right-anim { animation: none !important; }
        }

        /* Feature cards */
        .feature-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        @media (min-width: 768px) { .feature-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        .feature-card { border-radius: 1rem; padding: 1.25rem; position: relative; overflow: hidden; transition: transform .45s cubic-bezier(.2,.9,.2,1), box-shadow .3s; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border: 1px solid rgba(186,100,208,0.08); }
        .feature-card:hover { transform: translateY(-8px) scale(1.01); box-shadow: 0 20px 40px rgba(10,8,20,0.6); }
        .feature-badge { width: 56px; height: 56px; border-radius: 12px; display: flex; align-items:center; justify-content:center; background: linear-gradient(135deg,#BA64D0,#58EEFA); box-shadow: 0 6px 18px rgba(88,238,250,0.08); }
        .feature-title { font-size: 1.25rem; font-weight: 700; color: #fff; }
        .feature-desc { color: #cbd5e1; font-size: 1rem; }
        .details-panel { margin-top: .75rem; border-radius: .75rem; background: linear-gradient(180deg, rgba(90,40,121,0.06), rgba(88,238,250,0.02)); padding: .75rem; border: 1px solid rgba(90,40,121,0.06); }
        .detail-item { display:flex; gap:.75rem; align-items:flex-start; color: #d1d5db; font-size: 1rem; }

        /* Ensure headings' descenders are not clipped on this page */
        section h1, section h2, section h3 {
          overflow: visible !important;
          line-height: 1.25 !important;
          padding-bottom: 0.25rem !important;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#BA64D0]/20 via-black/80 to-[#58EEFA]/20 parallax">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#BA64D0] rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#58EEFA] rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + Math.random() * 4}s`,
              }}
            />
          ))}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#BA64D0]/40 rounded-full blur-xl animate-pulse glow"></div>

          {/* Decorative corner SVGs: left = /19.svg, right = /18.svg */}
          <img
            src="/pic/18.svg"
            alt="decorative left"
            className="absolute left-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform translate-x-12 -translate-y-6 -rotate-6 drop-shadow-2xl corner-left-anim"
          />

          <img
            src="/pic/19.svg"
            alt="decorative right"
            className="absolute right-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform -translate-x-12 -translate-y-6 rotate-6 drop-shadow-2xl corner-right-anim"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-glitch gradient-text transform skew-y-1">Elite AI Features for</span>
              <br />
              <span className="inline-block animate-glitch-delay gradient-text transform -skew-y-1">High-Performance Creators</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-delay">
            Create faster, scale bigger, and deliver better content with technology engineered for excellence.
          </p>
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <Sparkles
                key={i}
                className="absolute w-6 h-6 text-[#BA64D0]/40 animate-twinkle"
                style={{
                  left: `${30 + i * 15}%`,
                  top: `${20 + i * 10}%`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Deep Dive Section */}
      <section className="py-20 bg-gradient-to-br from-[#4A1A5C] via-[#3D1550] to-[#2D0E42] relative overflow-visible parallax">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#ffffff_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#E8B4F1_0%,transparent_50%)]"></div>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-float opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${3 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-2 text-white leading-normal break-words whitespace-normal overflow-visible z-20 drop-shadow-lg">Your Creative Toolkit, Upgraded</h2>
              <p className="text-white/90 max-w-xl drop-shadow">Unlock advanced features that simplify editing and elevate every piece of content.</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 text-sm text-white font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105">Pro Tools</div>
              <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 text-sm text-white font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105">Instant Results</div>
            </div>
          </div>

          <div className="feature-grid">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-card group animate-slide-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="flex items-start gap-4">
                  <div className="feature-badge flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                  </div>

                  <div className="flex-1">
                    <div>
                      <h3 className="feature-title">{feature.title}</h3>
                      <p className="feature-desc mt-1">{feature.description}</p>
                    </div>

                    <div className="details-panel mt-4 animate-fade-in">
                        <h4 className="font-semibold text-white mb-2 text-lg">Key Capabilities</h4>
                        <div className="grid gap-3">
                          {feature.details.map((detail, dIdx) => (
                            <div key={dIdx} className="detail-item">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center text-sm font-bold text-white">{dIdx + 1}</div>
                              <div className="text-base text-gray-300">{detail}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* See It In Action Section */}
      <section className="py-24 bg-gradient-to-br from-[#5A2879] via-black to-[#2a0f3a] text-white relative overflow-hidden parallax">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#BA64D0] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#58EEFA] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          {/* Floating Orbs */}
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
            <h2 className="text-5xl font-bold mb-4 gradient-text">
              See It In Action
            </h2>
            <p className="text-xl text-gray-300">Watch how our AI transforms your content</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-[#58EEFA]/50 transition-all duration-700 group hover:scale-105 glow">
              <div className="aspect-video bg-gradient-to-br from-[#BA64D0] to-[#5A2879] rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                <img
                  src="/pic/new.svg"
                  alt="AI Editing Demo"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {/* Inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#BA64D0] transition-colors">AI Editing Demo</h3>
              <p className="text-gray-300">See raw footage transform into a polished video in seconds</p>
            </div>

            <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-[#58EEFA]/50 transition-all duration-700 group hover:scale-105 glow">
              <div className="aspect-video bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                <img
                  src="/pic/20.svg"
                  alt="Full Workflow Tutorial"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {/* Inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#58EEFA] transition-colors">Full Workflow Tutorial</h3>
              <p className="text-gray-300">Complete walkthrough from upload to distribution</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-[#BA64D0]/20 via-black to-[#58EEFA]/20 relative overflow-hidden parallax">
        {/* Floating Elements */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-float glow"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.6}s`,
              }}
            />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 group animate-slide-up" style={{ animationDelay: '0ms' }}>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center mx-auto mb-6 glow group-hover:scale-110 transition-all duration-500">
                <Users className="w-10 h-10 text-white group-hover:animate-spin-slow" />
              </div>
              <h3 className="text-4xl font-bold mb-2 gradient-text">500K+</h3>
              <p className="text-gray-400">Active Creators</p>
            </div>

            <div className="text-center p-8 group animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center mx-auto mb-6 glow-cyan group-hover:scale-110 transition-all duration-500">
                <Sparkles className="w-10 h-10 text-white group-hover:animate-twinkle" />
              </div>
              <h3 className="text-4xl font-bold mb-2 gradient-text">10M+</h3>
              <p className="text-gray-400">Videos Created</p>
            </div>

            <div className="text-center p-8 group animate-slide-up" style={{ animationDelay: '400ms' }}>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5A2879] to-[#58EEFA] flex items-center justify-center mx-auto mb-6 glow group-hover:scale-110 transition-all duration-500">
                <BarChart3 className="w-10 h-10 text-white group-hover:animate-bounce-subtle" />
              </div>
              <h3 className="text-4xl font-bold mb-2 gradient-text">85%</h3>
              <p className="text-gray-400">Time Saved</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}