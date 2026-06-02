import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiPhone, FiMail, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', email: '', interest: '', message: '' });
  };

  const contactInfo = [
    {
      icon: FiPhone,
      label: 'Call Us Directly',
      value: '+91 79882 24583 · +91 79882 28679',
      href: 'tel:+917988224583',
      action: 'Call Now',
    },
    {
      icon: FiMail,
      label: 'Email Us',
      value: 'vikasproperties41@gmailcom',
      href: 'mailto:vikasproperties41@gmailcom',
      action: 'Send Email',
    },
    {
      icon: FiMapPin,
      label: 'Visit Our Office',
      value: 'Near Mandir Road, Geeta Colony, Panipat, Haryana',
      href: 'https://maps.google.com/?q=Geeta+Colony+Panipat+Haryana',
      action: 'Get Directions',
    },
  ];

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: '#020817', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(201,146,42,0.04) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury">
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '70px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>Get In Touch</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(32px, 5vw, 60px)', marginBottom: '20px' }}>
            Start Your{' '}
            <span className="gold-text-static">Property</span> Journey
          </h2>
          <div className="gold-divider" style={{ width: '80px', margin: '0 auto 20px' }} />
          <p className="section-subtitle" style={{ maxWidth: '580px', margin: '0 auto' }}>
            Ready to buy, sell, invest, or build? Our expert team is just a call or message away.
            Reach out today and let's make your property dreams a reality.
          </p>
        </div>

        {/* Main Grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start',
        }} className="contact-main-grid">
          {/* Left: Contact Info */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-40px)',
            transition: 'all 0.8s ease',
          }}>
            {/* Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: '20px',
                      padding: '24px',
                      background: 'rgba(10,22,40,0.8)',
                      border: '1px solid rgba(201,146,42,0.18)',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,146,42,0.4)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(201,146,42,0.06)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,146,42,0.18)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(10,22,40,0.8)';
                      (e.currentTarget as HTMLElement).style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{
                      width: '48px', height: '48px', flexShrink: 0,
                      background: 'rgba(201,146,42,0.1)',
                      border: '1px solid rgba(201,146,42,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={20} color="#c9922a" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>
                        {info.label}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', lineHeight: '1.5', wordBreak: 'break-word' }}>
                        {info.value}
                      </div>
                      <div style={{ fontSize: '11px', color: '#c9922a', marginTop: '4px', fontWeight: '600' }}>
                        {info.action} →
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917988224583"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                padding: '18px 28px', marginBottom: '20px',
                background: 'linear-gradient(135deg, #128C7E, #25D366)',
                color: '#ffffff', fontWeight: '700', fontSize: '14px',
                letterSpacing: '1.5px', textTransform: 'uppercase',
                textDecoration: 'none', transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.9'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
            >
              <FaWhatsapp size={22} />
              WhatsApp Us Now
            </a>

            {/* Office hours */}
            <div style={{
              padding: '20px 24px',
              background: 'rgba(201,146,42,0.05)',
              border: '1px solid rgba(201,146,42,0.15)',
            }}>
              <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>
                Office Hours
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.9' }}>
                Monday – Saturday: 9:00 AM – 7:00 PM<br />
                Sunday: 10:00 AM – 4:00 PM<br />
                <span style={{ color: '#c9922a', fontSize: '12px' }}>Emergency calls: Always available</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <div style={{
              background: 'rgba(10,22,40,0.8)',
              border: '1px solid rgba(201,146,42,0.2)',
              padding: '48px 40px', position: 'relative',
            }}>
              {/* Corner accents */}
              {['tl', 'tr', 'bl', 'br'].map(c => (
                <div key={c} style={{
                  position: 'absolute',
                  ...(c.startsWith('t') ? { top: '-1px' } : { bottom: '-1px' }),
                  ...(c.endsWith('l') ? { left: '-1px' } : { right: '-1px' }),
                  width: '24px', height: '24px',
                  borderTop: c.startsWith('t') ? '2px solid #c9922a' : 'none',
                  borderBottom: c.startsWith('b') ? '2px solid #c9922a' : 'none',
                  borderLeft: c.endsWith('l') ? '2px solid #c9922a' : 'none',
                  borderRight: c.endsWith('r') ? '2px solid #c9922a' : 'none',
                }} />
              ))}

              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: '600', color: '#fff', marginBottom: '32px' }}>
                Property Inquiry Form
              </h3>

              {submitted ? (
                <div style={{
                  textAlign: 'center', padding: '60px 20px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
                }}>
                  <div style={{
                    width: '64px', height: '64px',
                    background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: '50%',
                  }}>
                    <FiCheck size={28} color="#020817" />
                  </div>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', color: '#fff' }}>
                    Thank You!
                  </h4>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7' }}>
                    We've received your inquiry. Our team will contact you within 2 hours during business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="contact-form-2col">
                    <div>
                      <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Full Name *</label>
                      <input required name="name" value={form.name} onChange={handleChange} className="luxury-input" placeholder="Your full name" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Phone Number *</label>
                      <input required name="phone" value={form.phone} onChange={handleChange} className="luxury-input" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Email Address</label>
                    <input name="email" value={form.email} onChange={handleChange} className="luxury-input" placeholder="your@email.com" type="email" />
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>I'm Interested In *</label>
                    <select required name="interest" value={form.interest} onChange={handleChange} className="luxury-select">
                      <option value="">Select your interest</option>
                      <option>Buying a Property</option>
                      <option>Selling a Property</option>
                      <option>Investment Consultation</option>
                      <option>Plot Purchase</option>
                      <option>Commercial Property</option>
                      <option>Construction Services</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '28px' }}>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} className="luxury-textarea" placeholder="Tell us about your requirements, budget, preferred location..." style={{ minHeight: '130px' }} />
                  </div>

                  <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '13px' }}>
                    <FiSend size={14} /> Send Inquiry
                  </button>

                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '16px', lineHeight: '1.6' }}>
                    We respond within 2 hours · 100% confidential · No spam
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div style={{
          marginTop: '70px',
          border: '1px solid rgba(201,146,42,0.2)',
          overflow: 'hidden', height: '400px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s ease 0.4s',
        }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56018.92844059043!2d76.95050744628!3d29.38617900000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390dd7f5a2e7e2cd%3A0x5bb5b1af4b5b9a2b!2sGeeta%20Colony%2C%20Panipat%2C%20Haryana!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg) saturate(0.7)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Thakral Real Estate Office Location"
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .contact-main-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .contact-form-2col { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .contact-main-grid > div:last-child > div { padding: 28px 20px !important; }
        }
      `}</style>
    </section>
  );
}
