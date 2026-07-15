import { useEffect, useRef, useState } from 'react';
import { ShoppingCart, MessageCircle, ChevronRight, Info } from 'lucide-react';
import type { ConfigState } from '../App';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';

interface Pricing {
  basePerUnit: number;
  colorExtra: number;
  finishExtra: number;
  pricePerUnit: number;
  subtotal: number;
  iva: number;
  total: number;
}

interface Props { config: ConfigState; pricing: Pricing; }

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const start = prevRef.current, end = value;
    if (start === end) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const t = Math.min((now - startTime) / 380, 1);
      const e = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setDisplay(Math.round(start + (end - start) * e));
      if (t < 1) rafRef.current = requestAnimationFrame(animate);
      else prevRef.current = end;
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return <>{display.toLocaleString('es-CO')}</>;
}

const productNames: Record<string, string> = {
  pines: 'Pines Personalizados', llaveros2d: 'Llaveros 2D', llaveros3d: 'Llaveros 3D',
  figuras: 'Figuras Decorativas', merchandising: 'Merchandising Corporativo', otros: 'Otros Impresos 3D',
};
const shapeNames: Record<string, string> = {
  circular: 'Circular', cuadrada: 'Cuadrada', rectangular: 'Rectangular',
  hexagonal: 'Hexagonal', silueta: 'Silueta Personalizada', logo: 'Forma Libre / Logo',
};
const finishNames: Record<string, string> = {
  brillante: 'Brillante', mate: 'Mate', metalico: 'Metálico',
  texturizado: 'Texturizado', madera: 'Efecto Madera', fibra: 'Fibra de Carbono',
};

export function PricingPanel({ config, pricing }: Props) {
  const [added, setAdded] = useState(false);

  const rows = [
    { label: 'Producto', value: productNames[config.product] || config.product },
    { label: 'Forma', value: shapeNames[config.shape] || config.shape },
    { label: 'Tamaño', value: config.size === 'custom' ? `${config.customSize} cm personalizado` : config.size },
    { label: 'Cantidad', value: `${config.quantity.toLocaleString('es-CO')} und.` },
    { label: 'Colores', value: config.numColors >= 4 ? 'Multicolor' : `${config.numColors} color${config.numColors > 1 ? 'es' : ''}` },
    ...(config.finishes.length > 0 ? [{ label: 'Acabados', value: config.finishes.map(f => finishNames[f] || f).join(', ') }] : []),
  ];

  return (
    <div style={{
      background: '#FFFFFF',
      border: '1px solid rgba(0,0,0,0.07)',
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 4px 32px rgba(0,0,0,0.07)',
    }}>
      {/* Header bar with iridescent strip */}
      <div style={{ height: 4, background: IRI, backgroundSize: '300% 300%', animation: 'iri-shift 5s ease infinite' }} />

      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ color: '#111118', margin: 0 }}>Resumen del Pedido</h3>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: IRI, backgroundSize: '300%', animation: 'iri-shift 3s ease infinite' }} />
        </div>
      </div>

      <div style={{ padding: '1.25rem 1.5rem' }}>
        {/* Config rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.25rem' }}>
          {rows.map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>{row.label}</span>
              <span style={{ fontSize: '0.78rem', color: '#374151', textAlign: 'right' }}>{row.value}</span>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '1rem 0' }} />

        {/* Price breakdown */}
        <div style={{ marginBottom: '1.25rem' }}>
          <p style={{ fontSize: '0.7rem', color: '#9CA3AF', letterSpacing: '0.08em', fontFamily: 'JetBrains Mono', margin: '0 0 0.75rem' }}>DESGLOSE</p>
          {[
            { label: 'Precio base / und.', value: pricing.basePerUnit },
            ...(pricing.colorExtra > 0 ? [{ label: 'Extra colores', value: pricing.colorExtra }] : []),
            ...(pricing.finishExtra > 0 ? [{ label: 'Acabados', value: pricing.finishExtra }] : []),
          ].map(r => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>{r.label}</span>
              <span style={{ fontSize: '0.78rem', color: '#6B6B80', fontFamily: 'JetBrains Mono' }}>
                $ <AnimatedNumber value={r.value} />
              </span>
            </div>
          ))}
          {config.quantity > 1 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>Precio/und con desc.</span>
              <span style={{ fontSize: '0.78rem', fontFamily: 'JetBrains Mono', background: IRI, backgroundSize: '300%', animation: 'iri-shift 5s ease infinite', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                $ <AnimatedNumber value={pricing.pricePerUnit} />
              </span>
            </div>
          )}
        </div>

        <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '1rem 0' }} />

        {/* Totals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Subtotal', value: pricing.subtotal },
            { label: 'IVA (19%)', value: pricing.iva, extra: <Info size={11} color="#C0C0CC" /> },
          ].map(r => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.85rem', color: '#9CA3AF' }}>{r.label} {r.extra}</span>
              <span style={{ fontSize: '0.85rem', color: '#6B6B80', fontFamily: 'JetBrains Mono' }}>
                $ <AnimatedNumber value={r.value} />
              </span>
            </div>
          ))}

          <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '0.25rem 0' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1rem', color: '#111118', fontWeight: 600 }}>Total</span>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: '1.6rem', fontWeight: 700, fontFamily: 'JetBrains Mono', lineHeight: 1,
                background: IRI, backgroundSize: '300% 300%',
                animation: 'iri-shift 5s ease infinite',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                $ <AnimatedNumber value={pricing.total} />
              </div>
              <div style={{ fontSize: '0.68rem', color: '#C0C0CC', marginTop: 2 }}>COP · IVA incluido</div>
            </div>
          </div>

          {config.quantity >= 50 && (
            <div style={{ padding: '8px 12px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(255,0,128,0.06), rgba(168,85,247,0.06))', border: '1px solid rgba(168,85,247,0.15)', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#A855F7' }}>🎉 Descuento por volumen aplicado</span>
            </div>
          )}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button
            onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 2000); }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              width: '100%', padding: '13px', borderRadius: 12, border: 'none',
              background: added ? '#10B981' : IRI,
              backgroundSize: added ? 'auto' : '300% 300%',
              animation: added ? 'none' : 'iri-shift 5s ease infinite',
              color: '#fff', fontWeight: 700, cursor: 'pointer',
              fontSize: '0.9rem', transition: 'all 0.3s',
              boxShadow: '0 4px 20px rgba(168,85,247,0.3)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 30px rgba(168,85,247,0.45)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(168,85,247,0.3)'; (e.currentTarget as HTMLElement).style.transform = ''; }}
          >
            <ShoppingCart size={16} />
            {added ? '¡Agregado al Carrito!' : 'Agregar al Carrito'}
          </button>

          <button
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              width: '100%', padding: '12px', borderRadius: 12, cursor: 'pointer',
              background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4) border-box',
              border: '1.5px solid transparent',
              color: '#7C3AED', fontWeight: 600, fontSize: '0.9rem',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(rgba(240,236,255,0.6), rgba(240,236,255,0.6)) padding-box, linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4) border-box'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4) border-box'; }}
          >
            <MessageCircle size={16} /> Solicitar Asesoría <ChevronRight size={14} />
          </button>
        </div>

        <p style={{ fontSize: '0.7rem', color: '#C0C0CC', textAlign: 'center', marginTop: '1rem', lineHeight: 1.5 }}>
          Cotización no vinculante. Precios sujetos a confirmación final.
        </p>
      </div>
    </div>
  );
}
