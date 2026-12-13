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
            className="px-3.5 py-2 sm:px-5 text-[11px] sm:text-xs md:text-[13px]"
          >
            {item.label}
          </RollButton>
        ))}
      </nav>
    </header>
  );
}
