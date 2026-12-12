import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable Split-Text Character Reveal.
 * Wraps each character in an overflow-hidden mask and animates upward
 * with a staggered GSAP timeline either on mount (Hero) or on scroll.
 */
export default function SplitTextReveal({
  text,
  as: Tag = 'h1',
  className = '',
  triggerOnScroll = false,
  delay = 0.1,
  stagger = 0.024,
  duration = 0.85,
  start = 'top 85%',
}) {
  const containerRef = useRef(null);

  const lines = Array.isArray(text) ? text : String(text).split('\n');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll('.split-char');

      gsap.set(chars, { yPercent: 115, opacity: 0 });

      const animConfig = {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        ease: 'power4.out',
      };

      if (triggerOnScroll) {
        gsap.to(chars, {
          ...animConfig,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        });
      } else {
        gsap.to(chars, {
          ...animConfig,
          delay,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [text, triggerOnScroll, delay, stagger, duration, start]);

  return (
    <Tag
      ref={containerRef}
      className={className}
      aria-label={lines.join(' ')}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span key={`line-${lineIdx}`} className="block" aria-hidden="true">
            {words.map((word, wordIdx) => (
              <span
                key={`word-${lineIdx}-${wordIdx}`}
                className="inline-block whitespace-nowrap"
              >
                {Array.from(word).map((char, charIdx) => (
                  <span
                    key={`char-${lineIdx}-${wordIdx}-${charIdx}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.04em]"
                  >
                    <span className="split-char inline-block will-change-transform">
                      {char}
                    </span>
                  </span>
                ))}
                {wordIdx < words.length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
