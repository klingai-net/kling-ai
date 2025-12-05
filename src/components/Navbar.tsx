import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: 'home' },
    { label: 'Features', href: 'features' },
    { label: 'Pricing', href: 'pricing' },
    { label: 'About', href: 'about' },
    { label: 'Contact', href: 'contact' },
  ];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* Custom Styles for Animations */}
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
          50% { box-shadow: 0 0 40px rgba(186, 100, 208, 0.8); }
        }
        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
        }
        @keyframes floatParticles {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .mobile-menu-enter {
          animation: slideInRight 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .mobile-menu-exit {
          animation: slideOutRight 0.3s ease-in forwards;
        }
        .glow-pulse { animation: glowPulse 2s ease-in-out infinite; }
        .ripple-effect {
          position: relative;
          overflow: hidden;
        }
        .ripple-effect:active::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 300px;
          height: 300px;
          background: conic-gradient(transparent, rgba(88, 238, 250, 0.4), transparent);
          transform: translate(-50%, -50%) scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
          border-radius: 50%;
        }
        .nav-link-hover {
          position: relative;
          overflow: hidden;
        }
        .nav-link-hover::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(186, 100, 208, 0.1), transparent);
          transition: left 0.5s;
        }
        .nav-link-hover:hover::before {
          left: 100%;
        }
        .logo-orbit {
          position: relative;
        }
        .logo-orbit::before {
          content: '';
          position: absolute;
          top: -10px;
          left: -10px;
          right: -10px;
          bottom: -10px;
          border: 1px solid rgba(88, 238, 250, 0.3);
          border-radius: 50%;
          animation: orbit 4s linear infinite;
        }
        .gradient-text { background: linear-gradient(135deg, #BA64D0, #58EEFA, #5A2879); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .glow { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
        .glow-cyan { box-shadow: 0 0 20px rgba(88, 238, 250, 0.5); }
        .shimmer-bg { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent); background-size: 200% 100%; animation: shimmer 2s infinite; }
      `}</style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-xl ${
          isScrolled ? 'shadow-2xl border-b border-[#5A2879]/30' : ''
        }`}
      >
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-floatParticles opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="w-full pl-0 pr-4 sm:pr-6 lg:pr-8 relative">
          <div className="flex items-center justify-between h-28 relative">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group cursor-pointer rounded-full px-2 py-1 ml-4"
            >
                  <img
                    src="/pic/logo.svg"
                    alt="Kling-AI logo"
                    className="w-28 h-28 md:w-36 md:h-36 object-contain mt-2 md:mt-3"
                  />
            </button>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => onNavigate(link.href)}
                  className={`relative text-sm font-medium transition-all duration-500 nav-link-hover ripple-effect group px-4 py-2 rounded-full ${
                    currentPage === link.href 
                      ? 'text-[#58EEFA] glow-cyan scale-105 bg-[#5A2879]/20' 
                      : hoveredLink === link.href 
                        ? 'text-[#58EEFA] glow-cyan scale-105 bg-[#5A2879]/10' 
                        : 'text-[#BA64D0]/80 hover:text-[#58EEFA] hover:bg-[#5A2879]/10'
                  }`}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] transition-all duration-500 rounded-full ${
                      currentPage === link.href || hoveredLink === link.href 
                        ? 'w-full shadow-[0_0_10px_rgba(88,238,250,0.6)] animate-pulse-subtle' 
                        : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                  <ChevronDown className={`absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 transition-transform duration-300 ${
                    hoveredLink === link.href ? 'rotate-180 opacity-100' : 'opacity-0'
                  }`} />
                </button>
              ))}
            </div>

            <button
              onClick={() => window.open('https://app.kling-ai.net/signin', '_blank', 'noopener,noreferrer')}
              className="hidden md:block ripple-effect px-8 py-3 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-black rounded-full font-bold shadow-xl hover:shadow-[0_0_50px_rgba(186,100,208,0.7)] transition-all duration-500 hover:scale-110 glow-pulse relative overflow-hidden group"
            >
              <span className="relative z-10">Start Creating</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA]/50 to-[#BA64D0]/50 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-full group-hover:translate-x-0 duration-700"></div>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 text-[#BA64D0]/80 hover:text-[#58EEFA] transition-all duration-300 group rounded-full bg-[#5A2879]/10 hover:bg-[#5A2879]/20"
            >
              <div className="relative">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                <div className="absolute inset-0 bg-[#58EEFA] rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
              </div>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className={`md:hidden absolute top-full left-0 right-0 bg-gradient-to-b from-black/95 to-[#5A2879]/60 backdrop-blur-xl border-t border-[#5A2879]/30 transform transition-all duration-500 mobile-menu-enter ${isScrolled ? 'shadow-2xl' : ''}`}>
            {/* Mobile Menu Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-0.5 bg-[#58EEFA] rounded-full animate-floatParticles opacity-40"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.3}s`,
                    animationDuration: `${2 + Math.random() * 1}s`,
                  }}
                />
              ))}
            </div>
            <div className="px-6 py-8 space-y-6 max-h-[70vh] overflow-y-auto relative z-10">
              {navLinks.map((link, idx) => (
                <button
                  key={link.href}
                  onClick={() => {
                    onNavigate(link.href);
                    setTimeout(closeMobileMenu, 300);
                  }}
                  className={`block w-full text-left px-6 py-4 rounded-2xl transition-all duration-400 relative overflow-hidden group ${
                    currentPage === link.href
                      ? 'bg-gradient-to-r from-[#58EEFA]/20 to-[#BA64D0]/20 text-[#58EEFA] glow-cyan scale-105 border border-[#58EEFA]/30' 
                      : 'text-[#BA64D0]/80 hover:bg-[#5A2879]/20 hover:text-[#58EEFA] hover:glow-cyan hover:scale-105 border border-transparent hover:border-[#5A2879]/20'
                  }`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <span className="relative z-10 font-medium">{link.label}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#58EEFA]/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
              ))}
              <div className="pt-4 border-t border-[#5A2879]/20">
                <button
                  onClick={() => {
                    window.open('https://app.kling-ai.net/signin', '_blank', 'noopener,noreferrer');
                  }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-black rounded-2xl font-bold shadow-xl hover:shadow-[0_0_40px_rgba(186,100,208,0.6)] transition-all duration-400 hover:scale-105 glow relative overflow-hidden group"
                >
                  <span className="relative z-10">Start Creating</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA]/50 to-[#BA64D0]/50 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-full group-hover:translate-x-0 duration-700"></div>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}