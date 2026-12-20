import { useState } from 'react';

interface CakePreviewStageProps {
  flavorName: string;
  image: string;
  referencePreview: string | null;
  shape: string;
  pounds: number;
  occasion: string;
  cakeMessage: string;
  eggPreference: 'With Egg' | 'Eggless';
}

export function CakePreviewStage({
  flavorName,
  image,
  referencePreview,
  shape,
  pounds,
  occasion,
  cakeMessage,
  eggPreference,
}: CakePreviewStageProps) {
  const [viewMode, setViewMode] = useState<'flavor' | 'reference'>('flavor');

  const showingReference = viewMode === 'reference' && Boolean(referencePreview);
  const activeSrc = showingReference && referencePreview ? referencePreview : image;
  const displayMessage = cakeMessage.trim();

  return (
    <div className="my-5">
      {/* Real studio cake photography container */}
      <div className="relative overflow-hidden rounded-2xl border border-[#EFD050]/45 bg-[#1B2614] shadow-xl">
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#232F1B]">
          <img
            key={activeSrc}
            src={activeSrc}
            alt={
              showingReference
                ? 'Customer uploaded cake reference'
                : `${flavorName} cake freshly baked on a ceramic pedestal stand`
            }
            className="h-full w-full object-cover transition-opacity duration-300"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Measured bottom scrim for clean inscription / spec readability */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
          aria-hidden="true"
        />

        {/* Bottom photographic caption & cake plaque message preview */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EFD050]">
              {showingReference ? 'Your Reference Photo' : flavorName}
            </p>
            {displayMessage ? (
              <p className="mt-0.5 truncate font-display text-lg font-medium italic text-white">
                &ldquo;{displayMessage}&rdquo;
              </p>
            ) : (
              <p className="mt-0.5 truncate text-xs text-white/85">
                {occasion} · {pounds} lb · {shape} · {eggPreference}
              </p>
            )}
          </div>

          <span className="shrink-0 whitespace-nowrap rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white/95 backdrop-blur-sm">
            {pounds} lb · {shape}
          </span>
        </div>
      </div>

      {/* Subtle photo note + optional toggle when customer uploads a reference */}
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#C8D4B8]">
        <p>Sample finish shown. Final decoration tailored to your order notes.</p>
        {referencePreview && (
          <div className="inline-flex shrink-0 rounded-full bg-white/10 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('flavor')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                !showingReference ? 'bg-[#EFD050] text-[#1E2B14]' : 'text-white/80 hover:text-white'
              }`}
            >
              Flavor
            </button>
            <button
              type="button"
              onClick={() => setViewMode('reference')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                showingReference ? 'bg-[#EFD050] text-[#1E2B14]' : 'text-white/80 hover:text-white'
              }`}
            >
              Reference
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
