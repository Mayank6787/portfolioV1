import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitTextReveal from "./SplitTextReveal";

/**
 * Swap PORTRAIT_SRC with your own high-contrast portrait (e.g. '/portrait.jpg')
 * placed inside client/public/portrait.jpg.
 */
const PORTRAIT_SRC =
  "/portrait.jpg";

/**
 * Built-in high-contrast editorial monochrome SVG composition so the
 * mix-blend-mode: multiply duotone aesthetic previews immediately.
 */
function EditorialPortraitFallback() {
  return (
    <svg
      viewBox="0 0 900 1100"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full object-cover duotone-portrait opacity-90"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="studioKeyLight" cx="42%" cy="34%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#d1d5db" />
          <stop offset="100%" stopColor="#4b5563" />
        </radialGradient>
        <linearGradient id="silhouetteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b1324" />
          <stop offset="55%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>

      <rect width="900" height="1100" fill="url(#studioKeyLight)" />

      {/* Editorial silhouette & geometric light planes */}
      <ellipse
        cx="430"
        cy="370"
        rx="145"
        ry="185"
        fill="url(#silhouetteGrad)"
      />
      <path
        d="M150 1100 C175 790, 275 635, 430 635 C585 635, 695 790, 725 1100 Z"
        fill="url(#silhouetteGrad)"
      />
      {/* Rim light accent */}
      <path
        d="M320 245 C365 185, 480 175, 535 260 C495 215, 385 210, 320 245 Z"
        fill="#f8fafc"
        opacity="0.55"
      />
      {/* Subtle architectural grid lines */}
      <line
        x1="0"
        y1="635"
        x2="900"
        y2="635"
        stroke="#11223E"
        strokeWidth="1"
        opacity="0.22"
      />
      <line
        x1="430"
        y1="0"
        x2="430"
        y2="1100"
        stroke="#11223E"
        strokeWidth="1"
        opacity="0.16"
      />
    </svg>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const taglineRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);

 useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop & tablet drift
    mm.add("(min-width: 768px)", () => {
      const scrollConfig = {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      };

      gsap.to(row1Ref.current, { xPercent: -14, ease: "none", scrollTrigger: scrollConfig });
      gsap.to(row2Ref.current, { xPercent: -21, ease: "none", scrollTrigger: scrollConfig });
      gsap.to(row3Ref.current, { xPercent: 28, ease: "none", scrollTrigger: scrollConfig });
    });

    // Gentler mobile drift
    mm.add("(max-width: 767px)", () => {
      const scrollConfig = {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      };

      gsap.to(row1Ref.current, { xPercent: -10, ease: "none", scrollTrigger: scrollConfig });
      gsap.to(row2Ref.current, { xPercent: -16, ease: "none", scrollTrigger: scrollConfig });
      gsap.to(row3Ref.current, { xPercent: 18, ease: "none", scrollTrigger: scrollConfig });
    });

    // Shared portrait & tagline animations (all screen sizes)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        portraitWrapRef.current,
        { scale: 1.07, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.25, ease: "power3.out" }
      );

      gsap.to(portraitWrapRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        taglineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.45, ease: "power3.out" }
      );
    }, heroRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen h-[100svh] w-full overflow-hidden"
    >
      {/* Centered-left feathered duotone portrait (matches 00:00–00:07) */}
     <div
        ref={portraitWrapRef}
        className="absolute z-0 top-[10%] md:top-auto md:bottom-0 left-0 lg:left-[8%] w-full md:w-[78vw] lg:w-[60vw] h-[72vh] md:h-[88vh] lg:h-[92vh] pointer-events-none select-none will-change-transform"
      >
        {PORTRAIT_SRC ? (
          <img
            src={PORTRAIT_SRC}
            alt="Editorial portrait"
            className="w-full h-full object-cover object-[38%_top] lg:object-[36%_top] hero-portrait-fade"
          />
        ) : (
          <EditorialPortraitFallback />
        )}
      </div>

     {/* 3-line asymmetric display typography */}
      <div className="relative z-10 h-full w-full flex flex-col justify-end px-4 pb-12 sm:px-6 sm:pb-8 lg:px-4 lg:pb-4">
        {/* Word 1 + off-white subtitle (stacked above on mobile, inline left on md+) */}
        <div
          ref={row1Ref}
          className="flex flex-col md:flex-row items-end md:items-center justify-end gap-3 md:gap-8 will-change-transform"
        >
          <p
            ref={taglineRef}
            className="hero-word text-right text-offwhite text-sm sm:text-base md:text-lg leading-[1.08] tracking-normal max-w-[180px]"
          >
            PORTFOLIO OF
            <br />
            FULL-STACK
            <br />
            MAYANK SINGH
          </p>
          <SplitTextReveal
            as="span"
            text="CODE"
            triggerOnScroll={false}
            delay={0.15}
            stagger={0.025}
            className="hero-word text-navy text-[clamp(3.4rem,16vw,24rem)] origin-bottom scale-y-[1.06] select-none"
          />
        </div>

        {/* Word 2 */}
        <div ref={row2Ref} className="text-right will-change-transform">
          <SplitTextReveal
            as="span"
            text="DESIGN"
            triggerOnScroll={false}
            delay={0.28}
            stagger={0.025}
            className="hero-word text-navy text-[clamp(3.4rem,16vw,24rem)] origin-bottom scale-y-[1.06] select-none"
          />
        </div>

        {/* Word 3 */}
        <div ref={row3Ref} className="w-full text-center will-change-transform">
          <SplitTextReveal
            as="h1"
            text="EXPERIENCES"
            triggerOnScroll={false}
            delay={0.4}
            stagger={0.02}
            className="hero-word text-navy text-[clamp(2.2rem,12.8vw,19rem)] origin-bottom scale-y-[1.1] select-none"
          />
        </div>
      </div>
    </section>
  );
}
