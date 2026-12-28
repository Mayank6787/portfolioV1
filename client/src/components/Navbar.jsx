import { useLocation, useNavigate } from "react-router-dom";
import RollButton from "./RollButton";
import { scrollToTarget } from "../hooks/useLenis";

const NAV_ITEMS = [
  { label: "PROJECTS", target: "#projects" },
  { label: "CAREER", to: "/career" },
  { label: "CONTACT", target: "#contact" },
];

export default function Navbar({ isDarkTheme = false }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (event, target) => {
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToTarget(target), 150);
      return;
    }

    scrollToTarget(target);
  };

const items = (
    location.pathname !== "/"
      ? [{ label: "HOME", to: "/" }, ...NAV_ITEMS]
      : NAV_ITEMS
  ).filter((item) => item.to !== location.pathname);

  return (
    <header className="fixed top-4 left-4 right-4 sm:right-auto sm:top-6 sm:left-6 md:top-8 md:left-10 z-50">
      {/* True iOS 26 convex-bevel Liquid Glass lens filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter
            id="liquid-glass"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              result="xBevel"
              preserveAspectRatio="none"
              href={`data:image/svg+xml,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gx" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#ff8080"/>
                      <stop offset="22%" stop-color="#808080"/>
                      <stop offset="78%" stop-color="#808080"/>
                      <stop offset="100%" stop-color="#008080"/>
                    </linearGradient>
                  </defs>
                  <rect width="100" height="100" fill="url(#gx)"/>
                </svg>`
              )}`}
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="xBevel"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispX"
            />
            <feImage
              result="yBevel"
              preserveAspectRatio="none"
              href={`data:image/svg+xml,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gy" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#80ff80"/>
                      <stop offset="30%" stop-color="#808080"/>
                      <stop offset="70%" stop-color="#808080"/>
                      <stop offset="100%" stop-color="#800080"/>
                    </linearGradient>
                  </defs>
                  <rect width="100" height="100" fill="url(#gy)"/>
                </svg>`
              )}`}
            />
            <feDisplacementMap
              in="dispX"
              in2="yBevel"
              scale="24"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5"
      >
        {items.map((item) =>
          item.to ? (
            <RollButton
              key={item.label}
              to={item.to}
              darkSurface={isDarkTheme}
              glass
              className="px-3.5 py-2 sm:px-5 text-[11px] sm:text-xs md:text-[13px]"
            >
              {item.label}
            </RollButton>
          ) : (
            <RollButton
              key={item.label}
              href={item.target}
              onClick={(e) => handleNavClick(e, item.target)}
              darkSurface={isDarkTheme}
              glass
              className="px-3.5 py-2 sm:px-5 text-[11px] sm:text-xs md:text-[13px]"
            >
              {item.label}
            </RollButton>
          )
        )}
      </nav>
    </header>
  );
}