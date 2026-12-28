import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollButton from './RollButton';
import { scrollToTarget } from '../hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

const PLATFORM_PILLS = [
  {
    label: 'GITHUB',
    href: 'https://github.com/Mayank6787',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 fill-current" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/mayank-singh6787/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    label: 'RESUME',
    href: 'https://drive.google.com/file/d/1ErwFAtnF3o2ZAJiK8aQT_ikY6nfIGqN8/view?usp=sharing',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 fill-current" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm1 7V3.5L18.5 7H15Zm-7 5h8v1.5H8V14Zm0 3h5v1.5H8V17Z" />
      </svg>
    ),
  },
];

const FOOTER_LINKS = [
  { label: 'PROJECTS', target: '#projects' },
  { label: 'CAREER', to: '/career' },
  { label: 'CONTACT', target: '#contact' },
];

function OvalRollButton({ label, href, icon }) {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  const handleEnter = () => {
    gsap.killTweensOf([topRef.current, bottomRef.current]);
    gsap.to([topRef.current, bottomRef.current], {
      yPercent: -100,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleLeave = () => {
    gsap.killTweensOf([topRef.current, bottomRef.current]);
    gsap.to([topRef.current, bottomRef.current], {
      yPercent: 0,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className="footer-oval flex items-center justify-center w-60 h-20 sm:w-56 sm:h-24 md:w-64 md:h-28 rounded-[50%] bg-navy text-vermilion text-xs md:text-sm font-medium uppercase tracking-widest transition-transform duration-300 ease-out hover:scale-[1.03] focus:outline-none"
    >
      <span className="relative block overflow-hidden h-[1.5em] leading-[1.5em]">
        <span ref={topRef} className="flex items-center justify-center gap-2.5 h-[1.5em] will-change-transform">
          {icon}
          <span>{label}</span>
        </span>
        <span
          ref={bottomRef}
          aria-hidden="true"
          className="flex items-center justify-center gap-2.5 h-[1.5em] will-change-transform"
        >
          {icon}
          <span>{label}</span>
        </span>
      </span>
    </a>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const headlineLines = ["LET'S BUILD SOMETHING", 'WORTH REMEMBERING'];

  const handleFooterNav = (event, target) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToTarget(target), 150);
      return;
    }
    scrollToTarget(target);
  };

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll('.footer-blur-char');
      const ovals = el.querySelectorAll('.footer-oval');

      gsap.fromTo(
        chars,
        {
          filter: 'blur(12px)',
          opacity: 0,
          y: (i) => (i % 4 === 1 || i % 4 === 2 ? 32 : 8),
          scale: (i) => (i % 4 === 1 || i % 4 === 2 ? 1.35 : 0.65),
          rotate: (i) => (i % 2 === 0 ? -3 : 2),
          transformOrigin: '50% 100%',
        },
        {
          filter: 'blur(0px)',
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          ease: 'power2.out',
          stagger: 0.025,
          scrollTrigger: {
            trigger: '.footer-blur-heading',
            start: 'top 95%',
            end: 'bottom 95%',
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        ovals,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-ovals-wrap',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [location.pathname]);

 const footerItems = (
    location.pathname !== '/'
      ? [{ label: 'HOME', to: '/' }, ...FOOTER_LINKS]
      : FOOTER_LINKS
  ).filter((link) => link.to !== location.pathname);

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full px-5 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 md:px-10 md:pt-16 md:pb-12"
    >
      <div className="max-w-5xl mx-auto text-center mb-16 sm:mb-24 md:mb-32">
        <h2
          className="footer-blur-heading hero-word text-navy text-[clamp(1.6rem,7vw,3.75rem)] leading-[0.95] mb-10 sm:mb-12"
          aria-label={headlineLines.join(' ')}
        >
          {headlineLines.map((line, lineIdx) => {
            const words = line.split(' ');
            return (
              <span key={lineIdx} className="block" aria-hidden="true">
                {words.map((word, wordIdx) => (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block whitespace-nowrap"
                  >
                    {Array.from(word).map((char, charIdx) => (
                      <span
                        key={`${lineIdx}-${wordIdx}-${charIdx}`}
                        className="footer-blur-char inline-block will-change-[transform,filter,opacity]"
                      >
                        {char}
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
        </h2>

        <div className="footer-ovals-wrap flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
          {PLATFORM_PILLS.map((item) => (
            <OvalRollButton
              key={item.label}
              label={item.label}
              href={item.href}
              icon={item.icon}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6">
        <div className="flex flex-nowrap sm:flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5">
          {footerItems.map((link) =>
            link.to ? (
              <RollButton
                key={link.label}
                to={link.to}
                glass
                className="px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs whitespace-nowrap"
              >
                {link.label}
              </RollButton>
            ) : (
              <RollButton
                key={link.label}
                href={link.target}
                glass
                onClick={(e) => handleFooterNav(e, link.target)}
                className="px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs whitespace-nowrap"
              >
                {link.label}
              </RollButton>
            )
          )}
        </div>

        <div className="hero-word text-navy text-sm leading-[0.9] text-center sm:text-right select-none">
          <div>MAYANK</div>
          <div>SINGH</div>
        </div>
      </div>
    </footer>
  );
}