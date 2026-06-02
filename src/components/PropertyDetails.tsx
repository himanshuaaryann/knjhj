import { FiChevronLeft, FiMapPin, FiPhone } from 'react-icons/fi';
import { PropertyItem } from './Properties';

export default function PropertyDetails({ property, onBack }: { property: PropertyItem; onBack: () => void }) {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const featureList = property.detailFeatures ?? property.features;

  return (
    <section
      id="property-details"
      className="section-padding"
      style={{
        padding: '140px 0 80px',
        background: '#020817',
        position: 'relative',
        overflow: 'hidden',
        scrollMarginTop: '120px',
      }}
    >
      <div style={{
        position: 'absolute', top: '-180px', left: '-180px',
        width: '520px', height: '520px',
        background: 'radial-gradient(circle, rgba(201,146,42,0.05) 0%, transparent 72%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury" style={{ maxWidth: '860px', margin: '0 auto' }}>
        <button
          onClick={onBack}
          className="btn-outline-gold"
          style={{
            marginBottom: '40px',
            fontSize: '12px',
            padding: '12px 20px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <FiChevronLeft size={14} /> Back to Listings
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <div className="section-label" style={{ marginBottom: '16px' }}>Property Details</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(34px, 4vw, 48px)', marginBottom: '18px', lineHeight: '1.05' }}>
              {property.title}
            </h2>
            <div style={{ display: 'grid', gap: '12px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiMapPin size={16} color="#c9922a" />
                <span style={{ color: 'rgba(255,255,255,0.78)', fontSize: '14px', fontWeight: '500', letterSpacing: '0.5px' }}>
                  {property.location}
                </span>
              </div>
              {property.type && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#c9922a', fontSize: '12px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                    Property Type:
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.78)', fontSize: '14px', fontWeight: '500', letterSpacing: '0.5px' }}>
                    {property.type}
                  </span>
                </div>
              )}
            </div>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '15px', lineHeight: '1.9' }}>
              {property.description}
            </p>
          </div>

          <div style={{ padding: '32px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,146,42,0.12)' }}>
            <div style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: '#c9922a', marginBottom: '18px' }}>
              Property Features
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px', color: 'rgba(255,255,255,0.85)', fontSize: '14px', lineHeight: '1.8' }}>
              {featureList.map((feature) => (
                <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#c9922a', display: 'inline-block' }} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <button
              onClick={scrollToContact}
              className="btn-gold"
              style={{ width: '100%', fontSize: '12px', padding: '14px 18px', justifyContent: 'center' }}
            >
              Contact For Pricing
            </button>
            <button
              onClick={scrollToContact}
              className="btn-outline-gold"
              style={{ width: '100%', fontSize: '12px', padding: '14px 18px', justifyContent: 'center' }}
            >
              Inquire <FiPhone size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
