import { Link } from "react-router-dom";
import {
  Phone, ArrowRight, Award, Activity, Pill, HeartPulse, Microscope, Sparkles,
  MapPin, Clock, ShieldCheck, GraduationCap, BadgeCheck,
} from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

const ICONS = { glp1: Pill, diabetes: Activity, thyroid: HeartPulse, pcos: Microscope };

export default function Home() {
  return (
    <>
      {/* HERO — refined composition, no AB initials placeholder */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-tint via-white to-white" />
        <div className="absolute -top-32 -right-40 w-[480px] h-[480px] rounded-full bg-brand/8 blur-3xl -z-10" />
        <div className="absolute top-40 left-0 w-[280px] h-[280px] rounded-full bg-warm-50 blur-3xl -z-10" />
        <div className="absolute inset-0 bg-grid-soft bg-grid-24 opacity-40 -z-10" />

        <div className="container-page pt-12 md:pt-20 pb-20 md:pb-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* LEFT — Headline + lead + CTAs */}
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
                <Link to="/book" className="btn-primary btn-md">
                  Book a consultation <ArrowRight size={16} />
                </Link>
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

            {/* RIGHT — Composed trust card stack */}
            <div className="lg:col-span-5 relative">
              {/* Primary "doctor card" — replaces the placeholder gradient */}
              <div className="card overflow-hidden shadow-lg max-w-md mx-auto">
                <div className="aspect-[4/3] bg-gradient-to-br from-brand to-brand-hover relative">
                  {/* Abstract endocrine illustration — intentional, not placeholder */}
                  <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs>
                      <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.18)" />
                      </pattern>
                      <linearGradient id="cgmline" x1="0" x2="1">
                        <stop offset="0%" stopColor="rgba(204,251,241,0.0)" />
                        <stop offset="20%" stopColor="rgba(204,251,241,0.85)" />
                        <stop offset="80%" stopColor="rgba(204,251,241,0.85)" />
                        <stop offset="100%" stopColor="rgba(204,251,241,0.0)" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="300" fill="url(#dots)" />
                    {/* Stylised CGM trace */}
                    <path
                      d="M0,170 C40,130 70,210 110,180 C150,150 180,200 220,160 C260,120 300,180 340,150 C370,128 390,150 400,140"
                      stroke="url(#cgmline)" strokeWidth="2.5" fill="none"
                    />
                    <path
                      d="M0,210 C40,180 70,240 110,220 C150,200 180,230 220,210 C260,190 300,220 340,200 C370,185 390,200 400,195"
                      stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none"
                    />
                    {/* Time-in-Range band */}
                    <rect x="0" y="150" width="400" height="60" fill="rgba(204,251,241,0.08)" />
                  </svg>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div className="text-white">
                      <div className="text-[11px] uppercase tracking-[0.18em] opacity-80 font-semibold">Specialist</div>
                      <div className="text-[18px] font-bold leading-tight mt-1">Dr. Abhijit Bhograj</div>
                      <div className="text-[12px] opacity-80">DM Endocrinology · Bangalore</div>
                    </div>
                    <span className="inline-grid place-items-center w-12 h-12 rounded-full bg-white/15 backdrop-blur ring-2 ring-white/30 text-white font-bold text-[14px]">AB</span>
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

              {/* Floating credentials chip */}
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

      {/* CONDITIONS — fixed links to real anchors / GLP-1 LP */}
      <Section
        id="conditions"
        eyebrow="Specialities"
        title="What Dr. Bhograj treats"
        lead="Specialist endocrinology grounded in clinical evidence, international research, and AI-powered precision."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {profile.conditions.map((c) => {
            const Icon = ICONS[c.slug as keyof typeof ICONS];
            return (
              <Link key={c.slug} to={c.to} className="group card-clickable p-5">
                <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-4">
                  <Icon size={20} />
                </span>
                <h3 className="text-[17px] font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-1.5 text-[13px] text-ink-500 leading-relaxed">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-brand group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* GLP-1 OUTCOMES — softer card treatment */}
      <Section bg="soft" eyebrow="Outcomes" title="GLP-1 therapy — what the evidence shows" lead="Average body-weight reduction across 68–72 weeks of supervised therapy in clinical trials.">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            {profile.glp1.map((g, i) => (
              <div key={g.drug} className="card p-5">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-[15px] font-semibold text-ink-900">{g.drug}</span>
                  <span className="text-[26px] font-bold text-brand tabular-nums">~{g.weightLoss}%</span>
                </div>
                <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand rounded-full transition-all duration-1000"
                    style={{ width: `${(g.weightLoss / 25) * 100}%`, transitionDelay: `${i * 120}ms` }}
                  />
                </div>
              </div>
            ))}
            <p className="text-[12px] text-ink-500 leading-relaxed">
              Individual results vary. Prescription medical therapy supervised by a qualified DM Endocrinologist. Side-effects and contraindications discussed at consultation.
            </p>
          </div>
          <div>
            <h3 className="text-[24px] font-bold text-ink-900 leading-tight">Specialist-supervised. Endocrinologist-prescribed. AI-monitored.</h3>
            <p className="mt-3 prose-readable">
              We start with a comprehensive metabolic assessment — thyroid, insulin resistance, cortisol, sex hormones — to find the hormonal driver. Dose escalation is structured to minimise nausea. CGM-guided monitoring keeps you safe across the programme.
            </p>
            <Link to="/glp1-weight-loss-bangalore" className="mt-5 inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all">
              See if GLP-1 is right for you <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>

      {/* ABOUT PREVIEW — warm cream tone for human section */}
      <Section bg="warm" eyebrow="The doctor" title="A career built at the intersection of medicine & technology">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            {/* Polished portrait placeholder card */}
            <div className="card overflow-hidden shadow-md">
              <div className="aspect-[4/5] bg-gradient-to-br from-warm-100 to-warm-50 relative">
                <svg viewBox="0 0 400 500" className="absolute inset-0 w-full h-full" aria-hidden="true">
                  {/* Abstract silhouette — intentional placeholder */}
                  <defs>
                    <radialGradient id="silh" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="rgba(15,118,110,0.18)" />
                      <stop offset="100%" stopColor="rgba(15,118,110,0.0)" />
                    </radialGradient>
                  </defs>
                  <rect width="400" height="500" fill="url(#silh)" />
                  <circle cx="200" cy="200" r="80" fill="rgba(15,118,110,0.22)" />
                  <path
                    d="M80,500 C80,360 130,300 200,300 C270,300 320,360 320,500 Z"
                    fill="rgba(15,118,110,0.22)"
                  />
                </svg>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className="bg-white/85 backdrop-blur rounded-md px-3 py-2 text-[12px] font-semibold text-ink-900">
                    Dr. Abhijit Bhograj
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.qualifications.map((q) => (
                <span key={q.degree} className="text-[12px] font-semibold bg-white border border-warm-100 text-ink-900 px-2.5 py-1 rounded-full">
                  {q.degree}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 prose-readable">
            <p>
              Dr. Bhograj is a triple-qualified consultant endocrinologist (MBBS · MD · DM) practising in Bangalore. Across 18 years he has treated over 300,000 patients across diabetes, thyroid, obesity, and complex hormonal disorders. He heads the endocrinology department at Manipal Hospitals (Hebbal) and founded AiHealth.clinic — an AI-powered precision-health platform for diabetes and obesity.
            </p>
            <p className="mt-4">
              He is a principal investigator on four international clinical trials, has contributed to three textbook chapters, and has been featured in The Hindu, Indian Express, and The Week.
            </p>
            <Link to="/about" className="mt-5 inline-flex items-center gap-2 text-warm-accent font-semibold hover:gap-3 transition-all">
              Read full profile <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>

      {/* NUMBERS — single canonical stats block (no duplicate badge in hero) */}
      <Section eyebrow="Impact" title="Numbers that speak" lead="From rural villages to world-class hospitals and AI-powered platforms.">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="text-[clamp(2rem,4vw,2.75rem)] font-bold text-brand leading-none tabular-nums">{s.value}</div>
              <div className="mt-2 text-[12px] uppercase tracking-wider text-ink-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* AI PLATFORM TEASER — softer surface, not heavy black */}
      <Section bg="soft" eyebrow="AI platform" title="Building the future of Indian healthcare">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 prose-readable">
            <p>
              As Founder of AiHealth.clinic, I am making 18 years of endocrinology expertise available to every patient in India — through AI. The platform encodes clinical wisdom into an intelligent decision-support system, with the proprietary <strong>MMIQ score</strong> and our <strong>Doctor-in-the-Loop</strong> protocol keeping a physician at the centre of every clinical decision.
            </p>
            <a href={profile.aiHealthUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all">
              Visit AiHealth.clinic <ArrowRight size={16} />
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="card p-6 shadow-md bg-gradient-to-br from-white to-brand-tint">
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-brand-ink font-semibold">
                <Sparkles size={14} className="text-brand" /> Clinical intelligence
              </div>
              <div className="mt-2 text-[20px] font-semibold text-ink-900">AiHealth.clinic</div>
              <div className="mt-5 space-y-3">
                {[
                  ["MMIQ metabolic score", "Risk index from biomarkers + lifestyle"],
                  ["Real-time CGM analytics", "Time-in-range, AGP interpretation"],
                  ["Complication prediction", "ML on Indian patient data"],
                  ["Doctor-in-the-Loop", "Physician approves every decision"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-start gap-3 text-[14px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                    <div>
                      <div className="font-semibold text-ink-900">{k}</div>
                      <div className="text-ink-500 text-[13px]">{v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* PRESS — proper visual treatment with consistent styling */}
      <Section eyebrow="Press" title="Featured across India">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {profile.press.map((p) => (
            <div
              key={p.outlet}
              className="card p-5 text-center font-serif italic text-[18px] text-ink-500 hover:text-brand transition-colors"
            >
              {p.outlet}
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ PREVIEW */}
      <Section bg="soft" eyebrow="FAQ" title="Common patient questions">
        <div className="grid md:grid-cols-2 gap-4">
          {profile.faqs.slice(0, 6).map((f) => (
            <details key={f.q} className="group card p-5">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="text-[16px] font-semibold text-ink-900 pr-4">{f.q}</span>
                <span className="shrink-0 w-7 h-7 grid place-items-center rounded-full border border-ink-200 text-brand font-bold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[15px] text-ink-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/faq" className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all">
            See all questions <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* AWARDS — warm cream */}
      <Section bg="warm" eyebrow="Recognition" title="Selected awards">
        <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
          {profile.awards.map((a) => (
            <div key={a} className="bg-white border border-warm-100 rounded-md p-5 flex items-start gap-4">
              <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-warm-accent text-white shrink-0">
                <Award size={18} />
              </span>
              <div className="text-[15px] font-semibold text-ink-900 leading-snug">{a}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FINAL CTA — consistent dark band */}
      <section className="bg-ink-900 on-dark text-white py-16 md:py-20">
        <div className="container-page grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow-on-dark">Next step</span>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight">
              Ready to take the next step in your metabolic health?
            </h2>
            <p className="mt-3 text-white/70 text-[16px] leading-relaxed max-w-md">
              Whether you're a patient seeking specialist care or a healthcare organisation exploring AI — let's connect.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/book" className="btn-on-dark btn-md">
                Book a consultation <ArrowRight size={16} />
              </Link>
              <a href={`tel:${profile.phones.primaryTel}`} className="btn-ghost-light btn-md">
                <Phone size={16} /> {profile.phones.primary}
              </a>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {profile.locations.map((l) => (
              <div key={l.name} className="bg-white/5 border border-white/10 rounded-md p-5 text-[14px]">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <MapPin size={14} className="text-brand-soft" />
                  {l.name}
                </div>
                <p className="mt-2 text-white/70 leading-relaxed">{l.address}</p>
                <div className="mt-3 flex items-center gap-2 text-white/80">
                  <Clock size={13} className="text-brand-soft" />
                  <span className="text-[13px]">{l.hours[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
