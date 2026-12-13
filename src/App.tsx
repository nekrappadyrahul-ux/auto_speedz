import { useEffect, useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from './config/business';
import { BRAND_COLORS, INTRO_SESSION_KEY } from './config/media';
import { CATALOG_PRODUCTS, type ProductItem } from './data/catalog';
import { usePersistentState } from './hooks/usePersistentState';
import { detectDeviceCapabilities } from './utils/performanceTier';
import type { BagLineItem, GarageSavedItem } from './utils/whatsapp';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { ShowroomNavbar } from './components/layout/ShowroomNavbar';
import { M4HeroShowcase } from './components/landing/M4HeroShowcase';
import { SignatureBmwSection } from './components/landing/SignatureBmwSection';
import { GarageSection } from './components/catalog/GarageSection';
import { ProductDetailModal } from './components/catalog/ProductDetailModal';
import { ProductComparisonModal } from './components/catalog/ProductComparisonModal';
import { LimitedAndComingSoon } from './components/sections/LimitedAndComingSoon';
import { TrustAndFooter } from './components/sections/TrustAndFooter';
import { ShoppingBagDrawer } from './components/commerce/ShoppingBagDrawer';
import { DreamGarageDrawer } from './components/commerce/DreamGarageDrawer';
import {
  WhatsAppEnquiryModal,
  type EnquiryPayload,
} from './components/commerce/WhatsAppEnquiryModal';

function hasSeenIntroInSession(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeenInSession(): void {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore restricted sessionStorage
  }
}

export function App() {
  const capabilities = useMemo(() => detectDeviceCapabilities(), []);
  const [showIntro, setShowIntro] = useState<boolean>(() => !hasSeenIntroInSession());
  const [replayNonce, setReplayNonce] = useState(0);

  const [bagItems, setBagItems] = usePersistentState<BagLineItem[]>('autospeedz_bag_v1', []);
  const [garageItems, setGarageItems] = usePersistentState<GarageSavedItem[]>(
    'autospeedz_garage_v1',
    []
  );
  const [recentIds, setRecentIds] = usePersistentState<string[]>('autospeedz_recent_v1', []);
  const [notifiedIds, setNotifiedIds] = usePersistentState<string[]>('autospeedz_notify_v1', []);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [garageOpen, setGarageOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [enquiryPayload, setEnquiryPayload] = useState<EnquiryPayload | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? '' : curr));
    }, 2400);
  };

  // Sync URL query params (?product=P1) on load and popstate
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const pid = params.get('product');
      if (pid) {
        const match = CATALOG_PRODUCTS.find((p) => p.id.toLowerCase() === pid.toLowerCase());
        setActiveProduct(match ?? null);
      } else {
        setActiveProduct(null);
      }

      const sharedGarage = params.get('garage');
      if (sharedGarage) {
        const ids = sharedGarage.split(',').map((s) => s.trim()).filter(Boolean);
        if (ids.length > 0) {
          setGarageItems((prev) => {
            const next = [...prev];
            ids.forEach((id) => {
              const p = CATALOG_PRODUCTS.find((item) => item.id === id);
              if (p && !next.some((g) => g.productId === p.id)) {
                next.push({
                  productId: p.id,
                  selectedColor: p.colors[0] ?? 'Standard',
                  addedAt: Date.now(),
                });
              }
            });
            return next;
          });
        }
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [setGarageItems]);

  // Dynamic SEO page title
  useEffect(() => {
    if (activeProduct) {
      document.title = `${activeProduct.name} (${activeProduct.id}) — AUTO SPEEDZ`;
    } else {
      document.title = 'AUTO SPEEDZ — Driven by Passion. Built for Speed.';
    }
  }, [activeProduct]);

  const openProductDetail = (product: ProductItem) => {
    setActiveProduct(product);
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8));
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('product', product.id);
      window.history.pushState({}, '', url.toString());
    } catch {
      // Ignore history error
    }
  };

  const closeProductDetail = () => {
    setActiveProduct(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('product');
      window.history.pushState({}, '', url.toString());
    } catch {
      // Ignore history error
    }
  };

  const handleAddToBag = (product: ProductItem, qty = 1, color?: string) => {
    const selectedColor = color ?? product.colors[0] ?? 'Standard';
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.selectedColor === selectedColor
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { productId: product.id, quantity: qty, selectedColor }];
    });
    showToast(`Added ${product.name} to Shopping Bag`);
  };

  const handleToggleGarage = (product: ProductItem) => {
    setGarageItems((prev) => {
      const exists = prev.some((i) => i.productId === product.id);
      if (exists) {
        showToast(`Removed ${product.name} from Dream Garage`);
        return prev.filter((i) => i.productId !== product.id);
      }
      showToast(`Saved ${product.name} to My Dream Garage`);
      return [
        ...prev,
        {
          productId: product.id,
          selectedColor: product.colors[0] ?? 'Standard',
          addedAt: Date.now(),
        },
      ];
    });
  };

  const handleToggleCompare = (product: ProductItem) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        showToast('Up to 3 cars can be compared at once');
        return prev;
      }
      const next = [...prev, product.id];
      if (next.length >= 2) {
        showToast(`${next.length} cars ready to compare`);
      }
      return next;
    });
  };

  const handleBuyNow = (product: ProductItem, quantity = 1, color?: string) => {
    setEnquiryPayload({
      mode: 'single',
      product,
      quantity,
      selectedColor: color ?? product.colors[0] ?? 'Standard',
    });
  };

  const handleProceedBagEnquiry = () => {
    const items = bagItems
      .map((line) => {
        const product = CATALOG_PRODUCTS.find((p) => p.id === line.productId);
        if (!product) return null;
        return { product, quantity: line.quantity, selectedColor: line.selectedColor };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (items.length === 0) return;
    setBagOpen(false);
    setEnquiryPayload({
      mode: 'multi',
      title: 'Shopping Bag Enquiry',
      heading: 'I would like to enquire about these products from my Shopping Bag:',
      items,
    });
  };

  const handleProceedGarageEnquiry = () => {
    const items = garageItems
      .map((saved) => {
        const product = CATALOG_PRODUCTS.find((p) => p.id === saved.productId);
        if (!product) return null;
        return { product, quantity: 1, selectedColor: saved.selectedColor };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (items.length === 0) return;
    setGarageOpen(false);
    setEnquiryPayload({
      mode: 'multi',
      title: 'My Dream Garage Enquiry',
      heading: 'I would like to enquire about these cars from My Dream Garage:',
      items,
    });
  };

  const handleReserveOrNotify = (kind: 'reserve' | 'notify', name: string, id: string) => {
    if (kind === 'notify') {
      setNotifiedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    setEnquiryPayload({ mode: 'reserve-or-notify', kind, name, id });
  };

  const totalBagCount = bagItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <>
      <ShowroomNavbar
        bagCount={totalBagCount}
        garageCount={garageItems.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenGarage={() => setGarageOpen(true)}
        onReplayIntro={() => {
          setReplayNonce((n) => n + 1);
          setShowIntro(true);
        }}
      />

      <main>
        <M4HeroShowcase
          capabilities={capabilities}
          onShopCars={() =>
            document.getElementById('garage')?.scrollIntoView({ behavior: 'smooth' })
          }
          onExploreFeatured={() =>
            document.getElementById('signature-m4')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <SignatureBmwSection
          onOpenProduct={openProductDetail}
          onBuyNow={(p) => handleBuyNow(p, 1)}
          onAddToBag={(p) => handleAddToBag(p, 1)}
        />

        <GarageSection
          garageIds={garageItems.map((g) => g.productId)}
          compareIds={compareIds}
          recentlyViewedIds={recentIds}
          onOpenDetail={openProductDetail}
          onBuyNow={(p) => handleBuyNow(p, 1)}
          onAddToBag={(p) => handleAddToBag(p, 1)}
          onToggleGarage={handleToggleGarage}
          onToggleCompare={handleToggleCompare}
          onOpenCompareModal={() => setCompareOpen(true)}
        />

        <LimitedAndComingSoon
          notifiedIds={notifiedIds}
          onOpenProduct={openProductDetail}
          onReserveOrNotify={handleReserveOrNotify}
        />

        <TrustAndFooter
          onReplayIntro={() => {
            setReplayNonce((n) => n + 1);
            setShowIntro(true);
          }}
        />
      </main>

      {/* Floating WhatsApp Support Button */}
      <a
        href={buildWhatsAppUrl(
          `Hello ${BUSINESS_INFO.brandName}! I would like assistance choosing a miniature car.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AUTO SPEEDZ on WhatsApp"
        className="btn-primary-racing focus-ring"
        style={{
          position: 'fixed',
          bottom: '1.15rem',
          right: '1.15rem',
          zIndex: 44,
          borderRadius: '999px',
          padding: '0.78rem 1.05rem',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
        }}
      >
        <MessageCircle size={18} />
        <span style={{ fontSize: '0.8rem' }}>WhatsApp</span>
      </a>

      {/* Feedback Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '4.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 96,
            padding: '0.68rem 1.15rem',
            borderRadius: '999px',
            backgroundColor: '#10141A',
            border: `1px solid ${BRAND_COLORS.orange}`,
            color: BRAND_COLORS.white,
            fontSize: '0.86rem',
            fontWeight: 600,
            boxShadow: '0 12px 30px rgba(0,0,0,0.55)',
          }}
        >
          {toastMsg}
        </div>
      )}

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          inGarage={garageItems.some((g) => g.productId === activeProduct.id)}
          onClose={closeProductDetail}
          onSelectProduct={openProductDetail}
          onBuyNow={handleBuyNow}
          onAddToBag={handleAddToBag}
          onToggleGarage={handleToggleGarage}
        />
      )}

      {/* Comparison Modal */}
      {compareOpen && (
        <ProductComparisonModal
          compareIds={compareIds}
          onClose={() => setCompareOpen(false)}
          onRemoveCompare={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
          onSetPresets={(ids) => setCompareIds(ids)}
          onOpenProduct={(p) => {
            setCompareOpen(false);
            openProductDetail(p);
          }}
        />
      )}

      {/* Shopping Bag Drawer */}
      <ShoppingBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={(productId, selectedColor, delta) => {
          setBagItems((prev) =>
            prev
              .map((item) =>
                item.productId === productId && item.selectedColor === selectedColor
                  ? { ...item, quantity: item.quantity + delta }
                  : item
              )
              .filter((item) => item.quantity > 0)
          );
        }}
        onRemoveItem={(productId, selectedColor) => {
          setBagItems((prev) =>
            prev.filter(
              (item) => !(item.productId === productId && item.selectedColor === selectedColor)
            )
          );
        }}
        onClearBag={() => setBagItems([])}
        onProceedToEnquiry={handleProceedBagEnquiry}
      />

      {/* My Dream Garage Drawer */}
      <DreamGarageDrawer
        open={garageOpen}
        items={garageItems}
        onClose={() => setGarageOpen(false)}
        onUpdateColor={(productId, selectedColor) => {
          setGarageItems((prev) =>
            prev.map((g) => (g.productId === productId ? { ...g, selectedColor } : g))
          );
        }}
        onRemoveItem={(productId) => {
          setGarageItems((prev) => prev.filter((g) => g.productId !== productId));
        }}
        onSendGarageEnquiry={handleProceedGarageEnquiry}
      />

      {/* WhatsApp Confirmation Preview Modal */}
      <WhatsAppEnquiryModal
        key={enquiryPayload ? JSON.stringify(enquiryPayload) : 'empty'}
        payload={enquiryPayload}
        onClose={() => setEnquiryPayload(null)}
      />

      {/* Phase 1 Cinematic Intro */}
      {showIntro && (
        <CinematicIntro
          key={replayNonce}
          capabilities={capabilities}
          onComplete={() => {
            markIntroSeenInSession();
            setShowIntro(false);
          }}
        />
      )}
    </>
  );
}

export default App;
