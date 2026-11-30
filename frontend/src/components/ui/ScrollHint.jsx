
import { useEffect, useState } from 'react';

const SECTIONS = [
  'hero',
  'about',
  'program',
  'schedule',
  'register',
  'stream',
  'faq',
];

export default function ScrollHint() {
  const [activeIndex, setActiveIndex] = useState(0);

  const isLast = activeIndex === SECTIONS.length - 1;

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.4;

      let currentIndex = 0;

      SECTIONS.forEach((id, index) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= threshold) {
          currentIndex = index;
        }
      });

      setActiveIndex(currentIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navigate = () => {
    const targetId = isLast ? 'hero' : SECTIONS[activeIndex + 1];

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    document.getElementById(targetId)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <button
      type="button"
      onClick={navigate}
      aria-label={isLast ? 'Вернуться в начало' : 'Следующий блок'}
      className="fixed bottom-7 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors duration-300 hover:text-white"
    >
      <span className="text-[10px] font-semibold tracking-[0.3em]">
        {isLast ? 'В НАЧАЛО' : 'ЛИСТАЙТЕ ВНИЗ'}
      </span>

      <svg
        className={`h-7 w-7 drop-shadow-[0_0_10px_rgba(167,139,250,0.9)] ${
          isLast ? 'rotate-180' : 'animate-bounce'
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
    </button>
  );
}
