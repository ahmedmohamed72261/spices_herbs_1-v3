import React from "react";
import Link from "next/link";
import { FiArrowRight, FiBox, FiCheckCircle, FiGlobe, FiLayers, FiShield, FiTruck } from "react-icons/fi";
import { FaLeaf, FaMicroscope, FaSeedling } from "react-icons/fa";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldServicesData } from "@/lib/oldProjectData";

export default function ServicePage() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const technicalServices = [
    {
      title_en: "End-to-End Export Management",
      title_ar: "إدارة التصدير الشاملة من البداية للنهاية",
      desc_en: "Vendor qualification, sampling, contracting, documentation, and dedicated post-shipment support.",
      desc_ar: "تأهيل الموردين وإرسال العينات والتوثيق القانوني والصحي ومتابعة الشحنات حتى الوصول.",
      icon: FiTruck,
    },
    {
      title_en: "Precision Cutting & Milling",
      title_ar: "التقطيع والجرش والطحن الدقيق",
      desc_en: "Herbal tea cuts, flakes, granules, and ultra-fine powders optimized for capsules or blends.",
      desc_ar: "تقطيع مخصص لأكياس الشاي (TBC)، رقائق، حبيبات، ومساحيق دقيقة مناسبة للكبسولات والخلطات.",
      icon: FiLayers,
    },
    {
      title_en: "Bespoke Blending Services",
      title_ar: "خلطات الأعشاب والبهارات الحصرية",
      desc_en: "Create bespoke herbal or spice blends with consistent ratios, NDAs, and batch production records.",
      desc_ar: "تصنيع خلطات عشبية وبهارات خاصة وفق نسب دقيقة مع توقيع اتفاقيات الحفاظ على سرية التركيبات.",
      icon: FaLeaf,
    },
    {
      title_en: "Sensory & Color Standardization",
      title_ar: "توحيد اللون والنكهة والخواص الحسية",
      desc_en: "Maintain vibrant green color, aroma profiles, and volatile essential oils across harvests.",
      desc_ar: "الحفاظ على اللون الأخضر الزاهي وقوة الرائحة العطرية ونسبة الزيوت الطيارة عبر المواسم.",
      icon: FaSeedling,
    },
    {
      title_en: "Micro & Residue Compliance",
      title_ar: "الامتثال الميكروبيولوجي ومتبقيات المبيدات",
      desc_en: "Rigorous pathogen screens (Salmonella, E. coli), TPC, yeast/mold, and heavy metal testing with official CoA.",
      desc_ar: "فحوصات معملية دورية للبكتيريا والفطريات والمعادن الثقيلة ومتبقيات المبيدات مع شهادات التحليل الرسمية.",
      icon: FaMicroscope,
    },
    {
      title_en: "Packaging Engineering",
      title_ar: "هندسة وحلول التعبئة المتقدمة",
      desc_en: "Barrier selection, nitrogen flushing, oxygen/moisture protection, and high-strength export bulk bags.",
      desc_ar: "أكياس عازلة للرطوبة والأكسجين مع الحقن بالنيتروجين وأكياس كرافت متعددة الطبقات لحماية الشحنات.",
      icon: FiBox,
    },
    {
      title_en: "Label & Artwork Support",
      title_ar: "دعم التصميم والملصقات التجارية",
      desc_en: "Print-ready dielines, barcode generation, multi-language localization, and regulatory compliance.",
      desc_ar: "قوالب طباعة جاهزة، توليد الباركود، وترجمة الملصقات لتتوافق مع اللوائح الجمركية لبلد الوصول.",
      icon: FiCheckCircle,
    },
    {
      title_en: "Freight Optimization",
      title_ar: "تحسين تكاليف وشحن الحاويات",
      desc_en: "Container cube utilization, temperature control, ocean & air logistics, and Incoterms guidance (FOB, CIF, CFR).",
      desc_ar: "استغلال مساحات الحاويات والشحن الجوي والبحري والتوجيه وفق شروط التجارة الدولية (FOB, CIF, CFR).",
      icon: FiGlobe,
    },
    {
      title_en: "After-Sales Quality Support",
      title_ar: "خدمات ما بعد البيع وضمان الجودة",
      desc_en: "Rapid dispute resolution, corrective action reports (CAPA), retention sample tracking, and improvement loops.",
      desc_ar: "متابعة ما بعد استلام الشحنة، الاحتفاظ بعينات مرجعية لكل تشغيلة، والرد السريع على أي متطلبات فنية.",
      icon: FiShield,
    },
  ];

  return (
    <Layout
      title={isEn ? "Services - Falcon Herbs" : "خدماتنا - فالكون هيربس"}
      description={
        isEn
          ? "Explore our full spectrum of botanical services: medicinal herbs, spice processing, custom cutting, organic export, and packaging."
          : "استكشف خدماتنا المتكاملة في زراعة ومعالجة وجرش وتصدير الأعشاب الطبية والتوابل والتغليف المتخصص."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "From Soil To Global Ports" : "من التربة إلى الموانئ العالمية"}
          title={isEn ? "Our Botanical" : "خدماتنا"}
          accentWord={isEn ? "Services" : "التصديرية"}
          subtitle={
            isEn
              ? "From harvesting in fertile Egyptian soil to worldwide shipping, we provide reliable, certified, and end-to-end solutions."
              : "من الحصاد في المزارع المصرية الخصبة إلى الشحن الدولي، نقدم حلولاً متكاملة وموثوقة ومعتمدة."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Services" : "خدماتنا" },
          ]}
        />

        {/* Core Services Grid */}
        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block mb-2">
                {isEn ? "What We Do" : "ماذا نقدم"}
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white">
                {isEn ? "Our Core Agricultural Services" : "خدماتنا الزراعية والتصديرية"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {oldServicesData.map((srv) => {
                const sTitle = isEn ? srv.title : srv.title_ar;
                const sDesc = isEn ? srv.description : srv.description_ar;
                return (
                  <div
                    key={srv.id}
                    className="glass-luxury group rounded-[28px] p-3.5 flex flex-col hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div className="h-44 rounded-[20px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                      <img
                        src={srv.image}
                        alt={sTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-3 pt-4 text-center flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white mb-2">
                          {sTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                          {sDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Capabilities */}
        <section className="py-16 lg:py-24 bg-[#e8f1eb]/75 dark:bg-[#0a100c] border-t border-[#5B8C51]/15 dark:border-white/10">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block mb-2">
                {isEn ? "Technical Excellence" : "القدرات التقنية والصناعية"}
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl font-extrabold text-[#0f2419] dark:text-white">
                {isEn
                  ? "Advanced Processing & Trade Capabilities"
                  : "إمكانات المعالجة والتجهيز المتقدمة"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technicalServices.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={idx}
                    className="glass-luxury rounded-[24px] p-6 hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-headline-sm text-base font-bold text-[#0f2419] dark:text-white">
                        {isEn ? tech.title_en : tech.title_ar}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                      {isEn ? tech.desc_en : tech.desc_ar}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition"
              >
                <span>{isEn ? "Request Export Specification" : "اطلب عرض سعر ومواصفات"}</span>
                <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
