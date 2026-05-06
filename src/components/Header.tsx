import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const nav = [
  { label: "Specialities", href: "#specialities" },
  { label: "About", href: "#about" },
  { label: "AI Platform", href: "#ai" },
  { label: "Research", href: "#research" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  // Sticky shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Track active section as user scrolls (intersection observer)
  useEffect(() => {
    const ids = ["home", "specialities", "glp1", "about", "ai", "research", "faq", "book", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of viewport that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Update hash without jumping
      history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/90 backdrop-blur transition-all border-b ${
        scrolled ? "border-ink-200 shadow-sm" : "border-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between h-16 md:h-20">
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="flex items-center gap-3 group"
          aria-label="Dr. Abhijit Bhograj — top of page"
        >
          <span className="inline-grid place-items-center w-10 h-10 rounded-md bg-gradient-to-br from-brand to-brand-hover text-white font-bold text-[14px] shadow-sm">
            AB
          </span>
          <span className="hidden md:flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-ink-900 group-hover:text-brand transition-colors">
              Dr. Abhijit Bhograj
            </span>
            <span className="text-[12px] text-ink-500">DM Endocrinologist · Bangalore</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {nav.map((n) => {
            const isActive = active === n.href.replace("#", "");
            return (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => handleClick(e, n.href)}
                aria-current={isActive ? "true" : undefined}
                className={`text-[15px] font-medium transition-colors ${
                  isActive ? "text-brand" : "text-ink-700 hover:text-brand"
                }`}
              >
                {n.label}
              </a>
            );
          })}
          <a
            href="#book"
            onClick={(e) => handleClick(e, "#book")}
            className="btn-primary btn-sm"
          >
            Book a consultation
          </a>
        </nav>

        <button
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-ink-700"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink-200 bg-white">
          <nav className="container-page py-4 flex flex-col gap-1" aria-label="Mobile primary">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => handleClick(e, n.href)}
                className="py-3 text-[16px] font-medium text-ink-900 border-b border-ink-200 last:border-0"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={(e) => handleClick(e, "#book")}
              className="btn-primary btn-md mt-3 w-full"
            >
              Book a consultation
            </a>
            <a
              href={`tel:${profile.phones.primaryTel}`}
              className="btn-secondary btn-md mt-2 w-full"
            >
              Call {profile.phones.primary}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
