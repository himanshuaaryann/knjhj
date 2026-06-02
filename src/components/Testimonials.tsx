import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Property Investor, Delhi',
    initial: 'R',
    text: 'Thakral Real Estate helped me identify the perfect investment plot in TDI City. Their market knowledge and transparent dealings made the entire process seamless. I\'ve already seen 40% appreciation in 2 years.',
    rating: 5,
    property: 'Investment Plot, TDI City',
  },
  {
    name: 'Priya Mehta',
    role: 'Homeowner, Panipat',
    initial: 'P',
    text: 'We built our dream home with Thakral Construction. From the initial design consultation to final handover, every detail was handled with utmost professionalism. The quality of construction is exceptional.',
    rating: 5,
    property: 'Custom Home, Model Town',
  },
  {
    name: 'Suresh Gupta',
    role: 'Business Owner',
    initial: 'S',
    text: 'Bought my commercial shop on GT Road through Thakral. The team understood my business requirements perfectly and found me a prime location. My business has grown significantly since the move.',
    rating: 5,
    property: 'Commercial Space, GT Road',
  },
  {
    name: 'Anita Verma',
    role: 'NRI Investor, Canada',
    initial: 'A',
    text: 'Being an NRI, I was worried about managing property investment remotely. Thakral\'s team handled everything — documentation, registration, and even rental management. Truly world-class service.',
    rating: 5,
    property: 'Residential Villa, HUDA',
  },
  {
    name: 'Vikram Singh',
    role: 'First-time Homebuyer',
    initial: 'V',
    text: 'As a first-time buyer, I had hundreds of questions. The Thakral team patiently guided me through every step. They found me a beautiful builder floor within my budget. I couldn\'t be happier!',
    rating: 5,
    property: 'Builder Floor, Geeta Colony',
  },
  {
    name: 'Deepak Aggarwal',
    role: 'Real Estate Portfolio Investor',
    initial: 'D',
    text: 'I\'ve done 5 transactions with Thakral over 10 years. Each time, their integrity and market expertise deliver results. They\'re not just agents — they\'re genuine wealth-building partners.',
    rating: 5,
    property: 'Multiple Properties, Panipat',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visibleCount = 3;
  const visible = [];
  for (let i = 0; i < visibleCount; i++) {
    visible.push(testimonials[(current + i) % testimonials.length]);
  }

  return (
    <section
      id="testimonials"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, #020817 0%, #0a1628 100%)', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      {/* Background */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(201,146,42,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />

      <div className="container-luxury">
        {/* Header */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end',
          justifyContent: 'space-between', gap: '24px', marginBottom: '60px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div>
            <div className="section-label" style={{ marginBottom: '16px' }}>Client Success Stories</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4.5vw, 54px)' }}>
              What Our Clients{' '}
              <span className="gold-text-static">Say</span>
            </h2>
            <div className="section-divider" style={{ marginTop: '16px' }} />
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={prev}
              style={{
                width: '50px', height: '50px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(201,146,42,0.3)',
                color: '#f5d07a', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(201,146,42,0.1)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              style={{
                width: '50px', height: '50px',
                background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                border: 'none', color: '#020817', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px',
        }} className="testimonials-grid">
          {visible.map((t, i) => (
            <div
              key={t.name + current}
              style={{
                background: 'rgba(10,22,40,0.8)',
                border: '1px solid rgba(201,146,42,0.18)',
                padding: '36px 30px',
                position: 'relative',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}
              className="hover-gold-glow"
            >
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: '20px', right: '24px',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '80px', lineHeight: '1',
                color: 'rgba(201,146,42,0.1)', fontWeight: '700',
                pointerEvents: 'none',
              }}>
                "
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                {Array.from({ length: t.rating }).map((_, si) => (
                  <span key={si} style={{ color: '#c9922a', fontSize: '14px' }}>★</span>
                ))}
              </div>

              {/* Text */}
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '17px', fontStyle: 'italic',
                color: 'rgba(255,255,255,0.82)', lineHeight: '1.7',
                marginBottom: '28px', position: 'relative',
              }}>
                "{t.text}"
              </p>

              {/* Property tag */}
              <div style={{
                padding: '6px 12px',
                background: 'rgba(201,146,42,0.08)',
                border: '1px solid rgba(201,146,42,0.2)',
                display: 'inline-block',
                marginBottom: '20px',
              }}>
                <span style={{ fontSize: '10px', color: '#c9922a', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  {t.property}
                </span>
              </div>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '44px', height: '44px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: '700',
                  color: '#020817',
                }}>
                  {t.initial}
                </div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px', color: '#ffffff' }}>{t.name}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '40px' }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? '28px' : '8px', height: '3px',
                background: i === current ? '#f5d07a' : 'rgba(255,255,255,0.2)',
                border: 'none', cursor: 'pointer', borderRadius: '2px',
                transition: 'all 0.3s ease', padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .testimonials-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
