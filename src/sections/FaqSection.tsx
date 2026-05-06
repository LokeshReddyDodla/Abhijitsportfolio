import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { profile, type FaqCategory } from "../data/profile";

const cats: FaqCategory[] = ["All", "Diabetes", "Obesity", "GLP-1", "Thyroid", "AI", "Appointments"];

export default function FaqSection() {
  const [active, setActive] = useState<FaqCategory>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    return profile.faqs.filter((f) => {
      const matchCat = active === "All" || f.cat === active;
      const matchQ =
        !q.trim() ||
        f.q.toLowerCase().includes(q.toLowerCase()) ||
        f.a.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
  }, [active, q]);

  return (
    <section id="faq" className="bg-white py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-14">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            Filter by category or search the answers below.
          </p>
        </header>

        <div className="relative max-w-2xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search questions and answers"
            aria-label="Search FAQs"
            className="w-full pl-11 pr-12 py-3 border-2 border-ink-200 focus:border-brand rounded-md text-[15px] focus:outline-none focus:shadow-focus transition-shadow"
          />
          {q && (
            <button
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 grid place-items-center rounded-full bg-surface-100 text-ink-500 hover:text-ink-900"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`text-[13px] font-semibold px-3.5 py-2 rounded-full transition-colors ${
                active === c
                  ? "bg-brand text-white"
                  : "bg-white border border-ink-200 text-ink-700 hover:border-brand hover:text-brand"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 max-w-3xl">
          {list.length === 0 ? (
            <div className="text-center py-12 text-ink-500">
              <p className="text-[16px]">No matches.</p>
              <button
                onClick={() => { setQ(""); setActive("All"); }}
                className="mt-3 text-brand font-semibold hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {list.map((f) => (
                <li key={f.q}>
                  <details className="group card p-5">
                    <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                      <span className="text-[16px] font-semibold text-ink-900">{f.q}</span>
                      <span className="shrink-0 w-7 h-7 grid place-items-center rounded-full border border-ink-200 text-brand font-bold transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-[15px] text-ink-700 leading-relaxed">{f.a}</p>
                    <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-brand">{f.cat}</div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
