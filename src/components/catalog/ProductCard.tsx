import { Eye, GitCompare, Heart, MessageCircle, ShoppingBag } from 'lucide-react';
import { BRAND_COLORS } from '../../config/media';
import {
  formatInr,
  getAvailabilityLabel,
  getProductInventory,
  type ProductItem,
} from '../../data/catalog';
import { SmartImage } from '../common/SmartImage';

interface ProductCardProps {
  product: ProductItem;
  inGarage: boolean;
  inCompare: boolean;
  onOpenDetail: (product: ProductItem) => void;
  onBuyNow: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onToggleGarage: (product: ProductItem) => void;
  onToggleCompare: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  inGarage,
  inCompare,
  onOpenDetail,
  onBuyNow,
  onAddToBag,
  onToggleGarage,
  onToggleCompare,
}: ProductCardProps) {
  const inv = getProductInventory(product.id);
  const availabilityLabel = getAvailabilityLabel(inv.availability, inv.stock);
  const primaryActionLabel = inv.mrp !== null ? 'Buy Now' : 'Enquire';

  return (
    <article className="as-product-card" aria-label={product.name}>
      <div className="as-card-redline" aria-hidden="true" />

      {/* Product Image Area */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '4 / 3',
          backgroundColor: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`View details for ${product.name}`}
          className="focus-ring"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
          }}
        >
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            pendingNote={product.imagePendingNote}
            className="as-card-img"
            style={{ objectFit: 'contain' }}
          />
        </button>

        {/* Top Left Badges */}
        <div
          style={{
            position: 'absolute',
            top: '0.65rem',
            left: '0.65rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.35rem',
            maxWidth: '72%',
            pointerEvents: 'none',
          }}
        >
          {product.badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              style={{
                fontSize: '0.64rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                padding: '0.24rem 0.52rem',
                borderRadius: '4px',
                backgroundColor:
                  badge === 'TRENDING' || badge === 'PACK OF 5 ONLY'
                    ? BRAND_COLORS.red
                    : 'rgba(13, 16, 20, 0.88)',
                color:
                  badge === 'TRENDING' || badge === 'PACK OF 5 ONLY'
                    ? BRAND_COLORS.white
                    : BRAND_COLORS.orange,
                border: '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Top Right Quick Actions: Dream Garage + Compare */}
        <div
          style={{
            position: 'absolute',
            top: '0.65rem',
            right: '0.65rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
          }}
        >
          <button
            type="button"
            onClick={() => onToggleGarage(product)}
            aria-label={
              inGarage ? `Remove ${product.name} from Dream Garage` : `Save ${product.name} to Dream Garage`
            }
            aria-pressed={inGarage}
            title={inGarage ? 'Saved in Dream Garage' : 'Save to Dream Garage'}
            className="focus-ring"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border: '1px solid rgba(217, 221, 225, 0.25)',
              background: inGarage ? 'rgba(215, 20, 26, 0.9)' : 'rgba(13, 16, 20, 0.82)',
              color: BRAND_COLORS.white,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Heart size={15} fill={inGarage ? BRAND_COLORS.white : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(product)}
            aria-label={inCompare ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
            aria-pressed={inCompare}
            title={inCompare ? 'Selected for Compare' : 'Compare Specs'}
            className="focus-ring"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border: '1px solid rgba(217, 221, 225, 0.25)',
              background: inCompare ? 'rgba(255, 159, 28, 0.92)' : 'rgba(13, 16, 20, 0.82)',
              color: inCompare ? '#090B0E' : BRAND_COLORS.white,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <GitCompare size={15} />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          padding: '1rem 1.05rem 1.1rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: BRAND_COLORS.orange,
            }}
          >
            {product.productType} · {product.scale}
          </span>
          <span style={{ fontSize: '0.7rem', color: BRAND_COLORS.smoke }}>ID {product.id}</span>
        </div>

        <h3
          style={{
            margin: 0,
            fontSize: '1.08rem',
            lineHeight: 1.25,
            fontWeight: 700,
            color: BRAND_COLORS.white,
          }}
        >
          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="focus-ring"
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              textAlign: 'left',
              color: 'inherit',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            {product.name}
          </button>
        </h3>

        <p
          style={{
            margin: 0,
            fontSize: '0.86rem',
            lineHeight: 1.45,
            color: BRAND_COLORS.smoke,
            flex: 1,
          }}
        >
          {product.shortTagline}
        </p>

        {/* Price + Availability */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '0.5rem',
            paddingTop: '0.45rem',
            borderTop: '1px solid rgba(217, 221, 225, 0.1)',
          }}
        >
          <div className="font-display" style={{ fontSize: '1.22rem', color: BRAND_COLORS.white }}>
            {inv.mrp !== null ? (
              <>
                <span style={{ color: BRAND_COLORS.orange }}>{formatInr(inv.mrp)}</span>
                <span style={{ fontSize: '0.68rem', color: BRAND_COLORS.smoke, marginLeft: '0.35rem' }}>
                  MRP
                </span>
              </>
            ) : (
              <span style={{ fontSize: '0.92rem', color: BRAND_COLORS.orange }}>ENQUIRE FOR PRICE</span>
            )}
          </div>
          <span style={{ fontSize: '0.72rem', color: BRAND_COLORS.smoke }}>{availabilityLabel}</span>
        </div>

        {/* Clear 3-Button Action Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto auto',
            gap: '0.45rem',
            marginTop: '0.25rem',
          }}
        >
          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className="btn-primary-racing focus-ring"
            style={{ padding: '0.64rem 0.85rem', fontSize: '0.8rem' }}
          >
            <MessageCircle size={14} />
            <span>{primaryActionLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
            aria-label={`Add ${product.name} to Bag`}
            title="Add to Bag"
            className="btn-secondary-asphalt focus-ring"
            style={{ padding: '0.64rem 0.72rem' }}
          >
            <ShoppingBag size={15} />
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            aria-label={`View ${product.name} details`}
            title="View Details"
            className="btn-secondary-asphalt focus-ring"
            style={{ padding: '0.64rem 0.72rem' }}
          >
            <Eye size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
