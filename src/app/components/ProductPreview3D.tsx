import { useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';

interface Props {
  shape: string;
  colors: string[];
  size: string;
  numColors: number;
  uploadedImage: string | null;
}

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '');
  if (c.length !== 6) return [168, 85, 247];
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (isNaN(r) || isNaN(g) || isNaN(b)) ? [168, 85, 247] : [r, g, b];
}
const darken = (hex: string, f: number) => { const [r,g,b] = hexToRgb(hex); return `rgb(${Math.round(r*(1-f))},${Math.round(g*(1-f))},${Math.round(b*(1-f))})`; };
const lighten = (hex: string, f: number) => { const [r,g,b] = hexToRgb(hex); return `rgb(${Math.min(255,Math.round(r+(255-r)*f))},${Math.min(255,Math.round(g+(255-g)*f))},${Math.min(255,Math.round(b+(255-b)*f))})`; };

const MULTICOLOR = ['#FF0080', '#FBBF24', '#10B981', '#3B82F6', '#A855F7'];

function drawShapePath(ctx: CanvasRenderingContext2D, shape: string, size: number) {
  ctx.beginPath();
  switch (shape) {
    case 'circular':    ctx.arc(0, 0, size, 0, Math.PI * 2); break;
    case 'cuadrada':    ctx.rect(-size, -size, size * 2, size * 2); break;
    case 'rectangular': ctx.rect(-size * 1.5, -size * 0.7, size * 3, size * 1.4); break;
    case 'hexagonal':
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        i === 0 ? ctx.moveTo(Math.cos(a)*size, Math.sin(a)*size) : ctx.lineTo(Math.cos(a)*size, Math.sin(a)*size);
      }
      ctx.closePath(); break;
    case 'silueta':
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI / 5) * i - Math.PI / 2, r = i % 2 === 0 ? size : size * 0.52;
        i === 0 ? ctx.moveTo(Math.cos(a)*r, Math.sin(a)*r) : ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
      }
      ctx.closePath(); break;
    case 'logo':
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size*0.8,-size*0.8,size*1.1,-size*0.2,size*0.9,size*0.3);
      ctx.bezierCurveTo(size*0.7,size*0.8,size*0.3,size,0,size*1.1);
      ctx.bezierCurveTo(-size*0.3,size,-size*0.7,size*0.8,-size*0.9,size*0.3);
      ctx.bezierCurveTo(-size*1.1,-size*0.2,-size*0.8,-size*0.8,0,-size);
      ctx.closePath(); break;
    default: ctx.arc(0, 0, size, 0, Math.PI * 2);
  }
}

export function ProductPreview3D({ shape, colors, size, numColors, uploadedImage }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (uploadedImage) {
      const img = new Image();
      img.onload = () => { imgRef.current = img; };
      img.src = uploadedImage;
    } else { imgRef.current = null; }
  }, [uploadedImage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = 480; canvas.height = 480;

    const effectiveColors = numColors >= 4 ? MULTICOLOR : colors.slice(0, numColors);
    const baseColor = effectiveColors[0] || '#A855F7';
    let startTime = performance.now();

    const draw = (ts: number) => {
      const elapsed = ts - startTime;
      ctx.clearRect(0, 0, 480, 480);
      const cx = 240, cy = 250, bsize = 100, scaleY = 0.82;
      const floatY = Math.sin(elapsed * 0.0011) * 9;

      // Soft background gradient (light)
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200);
      const [br, bg, bb] = hexToRgb(baseColor);
      bgGrad.addColorStop(0, `rgba(${br},${bg},${bb},0.09)`);
      bgGrad.addColorStop(0.5, `rgba(${br},${bg},${bb},0.03)`);
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 480, 480);

      // Ground shadow (lighter for white bg)
      ctx.save();
      ctx.translate(cx, cy + bsize*scaleY + floatY + 18);
      ctx.scale(1, 0.15);
      const shadowScale = 0.88 - Math.sin(elapsed * 0.0011) * 0.07;
      ctx.globalAlpha = 0.12 - Math.sin(elapsed * 0.0011) * 0.03;
      const sg = ctx.createRadialGradient(0,0,0,0,0,bsize*shadowScale);
      sg.addColorStop(0, '#111118'); sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg;
      drawShapePath(ctx, shape, bsize * shadowScale);
      ctx.fill(); ctx.globalAlpha = 1; ctx.restore();

      // Depth layers
      for (let i = 14; i >= 1; i--) {
        ctx.save();
        ctx.translate(cx + i * 1.0, cy + floatY + i * 0.55);
        ctx.scale(1, scaleY);
        ctx.fillStyle = darken(baseColor, 0.4 + (i/14) * 0.35);
        ctx.globalAlpha = 0.55;
        drawShapePath(ctx, shape, bsize);
        ctx.fill(); ctx.globalAlpha = 1; ctx.restore();
      }

      // Main face
      ctx.save();
      ctx.translate(cx, cy + floatY); ctx.scale(1, scaleY);

      // Iridescent face gradient with hue shift over time
      const hueShift = (elapsed * 0.0003) % 1;
      const faceGrad = ctx.createLinearGradient(-bsize, -bsize * 0.8, bsize, bsize * 0.8);

      if (numColors >= 4) {
        const iridColors = [
          `hsl(${(330 + hueShift * 360) % 360}, 100%, 55%)`,
          `hsl(${(270 + hueShift * 360) % 360}, 90%, 60%)`,
          `hsl(${(210 + hueShift * 360) % 360}, 90%, 55%)`,
          `hsl(${(180 + hueShift * 360) % 360}, 90%, 50%)`,
          `hsl(${(150 + hueShift * 360) % 360}, 80%, 50%)`,
        ];
        iridColors.forEach((c, i) => faceGrad.addColorStop(i / (iridColors.length - 1), c));
      } else if (effectiveColors.length === 1) {
        faceGrad.addColorStop(0, lighten(effectiveColors[0], 0.25));
        faceGrad.addColorStop(0.5, effectiveColors[0]);
        faceGrad.addColorStop(1, darken(effectiveColors[0], 0.2));
      } else {
        effectiveColors.forEach((c, i) => faceGrad.addColorStop(i / (effectiveColors.length - 1), c));
      }

      ctx.shadowColor = `rgba(${hexToRgb(baseColor).join(',')},0.35)`;
      ctx.shadowBlur = 28;
      drawShapePath(ctx, shape, bsize);
      ctx.fillStyle = faceGrad; ctx.fill();
      ctx.shadowBlur = 0;

      // Image overlay
      if (imgRef.current) {
        ctx.save();
        drawShapePath(ctx, shape, bsize); ctx.clip();
        ctx.globalAlpha = 0.65;
        ctx.drawImage(imgRef.current, -bsize, -bsize/scaleY, bsize*2, (bsize*2)/scaleY);
        ctx.globalAlpha = 1; ctx.restore();
      }

      // Specular highlight
      const spec = ctx.createRadialGradient(-bsize*0.28, -bsize*0.35, 0, -bsize*0.1, -bsize*0.2, bsize*0.85);
      spec.addColorStop(0, 'rgba(255,255,255,0.55)');
      spec.addColorStop(0.3, 'rgba(255,255,255,0.2)');
      spec.addColorStop(1, 'transparent');
      drawShapePath(ctx, shape, bsize);
      ctx.fillStyle = spec; ctx.fill();

      ctx.restore();

      // Edge stroke
      ctx.save();
      ctx.translate(cx, cy + floatY); ctx.scale(1, scaleY);
      ctx.strokeStyle = lighten(baseColor, 0.4); ctx.lineWidth = 1.5;
      ctx.shadowColor = `rgba(${hexToRgb(baseColor).join(',')},0.3)`; ctx.shadowBlur = 12;
      drawShapePath(ctx, shape, bsize); ctx.stroke();
      ctx.restore();

      // Label
      ctx.save();
      ctx.font = '500 11px JetBrains Mono, monospace';
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.textAlign = 'center';
      ctx.fillText('VISTA PREVIA · CYBERDUCK 3D', 240, 462);
      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [shape, colors, size, numColors]);

  return (
    <section style={{ background: '#FFFFFF', padding: '5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '1rem', padding: '5px 18px', borderRadius: 100, background: '#FAFAFA', boxShadow: '0 1px 16px rgba(168,85,247,0.1), inset 0 0 0 1px rgba(0,0,0,0.06)' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg, #FF0080, #A855F7, #3B82F6, #06B6D4, #10B981, #FBBF24, #FF0080)', backgroundSize: '300%', animation: 'iri-shift 3s ease infinite' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.07em', color: '#6B6B80' }}>SIMULACIÓN EN TIEMPO REAL</span>
          </div>
          <h2 style={{ color: '#111118', margin: '0 0 0.75rem' }}>Vista Previa 3D</h2>
          <p style={{ color: '#9CA3AF', fontSize: '0.9rem', maxWidth: 440, margin: '0 auto', lineHeight: 1.7 }}>
            La previsualización se actualiza en tiempo real con cada cambio en el configurador.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{
            position: 'relative', borderRadius: 24, padding: '2rem', display: 'inline-block',
            background: 'linear-gradient(white,white) padding-box, linear-gradient(135deg,#FF0080,#A855F7,#3B82F6,#06B6D4,#10B981,#FBBF24,#FF0080) border-box',
            border: '1.5px solid transparent',
            backgroundSize: '100%, 300% 300%', backgroundPosition: '0 0, 0% 50%',
            animation: 'iri-shift 5s ease infinite',
            boxShadow: '0 8px 48px rgba(168,85,247,0.1)',
          }}>
            <canvas ref={canvasRef} style={{ display: 'block', width: 320, height: 320, borderRadius: 14 }} />
            <div style={{ position: 'absolute', top: 14, right: 14, display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.9)', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
              <RotateCcw size={12} color="#A855F7" />
              <span style={{ fontSize: '0.68rem', fontFamily: 'JetBrains Mono', color: '#A855F7', letterSpacing: '0.05em' }}>LIVE</span>
            </div>
          </div>
          <p style={{ color: '#C0C0CC', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.05em' }}>
            ANIMACIÓN SIMULADA · EL PRODUCTO REAL PUEDE VARIAR LIGERAMENTE
          </p>
        </div>
      </div>
    </section>
  );
}
