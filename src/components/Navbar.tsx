import { CakeSlice, Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BAKERY_INFO } from '../data/menu';
import { WavyUnderline } from './WavyUnderline';

interface NavbarProps {
  cartCount: number;
  favoritesCount: number;
  currentPage: 'home' | 'customize';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCustomize: () => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collection', label: 'Shop' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'story', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  cartCount,
  favoritesCount,
  currentPage,
  onNavigateHome,
  onNavigateCustomize,
  onOpenCart,
  onOpenFavorites,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveId('customize');
      return;
    }
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DCC8]/80 bg-[#F3EFE6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigateHome('home')}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5016]"
          aria-label="Koshili Bakery Home"
        >
          <img
            src={BAKERY_INFO.logo}
            alt="Koshili Bakery logo"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-[#2D5016]/20"
            referrerPolicy="no-referrer"
          />
          <div className="leading-none">
            <span className="font-script block text-2xl font-bold text-[#2D5016]">
              {BAKERY_INFO.shortName}
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-[#5E6E4F]">
              Bakery
            </span>
          </div>
        </button>

        {/* Center: Nav Links (no dark mode toggle) */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === 'home' && activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  setActiveId(link.id);
                  onNavigateHome(link.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#C98A1A]' : 'text-[#241C14] hover:text-[#2D5016]'
                }`}
              >
                {link.label}
                {isActive && (
                  <WavyUnderline className="absolute -bottom-2.5 left-0 h-2.5 w-full" />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onNavigateCustomize}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1 text-sm font-semibold transition-colors ${
              currentPage === 'customize'
                ? 'text-[#C98A1A]'
                : 'text-[#2D5016] hover:text-[#223E10]'
            }`}
          >
            <CakeSlice className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Custom Cake</span>
            {currentPage === 'customize' && (
              <WavyUnderline className="absolute -bottom-2.5 left-0 h-2.5 w-full" />
            )}
          </button>
        </nav>

        {/* Right: Favorites Heart + Cream Bag Pill (dark mode toggle removed) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E2D2] text-[#241C14] transition-colors hover:bg-[#DFD7C3]"
            aria-label={`Open favorites (${favoritesCount} saved)`}
          >
            <Heart className="h-4 w-4" />
            {favoritesCount > 0 && (
              <span className="tabular-nums absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2D5016] px-1 text-[10px] font-semibold text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#ECE3C6] px-4 text-xs font-semibold text-[#241C14] transition-colors hover:bg-[#E2D6B2]"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{cartCount} items</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D0BE] text-[#241C14] md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#E4DCC8] bg-[#F3EFE6] px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome(link.id);
              }}
              className="flex h-11 w-full items-center border-b border-[#E4DCC8]/70 text-left text-sm font-medium text-[#241C14]"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateCustomize();
            }}
            className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#EFD050] text-sm font-semibold text-[#1E2B14]"
          >
            <CakeSlice className="h-4 w-4" />
            <span>Customize your cake</span>
          </button>
        </nav>
      )}
    </header>
  );
}
