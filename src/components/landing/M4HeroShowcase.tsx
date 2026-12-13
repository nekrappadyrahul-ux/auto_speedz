import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowDown, Flame, Lightbulb, LightbulbOff, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/business';
import { BRAND_COLORS, INTRO_MEDIA } from '../../config/media';
import type { DeviceCapabilities } from '../../utils/performanceTier';
import { createBmwM4IntroRig } from '../intro/buildBmwM4Scene';
import { SmartImage } from '../common/SmartImage';

interface M4HeroShowcaseProps {
  capabilities: DeviceCapabilities;
  onShopCars: () => void;
  onExploreFeatured: () => void;
}

const PAINT_SWATCHES = [
  { id: 'stealth', label: 'Asphalt Stealth', hex: '#161A20', swatch: '#2B313B' },
  { id: 'alpine', label: 'M-Motorsport White', hex: '#E8EDF2', swatch: '#F7FAFC' },
  { id: 'sao-paulo', label: 'Neon Yellow', hex: '#D8E31E', swatch: '#D8E31E' },
  { id: 'racing-red', label: 'Racing Red', hex: '#C8141A', swatch: '#D7141A' },
  { id: 'gulf-blue', label: 'Gulf Heritage Blue', hex: '#4AA8D8', swatch: '#4AA8D8' },
] as const;

function playRevBurstSound(): void {
  if (INTRO_MEDIA.manifest.hasRevAudio) {
    const audio = new Audio(INTRO_MEDIA.audio.revUrl);
    audio.volume = 0.65;
    void audio.play().catch(() => undefined);
    return;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    sub.type = 'triangle';
    filter.type = 'lowpass';
    filter.Q.value = 4.2;

    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(58, now);
    osc.frequency.exponentialRampToValueAtTime(215, now + 0.34);
    osc.frequency.exponentialRampToValueAtTime(72, now + 1.05);

    sub.frequency.setValueAtTime(29, now);
    sub.frequency.exponentialRampToValueAtTime(108, now + 0.34);
    sub.frequency.exponentialRampToValueAtTime(36, now + 1.05);

    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 0.32);
    filter.frequency.exponentialRampToValueAtTime(220, now + 1.05);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 1.15);
    sub.stop(now + 1.15);
    window.setTimeout(() => void ctx.close(), 1250);
  } catch {
    // Ignore audio context errors
  }
}

export function M4HeroShowcase({
  capabilities,
  onShopCars,
  onExploreFeatured,
}: M4HeroShowcaseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedColor, setSelectedColor] = useState<(typeof PAINT_SWATCHES)[number]>(PAINT_SWATCHES[0]);
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [isRevving, setIsRevving] = useState(false);

  const colorRef = useRef(selectedColor.hex);
  const headlightsRef = useRef(headlightsOn);
  const revPulseRef = useRef(0);

  useEffect(() => {
    colorRef.current = selectedColor.hex;
  }, [selectedColor]);

  useEffect(() => {
    headlightsRef.current = headlightsOn;
  }, [headlightsOn]);

  const useWebGL = capabilities.webglSupported && !capabilities.reducedMotion && capabilities.tier !== 'lite';

  useEffect(() => {
    if (!useWebGL) return;
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let disposeRig: (() => void) | null = null;

    const init = async () => {
      try {
        const rig = await createBmwM4IntroRig(capabilities.tier, () => undefined);
        if (cancelled) {
          rig.dispose();
          return;
        }
        disposeRig = rig.dispose;

        // Position M4 centered in studio showroom
        rig.carRoot.position.set(0, 0, 0);
        rig.carRoot.rotation.set(0, 0.55, 0);
        rig.camera.position.set(4.1, 1.65, 5.1);

        // Exhaust flame cones for Rev button
        const flameGeo = new THREE.ConeGeometry(0.11, 0.58, 12);
        flameGeo.rotateX(-Math.PI / 2);
        const flameMat = new THREE.MeshBasicMaterial({
          color: 0xff9f1c,
          transparent: true,
          opacity: 0,
        });
        const flameLeft = new THREE.Mesh(flameGeo, flameMat);
        flameLeft.position.set(-0.5, 0.34, -2.52);
        const flameRight = new THREE.Mesh(flameGeo, flameMat);
        flameRight.position.set(0.5, 0.34, -2.52);
        const exhaustLight = new THREE.PointLight(0xff5500, 0, 4.5, 2);
        exhaustLight.position.set(0, 0.36, -2.6);
        rig.carRoot.add(flameLeft, flameRight, exhaustLight);

        renderer = new THREE.WebGLRenderer({
          antialias: capabilities.tier === 'high',
          powerPreference: 'high-performance',
          alpha: false,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, capabilities.tier === 'high' ? 2 : 1.5));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.22;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        controls = new OrbitControls(rig.camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.enableZoom = false; // Never hijack page scroll
        controls.enablePan = false;
        controls.minPolarAngle = Math.PI / 4;
        controls.maxPolarAngle = Math.PI / 2.18;
        controls.target.set(0, 0.65, 0);

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || 520;
          rig.camera.aspect = w / h;
          rig.camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        handleResize();
        window.addEventListener('resize', handleResize);

        // Cache primary paint materials for live colour switching
        const paintMaterials: THREE.MeshPhysicalMaterial[] = [];
        rig.carRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshPhysicalMaterial) {
            if (obj.material.clearcoat > 0.5 && !obj.material.transparent) {
              paintMaterials.push(obj.material);
            }
          }
        });

        let lastColorApplied = '';
        let lastTime = performance.now();

        const animate = (now: number) => {
          if (cancelled) return;
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          if (lastColorApplied !== colorRef.current) {
            lastColorApplied = colorRef.current;
            paintMaterials.forEach((mat) => {
              mat.color.set(lastColorApplied);
            });
          }

          const lightsActive = headlightsRef.current;
          rig.headlightGlowMeshes.forEach((m) => {
            m.visible = lightsActive;
          });
          rig.taillightGlowMeshes.forEach((m) => {
            m.visible = lightsActive;
          });
          rig.headlightSpots.forEach((spot) => {
            spot.intensity = lightsActive ? 19 : 0;
          });

          if (revPulseRef.current > 0.01) {
            revPulseRef.current = Math.max(0, revPulseRef.current - dt * 1.45);
            const pulse = revPulseRef.current;
            const flicker = 0.72 + Math.random() * 0.45;
            flameMat.opacity = Math.min(0.95, pulse * flicker);
            const scaleZ = 0.65 + pulse * 0.9 * flicker;
            flameLeft.scale.set(1, 1, scaleZ);
            flameRight.scale.set(1, 1, scaleZ);
            exhaustLight.intensity = pulse * 6 * flicker;
            rig.carRoot.position.y = Math.sin(now * 0.08) * 0.012 * pulse;
            rig.rearWheels.forEach((w) => {
              w.rotation.x += dt * 16 * pulse;
            });
          } else {
            flameMat.opacity = 0;
            exhaustLight.intensity = 0;
            rig.carRoot.position.y = 0;
          }

          controls?.update();
          renderer?.render(rig.scene, rig.camera);
          rafId = window.requestAnimationFrame(animate);
        };

        rafId = window.requestAnimationFrame(animate);

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch {
        // Silent fallback if WebGL fails
      }
    };

    const cleanup = init();
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      void cleanup;
      controls?.dispose();
      disposeRig?.();
      renderer?.dispose();
    };
  }, [useWebGL, capabilities.tier]);

  const handleRev = () => {
    revPulseRef.current = 1;
    setIsRevving(true);
    playRevBurstSound();
    window.setTimeout(() => setIsRevving(false), 950);
  };

  return (
    <section
      id="hero"
      aria-label="AUTO SPEEDZ Hero Showroom"
      style={{
        position: 'relative',
        minHeight: 'min(92vh, 840px)',
        backgroundColor: '#090B0E',
        borderBottom: '1px solid rgba(217, 221, 225, 0.1)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background 3D Canvas or Studio Fallback */}
      {useWebGL ? (
        <div
          ref={mountRef}
          aria-label="Interactive 3D BMW M4 — drag to rotate"
          style={{
            position: 'absolute',
            inset: 0,
            cursor: 'grab',
            zIndex: 1,
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            opacity: 0.42,
          }}
        >
          <SmartImage
            src={INTRO_MEDIA.bmwHeroFallbackUrl}
            alt="88RC BMW M4 RC Drift Car"
            eager
            style={{ objectPosition: 'center' }}
          />
        </div>
      )}

      {/* Atmospheric vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
          background:
            'linear-gradient(90deg, rgba(9, 11, 14, 0.92) 0%, rgba(9, 11, 14, 0.62) 45%, rgba(9, 11, 14, 0.25) 100%), linear-gradient(180deg, rgba(9, 11, 14, 0.35) 0%, transparent 35%, rgba(23, 27, 33, 0.95) 100%)',
        }}
      />

      {/* Foreground Content + 3D Control Deck */}
      <div
        className="section-shell"
        style={{
          position: 'relative',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 'min(82vh, 740px)',
          pointerEvents: 'none',
        }}
      >
        <div style={{ maxWidth: '580px', paddingTop: '3.5rem', pointerEvents: 'auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '999px',
              background: 'rgba(215, 20, 26, 0.16)',
              border: '1px solid rgba(215, 20, 26, 0.5)',
              color: BRAND_COLORS.white,
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={13} color={BRAND_COLORS.orange} />
            <span>{BUSINESS_INFO.tagline}</span>
          </div>

          <h1
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(2.6rem, 6.4vw, 5.2rem)',
              lineHeight: 0.94,
              color: BRAND_COLORS.white,
            }}
          >
            FUEL YOUR{' '}
            <span style={{ color: BRAND_COLORS.orange }}>PASSION.</span>
          </h1>

          <p
            style={{
              margin: '1rem 0 1.85rem',
              fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)',
              color: BRAND_COLORS.smoke,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            {BUSINESS_INFO.heroSubheadline} — RC Drift, Collector Die-Cast, Formula RC &amp; Framed Automotive Art.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <button type="button" onClick={onShopCars} className="btn-primary-racing focus-ring">
              <span>Shop Cars</span>
              <ArrowDown size={17} />
            </button>
            <button
              type="button"
              onClick={onExploreFeatured}
              className="btn-secondary-asphalt focus-ring"
            >
              <span>Discover 88RC BMW M4</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D M4 Controls Bar */}
        <div
          style={{
            marginTop: '2.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            padding: '0.9rem 1.15rem',
            borderRadius: '12px',
            background: 'rgba(13, 16, 20, 0.82)',
            border: '1px solid rgba(217, 221, 225, 0.16)',
            backdropFilter: 'blur(10px)',
            pointerEvents: 'auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: BRAND_COLORS.smoke,
              }}
            >
              {useWebGL ? 'Drag 3D M4 to Rotate · Paint:' : 'M4 Studio Finish:'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {PAINT_SWATCHES.map((swatch) => {
                const active = swatch.id === selectedColor.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={`Select paint colour ${swatch.label}`}
                    aria-pressed={active}
                    title={swatch.label}
                    onClick={() => setSelectedColor(swatch)}
                    className="focus-ring"
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: swatch.swatch,
                      border: active ? `2.5px solid ${BRAND_COLORS.orange}` : '1.5px solid rgba(255,255,255,0.35)',
                      cursor: 'pointer',
                      transform: active ? 'scale(1.14)' : 'scale(1)',
                      transition: 'transform 150ms ease',
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setHeadlightsOn((v) => !v)}
              aria-pressed={headlightsOn}
              className="intro-glass-pill focus-ring"
            >
              {headlightsOn ? (
                <Lightbulb size={15} color={BRAND_COLORS.orange} />
              ) : (
                <LightbulbOff size={15} />
              )}
              <span>Headlights {headlightsOn ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={handleRev}
              className="intro-glass-pill intro-glass-pill--accent focus-ring"
              style={{
                borderColor: isRevving ? BRAND_COLORS.orange : undefined,
              }}
            >
              <Flame size={15} color={BRAND_COLORS.orange} />
              <span>{isRevving ? 'Revving!' : 'Rev Engine'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
