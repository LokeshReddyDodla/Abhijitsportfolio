import { ExternalLink } from "lucide-react";
import { profile } from "../data/profile";

export default function ResearchSection() {
  return (
    <section id="research" className="bg-surface-50 py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow">Research</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            Peer-reviewed research & textbook contributions
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            Consensus guidelines, peer-reviewed publications, and contributions to medical education shaping clinical practice across India.
          </p>
        </header>

        {/* Trials */}
        <div className="mb-10">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-ink-500 mb-3">
            Principal investigator · 4 international clinical trials
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {profile.trials.map((t) => (
              <div key={t} className="card p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-brand">Trial</div>
                <div className="mt-1 text-[16px] font-bold text-ink-900">{t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="space-y-4 max-w-4xl">
          {profile.publications.map((pub) => (
            <article key={pub.title} className="card p-5">
              <h3 className="text-[17px] md:text-[18px] font-bold text-ink-900">{pub.title}</h3>
              <div className="mt-1 text-[13px] text-brand font-semibold">{pub.venue}</div>
              {pub.meta && <div className="mt-1 text-[12px] text-ink-500">{pub.meta}</div>}
              {pub.summary && <p className="mt-3 text-[14px] text-ink-700 leading-relaxed">{pub.summary}</p>}
              {pub.links && (
                <div className="mt-3 flex flex-wrap gap-3">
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
      </div>
    </section>
  );
}
