import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { profile } from "../data/profile";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <div className="max-w-xl mx-auto">
        <div className="text-brand text-[12px] font-semibold uppercase tracking-wider">404</div>
        <h1 className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-bold text-ink-900">Page not found</h1>
        <p className="mt-3 text-[16px] text-ink-700">
          The page you’re looking for has moved or no longer exists. Try the home page, or call us directly.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-semibold px-5 py-3 rounded-md">
            Back to home <ArrowRight size={16} />
          </Link>
          <a href={`tel:${profile.phones.primaryTel}`} className="inline-flex items-center gap-2 border-2 border-brand text-brand font-semibold px-5 py-3 rounded-md">
            <Phone size={16} /> {profile.phones.primary}
          </a>
        </div>
      </div>
    </section>
  );
}
