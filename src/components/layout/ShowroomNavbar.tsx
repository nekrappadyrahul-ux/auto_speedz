import { useEffect, useState } from 'react';
import { Heart, Menu, RotateCcw, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { BRAND_COLORS } from '../../config/media';

interface ShowroomNavbarProps {
  bagCount: number;
  garageCount: number;
  onOpenBag: () => void;
  onOpenGarage: () => void;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#signature-m4', label: 'BMW M4' },
  { href: '#garage', label: 'Garage' },
  { href: '#limited-and-coming-soon', label: 'Drops & Stock' },
  { href: '#why-auto-speedz', label: 'Why Us' },
  { href: '#contact-auto-speedz', label: 'Contact' },
] as const;

export function ShowroomNavbar({
  bagCount,
  garageCount,
  onOpenBag,
  onOpenGarage,
  onReplayIntro,
}: ShowroomNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 45,
        backgroundColor: scrolled ? 'rgba(13, 16, 20, 0.94)' : 'rgba(13, 16, 20, 0.45)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled
          ? '1px solid rgba(217, 221, 225, 0.14)'
          : '1px solid rgba(217, 221, 225, 0.05)',
        transition: 'background-color 220ms ease, border-color 220ms ease',
      }}
    >
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '0.7rem clamp(1rem, 4vw, 2.5rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a
          href="#hero"
          aria-label="AUTO SPEEDZ Home"
          className="focus-ring"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt="AUTO SPEEDZ"
            style={{ height: '34px', width: 'auto', borderRadius: '4px' }}
          />
          <span
            className="font-display"
            style={{ fontSize: '1.02rem', color: BRAND_COLORS.white, letterSpacing: '0.04em' }}
          >
            AUTO <span style={{ color: BRAND_COLORS.orange }}>SPEEDZ</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="desktop-only-nav" style={{ display: 'flex', gap: '1.35rem' }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring"
              style={{
                color: BRAND_COLORS.smoke,
                textDecoration: 'none',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 3D Intro"
            aria-label="Replay Intro"
            className="intro-glass-pill desktop-only-nav focus-ring"
            style={{ padding: '0.44rem 0.78rem', fontSize: '0.74rem' }}
          >
            <RotateCcw size={13} />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={onOpenGarage}
            aria-label={`Open Dream Garage (${garageCount} saved)`}
            className="intro-glass-pill focus-ring"
            style={{ padding: '0.45rem 0.78rem', fontSize: '0.78rem' }}
          >
            <Heart size={15} color={BRAND_COLORS.red} fill={garageCount > 0 ? BRAND_COLORS.red : 'none'} />
            <span>{garageCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open Shopping Bag (${bagCount} items)`}
            className="intro-glass-pill intro-glass-pill--accent focus-ring"
            style={{ padding: '0.45rem 0.82rem', fontSize: '0.78rem' }}
          >
            <ShoppingBag size={15} />
            <span>{bagCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="intro-glass-pill mobile-only-nav focus-ring"
            style={{ padding: '0.45rem 0.65rem' }}
          >
            {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          style={{
            padding: '0.75rem 1.25rem 1.25rem',
            backgroundColor: '#0E1116',
            borderTop: '1px solid rgba(217, 221, 225, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                padding: '0.55rem 0',
                color: BRAND_COLORS.white,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.92rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(217, 221, 225, 0.08)',
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onReplayIntro();
            }}
            className="btn-secondary-asphalt focus-ring"
            style={{ marginTop: '0.35rem' }}
          >
            <RotateCcw size={15} />
            <span>Replay 3D Intro</span>
          </button>
        </nav>
      )}

      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        style={{
          height: '2px',
          width: `${scrollPct}%`,
          background: `linear-gradient(90deg, ${BRAND_COLORS.red}, ${BRAND_COLORS.orange})`,
          transition: 'width 80ms linear',
        }}
      />
    </header>
  );
}
