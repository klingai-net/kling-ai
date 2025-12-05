import { FileText, AlertTriangle, CheckCircle2, Scale, Shield, XCircle, Sparkles, Heart, Aperture } from 'lucide-react';

export default function Terms() {

  const sections = [
    {
      icon: FileText,
      title: 'Interpretation and Definitions',
      content: [
        'The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.',
        'For the purposes of these Terms and Conditions:',
        'Affiliate means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.',
        'Country refers to: Sri Lanka',
        'Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to kling-ai.net.',
        'Device means any device that can access the Service such as a computer, a cell phone or a digital tablet.',
        'Service refers to the Website.',
        'Terms and Conditions (also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service. This Terms and Conditions agreement has been created with the help of the Terms and Conditions Generator.',
        'Third-party Social Media Service means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.',
        'Website refers to kling-ai.net, accessible from https://kling-ai.net/.',
        'You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.'
      ],
    },
    {
      icon: CheckCircle2,
      title: 'Acknowledgment',
      content: [
        'These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.',
        'Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.',
        'By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.',
        'You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.',
        'Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your personal information when You use the Application or the Website and tells You about Your privacy rights and how the law protects You. Please read Our Privacy Policy carefully before using Our Service.'
      ],
    },
    {
      icon: Aperture,
      title: 'Links to Other Websites',
      content: [
        'Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.',
        'The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.',
        'We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.'
      ],
    },
    {
      icon: XCircle,
      title: 'Termination',
      content: [
        'We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.',
        'Upon termination, Your right to use the Service will cease immediately.'
      ],
    },
    {
      icon: Scale,
      title: 'Limitation of Liability',
      content: [
        'Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven\'t purchased anything through the Service.',
        'To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.',
        'Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party\'s liability will be limited to the greatest extent permitted by law.'
      ],
    },
    {
      icon: AlertTriangle,
      title: '"AS IS" and "AS AVAILABLE" Disclaimer',
      content: [
        'The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.',
        'Without limiting the foregoing, neither the Company nor any of the company\'s provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.',
        'Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.'
      ],
    },
    {
      icon: Shield,
      title: 'Governing Law',
      content: [
        'The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.'
      ],
    },
    {
      icon: Scale,
      title: 'Disputes Resolution',
      content: [
        'If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.'
      ],
    },
    {
      icon: Heart,
      title: 'For European Union (EU) Users',
      content: [
        'If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.'
      ],
    },
    {
      icon: Shield,
      title: 'United States Legal Compliance',
      content: [
        'You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.'
      ],
    },
    {
      icon: FileText,
      title: 'Severability and Waiver',
      content: [
        'Severability: If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.',
        'Waiver: Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party\'s ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.'
      ],
    },
    {
      icon: FileText,
      title: 'Translation Interpretation',
      content: [
        'These Terms and Conditions may have been translated if We have made them available to You on our Service.',
        'You agree that the original English text shall prevail in the case of a dispute.'
      ],
    },
    {
      icon: AlertTriangle,
      title: 'Changes to These Terms and Conditions',
      content: [
        'We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days\' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.',
        'By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.'
      ],
    },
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
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-fade-in-delay { animation: fade-in-delay 1s ease-out 0.5s forwards; }
        .animate-slide-up { animation: slide-up 1s ease-out forwards; }
        .animate-highlight { animation: highlight 2s infinite; }
        .animate-pulse-subtle { animation: pulse-subtle 2s infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 2s infinite; }
        .animate-wave { animation: wave 3s ease-in-out infinite; }
        .animate-shift { animation: shift 20s linear infinite; }
        .parallax { transform: translateZ(0); will-change: transform; }
        .glow { box-shadow: 0 0 20px rgba(186, 100, 208, 0.5); }
        .glow-cyan { box-shadow: 0 0 20px rgba(88, 238, 250, 0.5); }
        .gradient-text { background: linear-gradient(135deg, #BA64D0, #58EEFA, #5A2879); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#BA64D0]/20 via-black/80 to-[#58EEFA]/20 parallax">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-[#BA64D0] rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-[#58EEFA] rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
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
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="wave-terms" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path
                  d="M0 50 Q 25 30, 50 50 T 100 50"
                  fill="none"
                  stroke="#58EEFA"
                  strokeWidth="2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wave-terms)" className="animate-shift" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center shadow-2xl glow group-hover:rotate-180 transition-all duration-1000">
              <Scale className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-delay">
            <span className="inline-block animate-glitch gradient-text">Terms & Conditions</span>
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

          <p className="text-xl text-gray-300 mb-4 animate-fade-in-delay">
            Please read these terms and conditions carefully before using Our Service.
          </p>
          <p className="text-sm text-gray-500 animate-fade-in-delay">Last updated: November 24, 2025</p>
        </div>
      </section>

      {/* Main Content Section */}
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-12">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="group bg-black/40 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-[#BA64D0]/20 hover:shadow-[0_0_40px_rgba(186,100,208,0.3)] transition-all duration-700 animate-slide-up"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="flex items-start gap-6 mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#58EEFA] to-[#BA64D0] flex items-center justify-center flex-shrink-0 shadow-xl glow group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <section.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold gradient-text mb-6 group-hover:text-[#BA64D0] transition-colors">{section.title}</h2>
                    <ul className="space-y-4">
                      {section.content.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${itemIdx * 100}ms` }}>
                          <div className="w-2 h-2 rounded-full bg-[#BA64D0] flex-shrink-0 mt-2 animate-pulse-subtle glow"></div>
                          <span className="text-gray-400 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#BA64D0]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
              </div>
            ))}
          </div>

          <div className="mt-16 space-y-8">
            <div className="bg-gradient-to-br from-[#5A2879] to-[#2a0f3a] rounded-3xl p-12 text-white border border-[#BA64D0]/20 animate-slide-up" style={{ animationDelay: '1200ms' }}>
              <h2 className="text-3xl font-bold mb-6 gradient-text">Contact Us</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                If you have any questions about these Terms and Conditions, You can contact us:
              </p>
              <div className="space-y-3">
                <p className="flex items-center gap-3 animate-fade-in-up">
                  <span className="font-bold text-[#58EEFA]">By email:</span>
                  <span className="text-gray-400">support@kling-ai.net</span>
                </p>
                <p className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                  <span className="font-bold text-[#58EEFA]">By phone:</span>
                  <span className="text-gray-400">+94777528162</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}