import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RollButton from "./RollButton";
import { PROJECTS } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({
  project,
  aspectClass = "aspect-[3/4]",
  className = "",
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block overflow-hidden rounded-[28px] bg-navy/40 border border-offwhite/15 ${aspectClass} ${className}`}
    >
      {/* Background image or duotone editorial placeholder */}
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background: `radial-gradient(circle at 30% 25%, rgba(251,87,36,0.32), ${project.accent} 70%)`,
          }}
        />
      )}

      {/* Bottom dark gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

    {/* Top-left circular index badge + solid vermilion action circle */}
      <div className="absolute top-5 left-5 flex flex-col items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-offwhite/70 bg-black/45 text-[11px] font-medium tracking-widest text-offwhite backdrop-blur-sm">
          {project.id}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vermilion text-offwhite transition-transform duration-300 ease-out group-hover:scale-110">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4 3l9 5-9 5V3z" />
          </svg>
        </span>
      </div>

      {/* Bottom editorial title & role */}
      <div className="absolute bottom-5 left-5 right-5 text-right">
        <h3 className="hero-word text-offwhite text-2xl sm:text-3xl lg:text-4xl leading-[0.95]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[11px] md:text-xs uppercase tracking-widest text-offwhite/85">
          {project.role}
        </p>
      </div>
    </a>
  );
}

export default function ProjectList({ isDarkTheme = false }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.to(".parallax-slow", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(".parallax-fast", {
        y: -95,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const [first, second, ...rest] = PROJECTS;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-36"
    >
      {/* Top-right pill CTA */}
      <div className="flex justify-end mb-8 sm:mb-12 lg:mb-16">
        <RollButton
          href="https://github.com/Mayank6787"
          target="_blank"
          darkSurface={isDarkTheme}
        >
          ALL PROJECTS
        </RollButton>
      </div>

   {/* Row 1: 1-col mobile/tablet, asymmetric 5/7 split on desktop (lg+) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-6 lg:mb-12">
        {first && (
          <div className="lg:col-span-5 parallax-slow">
            <ProjectCard
              project={first}
              aspectClass="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[3/4]"
            />
          </div>
        )}
        {second && (
          <div className="lg:col-span-7 lg:mt-28 parallax-fast">
            <ProjectCard
              project={second}
              aspectClass="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/10]"
            />
          </div>
        )}
      </div>

      {/* Row 2: 1-col mobile/tablet, asymmetric 7/5 split on desktop (fills full width with 4 projects) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {rest.map((project, idx) => (
          <div
            key={project.id}
            className={
              idx % 2 === 0
                ? "lg:col-span-7 parallax-slow"
                : "lg:col-span-5 lg:mt-16 parallax-fast"
            }
          >
            <ProjectCard
              project={project}
              aspectClass={
                idx % 2 === 0
                  ? "aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/10]"
                  : "aspect-[4/5] sm:aspect-[16/11] lg:aspect-square"
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}
