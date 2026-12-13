import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { FastForward, Volume2, VolumeX } from 'lucide-react';
import { BRAND_COLORS, INTRO_MEDIA, INTRO_TIMING } from '../../config/media';
import type { DeviceCapabilities } from '../../utils/performanceTier';
import { IntroAudioController } from '../../utils/introAudio';
import { createBmwM4IntroRig } from './buildBmwM4Scene';
import { IntroPreloader } from './IntroPreloader';

interface CinematicIntroProps {
  capabilities: DeviceCapabilities;
  onComplete: () => void;
}

type IntroMode = 'webgl' | 'video' | 'reduced';

export function CinematicIntro({ capabilities, onComplete }: CinematicIntroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<IntroAudioController | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const initialMode: IntroMode = capabilities.reducedMotion
    ? 'reduced'
    : capabilities.tier === 'lite' && INTRO_MEDIA.manifest.hasFallbackVideo
      ? 'video'
      : capabilities.webglSupported
        ? 'webgl'
        : INTRO_MEDIA.manifest.hasFallbackVideo
          ? 'video'
          : 'reduced';

  const [mode, setMode] = useState<IntroMode>(initialMode);
  const [loadProgress, setLoadProgress] = useState(initialMode === 'reduced' ? 100 : 12);
  const [isReady, setIsReady] = useState(initialMode === 'reduced');
  const [soundOn, setSoundOn] = useState(false);
  const [beatLabel, setBeatLabel] = useState('IGNITION');
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setFadeOut(true);
    audioRef.current?.dispose();
    window.setTimeout(() => {
      onComplete();
    }, capabilities.reducedMotion ? 80 : 380);
  };

  useEffect(() => {
    const audio = new IntroAudioController();
    audioRef.current = audio;
    return () => {
      audio.dispose();
      audioRef.current = null;
    };
  }, []);

  const handleToggleSound = async () => {
    const next = !soundOn;
    setSoundOn(next);
    const currentSec = timelineRef.current ? timelineRef.current.time() : 0;
    await audioRef.current?.setEnabled(next, currentSec);
    if (mode === 'video' && videoRef.current) {
      videoRef.current.muted = !next;
    }
  };

  // Mode 1: WebGL + Three.js + GSAP 6.2s Intro
  useEffect(() => {
    if (mode !== 'webgl') return;
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let disposeScene: (() => void) | null = null;

    const init = async () => {
      try {
        setLoadProgress(28);
        const rig = await createBmwM4IntroRig(capabilities.tier, (pct) => {
          if (!cancelled) {
            setLoadProgress(Math.max(35, Math.min(92, pct)));
          }
        });
        if (cancelled) {
          rig.dispose();
          return;
        }
        disposeScene = rig.dispose;

        renderer = new THREE.WebGLRenderer({
          antialias: capabilities.tier === 'high',
          powerPreference: 'high-performance',
          alpha: false,
        });
        const maxDpr = capabilities.tier === 'high' ? 2 : 1.5;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          rig.camera.aspect = w / h;
          rig.camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        handleResize();
        window.addEventListener('resize', handleResize);

        // Initial far-away placement
        rig.carRoot.position.set(0.4, 0, -56);
        rig.carRoot.rotation.set(0, 0, 0);
        rig.camera.position.set(-2.3, 0.72, 9.2);
        const lookTarget = new THREE.Vector3(0, 0.65, -24);

        const state = {
          headlightPower: 0,
          wheelSpinRate: 0,
          smokeIntensity: 0,
          shakeAmount: 0,
          skidActive: 0,
          camLookX: 0,
          camLookY: 0.65,
          camLookZ: -24,
        };

        setLoadProgress(100);
        await new Promise((r) => window.setTimeout(r, 180));
        if (cancelled) {
          window.removeEventListener('resize', handleResize);
          return;
        }
        setIsReady(true);

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          onUpdate: () => {
            const t = tl.time();
            setTimelineProgress(Math.min(100, (t / INTRO_TIMING.totalSeconds) * 100));
            audioRef.current?.syncToTimeline(t);
          },
          onComplete: () => {
            finishIntro();
          },
        });
        timelineRef.current = tl;

        // Beat 1: Dark screen -> Engine start -> Headlights turn on
        tl.call(() => setBeatLabel('ENGINE START'), undefined, 0)
          .to(
            state,
            {
              headlightPower: 1,
              duration: 0.55,
              ease: 'power3.in',
              onStart: () => {
                rig.headlightGlowMeshes.forEach((m) => {
                  m.visible = true;
                });
                rig.taillightGlowMeshes.forEach((m) => {
                  m.visible = true;
                });
              },
            },
            0.45
          )
          // Beat 2: BMW M4 speeds in from far away
          .call(() => setBeatLabel('HIGH-SPEED APPROACH'), undefined, 1.15)
          .to(
            rig.carRoot.position,
            {
              x: -0.6,
              z: -4.2,
              duration: 1.35,
              ease: 'power3.in',
            },
            1.15
          )
          .to(
            state,
            {
              wheelSpinRate: 26,
              camLookX: -0.4,
              camLookZ: -3.8,
              duration: 1.35,
              ease: 'power2.out',
            },
            1.15
          )
          .to(
            rig.camera.position,
            {
              x: -3.2,
              y: 0.62,
              z: 6.1,
              duration: 1.35,
              ease: 'power2.out',
            },
            1.15
          )
          // Beat 3: Sideways drift (spinning rear wheels, smoke, tyre marks, low camera, slight shake)
          .call(() => setBeatLabel('NIGHT STREET DRIFT'), undefined, 2.45)
          .to(
            rig.carRoot.position,
            {
              x: 0.35,
              z: 2.35,
              duration: 1.85,
              ease: 'power2.out',
            },
            2.45
          )
          .to(
            rig.carRoot.rotation,
            {
              y: 1.08,
              z: -0.035,
              duration: 0.95,
              ease: 'power2.out',
            },
            2.45
          )
          .to(
            rig.carRoot.rotation,
            {
              y: 0.64,
              z: 0,
              duration: 0.9,
              ease: 'power3.out',
            },
            3.4
          )
          .to(
            state,
            {
              wheelSpinRate: 44,
              smokeIntensity: 1,
              shakeAmount: 0.09,
              skidActive: 1,
              duration: 0.4,
            },
            2.45
          )
          .to(
            rig.camera.position,
            {
              x: 3.1,
              y: 0.48,
              z: 5.5,
              duration: 1.8,
              ease: 'sine.inOut',
            },
            2.45
          )
          .to(
            state,
            {
              camLookX: 0.3,
              camLookY: 0.58,
              camLookZ: 2.1,
              duration: 1.6,
            },
            2.5
          )
          // Beat 4: Car stops, driver door opens, camera flies inside
          .call(() => setBeatLabel('ENTER THE COCKPIT'), undefined, 4.3)
          .to(
            state,
            {
              wheelSpinRate: 0,
              smokeIntensity: 0,
              shakeAmount: 0,
              skidActive: 0,
              duration: 0.35,
            },
            4.25
          )
          .to(
            rig.driverDoorPivot.rotation,
            {
              y: -1.05,
              duration: 0.72,
              ease: 'power3.out',
            },
            4.35
          )
          .to(
            rig.interiorGlow,
            {
              intensity: 3.6,
              duration: 0.55,
            },
            4.4
          )
          .to(
            rig.camera.position,
            {
              x: 1.65,
              y: 0.96,
              z: 3.55,
              duration: 0.65,
              ease: 'power2.inOut',
            },
            4.4
          )
          // Camera flies inside cabin
          .to(
            rig.camera.position,
            {
              x: 0.46,
              y: 0.94,
              z: 2.38,
              duration: 0.85,
              ease: 'power3.in',
            },
            5.0
          )
          .to(
            state,
            {
              camLookX: 0.25,
              camLookY: 0.84,
              camLookZ: 2.85,
              duration: 0.85,
              ease: 'power2.in',
            },
            5.0
          );

        let lastTime = performance.now();
        const renderLoop = (now: number) => {
          if (cancelled) return;
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          // Headlight brightness
          const spotIntensity = state.headlightPower * 19;
          rig.headlightSpots.forEach((spot) => {
            spot.intensity = spotIntensity;
          });

          // Spin rear wheels faster than front during drift
          rig.rearWheels.forEach((w) => {
            w.rotation.x += state.wheelSpinRate * dt;
          });
          rig.frontWheels.forEach((w) => {
            w.rotation.x += state.wheelSpinRate * 0.48 * dt;
          });

          if (state.skidActive > 0.5) {
            rig.stampSkidMark();
          }

          rig.emitSmoke(state.smokeIntensity, dt);
          rig.updateSmoke(dt);

          // Low-camera subtle shake during drift
          const shakeX = (Math.random() - 0.5) * state.shakeAmount;
          const shakeY = (Math.random() - 0.5) * state.shakeAmount * 0.6;
          lookTarget.set(state.camLookX + shakeX, state.camLookY + shakeY, state.camLookZ);
          rig.camera.lookAt(lookTarget);

          renderer?.render(rig.scene, rig.camera);
          rafId = window.requestAnimationFrame(renderLoop);
        };

        rafId = window.requestAnimationFrame(renderLoop);

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch {
        // Graceful fallback if WebGL context creation fails at runtime
        if (!cancelled) {
          setMode(INTRO_MEDIA.manifest.hasFallbackVideo ? 'video' : 'reduced');
        }
      }
    };

    const cleanupPromise = init();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      timelineRef.current?.kill();
      timelineRef.current = null;
      void cleanupPromise;
      disposeScene?.();
      renderer?.dispose();
    };
  }, [mode, capabilities.tier]);

  // Mode 2: Weak-device Video Fallback
  useEffect(() => {
    if (mode !== 'video') return;
    setBeatLabel('NIGHT DRIFT REEL');
    const timer = window.setInterval(() => {
      const el = videoRef.current;
      if (!el || !el.duration) return;
      const pct = Math.min(100, (el.currentTime / Math.min(el.duration, INTRO_TIMING.totalSeconds)) * 100);
      setTimelineProgress(pct);
      if (el.currentTime >= INTRO_TIMING.totalSeconds) {
        finishIntro();
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [mode]);

  // Mode 3: Reduced-Motion Fast Studio Reveal
  useEffect(() => {
    if (mode !== 'reduced') return;
    setIsReady(true);
    setLoadProgress(100);
    setBeatLabel('STUDIO REVEAL');
    const timer = window.setTimeout(() => {
      finishIntro();
    }, 1900);
    return () => window.clearTimeout(timer);
  }, [mode]);

  return (
    <section
      aria-label="AUTO SPEEDZ Cinematic Introduction"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        backgroundColor: '#090B0E',
        opacity: fadeOut ? 0 : 1,
        transition: capabilities.reducedMotion ? 'opacity 80ms linear' : 'opacity 380ms ease-out',
        overflow: 'hidden',
      }}
    >
      {!isReady && <IntroPreloader progress={loadProgress} statusLabel="Preparing Night Showroom" />}

      {/* 3D WebGL Canvas Mount */}
      {mode === 'webgl' && (
        <div
          ref={mountRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
        />
      )}

      {/* Weak-Device Video Fallback */}
      {mode === 'video' && (
        <video
          ref={videoRef}
          src={INTRO_MEDIA.fallbackVideoUrl}
          autoPlay
          playsInline
          muted={!soundOn}
          onCanPlay={() => {
            setLoadProgress(100);
            setIsReady(true);
          }}
          onEnded={finishIntro}
          onError={() => setMode('reduced')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {/* Reduced-Motion / Static Studio Fallback */}
      {mode === 'reduced' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            background: `radial-gradient(circle at 50% 42%, rgba(215, 20, 26, 0.16), #090B0E 70%)`,
          }}
        >
          <img
            src={INTRO_MEDIA.logoUrl}
            alt="AUTO SPEEDZ"
            style={{ width: 'min(260px, 68vw)', height: 'auto', marginBottom: '1.25rem' }}
          />
          <img
            src={INTRO_MEDIA.bmwHeroFallbackUrl}
            alt="88RC BMW M4 RC Drift Car"
            style={{
              width: 'min(520px, 88vw)',
              maxHeight: '42vh',
              objectFit: 'cover',
              borderRadius: '12px',
              border: '1px solid rgba(217, 221, 225, 0.2)',
            }}
          />
          <p
            className="font-display"
            style={{
              marginTop: '1.25rem',
              fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
              color: BRAND_COLORS.white,
              letterSpacing: '0.14em',
            }}
          >
            DRIVEN BY PASSION. BUILT FOR SPEED.
          </p>
        </div>
      )}

      {/* Subtle wet-vignette overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, rgba(9, 11, 14, 0.78) 100%)',
        }}
      />

      {/* HUD Controls: Beat indicator + Sound On (muted by default) + Skip */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 55,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: 'clamp(1rem, 3vw, 1.75rem)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src={INTRO_MEDIA.logoUrl}
            alt="AUTO SPEEDZ"
            style={{ height: '32px', width: 'auto', borderRadius: '4px' }}
          />
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: BRAND_COLORS.orange,
              borderLeft: '2px solid #D7141A',
              paddingLeft: '0.65rem',
            }}
          >
            {beatLabel}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {mode !== 'reduced' && (
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Mute intro sound' : 'Turn intro sound on'}
              className="intro-glass-pill focus-ring"
            >
              {soundOn ? <Volume2 size={16} color={BRAND_COLORS.orange} /> : <VolumeX size={16} />}
              <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={finishIntro}
            aria-label="Skip intro"
            className="intro-glass-pill intro-glass-pill--accent focus-ring"
          >
            <span>Skip</span>
            <FastForward size={16} />
          </button>
        </div>
      </div>

      {/* Bottom 2px Timeline Progress */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '3px',
          background: 'rgba(217, 221, 225, 0.14)',
          zIndex: 55,
        }}
      >
        <div
          style={{
            width: `${timelineProgress}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${BRAND_COLORS.red}, ${BRAND_COLORS.orange})`,
            transition: 'width 80ms linear',
          }}
        />
      </div>
    </section>
  );
}
