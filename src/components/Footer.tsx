import { Phone, MapPin, Mail, ExternalLink } from "lucide-react";
import LinkedinGlyph from "./icons/LinkedinGlyph";
import { profile } from "../data/profile";

const sectionLinks = [
  { label: "Specialities", href: "#specialities" },
  { label: "GLP-1 outcomes", href: "#glp1" },
  { label: "About the doctor", href: "#about" },
  { label: "AI platform", href: "#ai" },
  { label: "Research", href: "#research" },
  { label: "FAQ", href: "#faq" },
];

const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  }
};

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-surface-50 mt-0">
      <div className="container-page py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-gradient-to-br from-brand to-brand-hover text-white font-bold text-[14px] shadow-sm">AB</span>
            <span className="text-[15px] font-semibold text-ink-900">{profile.name}</span>
          </div>
          <p className="text-[14px] text-ink-500 leading-relaxed max-w-md">
            DM Endocrinologist specialising in evidence-based diabetes, obesity, and thyroid care. Founder of AiHealth.clinic — building precision metabolic medicine for India.
          </p>
        </div>

        <div>
          <h4 className="text-[12px] font-semibold uppercase tracking-wider text-ink-900 mb-3">On this page</h4>
          <ul className="space-y-2 text-[14px] text-ink-700">
            {sectionLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => handleClick(e, l.href)} className="hover:text-brand">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[12px] font-semibold uppercase tracking-wider text-ink-900 mb-3">Contact</h4>
          <ul className="space-y-2 text-[14px] text-ink-700">
            <li className="flex items-start gap-2">
              <Phone size={14} className="mt-1 text-brand shrink-0" />
              <a href={`tel:${profile.phones.primaryTel}`} className="hover:text-brand">{profile.phones.primary}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-1 text-brand shrink-0" />
              <span>RMV Extension, Bangalore</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={14} className="mt-1 text-brand shrink-0" />
              <a href={`mailto:${profile.email}`} className="hover:text-brand">{profile.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <LinkedinGlyph size={14} className="mt-1 text-brand shrink-0" />
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-brand">LinkedIn</a>
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="mt-1 text-brand shrink-0" />
              <a href={profile.aiHealthUrl} target="_blank" rel="noreferrer" className="hover:text-brand">AiHealth.clinic</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-200">
        <div className="container-page py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-[12px] text-ink-500">
          <span>© {new Date().getFullYear()} {profile.name}. MBBS · MD · DM Endocrinology · AiHealth Clinic, RMV Extension, Bangalore.</span>
          <span>For educational purposes; not medical advice. Consult a specialist.</span>
        </div>
      </div>
    </footer>
  );
}
