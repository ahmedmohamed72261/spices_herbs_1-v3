import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import HeroFuturisticBotanicals from '@/components/HeroFuturisticBotanicals';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useAppStore } from '@/store';
import api from '@/lib/api';
import { oldProductsData, OldProduct } from '@/lib/oldProjectData';
import {
  FiArrowRight,
  FiGlobe,
  FiPlay,
  FiX,
} from 'react-icons/fi';
import { FaCertificate, FaHeadset, FaLeaf } from 'react-icons/fa';

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const stepTime = 20;
    const steps = Math.ceil(duration / stepTime);
    const stepVal = Math.ceil(target / steps);

    const timer = setInterval(() => {
      start = Math.min(start + stepVal, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const Home = () => {
  const { language } = useAppStore();
  const isEn = language === 'en';

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [products, setProducts] = useState<OldProduct[]>(oldProductsData);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await api.get('/products');
        const data = res.data?.data || res.data || [];
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch {
        // Fallback already set to oldProductsData
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const craftStages = [
    {
      num: '01',
      title_en: 'Nile Valley Cultivation',
      title_ar: 'زراعة وادي النيل',
      desc_en: 'Hand-harvested at peak essential oil maturity across audited Nile Delta & Fayoum farms.',
      desc_ar: 'حصاد يدوي في ذروة نضج الزيوت العطرية في مزارع الدلتا والفيوم المعتمدة.',
      image: '/images/about.jpg',
    },
    {
      num: '02',
      title_en: 'Optical Sortex & Steam',
      title_ar: 'الفرز الضوئي والتعقيم',
      desc_en: 'Laser color sorting, gravity separation, and natural steam sterilization with zero chemicals.',
      desc_ar: 'فرز بصري بالليزر وفصل بالجاذبية وتعقيم طبيعي بالبخار بدون أي كيماويات.',
      image: '/images/lab.jpg',
    },
    {
      num: '03',
      title_en: 'Lab COA & Global Dispatch',
      title_ar: 'التحليل والشحن الدولي',
      desc_en: 'Pre-shipment ISO 17025 lab testing, phytosanitary paperwork, and 48h sample dispatch.',
      desc_ar: 'اختبارات مختبر ISO 17025 وشهادات الحجر الزراعي وإرسال العينات خلال 48 ساعة.',
      image: '/assets/img/slider3.jpg',
    },
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? products.slice(0, 6)
      : products
        .filter((p: any) => {
          const cat = (p.category_en || p.category?.name_en || '').toLowerCase();
          const name = (p.name_en || p.name || '').toLowerCase();
          if (activeCategory === 'herbs') return cat.includes('herb') || name.includes('basil') || name.includes('mint') || name.includes('hibiscus');
          if (activeCategory === 'spices') return cat.includes('spice') || name.includes('thyme') || name.includes('cumin');
          if (activeCategory === 'seeds') return cat.includes('seed') || name.includes('anise') || name.includes('seed') || name.includes('fennel');
          return true;
        })
        .slice(0, 6);

  return (
    <Layout
      title={
        isEn
          ? 'Falcon Herbs - Organic Herbs, Spices & Seeds Exporter'
          : 'فالكون هيربس - مُصدر الأعشاب والتوابل والبذور العضوية'
      }
      description={
        isEn
          ? 'Discover organic herbs, spices, and seeds with Falcon Herbs. Sustainably grown, harvested, and exported worldwide.'
          : 'اكتشف الأعشاب والبهارات والبذور العضوية مع فالكون هيربس. زراعة وتجفيف وتصدير دولي معتمد.'
      }
    >
      {/* ══════════════════════════════════════════════════════════
          SECTION 1: ORIGINAL FUTURISTIC BOTANICALS HERO
      ══════════════════════════════════════════════════════════ */}
      <HeroFuturisticBotanicals />

      {/* ══════════════════════════════════════════════════════════
          SECTION 2: CREATIVE GLASSMORPHIC CAPABILITIES BENTO
      ══════════════════════════════════════════════════════════ */}
      <section className={`relative py-20 lg:py-24 bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? '' : 'rtl'}`}>
        <div className="mx-auto max-w-[1260px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Tile A (5 cols): Interactive 3-Stage Process Switcher */}
            <Reveal className="lg:col-span-5 flex">
              <div className="w-full rounded-[32px] bg-[#0f3822] dark:bg-[#0d1510] text-white p-7 sm:p-8 shadow-2xl border border-[#10b981]/25 dark:border-white/15 flex flex-col justify-between relative overflow-hidden">
                <div className="pointer-events-none absolute -top-16 -end-16 w-48 h-48 rounded-full bg-[#10b981]/25 blur-3xl" />

                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#34d399] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                    {isEn ? 'From Soil To Port' : 'من التربة إلى الميناء'}
                  </span>
                  <h2 className="font-headline-sm text-2xl sm:text-3xl font-extrabold text-white mb-5">
                    {isEn ? '3-Stage Quality Craft' : 'رحلة الجودة في 3 مراحل'}
                  </h2>

                  <div className="flex items-center gap-2 mb-6">
                    {craftStages.map((s, idx) => (
                      <button
                        key={s.num}
                        onClick={() => setActiveStage(idx)}
                        className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${activeStage === idx
                            ? 'bg-[#10b981] text-white shadow-md'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                      >
                        {s.num}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={craftStages[activeStage].num}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3"
                    >
                      <h3 className="text-lg font-bold text-[#34d399]">
                        {isEn ? craftStages[activeStage].title_en : craftStages[activeStage].title_ar}
                      </h3>
                      <p className="text-sm text-[#B8CBBF] leading-relaxed">
                        {isEn ? craftStages[activeStage].desc_en : craftStages[activeStage].desc_ar}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={craftStages[activeStage].image}
                      alt="Stage Preview"
                      className="w-12 h-12 rounded-xl object-cover border border-white/20"
                    />
                    <span className="text-xs font-bold text-white/80">
                      {isEn ? 'ISO 17025 Audited' : 'تدقيق ISO 17025'}
                    </span>
                  </div>
                  <Link
                    href="/service"
                    className="text-xs font-extrabold uppercase tracking-wider text-[#34d399] hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{isEn ? 'Process' : 'العمليات'}</span>
                    <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? '' : 'rotate-180'}`} />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Tile B (4 cols): Glassmorphic Heritage Story Card */}
            <Reveal delay={0.1} className="lg:col-span-4 flex">
              <div className="w-full rounded-[32px] glass-luxury p-4 flex flex-col justify-between group">
                <div className="relative aspect-[16/10] rounded-[22px] overflow-hidden bg-[#070b08]">
                  <img
                    src="/images/about.jpg"
                    alt="Falcon Herbs Heritage"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#143A22]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between text-white">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#34d399]">
                      {isEn ? '25+ Years Heritage' : '+25 عاماً من الخبرة'}
                    </span>
                    <span className="text-[11px] font-bold bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full">
                      99.8% {isEn ? 'Pure' : 'نقاء'}
                    </span>
                  </div>
                </div>

                <div className="p-3 pt-4 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white mb-2">
                      {isEn ? 'Falcon Herbs Egypt' : 'فالكون هيربس مصر'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                      {isEn
                        ? 'Connecting Egyptian organic growers with global tea, spice, and wellness brands via transparent COA documentation.'
                        : 'نربط المزارع العضوية المصرية بكبرى شركات الشاي والتوابل العالمية مع توثيق مخبري شفاف.'}
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#059669] dark:text-[#34d399] hover:text-[#0f3822] dark:hover:text-white transition-colors"
                  >
                    <span>{isEn ? 'Discover Our Story' : 'اكتشف قصتنا'}</span>
                    <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? '' : 'rotate-180'}`} />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Tile C (3 cols): Emerald Dispatch & Impact Card */}
            <Reveal delay={0.2} className="lg:col-span-3 flex">
              <div className="w-full rounded-[32px] bg-gradient-to-br from-[#5B8C51] to-[#10b981] text-white p-7 shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="pointer-events-none absolute -bottom-10 -start-10 w-36 h-36 rounded-full bg-white/15 blur-2xl" />
                <div className="space-y-6 relative z-10">
                  <div>
                    <div className="font-headline-lg text-4xl font-extrabold">
                      <CountUp target={1500} suffix="+" />
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/80 mt-1">
                      {isEn ? 'Containers Shipped' : 'شحنة تصديرية مكتملة'}
                    </div>
                  </div>
                  <div className="h-px bg-white/20" />
                  <div>
                    <div className="font-headline-lg text-4xl font-extrabold">
                      <CountUp target={50} suffix="+" />
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/80 mt-1">
                      {isEn ? 'Export Destinations' : 'دولة حول العالم'}
                    </div>
                  </div>
                  <div className="h-px bg-white/20" />
                  <div className="text-xs font-medium text-white/90 leading-relaxed">
                    {isEn
                      ? 'Direct air-courier sample dispatch within 48 hours.'
                      : 'إرسال عينات الشحن الجوي المباشر خلال 48 ساعة.'}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#070b08] hover:bg-[#d1fae5] py-3 px-4 text-xs font-extrabold uppercase tracking-wider transition shadow-md"
                >
                  <span>{isEn ? 'Request Sample' : 'اطلب عينة'}</span>
                  <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? '' : 'rotate-180'}`} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3: CURATED BOTANICAL SHOWCASE (PRODUCTS)
      ══════════════════════════════════════════════════════════ */}
      <section className={`w-full py-20 lg:py-28 bg-[#e8f1eb]/75 dark:bg-[#0a100c] border-y border-[#5B8C51]/15 dark:border-white/10 transition-colors ${isEn ? '' : 'rtl'}`}>
        <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block mb-2">
                {isEn ? 'Export Portfolio' : 'تشكيلة التصدير'}
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f2419] dark:text-white tracking-tight">
                {isEn ? 'Curated Botanicals' : 'أجود المحاصيل المصرية'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 flex-wrap p-1.5 rounded-full glass-luxury shadow-sm self-start lg:self-auto">
              {[
                { id: 'all', label_en: 'All', label_ar: 'الكل' },
                { id: 'herbs', label_en: 'Herbs', label_ar: 'أعشاب' },
                { id: 'spices', label_en: 'Spices', label_ar: 'توابل' },
                { id: 'seeds', label_en: 'Seeds', label_ar: 'بذور' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeCategory === cat.id
                      ? 'bg-[#10b981] text-white shadow-md'
                      : 'text-[#4a6355] dark:text-neutral-300 hover:text-[#059669] dark:hover:text-[#34d399]'
                    }`}
                >
                  {isEn ? cat.label_en : cat.label_ar}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence>
              {filteredProducts.map((prod: any, idx) => {
                const prodId = prod._id || prod.id || idx;
                const prodName = isEn ? prod.name_en || prod.name : prod.name_ar || prod.name || prod.name_en;
                const prodCat = isEn ? prod.category_en || prod.category?.name_en || 'Botanical' : prod.category_ar || prod.category?.name_ar || 'أعشاب';
                const prodImg = prod.image || '/images/product/BASIL.jpg';
                const prodDesc = isEn ? prod.description_en || prod.short_description_en || '' : prod.description_ar || prod.short_description_ar || '';

                return (
                  <motion.div
                    key={prodId}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="glass-luxury group rounded-[28px] overflow-hidden hover:border-[#34d399]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col p-3.5"
                  >
                    <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                      <img
                        src={prodImg}
                        alt={prodName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <button
                        onClick={() => setPreviewImage(prodImg)}
                        className="absolute top-3 end-3 w-9 h-9 rounded-full bg-[#070b08]/75 hover:bg-[#10b981] text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                        title={isEn ? 'View Image' : 'تكبير الصورة'}
                      >
                        <FiGlobe className="w-4 h-4" />
                      </button>
                      <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#10b981] text-white shadow-sm">
                        {prodCat}
                      </span>
                    </div>

                    <div className="pt-5 px-2 pb-1 flex flex-col flex-1 justify-between">
                      <div>
                        <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white mb-1.5 group-hover:text-[#059669] dark:group-hover:text-[#34d399] transition-colors">
                          <Link href={`/products/${prodId}`}>{prodName}</Link>
                        </h3>
                        {prodDesc && (
                          <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 line-clamp-2 leading-relaxed mb-5">
                            {prodDesc}
                          </p>
                        )}
                      </div>

                      <div className="pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                        <Link
                          href={`/products/${prodId}`}
                          className="text-[#059669] dark:text-[#34d399] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:text-[#0f3822] dark:hover:text-white transition-colors"
                        >
                          <span>{isEn ? 'View Details' : 'تفاصيل المنتج'}</span>
                          <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? '' : 'rotate-180'}`} />
                        </Link>
                        <Link
                          href="/contact"
                          className="px-4 py-1.5 rounded-full bg-[#10b981]/15 hover:bg-[#10b981] text-[#059669] dark:text-[#34d399] hover:text-white text-xs font-extrabold transition-all"
                        >
                          {isEn ? 'Inquire' : 'طلب تسعير'}
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:-translate-y-0.5"
            >
              <span>{isEn ? 'View All Botanicals' : 'تصفح جميع المنتجات'}</span>
              <FiArrowRight className={`w-4 h-4 ${isEn ? '' : 'rotate-180'}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4: INTERACTIVE HARVEST FILM & QUALITY ATELIER
      ══════════════════════════════════════════════════════════ */}
      <section className={`w-full py-20 lg:py-28 bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? '' : 'rtl'}`}>
        <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-[32px] glass-luxury p-3 shadow-2xl">
                <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#070b08] group">
                  <img
                    src="/images/lab.jpg"
                    alt={isEn ? 'Quality & Processing Lab' : 'مختبر الجودة والمعالجة'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#070b08]/45 flex items-center justify-center">
                    <button
                      onClick={() => setIsVideoModalOpen(true)}
                      className="relative w-20 h-20 rounded-full bg-[#10b981] hover:bg-white text-white hover:text-[#143A22] flex items-center justify-center shadow-2xl transition-all hover:scale-110"
                      aria-label="Play Harvest Film"
                    >
                      <span className="absolute inset-0 rounded-full bg-[#10b981] animate-ping opacity-30" />
                      <FiPlay className="w-7 h-7 fill-current ml-1" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 start-4 end-4 rounded-2xl bg-white/90 dark:bg-[#070b08]/90 backdrop-blur-xl px-4 py-3 flex items-center justify-between border border-white/60 dark:border-white/15">
                    <span className="text-xs font-extrabold text-[#0f2419] dark:text-white uppercase tracking-wider">
                      ISO 22000 · HACCP · EU Organic
                    </span>
                    <Link
                      href="/certificates"
                      className="text-xs font-extrabold text-[#059669] dark:text-[#34d399] hover:underline"
                    >
                      {isEn ? 'Certificates →' : 'الشهادات ←'}
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block">
                {isEn ? 'Export Excellence' : 'التميز في التصدير'}
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white leading-tight">
                {isEn ? 'Zero-Compromise Botanical Purity' : 'نقاء نباتي بدون أي تنازلات'}
              </h2>

              {[
                {
                  icon: FaCertificate,
                  title: isEn ? 'Zero-Chemical Steam Sterilization' : 'تعقيم بالبخار خالٍ من الكيماويات',
                  desc: isEn
                    ? 'Meets strict European microbiological limits while preserving volatile oils.'
                    : 'يطابق المعايير الأوروبية الصارمة مع الحفاظ الكامل على الزيوت العطرية.',
                },
                {
                  icon: FaLeaf,
                  title: isEn ? 'Full Farm-to-Container Traceability' : 'تتبع كامل من المزرعة للحاوية',
                  desc: isEn
                    ? 'Every lot ships with COA, EUR.1, Phytosanitary, and Origin certificates.'
                    : 'تُشحن كل دفعة مع شهادات التحليل والمنشأ والحجر الزراعي.',
                },
                {
                  icon: FaHeadset,
                  title: isEn ? 'Custom Cuts & Private-Label Packing' : 'تقطيع مخصص وتعبئة خاصة',
                  desc: isEn
                    ? 'Whole leaves, TBC tea-cut, crushed, or fine powder in bulk sacks or retail packs.'
                    : 'أوراق كاملة، قص شاي، مجروش، أو بودرة في عبوات جملة أو تجزئة.',
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="glass-luxury p-5 rounded-[24px] flex items-start gap-4 hover:-translate-y-1 transition-transform">
                      <div className="w-12 h-12 rounded-2xl bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-[#10b981] text-white flex items-center justify-center transition-all"
                aria-label="Close Video"
              >
                <FiX className="w-6 h-6" />
              </button>
              <div className="aspect-video w-full bg-black">
                <video src="/assets/img/slider1.mp4" controls autoPlay className="w-full h-full object-contain" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-pointer"
          >
            <div className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              <button
                onClick={() => setPreviewImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#10b981] text-white flex items-center justify-center transition-all"
              >
                <FiX className="w-6 h-6" />
              </button>
              <img src={previewImage} alt="Product Preview" className="w-full h-full object-contain max-h-[80vh]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Home;
