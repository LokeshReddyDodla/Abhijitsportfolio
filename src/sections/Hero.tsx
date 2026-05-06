import {
  Phone, ArrowRight, Award, ShieldCheck, GraduationCap, BadgeCheck, Sparkles,
} from "lucide-react";
import { profile } from "../data/profile";
import { scrollTo } from "../lib/scroll";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-tint via-white to-white" />
      <div className="absolute -top-32 -right-40 w-[480px] h-[480px] rounded-full bg-brand/8 blur-3xl -z-10" />
      <div className="absolute top-40 left-0 w-[280px] h-[280px] rounded-full bg-warm-50 blur-3xl -z-10" />
      <div className="absolute inset-0 bg-grid-soft bg-grid-24 opacity-40 -z-10" />

      <div className="container-page pt-12 md:pt-20 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT */}
          <div className="lg:col-span-7 lg:pt-6">
            <div className="inline-flex items-center gap-2 bg-white border border-ink-200 rounded-full pl-2 pr-4 py-1.5 shadow-sm">
              <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-success/10 text-success">
                <BadgeCheck size={14} />
              </span>
              <span className="text-[12px] font-semibold text-ink-700 tracking-wide">Accepting new patients · Mon–Sat</span>
            </div>

            <h1 className="mt-6 font-bold text-ink-900 text-[clamp(2.4rem,5.4vw,3.75rem)] leading-[1.02] tracking-[-0.02em]">
              Precision endocrinology<br />
              for <span className="italic text-brand">diabetes, obesity & thyroid</span>
            </h1>

            <p className="mt-6 prose-readable">
              18 years. 300,000+ patients. Specialist care at AiHealth Clinic, RMV Extension — with online consultations across India through AiHealth.clinic.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#book"
                onClick={(e) => { e.preventDefault(); scrollTo("book"); }}
                className="btn-primary btn-md"
              >
                Book a consultation <ArrowRight size={16} />
              </a>
              <a href={`tel:${profile.phones.primaryTel}`} className="btn-secondary btn-md">
                <Phone size={16} /> {profile.phones.primary}
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-10 pt-6 border-t border-ink-200/80 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-ink-500">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink-700">
                <GraduationCap size={14} className="text-brand" /> MBBS · MD · DM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-brand" /> Manipal Hospitals (Hebbal)
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5">
                <Award size={14} className="text-brand" /> ET Inspiring Endocrinologist 2019
              </span>
            </div>
          </div>

          {/* RIGHT — Real portrait + composed trust cards */}
          <div className="lg:col-span-5 relative">
            <div className="card overflow-hidden shadow-lg max-w-md mx-auto">
              {/* Photograph with subtle teal-toned gradient overlay for caption legibility */}
              <div className="aspect-[4/5] relative bg-gradient-to-br from-brand-tint to-warm-50">
                <img
                  src={profile.photoUrl}
                  alt="Dr. Abhijit Bhograj — DM Endocrinologist, AiHealth Clinic, Bangalore"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  onError={(e) => {
                    // If the external image fails, swap to the abstract gradient placeholder so the layout never breaks.
                    e.currentTarget.style.display = "none";
                  }}
                />
                {/* Gradient scrim for caption */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/80 via-ink-900/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] opacity-90 font-semibold">Specialist</div>
                    <div className="text-[18px] font-bold leading-tight mt-1">Dr. Abhijit Bhograj</div>
                    <div className="text-[12px] opacity-90">DM Endocrinology · Bangalore</div>
                  </div>
                  <span className="inline-grid place-items-center w-12 h-12 rounded-full bg-white/15 backdrop-blur ring-2 ring-white/30 font-bold text-[14px]">AB</span>
                </div>
              </div>
              <div className="p-5 grid grid-cols-3 divide-x divide-ink-200">
                {[
                  { v: "18", l: "Years" },
                  { v: "300K+", l: "Patients" },
                  { v: "4", l: "Trials" },
                ].map((s) => (
                  <div key={s.l} className="text-center px-2">
                    <div className="text-[20px] font-bold text-ink-900 tabular-nums">{s.v}</div>
                    <div className="text-[11px] uppercase tracking-wider text-ink-500 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating MMIQ-style mini card */}
            <div className="hidden md:block absolute -bottom-6 -left-4 lg:-left-8 card p-4 shadow-md w-56">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-ink-500">
                <Sparkles size={12} className="text-brand" /> MMIQ score
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-[28px] font-bold text-ink-900 leading-none tabular-nums">82</span>
                <span className="text-[12px] text-ink-500">/ 100</span>
              </div>
              <div className="mt-2 h-1.5 bg-surface-100 rounded-full overflow-hidden">
                <div className="h-full bg-success" style={{ width: "82%" }} />
              </div>
              <div className="text-[11px] text-ink-500 mt-1.5">Metabolic-Mental IQ</div>
            </div>

            <div className="hidden md:block absolute -top-4 -right-4 lg:-right-6 card px-4 py-3 shadow-md">
              <div className="text-[11px] uppercase tracking-wider text-ink-500">Awarded</div>
              <div className="text-[13px] font-semibold text-ink-900 mt-0.5 leading-snug max-w-[170px]">
                Diabetologist of the Year — South 2023
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
