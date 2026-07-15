import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#' },
    { label: 'Productos', href: '#configurador' },
    { label: 'Cómo Funciona', href: '#beneficios' },
    { label: 'Contacto', href: '#footer' },
  ];

  return (
    <>
      <style>{`
        .nav-link { color: #6B6B80; font-size: 0.875rem; text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: #111118; }
        .cta-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 22px; border-radius: 100px; border: none; cursor: pointer;
          font-weight: 600; font-size: 0.85rem; text-decoration: none;
          background: ${IRI}; background-size: 300% 300%;
          animation: iri-shift 5s ease infinite;
          color: #fff; position: relative;
          box-shadow: 0 2px 18px rgba(168,85,247,0.35);
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .cta-btn:hover { box-shadow: 0 4px 28px rgba(168,85,247,0.5); transform: translateY(-1px); }
        .mobile-link { display: block; color: #111118; font-size: 0.95rem; text-decoration: none; padding: 0.7rem 0; border-bottom: 1px solid rgba(0,0,0,0.05); }
      `}</style>

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        padding: '0 1.5rem', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(250,250,250,0.88)' : 'rgba(250,250,250,0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
        transition: 'all 0.3s',
      }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: IRI, backgroundSize: '300% 300%',
            animation: 'iri-shift 5s ease infinite',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 16px rgba(168,85,247,0.35)',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 7v5c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V7L12 2z" fill="white" fillOpacity="0.9" />
              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.2rem', fontWeight: 700, letterSpacing: '0.08em', color: '#111118' }}>
            CYBER
            <span style={{
              background: IRI, backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', animation: 'iri-shift 5s ease infinite',
            }}>DUCK</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2rem' }} className="hidden md:flex">
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a href="#configurador" className="cta-btn hidden md:inline-flex">
            Solicitar Cotización
          </a>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', color: '#111118', cursor: 'pointer', padding: 4 }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div style={{
            position: 'absolute', top: 64, left: 0, right: 0,
            background: 'rgba(250,250,250,0.97)', backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,0,0,0.06)',
            padding: '0.75rem 1.5rem 1.25rem',
          }}>
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="mobile-link" onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="#configurador" className="cta-btn" style={{ marginTop: '1rem', justifyContent: 'center', display: 'flex' }} onClick={() => setMenuOpen(false)}>
              Solicitar Cotización
            </a>
          </div>
        )}
      </header>
    </>
  );
}
