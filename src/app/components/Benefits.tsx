import { MapPin, SlidersHorizontal, Star, Truck } from 'lucide-react';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';

const benefits = [
  { icon: <MapPin size={26} />, colorA: '#FF0080', colorB: '#A855F7', title: 'Producción Local', desc: 'Fabricamos en Colombia con tecnología de última generación. Apoyamos la industria nacional.' },
  { icon: <SlidersHorizontal size={26} />, colorA: '#A855F7', colorB: '#3B82F6', title: 'Personalización Total', desc: 'Tú decides la forma, colores, tamaño y acabados exactamente como los imaginas.' },
  { icon: <Star size={26} />, colorA: '#3B82F6', colorB: '#06B6D4', title: 'Materiales Premium', desc: 'Filamentos de alta calidad, resinas industriales y acabados duraderos para un resultado profesional.' },
  { icon: <Truck size={26} />, colorA: '#10B981', colorB: '#FBBF24', title: 'Envíos a Colombia', desc: 'Hacemos envíos a todo el territorio nacional con tracking en tiempo real y empaque seguro.' },
];

export function Benefits() {
  return (
    <section id="beneficios" style={{ background: '#F5F5FA', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '1rem', padding: '5px 18px', borderRadius: 100, background: '#FFFFFF', boxShadow: '0 1px 16px rgba(168,85,247,0.1), inset 0 0 0 1px rgba(0,0,0,0.06)' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: IRI, backgroundSize: '300%', animation: 'iri-shift 3s ease infinite' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.07em', color: '#6B6B80' }}>POR QUÉ ELEGIRNOS</span>
          </div>
          <h2 style={{ color: '#111118', margin: '0 0 0.75rem' }}>La diferencia Cyberduck</h2>
          <p style={{ color: '#9CA3AF', maxWidth: 460, margin: '0 auto', lineHeight: 1.7, fontSize: '0.9rem' }}>
            Tecnología de impresión 3D al alcance de todos, con la calidad que merece tu marca.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
          {benefits.map(b => (
            <div
              key={b.title}
              style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.07)', borderRadius: 18, padding: '1.75rem', transition: 'all 0.3s', cursor: 'default', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'linear-gradient(white,white) padding-box, linear-gradient(135deg,' + b.colorA + ',' + b.colorB + ') border-box';
                el.style.border = '1px solid transparent';
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = `0 12px 40px rgba(0,0,0,0.08)`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = '#FFFFFF';
                el.style.border = '1px solid rgba(0,0,0,0.07)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 1px 8px rgba(0,0,0,0.04)';
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 14, marginBottom: '1.25rem',
                background: `linear-gradient(135deg, ${b.colorA}18, ${b.colorB}18)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: b.colorA,
              }}>
                {b.icon}
              </div>
              <h3 style={{ color: '#111118', margin: '0 0 0.5rem' }}>{b.title}</h3>
              <p style={{ color: '#9CA3AF', fontSize: '0.875rem', lineHeight: 1.65, margin: 0 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
