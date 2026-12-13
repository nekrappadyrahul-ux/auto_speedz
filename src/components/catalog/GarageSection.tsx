import { useMemo, useState } from 'react';
import { GitCompare, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRAND_COLORS } from '../../config/media';
import {
  CATALOG_PRODUCTS,
  COLLECTION_IDENTITIES,
  getProductInventory,
  type ProductCategoryId,
  type ProductItem,
} from '../../data/catalog';
import { ProductCard } from './ProductCard';

type PriceFilter = 'all' | 'known' | 'enquire';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface GarageSectionProps {
  garageIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  onOpenDetail: (product: ProductItem) => void;
  onBuyNow: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onToggleGarage: (product: ProductItem) => void;
  onToggleCompare: (product: ProductItem) => void;
  onOpenCompareModal: () => void;
}

export function GarageSection({
  garageIds,
  compareIds,
  recentlyViewedIds,
  onOpenDetail,
  onBuyNow,
  onAddToBag,
  onToggleGarage,
  onToggleCompare,
  onOpenCompareModal,
}: GarageSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [swipeLayout, setSwipeLayout] = useState(true);

  const activeCollection =
    COLLECTION_IDENTITIES.find((c) => c.id === selectedCategory) ?? COLLECTION_IDENTITIES[0];

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return CATALOG_PRODUCTS.filter((p) => {
      const hay = [
        p.id,
        p.name,
        p.brand,
        p.categoryLabel,
        p.productType,
        ...p.colors,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOG_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;

      const inv = getProductInventory(p.id);
      if (priceFilter === 'known' && inv.mrp === null) return false;
      if (priceFilter === 'enquire' && inv.mrp !== null) return false;

      if (q) {
        const hay = [
          p.id,
          p.name,
          p.brand,
          p.categoryLabel,
          p.productType,
          p.scale,
          p.shortTagline,
          ...p.colors,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const invA = getProductInventory(a.id).mrp;
      const invB = getProductInventory(b.id).mrp;
      if (sortBy === 'price-asc') {
        if (invA === null && invB === null) return a.featuredRank - b.featuredRank;
        if (invA === null) return 1;
        if (invB === null) return -1;
        return invA - invB;
      }
      if (sortBy === 'price-desc') {
        if (invA === null && invB === null) return a.featuredRank - b.featuredRank;
        if (invA === null) return 1;
        if (invB === null) return -1;
        return invB - invA;
      }
      if (sortBy === 'newest') {
        return b.featuredRank - a.featuredRank;
      }
      return a.featuredRank - b.featuredRank;
    });
  }, [selectedCategory, searchQuery, priceFilter, sortBy]);

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is ProductItem => Boolean(p)),
    [recentlyViewedIds]
  );

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || priceFilter !== 'all' || sortBy !== 'featured';

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceFilter('all');
    setSortBy('featured');
  };

  return (
    <section
      id="garage"
      aria-label="AUTO SPEEDZ Garage & Collections"
      style={{
        backgroundColor: BRAND_COLORS.asphalt,
        borderBottom: '1px solid rgba(217, 221, 225, 0.1)',
      }}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.75rem',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: BRAND_COLORS.red,
              }}
            >
              THE AUTO SPEEDZ GARAGE
            </span>
            <h2
              className="font-display"
              style={{ margin: '0.25rem 0 0', fontSize: 'clamp(1.85rem, 4vw, 3rem)' }}
            >
              EXPLORE THE <span style={{ color: BRAND_COLORS.orange }}>MACHINES</span>
            </h2>
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={onOpenCompareModal}
              className="intro-glass-pill intro-glass-pill--accent focus-ring"
            >
              <GitCompare size={15} />
              <span>Compare ({compareIds.length})</span>
            </button>
          )}
        </div>

        {/* Collection Identity Tabs */}
        <div
          role="tablist"
          aria-label="Product collections"
          style={{
            display: 'flex',
            gap: '0.55rem',
            overflowX: 'auto',
            paddingBottom: '0.6rem',
            marginBottom: '1rem',
          }}
        >
          {COLLECTION_IDENTITIES.map((col) => {
            const active = col.id === selectedCategory;
            return (
              <button
                key={col.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(col.id)}
                className="focus-ring"
                style={{
                  flex: '0 0 auto',
                  padding: '0.62rem 1.05rem',
                  borderRadius: '8px',
                  border: active
                    ? `1.5px solid ${col.accentHex}`
                    : '1px solid rgba(217, 221, 225, 0.16)',
                  background: active ? 'rgba(255, 159, 28, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  color: active ? BRAND_COLORS.white : BRAND_COLORS.smoke,
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {col.label}
              </button>
            );
          })}
        </div>

        {/* Distinct Collection Identity Strip */}
        <div
          style={{
            padding: '1rem 1.25rem',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            background: 'linear-gradient(90deg, rgba(215, 20, 26, 0.12), rgba(23, 27, 33, 0.6))',
            borderLeft: `3px solid ${activeCollection.accentHex}`,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div>
            <div
              className="font-display"
              style={{ fontSize: '1.05rem', color: activeCollection.accentHex }}
            >
              {activeCollection.tagline}
            </div>
            <div style={{ fontSize: '0.88rem', color: BRAND_COLORS.smoke }}>
              {activeCollection.description}
            </div>
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: BRAND_COLORS.white }}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Machine' : 'Machines'}
          </span>
        </div>

        {/* Search + Filter + Sort Controls */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '0.75rem',
            marginBottom: '1.25rem',
            alignItems: 'center',
          }}
        >
          {/* Live Search Input + Suggestions Dropdown */}
          <div style={{ position: 'relative', gridColumn: 'span 1' }}>
            <label htmlFor="garage-search-input" className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
              Search cars by model, brand, colour, or product ID
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.68rem 0.9rem',
                borderRadius: '8px',
                background: '#11151B',
                border: '1px solid rgba(217, 221, 225, 0.2)',
              }}
            >
              <Search size={16} color={BRAND_COLORS.orange} />
              <input
                id="garage-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                placeholder="Search BMW M4, GT-R, Gulf, Pink, P1..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: BRAND_COLORS.white,
                  fontSize: '0.92rem',
                  fontFamily: 'inherit',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: BRAND_COLORS.smoke,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {showSuggestions && suggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Search suggestions"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  left: 0,
                  right: 0,
                  zIndex: 25,
                  margin: 0,
                  padding: '0.35rem',
                  listStyle: 'none',
                  borderRadius: '10px',
                  background: '#12161D',
                  border: '1px solid rgba(255, 159, 28, 0.4)',
                  boxShadow: '0 18px 36px rgba(0, 0, 0, 0.55)',
                }}
              >
                {suggestions.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseDown={() => {
                        onOpenDetail(item);
                        setShowSuggestions(false);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.55rem 0.7rem',
                        borderRadius: '6px',
                        background: 'transparent',
                        border: 'none',
                        color: BRAND_COLORS.white,
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '0.86rem',
                      }}
                    >
                      <span>{item.name}</span>
                      <span style={{ color: BRAND_COLORS.orange, fontSize: '0.75rem', fontWeight: 700 }}>
                        {item.id}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Price Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <SlidersHorizontal size={15} color={BRAND_COLORS.smoke} />
            <select
              aria-label="Filter by price availability"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="focus-ring"
              style={{
                flex: 1,
                padding: '0.7rem 0.8rem',
                borderRadius: '8px',
                background: '#11151B',
                border: '1px solid rgba(217, 221, 225, 0.2)',
                color: BRAND_COLORS.white,
                fontSize: '0.88rem',
              }}
            >
              <option value="all">All Pricing Statuses</option>
              <option value="known">Known Price / MRP Listed</option>
              <option value="enquire">Enquire for Price</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="focus-ring"
              style={{
                width: '100%',
                padding: '0.7rem 0.8rem',
                borderRadius: '8px',
                background: '#11151B',
                border: '1px solid rgba(217, 221, 225, 0.2)',
                color: BRAND_COLORS.white,
                fontSize: '0.88rem',
              }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Sort: Price (Low to High)</option>
              <option value="price-desc">Sort: Price (High to Low)</option>
              <option value="newest">Sort: Newest Listed</option>
            </select>
          </div>

          {/* Mobile layout toggle + Clear */}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setSwipeLayout((v) => !v)}
              className="btn-secondary-asphalt focus-ring mobile-only-nav"
              style={{ padding: '0.62rem 0.85rem', fontSize: '0.78rem' }}
            >
              {swipeLayout ? 'Grid View' : 'Swipe View'}
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="btn-secondary-asphalt focus-ring"
                style={{ padding: '0.62rem 0.9rem', fontSize: '0.8rem', borderColor: BRAND_COLORS.red }}
              >
                <RotateCcw size={14} />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid / Mobile Swipeable Track */}
        {filteredProducts.length > 0 ? (
          <div className={`garage-swipe-track ${swipeLayout ? 'garage-swipe-track--carousel' : ''}`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inGarage={garageIds.includes(product.id)}
                inCompare={compareIds.includes(product.id)}
                onOpenDetail={onOpenDetail}
                onBuyNow={onBuyNow}
                onAddToBag={onAddToBag}
                onToggleGarage={onToggleGarage}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: '3rem 1.5rem',
              borderRadius: '12px',
              background: '#12161C',
              border: '1px dashed rgba(217, 221, 225, 0.25)',
              textAlign: 'center',
            }}
          >
            <h3 className="font-display" style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>
              No Matching Machines Found
            </h3>
            <p style={{ margin: '0 0 1.25rem', color: BRAND_COLORS.smoke }}>
              Try searching for &ldquo;BMW&rdquo;, &ldquo;GT-R&rdquo;, &ldquo;Gulf&rdquo;, &ldquo;Formula&rdquo;, or clear active filters.
            </p>
            <button type="button" onClick={clearAllFilters} className="btn-primary-racing focus-ring">
              Reset All Filters
            </button>
          </div>
        )}

        {/* Recently Viewed Strip */}
        {recentlyViewedProducts.length > 0 && (
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(217, 221, 225, 0.1)' }}>
            <h3
              className="font-display"
              style={{ margin: '0 0 1rem', fontSize: '1.15rem', color: BRAND_COLORS.smoke }}
            >
              Recently Viewed
            </h3>
            <div style={{ display: 'flex', gap: '0.85rem', overflowX: 'auto', paddingBottom: '0.4rem' }}>
              {recentlyViewedProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenDetail(item)}
                  className="focus-ring"
                  style={{
                    flex: '0 0 210px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.7rem',
                    padding: '0.55rem',
                    borderRadius: '8px',
                    background: '#1B2028',
                    border: '1px solid rgba(217, 221, 225, 0.14)',
                    color: BRAND_COLORS.white,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={item.images[0] || '/Car/logo/IMG-20261212-WA0018.jpg'}
                    alt={item.name}
                    style={{ width: '52px', height: '52px', borderRadius: '6px', objectFit: 'cover', backgroundColor: '#FFF' }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: BRAND_COLORS.orange }}>{item.id}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
