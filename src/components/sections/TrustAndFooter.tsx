import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Instagram,
  Mail,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../config/business';
import { BRAND_COLORS } from '../../config/media';

interface TrustAndFooterProps {
  onReplayIntro: () => void;
}

const TRUST_PILLARS = [
  {
    title: 'Direct WhatsApp Assistance',
    detail: `Enquire directly with ${BUSINESS_INFO.brandName} at ${BUSINESS_INFO.whatsappDisplay} for availability, pricing, and ordering guidance.`,
  },
  {
    title: 'Clear Product Transparency',
    detail: 'RC drift cars, non-RC die-cast collectibles, multi-car packs, and 3D display frames are clearly labelled with verified product specs.',
  },
  {
    title: 'Curated Miniature Collections',
    detail: 'Explore Mini RC Drift, 1:64 Die-Cast Collectibles, Formula RC, Complete 5-Car Packs, and Framed Wall Art in one showroom.',
  },
  {
    title: 'Organised Enquiry Bag & Dream Garage',
    detail: 'Save favourites, select quantities, and generate one structured WhatsApp enquiry without creating an account.',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: 'How do I order a miniature car from AUTO SPEEDZ?',
    a: 'Browse the Garage, open any product, select your quantity or add multiple items to your Shopping Bag or Dream Garage, and tap Buy Now / Review WhatsApp Enquiry. Your pre-filled enquiry opens directly with AUTO SPEEDZ on WhatsApp (+91 96328 61086).',
  },
  {
    q: 'Why do some cars show "Enquire for Price"?',
    a: 'For items where a fixed MRP has not yet been published in the catalogue, AUTO SPEEDZ displays "Enquire for Price" instead of guessing or fabricating prices. Tap Enquire to request the current price directly on WhatsApp.',
  },
  {
    q: 'What is the difference between RC Cars and Die-Cast Collectibles?',
    a: 'RC Cars (such as the 88RC BMW M4 RC Drift Car, Mini RC Drift models, and TRASPED Formula RC) include remote-control hardware and motors. Die-Cast Collectibles and the 3D Display Frame are non-remote-controlled display models.',
  },
  {
    q: 'Can I buy a single car from the Ferrari Pack of 5 or Formula 1 Pack of 5?',
    a: 'No. Both the Hot Wheels Ferrari Pack of 5 and the Formula 1 Pack of 5 are offered strictly as complete packs of five cars only.',
  },
  {
    q: 'How are payment and delivery arrangements confirmed?',
    a: 'Opening WhatsApp sends your product enquiry only. Current availability, payment options, and delivery arrangements are confirmed directly with you by AUTO SPEEDZ during the WhatsApp conversation.',
  },
] as const;

export function TrustAndFooter({ onReplayIntro }: TrustAndFooterProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* Customer Journey + Why AUTO SPEEDZ? + FAQ */}
      <section
        id="why-auto-speedz"
        aria-label="Why AUTO SPEEDZ and Frequently Asked Questions"
        style={{
          backgroundColor: '#13171E',
          borderBottom: '1px solid rgba(217, 221, 225, 0.1)',
        }}
      >
        <div className="section-shell">
          {/* 5-Step Journey Banner */}
          <div
            style={{
              padding: '1.15rem 1.35rem',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(217, 221, 225, 0.12)',
              marginBottom: '3rem',
            }}
          >
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: BRAND_COLORS.orange,
                marginBottom: '0.55rem',
              }}
            >
              SIMPLE ORDERING FLOW
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(0.92rem, 2.1vw, 1.18rem)',
                letterSpacing: '0.06em',
                color: BRAND_COLORS.white,
              }}
            >
              DISCOVER <span style={{ color: BRAND_COLORS.orange }}>→</span> EXPLORE{' '}
              <span style={{ color: BRAND_COLORS.orange }}>→</span> SELECT{' '}
              <span style={{ color: BRAND_COLORS.orange }}>→</span> ENQUIRE{' '}
              <span style={{ color: BRAND_COLORS.orange }}>→</span> CONFIRM WITH AUTO SPEEDZ
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
            }}
          >
            {/* Left: Why AUTO SPEEDZ & About */}
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: BRAND_COLORS.red,
                }}
              >
                ABOUT &amp; CUSTOMER CONFIDENCE
              </span>
              <h2
                className="font-display"
                style={{ margin: '0.25rem 0 1rem', fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
              >
                WHY <span style={{ color: BRAND_COLORS.orange }}>AUTO SPEEDZ?</span>
              </h2>
              <p style={{ margin: '0 0 1.4rem', color: BRAND_COLORS.smoke, lineHeight: 1.6 }}>
                AUTO SPEEDZ is a dedicated miniature automotive showroom built for enthusiasts who appreciate both high-speed desktop RC drifting and finely detailed die-cast collectibles.
              </p>

              <div style={{ display: 'grid', gap: '0.85rem' }}>
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      padding: '0.95rem 1.05rem',
                      borderRadius: '10px',
                      background: '#1B2028',
                      borderLeft: `3px solid ${BRAND_COLORS.orange}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <ShieldCheck size={16} color={BRAND_COLORS.orange} />
                      <span>{pillar.title}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.5, color: BRAND_COLORS.smoke }}>
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: FAQ Accordion */}
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: BRAND_COLORS.orange,
                }}
              >
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2
                className="font-display"
                style={{ margin: '0.25rem 0 1.25rem', fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)' }}
              >
                ORDERING &amp; <span style={{ color: BRAND_COLORS.red }}>HELP</span>
              </h2>

              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.q}
                      style={{
                        borderRadius: '10px',
                        background: '#1B2028',
                        border: '1px solid rgba(217, 221, 225, 0.14)',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="focus-ring"
                        style={{
                          width: '100%',
                          padding: '0.95rem 1.05rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          background: 'transparent',
                          border: 'none',
                          color: BRAND_COLORS.white,
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <ChevronUp size={17} color={BRAND_COLORS.orange} />
                        ) : (
                          <ChevronDown size={17} color={BRAND_COLORS.smoke} />
                        )}
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            padding: '0 1.05rem 1rem',
                            fontSize: '0.88rem',
                            lineHeight: 1.55,
                            color: BRAND_COLORS.smoke,
                          }}
                        >
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Cinematic Footer */}
      <footer
        id="contact-auto-speedz"
        aria-label="Contact AUTO SPEEDZ and Footer"
        style={{
          background: 'linear-gradient(180deg, #0D1015 0%, #07090C 100%)',
        }}
      >
        <div className="section-shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '2rem',
              paddingBottom: '2.5rem',
              borderBottom: '1px solid rgba(217, 221, 225, 0.12)',
            }}
          >
            <div>
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="AUTO SPEEDZ"
                style={{ width: '168px', height: 'auto', borderRadius: '6px', marginBottom: '0.9rem' }}
              />
              <div className="font-display" style={{ fontSize: '1.35rem' }}>
                AUTO <span style={{ color: BRAND_COLORS.orange }}>SPEEDZ</span>
              </div>
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.86rem', color: BRAND_COLORS.smoke, letterSpacing: '0.08em' }}>
                {BUSINESS_INFO.tagline}
              </p>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.85rem', fontSize: '0.82rem', letterSpacing: '0.16em', color: BRAND_COLORS.orange, textTransform: 'uppercase' }}>
                Explore Collections
              </h3>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <li><a href="#signature-m4" style={{ color: BRAND_COLORS.smoke, textDecoration: 'none' }}>88RC BMW M4 RC Drift</a></li>
                <li><a href="#garage" style={{ color: BRAND_COLORS.smoke, textDecoration: 'none' }}>Mini RC Drift &amp; Die-Cast</a></li>
                <li><a href="#garage" style={{ color: BRAND_COLORS.smoke, textDecoration: 'none' }}>Formula RC &amp; Car Packs</a></li>
                <li><a href="#limited-and-coming-soon" style={{ color: BRAND_COLORS.smoke, textDecoration: 'none' }}>Availability &amp; Upcoming Drops</a></li>
              </ul>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.85rem', fontSize: '0.82rem', letterSpacing: '0.16em', color: BRAND_COLORS.orange, textTransform: 'uppercase' }}>
                Contact AUTO SPEEDZ
              </h3>
              <div style={{ display: 'grid', gap: '0.7rem', fontSize: '0.9rem' }}>
                <a
                  href={buildWhatsAppUrl(`Hello ${BUSINESS_INFO.brandName}! I would like to enquire about your miniature cars.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: BRAND_COLORS.white, textDecoration: 'none' }}
                >
                  <MessageCircle size={17} color={BRAND_COLORS.orange} />
                  <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: BRAND_COLORS.white, textDecoration: 'none' }}
                >
                  <Instagram size={17} color={BRAND_COLORS.red} />
                  <span>Instagram: {BUSINESS_INFO.instagramHandle}</span>
                </a>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: BRAND_COLORS.smoke }}>
                  <Mail size={17} color={BRAND_COLORS.orange} />
                  <span>Email: {BUSINESS_INFO.emailDisplay}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '0.82rem',
              color: BRAND_COLORS.smoke,
            }}
          >
            <span>© {new Date().getFullYear()} {BUSINESS_INFO.brandName}. {BUSINESS_INFO.heroSubheadline}</span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="btn-secondary-asphalt focus-ring"
              style={{ padding: '0.45rem 0.8rem', fontSize: '0.76rem' }}
            >
              <RotateCcw size={13} />
              <span>Replay Intro Experience</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
