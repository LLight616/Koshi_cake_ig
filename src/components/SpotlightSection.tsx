import { Heart, Star } from 'lucide-react';
import { SPOTLIGHT_ITEM } from '../data/menu';
import { ProductItem, ProductVariant } from '../types/bakery';
import { WavyUnderline } from './WavyUnderline';

interface SpotlightSectionProps {
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (item: ProductItem, variant?: ProductVariant, openDrawer?: boolean) => void;
  onSelectProduct: (item: ProductItem) => void;
}

export function SpotlightSection({
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}: SpotlightSectionProps) {
  return (
    <section id="spotlight" className="bg-forest-doodles relative overflow-hidden py-16 lg:py-24">
      {/* Subtle concentric rings matching Screenshot 3 */}
      <div
        className="pointer-events-none absolute -right-28 top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Photo with tilted yellow badge */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <button
              type="button"
              onClick={() => onSelectProduct(SPOTLIGHT_ITEM)}
              className="group block w-full overflow-hidden rounded-3xl shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFD050]"
              aria-label={`Inspect ${SPOTLIGHT_ITEM.name}`}
            >
              <img
                src={SPOTLIGHT_ITEM.image}
                alt={SPOTLIGHT_ITEM.imageAlt}
                className="aspect-[4/4.3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
            </button>

            {/* Tilted yellow badge overlapping bottom-right corner matching Screenshot 3 */}
            <div className="pointer-events-none absolute -bottom-3 -right-2 rotate-[-3deg] rounded-lg bg-[#EFD050] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#241C14] shadow-md sm:-right-4">
              Limited · Fresh Today
            </div>
          </div>

          {/* Right: Editorial Bake of the Week copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFD050]/45 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EFD050]">
              <Star className="h-3 w-3 fill-[#EFD050]" aria-hidden="true" />
              Bake of the Week
            </span>

            <h2 className="font-display mt-5 text-[clamp(2.5rem,4.5vw,3.85rem)] font-medium leading-[1.08] tracking-tight text-white">
              {SPOTLIGHT_ITEM.name}
            </h2>

            <WavyUnderline className="mt-3 h-3 w-52 sm:w-64" />

            <p className="mt-6 max-w-lg text-[16px] leading-[1.7] text-[#E6EADA]">
              {SPOTLIGHT_ITEM.longDescription}
            </p>

            {SPOTLIGHT_ITEM.ingredients && (
              <p className="mt-5 max-w-md text-xs leading-relaxed text-[#C2CEB2]">
                {SPOTLIGHT_ITEM.ingredients.join(', ')}
              </p>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <span className="font-display tabular-nums text-3xl font-medium text-[#EFD050] sm:text-4xl">
                NPR {SPOTLIGHT_ITEM.price.toLocaleString()}
              </span>

              <button
                type="button"
                onClick={() => onAddToCart(SPOTLIGHT_ITEM, SPOTLIGHT_ITEM.variants?.[1], true)}
                className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#EFD050] px-8 text-sm font-semibold text-[#1E2B14] shadow-md transition-colors hover:bg-[#E5C33A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Order Now
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(SPOTLIGHT_ITEM.id)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:border-[#EFD050] hover:text-[#EFD050]"
                aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              >
                <Heart
                  className={`h-5 w-5 ${isFavorite ? 'fill-[#EFD050] text-[#EFD050]' : ''}`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
