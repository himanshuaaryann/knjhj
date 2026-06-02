import { useInView } from 'react-intersection-observer';
import { FiPhone } from 'react-icons/fi';

const leaders = [
  {
    name: 'Mr. Vikas Thakral',
    title: 'Founder & Real Estate Director',
    initial: 'V',
    description: 'Leading property sales, investments, and client relationships with decades of industry expertise. Mr Vikas has personally overseen thousands of property transactions across Panipat, building a reputation for trust and transparency.',
    expertise: ['Property Sales', 'Investment Advisory', 'Client Relations', 'Market Analysis'],
    image: 'https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400',
  },
  {
    name: 'Mr. Arnav Thakral',
    title: 'Director – Construction & Development',
    initial: 'A',
    description: 'Leading construction projects, project execution, and future development initiatives. Mr Arnav brings engineering precision and architectural vision to every project, ensuring landmark quality in every development.',
    expertise: ['Project Management', 'Construction Oversight', 'Architecture', 'Development Planning'],
    image: 'https://images.pexels.com/photos/8961073/pexels-photo-8961073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400',
  },
];

export default function Leadership() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="leadership" className="section-padding" style={{ background: '#020817', position: 'relative', overflow: 'hidden' }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,146,42,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(201,146,42,0.04) 0%, transparent 50%)',
        pointerEvents: 'none',
      }} />

      <div className="container-luxury" ref={ref}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '70px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>Visionary Leaders</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4.5vw, 54px)', marginBottom: '20px' }}>
            Meet The <span className="gold-text-static">Leadership</span>
          </h2>
          <div className="gold-divider" style={{ width: '80px', margin: '0 auto 20px' }} />
          <p className="section-subtitle" style={{ maxWidth: '540px', margin: '0 auto' }}>
            Two decades of expertise, united vision, and an unwavering commitment
            to client success define the Thakral leadership.
          </p>
        </div>

        {/* Leadership Cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px',
          maxWidth: '1000px', margin: '0 auto',
        }} className="leadership-grid">
          {leaders.map((leader, i) => (
            <div
              key={leader.name}
              style={{
                background: 'rgba(10,22,40,0.8)',
                border: '1px solid rgba(201,146,42,0.2)',
                overflow: 'hidden',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s ease ${i * 0.2}s`,
              }}
              className="hover-gold-glow"
            >
              {/* Image */}
              <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                <img
                  src={leader.image}
                  alt={leader.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(2,8,23,0.95) 0%, rgba(2,8,23,0.3) 50%, transparent 100%)',
                }} />
                {/* Name overlay */}
                <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px' }}>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '24px', fontWeight: '700', color: '#ffffff',
                    margin: 0, lineHeight: '1.2',
                  }}>
                    {leader.name}
                  </h3>
                  <p style={{
                    fontSize: '11px', fontWeight: '600', letterSpacing: '2px',
                    textTransform: 'uppercase', color: '#c9922a', marginTop: '6px',
                  }}>
                    {leader.title}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '28px' }}>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.8', marginBottom: '24px' }}>
                  {leader.description}
                </p>

                {/* Expertise tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {leader.expertise.map((exp) => (
                    <span key={exp} style={{
                      padding: '4px 12px',
                      background: 'rgba(201,146,42,0.08)',
                      border: '1px solid rgba(201,146,42,0.2)',
                      color: '#c9922a', fontSize: '10px', fontWeight: '600',
                      letterSpacing: '1px', textTransform: 'uppercase',
                    }}>
                      {exp}
                    </span>
                  ))}
                </div>

                {/* Contact action */}
                <a
                  href="tel:+917988224583"
                  className="btn-outline-gold"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '11px' }}
                >
                  <FiPhone size={12} /> Schedule Meeting
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .leadership-grid { grid-template-columns: 1fr !important; max-width: 480px !important; }
        }
      `}</style>
    </section>
  );
}
