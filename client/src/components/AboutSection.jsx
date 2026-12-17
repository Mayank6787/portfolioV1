import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function BounceWord({ text, origin = "100% 0%", className = "" }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap ${className}`}
      aria-label={text}
    >
      {Array.from(text).map((char, idx) => (
        <span
          key={`${text}-${idx}`}
          aria-hidden="true"
          style={{ transformOrigin: origin }}
          className="bounce-char inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function AboutSection({ isDarkTheme = false }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Animate each [data-bounce-line] independently so BOTH lines grow visibly in the viewport
      const lines = el.querySelectorAll("[data-bounce-line]");

      lines.forEach((line) => {
        const chars = line.querySelectorAll(".bounce-char");

        gsap.fromTo(
          chars,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08, // Wider stagger creates the dramatic big-to-tiny staircase wave
            scrollTrigger: {
              trigger: line,
              start: "top 78%", // Starts only once the text itself is well inside the screen
              end: "top 10%", // Stretches the animation over 75% of viewport height (50% slower)
              scrub: 1.4, // Smooth inertia lag behind your scroll wheel
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineColor = isDarkTheme ? "text-vermilion" : "text-navy";
return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full px-5 pt-24 pb-16 sm:px-6 sm:pt-32 lg:px-10 lg:pt-48 lg:pb-24"
    >
      <div
        id="about-content"
        className="max-w-[96rem] mx-auto text-center lg:text-left"
      >
        {/* Line 1: ABOUT */}
        <h2
          data-bounce-line
          className={`hero-word text-[clamp(2.6rem,11.5vw,13.5rem)] transition-colors duration-700 ${headlineColor}`}
        >
          <BounceWord text="ABOUT" origin="100% 0%" />
        </h2>

        {/* Line 2: On mobile EST LÀ. sits directly under L'ESSENTIEL (order-1), paragraph drops below (order-2) */}
        <div className="mt-2 sm:mt-4 lg:mt-6 flex flex-col lg:flex-row items-center lg:items-end justify-end gap-8 lg:gap-10">
          <p className="order-2 lg:order-1 hero-word text-center lg:text-right text-offwhite text-xs sm:text-sm lg:text-base leading-[1.22] tracking-normal max-w-lg lg:pb-3">
            SOFTWARE ENGINEER AT COGNIZANT (INTERN TO PROGRAMMER ANALYST),
            SPECIALIZING IN C#, ASP.NET CORE MICROSERVICES, AWS SERVERLESS,
            AND FULL-STACK MERN. PROVEN OWNERSHIP OF GLOBAL QSR BACKENDS
            (PIZZA HUT, KFC), FAULT-TOLERANT WORKFLOWS, AND API INTEGRATIONS.
          </p>

          <div
            data-bounce-line
            className={`order-1 lg:order-2 hero-word text-[clamp(2.6rem,11.5vw,13.5rem)] leading-[0.84] whitespace-nowrap transition-colors duration-700 ${headlineColor}`}
          >
            <BounceWord text="M" origin="100% 0%" />
            <BounceWord text="E" origin="0% 100%" />
          </div>
        </div>
      </div>

      {/* Centered vertical hairline divider */}
      <div className="mt-16 sm:mt-20 lg:mt-28 flex justify-center" aria-hidden="true">
        <span
          className={`block w-px h-20 lg:h-28 transition-colors duration-700 ${
            isDarkTheme ? "bg-vermilion" : "bg-navy/70"
          }`}
        />
      </div>
    </section>
  );
}
