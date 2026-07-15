import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const IRI = 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)';
const IRI_COLORS = ['#FF0080', '#A855F7', '#3B82F6', '#06B6D4', '#10B981', '#FBBF24'];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      color: IRI_COLORS[Math.floor(Math.random() * IRI_COLORS.length)],
      alpha: Math.random() * 0.5 + 0.15,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = 0.06 * (1 - d / 110);
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#FAFAFA', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />

      {/* Soft iridescent blobs */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,0,128,0.04) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', paddingTop: '6rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 18px', borderRadius: 100, marginBottom: '2rem',
          background: '#FFFFFF',
          boxShadow: '0 1px 16px rgba(168,85,247,0.12), inset 0 0 0 1px rgba(0,0,0,0.06)',
        }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: IRI, backgroundSize: '300%', animation: 'iri-shift 3s ease infinite',
          }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.07em', color: '#6B6B80' }}>
            IMPRESIÓN 3D PERSONALIZADA · COLOMBIA
          </span>
        </div>

        {/* Headline */}
        <h1 style={{ margin: '0 0 1.5rem', color: '#111118', maxWidth: 780 }}>
          Personaliza tu
          <span style={{
            display: 'block',
            background: IRI, backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', animation: 'iri-shift 5s ease infinite',
          }}>
            producto en segundos
          </span>
        </h1>

        <p style={{ fontSize: '1.05rem', color: '#6B6B80', maxWidth: 540, lineHeight: 1.75, margin: '0 0 2.5rem' }}>
          Configura tamaño, colores y características. Obtén tu precio en tiempo real sin hablar con nadie.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href="#configurador"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 32px', borderRadius: 100, textDecoration: 'none',
              background: IRI, backgroundSize: '300% 300%',
              animation: 'iri-shift 5s ease infinite',
              color: '#fff', fontWeight: 700, fontSize: '0.95rem',
              boxShadow: '0 4px 24px rgba(168,85,247,0.4)',
              transition: 'box-shadow 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 36px rgba(168,85,247,0.55)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(168,85,247,0.4)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
          >
            Comenzar Diseño <ArrowRight size={16} />
          </a>
          <a
            href="#beneficios"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 32px', borderRadius: 100, textDecoration: 'none',
              background: '#FFFFFF', color: '#111118',
              fontWeight: 500, fontSize: '0.95rem',
              boxShadow: '0 1px 16px rgba(0,0,0,0.08)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(168,85,247,0.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 16px rgba(0,0,0,0.08)'; }}
          >
            Conoce más
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '3rem', marginTop: '4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { value: '+2,400', label: 'Productos entregados', color: '#A855F7' },
            { value: '48h', label: 'Tiempo promedio de entrega', color: '#3B82F6' },
            { value: '98%', label: 'Clientes satisfechos', color: '#10B981' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.75rem', fontWeight: 600, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.78rem', color: '#9CA3AF', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: '#C0C0CC', animation: 'bounce 2s infinite' }}>
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}>EXPLORAR</span>
          <ChevronDown size={15} />
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(6px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
