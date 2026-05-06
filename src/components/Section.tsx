import { type ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  bg?: "white" | "soft" | "tint" | "warm";
  children: ReactNode;
  align?: "left" | "center";
};

export default function Section({ id, eyebrow, title, lead, bg = "white", children, align = "left" }: Props) {
  const bgCls =
    bg === "soft" ? "bg-surface-50" :
    bg === "tint" ? "bg-brand-tint" :
    bg === "warm" ? "bg-warm-50" :
    "bg-white";
  const eyebrowCls = bg === "warm" ? "eyebrow-on-warm" : "eyebrow";
  const alignCls = align === "center" ? "text-center max-w-3xl mx-auto" : "";
  return (
    <section id={id} className={`${bgCls} py-16 md:py-24`}>
      <div className="container-page">
        {(eyebrow || title || lead) && (
          <header className={`mb-10 md:mb-14 ${alignCls}`}>
            {eyebrow && <span className={eyebrowCls}>{eyebrow}</span>}
            {title && (
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
                {title}
              </h2>
            )}
            {lead && <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
