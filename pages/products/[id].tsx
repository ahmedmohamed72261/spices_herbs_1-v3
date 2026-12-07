import React, { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { GetStaticProps, GetStaticPaths } from "next";
import { FiArrowLeft, FiArrowRight, FiCheck, FiShare2, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldProductsData, OldProduct } from "@/lib/oldProjectData";
import api from "@/lib/api";

interface ProductDetailsProps {
  product: OldProduct;
  relatedProducts: OldProduct[];
}

export default function ProductDetailsPage({ product, relatedProducts }: ProductDetailsProps) {
  const router = useRouter();
  const { language } = useAppStore();
  const isEn = language === "en";
  const [copied, setCopied] = useState(false);

  if (router.isFallback) {
    return (
      <Layout title="Loading Product...">
        <div className="min-h-[60vh] flex items-center justify-center bg-[#f4f8f5] dark:bg-[#070b08]">
          <div className="w-10 h-10 rounded-full border-2 border-[#10b981] border-t-transparent animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout title="Product Not Found">
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 bg-[#f4f8f5] dark:bg-[#070b08] text-[#0f2419] dark:text-white px-6">
          <h3 className="text-2xl font-bold">{isEn ? "Product Not Found" : "المنتج غير موجود"}</h3>
          <Link
            href="/products"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] text-white text-xs font-extrabold uppercase tracking-wider"
          >
            {isEn ? "Back to Products" : "العودة إلى المنتجات"}
          </Link>
        </div>
      </Layout>
    );
  }

  const pName = isEn ? product.name_en || product.name : product.name_ar || product.name;
  const pDesc = isEn
    ? product.description_en || product.description
    : product.description_ar || product.description;
  const pCat = isEn
    ? product.category?.name || "Botanical Herbs"
    : product.category?.slug === "spices"
    ? "التوابل الفاخرة"
    : product.category?.slug === "seeds"
    ? "البذور الزراعية"
    : "الأعشاب الطبية";

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const whatsappNumber = "2001021500622";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    isEn
      ? `Hello Falcon Herbs, I am inquiring about product: ${pName}`
      : `مرحباً فالكون هيربس، أود الاستفسار عن منتج: ${pName}`
  )}`;

  const specs = [
    { label: isEn ? "Category" : "التصنيف", value: pCat },
    { label: isEn ? "Origin" : "بلد المنشأ", value: isEn ? "Egypt (Fayoum / Minya)" : "مصر (الفيوم / المنيا)" },
    { label: isEn ? "Quality Grade" : "درجة النقاء", value: isEn ? "Export Grade A (99.8%)" : "درجة أولى تصدير (99.8%)" },
    { label: isEn ? "Cultivation" : "نوع الزراعة", value: isEn ? "Certified 100% Organic" : "عضوي معتمد 100%" },
    { label: isEn ? "Packaging" : "خيارات التعبئة", value: isEn ? "1kg - 25kg Kraft / Poly Bags" : "1كجم - 25كجم أكياس كرافت" },
  ];

  return (
    <Layout
      title={`${pName} - Falcon Herbs`}
      description={pDesc ? pDesc.slice(0, 150) : "Falcon Herbs Export Product"}
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={pCat}
          title={pName}
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Products" : "المنتجات", href: "/products" },
            { label: pName },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Left Sidebar Specs */}
              <div className="lg:col-span-4 space-y-6">
                <div className="glass-luxury rounded-[28px] p-6 sm:p-7">
                  <h4 className="font-headline-sm text-lg font-extrabold text-[#0f2419] dark:text-white pb-3 mb-4 border-b border-black/10 dark:border-white/10">
                    {isEn ? "Product Specifications" : "مواصفات المنتج"}
                  </h4>
                  <ul className="space-y-3 text-sm">
                    {specs.map((sp, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-3 py-2 border-b border-black/5 dark:border-white/5"
                      >
                        <strong className="text-[#0f2419] dark:text-white font-semibold">
                          {sp.label}
                        </strong>
                        <span className="text-[#4a6355] dark:text-neutral-300 text-end">
                          {sp.value}
                        </span>
                      </li>
                    ))}
                    <li className="flex items-center justify-between gap-3 pt-2">
                      <strong className="text-[#0f2419] dark:text-white font-semibold">
                        {isEn ? "Rating" : "التقييم"}
                      </strong>
                      <div className="flex items-center gap-1 text-[#d6b161]">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-[28px] bg-gradient-to-br from-[#0f3822] to-[#10b981] text-white p-7 shadow-2xl text-center">
                  <h4 className="font-headline-sm text-xl font-extrabold mb-2">
                    {isEn ? "Need A Custom Bulk Order?" : "هل تحتاج طلبية تصدير خاصة؟"}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/85 mb-6 leading-relaxed">
                    {isEn
                      ? "We provide tailored milling, lab analysis, and private labeling for international importers."
                      : "نوفر خدمات الفرز والجرش المخبري والتعبئة الخاصة للعلامات التجارية العالمية."}
                  </p>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#070b08] hover:bg-[#d1fae5] py-3 px-5 text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    <span>{isEn ? "Contact Now" : "تواصل معنا الآن"}</span>
                    <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                  </Link>
                </div>
              </div>

              {/* Main Product Details */}
              <div className="lg:col-span-8 space-y-6">
                <div className="glass-luxury p-3 rounded-[32px] overflow-hidden">
                  <img
                    src={product.image}
                    alt={pName}
                    className="w-full max-h-[480px] object-cover rounded-[24px]"
                  />
                </div>

                <div className="glass-luxury rounded-[28px] p-7 sm:p-9 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-headline-lg text-2xl sm:text-3xl font-extrabold text-[#0f2419] dark:text-white">
                      {pName}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] text-xs font-extrabold uppercase tracking-wider">
                      <FiCheck className="w-3.5 h-3.5" />
                      {isEn ? "In Stock for Export" : "متوفر للتصدير الفوري"}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                    {pDesc}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>{isEn ? "Inquire via WhatsApp" : "استفسر عبر واتساب"}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#5B8C51]/30 dark:border-white/20 text-[#0f2419] dark:text-white hover:border-[#10b981] text-xs font-bold uppercase tracking-wider transition"
                    >
                      <FiShare2 className="w-4 h-4" />
                      <span>
                        {copied
                          ? isEn
                            ? "Link Copied!"
                            : "تم نسخ الرابط!"
                          : isEn
                          ? "Share Product"
                          : "مشاركة المنتج"}
                      </span>
                    </button>

                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34d399] hover:underline"
                    >
                      <FiArrowLeft className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                      <span>{isEn ? "All Products" : "جميع المنتجات"}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products */}
            {relatedProducts && relatedProducts.length > 0 && (
              <div className="mt-16 pt-12 border-t border-black/10 dark:border-white/10">
                <h3 className="font-headline-sm text-2xl font-extrabold text-[#0f2419] dark:text-white mb-8">
                  {isEn ? "Related Botanicals" : "منتجات ذات صلة"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {relatedProducts.map((rel) => {
                    const relId = rel._id || rel.id;
                    const relName = isEn ? rel.name_en || rel.name : rel.name_ar || rel.name;
                    return (
                      <Link
                        key={relId}
                        href={`/products/${relId}`}
                        className="glass-luxury group rounded-[26px] p-3.5 hover:-translate-y-1 transition-all flex flex-col"
                      >
                        <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                          <img
                            src={rel.image}
                            alt={relName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="pt-4 px-2 flex items-center justify-between">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669] dark:text-[#34d399]">
                              {rel.category?.name}
                            </span>
                            <h4 className="font-bold text-base text-[#0f2419] dark:text-white mt-0.5">
                              {relName}
                            </h4>
                          </div>
                          <FiArrowRight
                            className={`w-4 h-4 text-[#059669] dark:text-[#34d399] ${
                              isEn ? "" : "rotate-180"
                            }`}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = oldProductsData.map((p) => ({
    params: { id: p._id },
  }));

  return {
    paths,
    fallback: true,
  };
};

export const getStaticProps: GetStaticProps<ProductDetailsProps> = async ({ params }) => {
  const productId = params?.id as string;

  let product = oldProductsData.find((p) => p._id === productId || p.id === productId);

  if (!product) {
    try {
      const res = await api.get(`/products/${productId}`);
      const apiData = res.data?.data || res.data;
      if (apiData) {
        product = {
          _id: apiData._id || apiData.id,
          id: apiData._id || apiData.id,
          name: apiData.name,
          name_en: apiData.name_en || apiData.name,
          name_ar: apiData.name_ar || apiData.name,
          description: apiData.description || "",
          description_en: apiData.description_en || apiData.description,
          description_ar: apiData.description_ar || apiData.description,
          image: apiData.image || "/assets/img/case/01.jpg",
          category: {
            _id: apiData.category?._id || "cat",
            name: apiData.category?.name || "Herbs",
            slug: apiData.category?.slug || "herbs",
          },
        };
      }
    } catch {
      // fallback
    }
  }

  if (!product) {
    product = oldProductsData[0];
  }

  const relatedProducts = oldProductsData.filter((p) => p._id !== product?._id).slice(0, 3);

  return {
    props: {
      product,
      relatedProducts,
    },
    revalidate: 60,
  };
};
