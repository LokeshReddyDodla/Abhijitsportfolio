import { profile } from "../data/profile";

export default function Numbers() {
  return (
    <section className="bg-white py-12 md:py-16 border-y border-ink-200">
      <div className="container-page">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="text-[clamp(2rem,4vw,2.75rem)] font-bold text-brand leading-none tabular-nums">{s.value}</div>
              <div className="mt-2 text-[12px] uppercase tracking-wider text-ink-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
