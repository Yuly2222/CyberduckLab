import { Instagram, Facebook, Linkedin, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';

export function Footer() {
  return (
    <footer id="footer" style={{ background: '#FFFFFF', borderTop: '1px solid rgba(0,0,0,0.06)', padding: '4rem 1.5rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: IRI, backgroundSize: '300%', animation: 'iri-shift 5s ease infinite', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 14px rgba(168,85,247,0.25)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L4 7v5c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V7L12 2z" fill="white" fillOpacity="0.9" />
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.08em', color: '#111118' }}>
                CYBER<span style={{ background: IRI, backgroundSize: '300%', animation: 'iri-shift 5s ease infinite', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>DUCK</span>
              </span>
            </div>
            <p style={{ color: '#9CA3AF', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Empresa colombiana especializada en impresión 3D personalizada de alta calidad para marcas, eventos y proyectos creativos.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {[
                { icon: <Instagram size={15} />, label: 'Instagram' },
                { icon: <Facebook size={15} />, label: 'Facebook' },
                { icon: <Linkedin size={15} />, label: 'LinkedIn' },
              ].map(({ icon, label }) => (
                <a key={label} href="#" title={label}
                  style={{ width: 34, height: 34, borderRadius: 8, background: '#F5F5FA', border: '1px solid rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'linear-gradient(white,white) padding-box, linear-gradient(135deg,#FF0080,#A855F7,#06B6D4) border-box';
                    el.style.border = '1px solid transparent';
                    el.style.color = '#A855F7';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = '#F5F5FA';
                    el.style.border = '1px solid rgba(0,0,0,0.07)';
                    el.style.color = '#9CA3AF';
                  }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ color: '#111118', marginBottom: '1rem', marginTop: 0 }}>Productos</h4>
            {['Pines Personalizados', 'Llaveros 2D', 'Llaveros 3D', 'Figuras Decorativas', 'Merchandising'].map(item => (
              <a key={item} href="#" style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#A855F7'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = '#9CA3AF'; }}>
                {item}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ color: '#111118', marginBottom: '1rem', marginTop: 0 }}>Empresa</h4>
            {['Sobre Nosotros', 'Cómo Funciona', 'Casos de Éxito', 'Blog', 'Trabaja con Nosotros'].map(item => (
              <a key={item} href="#" style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#A855F7'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = '#9CA3AF'; }}>
                {item}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#111118', marginBottom: '1rem', marginTop: 0 }}>Contacto</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { icon: <MessageCircle size={13} />, text: '+57 300 000 0000', href: 'https://wa.me/573000000000', color: '#25D366' },
                { icon: <Mail size={13} />, text: 'hola@cyberduck.co', href: 'mailto:hola@cyberduck.co', color: '#3B82F6' },
                { icon: <Phone size={13} />, text: '+57 1 234 5678', href: 'tel:+5712345678', color: '#A855F7' },
                { icon: <MapPin size={13} />, text: 'Bogotá, Colombia', href: '#', color: '#FF0080' },
              ].map(({ icon, text, href, color }) => (
                <a key={text} href={href} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9CA3AF', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = color; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#9CA3AF'; }}>
                  <span style={{ color }}>{icon}</span>{text}
                </a>
              ))}
            </div>
            <a href="https://wa.me/573000000000"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: '1.25rem', padding: '10px 18px', borderRadius: 100, background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', color: '#25D366', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.15)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(37,211,102,0.2)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(37,211,102,0.08)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
              <MessageCircle size={14} /> Chatea por WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <p style={{ color: '#C0C0CC', fontSize: '0.8rem', margin: 0 }}>© 2026 Cyberduck. Todos los derechos reservados.</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {['Política de Privacidad', 'Términos y Condiciones', 'Política de Devoluciones'].map(item => (
              <a key={item} href="#" style={{ color: '#C0C0CC', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#A855F7'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = '#C0C0CC'; }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
