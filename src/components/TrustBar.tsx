import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { FiUsers, FiHome, FiAward, FiUserCheck, FiStar } from 'react-icons/fi';

const stats = [
  { icon: FiUsers, number: 6000, suffix: '+', label: 'Happy Clients' },
  { icon: FiHome, number: 5000, suffix: '+', label: 'Properties Sold' },
  { icon: FiAward, number: 20, suffix: '+', label: 'Years Experience' },
  { icon: FiUserCheck, number: 30, suffix: '+', label: 'Expert Team' },
  { icon: FiStar, number: 100, suffix: '%', label: 'Client Focus' },
];

export default function TrustBar() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="trust"
      ref={ref}
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0f2040 50%, #0a1628 100%)',
        borderTop: '1px solid rgba(201,146,42,0.3)',
        borderBottom: '1px solid rgba(201,146,42,0.3)',
        padding: '0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '200px',
        background: 'radial-gradient(ellipse, rgba(201,146,42,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury" style={{ position: 'relative' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0',
        }}
          className="trust-grid"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                style={{
                  padding: '36px 20px',
                  textAlign: 'center',
                  borderRight: i < stats.length - 1 ? '1px solid rgba(201,146,42,0.15)' : 'none',
                  position: 'relative',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s ease ${i * 0.1}s`,
                }}
              >
                {/* Icon */}
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '12px',
                }}>
                  <Icon size={22} color="#c9922a" />
                </div>

                {/* Number */}
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  fontWeight: '700',
                  lineHeight: '1',
                  marginBottom: '8px',
                  background: 'linear-gradient(135deg, #f5d07a 0%, #c9922a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {inView ? (
                    <CountUp end={stat.number} duration={2.5} delay={i * 0.2} />
                  ) : '0'}
                  {stat.suffix}
                </div>

                {/* Label */}
                <div style={{
                  fontSize: '10px', fontWeight: '700',
                  letterSpacing: '2.5px', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.55)',
                }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .trust-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .trust-grid > div {
            border-right: none !important;
            border-bottom: 1px solid rgba(201,146,42,0.15) !important;
          }
        }
        @media (max-width: 560px) {
          .trust-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .trust-grid > div {
            padding: 28px 16px !important;
          }
        }
        @media (max-width: 360px) {
          .trust-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
