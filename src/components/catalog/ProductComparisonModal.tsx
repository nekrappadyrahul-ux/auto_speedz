import { Trash2, X } from 'lucide-react';
import { BRAND_COLORS } from '../../config/media';
import {
  CATALOG_PRODUCTS,
  formatInr,
  getProductInventory,
  type ProductItem,
} from '../../data/catalog';
import { SmartImage } from '../common/SmartImage';

interface ProductComparisonModalProps {
  compareIds: string[];
  onClose: () => void;
  onRemoveCompare: (id: string) => void;
  onSetPresets: (ids: string[]) => void;
  onOpenProduct: (product: ProductItem) => void;
}

export function ProductComparisonModal({
  compareIds,
  onClose,
  onRemoveCompare,
  onSetPresets,
  onOpenProduct,
}: ProductComparisonModalProps) {
  const products = compareIds
    .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductItem => Boolean(p));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare Miniature Cars"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 85,
        backgroundColor: 'rgba(9, 11, 14, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        style={{
          width: 'min(1040px, 100%)',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '14px',
          backgroundColor: '#161A21',
          border: '1px solid rgba(217, 221, 225, 0.2)',
          padding: 'clamp(1.1rem, 3vw, 1.75rem)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.45rem' }}>
              VERIFIED SPEC <span style={{ color: BRAND_COLORS.orange }}>COMPARISON</span>
            </h2>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: BRAND_COLORS.smoke }}>
              Compare scale, RC vs Die-Cast type, material, control system, and confirmed pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="intro-glass-pill focus-ring"
          >
            <X size={16} />
          </button>
        </div>

        {/* Helpful Presets */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => onSetPresets(['P1', 'P3'])}
            className="btn-secondary-asphalt focus-ring"
            style={{ fontSize: '0.76rem', padding: '0.5rem 0.75rem' }}
          >
            Preset: BMW M4 RC vs Mini RC Drift
          </button>
          <button
            type="button"
            onClick={() => onSetPresets(['P1', 'P5'])}
            className="btn-secondary-asphalt focus-ring"
            style={{ fontSize: '0.76rem', padding: '0.5rem 0.75rem' }}
          >
            Preset: RC Drift vs Die-Cast M4 GT3
          </button>
          <button
            type="button"
            onClick={() => onSetPresets(['P6', 'P8', 'P11'])}
            className="btn-secondary-asphalt focus-ring"
            style={{ fontSize: '0.76rem', padding: '0.5rem 0.75rem' }}
          >
            Preset: Collector Die-Cast Trio
          </button>
        </div>

        {products.length === 0 ? (
          <p style={{ color: BRAND_COLORS.smoke, padding: '1.5rem 0' }}>
            Select 2 or 3 cars using the compare icon on any product card, or choose a preset above.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: '540px',
                fontSize: '0.9rem',
              }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.75rem', borderBottom: '1px solid rgba(217,221,225,0.16)' }}>
                    Specification
                  </th>
                  {products.map((p) => (
                    <th
                      key={p.id}
                      style={{
                        textAlign: 'left',
                        padding: '0.75rem',
                        borderBottom: '1px solid rgba(217,221,225,0.16)',
                        verticalAlign: 'top',
                      }}
                    >
                      <div style={{ width: '96px', height: '72px', borderRadius: '8px', overflow: 'hidden', background: '#FFF', marginBottom: '0.5rem' }}>
                        <SmartImage src={p.images[0]} alt={p.name} style={{ objectFit: 'contain' }} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(p)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: BRAND_COLORS.white,
                            fontWeight: 700,
                            textAlign: 'left',
                            padding: 0,
                            cursor: 'pointer',
                          }}
                        >
                          {p.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveCompare(p.id)}
                          aria-label={`Remove ${p.name}`}
                          style={{ background: 'none', border: 'none', color: BRAND_COLORS.red, cursor: 'pointer' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Product ID', get: (p: ProductItem) => p.id },
                  {
                    label: 'Price / MRP',
                    get: (p: ProductItem) => {
                      const inv = getProductInventory(p.id);
                      return inv.mrp !== null ? formatInr(inv.mrp) : 'Enquire for Price';
                    },
                  },
                  { label: 'Product Type', get: (p: ProductItem) => p.productType },
                  { label: 'Scale', get: (p: ProductItem) => p.scale },
                  { label: 'Material', get: (p: ProductItem) => p.material },
                  { label: 'Control System', get: (p: ProductItem) => p.controlType },
                  { label: 'Colour', get: (p: ProductItem) => p.colors.join(', ') },
                ].map((row) => (
                  <tr key={row.label}>
                    <td
                      style={{
                        padding: '0.7rem 0.75rem',
                        borderBottom: '1px solid rgba(217,221,225,0.08)',
                        color: BRAND_COLORS.orange,
                        fontWeight: 700,
                      }}
                    >
                      {row.label}
                    </td>
                    {products.map((p) => (
                      <td
                        key={p.id}
                        style={{
                          padding: '0.7rem 0.75rem',
                          borderBottom: '1px solid rgba(217,221,225,0.08)',
                          color: BRAND_COLORS.smoke,
                        }}
                      >
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
