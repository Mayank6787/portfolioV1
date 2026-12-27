import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectList from "./components/ProjectList";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import NoiseCanvas from "./components/NoiseCanvas";

gsap.registerPlugin(ScrollTrigger);

function HomePage({ isDarkTheme }) {
  return (
    <main>
      <Hero />
      <ProjectList isDarkTheme={isDarkTheme} />
      <ContactForm />
    </main>
  );
}

function CareerPage() {
  return (
    <main className="pt-12 md:pt-16 min-h-[85vh]">
      <AboutSection isDarkTheme={false} animateOnMount />
      <ExperienceSection />
    </main>
  );
}

function ContactPage() {
  return (
    <main className="pt-20 min-h-[85vh]">
      <ContactForm />
    </main>
  );
}

export default function App() {
  useLenis();
  const location = useLocation();
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    setIsDarkTheme(false);

    if (location.pathname !== "/") return undefined;

    const ctx = gsap.context(() => {
      // Flip to Deep Navy (#11223E) after #hero exits, back to Vermilion (#FB5724) as #contact enters
      ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top",
        endTrigger: "#contact",
        end: "top 65%",
        onEnter: () => setIsDarkTheme(true),
        onLeave: () => setIsDarkTheme(false),
        onEnterBack: () => setIsDarkTheme(true),
        onLeaveBack: () => setIsDarkTheme(false),
      });
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [location.pathname]);

  return (
    <div
      data-theme={isDarkTheme ? "dark" : "light"}
      className={`theme-canvas min-h-screen ${
        isDarkTheme ? "bg-navy text-offwhite" : "bg-vermilion text-navy"
      }`}
    >
      <NoiseCanvas opacity={0.08} />
      <Navbar isDarkTheme={isDarkTheme} />
      <Routes>
        <Route path="/" element={<HomePage isDarkTheme={isDarkTheme} />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  );
}