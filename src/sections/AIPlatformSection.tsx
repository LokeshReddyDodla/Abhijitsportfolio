import { ArrowRight, Sparkles, Brain, LineChart, ShieldCheck } from "lucide-react";
import { profile } from "../data/profile";

export default function AIPlatformSection() {
  return (
    <section id="ai" className="bg-white py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow">AI platform</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            Building the future of Indian healthcare
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            As Founder of <strong>AiHealth.clinic</strong>, Dr. Bhograj is making 18 years of endocrinology expertise available to every patient in India — through AI.
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { i: Brain, t: "MMIQ score", b: "AI risk score combining biomarkers, lifestyle data, and clinical history into one actionable number." },
                { i: LineChart, t: "CGM analytics", b: "Real-time glucose trends, AGP interpretation, personalised insulin guidance." },
                { i: ShieldCheck, t: "Doctor-in-the-Loop", b: "AI handles analysis. Physician makes every clinical decision." },
              ].map((x) => (
                <div key={x.t} className="card p-5">
                  <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-3">
                    <x.i size={18} />
                  </span>
                  <h3 className="text-[16px] font-bold text-ink-900">{x.t}</h3>
                  <p className="mt-1.5 text-[13px] text-ink-700 leading-relaxed">{x.b}</p>
                </div>
              ))}
            </div>
            <a
              href={profile.aiHealthUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary btn-md mt-6"
            >
              Visit AiHealth.clinic <ArrowRight size={16} />
            </a>
          </div>

          {/* MMIQ live card */}
          <div className="lg:col-span-5">
            <div className="card p-6 shadow-md bg-gradient-to-br from-white to-brand-tint">
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-brand-ink font-semibold">
                <Sparkles size={14} className="text-brand" /> Live MMIQ score
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <div className="text-[56px] font-bold tabular-nums text-ink-900 leading-none">82</div>
                <div className="text-ink-500 text-[14px]">/ 100</div>
              </div>
              <div className="text-[13px] text-ink-500 mt-1">Metabolic-Mental IQ — composite risk</div>
              <div className="mt-3 h-1.5 bg-surface-100 rounded-full overflow-hidden">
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
      </div>
    </section>
  );
}
