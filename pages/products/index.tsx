import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiGlobe, FiSearch, FiX } from "react-icons/fi";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldProductsData, OldProduct } from "@/lib/oldProjectData";
import api from "@/lib/api";

export default function ProductsPage() {
  const router = useRouter();
  const { language } = useAppStore();
  const isEn = language === "en";

  const [products, setProducts] = useState<OldProduct[]>(oldProductsData);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    const qCat = router.query.category as string | undefined;
    if (qCat) {
      setActiveCategory(qCat.toLowerCase());
    }
  }, [router.query.category]);

  useEffect(() => {
    const fetchApiProducts = async () => {
      try {
        const res = await api.get("/products");
        const data = res.data?.data || res.data;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any) => ({
            _id: item._id || item.id,
            id: item._id || item.id,
            name: item.name,
            name_en: item.name_en || item.name,
            name_ar: item.name_ar || item.name,
            description: item.description || item.short_description_en || "",
            description_en: item.description_en || item.description,
            description_ar: item.description_ar || item.description,
            image:
              item.image?.startsWith("http") || item.image?.startsWith("/")
                ? item.image
                : "/assets/img/case/01.jpg",
            category: {
              _id: item.category?._id || item.category?.id || "cat",
              name: item.category?.name_en || item.category?.name || "Herbs",
              slug: item.category?.slug || "herbs",
            },
            inStock: item.inStock ?? true,
          }));
          setProducts(mapped);
        }
      } catch {
        // Fallback already set to oldProductsData
      }
    };
    fetchApiProducts();
  }, []);

  const categoryCounts = products.reduce((acc: Record<string, number>, p) => {
    const slug = p.category?.slug?.toLowerCase() || "herbs";
    acc[slug] = (acc[slug] || 0) + 1;
    return acc;
  }, {});

  const categories = [
    { slug: "all", label_en: "All", label_ar: "الكل", count: products.length },
    { slug: "herbs", label_en: "Herbs", label_ar: "الأعشاب", count: categoryCounts["herbs"] || 0 },
    { slug: "spices", label_en: "Spices", label_ar: "التوابل", count: categoryCounts["spices"] || 0 },
    { slug: "seeds", label_en: "Seeds", label_ar: "البذور", count: categoryCounts["seeds"] || 0 },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      activeCategory === "all" ||
      p.category?.slug?.toLowerCase() === activeCategory.toLowerCase() ||
      p.category?._id?.toLowerCase() === activeCategory.toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCat;
    const name = `${p.name || ""} ${p.name_en || ""} ${p.name_ar || ""}`.toLowerCase();
    return matchesCat && name.includes(q);
  });

  return (
    <Layout
      title={isEn ? "Export Portfolio - Falcon Herbs" : "معرض المنتجات - فالكون هيربس"}
      description={
        isEn
          ? "Browse our complete catalog of organic herbs, spices, and seeds exported to over 50 countries."
          : "تصفح قائمة منتجاتنا الشاملة من الأعشاب والبهارات والبذور العضوية المصدرة لأكثر من 50 دولة."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Export Grade A · 99.8% Purity" : "درجة تصدير أولى · نقاء 99.8%"}
          title={isEn ? "Botanical" : "معرض"}
          accentWord={isEn ? "Portfolio" : "المنتجات"}
          subtitle={
            isEn
              ? "Hand-harvested Egyptian herbs, spices, and seeds available in whole, TBC tea-cut, crushed, and powder grades."
              : "أعشاب وتوابل وبذور مصرية مقطوفة بعناية ومتوفرة بأشكال كاملة ومجروشة وتقطيع شاي وبودرة."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Products" : "المنتجات" },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            {/* Filter + Search Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
              <div className="inline-flex items-center gap-2 flex-wrap p-1.5 rounded-full glass-luxury shadow-sm">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeCategory === cat.slug
                        ? "bg-[#10b981] text-white shadow-md"
                        : "text-[#4a6355] dark:text-neutral-300 hover:text-[#059669] dark:hover:text-[#34d399]"
                      }`}
                  >
                    {isEn ? cat.label_en : cat.label_ar} ({cat.count})
                  </button>
                ))}
              </div>

              <div className="relative min-w-[260px]">
                <FiSearch className="w-4 h-4 text-[#4a6355] dark:text-neutral-400 absolute top-1/2 -translate-y-1/2 start-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? "Search botanicals..." : "ابحث عن منتج..."}
                  className="w-full ps-11 pe-4 py-2.5 rounded-full glass-luxury text-sm text-[#0f2419] dark:text-white placeholder:text-[#4a6355]/70 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="glass-luxury rounded-[28px] p-12 text-center">
                <h3 className="text-lg font-bold text-[#0f2419] dark:text-white">
                  {isEn ? "No products found in this category" : "لا توجد منتجات في هذا التصنيف"}
                </h3>
              </div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                <AnimatePresence>
                  {filteredProducts.map((product) => {
                    const pName = isEn
                      ? product.name_en || product.name
                      : product.name_ar || product.name;
                    const pDesc = isEn
                      ? product.description_en || product.description || ""
                      : product.description_ar || product.description || "";
                    const pCat = isEn
                      ? product.category?.name || "Herbs"
                      : product.category?.slug === "spices"
                        ? "التوابل"
                        : product.category?.slug === "seeds"
                          ? "البذور"
                          : "الأعشاب";
                    const pId = product._id || product.id;

                    return (
                      <motion.div
                        key={pId}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                        className="glass-luxury group rounded-[28px] overflow-hidden hover:border-[#34d399]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col p-3.5"
                      >
                        <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                          <img
                            src={product.image}
                            alt={pName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <button
                            type="button"
                            onClick={() => setPreviewImage(product.image)}
                            className="absolute top-3 end-3 w-9 h-9 rounded-full bg-[#070b08]/75 hover:bg-[#10b981] text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                            title={isEn ? "Zoom Image" : "تكبير الصورة"}
                          >
                            <FiGlobe className="w-4 h-4" />
                          </button>
                          <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#10b981] text-white shadow-sm">
                            {pCat}
                          </span>
                        </div>

                        <div className="pt-5 px-2 pb-1 flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white mb-1.5 group-hover:text-[#059669] dark:group-hover:text-[#34d399] transition-colors">
                              <Link href={`/products/${pId}`}>{pName}</Link>
                            </h3>
                            {pDesc && (
                              <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 line-clamp-2 leading-relaxed mb-5">
                                {pDesc}
                              </p>
                            )}
                          </div>

                          <div className="pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                            <Link
                              href={`/products/${pId}`}
                              className="text-[#059669] dark:text-[#34d399] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:text-[#0f3822] dark:hover:text-white transition-colors"
                            >
                              <span>{isEn ? "View Details" : "تفاصيل المنتج"}</span>
                              <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
                            </Link>
                            <Link
                              href="/contact"
                              className="px-4 py-1.5 rounded-full bg-[#10b981]/15 hover:bg-[#10b981] text-[#059669] dark:text-[#34d399] hover:text-white text-xs font-extrabold transition-all"
                            >
                              {isEn ? "Inquire" : "طلب تسعير"}
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* Image Lightbox */}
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
                <img
                  src={previewImage}
                  alt="Product Preview"
                  className="w-full h-full object-contain max-h-[80vh]"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </Layout>
  );
}
