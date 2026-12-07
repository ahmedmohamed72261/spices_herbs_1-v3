import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiAward, FiCheckCircle, FiX } from "react-icons/fi";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldCertificatesData, OldCertificate } from "@/lib/oldProjectData";
import api from "@/lib/api";

export default function CertificatesPage() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const [certificates, setCertificates] = useState<OldCertificate[]>(oldCertificatesData);
  const [selectedCert, setSelectedCert] = useState<OldCertificate | null>(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const res = await api.get("/certificates");
        const data = res.data?.data || res.data;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any, idx: number) => ({
            _id: item._id || item.id || `cert-${idx}`,
            name: item.name || item.title || "Accreditation",
            name_ar: item.name_ar || item.title_ar,
            category: item.category || "Food Safety Standard",
            category_ar: item.category_ar,
            description: item.description || "Certified standard for botanical exports.",
            description_ar: item.description_ar,
            image:
              item.image?.startsWith("http") || item.image?.startsWith("/")
                ? item.image
                : `/images/certificates/cert${(idx % 6) + 1}.png`,
            createdAt: item.createdAt || "2026-01-15T00:00:00.000Z",
          }));
          setCertificates(mapped);
        }
      } catch {
        // Fallback to oldCertificatesData
      }
    };
    fetchCertificates();
  }, []);

  return (
    <Layout
      title={isEn ? "Certificates - Falcon Herbs" : "الشهادات والاعتمادات - فالكون هيربس"}
      description={
        isEn
          ? "Certified international standards: ISO 22000, HACCP, USDA Organic, EU Organic, Halal, and Kosher."
          : "الشهادات والاعتمادات الدولية: أيزو 22000، هاسب، العضوية الأمريكية والأوروبية، وحلال وكوشير."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Global Food Safety & Organic Audits" : "شهادات الجودة والسلامة العالمية"}
          title={isEn ? "Accreditations &" : "الشهادات"}
          accentWord={isEn ? "Certificates" : "والاعتمادات"}
          subtitle={
            isEn
              ? "Every export lot is backed by internationally recognized food safety, organic, and microbiological compliance."
              : "كل شحنة تصديرية مدعومة باعتمادات دولية للسلامة الغذائية والزراعة العضوية والفحوصات المخبرية."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Certificates" : "الشهادات والاعتمادات" },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {certificates.map((cert) => {
                const cName = isEn ? cert.name : cert.name_ar || cert.name;
                const cCat = isEn ? cert.category : cert.category_ar || cert.category;

                return (
                  <div
                    key={cert._id}
                    className="glass-luxury group rounded-[28px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div
                      onClick={() => setSelectedCert(cert)}
                      className="cursor-pointer relative h-80 rounded-[20px] bg-white dark:bg-[#0d1510] p-6 flex items-center justify-center overflow-hidden border border-black/5 dark:border-white/10"
                    >
                      <img
                        src={cert.image}
                        alt={cName}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="pt-5 px-2 pb-1 flex flex-col gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#059669] dark:text-[#34d399]">
                        <FiAward className="w-3.5 h-3.5" />
                        {cCat}
                      </span>
                      <h3 className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white">
                        {cName}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white text-xs font-extrabold uppercase tracking-wider transition self-start"
                      >
                        <span>{isEn ? "View Details" : "التفاصيل"}</span>
                        <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certificate Details Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl rounded-[32px] bg-[#f4f8f5] dark:bg-[#0d1510] border border-[#10b981]/30 shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10">
                  <h4 className="font-headline-sm text-lg font-extrabold text-[#0f2419] dark:text-white">
                    {isEn ? selectedCert.name : selectedCert.name_ar || selectedCert.name}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-[#10b981] hover:text-white text-[#0f2419] dark:text-white flex items-center justify-center transition"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="rounded-2xl bg-white dark:bg-[#070b08] p-4 flex items-center justify-center border border-black/5 dark:border-white/10">
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.name}
                      className="max-h-80 w-full object-contain"
                    />
                  </div>
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#059669] dark:text-[#34d399]">
                      <FiCheckCircle className="w-4 h-4" />
                      {isEn
                        ? selectedCert.category
                        : selectedCert.category_ar || selectedCert.category}
                    </span>
                    <h5 className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white">
                      {isEn ? "Certificate Description" : "تفاصيل الاعتماد"}
                    </h5>
                    <p className="text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                      {isEn
                        ? selectedCert.description
                        : selectedCert.description_ar || selectedCert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </Layout>
  );
}
