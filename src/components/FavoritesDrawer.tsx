import { Heart, Plus, Trash2, X } from 'lucide-react';
import { ProductItem } from '../types/bakery';

interface FavoritesDrawerProps {
  isOpen: boolean;
  items: ProductItem[];
  onClose: () => void;
  onRemoveFavorite: (id: string) => void;
  onAddToCart: (item: ProductItem) => void;
}

export function FavoritesDrawer({
  isOpen,
  items,
  onClose,
  onRemoveFavorite,
  onAddToCart,
}: FavoritesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved favorites"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0 bg-[#1B2216]/45 backdrop-blur-[1px]"
        aria-label="Close favorites drawer"
      />

      <div className="relative z-10 flex h-full w-full max-w-sm flex-col bg-[#F6F1E4] shadow-2xl dark:bg-[#1A2216]">
        <div className="flex items-center justify-between border-b border-[#E4DCC8] px-6 py-4 dark:border-[#2C3626]">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-[#C93B4B] text-[#C93B4B]" aria-hidden="true" />
            <h2 className="font-display text-lg font-medium text-[#241C14] dark:text-[#F6F1E6]">
              Saved Favorites
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6C5E4E] hover:bg-[#EAE2D0] dark:text-[#C5BBA8] dark:hover:bg-[#263120]"
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="py-14 text-center">
              <Heart className="mx-auto h-10 w-10 text-[#C9C1AD] dark:text-[#3A4732]" />
              <p className="font-display mt-4 text-xl text-[#241C14] dark:text-[#F6F1E6]">
                No favorites yet
              </p>
              <p className="mt-2 text-sm text-[#6C5E4E] dark:text-[#B9B09E]">
                Tap the heart icon on any cake, pastry, bread, or momo to save it here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4DCC8] dark:divide-[#2C3626]">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                      {item.name}
                    </p>
                    <p className="tabular-nums mt-0.5 text-xs font-semibold text-[#2D5016] dark:text-[#EFD050]">
                      NPR {item.price.toLocaleString()}
                    </p>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="mt-2 inline-flex h-7 items-center gap-1 rounded-full bg-[#2D5016] px-3 text-[11px] font-semibold text-white hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add to bag</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(item.id)}
                    className="text-[#857867] hover:text-[#C93B4B]"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
