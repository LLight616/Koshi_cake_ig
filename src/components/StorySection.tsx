import { BAKERY_INFO } from '../data/menu';

export function StorySection() {
  return (
    <section id="story" className="bg-bakery-doodles overflow-hidden py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left: Two overlapping rounded photos + vertical forest-green badge matching Screenshot 5 */}
          <div className="relative mx-auto w-full max-w-md pb-12 sm:pb-16 lg:col-span-6 lg:max-w-none">
            {/* Main large bakery interior photo */}
            <div className="overflow-hidden rounded-3xl shadow-xl lg:mr-14">
              <img
                src={BAKERY_INFO.storyMainImage}
                alt="Warm Koshili Bakery counter filled with golden breads and pastries"
                className="aspect-[4/4.2] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Smaller overlapping sourdough bread photo bottom-right */}
            <div className="absolute bottom-0 right-0 w-44 overflow-hidden rounded-2xl border-4 border-[#F3EFE6] shadow-xl sm:w-56 dark:border-[#141A11]">
              <img
                src={BAKERY_INFO.storySmallImage}
                alt="Freshly baked artisan sourdough loaf sliced on wood"
                className="aspect-[4/3.5] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Forest Green vertical badge bottom-left matching Screenshot 5 */}
            <div className="absolute bottom-14 -left-2 flex flex-col items-center justify-center rounded-2xl bg-[#2D5016] px-5 py-4 text-center text-white shadow-xl sm:bottom-20 sm:-left-4 dark:bg-[#EFD050] dark:text-[#1D2A13]">
              <span className="font-display tabular-nums text-3xl font-semibold leading-none">5+</span>
              <span className="mt-1.5 text-[11px] font-medium leading-tight opacity-90">
                Years of
                <br />
                Passion
              </span>
            </div>
          </div>

          {/* Right: Story copy matching Screenshot 5 */}
          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="font-display text-[clamp(2.4rem,4.4vw,3.5rem)] font-medium leading-tight tracking-tight text-[#241C14] dark:text-[#F6F1E6]">
              Our <span className="text-[#2D5016] dark:text-[#A8CF82]">Story</span>
            </h2>

            <p className="mt-3 text-base font-medium text-[#6C5E4E] dark:text-[#D5CCB8]">
              A neighborhood bakery &amp; kitchen in Madhyapur Thimi, crafted with heart.
            </p>

            <p className="mt-6 text-[15px] leading-[1.8] text-[#6C5E4E] dark:text-[#C5BBA8]">
              {BAKERY_INFO.name} began with a simple belief: good food should bring neighbors
              together around warm tables. Rooted right here in {BAKERY_INFO.address}, we bake fresh
              morning loaves, celebration cakes, and flaky pastries alongside our daily cafe kitchen.
            </p>

            <p className="mt-4 text-[15px] leading-[1.8] text-[#6C5E4E] dark:text-[#C5BBA8]">
              {BAKERY_INFO.intro}. Every dish that leaves our kitchen is prepared fresh with real
              ingredients and genuine warmth — no shortcuts, just honest food made to be shared.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#2D5016] px-8 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13] dark:hover:bg-[#E5C33A]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
