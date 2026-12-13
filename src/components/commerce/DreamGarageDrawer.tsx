import { Heart, MessageCircle, Share2, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_COLORS } from '../../config/media';
import { CATALOG_PRODUCTS, formatInr, getProductInventory } from '../../data/catalog';
import type { GarageSavedItem } from '../../utils/whatsapp';
import { SmartImage } from '../common/SmartImage';

interface DreamGarageDrawerProps {
  open: boolean;
  items: GarageSavedItem[];
  onClose: () => void;
  onUpdateColor: (productId: string, color: string) => void;
  onRemoveItem: (productId: string) => void;
  onSendGarageEnquiry: () => void;
}

export function DreamGarageDrawer({
  open,
  items,
  onClose,
  onUpdateColor,
  onRemoveItem,
  onSendGarageEnquiry,
}: DreamGarageDrawerProps) {
  const [sharedMsg, setSharedMsg] = useState('');

  if (!open) return null;

  const resolved = items
    .map((saved) => {
      const product = CATALOG_PRODUCTS.find((p) => p.id === saved.productId);
      if (!product) return null;
      return { saved, product, inv: getProductInventory(product.id) };
    })
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const handleShareGarage = async () => {
    const ids = resolved.map((r) => r.product.id).join(',');
    const url = `${window.location.origin}${window.location.pathname}?garage=${encodeURIComponent(ids)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'My AUTO SPEEDZ Dream Garage', url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setSharedMsg('Garage link copied!');
      window.setTimeout(() => setSharedMsg(''), 2000);
    } catch {
      setSharedMsg('Ready to share via WhatsApp');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="My Dream Garage"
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
          width: 'min(460px, 100%)',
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
            <Heart size={18} color={BRAND_COLORS.red} fill={BRAND_COLORS.red} />
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.2rem' }}>
              MY DREAM GARAGE ({resolved.length})
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close Dream Garage" className="intro-glass-pill focus-ring">
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1.1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {resolved.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: BRAND_COLORS.smoke }}>
              <Heart size={36} color={BRAND_COLORS.red} style={{ marginBottom: '0.75rem' }} />
              <p style={{ margin: 0, fontWeight: 600 }}>Your Dream Garage has no saved cars yet.</p>
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.86rem' }}>
                Tap the heart icon on any car to curate your personal miniature collection — saved locally with no account needed.
              </p>
            </div>
          ) : (
            resolved.map(({ saved, product, inv }) => (
              <div
                key={product.id}
                style={{
                  display: 'flex',
                  gap: '0.8rem',
                  padding: '0.85rem',
                  borderRadius: '10px',
                  background: '#1B2028',
                  border: '1px solid rgba(217, 221, 225, 0.12)',
                }}
              >
                <div style={{ width: '76px', height: '76px', borderRadius: '8px', overflow: 'hidden', background: '#FFF', flexShrink: 0 }}>
                  <SmartImage src={product.images[0]} alt={product.name} style={{ objectFit: 'contain' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', color: BRAND_COLORS.orange, fontWeight: 700 }}>
                      {product.id} · {product.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Remove ${product.name} from Dream Garage`}
                      style={{ background: 'none', border: 'none', color: BRAND_COLORS.red, cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', margin: '0.15rem 0' }}>{product.name}</div>
                  <div style={{ fontSize: '0.82rem', color: BRAND_COLORS.smoke, marginBottom: '0.45rem' }}>
                    {inv.mrp !== null ? `${formatInr(inv.mrp)} MRP` : 'Enquire for Price'}
                  </div>

                  {product.colors.length > 1 ? (
                    <select
                      aria-label={`Colour for ${product.name}`}
                      value={saved.selectedColor}
                      onChange={(e) => onUpdateColor(product.id, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.35rem 0.5rem',
                        borderRadius: '6px',
                        background: '#11151B',
                        border: '1px solid rgba(217,221,225,0.2)',
                        color: '#FFF',
                        fontSize: '0.78rem',
                      }}
                    >
                      {product.colors.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div style={{ fontSize: '0.76rem', color: BRAND_COLORS.smoke }}>{saved.selectedColor}</div>
                  )}
                </div>
              </div>
            ))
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
              gap: '0.65rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                type="button"
                onClick={onSendGarageEnquiry}
                className="btn-primary-racing focus-ring"
                style={{ flex: 1 }}
              >
                <MessageCircle size={16} />
                <span>Enquire Full Garage</span>
              </button>
              <button
                type="button"
                onClick={handleShareGarage}
                className="btn-secondary-asphalt focus-ring"
              >
                <Share2 size={15} />
                <span>{sharedMsg || 'Share'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
