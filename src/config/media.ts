import { ASSET_MANIFEST } from 'virtual:autospeedz-assets';

export const INTRO_SESSION_KEY = 'autospeedz_intro_seen';

export const BRAND_COLORS = {
  asphalt: '#171B21',
  smoke: '#D9DDE1',
  orange: '#FF9F1C',
  red: '#D7141A',
  white: '#F7FAFC',
} as const;

export const INTRO_MEDIA = {
  logoUrl: '/Car/logo/IMG-20261212-WA0018.jpg',
  bmwHeroFallbackUrl: '/Car/bmwdrift/Main image.jpg',
  bmwModelUrl: '/models/bmw-m4.glb',
  fallbackVideoUrl: '/media/intro-fallback.mp4',
  audio: {
    engineStartUrl: '/audio/engine-start.mp3',
    driftUrl: '/audio/drift.mp3',
    revUrl: '/audio/rev.mp3',
  },
  manifest: ASSET_MANIFEST,
} as const;

export const INTRO_TIMING = {
  totalSeconds: 6.2,
  beats: {
    ignitionStart: 0.0,
    headlightsOn: 0.45,
    speedIn: 1.15,
    driftStart: 2.45,
    stopAndDoorOpen: 4.3,
    cameraFlyIn: 4.95,
    exitToLanding: 5.75,
  },
} as const;
