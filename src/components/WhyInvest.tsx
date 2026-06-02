import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiTrendingUp, FiShield, FiCompass, FiCheckCircle, FiUsers, FiStar, FiZap } from 'react-icons/fi';

const benefits = [
  {
    icon: FiMapPin,
    title: 'Prime Locations',
    desc: 'Strategically located properties in Panipat\'s most sought-after areas with maximum appreciation potential.',
  },
  {
    icon: FiTrendingUp,
    title: 'High Appreciation',
    desc: 'Properties in verified high-growth corridors delivering superior returns on investment.',
  },
  {
    icon: FiShield,
    title: 'Verified Documentation',
    desc: 'Every property undergoes thorough legal due diligence. Zero disputes, zero hassles.',
  },
  {
    icon: FiCompass,
    title: 'Investment Guidance',
    desc: 'Expert advisors help you identify the right opportunities aligned with your investment goals.',
  },
  {
    icon: FiCheckCircle,
    title: 'Transparent Deals',
    desc: 'Complete transparency at every step. No hidden charges, no surprises, just pure value.',
  },
  {
    icon: FiUsers,
    title: 'Professional Support',
    desc: 'Dedicated relationship managers support you from search to possession and beyond.',
  },
  {
    icon: FiStar,
    title: 'Local Market Expertise',
    desc: '20+ years of deep Panipat market knowledge translating into better deals for you.',
  },
  {
    icon: FiZap,
    title: 'Quick Processing',
    desc: 'Fast-track documentation and approvals with our network of legal and financial partners.',
  },
];

export default function WhyInvest() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="why-invest"
      className="section-padding"
      style={{
        background: 'linear-gradient(180deg, #0a1628 0%, #020817 100%)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Decorative background */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />

      <div className="container-luxury" ref={ref}>
        {/* Section Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', marginBottom: '80px',
        }} className="why-header-grid">
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-40px)',
            transition: 'all 0.8s ease',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>Investment Excellence</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4.5vw, 54px)', marginBottom: '20px' }}>
              Why Invest With{' '}
              <span className="gold-text-static">Thakral</span>
            </h2>
            <div className="section-divider" />
            <p className="section-subtitle" style={{ marginTop: '20px' }}>
              We don't just sell properties. We build wealth, create legacies, and deliver
              investment outcomes that stand the test of time.
            </p>
          </div>

          <div style={{
            position: 'relative',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <div style={{
              background: 'rgba(201,146,42,0.06)',
              border: '1px solid rgba(201,146,42,0.2)',
              padding: '40px',
              position: 'relative',
            }}>
              {/* Corner accents */}
              {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
                <div key={pos} style={{
                  position: 'absolute',
                  ...(pos.includes('top') ? { top: '-1px' } : { bottom: '-1px' }),
                  ...(pos.includes('left') ? { left: '-1px' } : { right: '-1px' }),
                  width: '20px', height: '20px',
                  borderTop: pos.includes('top') ? '2px solid #c9922a' : 'none',
                  borderBottom: pos.includes('bottom') ? '2px solid #c9922a' : 'none',
                  borderLeft: pos.includes('left') ? '2px solid #c9922a' : 'none',
                  borderRight: pos.includes('right') ? '2px solid #c9922a' : 'none',
                }} />
              ))}
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(18px, 2.5vw, 26px)',
                fontStyle: 'italic', color: 'rgba(255,255,255,0.85)',
                lineHeight: '1.7', marginBottom: '24px',
              }}>
                "Our mission is simple: to help every client make the most informed, profitable, and life-changing property decision."
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: '700', color: '#020817',
                }}>V</div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px', color: '#f5d07a' }}>Mr. Vikas Thakral</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Founder & Director</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(201,146,42,0.1)',
          border: '1px solid rgba(201,146,42,0.1)',
        }} className="benefits-grid">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                style={{
                  padding: '36px 28px',
                  background: '#020817',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${i * 0.08}s`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(201,146,42,0.06)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = '#020817';
                }}
              >
                <div style={{
                  width: '50px', height: '50px',
                  background: 'rgba(201,146,42,0.1)',
                  border: '1px solid rgba(201,146,42,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '20px', transition: 'all 0.3s ease',
                }}>
                  <Icon size={22} color="#c9922a" />
                </div>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '20px', fontWeight: '600',
                  color: '#ffffff', marginBottom: '12px', lineHeight: '1.3',
                }}>
                  {benefit.title}
                </h3>
                <p style={{
                  fontSize: '13px', color: 'rgba(255,255,255,0.55)',
                  lineHeight: '1.7', margin: 0,
                }}>
                  {benefit.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .why-header-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .benefits-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
