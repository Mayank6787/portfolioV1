import SplitTextReveal from './SplitTextReveal';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full px-6 pt-32 pb-20 md:px-10 md:pt-44 md:pb-24"
    >
      <div className="max-w-[92rem] mx-auto">
        {/* Line 1: Massive left-aligned Navy display text (camouflaged on navy, emerges on vermilion) */}
        <SplitTextReveal
          as="h2"
          text="THE ESSENCE"
          triggerOnScroll
          start="top 75%"
          className="font-display uppercase text-navy text-section-display tracking-tight"
        />

        {/* Row 2: Bold uppercase off-white inset statement + right-aligned Line 2 */}
        <div className="mt-4 md:mt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 lg:col-start-3">
            <p className="font-display uppercase text-offwhite text-lg sm:text-xl md:text-2xl leading-[1.15] tracking-wide">
              CRAFTING EXPRESSIVE DIGITAL PRODUCTS WHERE BOLD TYPOGRAPHY, FLUID
              MOTION, AND RESILIENT FULL-STACK SYSTEMS MEET.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <SplitTextReveal
              as="span"
              text="IS HERE."
              triggerOnScroll
              start="top 75%"
              delay={0.12}
              className="font-display uppercase text-navy text-section-display tracking-tight"
            />
          </div>
        </div>
      </div>

      {/* Centered vertical hairline divider (matches 00:15–00:18) */}
      <div className="mt-24 md:mt-32 flex justify-center" aria-hidden="true">
        <span className="block w-px h-28 bg-current opacity-50" />
      </div>
    </section>
  );
}