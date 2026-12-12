import { useLocation, useNavigate } from 'react-router-dom';
import RollButton from './RollButton';
import { scrollToTarget } from '../hooks/useLenis';

const NAV_ITEMS = [
  { label: 'PROJECTS', target: '#projects' },
  { label: 'ABOUT', target: '#about' },
  { label: 'CONTACT', target: '#contact' },
];

export default function Navbar({ isDarkTheme = false, isMidScroll = false }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (event, target) => {
    event.preventDefault();

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToTarget(target), 120);
      return;
    }

    scrollToTarget(target);
  };

 return (
    <header className="fixed top-6 left-6 md:top-8 md:left-10 z-50">
      <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2.5">
        {NAV_ITEMS.map((item) => (
          <RollButton
            key={item.label}
            href={item.target}
            onClick={(e) => handleNavClick(e, item.target)}
            borderless={isMidScroll}
            darkSurface={isDarkTheme}
          >
            {item.label}
          </RollButton>
        ))}
      </nav>
    </header>
  );
}
