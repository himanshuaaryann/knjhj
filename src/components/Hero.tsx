import { useEffect, useState } from 'react';
import { FiPhone, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const heroImages = [
  'https://images.pexels.com/photos/34823937/pexels-photo-34823937.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/36394726/pexels-photo-36394726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/6875523/pexels-photo-6875523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/10610731/pexels-photo-10610731.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background Images */}
      <div className="hero-bg">
        {heroImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt="Luxury Property"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: i === currentSlide ? 1 : 0,
              transition: 'opacity 1.5s ease',
              transform: i === currentSlide ? 'scale(1.05)' : 'scale(1)',
              animation: i === currentSlide ? 'heroSlide 8s ease-out forwards' : 'none',
            }}
          />
        ))}
      </div>

      {/* Multi-layer overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(2,8,23,0.92) 0%, rgba(10,22,40,0.82) 50%, rgba(20,40,85,0.65) 100%)',
        zIndex: 1,
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(2,8,23,0.95) 0%, transparent 50%)',
        zIndex: 1,
      }} />

      {/* Gold accent lines */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px',
        background: 'linear-gradient(180deg, transparent, #c9922a, #f5d07a, #c9922a, transparent)',
        zIndex: 2,
      }} />

      {/* Content */}
      <div className="hero-content" style={{ position: 'relative', zIndex: 3, paddingTop: '80px' }}>
        <div className="container-luxury">
          <div style={{ maxWidth: '900px', paddingTop: '80px', paddingBottom: '60px' }}>

            {/* Label */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease 0.2s',
              display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px',
            }}>
              <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #f5d07a, #c9922a)' }} />
              <span style={{
                fontSize: '11px', fontWeight: '700', letterSpacing: '4px',
                textTransform: 'uppercase', color: '#c9922a',
              }}>
                Panipat's Premier Real Estate Destination
              </span>
              <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, #c9922a, transparent)' }} />
            </div>

            {/* Main Headline */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 0.9s ease 0.4s',
              marginBottom: '16px',
            }}>
              <h1 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(42px, 7vw, 96px)',
                fontWeight: '700',
                lineHeight: '1.05',
                color: '#ffffff',
                margin: 0,
              }}>
                BUY <span className="gold-text-static">·</span> SELL
                <br />
                <span className="gold-text">INVEST</span>
                <br />
                DEVELOP
              </h1>
            </div>

            {/* Company Name */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.9s ease 0.55s',
              marginBottom: '28px',
            }}>
              <div style={{
                display: 'inline-block',
                padding: '8px 20px',
                background: 'rgba(201,146,42,0.15)',
                border: '1px solid rgba(201,146,42,0.4)',
                backdropFilter: 'blur(10px)',
              }}>
                <span style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(12px, 2vw, 16px)',
                  fontWeight: '700',
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: '#f5d07a',
                }}>
                  THAKRAL REAL ESTATE & CONSTRUCTION
                </span>
              </div>
            </div>

            {/* Subheadline */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.9s ease 0.7s',
              marginBottom: '48px',
              maxWidth: '640px',
            }}>
              <p style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(14px, 1.8vw, 17px)',
                fontWeight: '400',
                lineHeight: '1.9',
                color: 'rgba(255,255,255,0.72)',
                margin: 0,
              }}>
                Helping families, investors, and businesses find premium property opportunities
                while building landmark developments across Panipat, Haryana.
              </p>
            </div>

            {/* CTA Buttons */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.9s ease 0.85s',
              display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center',
            }}>
              <button
                onClick={() => scrollTo('#properties')}
                className="btn-gold"
                style={{ fontSize: '12px' }}
              >
                Explore Properties <FiArrowRight size={15} />
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="btn-outline-gold"
              >
                Book Consultation
              </button>
              <a
                href="tel:+917988224583"
                className="btn-white-outline"
              >
                <FiPhone size={14} /> Call Now
              </a>
              <a
                href="https://wa.me/917988224583"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '13px 24px',
                  background: 'rgba(37, 211, 102, 0.15)',
                  color: '#25D366',
                  fontSize: '12px', fontWeight: '600', letterSpacing: '1.5px',
                  textTransform: 'uppercase', textDecoration: 'none',
                  border: '1px solid rgba(37, 211, 102, 0.4)',
                  transition: 'all 0.3s ease',
                  whiteSpace: 'nowrap',
                  backdropFilter: 'blur(10px)',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.25)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.15)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>

            {/* Quick stats */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transition: 'all 0.9s ease 1.1s',
              marginTop: '50px',
              display: 'flex', flexWrap: 'wrap', gap: '24px',
            }}>
              {[
                { num: '6000+', label: 'Happy Clients' },
                { num: '5000+', label: 'Properties Sold' },
                { num: '20+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '2px', height: '40px', background: 'linear-gradient(180deg, #f5d07a, #c9922a)' }} />
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: '700', color: '#f5d07a', lineHeight: '1' }}>
                      {stat.num}
                    </div>
                    <div style={{ fontSize: '10px', fontWeight: '600', letterSpacing: '2px', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase' }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div style={{
        position: 'absolute', bottom: '40px', right: '40px', zIndex: 4,
        display: 'flex', gap: '8px', alignItems: 'center',
      }}>
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: i === currentSlide ? '28px' : '8px',
              height: '3px',
              background: i === currentSlide ? '#f5d07a' : 'rgba(255,255,255,0.3)',
              border: 'none', cursor: 'pointer',
              borderRadius: '2px',
              transition: 'all 0.3s ease', padding: 0,
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
        zIndex: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        opacity: 0.6,
      }} className="scroll-indicator">
        <span style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: '#fff' }}>Scroll</span>
        <div style={{
          width: '1px', height: '50px',
          background: 'linear-gradient(180deg, rgba(245,208,122,0.8), transparent)',
        }} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .scroll-indicator { display: none !important; }
        }
      `}</style>
    </section>
  );
}
