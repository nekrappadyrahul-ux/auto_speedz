import { useState } from 'react';
import { CarFront } from 'lucide-react';
import { BRAND_COLORS } from '../../config/media';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  pendingNote?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  style,
  eager = false,
  pendingNote,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          padding: '1.5rem',
          textAlign: 'center',
          background: 'linear-gradient(145deg, #151920 0%, #1F2530 100%)',
          color: BRAND_COLORS.smoke,
          width: '100%',
          height: '100%',
          ...style,
        }}
      >
        <CarFront size={34} color={BRAND_COLORS.orange} />
        <span style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.06em' }}>
          {pendingNote || alt}
        </span>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {!loaded && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(120deg, #171B21 20%, #232A34 50%, #171B21 80%)',
            backgroundSize: '200% 100%',
            animation: 'silkShimmer 1.6s ease infinite',
          }}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={className}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 260ms ease',
          ...style,
        }}
      />
    </div>
  );
}
