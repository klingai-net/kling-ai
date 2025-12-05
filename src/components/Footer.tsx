import { Twitter, Facebook, Youtube, Linkedin, ArrowUp, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-[#0a0015] via-[#2a0f3a] to-[#1a0527] text-white relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#BA64D0] to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#58EEFA] to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#BA64D0]/20 to-[#58EEFA]/20 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(186,100,208,0.1)_1px,transparent_1px),linear-gradient(rgba(186,100,208,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-float glow"
            style={{
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        {/* Top Section with Decorative Line */}
        <div className="mb-16 flex justify-center">
          <div className="h-1 w-24 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] rounded-full animate-pulse"></div>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="md:col-span-1 space-y-6 group">
            <div className="flex items-center gap-3">
              <img src="/pic/logo.svg" alt="Kling-AI logo" className="w-24 h-auto" />
            </div>
            <p className="text-base text-gray-400 mb-2">
             Next-level video creation powered by intelligent automation and seamless design.
            </p>
            <p className="text-base text-gray-400">
              
            </p>
            
            {/* Social Links with Enhanced Styling */}
            <div className="flex gap-3 pt-4">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/klingai.net/', color: 'from-[#BA64D0] to-[#5A2879]', hoverColor: 'hover:from-[#BA64D0] hover:to-[#58EEFA]', label: 'Facebook' },
                { icon: Twitter, href: 'https://x.com/KlingAITech', color: 'from-[#58EEFA] to-[#BA64D0]', hoverColor: 'hover:from-[#58EEFA] hover:to-[#5A2879]', label: 'Twitter' },
                { icon: Linkedin, href: 'https://www.linkedin.com/company/kling-ai-tech/', color: 'from-[#58EEFA] to-[#BA64D0]', hoverColor: 'hover:from-[#58EEFA] hover:to-[#5A2879]', label: 'LinkedIn' },
                { icon: Youtube, href: 'https://www.youtube.com/@KlingAITech', color: 'from-[#BA64D0] to-[#58EEFA]', hoverColor: 'hover:from-[#5A2879] hover:to-[#58EEFA]', label: 'YouTube' },
                { type: 'pinterest', href: 'https://www.pinterest.com/kling_ai/', color: 'from-[#58EEFA] to-[#BA64D0]', hoverColor: 'hover:from-[#BA64D0] hover:to-[#58EEFA]' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${social.color} ${social.hoverColor} flex items-center justify-center shadow-lg hover:shadow-[0_0_25px_rgba(186,100,208,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 group/social glow`}
                  aria-label={social.label || (social.type === 'pinterest' ? 'Pinterest' : undefined)}
                >
                  {social.type === 'pinterest' ? (
                    <svg className="w-5 h-5 text-white group-hover/social:animate-bounce" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.749.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.747-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  ) : (
                    (() => {
                      const Icon = social.icon as any;
                      return Icon ? <Icon className="w-5 h-5 text-white group-hover/social:animate-bounce" /> : null;
                    })()
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div className="group">
            <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] bg-clip-text text-transparent flex items-center gap-2">
              Product
              <div className="w-2 h-2 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-pulse"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Features', page: 'features' },
                { label: 'Pricing', page: 'pricing' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-gray-400 hover:text-[#58EEFA] transition-all duration-300 text-base hover:translate-x-2 relative group/link"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] transition-all duration-300 group-hover/link:w-full"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="group">
            <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-[#58EEFA] to-[#BA64D0] bg-clip-text text-transparent flex items-center gap-2">
              Company
              <div className="w-2 h-2 bg-gradient-to-r from-[#58EEFA] to-[#BA64D0] rounded-full animate-pulse"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', page: 'about' },
                { label: 'Contact', page: 'contact' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-gray-400 hover:text-[#58EEFA] transition-all duration-300 text-base hover:translate-x-2 relative group/link"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-[#58EEFA] to-[#BA64D0] transition-all duration-300 group-hover/link:w-full"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="group">
            <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] bg-clip-text text-transparent flex items-center gap-2">
              Legal
              <div className="w-2 h-2 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] rounded-full animate-pulse"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', page: 'privacy' },
                { label: 'Terms & Conditions', page: 'terms' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-gray-400 hover:text-[#58EEFA] transition-all duration-300 text-base hover:translate-x-2 relative group/link"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-[#BA64D0] to-[#58EEFA] transition-all duration-300 group-hover/link:w-full"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter removed per request */}
        </div>

        {/* Divider with Enhanced Styling */}
        <div className="mt-16 pt-8 border-t border-gradient-to-r from-[#BA64D0]/20 via-[#58EEFA]/20 to-[#BA64D0]/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-base hover:text-[#58EEFA] transition-colors duration-300 animate-fadeIn">
              &copy; 2025 Kling-AI.net. All rights reserved.
              <span className="inline-block ml-2 animate-pulse">✨</span>
            </p>
            <div className="flex items-center gap-4 text-base text-gray-400">
              <span className="flex items-center gap-2 hover:text-[#58EEFA] transition-colors duration-300 cursor-pointer">
                <Mail className="w-4 h-4" />
                support@kling-ai.net
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button with Enhanced Animation */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-[#BA64D0] via-[#5A2879] to-[#BA64D0] text-white flex items-center justify-center shadow-2xl hover:shadow-[0_0_40px_rgba(186,100,208,0.7)] transition-all duration-300 hover:scale-110 z-40 group/scroll glow animate-bounce-subtle"
      >
        <ArrowUp className="w-6 h-6 group-hover/scroll:animate-bounce transition-transform" />
      </button>
    </footer>
  );
}
