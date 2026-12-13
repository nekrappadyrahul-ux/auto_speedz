import { useEffect, useState } from 'react';
import { Bell, Clock, Eye, Lock, MessageCircle } from 'lucide-react';
import {
  COMING_SOON_DROPS,
  LIMITED_STOCK_PRODUCT_IDS,
  PROMOTIONS_CONFIG,
} from '../../config/inventory';
import { BRAND_COLORS } from '../../config/media';
import {
  CATALOG_PRODUCTS,
  formatInr,
  getProductInventory,
  type ProductItem,
} from '../../data/catalog';
import { SmartImage } from '../common/SmartImage';

interface LimitedAndComingSoonProps {
  notifiedIds: string[];
  onOpenProduct: (product: ProductItem) => void;
  onReserveOrNotify: (kind: 'reserve' | 'notify', name: string, id: string) => void;
}

function formatCountdown(targetIso: string, nowMs: number): string | null {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) return null;
  const diff = targetMs - nowMs;
  if (diff <= 0) return 'Launching Now';
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${days}d : ${String(hours).padStart(2, '0')}h : ${String(mins).padStart(2, '0')}m : ${String(secs).padStart(2, '0')}s`;
}

export function LimitedAndComingSoon({
  notifiedIds,
  onOpenProduct,
  onReserveOrNotify,
}: LimitedAndComingSoonProps) {
  const [peekedIds, setPeekedIds] = useState<string[]>([]);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const hasLiveTimers = COMING_SOON_DROPS.some((d) => Boolean(d.launchDateIso));

  useEffect(() => {
    if (!hasLiveTimers) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [hasLiveTimers]);

  const limitedProducts = LIMITED_STOCK_PRODUCT_IDS.map((id) =>
    CATALOG_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is ProductItem => Boolean(p));

  const togglePeek = (dropId: string) => {
    setPeekedIds((prev) =>
      prev.includes(dropId) ? prev.filter((id) => id !== dropId) : [...prev, dropId]
    );
  };

  const activePromos = PROMOTIONS_CONFIG.filter((p) => p.active);

  return (
    <section
      id="limited-and-coming-soon"
      aria-label="Availability Spotlight and Upcoming Drops"
      style={{
        background: 'linear-gradient(180deg, #13171D 0%, #171B21 100%)',
        borderBottom: '1px solid rgba(217, 221, 225, 0.1)',
      }}
    >
      <div className="section-shell">
        {/* Active Verified Promotions Banner */}
        {activePromos.length > 0 && (
          <div style={{ marginBottom: '2.5rem', display: 'grid', gap: '0.85rem' }}>
            {activePromos.map((promo) => {
              const linked = promo.productId
                ? CATALOG_PRODUCTS.find((p) => p.id === promo.productId)
                : undefined;
              return (
                <div
                  key={promo.id}
                  style={{
                    padding: '1.15rem 1.35rem',
                    borderRadius: '12px',
                    background:
                      'linear-gradient(90deg, rgba(215, 20, 26, 0.18), rgba(255, 159, 28, 0.08))',
                    border: '1px solid rgba(255, 159, 28, 0.35)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.14em',
                        color: BRAND_COLORS.orange,
                      }}
                    >
                      {promo.badgeText}
                    </span>
                    <h3 style={{ margin: '0.2rem 0 0.25rem', fontSize: '1.1rem' }}>{promo.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: BRAND_COLORS.smoke }}>
                      {promo.subtitle}
                    </p>
                  </div>
                  {linked && (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(linked)}
                      className="btn-secondary-asphalt focus-ring"
                    >
                      View Release
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Limited Stock / Availability Spotlight */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              color: BRAND_COLORS.orange,
              textTransform: 'uppercase',
            }}
          >
            LIVE INVENTORY &amp; AVAILABILITY
          </span>
          <h2
            className="font-display"
            style={{ margin: '0.25rem 0 0.5rem', fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)' }}
          >
            AVAILABILITY <span style={{ color: BRAND_COLORS.red }}>SPOTLIGHT</span>
          </h2>
          <p style={{ margin: '0 0 1.5rem', color: BRAND_COLORS.smoke, maxWidth: '680px', fontSize: '0.94rem' }}>
            Stock levels are controlled directly from the single central inventory config — no simulated timers or fake scarcity.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
              gap: '1.15rem',
            }}
          >
            {limitedProducts.map((product) => {
              const inv = getProductInventory(product.id);
              const isSoldOut = inv.stock === 0 || inv.availability === 'out_of_stock';
              const hasNumericStock = typeof inv.stock === 'number' && inv.stock > 0;
              const pct = hasNumericStock
                ? Math.min(100, Math.max(8, Math.round(((inv.stock ?? 0) / inv.maxDisplayStock) * 100)))
                : 0;
              const isNotified = notifiedIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  style={{
                    borderRadius: '12px',
                    background: '#1B2028',
                    border: '1px solid rgba(217, 221, 225, 0.14)',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                    <div
                      style={{
                        width: '78px',
                        height: '78px',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        backgroundColor: '#FFFFFF',
                        flexShrink: 0,
                      }}
                    >
                      <SmartImage src={product.images[0]} alt={product.name} style={{ objectFit: 'contain' }} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.7rem', color: BRAND_COLORS.orange, fontWeight: 700 }}>
                        {product.id} · {product.categoryLabel}
                      </div>
                      <h3 style={{ margin: '0.15rem 0', fontSize: '0.98rem', lineHeight: 1.25 }}>
                        {product.name}
                      </h3>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                        {inv.mrp !== null ? formatInr(inv.mrp) : 'Enquire for Price'}
                      </div>
                    </div>
                  </div>

                  {/* Stock Bar (only when real numeric stock is configured) */}
                  {hasNumericStock && (
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          marginBottom: '0.35rem',
                          color: BRAND_COLORS.orange,
                        }}
                      >
                        <span>Only {inv.stock} left</span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(217, 221, 225, 0.14)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: `linear-gradient(90deg, ${BRAND_COLORS.red}, ${BRAND_COLORS.orange})`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {isSoldOut && (
                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: BRAND_COLORS.red,
                        textTransform: 'uppercase',
                      }}
                    >
                      Sold Out — Notify Me for Next Restock
                    </div>
                  )}

                  {!hasNumericStock && !isSoldOut && (
                    <div style={{ fontSize: '0.82rem', color: BRAND_COLORS.smoke }}>
                      Status: <strong style={{ color: BRAND_COLORS.white }}>Enquire for Availability</strong>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                    {isSoldOut ? (
                      <button
                        type="button"
                        onClick={() => onReserveOrNotify('notify', product.name, product.id)}
                        className="btn-secondary-asphalt focus-ring"
                        style={{ flex: 1, fontSize: '0.8rem' }}
                      >
                        <Bell size={14} color={BRAND_COLORS.orange} />
                        <span>{isNotified ? 'Notified on WhatsApp' : 'Notify Me'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onReserveOrNotify('reserve', product.name, product.id)}
                        className="btn-primary-racing focus-ring"
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.65rem 0.85rem' }}
                      >
                        <MessageCircle size={14} />
                        <span>{hasNumericStock ? 'Reserve Now' : 'Enquire Availability'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="btn-secondary-asphalt focus-ring"
                      style={{ padding: '0.65rem 0.8rem', fontSize: '0.8rem' }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Coming Soon — Silk Cover Tap-to-Peek */}
        <div>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              color: BRAND_COLORS.red,
              textTransform: 'uppercase',
            }}
          >
            UPCOMING SHOWROOM RELEASES
          </span>
          <h2
            className="font-display"
            style={{ margin: '0.25rem 0 0.5rem', fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)' }}
          >
            COMING <span style={{ color: BRAND_COLORS.orange }}>SOON</span>
          </h2>
          <p style={{ margin: '0 0 1.5rem', color: BRAND_COLORS.smoke, fontSize: '0.94rem' }}>
            Tap any silk-draped preview to peek underneath and register a WhatsApp Notify Me alert.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.25rem',
            }}
          >
            {COMING_SOON_DROPS.map((drop) => {
              const peeked = peekedIds.includes(drop.id);
              const countdown = drop.launchDateIso ? formatCountdown(drop.launchDateIso, nowMs) : null;
              const isNotified = notifiedIds.includes(drop.id);

              return (
                <div
                  key={drop.id}
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: '#1B2028',
                    border: '1px solid rgba(217, 221, 225, 0.16)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Silk Cover Preview Box */}
                  <button
                    type="button"
                    onClick={() => togglePeek(drop.id)}
                    aria-expanded={peeked}
                    aria-label={`${peeked ? 'Cover' : 'Tap to peek under silk cover for'} ${drop.name}`}
                    className="focus-ring"
                    style={{
                      position: 'relative',
                      aspectRatio: '16 / 9',
                      width: '100%',
                      padding: 0,
                      border: 'none',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      backgroundColor: '#0E1116',
                    }}
                  >
                    {drop.teaserImage && (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          filter: peeked ? 'blur(0px) brightness(0.95)' : 'blur(14px) brightness(0.25)',
                          transform: peeked ? 'scale(1)' : 'scale(1.08)',
                          transition: 'filter 420ms ease, transform 420ms ease',
                        }}
                      >
                        <SmartImage src={drop.teaserImage} alt={drop.name} />
                      </div>
                    )}

                    {/* Silk drape overlay */}
                    <div
                      className="silk-cover"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: peeked ? 0.12 : 0.9,
                        transition: 'opacity 420ms ease',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.55rem',
                        color: BRAND_COLORS.white,
                      }}
                    >
                      {!peeked && (
                        <>
                          <Lock size={24} color={BRAND_COLORS.orange} />
                          <span
                            className="font-display"
                            style={{ fontSize: '1.05rem', letterSpacing: '0.12em' }}
                          >
                            TAP TO PEEK
                          </span>
                        </>
                      )}
                    </div>

                    {peeked && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '0.65rem',
                          right: '0.65rem',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '999px',
                          background: 'rgba(13, 16, 20, 0.86)',
                          color: BRAND_COLORS.orange,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Eye size={13} />
                        <span>Peeking — Tap to Re-Cover</span>
                      </span>
                    )}
                  </button>

                  <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', color: BRAND_COLORS.orange }}>
                      {drop.categoryLabel} · {drop.scaleLabel}
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{drop.name}</h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: BRAND_COLORS.smoke }}>
                      {drop.teaserNote}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginTop: '0.35rem',
                        paddingTop: '0.75rem',
                        borderTop: '1px solid rgba(217, 221, 225, 0.12)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem' }}>
                        <Clock size={15} color={BRAND_COLORS.orange} />
                        <span style={{ fontWeight: 700 }}>
                          {countdown ? countdown : 'Launch Date TBA'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onReserveOrNotify('notify', drop.name, drop.id)}
                        className="btn-secondary-asphalt focus-ring"
                        style={{ padding: '0.55rem 0.9rem', fontSize: '0.8rem' }}
                      >
                        <Bell size={14} color={BRAND_COLORS.orange} />
                        <span>{isNotified ? 'Alert Registered' : 'Notify Me'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
