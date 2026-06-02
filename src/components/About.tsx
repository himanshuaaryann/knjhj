import { useInView } from 'react-intersection-observer';
import { FiCheck } from 'react-icons/fi';

const pillars = [
  'Real Estate Specialists',
  'Property Consultants',
  'Land Experts',
  'Investment Advisors',
  'Construction Professionals',
  'Legal Documentation Support',
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" className="section-padding" style={{ background: '#0a1628', position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />

      <div className="container-luxury" ref={ref}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center',
        }} className="about-grid">
          {/* Image Side */}
          <div style={{
            position: 'relative',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-50px)',
            transition: 'all 0.9s ease',
          }}>
            {/* Main Image */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img
                src="https://images.pexels.com/photos/6875530/pexels-photo-6875530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=700"
                alt="Thakral Properties"
                style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(2,8,23,0.3), transparent)',
              }} />
            </div>

            {/* Floating stat card */}
            <div style={{
              position: 'absolute', bottom: '-30px', right: '-30px',
              background: 'linear-gradient(135deg, #0f2040, #0a1628)',
              border: '1px solid rgba(201,146,42,0.35)',
              padding: '28px 32px',
              backdropFilter: 'blur(20px)',
              zIndex: 2,
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '54px', fontWeight: '700', lineHeight: '1',
                background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>20+</div>
              <div style={{
                fontSize: '10px', fontWeight: '700', letterSpacing: '3px',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)',
                marginTop: '4px',
              }}>Years of Trust</div>
            </div>

            {/* Gold border accent */}
            <div style={{
              position: 'absolute', top: '-12px', left: '-12px',
              width: '60px', height: '60px',
              borderTop: '2px solid #c9922a',
              borderLeft: '2px solid #c9922a',
              pointerEvents: 'none',
            }} />
          </div>

          {/* Content Side */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(50px)',
            transition: 'all 0.9s ease 0.2s',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>Our Story</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4vw, 52px)', marginBottom: '20px' }}>
              Two Decades of Building{' '}
              <span className="gold-text-static">Dreams</span>
            </h2>
            <div className="section-divider" style={{ marginBottom: '24px' }} />

            <p className="section-subtitle" style={{ marginBottom: '20px' }}>
              Thakral Real Estate & Construction has been Panipat's most trusted name in property
              and construction for over two decades. Founded on the principles of transparency,
              integrity, and excellence, we've helped thousands of families, investors, and
              businesses achieve their property goals.
            </p>

            <p className="section-subtitle" style={{ marginBottom: '36px' }}>
              From first-time homebuyers to seasoned investors, from small plots to large
              commercial developments — our expertise spans every segment of the real estate
              market, backed by deep local knowledge and a commitment to client success.
            </p>

            {/* Pillars */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '40px',
            }}>
              {pillars.map((pillar) => (
                <div key={pillar} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '22px', height: '22px', background: 'rgba(201,146,42,0.15)',
                    border: '1px solid rgba(201,146,42,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <FiCheck size={11} color="#c9922a" />
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.5px' }}>
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold"
            >
              Connect With Us
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
          }
          .about-grid > div:first-child {
            margin-bottom: 30px;
          }
        }
      `}</style>
    </section>
  );
}
