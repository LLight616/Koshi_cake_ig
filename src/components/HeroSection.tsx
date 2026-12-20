import { ArrowRight, CakeSlice, Heart } from 'lucide-react';
import { BAKERY_INFO, SPOTLIGHT_ITEM } from '../data/menu';
import { ProductItem } from '../types/bakery';
import { WavyUnderline } from './WavyUnderline';

interface HeroSectionProps {
  isSpotlightFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProduct: (item: ProductItem) => void;
  onCustomizeCake: () => void;
}

const STATS = [
  { value: '150+', label: 'Recipes' },
  { value: '100%', label: 'Fresh Daily' },
  { value: '5★', label: 'Reviews' },
  { value: '5+', label: 'Years' },
];

export function HeroSection({
  isSpotlightFavorite,
  onToggleFavorite,
  onSelectProduct,
  onCustomizeCake,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="bg-bakery-doodles relative overflow-hidden pb-14 pt-10 lg:pb-20 lg:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4DAC7] bg-[#E3E7D8]/90 px-4 py-1.5 text-xs font-medium text-[#2D5016]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D5016]" aria-hidden="true" />
              {BAKERY_INFO.locationBadge}
            </span>

            <h1 className="font-display mt-6 text-[clamp(3rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-tight text-[#241C14]">
              Baked
              <br />
              <span className="relative inline-block text-[#2D5016]">
                Like Art
                <span className="text-[#E08A2E]">.</span>
                <WavyUnderline className="mt-1 h-3.5 w-full" />
              </span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-[#6C5E4E]">
              {BAKERY_INFO.intro}.
            </p>

            {/* Primary CTA: Highlighted Customize your cake + Shop the Gallery */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onCustomizeCake}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#2D5016] bg-[#EFD050] px-7 text-sm font-bold text-[#1E2B14] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#E5C33A] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5016] focus-visible:ring-offset-2"
              >
                <CakeSlice className="h-4 w-4 text-[#2D5016]" aria-hidden="true" />
                <span>Customize your cake</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#collection"
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#2D5016] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#223E10]"
              >
                <span>Shop the Gallery</span>
              </a>
            </div>

            {/* Trust Stats Row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display tabular-nums text-3xl font-medium text-[#2D5016]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#6C5E4E]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Cake Photo + Floating Bake of the Week Card */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-6 lg:max-w-none lg:pl-8">
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 text-[#EFD050]/70 sm:h-40 sm:w-40"
              fill="currentColor"
              aria-hidden="true"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x="57"
                  y="4"
                  width="6"
                  height="18"
                  rx="3"
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}
            </svg>

            <div className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#EFD050] bg-[#EFE9DA] shadow-xl">
              <img
                src={BAKERY_INFO.heroCakeImage}
                alt="Freshly baked Double Choco layered cake at Koshili Bakery"
                className="aspect-[4/4.2] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="absolute -left-2 top-3 z-10 w-52 rounded-2xl border border-[#EFE9D8] bg-[#FCF9F1]/95 p-4 shadow-lg backdrop-blur-sm sm:-left-6 sm:top-4 sm:w-56">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2D5016]">
                  Bake of the Week
                </p>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(SPOTLIGHT_ITEM.id)}
                  className="text-[#6C5E4E] transition-colors hover:text-[#C93B4B]"
                  aria-label="Toggle favorite for Bake of the Week"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isSpotlightFavorite ? 'fill-[#C93B4B] text-[#C93B4B]' : ''
                    }`}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(SPOTLIGHT_ITEM)}
                className="mt-1.5 block text-left font-display text-base font-semibold text-[#241C14] hover:text-[#2D5016]"
              >
                {SPOTLIGHT_ITEM.name}
              </button>
              <p className="tabular-nums mt-0.5 text-sm font-semibold text-[#C96818]">
                NPR {SPOTLIGHT_ITEM.price.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
