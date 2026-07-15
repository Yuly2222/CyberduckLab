import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { Upload, X, Plus, Minus, Check } from 'lucide-react';
import { PricingPanel } from './PricingPanel';
import type { ConfigState } from '../App';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';

interface Props { config: ConfigState; onUpdate: (updates: Partial<ConfigState>) => void; }

const PRODUCTS = [
  { id: 'pines',         icon: '📌', name: 'Pines Personalizados',   desc: 'Botones y brooches' },
  { id: 'llaveros2d',    icon: '🔑', name: 'Llaveros 2D',            desc: 'Planos e impresos' },
  { id: 'llaveros3d',    icon: '🗝️', name: 'Llaveros 3D',            desc: 'Con volumen y detalle' },
  { id: 'figuras',       icon: '🗿', name: 'Figuras Decorativas',     desc: 'Esculturas y displays' },
  { id: 'merchandising', icon: '🎁', name: 'Merchandising',           desc: 'Para tu marca' },
  { id: 'otros',         icon: '🖨️', name: 'Otros Impresos 3D',      desc: 'Proyectos especiales' },
];

const SHAPES = [
  { id: 'circular',    label: 'Circular',    svg: <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { id: 'cuadrada',    label: 'Cuadrada',    svg: <rect x="6" y="6" width="36" height="36" rx="3" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { id: 'rectangular', label: 'Rectangular', svg: <rect x="2" y="12" width="44" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { id: 'hexagonal',   label: 'Hexagonal',   svg: <polygon points="24,4 44,14 44,34 24,44 4,34 4,14" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { id: 'silueta',     label: 'Silueta',     svg: <polygon points="24,3 30,18 46,18 33,29 38,44 24,35 10,44 15,29 2,18 18,18" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { id: 'logo',        label: 'Libre/Logo',  svg: <path d="M24 4 C32 4,42 10,44 22 C46 34,36 44,24 46 C12 44,2 34,4 22 C6 10,16 4,24 4Z" fill="none" stroke="currentColor" strokeWidth="2" /> },
];

const SIZES = ['3cm', '5cm', '7cm', '10cm', '15cm', 'custom'];
const COLOR_PRESETS = ['#FF0080', '#A855F7', '#3B82F6', '#06B6D4', '#10B981', '#FBBF24', '#F97316', '#EF4444', '#111118', '#FFFFFF'];
const FINISHES = [
  { id: 'brillante', label: 'Brillante' }, { id: 'mate', label: 'Mate' },
  { id: 'metalico', label: 'Metálico' },  { id: 'texturizado', label: 'Texturizado' },
  { id: 'madera', label: 'Efecto Madera' }, { id: 'fibra', label: 'Fibra de Carbono' },
];
const QTY_PRESETS = [1, 10, 50, 100];

const PRODUCT_BASE: Record<string, number> = { pines: 3500, llaveros2d: 6000, llaveros3d: 10000, figuras: 20000, merchandising: 14000, otros: 7500 };
const SIZE_MULT: Record<string, number> = { '3cm': 1.0, '5cm': 1.5, '7cm': 2.1, '10cm': 3.0, '15cm': 4.5, 'custom': 5.0 };
const COLOR_EXTRA: Record<number, number> = { 1: 0, 2: 1200, 3: 2400, 4: 4000 };
const FINISH_PRICE: Record<string, number> = { brillante: 600, mate: 500, metalico: 2500, texturizado: 1400, madera: 1900, fibra: 3000 };
const getQtyDiscount = (q: number) => q >= 100 ? 0.30 : q >= 50 ? 0.20 : q >= 10 ? 0.08 : 0;

function StepCard({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <div style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.07)', borderRadius: 16, padding: '1.5rem', marginBottom: '0.875rem', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8, flexShrink: 0,
          background: IRI, backgroundSize: '300% 300%', animation: 'iri-shift 5s ease infinite',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'JetBrains Mono', fontSize: '0.72rem', fontWeight: 600, color: '#fff',
        }}>
          {String(step).padStart(2, '0')}
        </div>
        <h4 style={{ margin: 0, color: '#111118' }}>{title}</h4>
      </div>
      {children}
    </div>
  );
}

// Iridescent border for selected option
const selectedStyle = {
  background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4) border-box',
  border: '1.5px solid transparent',
  boxShadow: '0 2px 16px rgba(168,85,247,0.12)',
};
const defaultStyle = {
  background: '#FAFAFA',
  border: '1.5px solid rgba(0,0,0,0.07)',
  boxShadow: 'none',
};

export function Configurator({ config, onUpdate }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const pricing = useMemo(() => {
    const base = (PRODUCT_BASE[config.product] || 7500) * (SIZE_MULT[config.size] || 1.5);
    const colorExtra = COLOR_EXTRA[Math.min(config.numColors, 4)] || 0;
    const finishExtra = config.finishes.reduce((s, f) => s + (FINISH_PRICE[f] || 0), 0);
    const discount = getQtyDiscount(config.quantity);
    const pricePerUnit = Math.round((base + colorExtra + finishExtra) * (1 - discount));
    const subtotal = pricePerUnit * config.quantity;
    const iva = Math.round(subtotal * 0.19);
    return { basePerUnit: Math.round(base), colorExtra, finishExtra, pricePerUnit, subtotal, iva, total: subtotal + iva };
  }, [config]);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = e => onUpdate({ uploadedImage: e.target?.result as string });
    reader.readAsDataURL(file);
  }, [onUpdate]);

  const updateColor = useCallback((idx: number, color: string) => {
    const c = [...config.colors]; c[idx] = color; onUpdate({ colors: c });
  }, [config.colors, onUpdate]);

  const toggleFinish = useCallback((id: string) => {
    onUpdate({ finishes: config.finishes.includes(id) ? config.finishes.filter(f => f !== id) : [...config.finishes, id] });
  }, [config.finishes, onUpdate]);

  const optBtn = (active: boolean) => ({
    ...(active ? selectedStyle : defaultStyle),
    borderRadius: 10, cursor: 'pointer', transition: 'all 0.15s',
  });

  return (
    <section id="configurador" style={{ background: '#F5F5FA', padding: '5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '1rem',
            padding: '6px 18px', borderRadius: 100, background: '#FFFFFF',
            boxShadow: '0 1px 16px rgba(168,85,247,0.1), inset 0 0 0 1px rgba(0,0,0,0.06)',
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: IRI, backgroundSize: '300%', animation: 'iri-shift 3s ease infinite' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.07em', color: '#6B6B80' }}>CONFIGURADOR DE PRODUCTO</span>
          </div>
          <h2 style={{ color: '#111118', margin: '0 0 0.75rem' }}>Diseña tu producto ideal</h2>
          <p style={{ color: '#9CA3AF', fontSize: '0.9rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.7 }}>
            Cada opción actualiza el precio automáticamente. Sin sorpresas al final.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 360px', gap: '2rem', alignItems: 'start' }} className="configurator-grid">

          {/* LEFT: Steps */}
          <div>
            {/* Step 1 */}
            <StepCard step={1} title="Seleccionar Producto">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.55rem' }}>
                {PRODUCTS.map(p => (
                  <button key={p.id} onClick={() => onUpdate({ product: p.id })}
                    style={{ ...optBtn(config.product === p.id), padding: '0.875rem 0.75rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span style={{ fontSize: '1.35rem' }}>{p.icon}</span>
                    <span style={{ fontSize: '0.77rem', fontWeight: 500, color: config.product === p.id ? '#A855F7' : '#374151' }}>{p.name}</span>
                    <span style={{ fontSize: '0.69rem', color: '#9CA3AF' }}>{p.desc}</span>
                  </button>
                ))}
              </div>
            </StepCard>

            {/* Step 2 */}
            <StepCard step={2} title="Elegir Forma">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '0.55rem' }}>
                {SHAPES.map(s => (
                  <button key={s.id} onClick={() => onUpdate({ shape: s.id })}
                    style={{ ...optBtn(config.shape === s.id), padding: '0.75rem 0.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <svg viewBox="0 0 48 48" width={34} height={34} style={{ color: config.shape === s.id ? '#A855F7' : '#CBD5E1', transition: 'color 0.15s' }}>
                      {s.svg}
                    </svg>
                    <span style={{ fontSize: '0.68rem', color: config.shape === s.id ? '#A855F7' : '#9CA3AF' }}>{s.label}</span>
                  </button>
                ))}
              </div>
            </StepCard>

            {/* Step 3 */}
            <StepCard step={3} title="Elegir Tamaño">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {SIZES.map(s => (
                  <button key={s} onClick={() => onUpdate({ size: s })}
                    style={{ ...optBtn(config.size === s), padding: '8px 18px', fontSize: '0.85rem', color: config.size === s ? '#7C3AED' : '#6B6B80', fontFamily: s === 'custom' ? 'inherit' : 'JetBrains Mono, monospace' }}>
                    {s === 'custom' ? 'Personalizado' : s}
                  </button>
                ))}
              </div>
              {config.size === 'custom' && (
                <div style={{ marginTop: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>Tamaño:</span>
                  <input type="number" min={1} max={100} value={config.customSize}
                    onChange={e => onUpdate({ customSize: Number(e.target.value) })}
                    style={{ width: 80, padding: '6px 10px', background: '#F5F5FA', border: '1.5px solid transparent', backgroundImage: 'linear-gradient(#F5F5FA,#F5F5FA), linear-gradient(135deg, #FF0080, #A855F7, #06B6D4)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box', borderRadius: 8, color: '#7C3AED', fontFamily: 'JetBrains Mono', outline: 'none' }}
                  />
                  <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>cm</span>
                </div>
              )}
            </StepCard>

            {/* Step 4 */}
            <StepCard step={4} title="Selección de Colores">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                {[{ n: 1, label: '1 Color' }, { n: 2, label: '2 Colores' }, { n: 3, label: '3 Colores' }, { n: 4, label: 'Multicolor' }].map(({ n, label }) => (
                  <button key={n} onClick={() => onUpdate({ numColors: n })}
                    style={{ ...optBtn(config.numColors === n), padding: '7px 14px', fontSize: '0.78rem', color: config.numColors === n ? '#7C3AED' : '#6B6B80', flexShrink: 0 }}>
                    {label}
                  </button>
                ))}
              </div>

              {config.numColors < 4 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {Array.from({ length: config.numColors }).map((_, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.78rem', color: '#9CA3AF', width: 56 }}>Color {idx + 1}</span>
                      <div style={{ position: 'relative', width: 36, height: 36, borderRadius: 8, overflow: 'hidden', cursor: 'pointer', flexShrink: 0, border: '2px solid rgba(0,0,0,0.06)', boxShadow: `0 2px 10px ${config.colors[idx] || '#A855F7'}40` }}>
                        <div style={{ position: 'absolute', inset: 0, background: config.colors[idx] || '#A855F7' }} />
                        <input type="color" value={config.colors[idx] || '#A855F7'} onChange={e => updateColor(idx, e.target.value)}
                          style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} />
                      </div>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                        {COLOR_PRESETS.map(c => (
                          <button key={c} onClick={() => updateColor(idx, c)} title={c}
                            style={{ width: 20, height: 20, borderRadius: 5, background: c, border: 'none', cursor: 'pointer', flexShrink: 0,
                              outline: config.colors[idx] === c ? '2.5px solid #7C3AED' : '2px solid transparent', outlineOffset: 1, transition: 'outline 0.1s',
                              boxShadow: c === '#FFFFFF' ? '0 0 0 1px rgba(0,0,0,0.12)' : 'none' }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ height: 32, width: 180, borderRadius: 8, background: IRI, backgroundSize: '300% 300%', animation: 'iri-shift 3s ease infinite', boxShadow: '0 2px 12px rgba(168,85,247,0.25)' }} />
                  <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>Gradiente tornasol aplicado</span>
                </div>
              )}
            </StepCard>

            {/* Step 5 */}
            <StepCard step={5} title="Acabados">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
                {FINISHES.map(f => {
                  const active = config.finishes.includes(f.id);
                  return (
                    <button key={f.id} onClick={() => toggleFinish(f.id)}
                      style={{ ...optBtn(active), padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                        background: active ? IRI : 'transparent', backgroundSize: '300%', animation: active ? 'iri-shift 5s ease infinite' : 'none',
                        border: active ? 'none' : '1.5px solid #D0D0DC',
                        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {active && <Check size={10} color="white" strokeWidth={3} />}
                      </div>
                      <span style={{ fontSize: '0.8rem', color: active ? '#7C3AED' : '#374151' }}>{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </StepCard>

            {/* Step 6 */}
            <StepCard step={6} title="Cantidad">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', flexWrap: 'wrap' }}>
                {[
                  { icon: <Minus size={14} />, action: () => onUpdate({ quantity: Math.max(1, config.quantity - (config.quantity <= 10 ? 1 : config.quantity <= 50 ? 5 : 10)) }) },
                  null,
                  { icon: <Plus size={14} />, action: () => onUpdate({ quantity: config.quantity + (config.quantity < 10 ? 1 : config.quantity < 50 ? 5 : 10) }) },
                ].map((btn, i) => btn ? (
                  <button key={i} onClick={btn.action}
                    style={{ width: 36, height: 36, borderRadius: 9, border: '1.5px solid rgba(0,0,0,0.08)', background: '#FAFAFA', color: '#374151', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(white,white) padding-box, linear-gradient(135deg, #FF0080, #A855F7, #06B6D4) border-box'; (e.currentTarget as HTMLElement).style.border = '1.5px solid transparent'; (e.currentTarget as HTMLElement).style.color = '#7C3AED'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#FAFAFA'; (e.currentTarget as HTMLElement).style.border = '1.5px solid rgba(0,0,0,0.08)'; (e.currentTarget as HTMLElement).style.color = '#374151'; }}>
                    {btn.icon}
                  </button>
                ) : (
                  <input key="input" type="number" min={1} max={9999} value={config.quantity} onChange={e => onUpdate({ quantity: Math.max(1, Number(e.target.value)) })}
                    style={{ width: 90, padding: '8px 12px', textAlign: 'center', background: '#F5F5FA', border: '1.5px solid transparent', backgroundImage: 'linear-gradient(#F5F5FA,#F5F5FA), linear-gradient(135deg, #FF0080, #A855F7, #06B6D4)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box', borderRadius: 9, color: '#7C3AED', fontFamily: 'JetBrains Mono', fontSize: '1rem', outline: 'none' }} />
                ))}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {QTY_PRESETS.map(q => (
                    <button key={q} onClick={() => onUpdate({ quantity: q })}
                      style={{ ...optBtn(config.quantity === q), padding: '6px 12px', fontSize: '0.78rem', color: config.quantity === q ? '#7C3AED' : '#9CA3AF', fontFamily: 'JetBrains Mono' }}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
              {config.quantity >= 10 && (
                <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: IRI, backgroundSize: '300%', animation: 'iri-shift 3s ease infinite', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.75rem', background: IRI, backgroundSize: '300%', animation: 'iri-shift 5s ease infinite', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {config.quantity >= 100 ? '30%' : config.quantity >= 50 ? '20%' : '8%'} de descuento por volumen aplicado
                  </span>
                </div>
              )}
            </StepCard>

            {/* Step 7 */}
            <StepCard step={7} title="Cargar Diseño">
              <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/svg+xml,application/pdf"
                onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} style={{ display: 'none' }} />
              {config.uploadedImage ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img src={config.uploadedImage} alt="Diseño subido" style={{ maxWidth: 200, maxHeight: 160, borderRadius: 10, border: '1.5px solid transparent', backgroundImage: 'linear-gradient(white,white), linear-gradient(135deg,#FF0080,#A855F7,#06B6D4)', backgroundOrigin: 'border-box', backgroundClip: 'border-box', display: 'block' }} />
                  <button onClick={() => onUpdate({ uploadedImage: null })} style={{ position: 'absolute', top: -8, right: -8, width: 24, height: 24, borderRadius: '50%', background: '#EF4444', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                    <X size={12} />
                  </button>
                  <button onClick={() => fileInputRef.current?.click()} style={{ display: 'block', marginTop: 8, padding: '6px 14px', borderRadius: 7, border: '1px solid rgba(0,0,0,0.1)', background: '#FAFAFA', color: '#6B6B80', fontSize: '0.78rem', cursor: 'pointer' }}>
                    Cambiar archivo
                  </button>
                </div>
              ) : (
                <div
                  onDrop={e => { e.preventDefault(); setDragOver(false); e.dataTransfer.files[0] && handleFile(e.dataTransfer.files[0]); }}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    borderRadius: 12, padding: '2rem 1.5rem', textAlign: 'center', cursor: 'pointer',
                    background: dragOver ? 'linear-gradient(white,white) padding-box, linear-gradient(135deg,#FF0080,#A855F7,#3B82F6,#06B6D4) border-box' : '#FAFAFA',
                    border: `2px dashed ${dragOver ? 'transparent' : 'rgba(0,0,0,0.1)'}`,
                    transition: 'all 0.2s',
                  }}>
                  <Upload size={28} color={dragOver ? '#A855F7' : '#C0C0CC'} style={{ margin: '0 auto 0.75rem', display: 'block' }} />
                  <p style={{ color: '#374151', fontSize: '0.875rem', margin: '0 0 0.4rem' }}>Sube tu logo, imagen o diseño</p>
                  <p style={{ color: '#9CA3AF', fontSize: '0.75rem', margin: '0 0 0.75rem' }}>PNG, JPG, SVG, PDF · Máx. 10MB</p>
                  <div style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: 7, background: IRI, backgroundSize: '300%', animation: 'iri-shift 5s ease infinite', color: '#fff', fontSize: '0.78rem', fontWeight: 500 }}>
                    Seleccionar archivo
                  </div>
                </div>
              )}
            </StepCard>

            {/* Step 8 */}
            <StepCard step={8} title="Comentarios Adicionales">
              <textarea value={config.comments} onChange={e => onUpdate({ comments: e.target.value })}
                placeholder="Instrucciones especiales, referencias de color, acabados adicionales, requerimientos de empaque..."
                rows={4}
                style={{ width: '100%', padding: '12px 14px', background: '#F5F5FA', border: '1.5px solid rgba(0,0,0,0.08)', borderRadius: 10, color: '#111118', resize: 'vertical', outline: 'none', fontFamily: 'Inter, sans-serif', lineHeight: 1.6, transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                onFocus={e => { (e.target as HTMLElement).style.border = '1.5px solid transparent'; (e.target as HTMLElement).style.backgroundImage = 'linear-gradient(#F5F5FA,#F5F5FA), linear-gradient(135deg,#FF0080,#A855F7,#06B6D4)'; (e.target as HTMLElement).style.backgroundOrigin = 'border-box'; (e.target as HTMLElement).style.backgroundClip = 'padding-box, border-box'; }}
                onBlur={e => { (e.target as HTMLElement).style.border = '1.5px solid rgba(0,0,0,0.08)'; (e.target as HTMLElement).style.backgroundImage = 'none'; (e.target as HTMLElement).style.background = '#F5F5FA'; }}
              />
              <p style={{ fontSize: '0.72rem', color: '#C0C0CC', marginTop: '0.5rem' }}>{config.comments.length}/500 caracteres</p>
            </StepCard>

            {/* Mobile pricing */}
            <div className="lg-hidden" style={{ marginTop: '0.5rem' }}>
              <PricingPanel config={config} pricing={pricing} />
            </div>
          </div>

          {/* RIGHT: Sticky pricing */}
          <div style={{ display: 'none' }} className="pricing-sticky-col">
            <div style={{ position: 'sticky', top: 80 }}>
              <PricingPanel config={config} pricing={pricing} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .configurator-grid { display: grid !important; grid-template-columns: minmax(0,1fr) 360px !important; }
          .pricing-sticky-col { display: block !important; }
          .lg-hidden { display: none !important; }
        }
        @media (max-width: 959px) {
          .configurator-grid { display: block !important; }
        }
      `}</style>
    </section>
  );
}
