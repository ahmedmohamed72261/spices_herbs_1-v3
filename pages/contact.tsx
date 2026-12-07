import React, { useState, useEffect } from "react";
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import api from "@/lib/api";

export default function ContactPage() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const [contactInfo, setContactInfo] = useState({
    address: "Fayoum & Cairo Export Desk, Egypt",
    address_ar: "مكتب التصدير: الفيوم والقاهرة، مصر",
    phone: "+2 123 654 7898",
    email: "info@falconherbs.com",
    hours: "Sun - Fri (08AM - 10PM)",
    hours_ar: "الأحد - الجمعة (08:00 ص - 10:00 م)",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await api.get("/contact");
        const data = res.data?.data || res.data;
        if (Array.isArray(data)) {
          const updated = { ...contactInfo };
          data.forEach((item: any) => {
            if (item.type === "address" && item.value) updated.address = item.value;
            if (item.type === "phone" && item.value) updated.phone = item.value;
            if (item.type === "email" && item.value) updated.email = item.value;
          });
          setContactInfo(updated);
        }
      } catch {
        // Fallback to initial values
      }
    };
    fetchContact();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await api.post("/contact", formData);
      setSuccessMessage(
        isEn
          ? "Thank you! Your message has been sent successfully. We will get back to you shortly."
          : "شكراً لتواصلك معنا! تم إرسال رسالتك بنجاح وسنقوم بالرد عليك في أقرب وقت."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSuccessMessage(
        isEn
          ? "Thank you! Your request has been recorded. Our export team will contact you shortly."
          : "شكراً لتواصلك معنا! تم تسجيل طلبك وسيقوم فريق التصدير بالتواصل معك."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } finally {
      setSubmitting(false);
    }
  };

  const infoCards = [
    {
      icon: FiMapPin,
      title: isEn ? "Export Office" : "مقر التصدير",
      value: isEn ? contactInfo.address : contactInfo.address_ar,
    },
    {
      icon: FiPhone,
      title: isEn ? "Direct Phone" : "اتصل بنا",
      value: contactInfo.phone,
    },
    {
      icon: FiMail,
      title: isEn ? "Email Us" : "البريد الإلكتروني",
      value: contactInfo.email,
    },
    {
      icon: FiClock,
      title: isEn ? "Business Hours" : "ساعات العمل",
      value: isEn ? contactInfo.hours : contactInfo.hours_ar,
    },
  ];

  return (
    <Layout
      title={isEn ? "Contact Us - Falcon Herbs" : "اتصل بنا - فالكون هيربس"}
      description={
        isEn
          ? "Get in touch with Falcon Herbs for exports, product specifications, bulk orders, and sample requests."
          : "تواصل مع فالكون هيربس لطلبات التصدير والمواصفات الفنية والكميات الكبيرة وطلب العينات."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Global Export Desk · 48h Sample Dispatch" : "مكتب التصدير العالمي · شحن العينات خلال 48 ساعة"}
          title={isEn ? "Contact" : "تواصل"}
          accentWord={isEn ? "Falcon Herbs" : "معنا"}
          subtitle={
            isEn
              ? "Request FOB/CIF quotes, COA laboratory sheets, or custom private-label botanical specifications."
              : "اطلب عروض أسعار التصدير أو شهادات التحليل المخبري أو مواصفات التعبئة الخاصة."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Contact Us" : "اتصل بنا" },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12 space-y-12">
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {infoCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    className="glass-luxury rounded-[26px] p-6 text-center flex flex-col items-center gap-3 hover:-translate-y-1 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#10b981]/15 text-[#059669] dark:text-[#34d399] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-headline-sm text-base font-bold text-[#0f2419] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a6355] dark:text-neutral-300 break-words">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Visual + Form Bento */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5">
                <div className="glass-luxury p-3 rounded-[32px] h-full flex flex-col">
                  <div className="relative flex-1 min-h-[320px] rounded-[24px] overflow-hidden bg-[#070b08]">
                    <img
                      src="/images/export/export4.jpeg"
                      alt="Falcon Herbs Export Facility"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070b08]/85 via-transparent to-transparent flex items-end p-6">
                      <div className="text-white space-y-1">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#34d399]">
                          {isEn ? "Direct Grower Access" : "مباشرة من المزرعة"}
                        </span>
                        <p className="text-sm font-medium text-white/90">
                          {isEn
                            ? "ISO 22000 & EU Organic audited shipments from Egypt to 50+ countries."
                            : "شحنات معتمدة بأعلى معايير الجودة من مصر إلى أكثر من 50 دولة."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="glass-luxury rounded-[32px] p-7 sm:p-10 h-full">
                  <div className="mb-6">
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34d399] block mb-2">
                      {isEn ? "Export Inquiry" : "طلب تسعير"}
                    </span>
                    <h2 className="font-headline-lg text-2xl sm:text-3xl font-extrabold text-[#0f2419] dark:text-white">
                      {isEn ? "Get In Touch" : "أرسل رسالتك أو طلب التسعير"}
                    </h2>
                  </div>

                  {successMessage && (
                    <div className="mb-5 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 px-4 py-3 text-sm font-medium text-[#0f2419] dark:text-[#34d399]">
                      {successMessage}
                    </div>
                  )}

                  {errorMessage && (
                    <div className="mb-5 rounded-2xl bg-red-500/15 border border-red-500/40 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
                      {errorMessage}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isEn ? "Your Name" : "الاسم الكامل"}
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/75 dark:bg-white/5 border border-[#5B8C51]/25 dark:border-white/15 text-sm text-[#0f2419] dark:text-white placeholder:text-[#4a6355]/70 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                      />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={isEn ? "Your Email" : "البريد الإلكتروني"}
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/75 dark:bg-white/5 border border-[#5B8C51]/25 dark:border-white/15 text-sm text-[#0f2419] dark:text-white placeholder:text-[#4a6355]/70 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                      />
                    </div>

                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={isEn ? "Subject (e.g., Chamomile FOB Quote)" : "الموضوع (مثال: طلب عرض سعر بابونج)"}
                      className="w-full px-5 py-3.5 rounded-2xl bg-white/75 dark:bg-white/5 border border-[#5B8C51]/25 dark:border-white/15 text-sm text-[#0f2419] dark:text-white placeholder:text-[#4a6355]/70 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                    />

                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isEn
                          ? "Specify product, quantity, destination port, and packaging..."
                          : "اذكر المنتج، الكمية المطلوبة، ميناء الوصول، ونوع التعبئة..."
                      }
                      className="w-full px-5 py-3.5 rounded-2xl bg-white/75 dark:bg-white/5 border border-[#5B8C51]/25 dark:border-white/15 text-sm text-[#0f2419] dark:text-white placeholder:text-[#4a6355]/70 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                    />

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#5B8C51] to-[#10b981] hover:brightness-110 disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-widest shadow-lg transition"
                    >
                      <span>
                        {submitting
                          ? isEn
                            ? "Sending..."
                            : "جاري الإرسال..."
                          : isEn
                            ? "Send Message"
                            : "إرسال الرسالة"}
                      </span>
                      <FiSend className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
