import { profile } from "../data/profile";

export default function Press() {
  return (
    <section className="bg-white py-12 md:py-16 border-y border-ink-200">
      <div className="container-page">
        <div className="text-center mb-8">
          <span className="eyebrow">Press</span>
          <h3 className="mt-2 text-[18px] md:text-[20px] font-semibold text-ink-700">
            Featured across India
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-center">
          {profile.press.map((p) => (
            <div
              key={p.outlet}
              className="text-center font-serif italic text-[16px] md:text-[18px] text-ink-500 hover:text-brand transition-colors py-3"
            >
              {p.outlet}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
