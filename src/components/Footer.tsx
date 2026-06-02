import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const quickLinks = [
  { label: 'Residential Properties', href: '#properties' },
  { label: 'Commercial Properties', href: '#properties' },
  { label: 'Premium Plots', href: '#properties' },
  { label: 'Investment Advisory', href: '#why-invest' },
  { label: 'Construction Services', href: '#construction' },
  { label: 'About Us', href: '#about' },
];

const serviceAreas = [
  'Geeta Colony', 'Model Town', 'HUDA Sectors',
  'TDI City', 'Ansal Township', 'GT Road',
  'Railway Road', 'Industrial Area',
];

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer style={{ background: '#020817', borderTop: '1px solid rgba(201,146,42,0.2)', overflow: 'hidden' }}>
      {/* Main Footer */}
      <div className="container-luxury" style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.2fr',
          gap: '60px',
        }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
              <img 
                src="/thakral-logo.png" 
                alt="TRC Logo" 
                style={{
                  width: '48px', 
                  height: '48px',
                  objectFit: 'contain',
                  flexShrink: 0,
                }} 
              />
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: '700', color: '#ffffff', letterSpacing: '1px' }}>
                  THAKRAL
                </div>
                <div style={{ fontSize: '9px', fontWeight: '600', color: '#c9922a', letterSpacing: '2.5px', textTransform: 'uppercase' }}>
                  Real Estate & Construction
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.9', marginBottom: '28px', maxWidth: '320px' }}>
              Panipat's most trusted name in real estate and construction. Helping families,
              investors, and businesses achieve their property goals for over 20 years.
            </p>

            {/* Social */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
              {[
                { icon: FaWhatsapp, href: 'https://wa.me/917988224583', color: '#25D366' },
                { icon: FaInstagram, href: '#', color: '#E1306C' },
                { icon: FaFacebook, href: '#', color: '#1877F2' },
                { icon: FaYoutube, href: '#', color: '#FF0000' },
              ].map(({ icon: Icon, href, color }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px', height: '40px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s ease', color: 'rgba(255,255,255,0.6)',
                  }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = color; el.style.borderColor = color; el.style.color = '#fff'; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.06)'; el.style.borderColor = 'rgba(255,255,255,0.1)'; el.style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* RERA badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '10px 16px',
              background: 'rgba(201,146,42,0.06)',
              border: '1px solid rgba(201,146,42,0.2)',
            }}>
              <div style={{
                width: '8px', height: '8px', background: '#c9922a', borderRadius: '50%',
              }} />
              <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                Verified & Trusted Since 2006
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#c9922a', marginBottom: '28px',
            }}>
              Quick Links
            </div>
            {quickLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.5)', fontSize: '13px',
                  padding: '7px 0', textAlign: 'left', width: '100%',
                  fontFamily: 'Montserrat, sans-serif', transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#f5d07a'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
              >
                <FiArrowRight size={11} style={{ flexShrink: 0 }} />
                {link.label}
              </button>
            ))}
          </div>

          {/* Service Areas */}
          <div>
            <div style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#c9922a', marginBottom: '28px',
            }}>
              Service Areas
            </div>
            {serviceAreas.map((area) => (
              <div
                key={area}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'rgba(255,255,255,0.5)', fontSize: '13px',
                  padding: '7px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div style={{ width: '4px', height: '4px', background: '#c9922a', borderRadius: '50%', flexShrink: 0 }} />
                {area}
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '3px',
              textTransform: 'uppercase', color: '#c9922a', marginBottom: '28px',
            }}>
              Contact Us
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '28px' }}>
              {[
                { icon: FiPhone, label: 'Phone', value: '+91 79882 24583', href: 'tel:+917988224583' },
                { icon: FiMail, label: 'Email', value: 'vikasproperties41@gmailcom', href: 'mailto:vikasproperties41@gmailcom' },
                { icon: FiMapPin, label: 'Address', value: 'Near Mandir Road, Geeta Colony, Panipat, Haryana', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: '12px',
                    textDecoration: 'none', transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.8'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
                >
                  <Icon size={15} color="#c9922a" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '9px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '3px' }}>{label}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5', wordBreak: 'break-word' }}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/917988224583"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '13px 20px',
                background: '#25D366', color: '#ffffff',
                textDecoration: 'none', fontSize: '12px', fontWeight: '700',
                letterSpacing: '1.5px', textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
            >
              <FaWhatsapp size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '24px 0',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <div className="container-luxury">
          <div style={{
            display: 'flex', flexWrap: 'wrap', alignItems: 'center',
            justifyContent: 'space-between', gap: '16px',
          }}>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
              © {new Date().getFullYear()} Thakral Real Estate & Construction. All rights reserved.
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
              Panipat, Haryana, India
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
