import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Properties, { PropertyItem } from './components/Properties';
import PropertyDetails from './components/PropertyDetails';
import FeaturedProperties from './components/FeaturedProperties';
import WhyInvest from './components/WhyInvest';
import About from './components/About';
import Leadership from './components/Leadership';
import Construction from './components/Construction';
import ConstructionForm from './components/ConstructionForm';
import ServiceAreas from './components/ServiceAreas';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 2200);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#020817',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, flexDirection: 'column', gap: '32px',
    }}>
      {/* Logo animation */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
      }}>
        <img 
          src="/thakral-logo.png" 
          alt="TRC Logo" 
          style={{
            width: '72px', 
            height: '72px',
            objectFit: 'contain',
            animation: 'scaleIn 0.6s ease forwards',
          }} 
        />
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '28px', fontWeight: '700', color: '#ffffff',
            letterSpacing: '4px', textTransform: 'uppercase',
          }}>
            THAKRAL
          </div>
          <div style={{
            fontSize: '10px', fontWeight: '600', color: '#c9922a',
            letterSpacing: '3px', textTransform: 'uppercase', marginTop: '4px',
          }}>
            Real Estate & Construction
          </div>
        </div>
      </div>

      {/* Loading bar */}
      <div style={{ width: '200px', height: '2px', background: 'rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '100%',
          background: 'linear-gradient(90deg, #f5d07a, #c9922a)',
          animation: 'loadingBar 2s ease forwards',
        }} />
      </div>

      <style>{`
        @keyframes loadingBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);

  return (
    <div style={{ background: '#020817', minHeight: '100vh', overflowX: 'hidden' }}>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <div style={{
        opacity: loading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        overflowX: 'hidden',
      }}>
        {/* Navigation */}
        <Navbar />

        {selectedProperty ? (
          <PropertyDetails property={selectedProperty} onBack={() => setSelectedProperty(null)} />
        ) : (
          <>
            {/* Hero Section */}
            <Hero />

            {/* Trust Statistics Bar */}
            <TrustBar />

            {/* Property Portfolio */}
            <Properties onSelectProperty={setSelectedProperty} />

            {/* Featured Properties Showcase */}
            <FeaturedProperties />
          </>
        )}

        {/* Why Invest With Thakral */}
        <WhyInvest />

        {/* About Thakral */}
        <About />

        {/* Leadership */}
        <Leadership />

        {/* Construction Division */}
        <Construction />

        {/* Construction Inquiry Form */}
        <ConstructionForm />

        {/* Service Areas */}
        <ServiceAreas />

        {/* Client Testimonials */}
        <Testimonials />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <Footer />

        {/* Floating CTA */}
        <FloatingCTA />
      </div>
    </div>
  );
}
