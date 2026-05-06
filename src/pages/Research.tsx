import { ExternalLink } from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

export default function Research() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-soft/40 via-white to-white py-12 md:py-16">
        <div className="container-page">
          <span className="eyebrow">Research & publications</span>
          <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight text-ink-900 max-w-3xl">
            Peer-reviewed research & textbook contributions
          </h1>
          <p className="mt-3 prose-readable">
            Consensus guidelines, peer-reviewed publications, and contributions to medical education shaping clinical practice across India.
          </p>
        </div>
      </section>

      {/* TRIALS */}
      <Section eyebrow="Clinical trials" title="Principal investigator on four international studies">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.trials.map((t) => (
            <div key={t} className="bg-white border border-ink-200 rounded-md p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-brand">Trial</div>
              <div className="mt-1 text-[18px] font-bold text-ink-900">{t}</div>
              <div className="mt-2 text-[12px] text-ink-500">Principal investigator</div>
            </div>
          ))}
        </div>
      </Section>

      {/* PUBLICATIONS */}
      <Section bg="soft" eyebrow="Publications" title="Selected papers & chapters">
        <div className="space-y-4 max-w-4xl">
          {profile.publications.map((pub) => (
            <article key={pub.title} className="bg-white border border-ink-200 rounded-md p-6">
              <h3 className="text-[18px] md:text-[20px] font-bold text-ink-900">{pub.title}</h3>
              <div className="mt-1 text-[13px] text-brand font-semibold">{pub.venue}</div>
              {pub.meta && <div className="mt-1 text-[13px] text-ink-500">{pub.meta}</div>}
              {pub.summary && <p className="mt-3 text-[15px] text-ink-700 leading-relaxed">{pub.summary}</p>}
              {pub.links && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {pub.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:text-brand-hover"
                    >
                      {l.label} <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Research focus" title="Where the work is heading">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { t: "AI in diabetes care", b: "Pattern recognition on continuous-glucose data, automated risk stratification, earlier clinical intervention." },
            { t: "Obesity & metabolic intelligence", b: "Beyond BMI — hormonal profiling, GLP-1 therapies, behavioural analytics for personalised weight management." },
            { t: "CGM & decision support", b: "Time-in-Range, ambulatory glucose profile, real-time sensor data for evidence-based endocrine practice." },
          ].map((x) => (
            <div key={x.t} className="bg-white border border-ink-200 rounded-md p-5">
              <h3 className="text-[16px] font-semibold text-ink-900">{x.t}</h3>
              <p className="mt-2 text-[14px] text-ink-700 leading-relaxed">{x.b}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
