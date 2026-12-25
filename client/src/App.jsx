import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectList from "./components/ProjectList";
import AboutSection from "./components/AboutSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import NoiseCanvas from "./components/NoiseCanvas";
import ExperienceSection from './components/ExperienceSection';

gsap.registerPlugin(ScrollTrigger);

function HomePage({ isDarkTheme }) {
  return (
    <main>
      <Hero />
      <ProjectList isDarkTheme={isDarkTheme} />
      <AboutSection isDarkTheme={isDarkTheme} />
      <ExperienceSection />
      <ContactForm />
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
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Flip to Deep Navy (#11223E) ONLY when #hero (all 3 words) has fully exited the top
      ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top",
        endTrigger: "#about-content",
        end: "top 15%",
        onEnter: () => setIsDarkTheme(true),
        onLeave: () => setIsDarkTheme(false),
        onEnterBack: () => setIsDarkTheme(true),
        onLeaveBack: () => setIsDarkTheme(false),
      });
    });

    return () => ctx.revert();
  }, []);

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
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
