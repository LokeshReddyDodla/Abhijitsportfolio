import { ArrowRight, AlertTriangle } from "lucide-react";
import { profile } from "../data/profile";
import { scrollTo } from "../lib/scroll";

export default function Glp1Outcomes() {
  return (
    <section id="glp1" className="bg-surface-50 py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow">GLP-1 outcomes</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            Medical weight loss with <span className="italic text-brand">GLP-1 therapy</span>
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            Average body-weight reduction across 68–72 weeks of supervised therapy in clinical trials.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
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
            <div className="bg-warning/5 border-l-4 border-warning p-4 rounded-md flex items-start gap-3">
              <AlertTriangle size={16} className="text-warning shrink-0 mt-0.5" />
              <p className="text-[13px] text-ink-700 leading-relaxed">
                Individual results vary. GLP-1 medications are prescription-only and should be initiated by a qualified endocrinologist with proper baseline workup.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[22px] font-bold text-ink-900 leading-tight">
              Specialist-supervised. Endocrinologist-prescribed. AI-monitored.
            </h3>
            <p className="mt-3 prose-readable">
              We start with a comprehensive metabolic assessment — thyroid, insulin resistance, cortisol, sex hormones — to find the hormonal driver. Dose escalation is structured to minimise nausea. CGM-guided monitoring keeps you safe across the programme.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { step: "01", title: "Assess", body: "Full metabolic & hormonal panel" },
                { step: "02", title: "Prescribe", body: "Personalised GLP-1 selection" },
                { step: "03", title: "Titrate", body: "Structured dose escalation" },
                { step: "04", title: "Maintain", body: "CGM-guided long-term plan" },
              ].map((p) => (
                <div key={p.step} className="card p-4">
                  <div className="text-[11px] font-semibold text-brand">STEP {p.step}</div>
                  <div className="mt-1 text-[15px] font-bold text-ink-900">{p.title}</div>
                  <div className="mt-1 text-[12px] text-ink-500 leading-snug">{p.body}</div>
                </div>
              ))}
            </div>

            <a
              href="#book"
              onClick={(e) => { e.preventDefault(); scrollTo("book"); }}
              className="btn-primary btn-md mt-7"
            >
              See if GLP-1 is right for you <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
