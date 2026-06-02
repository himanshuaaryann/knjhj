import { useInView } from 'react-intersection-observer';

const constructionServices = [
  { title: 'Residential Construction', icon: '🏠', desc: 'Premium homes built to perfection with finest materials and craftsmanship.' },
  { title: 'Commercial Construction', icon: '🏢', desc: 'State-of-the-art commercial spaces designed for modern business needs.' },
  { title: 'Architecture Planning', icon: '📐', desc: 'Innovative architectural designs blending aesthetics with functionality.' },
  { title: 'Renovation & Remodeling', icon: '🔨', desc: 'Transform your existing space with our premium renovation expertise.' },
  { title: ' ', icon: '🛋️', desc: 'Luxury interior solutions that reflect your personal style and taste.' },
  { title: 'Project Management', icon: '📊', desc: 'Professional oversight ensuring on-time delivery within budget.' },
  { title: 'Construction Consultation', icon: '💡', desc: 'Expert guidance on construction decisions, materials, and timelines.' },
];

const timelineSteps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your vision, requirements, and budget.' },
  { num: '02', title: 'Planning', desc: 'Detailed project planning, timelines, and resource allocation.' },
  { num: '03', title: 'Design', desc: 'Architectural and interior design creation and approvals.' },
  { num: '04', title: 'Construction', desc: 'Expert construction with premium materials and skilled workforce.' },
  { num: '05', title: 'Quality Inspection', desc: 'Rigorous quality checks at every stage of construction.' },
  { num: '06', title: 'Final Delivery', desc: 'Handing over your dream project, complete and perfect.' },
];

export default function Construction() {
  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: servRef, inView: servInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: timeRef, inView: timeInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div>
      {/* =================== CONSTRUCTION DIVISION HERO =================== */}
      <section
        id="construction"
        style={{ background: '#0a1628', position: 'relative', overflow: 'hidden', padding: '100px 0' }}
        ref={heroRef}
      >
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at top right, rgba(201,146,42,0.06) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        <div className="container-luxury">
          {/* Header */}
          <div style={{
            textAlign: 'center', marginBottom: '70px',
            opacity: heroInView ? 1 : 0,
            transform: heroInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>Construction Division</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 5vw, 60px)', marginBottom: '20px' }}>
              Building The{' '}
              <span className="gold-text-static">Future</span>
              <br />of Panipat
            </h2>
            <div className="gold-divider" style={{ width: '80px', margin: '0 auto 24px' }} />
            <p className="section-subtitle" style={{ maxWidth: '640px', margin: '0 auto' }}>
              Beyond property transactions, we create homes, commercial spaces, and developments
              built for generations. Our construction division brings engineering precision and
              architectural excellence to every project.
            </p>
          </div>

          {/* Large Feature Layout */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px',
          }} className="construction-main-grid">
            {/* Large Image */}
            <div style={{
              position: 'relative', overflow: 'hidden', height: '500px',
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 0.9s ease 0.2s',
            }}>
              <img
                src="https://images.pexels.com/photos/35300835/pexels-photo-35300835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800"
                alt="Construction"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(2,8,23,0.4), transparent)',
              }} />
              <div style={{
                position: 'absolute', bottom: '30px', left: '30px',
                padding: '20px 28px',
                background: 'rgba(2,8,23,0.9)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(201,146,42,0.3)',
              }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '38px', fontWeight: '700', color: '#f5d07a', lineHeight: '1' }}>15+</div>
                <div style={{ fontSize: '10px', letterSpacing: '2.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>Projects Completed</div>
              </div>
            </div>

            {/* Right Stack */}
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '20px',
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? 'translateX(0)' : 'translateX(40px)',
              transition: 'all 0.9s ease 0.3s',
            }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '230px' }}>
                <img
                src="/ChatGPT%20Image%20Jun%201%2C%202026%2C%2004_49_50%20PM.png"
                alt="Engineers"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(2,8,23,0.3)' }} />
              </div>
              <div style={{ position: 'relative', overflow: 'hidden', height: '250px' }}>
                <img
                  src="/ChatGPT%20Image%20Jun%201%2C%202026%2C%2004_48_51%20PM.png"
                  alt="Construction"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(2,8,23,0.8), transparent)',
                }} />
                <div style={{
                  position: 'absolute', bottom: '20px', left: '20px',
                  background: 'linear-gradient(135deg, #f5d07a, #c9922a)',
                  padding: '8px 16px',
                  fontSize: '11px', fontWeight: '700', letterSpacing: '2px',
                  textTransform: 'uppercase', color: '#020817',
                }}>
                  Quality Built · On Time
                </div>
              </div>
            </div>
          </div>

          {/* Feature Points */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px',
            opacity: heroInView ? 1 : 0,
            transition: 'all 0.7s ease 0.5s',
          }} className="construction-features-grid">
            {[
              { title: 'Premium Materials', desc: 'Only the highest grade construction materials for lasting quality.' },
              { title: 'Expert Workforce', desc: 'Skilled engineers, architects, and craftsmen on every project.' },
              { title: 'On-Time Delivery', desc: 'Strict project timelines with milestone-based tracking.' },
            ].map((feat) => (
              <div key={feat.title} style={{
                padding: '28px', background: 'rgba(201,146,42,0.05)',
                border: '1px solid rgba(201,146,42,0.15)',
              }}>
                <div style={{
                  width: '32px', height: '2px',
                  background: 'linear-gradient(90deg, #f5d07a, #c9922a)',
                  marginBottom: '16px',
                }} />
                <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: '600', color: '#fff', marginBottom: '10px' }}>{feat.title}</h4>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: '1.7' }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== CONSTRUCTION SERVICES =================== */}
      <section
        id="services"
        className="section-padding"
        style={{ background: '#020817', position: 'relative' }}
        ref={servRef}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
        }} />

        <div className="container-luxury">
          <div style={{
            textAlign: 'center', marginBottom: '60px',
            opacity: servInView ? 1 : 0,
            transform: servInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>What We Build</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4vw, 50px)', marginBottom: '20px' }}>
              Construction <span className="gold-text-static">Services</span>
            </h2>
            <div className="gold-divider" style={{ width: '60px', margin: '0 auto' }} />
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px',
            background: 'rgba(201,146,42,0.08)',
            border: '1px solid rgba(201,146,42,0.08)',
          }} className="services-grid">
            {constructionServices.map((service, i) => (
              <div
                key={service.title}
                style={{
                  padding: '36px 24px',
                  background: '#020817',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  opacity: servInView ? 1 : 0,
                  transform: servInView ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${i * 0.07}s`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = 'rgba(201,146,42,0.06)';
                  el.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = '#020817';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{service.icon}</div>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '18px', fontWeight: '600',
                  color: '#ffffff', marginBottom: '12px', lineHeight: '1.3',
                }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.7' }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .construction-main-grid { grid-template-columns: 1fr !important; }
            .construction-features-grid { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 640px) {
            .services-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* =================== CONSTRUCTION PROCESS TIMELINE =================== */}
      <section
        className="section-padding"
        style={{ background: '#0a1628', position: 'relative', overflow: 'hidden' }}
        ref={timeRef}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(201,146,42,0.3), transparent)',
        }} />

        <div className="container-luxury">
          <div style={{
            textAlign: 'center', marginBottom: '70px',
            opacity: timeInView ? 1 : 0,
            transform: timeInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}>
            <div className="section-label" style={{ marginBottom: '16px' }}>Our Approach</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(30px, 4vw, 50px)', marginBottom: '20px' }}>
              The <span className="gold-text-static">Construction</span> Process
            </h2>
            <div className="gold-divider" style={{ width: '60px', margin: '0 auto' }} />
          </div>

          {/* Timeline */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }} className="timeline-grid">
            {timelineSteps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  position: 'relative',
                  opacity: timeInView ? 1 : 0,
                  transform: timeInView ? 'translateY(0)' : 'translateY(40px)',
                  transition: `all 0.7s ease ${i * 0.12}s`,
                }}
              >
                {/* Step Number */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px',
                }}>
                  <div style={{
                    width: '64px', height: '64px', flexShrink: 0,
                    border: '1px solid rgba(201,146,42,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '22px', fontWeight: '700',
                    background: 'linear-gradient(135deg, rgba(201,146,42,0.1), rgba(201,146,42,0.05))',
                    color: '#f5d07a',
                  }}>
                    {step.num}
                  </div>
                  <div style={{
                    flex: 1, height: '1px',
                    background: i < timelineSteps.length - 1
                      ? 'linear-gradient(90deg, rgba(201,146,42,0.5), rgba(201,146,42,0.1))'
                      : 'transparent',
                  }} />
                </div>

                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '22px', fontWeight: '600',
                  color: '#ffffff', marginBottom: '12px',
                }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: '1.7' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .timeline-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 560px) {
            .timeline-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </div>
  );
}
