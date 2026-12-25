import { useLocation, useNavigate } from "react-router-dom";
import RollButton from "./RollButton";
import { scrollToTarget } from "../hooks/useLenis";

const NAV_ITEMS = [
  { label: "PROJECTS", target: "#projects" },
  { label: "ABOUT", target: "#about" },
  { label: "CONTACT", target: "#contact" },
];

export default function Navbar({ isDarkTheme = false, isMidScroll = false }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (event, target) => {
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToTarget(target), 120);
      return;
    }

    scrollToTarget(target);
  };

  return (
    <header className="fixed top-4 left-4 right-4 sm:right-auto sm:top-6 sm:left-6 md:top-8 md:left-10 z-50">
      {/* Optical liquid-glass refraction filter (warps elements behind the pills) */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="liquid-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.032"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="3" result="smoothMap" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothMap"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between sm:justify-start gap-2 sm:gap-2.5"
      >
        {NAV_ITEMS.map((item) => (
          <RollButton
            key={item.label}
            href={item.target}
            onClick={(e) => handleNavClick(e, item.target)}
            darkSurface={isDarkTheme}
            mobileFilled={!isDarkTheme}
            glass
            className="px-3.5 py-2 sm:px-5 text-[11px] sm:text-xs md:text-[13px]"
          >
            {item.label}
          </RollButton>
        ))}
      </nav>
    </header>
  );
}
