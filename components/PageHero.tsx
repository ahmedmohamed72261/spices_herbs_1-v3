import { FC, ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  accentWord?: string;
  subtitle?: string;
  badge?: string;
  backgroundImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
}

const PageHero: FC<PageHeroProps> = ({
  title,
  accentWord,
  subtitle,
  badge,
  backgroundImage = '/images/hero-section.jpg',
  breadcrumbs = [],
  children,
}) => {
  const { language } = useAppStore();
  const isEn = language === 'en';
  const Chevron = isEn ? FiChevronRight : FiChevronLeft;

  return (
    <section
      className={`relative w-full pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#f4f8f5] dark:bg-[#070b08] text-[#0f2419] dark:text-white border-b border-[#d2e3d8] dark:border-[#1b2e22] ${
        isEn ? '' : 'rtl'
      }`}
    >
      {/* Subtle Background Photo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-20 scale-105"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f8f5]/90 via-[#f4f8f5]/80 to-[#f4f8f5] dark:from-[#070b08]/85 dark:via-[#070b08]/75 dark:to-[#070b08]" />

      {/* Architectural Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(16,185,129,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.25) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Emerald & Sage Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#10b981]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full bg-[#5B8C51]/15 blur-[130px]" />

      <div className="max-w-[1260px] mx-auto px-6 lg:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          {badge && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 backdrop-blur-xl text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669] dark:text-[#6ee7b7] mb-6 shadow-[0_0_20px_rgba(16,185,129,0.18)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] dark:bg-[#34d399] animate-pulse" />
              {badge}
            </div>
          )}

          <h1 className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] max-w-4xl">
            {title}{' '}
            {accentWord && (
              <span className="bg-gradient-to-r from-[#0f3822] via-[#10b981] to-[#5B8C51] dark:from-[#74c69d] dark:via-[#aed581] dark:to-[#e9c46a] bg-clip-text text-transparent">
                {accentWord}
              </span>
            )}
          </h1>

          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-[#4a6355] dark:text-neutral-300 max-w-2xl leading-relaxed font-normal">
              {subtitle}
            </p>
          )}

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] font-bold px-5 py-2.5 rounded-full glass-luxury text-[#4a6355] dark:text-neutral-300"
            >
              <Link href="/" className="hover:text-[#10b981] dark:hover:text-[#34d399] transition-colors">
                {isEn ? 'Home' : 'الرئيسية'}
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  <Chevron className="w-3.5 h-3.5 text-[#10b981]/70" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-[#10b981] dark:hover:text-[#34d399] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#059669] dark:text-[#34d399]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {children && <div className="mt-8 w-full">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
