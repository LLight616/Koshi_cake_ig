import { ArrowUp, MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { CommunityBanner } from './components/CommunityBanner';
import { CustomizeCakePage } from './components/CustomizeCakePage';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SplashLoader } from './components/SplashLoader';
import { SpotlightSection } from './components/SpotlightSection';
import { StorySection } from './components/StorySection';
import { ALL_PRODUCTS, BAKERY_INFO, SPOTLIGHT_ITEM } from './data/menu';
import { CartItem, ProductItem, ProductVariant } from './types/bakery';

const CART_STORAGE_KEY = 'koshili_bakery_cart_v2';
const FAV_STORAGE_KEY = 'koshili_bakery_favorites_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getPageFromHash(): 'home' | 'customize' {
  return window.location.hash === '#/customize' || window.location.hash === '#customize'
    ? 'customize'
    : 'home';
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<'home' | 'customize'>(getPageFromHash);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadJson(CART_STORAGE_KEY, []));
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadJson(FAV_STORAGE_KEY, []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Ensure light mode always stays active (dark mode toggle removed per user request)
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setCurrentPage(next);
      if (next === 'customize') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setIsCartOpen(false);
        setIsFavoritesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const locked = isCartOpen || isFavoritesOpen || Boolean(selectedProduct);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isFavoritesOpen, selectedProduct]);

  const navigateToCustomize = useCallback(() => {
    window.location.hash = '#/customize';
    setCurrentPage('customize');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHome = useCallback((sectionId?: string) => {
    const wasCustomize = currentPage === 'customize';
    if (wasCustomize) {
      window.location.hash = sectionId ? `#${sectionId}` : '#home';
      setCurrentPage('home');
      window.setTimeout(() => {
        if (sectionId && sectionId !== 'home') {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (sectionId && sectionId !== 'home') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage]);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  }, []);

  const handleAddToCart = useCallback(
    (item: ProductItem, variant?: ProductVariant, openDrawer = false, quantity = 1) => {
      const unitPrice = variant ? variant.price : item.price;
      const key = variant ? `${item.id}::${variant.label}` : item.id;

      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + quantity } : entry
          );
        }
        return [
          ...prev,
          {
            key,
            productId: item.id,
            name: item.name,
            variantLabel: variant?.label,
            unitPrice,
            quantity,
            image: item.image,
            category: item.category,
          },
        ];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        setToastMessage(`Added ${item.name} to bag`);
      }
    },
    []
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const favoriteItems = useMemo(
    () => ALL_PRODUCTS.filter((product) => favoriteIds.includes(product.id)),
    [favoriteIds]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#241C14]">
      {showSplash && <SplashLoader onComplete={() => setShowSplash(false)} />}

      <Navbar
        cartCount={cartCount}
        favoritesCount={favoriteIds.length}
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigateCustomize={navigateToCustomize}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      {currentPage === 'customize' ? (
        <main>
          <CustomizeCakePage
            onBack={() => navigateToHome('home')}
            onAddCustomToBag={handleAddToCart}
          />
        </main>
      ) : (
        <main>
          <HeroSection
            isSpotlightFavorite={favoriteIds.includes(SPOTLIGHT_ITEM.id)}
            onToggleFavorite={handleToggleFavorite}
            onSelectProduct={setSelectedProduct}
            onCustomizeCake={navigateToCustomize}
          />
          <SpotlightSection
            isFavorite={favoriteIds.includes(SPOTLIGHT_ITEM.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={setSelectedProduct}
          />
          <CollectionSection
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(item) => handleAddToCart(item)}
            onSelectProduct={setSelectedProduct}
          />
          <StorySection />
          <CommunityBanner />
        </main>
      )}

      <FooterSection />

      {/* Floating Bottom-Right WhatsApp + Scroll-To-Top buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
        <a
          href={`https://wa.me/977${BAKERY_INFO.phone}?text=${encodeURIComponent(
            'Hello Koshili Bakery! I have a question or order.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#EFD050]/70 bg-[#2D5016] text-white shadow-lg transition-transform hover:scale-105"
          aria-label={`Message Koshili Bakery on WhatsApp (${BAKERY_INFO.phone})`}
        >
          <MessageCircle className="h-5 w-5" />
        </a>

        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DCC8] bg-white text-[#2D5016] shadow-md transition-transform hover:scale-105"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        items={favoriteItems}
        onClose={() => setIsFavoritesOpen(false)}
        onRemoveFavorite={handleToggleFavorite}
        onAddToCart={(item) => handleAddToCart(item)}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#2D5016] px-5 py-2.5 text-sm font-medium text-white shadow-xl"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-3 underline underline-offset-2"
          >
            View bag
          </button>
        </div>
      )}
    </div>
  );
}
