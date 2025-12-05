import { useState, useEffect } from 'react';
import { Upload, Brain, Rocket, BarChart2, CheckCircle2, ArrowRight, Sparkles, Heart, Eye, Aperture } from 'lucide-react';

export default function HowItWorks({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const steps = [
    {
      icon: Upload,
      number: 1,
      title: 'Upload Your Content',
      description:
        'Simply drag and drop your raw footage, or connect to your cloud storage. Our AI supports all major video formats.',
      features: ['Batch upload support', 'Cloud integration', 'Auto-organization'],
    },
    {
      icon: Brain,
      number: 2,
      title: 'AI Engine Processing',
      description:
        'Our advanced AI analyzes your content, identifies key moments, and applies intelligent editing based on your preferences.',
      features: ['Scene detection', 'Smart editing', 'Style matching'],
    },
    {
      icon: Rocket,
      number: 3,
      title: 'Publish Everywhere',
      description:
        'Optimize and distribute your content across all platforms with a single click. Each version tailored for maximum engagement.',
      features: ['Multi-platform export', 'Format optimization', 'Scheduled posting'],
    },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Custom Styles for Animations */}
      <style>{`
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
        @keyframes type-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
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
        @keyframes progress {
          from { width: 0%; }
          to { width: 94%; }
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
        .animate-glitch { animation: glitch 2s infinite; }
        .animate-glitch-delay { animation: glitch-delay 2s infinite 0.5s; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-bob { animation: bob 4s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2s infinite; }
        .animate-type-in { animation: type-in 1s ease-out forwards; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-fade-in-delay { animation: fade-in-delay 1s ease-out 0.5s forwards; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; }
        .animate-highlight { animation: highlight 2s infinite; }
        .animate-pulse-subtle { animation: pulse-subtle 2s infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 2s infinite; }
        .animate-progress { animation: progress 2s ease-out forwards; }
        .animate-wave { animation: wave 3s ease-in-out infinite; }
        .animate-shift { animation: shift 20s linear infinite; }
        .parallax { transform: translateZ(0); will-change: transform; }
        .glow { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
        .glow-cyan { box-shadow: 0 0 20px rgba(88, 238, 250, 0.5); }
        .gradient-text { background: linear-gradient(135deg, #BA64D0, #58EEFA, #5A2879); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#BA64D0]/20 via-black/80 to-[#58EEFA]/20 parallax">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#BA64D0] rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#58EEFA] rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
          {/* Floating Particles */}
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
          {/* Central Pulsing Orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#BA64D0]/40 rounded-full blur-xl animate-pulse glow"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-[600px] h-[600px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <Upload className="w-16 h-16 text-[#BA64D0] animate-float glow" />
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <ArrowRight className="w-12 h-12 text-[#58EEFA] animate-pulse rotate-90 glow-cyan" />
              </div>
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
                <Brain className="w-20 h-20 text-[#5A2879] animate-float" style={{ animationDelay: '0.5s' }} />
              </div>
              <div className="absolute top-2/3 left-1/2 -translate-x-1/2">
                <ArrowRight className="w-12 h-12 text-[#58EEFA] animate-pulse rotate-90 glow-cyan" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <Rocket className="w-16 h-16 text-[#BA64D0] animate-float" style={{ animationDelay: '1s' }} />
              </div>
              {/* Orbiting Sparkles */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#58EEFA] rounded-full animate-spin-slow" style={{ animationDuration: '10s' }}></div>
              <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-[#BA64D0] rounded-full animate-spin-slow" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-glitch gradient-text animate-type-in">From Script to</span>
              <br />
              <span className="inline-block animate-glitch-delay gradient-text animate-type-in" style={{ animationDelay: '0.5s' }}>Viral Hit</span>
            </h1>
            {/* Sparkles around title */}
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

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto animate-fade-in-delay">
            Three simple steps to transform your raw footage into viral-ready content
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-gradient-to-br from-black via-[#5A2879]/10 to-black relative overflow-hidden parallax">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#BA64D0_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#58EEFA_0%,transparent_50%)]"></div>
          {/* Floating Orbs */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-8 h-8 bg-[#58EEFA]/30 rounded-full animate-float"
              style={{
                right: `${i * 20}%`,
                bottom: `${i * 15}%`,
                animationDelay: `${i * 1}s`,
              }}
            />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-32">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`flex flex-col lg:flex-row items-center gap-12 animate-slide-up ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="flex-1">
                  <div className="relative">
                    <div className="absolute -top-8 -left-8 text-9xl font-bold text-[#BA64D0]/20">
                      {step.number}
                    </div>
                    <div className="relative bg-black/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-[#BA64D0]/20 glow group hover:shadow-[0_0_40px_rgba(186,100,208,0.3)] transition-all duration-700">
                      <div className="flex items-start gap-6 mb-6">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center shadow-xl glow group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 flex-shrink-0">
                          <step.icon className="w-10 h-10 text-white" />
                        </div>
                        <div>
                          <div className="text-base font-bold text-[#58EEFA] mb-2">STEP {step.number}</div>
                          <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-[#BA64D0] transition-colors">{step.title}</h3>
                          <p className="text-xl text-gray-400 leading-relaxed">{step.description}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {step.features.map((feature, featureIdx) => (
                          <div key={featureIdx} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${featureIdx * 100}ms` }}>
                            <CheckCircle2 className="w-5 h-5 text-[#58EEFA] flex-shrink-0 glow-cyan" />
                            <span className="text-gray-400">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="aspect-video bg-gradient-to-br from-[#BA64D0] to-[#5A2879] rounded-3xl shadow-2xl relative overflow-hidden group parallax">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <step.icon className="w-32 h-32 text-white opacity-20 group-hover:scale-125 transition-transform duration-500 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    {/* Inner glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl animate-pulse"></div>
                    <Aperture className="absolute inset-0 w-full h-full opacity-10 animate-spin-slow" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-Time Analytics Section */}
      <section className="py-24 bg-gradient-to-br from-[#BA64D0]/20 via-black to-[#58EEFA]/20 relative overflow-hidden parallax">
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
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-5xl font-bold mb-4 gradient-text">
              Real-Time Analytics
            </h2>
            <p className="text-xl text-gray-400">Track your success with powerful insights</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: 'Engagement Rate', value: '94%', color: 'from-[#BA64D0] to-[#5A2879]' },
              { label: 'View Duration', value: '8.5m', color: 'from-[#58EEFA] to-[#BA64D0]' },
              { label: 'Share Rate', value: '67%', color: 'from-[#5A2879] to-[#58EEFA]' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-black/40 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-[#BA64D0]/20 relative overflow-hidden group hover:shadow-[0_0_40px_rgba(88,238,250,0.3)] transition-all duration-700 animate-slide-up glow"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#BA64D0]/20 to-transparent rounded-bl-full"></div>
                <div className="relative">
                  <BarChart2 className="w-12 h-12 text-[#BA64D0] mb-4 group-hover:animate-bounce-subtle" />
                  <div className={`text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <p className="text-gray-400 font-medium">{stat.label}</p>

                  <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${stat.color} animate-progress rounded-full glow`}
                      style={{ animationDelay: `${idx * 0.5}s` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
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
              Collaboration Made Easy
            </h2>
            <p className="text-xl text-gray-300">Work seamlessly with your team in real-time</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-[#58EEFA]/50 transition-all duration-700 group hover:scale-105 glow animate-slide-up" style={{ animationDelay: '0ms' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center mb-6 glow-cyan group-hover:rotate-180 transition-all duration-1000">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#58EEFA] transition-colors">Team Workspaces</h3>
              <p className="text-gray-300 mb-6">
                Create shared workspaces where your team can collaborate on projects in real-time with version
                control.
              </p>
              <ul className="space-y-3">
                {['Real-time collaboration', 'Version history', 'Role-based permissions', 'Cloud sync'].map(
                  (item, idx) => (
                    <li key={idx} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="w-2 h-2 rounded-full bg-[#58EEFA] animate-pulse-subtle"></div>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-[#58EEFA]/50 transition-all duration-700 group hover:scale-105 glow animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center mb-6 glow group-hover:rotate-180 transition-all duration-1000">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#BA64D0] transition-colors">AI Assistance</h3>
              <p className="text-gray-300 mb-6">
                Get intelligent suggestions and automated workflows that learn from your team's preferences.
              </p>
              <ul className="space-y-3">
                {['Smart suggestions', 'Workflow automation', 'Brand consistency', 'Quality checks'].map(
                  (item, idx) => (
                    <li key={idx} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="w-2 h-2 rounded-full bg-[#BA64D0] animate-pulse-subtle"></div>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}