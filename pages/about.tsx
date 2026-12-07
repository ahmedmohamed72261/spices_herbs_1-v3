import React from "react";
import Link from "next/link";
import { FiArrowRight, FiAward, FiCheckCircle, FiGlobe, FiShield, FiStar } from "react-icons/fi";
import { FaLeaf, FaSeedling, FaShippingFast } from "react-icons/fa";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldTestimonialsData } from "@/lib/oldProjectData";

export default function AboutPage() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const pillars = [
    {
      icon: FaLeaf,
      title: isEn ? "Vision" : "الرؤية",
      desc: isEn
        ? "Make sustainable Egyptian botanicals the industry standard, not the exception."
        : "جعل النباتات الطبية والأعشاب المستدامة معياراً أساسياً في الصناعة وليست مجرد استثناء.",
    },
    {
      icon: FaSeedling,
      title: isEn ? "Mission" : "الرسالة",
      desc: isEn
        ? "Build resilient supply chains with smallholder and large-scale farms. Validate quality using measurable, repeatable methods."
        : "بناء سلاسل إمداد مرنة ومستدامة بالتعاون مع المزارع، والتحقق من الجودة بأعلى المعايير المخبرية الدقيقة.",
    },
    {
      icon: FiShield,
      title: isEn ? "Values" : "القيم",
      desc: isEn
        ? "Transparency • Stewardship • Craft • Reliability"
        : "الشفافية المطلقة • حماية البيئة والاستدامة • الإتقان والحرفية • الموثوقية",
    },
  ];

  const stats = [
    { icon: FaShippingFast, value: "1500+", label: isEn ? "Projects Delivered" : "شحنة ومشروع تم تسليمه" },
    { icon: FiGlobe, value: "250+", label: isEn ? "Global Clients" : "عميل دولي حول العالم" },
    { icon: FaSeedling, value: "120+", label: isEn ? "Partner Farmers" : "مزارع شريك معتمد" },
    { icon: FiAward, value: "50+", label: isEn ? "Export Destinations" : "دولة ووجهة تصدير" },
  ];

  return (
    <Layout
      title={isEn ? "About Us - Falcon Herbs" : "من نحن - فالكون هيربس"}
      description={
        isEn
          ? "Learn about Falcon Herbs, our mission, vision, and decades of expertise in organic herbs, spices, and seeds."
          : "تعرف على فالكون هيربس، رسالتنا ورؤيتنا وخبرتنا الطويلة في تصدير الأعشاب الطبية والبهارات والبذور العضوية."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "25+ Years Of Botanical Heritage" : "أكثر من 25 عاماً من الخبرة"}
          title={isEn ? "About" : "عن"}
          accentWord={isEn ? "Falcon Herbs" : "فالكون هيربس"}
          subtitle={
            isEn
              ? "Farmers at heart, technologists by design — connecting fertile Egyptian valleys with global tea, spice, and wellness brands."
              : "مزارعون في الصميم وتقنيون بالتصميم — نربط الوديان المصرية الخصبة بكبرى العلامات العالمية."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "About Us" : "من نحن" },
          ]}
        />

        {/* ── Story & Heritage Bento ─────────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Visual Collage */}
              <div className="lg:col-span-6 relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-luxury p-2.5 rounded-[28px] overflow-hidden">
                    <img
                      src="/assets/img/about/01.jpg"
                      alt="Falcon Herbs Farm"
                      className="w-full h-72 sm:h-80 object-cover rounded-[20px]"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="glass-luxury p-2 rounded-[24px] overflow-hidden">
                      <img
                        src="/assets/img/about/02.jpg"
                        alt="Herb Processing"
                        className="w-full h-36 sm:h-40 object-cover rounded-[18px]"
                      />
                    </div>
                    <div className="glass-luxury p-2 rounded-[24px] overflow-hidden">
                      <img
                        src="/assets/img/about/03.jpg"
                        alt="Organic Harvest"
                        className="w-full h-36 sm:h-40 object-cover rounded-[18px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:start-6 rounded-2xl bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white px-6 py-4 shadow-2xl flex items-center gap-4">
                  <span className="font-headline-lg text-3xl sm:text-4xl font-extrabold">25+</span>
                  <span className="text-xs font-bold uppercase tracking-wider leading-tight">
                    {isEn ? "Years Of\nExport Excellence" : "عاماً من\nالريادة التصديرية"}
                  </span>
                </div>
              </div>

              {/* Narrative + Pillars */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block">
                  {isEn ? "Our Identity" : "هويتنا"}
                </span>
                <h2 className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white leading-tight">
                  {isEn
                    ? "Farmers at Heart, Technologists by Design"
                    : "مزارعون في الصميم، تقنيون بالتصميم"}
                </h2>
                <p className="text-sm sm:text-base text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                  {isEn
                    ? "Falcon Herbs blends regenerative agriculture with validated laboratory processes to produce botanical ingredients that meet strict EU and USDA compliance. From Fayoum and Minya farms to 50+ international ports, we export premium medicinal herbs, spices, and organic seeds."
                    : "تمزج فالكون هيربس بين الزراعة المتجددة والعمليات المخبرية المعتمدة لإنتاج مكونات نباتية تلبي أشد معايير الامتثال الأوروبية والأمريكية. من مزارع الفيوم والمنيا إلى أكثر من 50 ميناءً دولياً، نصدر أجود الأعشاب الطبية والتوابل والبذور العضوية."}
                </p>

                <div className="space-y-3.5 pt-2">
                  {pillars.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="glass-luxury p-4 sm:p-5 rounded-2xl flex items-start gap-4"
                      >
                        <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-headline-sm text-base font-bold text-[#0f2419] dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 mt-1 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-widest shadow-lg transition-all"
                  >
                    <span>{isEn ? "Explore Our Products" : "تصفح منتجاتنا"}</span>
                    <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats Band ─────────────────────────────────────── */}
        <section className="py-14 bg-[#e8f1eb]/75 dark:bg-[#0a100c] border-y border-[#5B8C51]/15 dark:border-white/10">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div
                    key={idx}
                    className="glass-luxury rounded-[24px] p-6 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white">
                      {st.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4a6355] dark:text-neutral-300 mt-1">
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Testimonials ───────────────────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block mb-2">
                {isEn ? "Global Partners" : "آراء شركائنا"}
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white">
                {isEn ? "What Our Clients Say" : "ماذا يقول عملاؤنا عنا"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {oldTestimonialsData.map((testi, idx) => (
                <div
                  key={idx}
                  className="glass-luxury rounded-[28px] p-7 flex flex-col justify-between gap-6"
                >
                  <p className="text-sm sm:text-base text-[#0f2419] dark:text-neutral-200 leading-relaxed italic">
                    &ldquo;{isEn ? testi.quote : testi.quote_ar}&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={testi.image}
                        alt={testi.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#10b981]/40"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-[#0f2419] dark:text-white">
                          {testi.name}
                        </h4>
                        <p className="text-xs text-[#4a6355] dark:text-neutral-400">
                          {testi.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[#d6b161]">
                      {[...Array(testi.rating)].map((_, i) => (
                        <FiStar key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
