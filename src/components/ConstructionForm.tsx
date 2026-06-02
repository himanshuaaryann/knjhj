import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiCheck } from 'react-icons/fi';

export default function ConstructionForm() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    projectType: '', budget: '', location: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', email: '', projectType: '', budget: '', location: '', message: '' });
  };

  return (
    <section
      className="section-padding"
      style={{ background: '#020817', position: 'relative', overflow: 'hidden' }}
      ref={ref}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(201,146,42,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
      }} />

      <div className="container-luxury">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', alignItems: 'start',
        }} className="consform-grid">
          {/* Left - Info */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-40px)',
            transition: 'all 0.8s ease',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>Start Building</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4vw, 50px)', marginBottom: '20px' }}>
              Construction{' '}
              <span className="gold-text-static">Inquiry</span>
            </h2>
            <div className="section-divider" style={{ marginBottom: '24px' }} />
            <p className="section-subtitle" style={{ marginBottom: '40px' }}>
              Ready to build your dream project? Share your requirements and our construction
              team will connect with you within 24 hours.
            </p>

            {/* Why choose */}
            {[
              'Free project consultation',
              'Transparent pricing & timelines',
              'No obligation estimate',
              'Expert team assignment',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  width: '24px', height: '24px',
                  background: 'rgba(201,146,42,0.12)',
                  border: '1px solid rgba(201,146,42,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <FiCheck size={12} color="#c9922a" />
                </div>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: '500' }}>{item}</span>
              </div>
            ))}

            {/* Image */}
            <div style={{ marginTop: '40px', overflow: 'hidden', position: 'relative', height: '220px' }}>
              <img
                src="https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700"
                alt="Construction"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(2,8,23,0.5), transparent)',
              }} />
              <div style={{
                position: 'absolute', bottom: '20px', left: '20px',
                padding: '8px 16px',
                background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                fontSize: '11px', fontWeight: '700', letterSpacing: '2px',
                textTransform: 'uppercase', color: '#020817',
              }}>
                Professional Construction Team
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(40px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <div style={{
              background: 'rgba(10,22,40,0.8)',
              border: '1px solid rgba(201,146,42,0.2)',
              padding: '48px 40px',
              position: 'relative',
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

              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '26px', fontWeight: '600', color: '#fff',
                marginBottom: '32px',
              }}>
                Tell Us About Your Project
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
                    Inquiry Submitted!
                  </h4>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7' }}>
                    Our construction team will contact you within 24 hours to discuss your project.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-2col">
                    <div>
                      <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Full Name *</label>
                      <input required name="name" value={form.name} onChange={handleChange} className="luxury-input" placeholder="Your name" />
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

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-2col">
                    <div>
                      <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Project Type *</label>
                      <select required name="projectType" value={form.projectType} onChange={handleChange} className="luxury-select">
                        <option value="">Select Type</option>
                        <option>Residential Home</option>
                        <option>Commercial Building</option>
                        <option>Renovation</option>
                        <option>Interior Work</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Budget Range</label>
                      <select name="budget" value={form.budget} onChange={handleChange} className="luxury-select">
                        <option value="">Select Budget</option>
                        <option>₹10L – ₹25L</option>
                        <option>₹25L – ₹50L</option>
                        <option>₹50L – ₹1Cr</option>
                        <option>₹1Cr – ₹3Cr</option>
                        <option>₹3Cr+</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Project Location</label>
                    <input name="location" value={form.location} onChange={handleChange} className="luxury-input" placeholder="e.g. Model Town, Panipat" />
                  </div>

                  <div style={{ marginBottom: '28px' }}>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Project Details</label>
                    <textarea name="message" value={form.message} onChange={handleChange} className="luxury-textarea" placeholder="Tell us about your construction project..." />
                  </div>

                  <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '16px' }}>
                    <FiSend size={14} /> Submit Construction Inquiry
                  </button>

                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', textAlign: 'center', marginTop: '16px', lineHeight: '1.6' }}>
                    Your information is completely secure and will only be used to contact you about your project.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .consform-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .form-2col { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .consform-grid > div:last-child > div { padding: 28px 20px !important; }
        }
      `}</style>
    </section>
  );
}
