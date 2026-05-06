import { Link } from "react-router-dom";
import { ArrowRight, Phone, CheckCircle2, AlertTriangle } from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

const protocol = [
  { step: "01", title: "Assess", body: "Comprehensive metabolic assessment — thyroid, insulin resistance, cortisol, sex hormones, lipid and inflammatory markers." },
  { step: "02", title: "Prescribe", body: "Personalised GLP-1 prescription based on your profile, comorbidities, and goals. Specialist-supervised throughout." },
  { step: "03", title: "Titrate", body: "Structured dose escalation to minimise nausea and GI effects. Weekly check-ins for the first month." },
  { step: "04", title: "Maintain", body: "CGM-guided long-term monitoring. Lifestyle, behaviour, and hormonal support to sustain results." },
];

const sideEffects = [
  { title: "Nausea & reduced appetite", body: "Most common; typically resolves in 4–6 weeks. We start at the lowest effective dose and titrate gradually." },
  { title: "Occasional vomiting", body: "Manageable with dose timing, hydration strategies, and anti-emetics if necessary." },
  { title: "Thyroid monitoring", body: "Routine thyroid checks; contraindicated if family history of medullary thyroid carcinoma." },
  { title: "Pancreatic / gallbladder", body: "Baseline and follow-up bloods; we monitor for pancreatic enzymes and gallbladder symptoms." },
];

export default function Glp1() {
  const glp1Faqs = profile.faqs.filter((f) => f.cat === "GLP-1");

  return (
    <>
      <section className="bg-gradient-to-b from-brand-tint via-white to-white py-12 md:py-20">
        <div className="container-page grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <span className="eyebrow">GLP-1 therapy</span>
            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-ink-900">
              Medical weight loss with <span className="italic text-brand">GLP-1 therapy</span>
            </h1>
            <p className="mt-4 prose-readable">
              Endocrinologist-prescribed semaglutide (Ozempic / Wegovy) and tirzepatide (Mounjaro) — with the metabolic assessment, hormonal profiling, and CGM-guided monitoring needed to make the therapy safe and sustained.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/book" className="btn-primary btn-md">
                Book a consultation <ArrowRight size={16} />
              </Link>
              <a href={`tel:${profile.phones.primaryTel}`} className="btn-secondary btn-md">
                <Phone size={16} /> {profile.phones.primary}
              </a>
            </div>
          </div>

          {/* MINI BOOKING CARD */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="card p-6 shadow-md">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-brand">Quick check</div>
              <h3 className="mt-1 text-[20px] font-bold text-ink-900">Is GLP-1 right for you?</h3>
              <ul className="mt-4 space-y-2 text-[14px] text-ink-700">
                {[
                  "BMI 27 or higher",
                  "Type 2 diabetes or pre-diabetes",
                  "Prior weight-loss attempts plateaued",
                  "Looking for non-surgical option",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-success mt-0.5 shrink-0" /> {c}
                  </li>
                ))}
              </ul>
              <Link to="/book" className="btn-primary btn-md mt-5 w-full">
                Book a consultation <ArrowRight size={16} />
              </Link>
              <p className="mt-3 text-[12px] text-ink-500 leading-relaxed">
                Final decision is made by Dr. Bhograj after a full metabolic assessment.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* OUTCOMES */}
      <Section eyebrow="Outcomes" title="What the evidence shows" lead="Average body-weight reduction with GLP-1 receptor agonists across 68–72 weeks of supervised therapy in clinical trials.">
        <div className="grid md:grid-cols-3 gap-4">
          {profile.glp1.map((g, i) => (
            <div key={g.drug} className="card p-6">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-[16px] font-semibold text-ink-900">{g.drug}</span>
                <span className="text-[34px] font-bold text-brand tabular-nums">~{g.weightLoss}%</span>
              </div>
              <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand rounded-full" style={{ width: `${(g.weightLoss / 25) * 100}%`, transitionDelay: `${i * 100}ms` }} />
              </div>
              <p className="mt-3 text-[13px] text-ink-500">Body-weight reduction in clinical trials.</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-ink-500 max-w-prose">
          Source data: STEP 1 / SURMOUNT-1 trial outcomes; review of meta-analyses. Individual results vary. Discussed in detail at consultation.
        </p>
      </Section>

      {/* PROTOCOL */}
      <Section bg="soft" eyebrow="Programme" title="Your 4-step protocol">
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {protocol.map((p) => (
            <li key={p.step} className="card p-5">
              <div className="text-[12px] font-semibold text-brand">STEP {p.step}</div>
              <h3 className="mt-1 text-[18px] font-bold text-ink-900">{p.title}</h3>
              <p className="mt-2 text-[14px] text-ink-700 leading-relaxed">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* SIDE EFFECTS */}
      <Section eyebrow="Safety" title="Side-effects, and how we manage them">
        <div className="bg-warning/5 border-l-4 border-warning p-4 rounded-md mb-6 flex items-start gap-3">
          <AlertTriangle size={18} className="text-warning shrink-0 mt-0.5" />
          <p className="text-[14px] text-ink-700 leading-relaxed">
            <strong>GLP-1 medications are prescription-only.</strong> They should be initiated by a qualified endocrinologist or diabetologist, with proper baseline workup and ongoing monitoring. Avoid online-only providers.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {sideEffects.map((s) => (
            <div key={s.title} className="card p-5">
              <h3 className="text-[16px] font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-[14px] text-ink-700 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* COST */}
      <Section bg="soft" eyebrow="Cost" title="Transparent, no surprises">
        <div className="prose-readable">
          <p>GLP-1 medication costs have reduced significantly since semaglutide patent expiry (2026), and generic options are now available in India. Our complete programme includes consultation, full metabolic assessment, hormone panel, prescription, and follow-up monitoring.</p>
          <p className="mt-3">For current pricing, please call <a className="text-brand font-semibold underline" href={`tel:${profile.phones.primaryTel}`}>{profile.phones.primary}</a>.</p>
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ" title="Common GLP-1 questions">
        <div className="grid md:grid-cols-2 gap-4">
          {glp1Faqs.map((f) => (
            <details key={f.q} className="group card p-5">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="text-[16px] font-semibold text-ink-900 pr-4">{f.q}</span>
                <span className="shrink-0 w-7 h-7 grid place-items-center rounded-full border border-ink-200 text-brand font-bold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[15px] text-ink-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* FINAL CTA */}
      <section className="bg-ink-900 on-dark text-white py-16">
        <div className="container-page text-center max-w-2xl mx-auto">
          <span className="eyebrow-on-dark">Next step</span>
          <h2 className="mt-3 text-[28px] md:text-[32px] font-bold leading-tight">Ready to start your weight-loss programme?</h2>
          <p className="mt-3 text-white/70">Book a consultation. We'll do the full metabolic assessment and design a programme that's right for you.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/book" className="btn-on-dark btn-md">
              Book a consultation <ArrowRight size={16} />
            </Link>
            <a href={`tel:${profile.phones.primaryTel}`} className="btn-ghost-light btn-md">
              <Phone size={16} /> {profile.phones.primary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
