import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const rows = el.querySelectorAll('.exp-row');

      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 w-full px-5 py-20 sm:px-6 md:px-10 md:py-28"
    >
      <div className="max-w-[96rem] mx-auto">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <span className="block text-xs md:text-sm uppercase tracking-widest text-navy font-medium mb-3">
              CAREER TIMELINE
            </span>
            <h2 className="hero-word text-navy text-[clamp(2.8rem,8.5vw,8.5rem)] leading-[0.86]">
              EXPERIENCE
            </h2>
          </div>
          <span className="text-xs md:text-sm uppercase tracking-widest text-navy/80 font-medium">
            01 — 0{EXPERIENCE.length}
          </span>
        </div>

        {/* Editorial bordered rows */}
        <div className="border-t border-navy">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="exp-row group border-b border-navy py-8 md:py-12 transition-colors duration-300 hover:bg-navy/[0.04]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start transition-transform duration-300 ease-out lg:group-hover:translate-x-2">
                {/* Left: Index + Company + Role + Dates */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-navy/75 font-medium mb-2">
                    <span>{item.id}</span>
                    <span>•</span>
                    <span>{item.period}</span>
                  </div>

                  <h3 className="hero-word text-navy text-3xl sm:text-4xl md:text-5xl leading-[0.92]">
                    {item.role}
                  </h3>

                  <p className="mt-2 text-xs md:text-sm uppercase tracking-widest text-offwhite font-semibold">
                    {item.company} — {item.location}
                  </p>

                  {/* Tech pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block rounded-full border border-navy/60 px-3 py-1 text-[10px] md:text-[11px] uppercase tracking-widest text-navy font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Impact bullets */}
                <ul className="lg:col-span-7 space-y-3 text-sm md:text-[15px] leading-relaxed text-navy">
                  {item.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}