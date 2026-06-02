import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiMapPin, FiPhone } from 'react-icons/fi';

export type PropertyItem = {
  id: number;
  title: string;
  type: string;
  category: string;
  location: string;
  features: string[];
  detailFeatures?: string[];
  description?: string;
  image: string;
  badge: string;
};

interface PropertiesProps {
  onSelectProperty: (property: PropertyItem) => void;
}

const categories = ['All', 'Residential', 'Villas', 'Commercial', 'Plots', 'Agricultural'];

const properties: PropertyItem[] = [
  {
    id: 1,
    title: '111 Gaj Independent House with Shop',
    type: 'Residential + Commercial',
    category: 'Residential',
    location: 'Geeta Colony, Panipat',
    features: ['111 Gaj', 'Residential House', 'Ground Floor Shop'],
    detailFeatures: [
      '111 Gaj Plot Size',
      'Residential House',
      'Ground Floor Shop',
      'Suitable for Living & Business',
      'Prime Residential Location',
    ],
    description: 'A well-maintained 111 Gaj property located in Geeta Colony, Panipat. The property features a residential house along with a ground-floor commercial shop, making it suitable for both living and business purposes. Located in a developed neighborhood with easy access to local markets, schools, and essential amenities.',
    image: '/WhatsApp Image 2026-06-02 at 1.32.53 PM.jpeg',
    badge: 'Featured',
  },
  {
    id: 4,
    title: '160 Gaj Residential Plot',
    type: 'Residential Plot / Vacant Land',
    category: 'Plots',
    location: 'Geeta Colony, Panipat',
    features: ['160 Gaj Plot', 'Residential Area', 'Road Facing'],
    detailFeatures: [
      '160 Gaj Plot',
      'Residential Area',
      'Road Facing',
      'Surrounded by Existing Houses',
      'Suitable for New Construction',
      'Investment Opportunity',
    ],
    description: 'A 160 Gaj residential plot located in Geeta Colony, Panipat. The plot is surrounded by developed residential houses and has road access from the front side. Suitable for constructing an independent house, builder floor, or investment purposes.',
    image: '/WhatsApp Image 2026-06-02 at 1.33.11 PM.jpeg',
    badge: 'Hot Deal',
  },
  {
    id: 2,
    title: 'Builder Floor Apartment',
    type: 'Residential',
    category: 'Residential',
    location: 'Geeta Colony, Panipat',
    features: ['3 BHK', 'Modular Kitchen', 'Car Parking'],
    image: 'https://images.pexels.com/photos/8082229/pexels-photo-8082229.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'New',
  },
  {
    id: 3,
    title: 'Commercial Shop Complex',
    type: 'Commercial',
    category: 'Commercial',
    location: 'GT Road, Panipat',
    features: ['Ground Floor', 'High Footfall', 'Prime Location'],
    image: 'https://images.pexels.com/photos/3709404/pexels-photo-3709404.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Investment',
  },
  {
    id: 5,
    title: 'Luxury Modern Home',
    type: 'Residential',
    category: 'Residential',
    location: 'HUDA Sector, Panipat',
    features: ['5 BHK', 'Swimming Pool', 'Club House'],
    image: 'https://images.pexels.com/photos/10610731/pexels-photo-10610731.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Premium',
  },
  {
    id: 6,
    title: 'Agricultural Land',
    type: 'Agricultural',
    category: 'Agricultural',
    location: 'Outskirts, Panipat',
    features: ['5 Acres', 'Canal Irrigation', 'Road Access'],
    image: 'https://images.pexels.com/photos/36422828/pexels-photo-36422828.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Investment',
  },
  {
    id: 7,
    title: 'Investment Villa',
    type: 'Villa',
    category: 'Villas',
    location: 'Ansal, Panipat',
    features: ['3 BHK', 'Gated Community', 'High Appreciation'],
    image: 'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Best Value',
  },
  {
    id: 8,
    title: 'Retail Commercial Space',
    type: 'Commercial',
    category: 'Commercial',
    location: 'Railway Road, Panipat',
    features: ['1000 Sq Ft', 'Prime Location', 'Ready Possession'],
    image: 'https://images.pexels.com/photos/37098149/pexels-photo-37098149.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Rare Find',
  },
  {
    id: 9,
    title: 'Spacious Family Home',
    type: 'Residential',
    category: 'Residential',
    location: 'Eldeco, Panipat',
    features: ['4 BHK', 'Vastu Compliant', 'Corner Plot'],
    image: 'https://images.pexels.com/photos/7174115/pexels-photo-7174115.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    badge: 'Family',
  },
];

const badgeColors: Record<string, string> = {
  'Featured': '#c9922a',
  'New': '#2563eb',
  'Investment': '#7c3aed',
  'Hot Deal': '#dc2626',
  'Premium': '#c9922a',
  'Best Value': '#059669',
  'Rare Find': '#db2777',
  'Family': '#2563eb',
};

export default function Properties({ onSelectProperty }: PropertiesProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = activeCategory === 'All'
    ? properties
    : properties.filter(p => p.category === activeCategory);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="properties" className="section-padding" style={{ background: '#020817', position: 'relative', overflow: 'hidden' }}>
      {/* Background accents */}
      <div style={{
        position: 'absolute', top: '-200px', right: '-200px',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(201,146,42,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury" ref={ref}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center', marginBottom: '60px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>Premium Property Portfolio</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(34px, 5vw, 58px)', marginBottom: '20px' }}>
            Discover Premium{' '}
            <span className="gold-text-static">Property</span>
            <br />Opportunities
          </h2>
          <div className="gold-divider" style={{ width: '80px', margin: '0 auto 20px' }} />
          <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Explore our curated portfolio of residential, commercial, and investment properties
            across Panipat's most coveted locations.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '10px',
          justifyContent: 'center', marginBottom: '50px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s ease 0.2s',
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '10px 24px',
                background: activeCategory === cat
                  ? 'linear-gradient(135deg, #f5d07a, #c9922a)'
                  : 'rgba(255,255,255,0.05)',
                color: activeCategory === cat ? '#020817' : 'rgba(255,255,255,0.7)',
                border: activeCategory === cat ? 'none' : '1px solid rgba(201,146,42,0.2)',
                fontSize: '11px', fontWeight: '700',
                letterSpacing: '2px', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'all 0.3s ease',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Property Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }} className="properties-grid">
          {filtered.map((property, i) => (
            <div
              key={property.id}
              className="property-card"
              style={{
                borderRadius: '0',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}
            >
              {/* Image */}
              <div className="card-image" style={{ height: '240px', position: 'relative' }}>
                <img src={property.image} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div className="img-overlay" />
                {/* Location overlay at bottom */}
                <div style={{
                  position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                  <FiMapPin size={12} color="#c9922a" />
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: '500', letterSpacing: '0.5px' }}>
                    {property.location}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px' }}>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '22px', fontWeight: '600',
                  color: '#ffffff', marginBottom: '10px', lineHeight: '1.3',
                }}>
                  {property.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <FiMapPin size={12} color="#c9922a" />
                  <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: '12px', fontWeight: '500', letterSpacing: '0.5px' }}>
                    {property.location}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                  {property.features.map((feat) => (
                    <span key={feat} style={{
                      padding: '6px 12px',
                      background: 'rgba(201,146,42,0.08)',
                      border: '1px solid rgba(201,146,42,0.2)',
                      color: 'rgba(255,255,255,0.85)',
                      fontSize: '10px', fontWeight: '700',
                      letterSpacing: '1px', textTransform: 'uppercase',
                    }}>
                      {feat.toUpperCase()}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'grid', gap: '10px', width: '100%', minWidth: 0 }}>
                  <button
                    onClick={scrollToContact}
                    className="btn-gold"
                    style={{ fontSize: '11px', padding: '12px 10px', justifyContent: 'center', width: '100%', minWidth: 0 }}
                  >
                    Contact For Pricing
                  </button>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
                    <button
                      onClick={scrollToContact}
                      className="btn-outline-gold"
                      style={{ fontSize: '11px', padding: '12px 10px', justifyContent: 'center', width: '100%', minWidth: 0 }}
                    >
                      Inquire <FiPhone size={12} />
                    </button>
                    <button
                      onClick={() => onSelectProperty(property)}
                      className="btn-outline-gold"
                      style={{ fontSize: '11px', padding: '12px 10px', justifyContent: 'center', width: '100%', minWidth: 0 }}
                    >
                      Details <FiArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={scrollToContact} className="btn-outline-gold">
            View All Properties <FiArrowRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .properties-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .properties-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
