import { ArrowRight, Sparkles, LineChart, Brain, ShieldCheck } from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

export default function AIPlatform() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-tint via-white to-white py-12 md:py-20">
        <div className="container-page grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow">AI platform</span>
            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-ink-900">
              <span className="italic text-brand">AiHealth.clinic</span> — clinical intelligence for diabetes & obesity
            </h1>
            <p className="mt-4 prose-readable">
              India's first AI-powered precision-health platform for diabetes and obesity, founded by Dr. Bhograj. 18 years of endocrinology expertise, encoded into a clinical-intelligence system used by physicians and patients across India.
            </p>
            <a href={profile.aiHealthUrl} target="_blank" rel="noreferrer" className="btn-primary btn-md mt-6">
              Visit AiHealth.clinic <ArrowRight size={16} />
            </a>
          </div>

          {/* Lighter MMIQ card on a brand-tint surface */}
          <div className="lg:col-span-5">
            <div className="card p-6 shadow-md bg-gradient-to-br from-white to-brand-tint">
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-brand-ink font-semibold">
                <Sparkles size={14} className="text-brand" /> Live MMIQ score
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <div className="text-[64px] font-bold tabular-nums text-ink-900">82</div>
                <div className="text-ink-500 text-[14px]">/ 100</div>
              </div>
              <div className="text-[13px] text-ink-500">Metabolic-Mental IQ — composite risk score</div>
              <div className="mt-2 h-1.5 bg-surface-100 rounded-full overflow-hidden">
                <div className="h-full bg-success" style={{ width: "82%" }} />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-[12px]">
                {[
                  ["Glucose", "Stable", "success"],
                  ["Insulin", "Borderline", "warning"],
                  ["Lipids", "Optimal", "success"],
                ].map(([k, v, tone]) => (
                  <div key={k} className="bg-white border border-ink-200 rounded-md p-3">
                    <div className="text-ink-500">{k}</div>
                    <div className="font-semibold mt-1 text-ink-900">{v}</div>
                    <div className={`mt-1 h-0.5 rounded-full ${tone === "success" ? "bg-success" : "bg-warning"}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Pillars" title="How the platform works" lead="A clinical-intelligence system that combines CGM, lifestyle, and medical data to support diabetes, obesity, and endocrine care.">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { i: Brain, t: "MMIQ score", b: "A proprietary AI risk score that quantifies a patient's metabolic health — combining biomarkers, lifestyle data, and clinical history into a single actionable number." },
            { i: LineChart, t: "CGM analytics", b: "Real-time glucose trend analysis, ambulatory glucose profile interpretation, and personalised insulin recommendations powered by ML trained on Indian patient data." },
            { i: ShieldCheck, t: "Doctor-in-the-Loop", b: "AI handles data analysis and routine monitoring. The physician makes every clinical decision. Speed and scale of AI with the judgement and accountability of a specialist." },
          ].map((x) => (
            <div key={x.t} className="card p-6">
              <span className="inline-grid place-items-center w-12 h-12 rounded-md bg-brand-soft text-brand mb-4">
                <x.i size={22} />
              </span>
              <h3 className="text-[20px] font-bold text-ink-900">{x.t}</h3>
              <p className="mt-2 text-[15px] text-ink-700 leading-relaxed">{x.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="soft" eyebrow="Partners" title="Hospitals, clinics & providers">
        <div className="prose-readable">
          <p>
            We work with hospitals, diabetes clinics, and digital health partners across India to deploy AiHealth.clinic. The platform provides AI-assisted decision support to specialist clinicians and lets you scale specialist-level care to a much larger patient panel — without sacrificing oversight or accountability.
          </p>
          <p className="mt-3">
            For partnership and pilot enquiries, please contact us via the platform or write to <a className="text-brand font-semibold underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
