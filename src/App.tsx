import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyMobileCta from "./components/StickyMobileCta";
import Hero from "./sections/Hero";
import Specialities from "./sections/Specialities";
import Glp1Outcomes from "./sections/Glp1Outcomes";
import AboutSection from "./sections/AboutSection";
import Numbers from "./sections/Numbers";
import AIPlatformSection from "./sections/AIPlatformSection";
import ResearchSection from "./sections/ResearchSection";
import Press from "./sections/Press";
import Awards from "./sections/Awards";
import FaqSection from "./sections/FaqSection";
import BookingSection from "./sections/BookingSection";
import ContactSection from "./sections/ContactSection";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-700">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" className="flex-1 pb-24 md:pb-0">
        <Hero />
        <Specialities />
        <Glp1Outcomes />
        <AboutSection />
        <Numbers />
        <AIPlatformSection />
        <ResearchSection />
        <Press />
        <Awards />
        <FaqSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}
