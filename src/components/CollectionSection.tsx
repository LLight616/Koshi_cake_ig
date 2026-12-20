import { Heart, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAFE_BOARD_ITEMS, COLLECTION_CATEGORIES, GALLERY_ITEMS } from '../data/menu';
import { CafeBoardCategory, Category, ProductItem } from '../types/bakery';
import { WavyUnderline } from './WavyUnderline';

interface CollectionSectionProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (item: ProductItem) => void;
  onSelectProduct: (item: ProductItem) => void;
}

const BOARD_GROUPS: CafeBoardCategory[] = [
  'Momo',
  'Pizza & Noodles',
  'Coffee & Drinks',
  'Cakes & Pastries',
  'Breads & Snacks',
];

export function CollectionSection({
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredGallery = useMemo(() => {
    return GALLERY_ITEMS.filter(
      (item) => activeCategory === 'All' || item.category === activeCategory
    );
  }, [activeCategory]);

  const filteredBoard = useMemo(() => {
    return CAFE_BOARD_ITEMS.filter(
      (item) => activeCategory === 'All' || item.category === activeCategory
    );
  }, [activeCategory]);

  const boardByGroup = useMemo(() => {
    return BOARD_GROUPS.map((group) => ({
      group,
      items: filteredBoard.filter((item) => item.boardCategory === group),
    })).filter((entry) => entry.items.length > 0);
  }, [filteredBoard]);

  return (
    <section id="collection" className="bg-bakery-doodles py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Screenshot 4 */}
        <div className="text-center">
          <div className="flex justify-center">
            <WavyUnderline className="mb-3 h-2.5 w-20" />
          </div>
          <h2 className="font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-medium leading-tight tracking-tight text-[#241C14] dark:text-[#F6F1E6]">
            The <span className="text-[#2D5016] dark:text-[#A8CF82]">Collection</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6C5E4E] dark:text-[#C5BBA8]">
            Each piece baked &amp; steamed fresh, displayed gallery-style. Take home a masterpiece.
          </p>
        </div>

        {/* Centered Rounded Pill Filter Tabs (Momo replaces Cookies) */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Collection categories"
        >
          {COLLECTION_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`h-10 shrink-0 whitespace-nowrap rounded-full px-6 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#2D5016] text-white shadow-sm dark:bg-[#EFD050] dark:text-[#1D2A13]'
                    : 'border border-[#D8D0BD] bg-[#F5F0E3] text-[#4C4235] hover:border-[#2D5016] hover:text-[#2D5016] dark:border-[#34422C] dark:bg-[#1E2719] dark:text-[#DDD5C5] dark:hover:border-[#EFD050]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Gallery Cards matching Screenshot 4 */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFCE] bg-[#F6F1E4] shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#2F3B28] dark:bg-[#1D2618]"
              >
                {/* Photo Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE3D2] dark:bg-[#141A11]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="block h-full w-full text-left focus-visible:outline-none"
                    aria-label={`View ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  {/* Yellow tag top-left matching Screenshot 4 */}
                  {item.note && (
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#EFD050] px-3 py-1 text-[11px] font-semibold text-[#241C14] shadow-sm">
                      {item.note}
                    </span>
                  )}

                  {/* Circular white Heart button top-right matching Screenshot 4 */}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#6C5E4E] shadow-sm transition-colors hover:text-[#C93B4B]"
                    aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-[#C93B4B] text-[#C93B4B]' : ''}`} />
                  </button>

                  {/* Subtle yellow L-corner bracket accent bottom-left matching Screenshot 4 */}
                  <span
                    className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-[2px] border-l-[2px] border-[#EFD050]/85"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Content Area */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E604F] dark:text-[#A8CF82]">
                    {item.category}
                  </p>

                  <h3 className="font-display mt-1 text-xl font-medium text-[#241C14] dark:text-[#F6F1E6]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="text-left hover:text-[#2D5016] dark:hover:text-[#EFD050]"
                    >
                      {item.name}
                    </button>
                  </h3>

                  <p className="mt-1.5 mb-5 line-clamp-2 text-sm leading-relaxed text-[#6C5E4E] dark:text-[#C4BCA9]">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#E4DCC8] pt-4 dark:border-[#2F3B28]">
                    <span className="tabular-nums text-[15px] font-bold text-[#2D5016] dark:text-[#EFD050]">
                      NPR {item.price.toLocaleString()}
                    </span>

                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#2D5016] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13] dark:hover:bg-[#E5C33A]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Our Menu Section (momo, pizza, noodles, coffee, cakes, pastries, snacks) */}
        <div id="menu" className="mt-20 scroll-mt-20 pt-4">
          <div className="text-center">
            <h3 className="font-display text-3xl font-medium text-[#241C14] dark:text-[#F6F1E6]">
              Our <span className="text-[#2D5016] dark:text-[#A8CF82]">Menu</span>
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#6C5E4E] dark:text-[#C4BCA9]">
              Momo, pizza, noodles, freshly brewed coffee, bakery items, cakes, pastries &amp; snacks
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {boardByGroup.map(({ group, items }) => (
              <div
                key={group}
                className="rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-6 dark:border-[#2F3B28] dark:bg-[#1D2618]"
              >
                <h4 className="font-display border-b border-[#D8CEB6] pb-3 text-xl font-medium text-[#2D5016] dark:border-[#34422B] dark:text-[#EFD050]">
                  {group}
                </h4>
                <ul className="divide-y divide-[#E7E0CE] dark:divide-[#2C3626]">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="text-left text-sm font-semibold text-[#241C14] hover:text-[#2D5016] dark:text-[#F4EFE6] dark:hover:text-[#EFD050]"
                        >
                          {item.name}
                        </button>
                        <p className="mt-1 text-xs leading-relaxed text-[#6C5E4E] dark:text-[#B9B09E]">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="tabular-nums text-sm font-semibold text-[#2D5016] dark:text-[#EFD050]">
                          NPR {item.price.toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            item.variants && item.variants.length > 0
                              ? onSelectProduct(item)
                              : onAddToCart(item)
                          }
                          className="inline-flex h-7 items-center gap-1 rounded-full border border-[#2D5016]/30 bg-white/80 px-3 text-[11px] font-semibold text-[#2D5016] transition-colors hover:bg-[#2D5016] hover:text-white dark:border-[#EFD050]/40 dark:bg-transparent dark:text-[#EFD050] dark:hover:bg-[#EFD050] dark:hover:text-[#1D2A13]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>{item.variants && item.variants.length > 0 ? 'Options' : 'Add'}</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
