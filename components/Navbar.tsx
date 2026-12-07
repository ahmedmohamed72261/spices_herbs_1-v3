import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import api from '@/lib/api';
import { FiChevronDown, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, theme, setLanguage, toggleTheme } = useAppStore();
  const t = translations[language];
  const isEn = language === 'en';
  const router = useRouter();

  const [categories, setCategories] = useState<{ id: string; order: number; slug: string; label: string }[]>([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get('/categories');
        const data = res.data?.data || res.data || [];
        if (isMounted && Array.isArray(data)) {
          const slugToKey: Record<string, string> = {
            herbs: t.nav.herbs,
            spices: t.nav.spices,
            seeds: t.nav.seeds,
            'dried-flowers': t.nav.driedFlowers,
            'herbal-teas': t.nav.herbalTeas,
            botanicals: t.nav.botanicals,
          };
          setCategories(
            data
              .filter((c: any) => c.is_active !== false)
              .map((c: any) => ({
                id: c._id || c.id,
                order: c.order ?? 0,
                slug: c.slug,
                label: slugToKey[c.slug] || (isEn ? c.name_en : c.name_ar || c.name),
              }))
              .sort((a: any, b: any) => a.order - b.order)
          );
        }
      } catch {
        // fallback silently
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [language, t.nav, isEn]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/products', label: t.nav.products, dropdown: true },
    { href: '/certificates', label: t.nav.certificates },
    { href: '/team', label: t.nav.team },
    { href: '/faq', label: t.nav.faq },
    { href: '/service', label: t.nav.services },
    { href: '/contact', label: t.nav.contact },
  ];

  const useAdaptiveSurface = isScrolled || router.pathname !== '/';

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        useAdaptiveSurface
          ? 'bg-[#f4f8f5]/90 dark:bg-[#070b08]/90 backdrop-blur-2xl shadow-[0_8px_32px_rgba(15,56,34,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] border-b border-[#5B8C51]/20 dark:border-[#10b981]/20'
          : 'bg-gradient-to-b from-[#070b08]/85 via-[#070b08]/45 to-transparent backdrop-blur-[6px] border-b border-white/10'
      } ${language === 'ar' ? 'rtl' : ''}`}
    >
      <div className="max-w-[1260px] mx-auto px-6 lg:px-12 flex items-center justify-between gap-6 h-16 md:h-[72px]">
        {/* Falcon Herbs Logo + Wordmark */}
        <Link href="/" className="flex items-center gap-3 group text-decoration-none shrink-0">
          <div className="bg-white rounded-xl px-1.5 py-1 shadow-sm ring-1 ring-[#10b981]/40 group-hover:ring-[#34d399] transition-all">
            <img
              src="/assets/img/logo/falcon-herbs-logo.jpg"
              alt="Falcon Herbs"
              className="h-8 md:h-9 w-auto object-contain rounded-lg"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span
              className={`font-headline-sm text-sm font-extrabold tracking-wider uppercase ${
                useAdaptiveSurface ? 'text-[#0f2419] dark:text-white' : 'text-white'
              }`}
            >
              Falcon Herbs
            </span>
            <span
              className={`text-[10px] font-bold tracking-widest uppercase mt-0.5 ${
                useAdaptiveSurface ? 'text-[#059669] dark:text-[#34d399]' : 'text-[#34d399]'
              }`}
            >
              {isEn ? 'Egypt Export' : 'تصدير مصر'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 h-full">
          {navLinks.map((link) => (
            <div key={link.href} className="relative group flex items-center h-full">
              {link.dropdown ? (
                <div
                  className={`flex cursor-pointer items-center gap-1 text-[12px] font-bold transition-colors py-2 tracking-wider uppercase ${
                    useAdaptiveSurface
                      ? 'text-[#0f2419]/85 dark:text-white/85 hover:text-[#059669] dark:hover:text-[#34d399]'
                      : 'text-white/85 hover:text-[#34d399]'
                  }`}
                >
                  <span>{link.label}</span>
                  <FiChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />

                  <div
                    className={`invisible absolute top-full mt-2 w-52 rounded-2xl overflow-hidden bg-white/95 dark:bg-[#0a100c]/95 backdrop-blur-2xl border border-[#5B8C51]/25 dark:border-[#10b981]/25 shadow-2xl opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 ${
                      language === 'ar' ? 'right-0' : 'left-0'
                    }`}
                  >
                    <div className="py-2">
                      <Link
                        href="/products"
                        className="block px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase text-[#0f2419] dark:text-white hover:bg-[#10b981]/15 hover:text-[#059669] dark:hover:text-[#34d399] transition-colors border-b border-black/10 dark:border-white/10 mb-1"
                      >
                        {isEn ? 'All Products' : 'جميع المنتجات'}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${cat.id}`}
                          className="block px-5 py-2 text-[11px] font-semibold tracking-wider text-[#4a6355] dark:text-neutral-300 hover:bg-[#10b981]/15 hover:text-[#059669] dark:hover:text-[#34d399] transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  href={link.href}
                  className={`text-[12px] font-bold transition-colors py-2 tracking-wider uppercase border-b-2 ${
                    router.pathname === link.href
                      ? useAdaptiveSurface
                        ? 'border-[#059669] dark:border-[#34d399] text-[#059669] dark:text-[#34d399]'
                        : 'border-[#34d399] text-[#34d399]'
                      : useAdaptiveSurface
                      ? 'border-transparent text-[#0f2419]/80 dark:text-white/80 hover:text-[#059669] dark:hover:text-white'
                      : 'border-transparent text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              useAdaptiveSurface
                ? 'border-[#5B8C51]/30 dark:border-white/20 bg-white/70 dark:bg-white/10 text-[#0f2419] dark:text-white hover:border-[#059669] dark:hover:border-[#34d399] hover:text-[#059669] dark:hover:text-[#34d399]'
                : 'border-white/20 bg-white/10 text-white hover:border-[#34d399] hover:text-[#34d399]'
            }`}
            title="Change language"
          >
            <span className="font-bold text-xs">{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              useAdaptiveSurface
                ? 'border-[#5B8C51]/30 dark:border-white/20 bg-white/70 dark:bg-white/10 text-[#0f2419] dark:text-white hover:border-[#059669] dark:hover:border-[#34d399] hover:text-[#059669] dark:hover:text-[#34d399]'
                : 'border-white/20 bg-white/10 text-white hover:border-[#34d399] hover:text-[#34d399]'
            }`}
            title="Toggle theme"
          >
            {theme === 'light' ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center text-[11px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white hover:brightness-110 shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all tracking-widest font-extrabold uppercase"
          >
            {isEn ? 'Get Quote' : 'اطلب السعر'}
          </Link>
        </div>

        {/* Mobile Toggle & Actions */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className={`flex h-8 w-8 items-center justify-center rounded-full ${
              useAdaptiveSurface ? 'text-[#0f2419] dark:text-white hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'
            }`}
            title="Change language"
          >
            <span className="font-bold text-xs">{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            className={`flex h-8 w-8 items-center justify-center rounded-full ${
              useAdaptiveSurface ? 'text-[#0f2419] dark:text-white hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'
            }`}
            title="Toggle theme"
          >
            {theme === 'light' ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-2 ${useAdaptiveSurface ? 'text-[#0f2419] dark:text-white' : 'text-white'}`}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 bg-[#f4f8f5]/95 dark:bg-[#070b08]/95 backdrop-blur-2xl px-6 py-4"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.dropdown ? (
                    <div className="py-2">
                      <button
                        onClick={() => setIsProductsOpen(!isProductsOpen)}
                        className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0f2419] dark:text-white py-1"
                      >
                        <span>{link.label}</span>
                        <FiChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 pt-2 space-y-1.5 border-l-2 border-[#10b981]/40 ml-2 mt-1"
                          >
                            <Link
                              href="/products"
                              onClick={() => setIsMenuOpen(false)}
                              className="block py-1 text-xs font-bold text-[#059669] dark:text-[#34d399]"
                            >
                              {isEn ? 'All Products' : 'جميع المنتجات'}
                            </Link>
                            {categories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/products?category=${cat.id}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-1 text-xs text-[#4a6355] dark:text-neutral-300"
                              >
                                {cat.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2.5 text-xs font-bold uppercase tracking-wider ${
                        router.pathname === link.href ? 'text-[#059669] dark:text-[#34d399]' : 'text-[#0f2419] dark:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-3 w-full text-center py-3 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white text-xs font-extrabold uppercase tracking-wider"
              >
                {isEn ? 'Get Quote' : 'اطلب السعر'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
