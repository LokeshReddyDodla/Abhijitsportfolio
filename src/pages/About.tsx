import { Link } from "react-router-dom";
import { ArrowRight, Award, GraduationCap, Languages, Globe } from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-b from-warm-50 via-white to-white py-16 md:py-20">
        <div className="container-page grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <span className="eyebrow-on-warm">About</span>
            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-ink-900">
              Dr. Abhijit Bhograj
            </h1>
            <p className="mt-3 text-[18px] text-ink-700 leading-relaxed max-w-xl">
              Consultant Endocrinologist · Diabetologist · Obesity Medicine Specialist · Founder, AiHealth.clinic
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="flex flex-wrap gap-2">
              {profile.qualifications.map((q) => (
                <span key={q.degree} className="text-[12px] font-semibold bg-white border border-ink-200 text-ink-900 px-3 py-1.5 rounded-full">
                  {q.degree}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Bio" title="Endocrinology with reach">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 prose-readable space-y-4">
            <p>
              Dr. Abhijit Bhograj (born in Bangalore, Karnataka, India) is a consultant endocrinologist, diabetologist, and obesity medicine specialist practising at AiHealth Clinic, RMV Extension, Bangalore. He holds <strong>MBBS</strong> from JSS Medical College, Mysuru; <strong>MD (Internal Medicine)</strong> from JSS University, Mysuru; and <strong>DM (Endocrinology)</strong> from M. S. Ramaiah Medical College, Bengaluru — making him a triple-qualified specialist in his field.
            </p>
            <p>
              Over 18 years, Dr. Bhograj has treated more than 300,000 patients spanning diabetes, thyroid, and complex hormonal disorders. Since 2007, he has provided specialist care at Padmashri Dr. B. Ramana Rao's rural clinic in T. Begur village, Karnataka, conducting over 400 free medical camps for underserved populations — an experience that continues to shape his mission to democratise specialist healthcare access.
            </p>
            <p>
              In 2018, he co-founded <strong>7Sugar</strong> — an IoT-enabled digital therapeutics platform combining personalised diabetes care with AI and video consultation — with Sensai Healthcare Inc. In 2024, he founded <strong>AiHealth.clinic</strong> — a clinical-intelligence system using the proprietary MMIQ Agentic AI scoring system and the Doctor-in-the-Loop Protocol to combine artificial intelligence with physician oversight at scale.
            </p>
            <p>
              He is a principal investigator on four international clinical trials — Indian Phenotype Registry, ARISE, INHERIT, and REMOLUTION — has contributed to three textbook chapters, and has been featured in The Hindu, Indian Express, and The Week. He speaks six languages and serves as an Abbott AGP Academy trainer and faculty at national CMEs across India.
            </p>
          </div>
          <aside className="lg:col-span-4 space-y-4">
            <div className="card p-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-ink-500">
                <GraduationCap size={14} className="text-brand" /> Qualifications
              </div>
              <ul className="mt-3 space-y-3 text-[14px]">
                {profile.qualifications.map((q) => (
                  <li key={q.degree}>
                    <div className="font-semibold text-ink-900">{q.degree}</div>
                    <div className="text-ink-500">{q.institution} · {q.year}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-ink-500">
                <Languages size={14} className="text-brand" /> Languages
              </div>
              <p className="mt-2 text-[14px] text-ink-700">Six languages spoken</p>
            </div>
            <div className="card p-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-ink-500">
                <Globe size={14} className="text-brand" /> Affiliations
              </div>
              <ul className="mt-2 space-y-1 text-[14px] text-ink-700">
                <li>Abbott AGP Academy — trainer</li>
                <li>National CME faculty</li>
                <li>Manipal Hospitals (Hebbal)</li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section bg="soft" eyebrow="Career" title="From rural clinics to AI platforms">
        <ol className="relative border-l-2 border-brand/20 ml-3 space-y-8 max-w-3xl">
          {profile.timeline.map((t) => (
            <li key={t.title} className="pl-6 md:pl-10 relative">
              <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand ring-4 ring-white shadow-sm" />
              <div className="text-[12px] font-semibold uppercase tracking-wider text-brand">{t.period}</div>
              <h3 className="mt-1 text-[18px] font-semibold text-ink-900">{t.title}</h3>
              <p className="mt-1 text-[15px] text-ink-700 leading-relaxed">{t.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="warm" eyebrow="Recognition" title="Awards">
        <div className="grid sm:grid-cols-3 gap-4">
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

      <Section bg="tint">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-[24px] md:text-[28px] font-bold text-ink-900">Need an appointment or a referral?</h3>
          <p className="mt-2 text-ink-700">In-person at AiHealth Clinic and Manipal Hebbal, or online via AiHealth.clinic.</p>
          <Link to="/book" className="btn-primary btn-md mt-5">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </Section>
    </>
  );
}
