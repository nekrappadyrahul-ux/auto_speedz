import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { BRAND_COLORS } from '../../config/media';
import { CATALOG_PRODUCTS, formatInr, getProductInventory } from '../../data/catalog';
import type { BagLineItem } from '../../utils/whatsapp';
import { SmartImage } from '../common/SmartImage';

interface ShoppingBagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, color: string, delta: number) => void;
  onRemoveItem: (productId: string, color: string) => void;
  onClearBag: () => void;
  onProceedToEnquiry: () => void;
}

export function ShoppingBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onProceedToEnquiry,
}: ShoppingBagDrawerProps) {
  if (!open) return null;

  const resolved = items
    .map((line) => {
      const product = CATALOG_PRODUCTS.find((p) => p.id === line.productId);
      if (!product) return null;
      return { line, product, inv: getProductInventory(product.id) };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const knownItems = resolved.filter((e) => e.inv.mrp !== null);
  const enquiryItems = resolved.filter((e) => e.inv.mrp === null);
  const knownSubtotal = knownItems.reduce(
    (sum, e) => sum + (e.inv.mrp ?? 0) * e.line.quantity,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 85,
        backgroundColor: 'rgba(9, 11, 14, 0.78)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          width: 'min(440px, 100%)',
          height: '100%',
          backgroundColor: '#141820',
          borderLeft: '1px solid rgba(217, 221, 225, 0.16)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.1rem 1.25rem',
            borderBottom: '1px solid rgba(217, 221, 225, 0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <ShoppingBag size={18} color={BRAND_COLORS.orange} />
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.2rem' }}>
              SHOPPING BAG ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close shopping bag" className="intro-glass-pill focus-ring">
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1.1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {resolved.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: BRAND_COLORS.smoke }}>
              <ShoppingBag size={36} color={BRAND_COLORS.orange} style={{ marginBottom: '0.75rem' }} />
              <p style={{ margin: 0, fontWeight: 600 }}>Your shopping bag is empty.</p>
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.86rem' }}>
                Explore the Garage and add cars to send one organised WhatsApp enquiry.
              </p>
            </div>
          ) : (
            <>
              {resolved.map(({ line, product, inv }) => (
                <div
                  key={`${line.productId}::${line.selectedColor}`}
                  style={{
                    display: 'flex',
                    gap: '0.8rem',
                    padding: '0.8rem',
                    borderRadius: '10px',
                    background: '#1B2028',
                    border: '1px solid rgba(217, 221, 225, 0.12)',
                  }}
                >
                  <div style={{ width: '74px', height: '74px', borderRadius: '8px', overflow: 'hidden', background: '#FFF', flexShrink: 0 }}>
                    <SmartImage src={product.images[0]} alt={product.name} style={{ objectFit: 'contain' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.7rem', color: BRAND_COLORS.orange, fontWeight: 700 }}>
                      {product.id} {product.packOnly ? '· COMPLETE PACK OF 5 ONLY' : ''}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{product.name}</div>
                    <div style={{ fontSize: '0.76rem', color: BRAND_COLORS.smoke, margin: '0.15rem 0 0.45rem' }}>
                      {line.selectedColor}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 700, color: BRAND_COLORS.white, fontSize: '0.88rem' }}>
                        {inv.mrp !== null ? formatInr(inv.mrp * line.quantity) : 'Enquire for Price'}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => onUpdateQty(line.productId, line.selectedColor, -1)}
                          style={{ padding: '0.28rem', background: '#11151B', border: '1px solid rgba(217,221,225,0.2)', borderRadius: '5px', color: '#FFF', cursor: 'pointer' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ minWidth: '20px', textAlign: 'center', fontSize: '0.84rem', fontWeight: 700 }}>
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => onUpdateQty(line.productId, line.selectedColor, 1)}
                          style={{ padding: '0.28rem', background: '#11151B', border: '1px solid rgba(217,221,225,0.2)', borderRadius: '5px', color: '#FFF', cursor: 'pointer' }}
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${product.name}`}
                          onClick={() => onRemoveItem(line.productId, line.selectedColor)}
                          style={{ padding: '0.28rem', background: 'transparent', border: 'none', color: BRAND_COLORS.red, cursor: 'pointer' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {resolved.length > 0 && (
          <div
            style={{
              padding: '1rem 1.25rem 1.25rem',
              borderTop: '1px solid rgba(217, 221, 225, 0.14)',
              backgroundColor: '#10141A',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {knownItems.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                <span style={{ color: BRAND_COLORS.smoke }}>Known-Price Subtotal</span>
                <strong style={{ color: BRAND_COLORS.orange }}>{formatInr(knownSubtotal)}</strong>
              </div>
            )}
            {enquiryItems.length > 0 && (
              <div style={{ fontSize: '0.8rem', color: BRAND_COLORS.smoke }}>
                + {enquiryItems.length} enquiry-only {enquiryItems.length === 1 ? 'item' : 'items'} (price confirmed on WhatsApp)
              </div>
            )}
            <div style={{ fontSize: '0.76rem', color: BRAND_COLORS.smoke }}>
              Orders &amp; payment are confirmed directly with {BUSINESS_INFO.brandName} after enquiry.
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button type="button" onClick={onProceedToEnquiry} className="btn-primary-racing focus-ring" style={{ flex: 1 }}>
                <MessageCircle size={16} />
                <span>Review WhatsApp Enquiry</span>
              </button>
              <button
                type="button"
                onClick={onClearBag}
                aria-label="Clear shopping bag"
                className="btn-secondary-asphalt focus-ring"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
