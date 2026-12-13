import { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../config/business';
import { BRAND_COLORS } from '../../config/media';
import {
  CATALOG_PRODUCTS,
  formatInr,
  getAvailabilityLabel,
  getProductInventory,
  type ProductItem,
} from '../../data/catalog';
import { SmartImage } from '../common/SmartImage';

interface ProductDetailModalProps {
  product: ProductItem;
  inGarage: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onBuyNow: (product: ProductItem, quantity: number, color: string) => void;
  onAddToBag: (product: ProductItem, quantity: number, color: string) => void;
  onToggleGarage: (product: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  inGarage,
  onClose,
  onSelectProduct,
  onBuyNow,
  onAddToBag,
  onToggleGarage,
}: ProductDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? 'Standard');
  const [shareFeedback, setShareFeedback] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    setSelectedColor(product.colors[0] ?? 'Standard');
    setZoomOpen(false);
    setShareFeedback('');
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomOpen) setZoomOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen, onClose]);

  const inv = getProductInventory(product.id);
  const availabilityLabel = getAvailabilityLabel(inv.availability, inv.stock);
  const related = CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)
  ).slice(0, 4);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} — AUTO SPEEDZ`,
          text: product.shortTagline,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback('Link copied!');
      window.setTimeout(() => setShareFeedback(''), 2000);
    } catch {
      setShareFeedback('Copy link from address bar');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Details`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        backgroundColor: 'rgba(9, 11, 14, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        overflowY: 'auto',
        padding: 'clamp(0.5rem, 2.5vw, 1.75rem)',
      }}
    >
      <div
        style={{
          width: 'min(1120px, 100%)',
          borderRadius: '16px',
          backgroundColor: '#161A21',
          border: '1px solid rgba(217, 221, 225, 0.2)',
          overflow: 'hidden',
          marginBottom: '2rem',
        }}
      >
        {/* Modal Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.9rem 1.25rem',
            borderBottom: '1px solid rgba(217, 221, 225, 0.12)',
            backgroundColor: '#10141A',
          }}
        >
          <span
            style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: BRAND_COLORS.orange,
            }}
          >
            {product.categoryLabel} · {product.productType} · ID {product.id}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share product"
              className="intro-glass-pill focus-ring"
              style={{ padding: '0.45rem 0.75rem', fontSize: '0.76rem' }}
            >
              <Share2 size={14} />
              <span>{shareFeedback || 'Share'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="intro-glass-pill focus-ring"
              style={{ padding: '0.45rem 0.75rem' }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Main 2-Column Content (Order: 1 Gallery -> 2 Name -> 3 Price -> 4 Status -> 5 Buy -> 6 Highlights -> 7 Specs -> 8 Package -> 9 Description -> 10 Related -> 11 Support) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2.25rem)',
            padding: 'clamp(1.1rem, 3vw, 2rem)',
          }}
        >
          {/* 1. Gallery */}
          <div>
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 3',
                borderRadius: '12px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(217, 221, 225, 0.16)',
              }}
            >
              <SmartImage
                src={product.images[activeImageIdx]}
                alt={`${product.name} image ${activeImageIdx + 1}`}
                pendingNote={product.imagePendingNote}
                eager
                style={{ objectFit: 'contain' }}
              />
              {product.images.length > 0 && (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Open fullscreen image zoom"
                  className="intro-glass-pill focus-ring"
                  style={{
                    position: 'absolute',
                    bottom: '0.75rem',
                    right: '0.75rem',
                    padding: '0.45rem 0.7rem',
                    fontSize: '0.74rem',
                  }}
                >
                  <Maximize2 size={14} />
                  <span>Zoom</span>
                </button>
              )}
            </div>

            {product.images.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  overflowX: 'auto',
                  marginTop: '0.75rem',
                  paddingBottom: '0.35rem',
                }}
              >
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Thumbnail ${idx + 1}`}
                    aria-pressed={activeImageIdx === idx}
                    className="focus-ring"
                    style={{
                      flex: '0 0 68px',
                      height: '68px',
                      padding: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer',
                      border:
                        activeImageIdx === idx
                          ? `2px solid ${BRAND_COLORS.orange}`
                          : '1px solid rgba(217, 221, 225, 0.2)',
                    }}
                  >
                    <SmartImage src={img} alt={`${product.name} thumb ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2-9. Product Info & Purchase Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Badges */}
            {product.badges.length > 0 && (
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      padding: '0.26rem 0.58rem',
                      borderRadius: '4px',
                      backgroundColor:
                        badge === 'TRENDING' || badge === 'PACK OF 5 ONLY'
                          ? BRAND_COLORS.red
                          : 'rgba(255, 159, 28, 0.16)',
                      color:
                        badge === 'TRENDING' || badge === 'PACK OF 5 ONLY'
                          ? BRAND_COLORS.white
                          : BRAND_COLORS.orange,
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {/* 2. Product Name */}
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.55rem, 3.2vw, 2.25rem)' }}>
              {product.name}
            </h2>

            {/* 3 & 4. Price + Availability */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(217, 221, 225, 0.12)',
              }}
            >
              <div>
                {inv.mrp !== null ? (
                  <div className="font-display" style={{ fontSize: '1.85rem', color: BRAND_COLORS.orange }}>
                    {formatInr(inv.mrp)}{' '}
                    <span style={{ fontSize: '0.78rem', color: BRAND_COLORS.smoke }}>MRP</span>
                  </div>
                ) : (
                  <div className="font-display" style={{ fontSize: '1.25rem', color: BRAND_COLORS.orange }}>
                    ENQUIRE FOR PRICE
                  </div>
                )}
              </div>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  padding: '0.35rem 0.7rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 159, 28, 0.12)',
                  color: BRAND_COLORS.white,
                }}
              >
                {availabilityLabel}
              </span>
            </div>

            {product.packOnly && (
              <div
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '8px',
                  background: 'rgba(215, 20, 26, 0.14)',
                  border: '1px solid rgba(215, 20, 26, 0.45)',
                  fontSize: '0.86rem',
                  color: BRAND_COLORS.white,
                }}
              >
                <strong>Complete Pack of {product.packSize} Only:</strong> Individual cars from this set cannot be ordered separately. Quantity applies to full sealed packs.
              </div>
            )}

            {/* Colour Options + Quantity */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.74rem', color: BRAND_COLORS.smoke, marginBottom: '0.35rem' }}>
                  Colour / Edition
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {product.colors.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setSelectedColor(col)}
                      className="focus-ring"
                      style={{
                        padding: '0.42rem 0.72rem',
                        borderRadius: '6px',
                        border:
                          selectedColor === col
                            ? `1.5px solid ${BRAND_COLORS.orange}`
                            : '1px solid rgba(217, 221, 225, 0.2)',
                        background:
                          selectedColor === col ? 'rgba(255, 159, 28, 0.14)' : 'rgba(255,255,255,0.03)',
                        color: BRAND_COLORS.white,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                      }}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.74rem', color: BRAND_COLORS.smoke, marginBottom: '0.35rem' }}>
                  {product.packOnly ? 'Pack Quantity' : 'Quantity'}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid rgba(217, 221, 225, 0.22)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="focus-ring"
                    style={{ padding: '0.5rem 0.7rem', background: 'transparent', border: 'none', color: BRAND_COLORS.white, cursor: 'pointer' }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ padding: '0 0.85rem', fontWeight: 700 }}>{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="focus-ring"
                    style={{ padding: '0.5rem 0.7rem', background: 'transparent', border: 'none', color: BRAND_COLORS.white, cursor: 'pointer' }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* 5. Primary BUY NOW + ADD TO BAG + Dream Garage */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={() => onBuyNow(product, quantity, selectedColor)}
                className="btn-primary-racing focus-ring"
                style={{ flex: '1 1 200px' }}
              >
                <MessageCircle size={17} />
                <span>{inv.mrp !== null ? 'Buy Now on WhatsApp' : 'Enquire for Price'}</span>
              </button>

              <button
                type="button"
                onClick={() => onAddToBag(product, quantity, selectedColor)}
                className="btn-secondary-asphalt focus-ring"
              >
                <ShoppingBag size={16} />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleGarage(product)}
                aria-pressed={inGarage}
                className="btn-secondary-asphalt focus-ring"
                style={{ borderColor: inGarage ? BRAND_COLORS.red : undefined }}
              >
                <Heart size={16} fill={inGarage ? BRAND_COLORS.red : 'none'} color={inGarage ? BRAND_COLORS.red : BRAND_COLORS.white} />
                <span>{inGarage ? 'In Dream Garage' : 'Dream Garage'}</span>
              </button>
            </div>

            {/* 6. Key Product Highlights */}
            <div>
              <h3 style={{ margin: '0.5rem 0', fontSize: '0.88rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: BRAND_COLORS.orange }}>
                Key Highlights
              </h3>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: '0.38rem' }}>
                {product.highlights.map((hl) => (
                  <li key={hl} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', color: BRAND_COLORS.smoke }}>
                    <Check size={14} color={BRAND_COLORS.orange} style={{ flexShrink: 0 }} />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. Specifications */}
            <div>
              <h3 style={{ margin: '0.5rem 0', fontSize: '0.88rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: BRAND_COLORS.orange }}>
                Specifications
              </h3>
              <div style={{ border: '1px solid rgba(217, 221, 225, 0.14)', borderRadius: '8px', overflow: 'hidden' }}>
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '0.5rem 0.8rem',
                      borderBottom: '1px solid rgba(217, 221, 225, 0.08)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span style={{ color: BRAND_COLORS.smoke }}>{spec.label}</span>
                    <span style={{ fontWeight: 700, color: BRAND_COLORS.white, textAlign: 'right' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Package Contents */}
            <div>
              <h3 style={{ margin: '0.4rem 0', fontSize: '0.88rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: BRAND_COLORS.orange }}>
                Package Contents
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: BRAND_COLORS.smoke }}>
                {product.packageContents.join(' · ')}
              </p>
            </div>

            {/* 9. Description */}
            <div>
              <h3 style={{ margin: '0.4rem 0', fontSize: '0.88rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: BRAND_COLORS.orange }}>
                About This Model
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55, color: BRAND_COLORS.smoke }}>
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* 10 & 11. Related Cars + WhatsApp Support */}
        <div
          style={{
            padding: '1.25rem clamp(1.1rem, 3vw, 2rem) 1.75rem',
            borderTop: '1px solid rgba(217, 221, 225, 0.12)',
            backgroundColor: '#11151B',
          }}
        >
          {related.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 className="font-display" style={{ margin: '0 0 0.85rem', fontSize: '1.15rem' }}>
                More Cars in This Collection
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '0.85rem',
                }}
              >
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectProduct(rel)}
                    className="focus-ring"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.7rem',
                      padding: '0.6rem',
                      borderRadius: '8px',
                      background: '#1B2028',
                      border: '1px solid rgba(217, 221, 225, 0.14)',
                      color: BRAND_COLORS.white,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={rel.images[0] || BUSINESS_INFO.logoUrl}
                      alt={rel.name}
                      style={{ width: '56px', height: '56px', borderRadius: '6px', objectFit: 'contain', backgroundColor: '#FFF' }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{rel.name}</div>
                      <div style={{ fontSize: '0.72rem', color: BRAND_COLORS.orange }}>{rel.id}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ fontSize: '0.88rem', color: BRAND_COLORS.smoke }}>
              Need help before ordering? Chat directly with {BUSINESS_INFO.brandName} ({BUSINESS_INFO.whatsappDisplay}).
            </span>
            <a
              href={buildWhatsAppUrl(`Hello ${BUSINESS_INFO.brandName}! I have a question about ${product.name} (${product.id}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-asphalt focus-ring"
            >
              <MessageCircle size={15} color={BRAND_COLORS.orange} />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {zoomOpen && product.images[activeImageIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen product photo"
          onClick={() => setZoomOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            backgroundColor: 'rgba(0, 0, 0, 0.94)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            cursor: 'zoom-out',
          }}
        >
          <img
            src={product.images[activeImageIdx]}
            alt={product.name}
            style={{ maxWidth: '94vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: '8px' }}
          />
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="intro-glass-pill focus-ring"
            style={{ position: 'absolute', top: '1rem', right: '1rem' }}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
