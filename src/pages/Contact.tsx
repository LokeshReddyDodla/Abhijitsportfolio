import { Phone, MapPin, Clock, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import LinkedinGlyph from "../components/icons/LinkedinGlyph";
import Section from "../components/Section";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-tint via-white to-white py-12 md:py-16">
        <div className="container-page">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight text-ink-900 max-w-3xl">
            Get in touch
          </h1>
          <p className="mt-3 prose-readable">
            For appointments, please use the <Link to="/book" className="text-brand font-semibold underline">booking page</Link>. For press, partnerships, and other enquiries, the channels below are best.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-6">
          {profile.locations.map((loc) => (
            <div key={loc.name} className={`rounded-lg p-6 ${loc.isPrimary ? "bg-brand text-white" : "card"}`}>
              <div className={`flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider ${loc.isPrimary ? "text-brand-soft" : "text-brand"}`}>
                <MapPin size={14} /> {loc.isPrimary ? "Primary practice" : "Hospital affiliation"}
              </div>
              <h2 className={`mt-2 text-[22px] font-bold ${loc.isPrimary ? "text-white" : "text-ink-900"}`}>{loc.name}</h2>
              <p className={`mt-2 text-[15px] leading-relaxed ${loc.isPrimary ? "text-white/85" : "text-ink-700"}`}>{loc.address}</p>

              <div className="mt-5 space-y-2 text-[14px]">
                <div className="flex items-start gap-2">
                  <Clock size={14} className={`mt-1 shrink-0 ${loc.isPrimary ? "text-brand-soft" : "text-brand"}`} />
                  <div className="space-y-0.5">
                    {loc.hours.map((h) => <div key={h}>{h}</div>)}
                  </div>
                </div>
                <div className={loc.isPrimary ? "text-white/85" : "text-ink-700"}>
                  Consultation fee: <strong>{loc.fee}</strong>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {loc.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s+/g, "")}`}
                      className={`inline-flex items-center gap-2 text-[14px] font-semibold rounded-md px-4 py-2 transition-colors ${
                        loc.isPrimary ? "bg-white/15 hover:bg-white/25 text-white" : "border-2 border-brand text-brand hover:bg-brand-soft/40"
                      }`}
                    >
                      <Phone size={14} /> {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="soft" eyebrow="Channels" title="Email, social & online">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="card-clickable p-5 group"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-3">
              <Mail size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-ink-500">Email</div>
            <div className="mt-1 text-[15px] text-ink-900 font-semibold">{profile.email}</div>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="card-clickable p-5 group"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-3">
              <LinkedinGlyph size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-ink-500">LinkedIn</div>
            <div className="mt-1 text-[15px] text-ink-900 font-semibold">Connect on LinkedIn</div>
          </a>
          <a
            href={profile.aiHealthUrl}
            target="_blank"
            rel="noreferrer"
            className="card-clickable p-5 group"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-brand-soft text-brand mb-3">
              <ExternalLink size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-ink-500">AiHealth.clinic</div>
            <div className="mt-1 text-[15px] text-ink-900 font-semibold">Online consultations across India</div>
          </a>
        </div>
      </Section>
    </>
  );
}
