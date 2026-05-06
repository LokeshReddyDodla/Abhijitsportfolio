import { ArrowRight, CheckCircle2, Pill, Activity, HeartPulse, Microscope } from "lucide-react";
import { profile } from "../data/profile";
import { scrollTo } from "../lib/scroll";

const ICONS = { glp1: Pill, diabetes: Activity, thyroid: HeartPulse, pcos: Microscope };

const details: Record<string, string[]> = {
  glp1: [
    "Comprehensive metabolic assessment",
    "Hormonal root-cause analysis",
    "Structured dose escalation",
    "CGM-guided long-term monitoring",
  ],
  diabetes: [
    "Type 1, Type 2, gestational",
    "CGM interpretation & optimisation",
    "Insulin & basal-bolus regimens",
    "Diabetes reversal protocols",
  ],
  thyroid: [
    "Optimal levothyroxine dosing",
    "Hyperthyroidism / Graves'",
    "Nodule & cancer evaluation",
    "Hashimoto's thyroiditis",
  ],
  pcos: [
    "Insulin resistance assessment",
    "Androgen / hormone profiling",
    "Adrenal & pituitary evaluation",
    "Lifestyle & pharmacology plan",
  ],
};

export default function Specialities() {
  return (
    <section id="specialities" className="bg-white py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow">Specialities</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            What Dr. Bhograj treats
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            Specialist endocrinology grounded in clinical evidence, international research, and AI-powered precision.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {profile.conditions.map((c) => {
            const Icon = ICONS[c.slug as keyof typeof ICONS];
            return (
              <article key={c.slug} className="card p-5 flex flex-col">
                <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-4">
                  <Icon size={20} />
                </span>
                <h3 className="text-[17px] font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-1.5 text-[13px] text-ink-500 leading-relaxed">{c.tagline}</p>

                <ul className="mt-4 space-y-2 text-[13px] text-ink-700">
                  {details[c.slug].map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-brand mt-0.5 shrink-0" /> {d}
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  onClick={(e) => { e.preventDefault(); scrollTo("book"); }}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:gap-2 transition-all"
                >
                  Book a consultation <ArrowRight size={14} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
