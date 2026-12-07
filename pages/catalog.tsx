import { useEffect } from "react";
import { motion } from "motion/react";
import { FiDownload, FiFileText, FiRefreshCw } from "react-icons/fi";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { getAssetUrl } from "@/lib/api";
import { useApi } from "@/hooks/useApi";

const CatalogPage = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";

  const { catalogs, loading: apiLoading, errors, fetchCatalogs } = useApi();
  const loading = apiLoading.catalogs;
  const error = errors.catalogs;

  useEffect(() => {
    if (catalogs.length === 0) {
      fetchCatalogs();
    }
  }, [catalogs.length]);

  return (
    <Layout title={`${t.nav.catalog} - Falcon Herbs`}>
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Downloadable PDF Specifications" : "كتالوجات التصدير المعتمدة"}
          title={t.catalog.title}
          subtitle={
            isEn
              ? "Download our seasonal export catalogs, moisture specifications, and bulk packaging guides."
              : "قم بتحميل كتالوجاتنا الموسمية ومواصفات الجودة وأدلة التعبئة والتغليف للتصدير."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: t.catalog.title },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 opacity-60">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="glass-luxury rounded-[32px] h-[440px] animate-pulse p-4 flex flex-col gap-4"
                  >
                    <div className="h-56 bg-black/5 dark:bg-white/10 rounded-[22px]" />
                    <div className="h-4 w-1/3 bg-black/5 dark:bg-white/10 rounded-full" />
                    <div className="h-6 w-3/4 bg-black/5 dark:bg-white/10 rounded-xl" />
                    <div className="mt-auto h-11 w-full bg-black/5 dark:bg-white/10 rounded-full" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="glass-luxury rounded-[32px] max-w-lg mx-auto text-center p-12 space-y-5">
                <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                  <FiFileText className="w-8 h-8" />
                </div>
                <p className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white">
                  {t.common.error}
                </p>
                <button
                  onClick={fetchCatalogs}
                  className="inline-flex items-center gap-2 text-xs font-extrabold px-7 py-3.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white uppercase tracking-widest shadow-lg"
                >
                  <FiRefreshCw className="w-4 h-4" />
                  <span>{isEn ? "Retry" : "إعادة المحاولة"}</span>
                </button>
              </div>
            ) : catalogs.length === 0 ? (
              <div className="glass-luxury rounded-[32px] max-w-lg mx-auto text-center p-12">
                <p className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white">
                  {t.common.noData}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {catalogs.map((catalog, index) => (
                  <motion.div
                    key={catalog.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="glass-luxury group rounded-[32px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                  >
                    <div className="relative h-64 rounded-[22px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                      {catalog.image ? (
                        <img
                          src={getAssetUrl(catalog.image)}
                          alt={isEn ? catalog.title_en : catalog.title_ar}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#059669]/40 dark:text-[#34d399]/40">
                          <FiFileText className="w-16 h-16" />
                        </div>
                      )}

                      {catalog.file && (
                        <div className="absolute inset-0 bg-[#070b08]/75 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <a
                            href={getAssetUrl(catalog.file)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070b08] font-extrabold text-xs uppercase tracking-wider shadow-lg hover:bg-[#d1fae5] transition"
                          >
                            <FiDownload className="w-4 h-4" />
                            <span>{isEn ? "Download PDF" : "تحميل PDF"}</span>
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="pt-5 px-2 pb-1 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-[#10b981]/15 text-[#059669] dark:text-[#34d399]">
                            {catalog.version
                              ? `${isEn ? "Version" : "الإصدار"} ${catalog.version}`
                              : isEn
                              ? "Export Guide"
                              : "دليل التصدير"}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#4a6355] dark:text-neutral-400">
                            PDF
                          </span>
                        </div>
                        <h3 className="font-headline-sm text-xl font-bold text-[#0f2419] dark:text-white mb-2">
                          {isEn ? catalog.title_en : catalog.title_ar}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed mb-6">
                          {isEn ? catalog.description_en : catalog.description_ar}
                        </p>
                      </div>

                      {catalog.file && (
                        <a
                          href={getAssetUrl(catalog.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white text-xs font-extrabold uppercase tracking-widest shadow-md transition"
                        >
                          <FiDownload className="w-4 h-4" />
                          <span>{isEn ? "Download Catalog" : "تحميل الكتالوج"}</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default CatalogPage;
