import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookiesAccepted');
    if (!hasAccepted) {
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookiesAccepted', 'false');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-bounce-slow max-w-2xl w-full px-4">
      <div className="bg-black/70 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#BA64D0]/10 bg-clip-padding p-6 relative overflow-hidden">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] opacity-30"></div>

        <div className="relative z-10 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#BA64D0] to-[#5A2879] flex items-center justify-center flex-shrink-0 animate-pulse">
            <Cookie className="w-6 h-6 text-[#58EEFA]" />
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-[#58EEFA] mb-2">Enhance your AI journey with cookies?</h3>
            <p className="text-sm text-[#BA64D0]/80 mb-4">
              We use cookies to personalize your experience, analyze site traffic, and optimize our AI
              recommendations. Your data helps us serve you better!
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleAccept}
                className="px-6 py-2 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-black rounded-full font-medium shadow-lg hover:shadow-[0_0_20px_rgba(186,100,208,0.5)] transition-all duration-300 hover:scale-105"
              >
                Accept
              </button>
              <button
                onClick={handleDecline}
                className="px-6 py-2 bg-transparent text-[#BA64D0] rounded-full font-medium border border-[#BA64D0]/20 hover:bg-[#BA64D0]/5 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#BA64D0] via-[#58EEFA] to-[#BA64D0] animate-wave"></div>
      </div>
    </div>
  );
}
