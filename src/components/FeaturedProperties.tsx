import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiPhone, FiArrowRight } from 'react-icons/fi';

const featured = [
  {
    title: 'Signature Villa Estate',
    location: 'TDI City, Panipat',
    type: 'Luxury Villa',
    size: '500 Sq Yd',
    bedrooms: '5 BHK',
    features: 'Private Pool · Gated Community · Premium Finish',
    image: 'https://images.pexels.com/photos/36945576/pexels-photo-36945576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900',
    isLarge: true,
  },
  {
    title: 'Premium Builder Floor',
    location: 'Model Town, Panipat',
    type: 'Residential',
    size: '250 Sq Yd',
    bedrooms: '3 BHK',
    features: 'Modular Kitchen · Car Parking · Ready to Move',
    image: 'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    isLarge: false,
  },
  {
    title: 'Commercial Investment Space',
    location: 'GT Road, Panipat',
    type: 'Commercial',
    size: '2000 Sq Ft',
    bedrooms: 'Ground + First',
    features: 'Prime Location · High Returns · Verified Title',
    image: 'https://images.pexels.com/photos/37098149/pexels-photo-37098149.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    isLarge: false,
  },
];

export default function FeaturedProperties() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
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
          display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end',
          justifyContent: 'space-between', gap: '24px', marginBottom: '50px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div>
            <div className="section-label" style={{ marginBottom: '16px' }}>Handpicked For You</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4.5vw, 54px)' }}>
              Featured <span className="gold-text-static">Properties</span>
            </h2>
            <div className="section-divider" style={{ marginTop: '16px' }} />
          </div>
          <button onClick={scrollToContact} className="btn-outline-gold">
            View All <FiArrowRight size={14} />
          </button>
        </div>

        {/* Cinematic Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr',
          gridTemplateRows: 'auto',
          gap: '24px',
        }} className="featured-main-grid">
          {/* Large Featured */}
          <div
            className="property-card"
            style={{
              gridRow: '1',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 0.9s ease',
            }}
          >
            <div className="card-image" style={{ height: '380px', position: 'relative' }}>
              <img src={featured[0].image} alt={featured[0].title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div className="img-overlay" />

              {/* Overlay Content */}
              <div style={{
                position: 'absolute', top: '20px', left: '20px',
                padding: '6px 14px',
                background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                color: '#020817', fontSize: '10px', fontWeight: '800',
                letterSpacing: '2px', textTransform: 'uppercase',
              }}>
                FEATURED
              </div>
              <div style={{
                position: 'absolute', top: '20px', right: '20px',
                padding: '6px 14px',
                background: 'rgba(2,8,23,0.85)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(201,146,42,0.3)',
                color: '#f5d07a', fontSize: '10px', fontWeight: '700',
                letterSpacing: '1.5px', textTransform: 'uppercase',
              }}>
                {featured[0].type}
              </div>

              {/* Location */}
              <div style={{
                position: 'absolute', bottom: '20px', left: '20px',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}>
                <FiMapPin size={13} color="#c9922a" />
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>
                  {featured[0].location}
                </span>
              </div>
            </div>

            <div style={{ padding: '28px' }}>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '26px', fontWeight: '700', color: '#fff',
                marginBottom: '8px', lineHeight: '1.3',
              }}>
                {featured[0].title}
              </h3>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '20px',
                marginBottom: '16px',
              }}>
                {[featured[0].size, featured[0].bedrooms].map(f => (
                  <span key={f} style={{ fontSize: '12px', color: '#c9922a', fontWeight: '600', letterSpacing: '1px' }}>{f}</span>
                ))}
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginBottom: '24px' }}>{featured[0].features}</p>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{
                  padding: '10px 16px',
                  background: 'rgba(201,146,42,0.08)',
                  border: '1px solid rgba(201,146,42,0.2)',
                }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '2px', color: '#c9922a', textTransform: 'uppercase' }}>
                    Contact For Pricing
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={scrollToContact} className="btn-gold" style={{ fontSize: '11px', padding: '11px 20px' }}>
                    <FiPhone size={12} /> Inquire
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {featured.slice(1).map((prop, i) => (
              <div
                key={prop.title}
                className="property-card"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateX(0)' : 'translateX(40px)',
                  transition: `all 0.9s ease ${(i + 1) * 0.15}s`,
                }}
              >
                <div className="card-image" style={{ height: '180px', position: 'relative' }}>
                  <img src={prop.image} alt={prop.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div className="img-overlay" />
                  <div style={{
                    position: 'absolute', top: '12px', left: '12px',
                    padding: '4px 10px',
                    background: 'rgba(2,8,23,0.85)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(201,146,42,0.3)',
                    color: '#f5d07a', fontSize: '9px', fontWeight: '700',
                    letterSpacing: '1.5px', textTransform: 'uppercase',
                  }}>
                    {prop.type}
                  </div>
                  <div style={{
                    position: 'absolute', bottom: '12px', left: '12px',
                    display: 'flex', alignItems: 'center', gap: '5px',
                  }}>
                    <FiMapPin size={11} color="#c9922a" />
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: '500' }}>{prop.location}</span>
                  </div>
                </div>

                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '20px', fontWeight: '600', color: '#fff',
                    marginBottom: '8px', lineHeight: '1.3',
                  }}>
                    {prop.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '14px', marginBottom: '12px' }}>
                    {[prop.size, prop.bedrooms].map(f => (
                      <span key={f} style={{ fontSize: '11px', color: '#c9922a', fontWeight: '600' }}>{f}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '1.5px', color: '#c9922a', textTransform: 'uppercase' }}>
                      Contact For Pricing
                    </span>
                    <button onClick={scrollToContact} className="btn-gold" style={{ fontSize: '10px', padding: '9px 16px' }}>
                      <FiPhone size={11} /> Inquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .featured-main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
