import React, { useState, useEffect } from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { oldTeamData, OldTeamMember } from "@/lib/oldProjectData";
import api from "@/lib/api";

export default function TeamPage() {
  const { language } = useAppStore();
  const isEn = language === "en";

  const [team, setTeam] = useState<OldTeamMember[]>(oldTeamData);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await api.get("/team");
        const data = res.data?.data || res.data;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any, idx: number) => ({
            _id: item._id || item.id || `team-${idx}`,
            name: item.name,
            position: item.position || item.role || "Specialist",
            email: item.email || "info@falconherbs.com",
            phone: item.phone || "+21236547898",
            whatsapp: item.whatsapp || "2001021500622",
            image:
              item.image?.startsWith("http") || item.image?.startsWith("/")
                ? item.image
                : `/assets/img/team/0${(idx % 4) + 1}.jpg`,
          }));
          setTeam(mapped);
        }
      } catch {
        // Fallback to oldTeamData
      }
    };

    fetchTeam();
  }, []);

  return (
    <Layout
      title={isEn ? "Team Members - Falcon Herbs" : "فريق العمل - فالكون هيربس"}
      description={
        isEn
          ? "Meet the dedicated agronomists, quality lab directors, and logistics experts behind Falcon Herbs."
          : "تعرف على خبراء الزراعة ومختبرات الجودة وإدارة التصدير في فالكون هيربس."
      }
    >
      <main className={`bg-[#f4f8f5] dark:bg-[#070b08] transition-colors ${isEn ? "" : "rtl"}`}>
        <PageHero
          badge={isEn ? "Agronomy & Export Specialists" : "خبراء الزراعة والتصدير"}
          title={isEn ? "Meet Our" : "فريق"}
          accentWord={isEn ? "Leadership" : "العمل"}
          subtitle={
            isEn
              ? "Experienced agronomists, ISO quality engineers, and export coordinators ensuring seamless delivery from farm to port."
              : "مهندسون زراعيون وخبراء جودة ومختصو لوجستيات يعملون معاً لضمان وصول شحناتكم بأعلى كفاءة."
          }
          breadcrumbs={[
            { label: isEn ? "Home" : "الرئيسية", href: "/" },
            { label: isEn ? "Team" : "فريق العمل" },
          ]}
        />

        <section className="py-14 lg:py-20">
          <div className="max-w-[1260px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {team.map((member) => (
                <div
                  key={member._id}
                  className="glass-luxury group rounded-[28px] p-3.5 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="relative h-80 rounded-[20px] overflow-hidden bg-[#e8f1eb] dark:bg-[#0d1510]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <a
                        href={`mailto:${member.email}`}
                        title="Email"
                        className="w-10 h-10 rounded-full bg-[#070b08]/80 hover:bg-[#10b981] text-white backdrop-blur-md flex items-center justify-center transition"
                      >
                        <FiMail className="w-4 h-4" />
                      </a>
                      <a
                        href={`tel:${member.phone}`}
                        title="Phone"
                        className="w-10 h-10 rounded-full bg-[#070b08]/80 hover:bg-[#10b981] text-white backdrop-blur-md flex items-center justify-center transition"
                      >
                        <FiPhone className="w-4 h-4" />
                      </a>
                      <a
                        href={`https://wa.me/${member.whatsapp.replace(/[^0-9]/g, "")}`}
                        title="WhatsApp"
                        target="_blank"
                        rel="noreferrer"
                        className="w-10 h-10 rounded-full bg-[#070b08]/80 hover:bg-[#10b981] text-white backdrop-blur-md flex items-center justify-center transition"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 pb-2 px-2 text-center">
                    <h3 className="font-headline-sm text-lg font-bold text-[#0f2419] dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34d399] mt-1">
                      {member.position}
                    </p>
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
