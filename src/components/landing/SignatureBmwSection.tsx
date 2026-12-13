import { useState } from 'react';
import { Check, Cpu, Gauge, Shield, ShoppingBag, MessageCircle, Zap } from 'lucide-react';
import { BRAND_COLORS } from '../../config/media';
import { CATALOG_PRODUCTS, formatInr, getProductInventory, type ProductItem } from '../../data/catalog';
import { SmartImage } from '../common/SmartImage';

interface SignatureBmwSectionProps {
  onOpenProduct: (product: ProductItem) => void;
  onBuyNow: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
}

const CALLOUT_SPECS = [
  { icon: Zap, title: 'Full 4WD System', detail: 'Balanced all-wheel-drive drift power' },
  { icon: Cpu, title: 'Gyro Stabilization', detail: 'ESP intervention for controlled slides' },
  { icon: Shield, title: 'Alloy Body Shell', detail: 'Durable alloy build + rear wing' },
  { icon: Gauge, title: 'Up to 18 km/h', detail: '615 hollow-cup 51,000 RPM motor' },
] as const;

export function SignatureBmwSection({
  onOpenProduct,
  onBuyNow,
  onAddToBag,
}: SignatureBmwSectionProps) {
  const bmw = CATALOG_PRODUCTS[0];
  const inv = getProductInventory(bmw.id);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="signature-m4"
      aria-label="Signature Featured Product — 88RC BMW M4 RC Drift Car"
      style={{
        background: 'linear-gradient(180deg, #090B0E 0%, #13171D 100%)',
        borderBottom: '1px solid rgba(217, 221, 225, 0.1)',
      }}
    >
      <div className="section-shell">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.25rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
              {bmw.badges.map((badge) => (
                <span
                  key={badge}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '4px',
                    backgroundColor: badge === 'TRENDING' ? BRAND_COLORS.red : 'rgba(255, 159, 28, 0.16)',
                    color: badge === 'TRENDING' ? BRAND_COLORS.white : BRAND_COLORS.orange,
                    border: badge === 'TRENDING' ? 'none' : '1px solid rgba(255, 159, 28, 0.45)',
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
            <h2
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(1.9rem, 4.2vw, 3.1rem)',
                lineHeight: 1.02,
              }}
            >
              {bmw.name}
            </h2>
          </div>

          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', color: BRAND_COLORS.smoke }}>
              VERIFIED MRP · PRODUCT ID {bmw.id}
            </div>
            <div
              className="font-display"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', color: BRAND_COLORS.orange }}
            >
              {inv.mrp !== null ? formatInr(inv.mrp) : 'Enquire for Price'}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(1.5rem, 4vw, 3rem)',
            alignItems: 'center',
          }}
        >
          {/* Left: Ordered M4 Product Gallery */}
          <div>
            <div
              className="logo-sweep-wrapper"
              style={{
                aspectRatio: '4 / 3',
                borderRadius: '14px',
                border: '1px solid rgba(217, 221, 225, 0.16)',
                backgroundColor: '#0E1116',
                overflow: 'hidden',
              }}
            >
              <SmartImage
                src={bmw.images[activeIdx]}
                alt={`${bmw.name} view ${activeIdx + 1}`}
                style={{ objectFit: 'contain', backgroundColor: '#FFFFFF' }}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
                gap: '0.5rem',
                marginTop: '0.75rem',
              }}
            >
              {bmw.images.slice(0, 6).map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`View BMW M4 image ${idx + 1}`}
                  aria-pressed={activeIdx === idx}
                  className="focus-ring"
                  style={{
                    aspectRatio: '1 / 1',
                    padding: 0,
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    backgroundColor: '#FFFFFF',
                    border:
                      activeIdx === idx
                        ? `2px solid ${BRAND_COLORS.orange}`
                        : '1px solid rgba(217, 221, 225, 0.18)',
                  }}
                >
                  <SmartImage src={img} alt={`${bmw.name} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Specs + Package Contents + CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6, color: BRAND_COLORS.smoke }}>
              {bmw.description}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: '0.75rem',
              }}
            >
              {CALLOUT_SPECS.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.title}
                    style={{
                      padding: '0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(217, 221, 225, 0.12)',
                    }}
                  >
                    <Icon size={18} color={BRAND_COLORS.orange} style={{ marginBottom: '0.35rem' }} />
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: BRAND_COLORS.white }}>
                      {spec.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: BRAND_COLORS.smoke }}>{spec.detail}</div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '10px',
                background: 'rgba(23, 27, 33, 0.9)',
                borderLeft: `3px solid ${BRAND_COLORS.red}`,
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: BRAND_COLORS.orange,
                  marginBottom: '0.5rem',
                }}
              >
                Verified Package Contents
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.35rem 0.75rem',
                }}
              >
                {bmw.packageContents.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.88rem',
                      color: BRAND_COLORS.smoke,
                    }}
                  >
                    <Check size={14} color={BRAND_COLORS.orange} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button type="button" onClick={() => onBuyNow(bmw)} className="btn-primary-racing focus-ring">
                <MessageCircle size={17} />
                <span>Buy Now on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => onAddToBag(bmw)}
                className="btn-secondary-asphalt focus-ring"
              >
                <ShoppingBag size={16} />
                <span>Add to Bag</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct(bmw)}
                className="btn-secondary-asphalt focus-ring"
              >
                <span>Full Specs &amp; Gallery</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
