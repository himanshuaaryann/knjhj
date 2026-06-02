import { useState, useEffect } from 'react';
import { FiPhone, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '30px', right: '30px',
      zIndex: 999, display: 'flex', flexDirection: 'column',
      alignItems: 'flex-end', gap: '12px',
    }}>
      {/* Expanded Options */}
      {expanded && (
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '10px',
          alignItems: 'flex-end',
        }}>
          <a
            href="tel:+917988224583"
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '12px 20px',
              background: 'rgba(2,8,23,0.97)',
              border: '1px solid rgba(201,146,42,0.3)',
              color: '#f5d07a', textDecoration: 'none',
              fontSize: '13px', fontWeight: '600', letterSpacing: '1px',
              backdropFilter: 'blur(20px)',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap',
            }}
          >
            <FiPhone size={16} color="#c9922a" />
            Call Now
          </a>
          <a
            href="https://wa.me/917988224583"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '12px 20px',
              background: '#25D366',
              color: '#ffffff', textDecoration: 'none',
              fontSize: '13px', fontWeight: '600', letterSpacing: '1px',
              whiteSpace: 'nowrap',
            }}
          >
            <FaWhatsapp size={18} />
            WhatsApp
          </a>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '58px', height: '58px',
          background: expanded ? 'rgba(10,22,40,0.97)' : 'linear-gradient(135deg, #f5d07a, #c9922a)',
          border: expanded ? '1px solid rgba(201,146,42,0.4)' : 'none',
          color: expanded ? '#f5d07a' : '#020817',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', borderRadius: '50%',
          boxShadow: '0 8px 30px rgba(0,0,0,0.4), 0 0 20px rgba(201,146,42,0.3)',
          transition: 'all 0.3s ease',
        }}
      >
        {expanded ? <FiX size={22} /> : <FiPhone size={22} />}
      </button>

      {/* WhatsApp always visible */}
      <a
        href="https://wa.me/917988224583"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: '58px', height: '58px',
          background: '#25D366',
          color: '#ffffff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: '50%',
          textDecoration: 'none',
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
          transition: 'all 0.3s ease',
          animation: 'goldPulse 3s ease-in-out infinite',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
