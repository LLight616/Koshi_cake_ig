import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductItem, ProductVariant } from '../types/bakery';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (
    item: ProductItem,
    variant?: ProductVariant,
    openDrawer?: boolean,
    quantity?: number
  ) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedIdx(0);
    setQuantity(1);
  }, [product?.id]);

  if (!product) return null;

  const variants = product.variants ?? [];
  const activeVariant = variants[selectedIdx];
  const unitPrice = activeVariant ? activeVariant.price : product.price;
  const lineTotal = unitPrice * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0 bg-[#1B2216]/50 backdrop-blur-[1px]"
        aria-label="Close product details"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-[#F6F1E4] shadow-2xl dark:bg-[#1D2618]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#241C14] shadow-sm hover:bg-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className={product.image ? 'grid grid-cols-1 md:grid-cols-2' : 'p-6 sm:p-8'}>
          {product.image && (
            <div className="aspect-[4/3] bg-[#EAE3D1] md:aspect-auto md:h-full dark:bg-[#141A11]">
              <img
                src={product.image}
                alt={product.imageAlt ?? product.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div className={product.image ? 'flex flex-col p-6' : 'flex flex-col'}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2D5016] dark:text-[#A8CF82]">
              {product.boardCategory}
            </p>

            <h2 className="font-display mt-1.5 text-2xl font-medium text-[#241C14] dark:text-[#F6F1E6]">
              {product.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#6C5E4E] dark:text-[#C5BBA8]">
              {product.longDescription ?? product.description}
            </p>

            {product.ingredients && product.ingredients.length > 0 && (
              <p className="mt-4 border-t border-[#E4DCC8] pt-3 text-xs leading-relaxed text-[#6C5E4E] dark:border-[#2F3B28] dark:text-[#B9B09E]">
                {product.ingredients.join(', ')}
              </p>
            )}

            {variants.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium text-[#6C5E4E] dark:text-[#C5BBA8]">Choose option</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variants.map((variant, idx) => {
                    const isActive = idx === selectedIdx;
                    return (
                      <button
                        key={variant.label}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'border-[#2D5016] bg-[#2D5016] text-white dark:border-[#EFD050] dark:bg-[#EFD050] dark:text-[#1D2A13]'
                            : 'border-[#D4CCB8] bg-white/80 text-[#241C14] hover:border-[#2D5016] dark:border-[#34422C] dark:bg-[#232E1D] dark:text-[#F4EFE6]'
                        }`}
                      >
                        {variant.label} · NPR {variant.price.toLocaleString()}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4DCC8] pt-5 dark:border-[#2F3B28]">
              <div className="inline-flex items-center rounded-full border border-[#D4CCB8] bg-white/80 dark:border-[#34422C] dark:bg-[#232E1D]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center text-[#241C14] dark:text-[#F6F1E6]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums w-7 text-center text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-10 w-10 items-center justify-center text-[#241C14] dark:text-[#F6F1E6]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeVariant, true, quantity);
                  onClose();
                }}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2D5016] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Add · NPR {lineTotal.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
