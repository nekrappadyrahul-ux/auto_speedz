export type PerformanceTier = 'high' | 'balanced' | 'lite';

export interface DeviceCapabilities {
  tier: PerformanceTier;
  reducedMotion: boolean;
  webglSupported: boolean;
  reason: string;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function detectDeviceCapabilities(): DeviceCapabilities {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    return {
      tier: 'lite',
      reducedMotion: true,
      webglSupported: false,
      reason: 'Reduced-motion accessibility preference enabled',
    };
  }

  const nav = navigator as NavigatorWithHints;
  const saveData = Boolean(nav.connection?.saveData);
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const webglSupported = detectWebGLSupport();

  if (!webglSupported) {
    return {
      tier: 'lite',
      reducedMotion: false,
      webglSupported: false,
      reason: 'WebGL unavailable — using video/studio fallback',
    };
  }

  if (saveData || cores <= 2 || memory <= 2) {
    return {
      tier: 'lite',
      reducedMotion: false,
      webglSupported: true,
      reason: 'Low-power / data-saver device profile',
    };
  }

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile || cores <= 4 || memory <= 4) {
    return {
      tier: 'balanced',
      reducedMotion: false,
      webglSupported: true,
      reason: 'Balanced mobile/laptop profile',
    };
  }

  return {
    tier: 'high',
    reducedMotion: false,
    webglSupported: true,
    reason: 'High-performance desktop GPU profile',
  };
}
