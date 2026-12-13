import RollButton from './RollButton';

const PLATFORM_PILLS = [
  { label: 'GITHUB', href: 'https://github.com' },
  { label: 'LINKEDIN', href: 'https://linkedin.com' },
  { label: 'RESUME', href: '/resume.pdf' },
];

const FOOTER_LINKS = [
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Footer() {
 return (
    <footer className="relative z-10 w-full px-5 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-10 md:px-10 md:pt-16 md:pb-12">
      {/* Centered CTA headline + 3 elliptical Navy buttons */}
      <div className="max-w-5xl mx-auto text-center mb-16 sm:mb-24 md:mb-32">
        <h2 className="hero-word text-navy text-3xl sm:text-5xl md:text-6xl leading-[0.95] mb-10 sm:mb-12">
          LET&apos;S BUILD SOMETHING
          <br />
          WORTH REMEMBERING
        </h2>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
          {PLATFORM_PILLS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-60 h-20 sm:w-56 sm:h-24 md:w-64 md:h-28 rounded-[50%] bg-navy text-vermilion text-xs md:text-sm font-medium uppercase tracking-widest transition-all duration-300 ease-out hover:scale-105 hover:bg-offwhite hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom editorial bar: centered on mobile, split left/right on sm+ */}
      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5">
          {FOOTER_LINKS.map((link) => (
            <RollButton
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-[11px] sm:text-xs"
            >
              {link.label}
            </RollButton>
          ))}
        </div>

        <div className="hero-word text-navy text-sm leading-[0.9] text-center sm:text-right select-none">
          <div>[YOUR]</div>
          <div>[NAME]</div>
        </div>
      </div>
    </footer>
  );
}