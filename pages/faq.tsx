import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldFaqData } from "@/lib/oldProjectData";

export default function FaqPage() {
  const { language } = useAppStore();
  const isEn = language === "en";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <Layout
      title={isEn ? "FAQ - Falcon Herbs" : "الأسئلة الشائعة - فالكون هيربس"}
      description={
        isEn
          ? "Frequently asked questions about our organic herbs, spices, export regulations, testing, and shipping."
          : "الأسئلة الشائعة حول الأعشاب والتوابل العضوية وإجراءات التصدير وفحوصات الجودة والشحن الدولي."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Export & Quality Answers" : "إجابات التصدير والجودة"}
          title={isEn ? "Frequently Asked" : "الأسئلة"}
          accentWord={isEn ? "Questions" : "الشائعة"}
          subtitle={
            isEn
              ? "Clear answers regarding organic certification, COA testing, freight Incoterms, and bespoke botanical processing."
              : "إجابات واضحة حول الشهادات العضوية، التحاليل المخبرية، شروط الشحن الدولي، والتصنيع المخصص."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "FAQ" : "الأسئلة الشائعة" },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Info Card */}
              <div className="lg:col-span-5">
                <div className="glass-luxury rounded-[32px] p-7 sm:p-9 space-y-5">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block">
                    {isEn ? "Need Clarity?" : "هل لديك استفسار؟"}
                  </span>
                  <h2 className="font-headline-lg text-2xl sm:text-3xl font-extrabold text-[#0f2419] dark:text-white leading-tight">
                    {isEn
                      ? "General Frequently Asked Questions"
                      : "كل ما تحتاج معرفته عن خدماتنا ومنتجاتنا"}
                  </h2>
                  <p className="text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                    {isEn
                      ? "Find clear answers regarding our certified organic farming, laboratory testing, international freight terms, and bespoke botanical blend formulations."
                      : "إجابات وافية وشاملة حول الزراعة العضوية المعتمدة، والفحوص المخبرية، وشروط الشحن والتصدير الدولي، وإعداد الخلطات العشبية الخاصة."}
                  </p>
                  <p className="text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed">
                    {isEn
                      ? "Have a specific project requirement, need custom cuts, or want to request a sample with a Certificate of Analysis (COA)?"
                      : "هل لديك مواصفات خاصة، أو ترغب في طلب عينات معتمدة مصحوبة بشهادة التحليل المخبري (COA)؟"}
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition"
                    >
                      <span>{isEn ? "Ask Your Question" : "تواصل معنا واطرح سؤالك"}</span>
                      <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Accordion */}
              <div className="lg:col-span-7 space-y-4">
                {oldFaqData.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  const q = isEn ? faq.question : faq.question_ar;
                  const a = isEn ? faq.answer : faq.answer_ar;

                  return (
                    <div
                      key={idx}
                      className={`glass-luxury rounded-[24px] overflow-hidden transition-all ${
                        isOpen ? "ring-1 ring-[#10b981]/50" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleAccordion(idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start"
                      >
                        <span
                          className={`font-bold text-base sm:text-lg ${
                            isOpen
                              ? "text-[#059669] dark:text-[#34d399]"
                              : "text-[#0f2419] dark:text-white"
                          }`}
                        >
                          {q}
                        </span>
                        <FiChevronDown
                          className={`w-5 h-5 shrink-0 text-[#059669] dark:text-[#34d399] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 pt-1 text-sm text-[#4a6355] dark:text-neutral-300 leading-relaxed border-t border-black/5 dark:border-white/10">
                              {a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
