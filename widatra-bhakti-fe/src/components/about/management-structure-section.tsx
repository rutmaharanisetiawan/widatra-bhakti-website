import { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  User,
  UserCheck,
  X,
} from "lucide-react";
import suhariCutout from "@/assets/management/suhari_mukti_cutout.png";
import {
  BOARD_OF_COMMISSIONERS,
  BOARD_OF_DIRECTORS,
  PRESIDENT_DIRECTOR_MESSAGE,
  type ManagementLeader,
} from "@/lib/management-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useLanguage } from "@/hooks/use-language";

function LeaderCard({
  leader,
  affiliation,
  isId,
  delay,
  onSelect,
}: {
  leader: ManagementLeader;
  affiliation: string;
  isId: boolean;
  delay: number;
  onSelect: (leader: ManagementLeader) => void;
}) {
  const badgeText =
    leader.category === "komisaris"
      ? isId
        ? "Dewan Komisaris"
        : "Commissioners"
      : isId
        ? "Dewan Direksi"
        : "Directors";

  return (
    <ScrollReveal animation="fade-up" delay={delay} className="h-full">
      <button
        type="button"
        onClick={() => onSelect(leader)}
        className="w-full h-full group bg-white dark:bg-card rounded-[24px] p-4 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_-10px_rgba(14,49,146,0.14)] hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col items-center text-center outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {/* Portrait Frame Ramping */}
        <div className="w-full aspect-[3/3.8] rounded-[18px] overflow-hidden bg-slate-50 dark:bg-slate-900 relative mb-4">
          <img
            src={leader.photo}
            alt={leader.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Top Badge Pill */}
          <div className="absolute top-2.5 right-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-bold uppercase tracking-wider text-white border border-white/20">
              {badgeText}
            </span>
          </div>
        </div>

        {/* Name & Title */}
        <div className="w-full px-2 pb-1 flex-1 flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-base sm:text-lg text-corporate-black dark:text-white group-hover:text-primary transition-colors tracking-tight">
              {leader.name}
            </h4>
            <p className="text-xs font-semibold text-primary dark:text-sky-400 mt-0.5">
              {isId ? leader.role : leader.roleEn}
            </p>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-corporate-gray dark:text-gray-400 mt-3 pt-2.5 border-t border-black/[0.04] dark:border-white/[0.06]">
            <UserCheck className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{affiliation}</span>
          </div>
        </div>
      </button>
    </ScrollReveal>
  );
}

const GOVERNANCE_PILLARS = [
  {
    id: "commissioners",
    titleId: "Dewan Komisaris",
    titleEn: "Board of Commissioners",
    descId:
      "Pengawasan independen terhadap strategi korporasi, kepatuhan hukum, dan manajemen risiko.",
    descEn:
      "Independent oversight on corporate strategy, legal compliance, and risk management.",
  },
  {
    id: "directors",
    titleId: "Dewan Direksi",
    titleEn: "Board of Directors",
    descId:
      "Eksekusi operasional manufaktur steril, inovasi teknologi closed-system, dan administrasi keuangan.",
    descEn:
      "Operational execution of sterile manufacturing, closed-system technology, and financial administration.",
  },
  {
    id: "gmp",
    titleId: "Jaminan Mutu Farmasi (CPOB & GMP)",
    titleEn: "Pharmaceutical Quality (GMP)",
    descId:
      "Pengawasan kepatuhan sterilitas 100% bebas pirogen pada setiap batch produksi Pandaan.",
    descEn:
      "Ensuring 100% pyrogen-free sterile compliance across every production batch in Pandaan.",
  },
  {
    id: "ehs",
    titleId: "Keselamatan & Lingkungan (K3 & ISO 14001)",
    titleEn: "Safety & Environment (ISO 14001)",
    descId:
      "Pengelolaan lingkungan kampus industri hijau berkelanjutan seluas 5+ hektar di Pandaan.",
    descEn:
      "Sustainable green campus stewardship across 5+ hectares of modern facilities in Pandaan.",
  },
] as const;

export function ManagementStructureSection() {
  const { t, language } = useLanguage();
  const isId = language === "id";
  const [selectedLeader, setSelectedLeader] = useState<ManagementLeader | null>(
    null
  );

  // Close executive detail modal cleanly on Escape key
  useEffect(() => {
    if (!selectedLeader) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLeader(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLeader]);

  return (
    <section
      id="management"
      className="py-16 sm:py-24 bg-surface scroll-mt-36 border-t border-black/[0.04] dark:border-white/[0.04]"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Chapter Header */}
        <ScrollReveal animation="fade-up" className="mb-10 sm:mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tint dark:bg-white/[0.06] text-primary text-[10px] font-bold uppercase tracking-[0.22em] mb-4">
            {t("about.management.eyebrow")}
          </span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.025em]">
            {t("about.management.titlePrefix")}{" "}
            <span className="font-serif-italic font-normal text-primary">
              {t("about.management.titleHighlight")}
            </span>
          </h2>
        </ScrollReveal>

        {/* President Director Highlight Banner — Pak Suhari Mukti */}
        <ScrollReveal animation="fade-up" className="mb-16 sm:mb-20">
          <div className="bg-white dark:bg-card rounded-[32px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 border-2 border-black/[0.06] dark:border-white/[0.08] shadow-[0_12px_44px_-16px_rgba(9,42,125,0.08)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Artistic Geometric Frame + Transparent Cutout */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative flex items-end justify-center w-full max-w-[380px] min-h-[380px] sm:min-h-[430px] pt-8">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full border-2 border-dashed border-primary/25 dark:border-white/20 pointer-events-none" />
                  <div className="absolute bottom-2 left-4 sm:left-6 -right-2 sm:-right-4 h-44 sm:h-52 bg-gradient-to-r from-primary via-brand-deep to-[#0284c7] rounded-r-[110px] rounded-l-2xl shadow-xl shadow-primary/20" />
                  <img
                    src={suhariCutout}
                    alt={PRESIDENT_DIRECTOR_MESSAGE.name}
                    className="relative z-10 w-full max-w-[280px] sm:max-w-[310px] h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.25)] hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right Column: Editorial Speech & Signoff */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tint dark:bg-white/[0.06] text-primary text-[11px] font-bold uppercase tracking-[0.2em] mb-4 self-start">
                  <User className="w-3.5 h-3.5" />
                  <span>{isId ? "Sambutan" : "Welcome Address"}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-corporate-black dark:text-foreground leading-tight">
                  {isId ? "Presiden Direktur" : "President Director"}
                </h3>
                <div className="text-xl sm:text-2xl lg:text-[26px] font-bold text-primary dark:text-blue-400 mb-6">
                  PT Widatra Bhakti
                </div>

                <div className="space-y-4 text-sm sm:text-base text-corporate-black/85 dark:text-foreground/85 leading-relaxed font-normal">
                  {(isId
                    ? PRESIDENT_DIRECTOR_MESSAGE.paragraphs
                    : PRESIDENT_DIRECTOR_MESSAGE.paragraphsEn
                  ).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between">
                  <div>
                    <div className="text-base sm:text-lg font-bold text-corporate-black dark:text-foreground">
                      — {PRESIDENT_DIRECTOR_MESSAGE.name}
                    </div>
                    <div className="text-xs text-corporate-gray mt-0.5">
                      {isId
                        ? "Presiden Direktur PT Widatra Bhakti (Otsuka Group)"
                        : "President Director of PT Widatra Bhakti (Otsuka Group)"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* SUB-SEKSI A: DEWAN KOMISARIS (2-Column Centered Fixed Grid) */}
        <div className="mb-16 sm:mb-20">
          <ScrollReveal
            animation="fade-up"
            className="text-center max-w-xl mx-auto mb-10 sm:mb-12"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary dark:text-sky-400 block mb-2">
              {isId ? "Pengawasan & Strategi" : "Oversight & Strategy"}
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-corporate-black dark:text-white tracking-tight">
              {isId ? "Dewan Komisaris" : "Board of Commissioners"}
            </h3>
            <div className="w-12 h-1 bg-primary/40 rounded-full mx-auto mt-3" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-2xl mx-auto">
            {BOARD_OF_COMMISSIONERS.map((leader, idx) => (
              <LeaderCard
                key={leader.id}
                leader={leader}
                affiliation="Otsuka Group"
                isId={isId}
                delay={idx * 100}
                onSelect={setSelectedLeader}
              />
            ))}
          </div>
        </div>

        {/* SUB-SEKSI B: DEWAN DIREKSI (3-Column Centered Fixed Grid) */}
        <div className="mb-16 sm:mb-20">
          <ScrollReveal
            animation="fade-up"
            className="text-center max-w-xl mx-auto mb-10 sm:mb-12"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary dark:text-sky-400 block mb-2">
              {isId ? "Kepemimpinan Eksekutif" : "Executive Leadership"}
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-corporate-black dark:text-white tracking-tight">
              {isId ? "Dewan Direksi" : "Board of Directors"}
            </h3>
            <div className="w-12 h-1 bg-primary/40 rounded-full mx-auto mt-3" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 max-w-4xl mx-auto">
            {BOARD_OF_DIRECTORS.map((leader, idx) => (
              <LeaderCard
                key={leader.id}
                leader={leader}
                affiliation="PT Widatra Bhakti"
                isId={isId}
                delay={idx * 100}
                onSelect={setSelectedLeader}
              />
            ))}
          </div>
        </div>

        {/* SUB-SEKSI C: TATA KELOLA KORPORASI (Corporate Governance Bridge) */}
        <div className="pt-14 sm:pt-16 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <ScrollReveal animation="fade-right" className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tint dark:bg-white/[0.06] text-primary text-[10px] font-bold uppercase tracking-[0.22em] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              {isId ? "Tata Kelola Korporasi" : "Corporate Governance"}
            </span>
            <h3 className="text-[26px] sm:text-[32px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.025em] mb-4">
              {isId ? "Dibangun atas" : "Built on"}{" "}
              <span className="font-serif-italic font-normal text-primary">
                {isId ? "integritas & kepatuhan." : "integrity & compliance."}
              </span>
            </h3>
            <p className="text-corporate-gray leading-relaxed text-sm sm:text-base">
              {isId
                ? "Kerangka tata kelola PT Widatra Bhakti mengintegrasikan pengawasan independen Dewan Komisaris dan keunggulan operasional Dewan Direksi sesuai standar Otsuka Pharmaceutical Global."
                : "Our corporate governance framework combines independent oversight by the Board of Commissioners and operational excellence by the Board of Directors aligned with Otsuka Global standards."}
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.id}
                animation="fade-up"
                delay={idx * 80}
                className="rounded-2xl p-5 bg-white dark:bg-card border border-black/[0.06] dark:border-white/[0.08] hover:border-primary/40 transition-colors shadow-xs"
              >
                <div className="w-8 h-8 rounded-xl bg-brand-tint dark:bg-white/[0.08] text-primary flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="font-semibold text-sm sm:text-base mb-1 text-corporate-black dark:text-white">
                  {isId ? pillar.titleId : pillar.titleEn}
                </h4>
                <p className="text-xs text-corporate-gray leading-relaxed">
                  {isId ? pillar.descId : pillar.descEn}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL DETAIL PROFIL EKSEKUTIF SAAT KARTU DIKLIK */}
      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedLeader.name}
          className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-[28px] max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-sky-100 dark:border-sky-900 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label={isId ? "Tutup profil" : "Close profile"}
              onClick={() => setSelectedLeader(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-corporate-gray hover:text-corporate-black dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <div className="w-20 h-24 rounded-2xl overflow-hidden bg-slate-900 flex-shrink-0 border border-primary/20 shadow-md">
                <img
                  src={selectedLeader.photo}
                  alt={selectedLeader.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pr-8">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-tint dark:bg-white/[0.08] text-primary text-[10px] font-bold uppercase tracking-wider">
                  {selectedLeader.category === "komisaris"
                    ? isId
                      ? "Dewan Komisaris"
                      : "Board of Commissioners"
                    : isId
                      ? "Dewan Direksi"
                      : "Board of Directors"}
                </span>
                <h3 className="text-xl font-bold text-corporate-black dark:text-white mt-1.5">
                  {selectedLeader.name}
                </h3>
                <p className="text-xs text-primary dark:text-sky-400 font-semibold mt-0.5">
                  {isId ? selectedLeader.role : selectedLeader.roleEn}
                </p>
                {selectedLeader.division && (
                  <div className="text-[11px] text-corporate-gray dark:text-gray-400 mt-1">
                    {isId
                      ? selectedLeader.division
                      : selectedLeader.divisionEn ?? selectedLeader.division}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-corporate-gray dark:text-gray-300 leading-relaxed">
              <p>{isId ? selectedLeader.bio : selectedLeader.bioEn}</p>
              <div className="p-3.5 rounded-xl bg-brand-tint/40 dark:bg-slate-800/60 border-l-3 border-primary italic">
                "{isId ? selectedLeader.quote : selectedLeader.quoteEn}"
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs text-corporate-gray">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-primary" />
                <span>Otsuka Group Indonesia</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-brand-deep transition-colors cursor-pointer"
              >
                {isId ? "Tutup" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
