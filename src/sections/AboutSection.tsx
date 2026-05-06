import { GraduationCap, Languages, Globe } from "lucide-react";
import { profile } from "../data/profile";

export default function AboutSection() {
  return (
    <section id="about" className="bg-warm-50 py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow-on-warm">The doctor</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            A career built at the intersection of medicine & technology
          </h2>
        </header>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Portrait + qualifications */}
          <div className="lg:col-span-5">
            <div className="card overflow-hidden shadow-md">
              <div className="aspect-[4/5] bg-gradient-to-br from-warm-100 to-warm-50 relative">
                <img
                  src={profile.photoUrl}
                  alt="Dr. Abhijit Bhograj at AiHealth Clinic, RMV Extension, Bangalore"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink-900/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className="bg-white/90 backdrop-blur rounded-md px-3 py-2 text-[12px] font-semibold text-ink-900">
                    Dr. Abhijit Bhograj
                  </div>
                  <span className="bg-brand text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    DM
                  </span>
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

            {/* Inline meta cards */}
            <div className="mt-6 space-y-3">
              <div className="bg-white border border-warm-100 rounded-md p-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                  <GraduationCap size={13} className="text-brand" /> Qualifications
                </div>
                <ul className="mt-2 space-y-2 text-[13px]">
                  {profile.qualifications.map((q) => (
                    <li key={q.degree}>
                      <span className="font-semibold text-ink-900">{q.degree}</span>
                      <span className="text-ink-500"> · {q.institution} · {q.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-warm-100 rounded-md p-4 grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    <Languages size={13} className="text-brand" /> Languages
                  </div>
                  <p className="mt-1 text-[13px] text-ink-700">Six languages</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    <Globe size={13} className="text-brand" /> Hospital
                  </div>
                  <p className="mt-1 text-[13px] text-ink-700">Manipal (Hebbal)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio + Timeline */}
          <div className="lg:col-span-7">
            <div className="prose-readable space-y-4">
              <p>
                Dr. Bhograj is a triple-qualified consultant endocrinologist (MBBS · MD · DM) practising in Bangalore. Across 18 years, he has treated over 300,000 patients spanning diabetes, thyroid, obesity, and complex hormonal disorders. He heads the endocrinology department at Manipal Hospitals (Hebbal) and founded AiHealth.clinic — an AI-powered precision-health platform for diabetes and obesity.
              </p>
              <p>
                Since 2007, he has provided specialist care at Padmashri Dr. B. Ramana Rao's rural clinic in T. Begur village, Karnataka, conducting over 400 free medical camps for underserved populations. He is a principal investigator on four international clinical trials and has contributed to three textbook chapters.
              </p>
            </div>

            {/* Timeline */}
            <ol className="relative border-l-2 border-brand/20 ml-3 mt-10 space-y-7">
              {profile.timeline.map((t) => (
                <li key={t.title} className="pl-6 md:pl-10 relative">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand ring-4 ring-warm-50 shadow-sm" />
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-warm-accent">{t.period}</div>
                  <h3 className="mt-1 text-[16px] font-semibold text-ink-900">{t.title}</h3>
                  <p className="mt-1 text-[14px] text-ink-700 leading-relaxed">{t.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
