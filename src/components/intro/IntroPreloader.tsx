import { BRAND_COLORS, INTRO_MEDIA } from '../../config/media';

interface IntroPreloaderProps {
  progress: number;
  statusLabel: string;
}

export function IntroPreloader({ progress, statusLabel }: IntroPreloaderProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading AUTO SPEEDZ experience: ${clamped}%`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        backgroundColor: '#090B0E',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div className="logo-sweep-wrapper" style={{ maxWidth: '280px', width: '72vw', marginBottom: '1.25rem' }}>
        <img
          src={INTRO_MEDIA.logoUrl}
          alt="AUTO SPEEDZ"
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
          }}
        />
        <div className="logo-sweep-beam" aria-hidden="true" />
      </div>

      <p
        className="font-display"
        style={{
          margin: '0 0 1.75rem',
          fontSize: 'clamp(0.8rem, 2.2vw, 0.95rem)',
          letterSpacing: '0.2em',
          color: BRAND_COLORS.smoke,
          textAlign: 'center',
        }}
      >
        DRIVEN BY PASSION. BUILT FOR SPEED.
      </p>

      <div style={{ width: 'min(340px, 82vw)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.5rem',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: BRAND_COLORS.smoke,
          }}
        >
          <span>{statusLabel}</span>
          <span style={{ color: BRAND_COLORS.orange, fontWeight: 700 }}>{clamped}%</span>
        </div>

        <div
          style={{
            width: '100%',
            height: '4px',
            borderRadius: '999px',
            background: 'rgba(217, 221, 225, 0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${clamped}%`,
              height: '100%',
              borderRadius: '999px',
              background: `linear-gradient(90deg, ${BRAND_COLORS.red}, ${BRAND_COLORS.orange})`,
              transition: 'width 140ms ease-out',
            }}
          />
        </div>
      </div>
    </div>
  );
}
