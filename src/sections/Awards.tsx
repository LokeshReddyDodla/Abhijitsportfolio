import { Award } from "lucide-react";
import { profile } from "../data/profile";

export default function Awards() {
  return (
    <section className="bg-warm-50 py-16 md:py-20">
      <div className="container-page">
        <header className="mb-10">
          <span className="eyebrow-on-warm">Recognition</span>
          <h2 className="mt-3 text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold text-ink-900">
            Selected awards
          </h2>
        </header>
        <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
          {profile.awards.map((a) => (
            <div key={a} className="bg-white border border-warm-100 rounded-md p-5 flex items-start gap-4">
              <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-warm-accent text-white shrink-0">
                <Award size={18} />
              </span>
              <div className="text-[15px] font-semibold text-ink-900 leading-snug">{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
