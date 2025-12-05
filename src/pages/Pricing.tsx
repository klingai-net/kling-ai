import { useState, useEffect } from 'react';
import { Check, Sparkles, Crown, Building2, ChevronDown, X, CreditCard, Wallet } from 'lucide-react';
import { loadScript } from '@paypal/paypal-js';

export default function Pricing({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [paypalLoaded, setPaypalLoaded] = useState(false);
  const [selectedTierIndex, setSelectedTierIndex] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'card' | null>(null);
  const [cardDetails, setCardDetails] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const tiers = [
    {
      name: 'Starter',
      icon: Sparkles,
      price: { monthly: 29, annual: 290 },
      description: 'Perfect for individual creators getting started',
      features: [
        '100 AI edits per month',
        'HD video export',
        '5GB cloud storage',
        'Basic analytics',
        'Watermark-free exports',
        'Email support',
      ],
      highlighted: false,
      color: 'from-[#58EEFA] to-[#BA64D0]',
    },
    {
      name: 'Creator Pro',
      icon: Crown,
      price: { monthly: 79, annual: 790 },
      description: 'For professional creators and agencies',
      features: [
        'Unlimited AI edits',
        '4K video export',
        '100GB cloud storage',
        'Advanced analytics & insights',
        'Priority processing',
        'Team collaboration (5 members)',
        'Custom branding',
        'API access',
        'Priority support',
      ],
      highlighted: true,
      color: 'from-[#BA64D0] to-[#5A2879]',
    },
    {
      name: 'Studio Max',
      icon: Building2,
      price: { monthly: 299, annual: 2990 },
      description: 'Custom solutions for large organizations',
      features: [
        'Everything in Pro',
        'Unlimited team members',
        'Unlimited storage',
        'Dedicated account manager',
        'Custom AI model training',
        'White-label solution',
        'SLA guarantee',
        'Advanced security & compliance',
        'Custom integrations',
      ],
      highlighted: false,
      color: 'from-[#5A2879] to-[#58EEFA]',
    },
  ];

  useEffect(() => {
    loadScript({
      clientId: 'AUIZrWZIRpsvEFqB_cGWkHAFtW0rKlb_Q-JPXZP418O0CYkbwzy9VIeSh6cY83Ty4hm9iJ4qGpG36AwH',
      currency: 'USD',
      components: 'buttons'
    }).then(() => {
      setPaypalLoaded(true);
    }).catch((error) => {
      console.error('PayPal script failed to load', error);
    });
  }, []);

  useEffect(() => {
    if (paypalLoaded && selectedTierIndex !== null && paymentMethod === 'paypal' && window.paypal) {
      const tier = tiers[selectedTierIndex];
      const amount = isAnnual ? tier.price.annual : tier.price.monthly;
      (window as any).paypal.Buttons({
        createOrder: (_data: any, actions: any) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                currency_code: 'USD',
                value: amount.toString()
              }
            }]
          });
        },
        onApprove: (actions: any) => {
          return actions.order.capture().then((details: any) => {
            alert(`Transaction completed by ${details.payer?.name?.given_name || 'User'}! Order ID: ${details.id}`);
            setSelectedTierIndex(null);
            setPaymentMethod(null);
          });
        },
        onCancel: () => {
          setSelectedTierIndex(null);
          setPaymentMethod(null);
        },
        onError: (err: any) => {
          console.error('PayPal error:', err);
          alert('An error occurred during payment. Please try again.');
        }
      }).render(`#paypal-button-container-${selectedTierIndex}`);
    }
  }, [paypalLoaded, selectedTierIndex, paymentMethod, isAnnual]);

  const handleCardPayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all fields are filled
    if (!cardDetails.cardName || !cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || 
        !cardDetails.email || !cardDetails.address || !cardDetails.city || !cardDetails.state || 
        !cardDetails.zipCode || !cardDetails.country) {
      alert('Please fill in all fields');
      return;
    }
    
    // In a real app, you would send this to your backend for secure processing
    // For now, simulate successful payment
    const tier = tiers[selectedTierIndex!];
    const amount = isAnnual ? tier.price.annual : tier.price.monthly;
    alert(`Payment of $${amount} processed successfully!\n\nName: ${cardDetails.cardName}\nEmail: ${cardDetails.email}`);
    setSelectedTierIndex(null);
    setPaymentMethod(null);
    setCardDetails({
      cardName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    });
  };

  const faqs = [
    {
      question: 'What makes Kling-AI different from other editing tools?',
      answer: 'Kling-AI automates the most time-consuming parts of production, giving creators a faster, smarter, and more intuitive workflow.',
    },
    {
      question: 'Do I need advanced editing skills to use Kling-AI?',
      answer: 'No. Kling-AI is designed for all skill levels, offering beginner-friendly tools with professional-grade output.',
    },
    {
      question: 'How secure is my content on Kling-AI?',
      answer: 'All files are protected with advanced encryption, private processing, and secure cloud storage to ensure complete safety.',
    },
    {
      question: 'Can I use Kling-AI for client or commercial projects?',
      answer: 'Yes. Kling-AI is built for creators, brands, agencies, and production teams who need reliable, high-quality output.',
    },
    {
      question: 'What happens if I exceed my monthly usage?',
      answer: 'You can easily upgrade, add extra credits, or switch plans anytime with no interruptions to your workflow.',
    },
  ];

  const comparisonFeatures = [
    { name: 'AI Video Rendering', starter: '✓', pro: '✓✓', enterprise: 'Unlimited' },
    { name: 'Auto-Editing Workflow', starter: 'Basic', pro: 'Advanced', enterprise: 'Fully Automated' },
    { name: 'Scene Detection', starter: '—', pro: '✓', enterprise: '✓' },
    { name: 'AI Voice Cleanup', starter: '✓', pro: '✓ (Pro Quality)', enterprise: 'Studio-Grade' },
    { name: 'Templates', starter: 'Essential', pro: 'Pro Templates', enterprise: 'Full Library' },
    { name: 'Team Collaboration', starter: '—', pro: '—', enterprise: '✓' },
    { name: 'Brand Settings', starter: '—', pro: '—', enterprise: '✓' },
    { name: 'Cloud Storage', starter: '5GB', pro: '20GB', enterprise: '1TB' },
    { name: 'Priority Support', starter: '—', pro: '✓', enterprise: '24/7 Dedicated' },
    { name: 'Custom Workflows', starter: '—', pro: '—', enterprise: '✓ Custom' },
  ];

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
        @keyframes emerge-scale {
          0% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 1; transform: scale(1); }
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
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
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
        </div>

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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-glitch gradient-text transform skew-y-2">Plans for Every</span>
              <br />
              <span className="inline-block animate-glitch-delay gradient-text transform -skew-y-2">Creator</span>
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
            Choose the perfect plan to power your content creation journey
          </p>

          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in-delay-2">
            <span className={`font-medium ${!isAnnual ? 'text-[#BA64D0]' : 'text-gray-500'}`}>Start free</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-16 h-8 rounded-full transition-all duration-300 glow ${
                isAnnual ? 'bg-gradient-to-r from-[#BA64D0] to-[#5A2879]' : 'bg-gray-700'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-transform duration-300 ${
                  isAnnual ? 'translate-x-9' : 'translate-x-1'
                }`}
              ></div>
            </button>
            <span className={`font-medium ${isAnnual ? 'text-[#BA64D0]' : 'text-gray-500'}`}>
              Upgrade when you're ready
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section */}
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
          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, idx) => (
              <div
                key={idx}
                className={`relative rounded-3xl overflow-hidden transition-all duration-700 hover:scale-105 animate-slide-up ${
                  tier.highlighted
                    ? 'transform md:-translate-y-8 shadow-2xl ring-4 ring-[#BA64D0]/30 glow'
                    : 'shadow-xl border border-[#BA64D0]/20'
                }`}
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                {tier.highlighted && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-white text-center py-2 text-sm font-bold shadow-lg">
                    MOST POPULAR
                  </div>
                )}

                <div className={`bg-black/40 backdrop-blur-md ${tier.highlighted ? 'pt-12' : 'pt-8'} pb-8 px-8 border border-white/10`}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-6 glow group-hover:scale-110 transition-all duration-500`}>
                    <tier.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-3xl font-bold mb-2 text-white group-hover:text-[#BA64D0] transition-colors">{tier.name}</h3>
                  <p className="text-gray-400 mb-6">{tier.description}</p>

                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold gradient-text">
                        ${isAnnual ? tier.price.annual : tier.price.monthly}
                      </span>
                      <span className="text-gray-500">/{isAnnual ? 'year' : 'month'}</span>
                    </div>
                    {isAnnual && (
                      <p className="text-base text-[#58EEFA] mt-2">
                        ${Math.round(tier.price.annual / 12)}/month billed annually
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedTierIndex(idx)}
                    className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-500 hover:scale-105 mb-8 relative overflow-hidden ${
                      tier.highlighted
                        ? 'bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-white shadow-2xl hover:shadow-[0_0_40px_rgba(186,100,208,0.6)] glow'
                        : 'bg-gray-800 text-white hover:bg-gray-700 border border-white/20'
                    }`}
                  >
                    <span className="relative z-10">Get Started</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#58EEFA] to-[#BA64D0] opacity-0 hover:opacity-100 transition-opacity rounded-full"></div>
                  </button>

                  <div className="space-y-4">
                    {tier.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${featureIdx * 100}ms` }}>
                        <Check className="w-5 h-5 text-[#58EEFA] flex-shrink-0 mt-0.5 glow-cyan" />
                        <span className="text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Plans Section */}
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
              COMPARISON TABLE
            </h2>
            <p className="text-xl text-gray-400">Find the perfect fit for your needs</p>
          </div>

          <div className="bg-black/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-[#BA64D0]/20">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-[#BA64D0]/20 to-[#58EEFA]/20">
                    <th className="px-6 py-4 text-left font-bold gradient-text">Features</th>
                    <th className="px-6 py-4 text-center font-bold text-white">Starter</th>
                    <th className="px-6 py-4 text-center font-bold text-white bg-[#BA64D0]/20 glow">Creator Pro</th>
                    <th className="px-6 py-4 text-center font-bold text-white">Studio Max</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, idx) => (
                    <tr key={idx} className="border-t border-white/10 animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                      <td className="px-6 py-4 font-bold text-white">{feature.name}</td>
                      <td className="px-6 py-4 text-center text-gray-400">{feature.starter}</td>
                      <td className="px-6 py-4 text-center text-white font-bold bg-[#BA64D0]/10 glow-cyan">
                        {feature.pro}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-400">{feature.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-[#5A2879] via-black to-[#2a0f3a] relative overflow-hidden parallax">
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-5xl font-bold mb-4 gradient-text">
              FAQ Section
            </h2>
            <p className="text-xl text-gray-300">Everything you need to know</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="group border border-[#BA64D0]/20 rounded-2xl overflow-hidden bg-black/40 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-700 animate-slide-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-[#BA64D0]/10 transition-all duration-300 relative overflow-hidden"
                >
                  <span className="font-bold text-lg text-white relative z-10">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-[#BA64D0] transition-transform duration-300 flex-shrink-0 ml-4 relative z-10 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#BA64D0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>

                {openFaq === idx && (
                  <div className="px-6 pb-6 animate-slide-down">
                    <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {selectedTierIndex !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-[#1a0f2e] to-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#BA64D0]/30 shadow-2xl animate-emerge-scale">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#BA64D0]/20 to-[#58EEFA]/20 px-8 py-6 border-b border-[#BA64D0]/30 flex justify-between items-center sticky top-0">
              <div>
                <h2 className="text-2xl font-bold gradient-text">Complete Your Purchase</h2>
                <p className="text-gray-400 text-sm mt-1">{tiers[selectedTierIndex].name} Plan</p>
              </div>
              <button
                onClick={() => {
                  setSelectedTierIndex(null);
                  setPaymentMethod(null);
                }}
                className="p-2 hover:bg-[#BA64D0]/20 rounded-full transition-all"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="p-8">
              {/* Order Summary */}
              <div className="bg-black/40 border border-[#BA64D0]/20 rounded-2xl p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-300">{tiers[selectedTierIndex].name} Plan</span>
                  <span className="text-2xl font-bold gradient-text">
                    ${isAnnual ? tiers[selectedTierIndex].price.annual : tiers[selectedTierIndex].price.monthly}
                  </span>
                </div>
                <div className="text-sm text-gray-400">
                  Billing: {isAnnual ? 'Annually' : 'Monthly'}
                </div>
              </div>

              {/* Payment Method Selection */}
              {!paymentMethod ? (
                <div className="space-y-4">
                  <p className="text-white font-bold mb-4">Choose Payment Method</p>
                  
                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className="w-full p-4 border-2 border-[#BA64D0]/30 rounded-2xl hover:border-[#BA64D0] hover:bg-[#BA64D0]/10 transition-all flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#003087] to-[#009cde] rounded-lg flex items-center justify-center group-hover:scale-110 transition-all">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-white">PayPal (Sandbox)</p>
                      <p className="text-sm text-gray-400">Fast and secure payment</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('card')}
                    className="w-full p-4 border-2 border-[#58EEFA]/30 rounded-2xl hover:border-[#58EEFA] hover:bg-[#58EEFA]/10 transition-all flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] rounded-lg flex items-center justify-center group-hover:scale-110 transition-all">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-white">Credit/Debit Card</p>
                      <p className="text-sm text-gray-400">Visa, Mastercard, or Amex</p>
                    </div>
                  </button>
                </div>
              ) : paymentMethod === 'paypal' ? (
                <div>
                  <button
                    onClick={() => setPaymentMethod(null)}
                    className="mb-4 text-[#58EEFA] hover:text-[#BA64D0] transition-colors flex items-center gap-2"
                  >
                    ← Back to Payment Methods
                  </button>
                  <div id={`paypal-button-container-${selectedTierIndex}`}></div>
                </div>
              ) : (
                <div>
                  <button
                    onClick={() => setPaymentMethod(null)}
                    className="mb-4 text-[#58EEFA] hover:text-[#BA64D0] transition-colors flex items-center gap-2"
                  >
                    ← Back to Payment Methods
                  </button>

                  <form onSubmit={handleCardPayment} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={cardDetails.cardName}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                        className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={cardDetails.email}
                        onChange={(e) => setCardDetails({ ...cardDetails, email: e.target.value })}
                        className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                    </div>

                    {/* Card Number */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Card Number</label>
                      <input
                        type="text"
                        placeholder="4532 1234 5678 9010"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim() })}
                        maxLength={19}
                        className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all font-mono"
                      />
                    </div>

                    {/* Expiry and CVV */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white font-semibold mb-2">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\D/g, '');
                            if (val.length >= 2) {
                              val = val.slice(0, 2) + '/' + val.slice(2, 4);
                            }
                            setCardDetails({ ...cardDetails, expiryDate: val });
                          }}
                          maxLength={5}
                          className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-white font-semibold mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })}
                          maxLength={4}
                          className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Address</label>
                      <input
                        type="text"
                        placeholder="123 Main Street"
                        value={cardDetails.address}
                        onChange={(e) => setCardDetails({ ...cardDetails, address: e.target.value })}
                        className="w-full bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                    </div>

                    {/* City, State, Zip */}
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="City"
                        value={cardDetails.city}
                        onChange={(e) => setCardDetails({ ...cardDetails, city: e.target.value })}
                        className="bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                      <input
                        type="text"
                        placeholder="State/Province"
                        value={cardDetails.state}
                        onChange={(e) => setCardDetails({ ...cardDetails, state: e.target.value })}
                        className="bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="ZIP Code"
                        value={cardDetails.zipCode}
                        onChange={(e) => setCardDetails({ ...cardDetails, zipCode: e.target.value })}
                        className="bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                      <input
                        type="text"
                        placeholder="Country"
                        value={cardDetails.country}
                        onChange={(e) => setCardDetails({ ...cardDetails, country: e.target.value })}
                        className="bg-black/40 border border-[#BA64D0]/30 focus:border-[#BA64D0] rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none transition-all"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full mt-6 py-4 bg-gradient-to-r from-[#BA64D0] to-[#5A2879] text-white font-bold rounded-full hover:shadow-2xl hover:shadow-[#BA64D0]/50 transition-all duration-300 hover:scale-105"
                    >
                      Pay ${isAnnual ? tiers[selectedTierIndex].price.annual : tiers[selectedTierIndex].price.monthly}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}