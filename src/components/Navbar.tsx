import { useState, useEffect } from 'react';
import { FiPhone, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const navLinks = [
  { label: 'Properties', href: '#properties', dropdown: ['Residential', 'Commercial', 'Plots', 'Villas'] },
  { label: 'About', href: '#about' },
  { label: 'Construction', href: '#construction' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setActiveDropdown(null);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.4s ease',
          background: scrolled ? 'rgba(2, 8, 23, 0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,146,42,0.15)' : 'none',
        }}
      >
        <div className="container-luxury">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
            {/* Logo */}
            <button
              onClick={() => handleNavClick('#hero')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0, flexShrink: 0 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img 
                  src="/thakral-logo.png" 
                  alt="TRC Logo" 
                  style={{
                    width: '42px', 
                    height: '42px',
                    objectFit: 'contain',
                    flexShrink: 0,
                  }} 
                />
                <div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: '700', color: '#ffffff', lineHeight: '1.1', letterSpacing: '1px' }}>
                    THAKRAL
                  </div>
                  <div style={{ fontSize: '9px', fontWeight: '600', color: '#c9922a', letterSpacing: '2.5px', textTransform: 'uppercase', lineHeight: '1.2' }}>
                    REAL ESTATE & CONSTRUCTION
                  </div>
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="desktop-nav">
              {navLinks.map((link) => (
                <div key={link.label} style={{ position: 'relative' }}
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(255,255,255,0.85)', fontSize: '12px', fontWeight: '600',
                      letterSpacing: '1.5px', textTransform: 'uppercase',
                      padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '4px',
                      transition: 'color 0.3s ease', fontFamily: 'Montserrat, sans-serif',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#f5d07a')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
                  >
                    {link.label}
                    {link.dropdown && <FiChevronDown size={12} />}
                  </button>

                  {link.dropdown && activeDropdown === link.label && (
                    <div style={{
                      position: 'absolute', top: '100%', left: '0',
                      background: 'rgba(2, 8, 23, 0.97)', backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(201,146,42,0.25)', minWidth: '180px',
                      padding: '8px 0', zIndex: 100,
                    }}>
                      {link.dropdown.map((item) => (
                        <button
                          key={item}
                          onClick={() => handleNavClick('#properties')}
                          style={{
                            width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                            color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: '500',
                            letterSpacing: '1px', textTransform: 'uppercase',
                            padding: '10px 20px', textAlign: 'left', display: 'block',
                            transition: 'all 0.2s ease', fontFamily: 'Montserrat, sans-serif',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#f5d07a'; e.currentTarget.style.background = 'rgba(201,146,42,0.08)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; e.currentTarget.style.background = 'none'; }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="desktop-nav">
              <a
                href="https://wa.me/917988224583"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: '#25D366', color: '#ffffff',
                  padding: '9px 16px', fontSize: '12px', fontWeight: '600',
                  letterSpacing: '1px', textDecoration: 'none', textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
              >
                <FaWhatsapp size={14} />
                WhatsApp
              </a>
              <a
                href="tel:+917988224583"
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                  color: '#020817', padding: '9px 16px', fontSize: '12px', fontWeight: '700',
                  letterSpacing: '1px', textDecoration: 'none', textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 25px rgba(201,146,42,0.4)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <FiPhone size={13} />
                Call Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="mobile-menu-btn"
              style={{
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(201,146,42,0.3)',
                color: '#ffffff', width: '44px', height: '44px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.3s ease',
              }}
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div style={{
          position: 'absolute', top: '80px', left: 0, right: 0,
          background: 'rgba(2, 8, 23, 0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(201,146,42,0.2)',
          maxHeight: menuOpen ? '600px' : '0', overflow: 'hidden',
          transition: 'max-height 0.4s ease',
        }}>
          <div style={{ padding: '20px 24px' }}>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{
                  width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.85)', fontSize: '13px', fontWeight: '600',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  padding: '14px 0', textAlign: 'left', display: 'block',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  fontFamily: 'Montserrat, sans-serif', transition: 'color 0.3s',
                }}
              >
                {link.label}
              </button>
            ))}
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
              <a href="https://wa.me/917988224583" target="_blank" rel="noopener noreferrer"
                style={{ flex: '1', minWidth: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: '#25D366', color: '#fff', padding: '12px', fontSize: '12px', fontWeight: '600', letterSpacing: '1px', textDecoration: 'none', textTransform: 'uppercase' }}>
                <FaWhatsapp size={14} /> WhatsApp
              </a>
              <a href="tel:+917988224583"
                style={{ flex: '1', minWidth: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: 'linear-gradient(135deg, #f5d07a, #c9922a)', color: '#020817', padding: '12px', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', textDecoration: 'none', textTransform: 'uppercase' }}>
                <FiPhone size={13} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 1025px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
