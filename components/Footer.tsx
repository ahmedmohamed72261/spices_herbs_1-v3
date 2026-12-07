import { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import toast from 'react-hot-toast';
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FiArrowRight, FiSend } from 'react-icons/fi';

const Footer = () => {
  const { language } = useAppStore();
  const isEn = language === 'en';
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error(isEn ? 'Please enter your email' : 'يرجى إدخال بريدك الإلكتروني');
      return;
    }
    toast.success(isEn ? 'Thank you for subscribing!' : 'شكراً لاشتراكك في نشرتنا!');
    setEmail('');
  };

  return (
    <footer
      className={`relative bg-[#070b08] text-white overflow-hidden pt-20 pb-10 border-t border-[#10b981]/20 ${
        language === 'ar' ? 'rtl' : ''
      }`}
    >
      {/* Hero-Matched Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-[#10b981]/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 end-1/4 h-72 w-72 rounded-full bg-[#5B8C51]/15 blur-[130px]" />

      <div className="max-w-[1260px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="bg-white rounded-xl p-1.5 shadow-md ring-1 ring-[#10b981]/40">
                <img
                  src="/assets/img/logo/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs"
                  className="h-10 w-auto object-contain rounded-lg"
                />
              </div>
              <div>
                <div className="font-headline-sm text-lg font-extrabold tracking-wide text-white">
                  Falcon Herbs
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#34d399]">
                  {isEn ? "Nature's Goodness, Our Priority" : 'خيرات الطبيعة، أولويتنا'}
                </div>
              </div>
            </Link>

            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              {isEn
                ? 'We are dedicated to cultivating and exporting premium organic medicinal herbs, spices, legumes, and seeds to partners across the world with guaranteed quality.'
                : 'نحن ملتزمون بزراعة وتصدير أرقى الأعشاب الطبية والبهارات والبقوليات والبذور العضوية لشركائنا حول العالم بأعلى معايير الجودة والاعتماد.'}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: <FaFacebookF className="w-3.5 h-3.5" />, label: 'Facebook', href: '#' },
                { icon: <FaInstagram className="w-3.5 h-3.5" />, label: 'Instagram', href: '#' },
                { icon: <FaLinkedinIn className="w-3.5 h-3.5" />, label: 'LinkedIn', href: '#' },
                { icon: <FaYoutube className="w-3.5 h-3.5" />, label: 'YouTube', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:bg-[#10b981] hover:border-[#10b981] text-white/85 hover:text-[#070b08] flex items-center justify-center transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Contact Us */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#34d399]">
              {isEn ? 'Contact Us' : 'تواصل معنا'}
            </h4>
            <ul className="space-y-3.5 text-sm text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#10b981]/15 border border-[#10b981]/25 text-[#34d399] flex items-center justify-center shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="w-3.5 h-3.5" />
                </span>
                <span>{isEn ? 'Fayoum & Nile Delta, Egypt' : 'الفيوم ودلتا النيل، مصر'}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#10b981]/15 border border-[#10b981]/25 text-[#34d399] flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="w-3.5 h-3.5" />
                </span>
                <a href="tel:+2001021500622" className="hover:text-[#34d399] transition-colors" dir="ltr">
                  +20 102 150 0622
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#10b981]/15 border border-[#10b981]/25 text-[#34d399] flex items-center justify-center shrink-0">
                  <FaEnvelope className="w-3.5 h-3.5" />
                </span>
                <a href="mailto:info@falconherbseg.com" className="hover:text-[#34d399] transition-colors truncate">
                  info@falconherbseg.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#10b981]/15 border border-[#10b981]/25 text-[#34d399] flex items-center justify-center shrink-0">
                  <FaClock className="w-3.5 h-3.5" />
                </span>
                <span>{isEn ? 'Sun - Fri (08AM - 10PM)' : 'الأحد - الجمعة (08ص - 10م)'}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#34d399]">
              {isEn ? 'Quick Links' : 'روابط سريعة'}
            </h4>
            <ul className="space-y-3 text-sm text-neutral-300">
              {[
                { href: '/about', en: 'About Us', ar: 'من نحن' },
                { href: '/faq', en: "FAQ's", ar: 'الأسئلة الشائعة' },
                { href: '/products', en: 'Products', ar: 'منتجاتنا' },
                { href: '/certificates', en: 'Certificates', ar: 'الشهادات' },
                { href: '/service', en: 'Our Services', ar: 'خدماتنا' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#34d399] inline-flex items-center gap-2 transition-colors group"
                  >
                    <FiArrowRight
                      className={`w-3.5 h-3.5 text-[#34d399]/70 group-hover:translate-x-0.5 transition-transform ${
                        isEn ? '' : 'rotate-180'
                      }`}
                    />
                    <span>{isEn ? link.en : link.ar}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Frosted Glass Newsletter Card */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-[#10b981]/25 p-6 space-y-4 shadow-2xl">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#34d399]">
                {isEn ? 'Newsletter' : 'النشرة البريدية'}
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {isEn
                  ? 'Subscribe to receive seasonal harvest updates, COA reports & export offers.'
                  : 'اشترك لتصلك تحديثات المواسم وتقارير الجودة وعروض التصدير.'}
              </p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? 'Your Corporate Email' : 'بريدك الإلكتروني'}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-neutral-400 focus:outline-none focus:border-[#34d399] text-sm transition-colors"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 py-3 px-5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Subscribe Now' : 'اشترك الآن'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <Link href="/" className="text-white font-semibold hover:text-[#34d399] transition-colors">
              Falcon Herbs Egypt
            </Link>{' '}
            {isEn ? 'All Rights Reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Support' : 'الدعم'}
            </Link>
            <Link href="/certificates" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Compliance' : 'الاعتمادات'}
            </Link>
            <Link href="/about" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Privacy Policy' : 'سياسة الخصوصية'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
