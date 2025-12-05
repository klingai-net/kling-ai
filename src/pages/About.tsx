import { useState, useEffect } from 'react';
import {
  Users,
  Target,
  Award,
  Globe,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Aperture,
} from 'lucide-react';

export default function About({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [currentTeamMember, setCurrentTeamMember] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const team = [
    {
      name: 'Dereesha Prashantha',
      role: 'Founder & CEO',
      bio: 'Visionary leader driving the future of AI-powered content creation with innovation and creator-first thinking.',
      image: '/pic/32.svg',
      social: { linkedin: '#', twitter: '#' },
    },
    {
      name: 'Ryan Chen',
      role: 'Chief Technology Officer',
      bio: "Architect of Kling-AI's core technology, leading AI development, cloud infrastructure, and performance optimization.",
      image: '/pic/31.svg',
      social: { linkedin: '#', twitter: '#' },
    },
    {
      name: 'Amelia Rivera',
      role: 'Head of Product Design',
      bio: 'Design strategist crafting seamless creator experiences with modern UI/UX and premium visual simplicity.',
      image: '/pic/34.svg',
      social: {  },
    },
    {
      name: 'Liam Dawson',
      role: 'Lead AI Engineer',
      bio: 'Machine learning expert shaping intelligent features, automation engines, and next-generation production workflows.',
      image: '/pic/33.svg',
      social: { linkedin: '#', twitter: '#' },
    },
  ];

  const timeline = [
    { year: '2023', event: 'The Beginning', description: 'Kling-AI was founded with a single idea: creators deserve smarter tools, not harder workflows.' },
    { year: '2024', event: 'Prototype & Early Development', description: 'We built our first AI engine focused on automated editing and intelligent enhancement.' },
    { year: '2025', event: 'Platform Launch', description: 'The Kling-AI platform officially went live, offering creators fast, intuitive, and scalable content production tools.' },

  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-[#58EEFA]">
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
          50% { transform: scale(1.05); }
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
        .animate-glitch { animation: glitch 2.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite; }
        .animate-glitch-delay { animation: glitch-delay 2.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite 0.5s; }
        .animate-spin-slow { animation: spin-slow 25s linear infinite; }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-bob { animation: bob 5s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-fade-in-up { animation: fade-in-up 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-fade-in-delay { animation: fade-in-delay 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards; }
        .animate-slide-up { animation: slide-up 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-highlight { animation: highlight 3s ease-in-out infinite; }
        .animate-pulse-subtle { animation: pulse-subtle 3s ease-in-out infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 3s ease-in-out infinite; }
        .animate-wave { animation: wave 4s ease-in-out infinite; }
        .animate-shift { animation: shift 30s linear infinite; }
        .parallax { transform: translateZ(0); will-change: transform; }
        .glow { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
        .glow-cyan { box-shadow: 0 0 20px rgba(88, 238, 250, 0.5); }
        .gradient-text { background: linear-gradient(135deg, #BA64D0, #58EEFA, #5A2879); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        @keyframes corner-bob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        @keyframes corner-sway {
          0%, 100% { transform: translateX(0px) rotate(0deg); }
          50% { transform: translateX(5px) rotate(-1deg); }
        }
        @keyframes corner-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(186, 100, 208, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(186, 100, 208, 0.6)); }
        }
        .corner-left-anim {
          animation: corner-bob 4s ease-in-out infinite, corner-glow 3s ease-in-out infinite;
        }
        .corner-right-anim {
          animation: corner-sway 5s ease-in-out infinite, corner-glow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#BA64D0]/20 via-black/80 to-[#58EEFA]/20 parallax">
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

          {/* Decorative Images */}
          <img
            src="/pic/21.svg"
            alt="decorative left"
            className="absolute left-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform translate-x-12 -translate-y-6 -rotate-6 drop-shadow-2xl corner-left-anim"
          />

          <img
            src="/pic/22.svg"
            alt="decorative right"
            className="absolute right-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform -translate-x-12 -translate-y-6 rotate-6 drop-shadow-2xl corner-right-anim"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-glitch gradient-text transform skew-y-2">Defining the Next</span>
              <br />
              <span className="inline-block animate-glitch-delay gradient-text transform -skew-y-2">Era of Creation</span>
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

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-delay">
            We create high-performance AI tools that simplify production, elevate quality, and unlock effortless creative momentum.
          </p>
        </div>
      </section>

      {/* Mission Section */}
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
          <div className="grid md:grid-cols-2 gap-16 items-center animate-slide-up">
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center glow">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl font-bold gradient-text font-heading">
                  Our Mission
                </h2>
              </div>
              <p className="text-xl text-gray-400 leading-relaxed mb-6 font-body">
                At Kling-AI, our mission is to redefine how creators bring ideas to life. We believe that content creation should feel effortless—powered by intelligent systems that remove complexity, accelerate workflows, and elevate quality. By merging advanced AI automation with refined design, we enable creators to focus on creativity, not the technical barriers behind it.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed font-body">
                We’re committed to building a future where every creator, brand, or team can produce world-class video content at speed and scale. Through continuous innovation, high-performance infrastructure, and creator-first thinking, Kling-AI stands as a platform that empowers modern storytellers to create boldly, efficiently, and without limits.
              </p>
            </div>

            <div className="relative animate-slide-up" style={{ animationDelay: '400ms' }}>
                <div className="aspect-square bg-gradient-to-br from-[#BA64D0] to-[#5A2879] rounded-3xl shadow-2xl overflow-hidden group hover:scale-105 transition-all duration-700 parallax">
                  {/* mission.svg as a full-background watermark */}
                  <img
                    src="/pic/mission.svg"
                    alt="Mission background"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                  />

                  {/* Centered photo that sits above the watermark and fills most of the card */}
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <img
                      src="/pic/23.svg"
                      alt="Mission photo"
                      className="w-[70%] h-[70%] object-cover rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Inner glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl animate-pulse"></div>
                  <Aperture className="absolute inset-0 w-full h-full opacity-10 animate-spin-slow" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
            <h2 className="text-5xl font-bold mb-4 gradient-text font-heading">
              Our Journey
            </h2>
            <p className="text-xl text-gray-400 font-body">A simple, clear 5-year evolution timeline</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#BA64D0] via-[#58EEFA] to-[#5A2879] -translate-x-1/2 glow"></div>

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-8 animate-slide-up ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  <div className={`flex-1 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-[#BA64D0]/20 inline-block glow group hover:scale-105 transition-all duration-500">
                      <div className="text-3xl font-bold mb-2 gradient-text">
                        {item.year}
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-[#58EEFA] group-hover:text-[#BA64D0] transition-colors font-heading">{item.event}</h3>
                      <p className="text-gray-400 font-body">{item.description}</p>
                    </div>
                  </div>

                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center shadow-xl relative z-10 glow animate-bounce-subtle">
                    <div className="w-4 h-4 rounded-full bg-[#58EEFA] animate-pulse"></div>
                  </div>

                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-[#5A2879] via-black to-[#2a0f3a] text-[#58EEFA] relative overflow-hidden parallax">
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
            <h2 className="text-5xl font-bold mb-4 gradient-text font-heading">
              Meet Our Team
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-12 border border-[#BA64D0]/20 glow">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#BA64D0] to-[#58EEFA] flex items-center justify-center text-6xl mb-6 shadow-2xl glow group-hover:rotate-180 transition-all duration-1000 overflow-hidden">
                  <img src={team[currentTeamMember].image} alt={team[currentTeamMember].name} className="w-28 h-28 object-cover rounded-full" />
                </div>

                <h3 className="text-3xl font-bold mb-2 gradient-text font-heading">{team[currentTeamMember].name}</h3>
                <p className="text-[#58EEFA] text-xl mb-6 font-body">{team[currentTeamMember].role}</p>
                <p className="text-[#BA64D0]/80 text-xl leading-relaxed mb-8 max-w-2xl font-body">{team[currentTeamMember].bio}</p>

              </div>
            </div>

            <button
              onClick={() => setCurrentTeamMember((prev) => (prev - 1 + team.length) % team.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/20 backdrop-blur-md shadow-lg flex items-center justify-center hover:scale-125 transition-all duration-300 hover:bg-[#BA64D0]/80 glow"
            >
              <ChevronLeft className="w-6 h-6 text-[#58EEFA]" />
            </button>

            <button
              onClick={() => setCurrentTeamMember((prev) => (prev + 1) % team.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/20 backdrop-blur-md shadow-lg flex items-center justify-center hover:scale-125 transition-all duration-300 hover:bg-[#BA64D0]/80 glow"
            >
              <ChevronRight className="w-6 h-6 text-[#58EEFA]" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
                  {team.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTeamMember(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-500 hover:scale-150 ${
                    idx === currentTeamMember ? 'bg-[#58EEFA] w-8 glow-cyan' : 'bg-[#5A2879]/30'
                  } animate-pulse-subtle`}
                ></button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-16 animate-fade-in-delay-2">
            {[
              { icon: Users, value: '500K+', label: 'Creators' },
              { icon: Globe, value: '50+', label: 'Countries' },
              { icon: Award, value: '10M+', label: 'Videos Created' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-black/40 backdrop-blur-md rounded-lg p-3 shadow-2xl border border-[#BA64D0]/20 glow group hover:scale-105 transition-all duration-500"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center mx-auto mb-2 glow">
                  <stat.icon className="w-4 h-4 text-[#58EEFA] group-hover:animate-spin-slow" />
                </div>
                <div className="text-lg font-bold mb-1 gradient-text">
                  {stat.value}
                </div>
                <p className="text-xs text-gray-400 font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}