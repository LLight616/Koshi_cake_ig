import { ArrowUpRight, Instagram } from 'lucide-react';
import { BAKERY_INFO } from '../data/menu';
import { WavyUnderline } from './WavyUnderline';

export function CommunityBanner() {
  return (
    <section id="instagram" className="bg-bakery-doodles py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-doodles relative overflow-hidden rounded-3xl border border-[#EFD050]/35 px-6 py-12 shadow-xl sm:px-10 lg:px-14 lg:py-14">
          {/* Subtle decorative concentric rings matching Bake of the Week aesthetic */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-12">
            {/* Left Copy Column */}
            <div className="text-center md:col-span-7 md:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EFD050]/45 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EFD050]">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BAKERY_INFO.instagram}</span>
              </span>

              <h2 className="font-display mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.1] tracking-tight text-white">
                Follow us on{' '}
                <span className="text-[#EFD050]">Instagram</span>
              </h2>

              <div className="mt-3 flex justify-center md:justify-start">
                <WavyUnderline className="h-3 w-48 sm:w-56" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-[15px] leading-[1.7] text-[#E6EADA] md:mx-0">
                Daily bakes, custom cake designs, steaming plates of momo, and warm cafe moments straight from our kitchen in Madhyapur Thimi.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href={`https://instagram.com/${BAKERY_INFO.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#EFD050] px-7 text-sm font-semibold text-[#1E2B14] shadow-md transition-colors hover:bg-[#E5C33A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Follow {BAKERY_INFO.instagram}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right QR Code Card */}
            <div className="flex flex-col items-center justify-center md:col-span-5 md:items-end">
              <div className="inline-flex flex-col items-center rounded-2xl border-2 border-[#EFD050] bg-[#FCF9F1] p-5 text-center shadow-2xl">
                <div className="flex items-center gap-2 pb-3">
                  <img
                    src={BAKERY_INFO.logo}
                    alt={BAKERY_INFO.name}
                    className="h-7 w-7 rounded-full object-cover ring-1 ring-[#2D5016]/20"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-script text-xl font-bold leading-none text-[#2D5016]">
                    {BAKERY_INFO.name}
                  </span>
                </div>

                <div className="rounded-xl bg-white p-2.5 shadow-inner">
                  <img
                    src={BAKERY_INFO.qrCode}
                    alt={`Scan QR code to follow ${BAKERY_INFO.name} on Instagram`}
                    className="h-36 w-36 object-contain sm:h-40 sm:w-40"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <p className="mt-3 text-xs font-semibold text-[#2D5016]">
                  Scan to follow us on Instagram
                </p>
                <p className="mt-0.5 text-[11px] text-[#6C5E4E]">
                  {BAKERY_INFO.instagram}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
