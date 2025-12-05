// Make sure to run npm install @formspree/react
// For more help visit https://formspr.ee/react-help
import React, { useState, useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Contact({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [state, handleSubmit] = useForm("xnnyagnw");
  const [showPopup, setShowPopup] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (state.succeeded) {
      setShowPopup(true);
      const timer = setTimeout(() => {
        setShowPopup(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <style>{`
        @keyframes glitch { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(-2px, -2px); } 60% { transform: translate(2px, 2px); } 80% { transform: translate(2px, -2px); } 100% { transform: translate(0); } }
        @keyframes glitch-delay { 0% { transform: translate(0); } 20% { transform: translate(1px, 1px); } 40% { transform: translate(1px, -1px); } 60% { transform: translate(-1px, -1px); } 80% { transform: translate(-1px, 1px); } 100% { transform: translate(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(180deg); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-subtle { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .animate-glitch { animation: glitch 2s infinite; }
        .animate-glitch-delay { animation: glitch-delay 2s infinite 0.5s; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2s infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; }
        .animate-pulse-subtle { animation: pulse-subtle 2s infinite; }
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
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#BA64D0]/20 via-black/80 to-[#58EEFA]/20 parallax pt-32">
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
          <img
            src="/pic/25.svg"
            alt="decorative left"
            className="absolute left-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform translate-x-12 -translate-y-6 -rotate-6 drop-shadow-2xl corner-left-anim"
          />
          <img
            src="/pic/26.svg"
            alt="decorative right"
            className="absolute right-0 bottom-0 pointer-events-none w-64 sm:w-80 md:w-96 lg:w-[40rem] opacity-95 transform -translate-x-12 -translate-y-6 rotate-6 drop-shadow-2xl corner-right-anim"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="inline-block animate-glitch gradient-text">Get in</span>
            <br />
            <span className="inline-block animate-glitch-delay gradient-text">Touch with Us</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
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

      {/* Contact Form Section */}
      <section className="py-24 bg-gradient-to-br from-black via-[#5A2879]/10 to-black relative overflow-hidden parallax">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#BA64D0_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#58EEFA_0%,transparent_50%)]"></div>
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
          <div className="grid md:grid-cols-2 gap-16 animate-slide-up">
            {/* Contact Information */}
            <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <h2 className="text-5xl font-bold mb-6 gradient-text">Contact Information</h2>
              <p className="text-2xl text-gray-400 mb-12">
                Reach out to us through any of these channels. We're here to help!
              </p>

              <div className="space-y-8">
                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-[#BA64D0]/20 glow group hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BA64D0] to-[#5A2879] flex items-center justify-center flex-shrink-0 glow">
                      <Mail className="w-6 h-6 text-white group-hover:animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1 text-white">Email</h4>
                      <p className="text-gray-400">support@kling-ai.net</p>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-[#BA64D0]/20 glow group hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center flex-shrink-0 glow">
                      <Phone className="w-6 h-6 text-white group-hover:animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1 text-white">Phone</h4>
                      <p className="text-gray-400"> +94777528162</p>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-[#BA64D0]/20 glow group hover:scale-105 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5A2879] to-[#58EEFA] flex items-center justify-center flex-shrink-0 glow">
                      <MapPin className="w-6 h-6 text-white group-hover:animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1 text-white">Address</h4>
                      <p className="text-gray-400">280/5 Kollupitiya Road, Marine Drive, Colombo 3</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
              <div className="bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-[#BA64D0]/20 glow">
                {showPopup && (
                  <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#BA64D0]/20 to-[#58EEFA]/20 border border-[#58EEFA]/50 glow-cyan">
                    <p className="text-[#58EEFA] font-bold">✓ Successfully sent! We'll get back to you soon.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-white font-semibold mb-3">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      className="w-full px-6 py-4 rounded-2xl border-2 border-white/30 bg-black/50 backdrop-blur-md text-white placeholder-gray-500 focus:border-[#58EEFA] focus:outline-none transition-all duration-300 focus:scale-105 glow-cyan"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-white font-semibold mb-3">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full px-6 py-4 rounded-2xl border-2 border-white/30 bg-black/50 backdrop-blur-md text-white placeholder-gray-500 focus:border-[#58EEFA] focus:outline-none transition-all duration-300 focus:scale-105 glow-cyan"
                      required
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 mt-2" />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white font-semibold mb-3">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us how we can help..."
                      rows={6}
                      className="w-full px-6 py-4 rounded-2xl border-2 border-white/30 bg-black/50 backdrop-blur-md text-white placeholder-gray-500 focus:border-[#58EEFA] focus:outline-none transition-all duration-300 focus:scale-105 glow-cyan resize-none"
                      required
                    ></textarea>
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 mt-2" />
                  </div>

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full py-4 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-[0_0_40px_rgba(186,100,208,0.6)] transition-all duration-500 hover:scale-110 glow relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10">
                      {state.submitting ? 'Sending...' : 'Send Message'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA] to-[#BA64D0] opacity-0 hover:opacity-100 transition-opacity -translate-x-full hover:translate-x-0 duration-700"></div>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}