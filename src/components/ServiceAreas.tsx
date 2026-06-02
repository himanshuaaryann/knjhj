import { useInView } from 'react-intersection-observer';
import { FiMapPin } from 'react-icons/fi';

const areas = [
  { name: 'Geeta Colony', desc: 'Prime residential hub', highlight: true },
  { name: 'Model Town', desc: 'Elite address', highlight: true },
  { name: 'HUDA Sectors', desc: 'Government approved', highlight: false },
  { name: 'TDI City', desc: 'Modern township', highlight: true },
  { name: 'Ansal Township', desc: 'Premium development', highlight: false },
  { name: 'Eldeco Colony', desc: 'Established community', highlight: false },
  { name: 'GT Road Corridor', desc: 'Commercial hotspot', highlight: true },
  { name: 'Industrial Area', desc: 'Investment zone', highlight: false },
  { name: 'Railway Road', desc: 'Central location', highlight: false },
  { name: 'Across Panipat', desc: 'Complete coverage', highlight: true },
];

export default function ServiceAreas() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="areas"
      className="section-padding"
      style={{ background: '#0a1628', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />

      <div className="container-luxury">
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '70px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>Where We Operate</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4.5vw, 54px)', marginBottom: '20px' }}>
            Service <span className="gold-text-static">Areas</span> Across Panipat
          </h2>
          <div className="gold-divider" style={{ width: '80px', margin: '0 auto 20px' }} />
          <p className="section-subtitle" style={{ maxWidth: '560px', margin: '0 auto' }}>
            With deep roots across Panipat's key localities, we know every neighborhood,
            every lane, and every opportunity available.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'start',
        }} className="areas-main-grid">
          {/* Left: Map Placeholder + Image */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-40px)',
            transition: 'all 0.8s ease',
          }}>
            {/* Google Maps Embed */}
            <div style={{
              width: '100%', height: '420px', position: 'relative', overflow: 'hidden',
              border: '1px solid rgba(201,146,42,0.2)',
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112090.11012434766!2d76.9067!3d29.3909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ddd8765f54a77%3A0xa43d8e4e5e3a7e1e!2sPanipat%2C%20Haryana!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Panipat Location Map"
              />
            </div>

            {/* Coverage badge */}
            <div style={{
              marginTop: '20px',
              padding: '20px 24px',
              background: 'rgba(201,146,42,0.06)',
              border: '1px solid rgba(201,146,42,0.2)',
              display: 'flex', alignItems: 'center', gap: '16px',
            }}>
              <FiMapPin size={24} color="#c9922a" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: '600', color: '#fff' }}>
                  Complete Panipat Coverage
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                  Near Mandir Road, Geeta Colony, Panipat, Haryana
                </div>
              </div>
            </div>
          </div>

          {/* Right: Area Cards */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px',
            }}>
              {areas.map((area, i) => (
                <div
                  key={area.name}
                  style={{
                    padding: '20px 18px',
                    background: area.highlight ? 'rgba(201,146,42,0.08)' : 'rgba(255,255,255,0.03)',
                    border: area.highlight ? '1px solid rgba(201,146,42,0.3)' : '1px solid rgba(255,255,255,0.07)',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(20px)',
                    transitionDelay: `${i * 0.07}s`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(201,146,42,0.1)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,146,42,0.4)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = area.highlight ? 'rgba(201,146,42,0.08)' : 'rgba(255,255,255,0.03)';
                    (e.currentTarget as HTMLElement).style.borderColor = area.highlight ? 'rgba(201,146,42,0.3)' : 'rgba(255,255,255,0.07)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <FiMapPin size={14} color={area.highlight ? '#c9922a' : 'rgba(255,255,255,0.3)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontSize: '16px', fontWeight: '600',
                        color: area.highlight ? '#f5d07a' : '#ffffff',
                        lineHeight: '1.2', marginBottom: '4px',
                      }}>
                        {area.name}
                      </div>
                      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        {area.desc}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: '28px', textAlign: 'center' }}>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Find Properties In Your Area
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .areas-main-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
