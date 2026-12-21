import { useEffect, useState } from 'react';
import { Home } from 'lucide-react';
import type { PageView } from '../i18n/translations';

interface BackToHomeButtonProps {
  activePage: PageView;
  label: string;
  onGoHome: () => void;
}

export function BackToHomeButton({
  activePage,
  label,
  onGoHome,
}: BackToHomeButtonProps) {
  const [scrolledDown, setScrolledDown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledDown(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isVisible = activePage !== 'home' || scrolledDown;

  if (!isVisible) {
    return null;
  }

  return (
    <a
      href="/"
      onClick={(e) => {
        e.preventDefault();
        onGoHome();
      }}
      aria-label={label}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B2533]/95 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold shadow-lg border border-white/15 hover:bg-[#0284C7] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
    >
      <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
