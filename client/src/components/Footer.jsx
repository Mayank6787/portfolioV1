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
    <footer className="relative w-full px-6 pt-12 pb-10 md:px-10 md:pt-16 md:pb-12">
      {/* Centered CTA headline + 3 elliptical Navy buttons (matches 00:18) */}
      <div className="max-w-5xl mx-auto text-center mb-24 md:mb-32">
        <h2 className="font-display uppercase text-navy text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tight mb-12">
          LET&apos;S BUILD SOMETHING
          <br />
          WORTH REMEMBERING
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {PLATFORM_PILLS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-56 h-24 md:w-64 md:h-28 rounded-[50%] bg-navy text-vermilion text-xs md:text-sm font-medium uppercase tracking-widest transition-all duration-300 ease-out hover:scale-105 hover:bg-offwhite hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom editorial bar: outlined pills left + stacked monogram right */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="flex flex-wrap items-center gap-2.5">
          {FOOTER_LINKS.map((link) => (
            <RollButton key={link.label} href={link.href}>
              {link.label}
            </RollButton>
          ))}
        </div>

        <div className="font-display uppercase text-navy text-sm leading-[0.9] tracking-tight text-right select-none">
          <div>[YOUR]</div>
          <div>[NAME]</div>
        </div>
      </div>
    </footer>
  );
}