import { type ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import StickyMobileCta from "./StickyMobileCta";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-700">
      <Header />
      <main id="main" className="flex-1 pb-24 md:pb-0">
        {children}
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}
