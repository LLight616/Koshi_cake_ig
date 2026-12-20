import { ArrowUpRight, Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { BAKERY_INFO } from '../data/menu';
import { WavyUnderline } from './WavyUnderline';

export function FooterSection() {
  return (
    <footer id="contact" className="bg-bakery-doodles pb-10 pt-16 lg:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Screenshot 7 */}
        <div className="text-center">
          <div className="flex justify-center">
            <WavyUnderline className="mb-3 h-2.5 w-16" />
          </div>
          <h2 className="font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-medium leading-tight tracking-tight text-[#241C14] dark:text-[#F6F1E6]">
            Visit <span className="text-[#2D5016] dark:text-[#A8CF82]">Us</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6C5E4E] dark:text-[#C5BBA8]">
            Come experience the warmth of {BAKERY_INFO.name}. We&apos;d love to welcome you.
          </p>
        </div>

        {/* 2-Column Layout matching Screenshot 7 */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: 4 Stacked Cream Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-5 shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFE5D1] text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  Address
                </h3>
                <p className="mt-1 text-sm text-[#6C5E4E] dark:text-[#C5BBA8]">
                  {BAKERY_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-5 shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFE5D1] text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  Opening Hours
                </h3>
                <div className="mt-1 space-y-0.5 text-sm text-[#6C5E4E] dark:text-[#C5BBA8]">
                  {BAKERY_INFO.hours.map((entry) => (
                    <p key={entry.days}>
                      {entry.days}: <span className="tabular-nums">{entry.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-5 shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFE5D1] text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  Phone
                </h3>
                <a
                  href={`tel:${BAKERY_INFO.phone}`}
                  className="tabular-nums mt-1 inline-block text-sm font-medium text-[#6C5E4E] hover:text-[#2D5016] hover:underline dark:text-[#C5BBA8] dark:hover:text-[#EFD050]"
                >
                  {BAKERY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-5 shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFE5D1] text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  Orders &amp; Custom Cakes
                </h3>
                <a
                  href={`https://wa.me/977${BAKERY_INFO.phone}?text=${encodeURIComponent(
                    'Hello Koshili Bakery! I would like to ask about a custom cake or food order.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-[#6C5E4E] hover:text-[#2D5016] hover:underline dark:text-[#C5BBA8] dark:hover:text-[#EFD050]"
                >
                  WhatsApp {BAKERY_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Map Card + Get Directions + Fresh Bake Schedule Strip */}
          <div className="space-y-4 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4] shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618]">
              <div className="h-[320px] w-full bg-[#E5E0D2] dark:bg-[#141A11]">
                <iframe
                  title="Koshili Bakery location map in Madhyapur Thimi, Nepal"
                  src={BAKERY_INFO.mapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DFE5D1] text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                      {BAKERY_INFO.name}
                    </p>
                    <p className="text-xs text-[#6C5E4E] dark:text-[#B9B09E]">
                      {BAKERY_INFO.address}
                    </p>
                  </div>
                </div>

                <a
                  href={BAKERY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2D5016] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Fresh Bread Morning Notice Strip matching bottom of Screenshot 7 */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 px-5 py-4 text-sm text-[#6C5E4E] shadow-sm dark:border-[#2F3B28] dark:bg-[#1D2618] dark:text-[#C5BBA8]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#C98A1A] dark:text-[#EFD050]" aria-hidden="true" />
              <p>
                Fresh bread &amp; pastries come out of the oven at{' '}
                <strong className="tabular-nums font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                  7:30 AM
                </strong>{' '}
                daily. Arrive early for the best selection!
              </p>
            </div>
          </div>
        </div>

        {/* Clean Bottom Footer Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#E4DCC8] pt-6 text-xs text-[#6C5E4E] sm:flex-row dark:border-[#2C3626] dark:text-[#A9A08F]">
          <div className="flex items-center gap-2">
            <img
              src={BAKERY_INFO.logo}
              alt={BAKERY_INFO.name}
              className="h-6 w-6 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span>© {new Date().getFullYear()} {BAKERY_INFO.name}. Madhyapur Thimi, Nepal.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="hover:text-[#2D5016] dark:hover:text-[#EFD050]">Home</a>
            <a href="#collection" className="hover:text-[#2D5016] dark:hover:text-[#EFD050]">Shop</a>
            <a href="#menu" className="hover:text-[#2D5016] dark:hover:text-[#EFD050]">Our Menu</a>
            <a href="#story" className="hover:text-[#2D5016] dark:hover:text-[#EFD050]">About Us</a>
            <a
              href={`tel:${BAKERY_INFO.phone}`}
              className="tabular-nums font-semibold text-[#2D5016] hover:underline dark:text-[#EFD050]"
            >
              {BAKERY_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
