import { useState } from 'react';
import { ExternalLink, MessageCircle, Minus, Plus, ShieldAlert, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../config/business';
import { BRAND_COLORS } from '../../config/media';
import { formatInr, getProductInventory, type ProductItem } from '../../data/catalog';
import {
  buildMultiItemEnquiry,
  buildNotifyOrReserveEnquiry,
  buildSingleProductEnquiry,
} from '../../utils/whatsapp';
import { SmartImage } from '../common/SmartImage';

export type EnquiryPayload =
  | {
      mode: 'single';
      product: ProductItem;
      quantity: number;
      selectedColor: string;
    }
  | {
      mode: 'multi';
      title: string;
      heading: string;
      items: Array<{ product: ProductItem; quantity: number; selectedColor: string }>;
    }
  | {
      mode: 'reserve-or-notify';
      kind: 'reserve' | 'notify';
      name: string;
      id: string;
    };

interface WhatsAppEnquiryModalProps {
  payload: EnquiryPayload | null;
  onClose: () => void;
}

export function WhatsAppEnquiryModal({ payload, onClose }: WhatsAppEnquiryModalProps) {
  const [singleQty, setSingleQty] = useState(payload?.mode === 'single' ? payload.quantity : 1);
  const [customerNote, setCustomerNote] = useState('');

  if (!payload) return null;

  const message =
    payload.mode === 'single'
      ? buildSingleProductEnquiry(payload.product, singleQty, payload.selectedColor, customerNote)
      : payload.mode === 'multi'
        ? buildMultiItemEnquiry(payload.heading, payload.items, customerNote)
        : buildNotifyOrReserveEnquiry(payload.kind, payload.name, payload.id);

  const whatsappHref = buildWhatsAppUrl(message);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Enquiry Confirmation Preview"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 92,
        backgroundColor: 'rgba(9, 11, 14, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        style={{
          width: 'min(600px, 100%)',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '14px',
          backgroundColor: '#161A21',
          border: '1px solid rgba(255, 159, 28, 0.38)',
          padding: 'clamp(1.1rem, 3vw, 1.65rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <MessageCircle size={20} color={BRAND_COLORS.orange} />
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.25rem' }}>
              WHATSAPP ENQUIRY PREVIEW
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close enquiry preview" className="intro-glass-pill focus-ring">
            <X size={16} />
          </button>
        </div>

        {/* Visual Product Summary */}
        {payload.mode === 'single' && (
          <div
            style={{
              display: 'flex',
              gap: '0.9rem',
              alignItems: 'center',
              padding: '0.85rem',
              borderRadius: '10px',
              background: '#1B2028',
              border: '1px solid rgba(217, 221, 225, 0.14)',
            }}
          >
            <div style={{ width: '82px', height: '82px', borderRadius: '8px', overflow: 'hidden', background: '#FFF', flexShrink: 0 }}>
              <SmartImage src={payload.product.images[0]} alt={payload.product.name} style={{ objectFit: 'contain' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: BRAND_COLORS.orange }}>
                ID {payload.product.id}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{payload.product.name}</div>
              <div style={{ fontSize: '0.82rem', color: BRAND_COLORS.smoke }}>
                {payload.selectedColor} ·{' '}
                {(() => {
                  const inv = getProductInventory(payload.product.id);
                  return inv.mrp !== null ? `${formatInr(inv.mrp)} MRP` : 'Enquire for Price';
                })()}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.45rem' }}>
                <span style={{ fontSize: '0.78rem', color: BRAND_COLORS.smoke }}>Qty:</span>
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setSingleQty((q) => Math.max(1, q - 1))}
                  style={{ padding: '0.24rem', background: '#11151B', border: '1px solid rgba(217,221,225,0.2)', borderRadius: '4px', color: '#FFF', cursor: 'pointer' }}
                >
                  <Minus size={12} />
                </button>
                <strong style={{ minWidth: '20px', textAlign: 'center', fontSize: '0.88rem' }}>{singleQty}</strong>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setSingleQty((q) => Math.min(20, q + 1))}
                  style={{ padding: '0.24rem', background: '#11151B', border: '1px solid rgba(217,221,225,0.2)', borderRadius: '4px', color: '#FFF', cursor: 'pointer' }}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          </div>
        )}

        {payload.mode === 'multi' && (
          <div style={{ fontSize: '0.9rem', color: BRAND_COLORS.smoke }}>
            Preparing organised enquiry for <strong style={{ color: BRAND_COLORS.white }}>{payload.items.length}</strong> selected {payload.items.length === 1 ? 'product' : 'products'}.
          </div>
        )}

        {payload.mode !== 'reserve-or-notify' && (
          <div>
            <label
              htmlFor="wa-customer-note"
              style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: BRAND_COLORS.smoke, marginBottom: '0.35rem' }}
            >
              Optional Message for {BUSINESS_INFO.brandName}
            </label>
            <input
              id="wa-customer-note"
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="City, delivery question, or colour preference..."
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                background: '#11151B',
                border: '1px solid rgba(217, 221, 225, 0.2)',
                color: BRAND_COLORS.white,
                fontSize: '0.9rem',
              }}
            />
          </div>
        )}

        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: BRAND_COLORS.orange, marginBottom: '0.35rem', letterSpacing: '0.08em' }}>
            MESSAGE THAT WILL OPEN IN WHATSAPP ({BUSINESS_INFO.whatsappDisplay})
          </div>
          <pre
            style={{
              margin: 0,
              padding: '0.85rem',
              borderRadius: '8px',
              background: '#0E1116',
              border: '1px solid rgba(217, 221, 225, 0.14)',
              color: BRAND_COLORS.smoke,
              fontSize: '0.82rem',
              lineHeight: 1.48,
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
            }}
          >
            {message}
          </pre>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '0.55rem',
            alignItems: 'flex-start',
            padding: '0.7rem 0.85rem',
            borderRadius: '8px',
            background: 'rgba(255, 159, 28, 0.08)',
            border: '1px solid rgba(255, 159, 28, 0.26)',
            fontSize: '0.8rem',
            color: BRAND_COLORS.smoke,
          }}
        >
          <ShieldAlert size={16} color={BRAND_COLORS.orange} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            Opening WhatsApp sends your enquiry only. Order availability, payment, and delivery arrangements are confirmed directly by {BUSINESS_INFO.brandName}.
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-racing focus-ring"
            style={{ flex: 1 }}
          >
            <MessageCircle size={17} />
            <span>Open Official WhatsApp</span>
            <ExternalLink size={14} />
          </a>
          <button type="button" onClick={onClose} className="btn-secondary-asphalt focus-ring">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
