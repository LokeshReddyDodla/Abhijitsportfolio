import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { profile } from "../data/profile";

/**
 * Single-page version: appears once the hero leaves the viewport,
 * disappears once the booking section enters.
 */
export default function StickyMobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const book = document.getElementById("book");
    if (!hero) return;

    let heroOut = false;
    let bookIn = false;
    const update = () => setShow(heroOut && !bookIn);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroOut = !entry.isIntersecting;
        update();
      },
      { rootMargin: "-60px 0px 0px 0px", threshold: 0 }
    );
    heroObserver.observe(hero);

    let bookObserver: IntersectionObserver | null = null;
    if (book) {
      bookObserver = new IntersectionObserver(
        ([entry]) => {
          bookIn = entry.isIntersecting;
          update();
        },
        { threshold: 0 }
      );
      bookObserver.observe(book);
    }

    return () => {
      heroObserver.disconnect();
      bookObserver?.disconnect();
    };
  }, []);

  const scrollToBook = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#book");
  };

  return (
    <div
      aria-hidden={!show}
      className={`md:hidden fixed inset-x-0 bottom-0 z-30 transition-transform duration-200 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-white border-t border-ink-200 shadow-lg p-3 flex gap-2">
        <a href="#book" onClick={scrollToBook} className="btn-primary btn-md flex-1">
          Book a consultation
        </a>
        <a
          href={`tel:${profile.phones.primaryTel}`}
          aria-label="Call clinic"
          className="btn-secondary btn-md"
        >
          <Phone size={18} />
        </a>
      </div>
    </div>
  );
}
