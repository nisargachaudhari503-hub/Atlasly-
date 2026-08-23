/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { translations, LanguageCode } from '../utils/translation';
import { Mail, ArrowRight, Instagram, Twitter, Facebook, Globe, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import AtlaslyLogo from './AtlaslyLogo';

interface FooterProps {
  lang: LanguageCode;
}

export default function Footer({ lang }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const t = translations[lang] || translations.en;

  const faqs = [
    {
      q: lang === 'hi' ? 'क्या एटलास्ली यात्रा कार्यक्रम पूरी तरह से अनुकूलन योग्य हैं?' : 'Are Atlasly itineraries fully customizable?',
      a: lang === 'hi'
        ? 'हाँ! आप हमारे इंटरैक्टिव एआई ट्रिप प्लानर पर गतिविधियों को खींच और छोड़ सकते हैं, नए स्थान जोड़ सकते हैं, अवांछित स्थानों को हटा सकते हैं और अपने मार्ग को अनुकूलित कर सकते हैं।'
        : 'Absolutely! You can drag and drop items in your AI itinerary timeline, add custom expenses, delete unwanted stops, and reorder days to tailor your route exactly to your desires.',
    },
    {
      q: lang === 'hi' ? 'एआई बजट योजनाकार लागत का अनुमान कैसे लगाता है?' : 'How does the AI Budget Planner estimate costs?',
      a: lang === 'hi'
        ? 'हमारा एआई आपके पसंदीदा शैली और गंतव्य के आधार पर वास्तविक समय की होटल श्रेणियों, स्थानीय परिवहन दरों, प्रसिद्ध भोजन स्थलों और आकर्षण टिकटों का विश्लेषण करता है।'
        : 'Our AI analyzes current regional hotel averages, street food guides, local transit rates, and attraction tickets based on your selected travel style to generate a highly realistic breakdown of your expenses.',
    },
    {
      q: lang === 'hi' ? 'क्या मैं ऑफ़लाइन उपयोग के लिए अपने यात्रा कार्यक्रम प्रिंट या निर्यात कर सकता हूँ?' : 'Can I print or export my itineraries for offline use?',
      a: lang === 'hi'
        ? 'हाँ! आप अपने डैशबोर्ड में किसी भी यात्रा गाइड को "प्रिंट करने योग्य पीडीएफ" के रूप में डाउनलोड कर सकते हैं। यह मुद्रण के लिए खूबसूरती से स्वरूपित है।'
        : 'Yes! Any travel plan saved to your dashboard can be exported as an elegant, highly structured printable PDF guide. All maps, packing lists, and day plans will scale perfectly for direct printing or local saving.',
    },
    {
      q: lang === 'hi' ? 'क्या वीज़ा और सुरक्षा सलाह हमेशा अद्यतित रहती है?' : 'Are the visa and safety details up to date?',
      a: lang === 'hi'
        ? 'हाँ, हम लगातार प्रमुख आधिकारिक स्रोतों से जानकारी अद्यतन करते हैं। हालाँकि, हम हमेशा प्रस्थान से पहले दूतावास की जाँच करने की सलाह देते हैं।'
        : 'Yes, we update our destinations database constantly. However, travel rules evolve rapidly. We recommend utilizing our live AI Concierge chatbot or consulting local consulate websites before formal departures.',
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-[#ebe4d6] border-t border-[#ded6c5] transition-colors dark:bg-[#141210] dark:border-stone-900">
      
      {/* FAQ & Newsletter Section */}
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#ded6c5] dark:border-stone-900">
        
        {/* Collapsible FAQ Accordion */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-stone-500" />
            <h3 className="font-sans text-xl font-bold tracking-tight text-stone-900 dark:text-white">
              {t.faqTitle}
            </h3>
          </div>
          
          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-xl border border-[#e0d7c5] bg-[#fbf9f4] p-4 transition-colors dark:border-stone-800 dark:bg-stone-900"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left font-sans text-sm font-semibold text-stone-800 dark:text-stone-200 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-stone-400" /> : <ChevronDown className="h-4 w-4 text-stone-400" />}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Newsletter Form */}
        <div className="lg:col-span-5 flex flex-col justify-center rounded-2xl bg-stone-900 p-8 text-white dark:bg-[#fbf9f4] dark:text-stone-950 shadow-md">
          <h4 className="font-sans text-lg font-bold tracking-tight">
            {t.newsletterTitle}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-stone-300 dark:text-stone-600">
            {t.newsletterSub}
          </p>
          
          <form onSubmit={handleSubscribe} className="relative mt-6">
            <input
              type="email"
              required
              placeholder="Enter your luxury email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full bg-white/10 border border-white/20 py-3.5 pl-4 pr-12 text-xs font-medium outline-none transition-all placeholder:text-stone-400 focus:border-white focus:bg-white/15 dark:bg-stone-200/60 dark:border-stone-300 dark:text-stone-900"
            />
            <button 
              type="submit" 
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-stone-950 hover:bg-stone-100 transition-colors dark:bg-stone-950 dark:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {subscribed && (
            <span className="mt-3.5 text-[11px] font-semibold text-emerald-400 animate-pulse">
              Thank you! You are now subscribed to our secret travel catalog.
            </span>
          )}
        </div>

      </div>

      {/* Corporate Links, Social & Copyright */}
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-stone-500 dark:text-stone-400">
        
        {/* Left copyright and Brand */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <AtlaslyLogo size="sm" showWordmark={true} showTagline={false} />
          <span className="text-stone-500 dark:text-stone-400">© 2026. Crafted for nostalgic &amp; luxurious explorers worldwide.</span>
        </div>

        {/* Center legal links */}
        <div className="flex items-center gap-6 font-medium">
          <a href="#" className="hover:text-stone-900 dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-stone-900 dark:hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-stone-900 dark:hover:text-white transition-colors">Contact Us</a>
          <a href="#" className="hover:text-stone-900 dark:hover:text-white transition-colors">FAQS</a>
        </div>

        {/* Right social handles */}
        <div className="flex items-center gap-4">
          <a href="#" className="p-2 rounded-full border border-[#ded6c5] hover:border-stone-900 hover:text-stone-900 dark:border-stone-800 dark:hover:border-white dark:hover:text-white transition-all">
            <Instagram className="h-4.5 w-4.5" />
          </a>
          <a href="#" className="p-2 rounded-full border border-[#ded6c5] hover:border-stone-900 hover:text-stone-900 dark:border-stone-800 dark:hover:border-white dark:hover:text-white transition-all">
            <Twitter className="h-4.5 w-4.5" />
          </a>
          <a href="#" className="p-2 rounded-full border border-[#ded6c5] hover:border-stone-900 hover:text-stone-900 dark:border-stone-800 dark:hover:border-white dark:hover:text-white transition-all">
            <Facebook className="h-4.5 w-4.5" />
          </a>
        </div>

      </div>

    </footer>
  );
}
