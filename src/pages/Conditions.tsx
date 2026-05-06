import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight, CheckCircle2, Pill, Activity, HeartPulse, Microscope } from "lucide-react";
import { profile } from "../data/profile";

const ICONS = {
  glp1: Pill,
  diabetes: Activity,
  thyroid: HeartPulse,
  pcos: Microscope,
};

export default function Conditions() {
  const { hash } = useLocation();

  // Smooth-scroll to anchor when arriving with a hash
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [hash]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-tint via-white to-white py-12 md:py-20">
        <div className="container-page">
          <span className="eyebrow">Conditions</span>
          <h1 className="mt-3 font-bold text-ink-900 text-[clamp(2rem,4.5vw,3rem)] leading-[1.05] tracking-tight max-w-3xl">
            Specialist care for the full spectrum of <span className="italic text-brand">endocrine & metabolic conditions</span>
          </h1>
          <p className="mt-4 prose-readable">
            Below is the full set of conditions Dr. Bhograj treats. Click any condition to jump to detailed information, signs to watch for, and the treatment approach.
          </p>
        </div>

        {/* Quick nav */}
        <div className="container-page mt-10">
          <nav aria-label="Conditions on this page" className="flex flex-wrap gap-2">
            {profile.conditions.map((c) => {
              const Icon = ICONS[c.slug as keyof typeof ICONS];
              return (
                <a
                  key={c.slug}
                  href={`#${c.anchor}`}
                  className="inline-flex items-center gap-2 bg-white border border-ink-200 hover:border-brand hover:text-brand text-ink-700 text-[14px] font-semibold px-4 py-2.5 rounded-full transition-colors"
                >
                  {Icon && <Icon size={14} />}
                  {c.title}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* DETAILED SECTIONS */}
      {profile.conditions.map((c, idx) => {
        const Icon = ICONS[c.slug as keyof typeof ICONS];
        const isAlt = idx % 2 === 1;
        return (
          <section
            key={c.slug}
            id={c.anchor}
            className={`py-16 md:py-24 scroll-mt-20 ${isAlt ? "bg-warm-50" : "bg-white"}`}
          >
            <div className="container-page grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <span className={isAlt ? "eyebrow-on-warm" : "eyebrow"}>{c.tagline}</span>
                <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-ink-900 leading-tight">
                  {c.title}
                </h2>
                <p className="mt-4 prose-readable">{c.summary}</p>

                <ul className="mt-6 space-y-3">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[15px] text-ink-700">
                      <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-brand-soft text-brand shrink-0 mt-0.5">
                        <CheckCircle2 size={14} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/book" className="btn-primary btn-md">
                    Book a consultation <ArrowRight size={16} />
                  </Link>
                  {c.slug === "glp1" && (
                    <Link to="/glp1-weight-loss-bangalore" className="btn-secondary btn-md">
                      Full GLP-1 programme details
                    </Link>
                  )}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="card p-6 sticky top-24">
                  {Icon && (
                    <span className="inline-grid place-items-center w-12 h-12 rounded-md bg-brand-soft text-brand mb-4">
                      <Icon size={22} />
                    </span>
                  )}
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-ink-500">When to see a specialist</div>
                  <ul className="mt-3 space-y-2 text-[14px] text-ink-700">
                    {whenToSee[c.slug as keyof typeof whenToSee].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-5 border-t border-ink-200">
                    <div className="text-[13px] text-ink-500">Specialist consultation fee</div>
                    <div className="text-[18px] font-bold text-ink-900 mt-1">₹1,000 — AiHealth Clinic</div>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        );
      })}

      {/* FINAL CTA */}
      <section className="bg-ink-900 on-dark text-white py-16 md:py-20">
        <div className="container-page text-center max-w-2xl mx-auto">
          <span className="eyebrow-on-dark">Next step</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight">
            Not sure which condition fits your symptoms?
          </h2>
          <p className="mt-3 text-white/70 leading-relaxed">
            Book a consultation. We'll do the workup, run the right tests, and design a treatment plan based on what we find — not on guesswork.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/book" className="btn-on-dark btn-md">
              Book a consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const whenToSee = {
  glp1: [
    "BMI of 27 or higher with co-morbidities",
    "Type 2 diabetes or pre-diabetes",
    "Plateaued weight loss with diet & exercise",
    "Looking for non-surgical options",
  ],
  diabetes: [
    "HbA1c above 7.5% on standard medication",
    "Hypoglycaemic episodes or large glucose swings",
    "Recently diagnosed Type 1 or Type 2",
    "Considering CGM or insulin pump therapy",
  ],
  thyroid: [
    "Persistent fatigue, weight changes, or hair loss",
    "On levothyroxine but still symptomatic",
    "Thyroid nodule found on ultrasound",
    "Family history of thyroid disease",
  ],
  pcos: [
    "Irregular periods or absent ovulation",
    "Unexplained weight gain, acne, or hair changes",
    "Difficulty conceiving with hormonal markers",
    "Diagnosed PCOS without a treatment plan",
  ],
};
