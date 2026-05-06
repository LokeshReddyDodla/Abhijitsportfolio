import { Mail, ExternalLink, Phone, ArrowRight } from "lucide-react";
import LinkedinGlyph from "../components/icons/LinkedinGlyph";
import { profile } from "../data/profile";
import { scrollTo } from "../lib/scroll";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-ink-900 on-dark text-white py-16 md:py-20 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10">
          <span className="eyebrow-on-dark">Contact</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-white">
            Other ways to get in touch
          </h2>
          <p className="mt-3 text-[16px] text-white/70 leading-relaxed max-w-2xl">
            For appointments, please use the booking form above. For press, partnerships, or other enquiries — reach out below.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={`tel:${profile.phones.primaryTel}`}
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md p-5 transition-colors block"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-white/10 text-brand-soft mb-3">
              <Phone size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60">Phone</div>
            <div className="mt-1 text-[15px] font-semibold">{profile.phones.primary}</div>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md p-5 transition-colors block"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-white/10 text-brand-soft mb-3">
              <Mail size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60">Email</div>
            <div className="mt-1 text-[15px] font-semibold break-words">{profile.email}</div>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md p-5 transition-colors block"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-white/10 text-brand-soft mb-3">
              <LinkedinGlyph size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60">LinkedIn</div>
            <div className="mt-1 text-[15px] font-semibold">Connect on LinkedIn</div>
          </a>
          <a
            href={profile.aiHealthUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-md p-5 transition-colors block"
          >
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-white/10 text-brand-soft mb-3">
              <ExternalLink size={18} />
            </span>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60">AI platform</div>
            <div className="mt-1 text-[15px] font-semibold">AiHealth.clinic</div>
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div>
            <h3 className="text-[20px] font-semibold">Ready to book?</h3>
            <p className="mt-1 text-white/60 text-[14px]">Jump back to the booking form above.</p>
          </div>
          <a
            href="#book"
            onClick={(e) => { e.preventDefault(); scrollTo("book"); }}
            className="btn-on-dark btn-md"
          >
            Book a consultation <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
