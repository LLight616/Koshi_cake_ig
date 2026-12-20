import { useEffect, useState } from 'react';
import { BAKERY_INFO } from '../data/menu';

interface SplashLoaderProps {
  onComplete: () => void;
}

export function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 1250);
    const doneTimer = window.setTimeout(() => onComplete(), 1750);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      onClick={onComplete}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#FCFBF5] transition-opacity duration-500 dark:bg-[#141A11] ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading Koshili Bakery"
    >
      {/* Painterly radial swirl halo matching Jiri Bakes loading screen */}
      <div className="relative flex flex-col items-center">
        <div
          className="animate-spin-slow pointer-events-none absolute -left-24 -top-12 h-64 w-64 rounded-full opacity-55 blur-[1px]"
          style={{
            background:
              'conic-gradient(from 40deg, rgba(239,208,80,0.35), rgba(45,80,22,0.18), rgba(247,215,218,0.35), rgba(45,80,22,0.1), rgba(239,208,80,0.35))',
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-4">
          <img
            src={BAKERY_INFO.logo}
            alt="Koshili Bakery"
            className="h-24 w-24 rounded-full object-cover shadow-md ring-2 ring-[#2D5016]/15 sm:h-28 sm:w-28"
            referrerPolicy="no-referrer"
          />
          <div className="text-left">
            <p className="font-script text-5xl font-bold leading-none text-[#2D5016] sm:text-6xl dark:text-[#A3C77F]">
              {BAKERY_INFO.shortName}
            </p>
            <p className="mt-1 pl-8 font-sans text-xl font-medium tracking-wide text-[#4E7A2D] sm:text-2xl dark:text-[#EFD050]">
              Bakery
            </p>
          </div>
        </div>

        {/* Ornamental leaf divider */}
        <div className="relative mt-4 flex items-center gap-3 text-[#2D5016]/70 dark:text-[#A3C77F]">
          <span className="h-px w-12 bg-current" />
          <svg viewBox="0 0 24 14" className="h-3.5 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 13C12 7 7 3 2 3c0 5 4 9 10 10ZM12 13c0-6 5-10 10-10 0 5-4 9-10 10Z" />
          </svg>
          <span className="h-px w-12 bg-current" />
        </div>

        <p className="relative mt-2 font-script text-2xl text-[#4E7A2D] dark:text-[#EFD050]">
          “Freshly Baked Daily”
        </p>
      </div>
    </div>
  );
}
