// Shared atoms, palette, and helpers for the IQ Travel motion video.

const IQ = {
  navy:       '#0A1430',
  navyDeep:   '#050A1E',
  navyMid:    '#1A2A55',
  navyHi:     '#2D4A8A',
  sunset:     '#FF8A2A',
  amber:      '#FFC247',
  yellow:     '#FFD86B',
  turquoise:  '#36D6E8',
  turquoise2: '#5FE8D9',
  white:      '#F4F1E8',
  ink:        '#0A1430',
};

// Greek-friendly UI font: Manrope works well for UI; Montserrat-Greek loaded via Google.
const FONT_DISPLAY = "'Manrope', 'Inter', system-ui, sans-serif";
const FONT_UI = "'Manrope', 'Inter', system-ui, sans-serif";

// ── Cinematic background: navy gradient + grain + faint vignette ───────────
function CinematicBG({ tint = 'navy', children }) {
  const t = useTime();
  // Subtle drift on the radial highlight
  const px = 50 + Math.sin(t * 0.4) * 8;
  const py = 30 + Math.cos(t * 0.3) * 6;

  const bg = tint === 'sunset'
    ? `radial-gradient(ellipse 80% 60% at ${px}% ${py}%, ${IQ.sunset}40 0%, ${IQ.navy} 55%, ${IQ.navyDeep} 100%)`
    : `radial-gradient(ellipse 70% 55% at ${px}% ${py}%, ${IQ.navyHi}80 0%, ${IQ.navy} 50%, ${IQ.navyDeep} 100%)`;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: bg,
      overflow: 'hidden',
    }}>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0,
        opacity: 0.08,
        mixBlendMode: 'overlay',
        backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"160\\" height=\\"160\\"><filter id=\\"n\\"><feTurbulence type=\\"fractalNoise\\" baseFrequency=\\"0.9\\" numOctaves=\\"2\\" stitchTiles=\\"stitch\\"/></filter><rect width=\\"100%\\" height=\\"100%\\" filter=\\"url(%23n)\\" opacity=\\"1\\"/></svg>")',
        pointerEvents: 'none',
      }}/>
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 90% 80% at 50% 50%, transparent 50%, rgba(0,0,0,0.55) 100%)',
        pointerEvents: 'none',
      }}/>
      {children}
    </div>
  );
}

// Light streaks crossing the frame.
function LightStreaks({ count = 6, color = IQ.turquoise, opacity = 0.4 }) {
  const t = useTime();
  const streaks = [];
  for (let i = 0; i < count; i++) {
    const seed = i * 137.5;
    const phase = (t * 0.15 + i / count) % 1;
    const y = ((seed % 100) / 100) * 1920;
    const x = -200 + phase * 1480;
    const len = 220 + (i % 3) * 80;
    const op = Math.sin(phase * Math.PI) * opacity;
    streaks.push(
      <div key={i} style={{
        position: 'absolute',
        left: x, top: y,
        width: len, height: 1.5,
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        opacity: op,
        transform: `rotate(${-15 + (i % 2) * 30}deg)`,
        filter: `blur(0.5px) drop-shadow(0 0 6px ${color})`,
      }}/>
    );
  }
  return <>{streaks}</>;
}

// Floating particles
function Particles({ count = 30, color = '#fff' }) {
  const t = useTime();
  const items = [];
  for (let i = 0; i < count; i++) {
    const seed = i * 73.13;
    const baseX = ((seed * 9.7) % 1080);
    const baseY = ((seed * 13.3) % 1920);
    const drift = 30 + (i % 5) * 8;
    const speed = 0.3 + (i % 4) * 0.15;
    const x = baseX + Math.sin(t * speed + i) * drift;
    const y = baseY + Math.cos(t * speed * 0.7 + i * 0.5) * drift;
    const size = 1 + (i % 4);
    const op = 0.15 + ((i % 7) / 7) * 0.5;
    items.push(
      <div key={i} style={{
        position: 'absolute',
        left: x, top: y,
        width: size, height: size,
        background: color,
        borderRadius: '50%',
        opacity: op,
        filter: `blur(${size > 2 ? 1 : 0}px)`,
        boxShadow: size > 2 ? `0 0 8px ${color}` : 'none',
      }}/>
    );
  }
  return <>{items}</>;
}

// Persistent Greece 2.0 / EU banner (lower-left, soft float)
function GreeceBanner({ visible = true }) {
  const t = useTime();
  const float = Math.sin(t * 1.2) * 3;
  const glow = 0.5 + Math.sin(t * 1.5) * 0.15;
  if (!visible) return null;
  return (
    <div style={{
      position: 'absolute',
      left: 36, bottom: 44,
      width: 560,
      transform: `translateY(${float}px)`,
      zIndex: 50,
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.94)',
        borderRadius: 12,
        padding: '12px 16px',
        boxShadow: `0 6px 32px rgba(54, 214, 232, ${glow * 0.35}), 0 4px 12px rgba(0,0,0,0.35)`,
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.4)',
      }}>
        <img src="assets/greece-eu-banner.png" alt="Greece 2.0 — Funded by EU" style={{
          width: '100%', display: 'block',
        }}/>
      </div>
    </div>
  );
}

// Scene chrome: a tiny label in upper area — useful for early review
function SceneTag({ label, num }) {
  const { progress } = useSprite();
  const op = progress < 0.05 ? progress / 0.05 : progress > 0.95 ? (1 - progress) / 0.05 : 1;
  return (
    <div style={{
      position: 'absolute',
      top: 64, left: 36,
      display: 'flex', alignItems: 'center', gap: 10,
      opacity: op * 0.8,
      zIndex: 20,
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: 3,
        background: IQ.turquoise,
        boxShadow: `0 0 10px ${IQ.turquoise}`,
      }}/>
      <div style={{
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        fontSize: 13,
        color: IQ.white,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        opacity: 0.9,
      }}>
        {num} · {label}
      </div>
    </div>
  );
}

// Glowing ring used in logo + scanning effects
function GlowRing({ size = 400, color = IQ.turquoise, thickness = 2, opacity = 1, dashed = false }) {
  return (
    <div style={{
      position: 'absolute',
      width: size, height: size,
      left: '50%', top: '50%',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      border: `${thickness}px ${dashed ? 'dashed' : 'solid'} ${color}`,
      opacity,
      boxShadow: `0 0 ${thickness * 8}px ${color}, inset 0 0 ${thickness * 6}px ${color}80`,
      pointerEvents: 'none',
    }}/>
  );
}

// Generic SVG transport icon set (clean line/filled style)
const Icons = {
  taxi: (color = IQ.white) => (
    <svg viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 38l4-12c1-3 3-4 6-4h24c3 0 5 1 6 4l4 12"/>
      <rect x="6" y="38" width="52" height="14" rx="3" fill={color} stroke="none" opacity="0.18"/>
      <rect x="6" y="38" width="52" height="14" rx="3"/>
      <circle cx="18" cy="52" r="4" fill={color}/>
      <circle cx="46" cy="52" r="4" fill={color}/>
      <rect x="22" y="14" width="20" height="6" rx="1" fill={IQ.amber} stroke={IQ.amber}/>
      <text x="32" y="19" fontSize="5" fill={IQ.navy} textAnchor="middle" fontFamily="sans-serif" fontWeight="700" stroke="none">TAXI</text>
    </svg>
  ),
  bus: (color = IQ.white) => (
    <svg viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="10" y="14" width="44" height="32" rx="4"/>
      <rect x="14" y="20" width="8" height="8" fill={color} opacity="0.3" stroke="none"/>
      <rect x="26" y="20" width="8" height="8" fill={color} opacity="0.3" stroke="none"/>
      <rect x="38" y="20" width="12" height="8" fill={color} opacity="0.3" stroke="none"/>
      <line x1="10" y1="38" x2="54" y2="38"/>
      <circle cx="20" cy="50" r="4" fill={color}/>
      <circle cx="44" cy="50" r="4" fill={color}/>
    </svg>
  ),
  train: (color = IQ.white) => (
    <svg viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M14 10h36c4 0 6 2 6 6v28c0 3-2 5-5 5H17c-3 0-5-2-5-5V16c0-4 2-6 6-6z"/>
      <line x1="32" y1="10" x2="32" y2="36"/>
      <rect x="16" y="16" width="14" height="12" fill={color} opacity="0.3" stroke="none"/>
      <rect x="34" y="16" width="14" height="12" fill={color} opacity="0.3" stroke="none"/>
      <circle cx="20" cy="42" r="2" fill={color}/>
      <circle cx="44" cy="42" r="2" fill={color}/>
      <line x1="14" y1="52" x2="22" y2="58"/>
      <line x1="50" y1="52" x2="42" y2="58"/>
    </svg>
  ),
  plane: (color = IQ.white) => (
    <svg viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M32 6 L36 28 L58 36 L58 42 L36 38 L34 52 L42 56 L42 60 L32 58 L22 60 L22 56 L30 52 L28 38 L6 42 L6 36 L28 28 Z" fill={color} fillOpacity="0.15"/>
    </svg>
  ),
  pin: (color = IQ.sunset) => (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M32 4C20 4 12 12 12 24c0 14 20 36 20 36s20-22 20-36c0-12-8-20-20-20z" fill={color} stroke={color} strokeWidth="2"/>
      <circle cx="32" cy="22" r="6" fill={IQ.white}/>
    </svg>
  ),
  scan: (color = IQ.turquoise) => (
    <svg viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
      <path d="M8 20V12c0-2 2-4 4-4h8M44 8h8c2 0 4 2 4 4v8M56 44v8c0 2-2 4-4 4h-8M20 56h-8c-2 0-4-2-4-4v-8"/>
    </svg>
  ),
};

// Mini stylized "IQ" 3D mark used in transitions when full logo too heavy
function IQMark({ size = 200, glow = true }) {
  const t = useTime();
  const shimmer = (Math.sin(t * 2) + 1) / 2;
  return (
    <div style={{
      width: size, height: size,
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      filter: glow ? `drop-shadow(0 0 ${24 + shimmer * 16}px ${IQ.turquoise}90)` : 'none',
    }}>
      <div style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 900,
        fontSize: size * 0.62,
        letterSpacing: '-0.04em',
        background: `linear-gradient(140deg, ${IQ.white} 0%, ${IQ.turquoise} 30%, ${IQ.white} 50%, ${IQ.amber} 75%, ${IQ.sunset} 100%)`,
        backgroundSize: '200% 200%',
        backgroundPosition: `${shimmer * 100}% ${shimmer * 100}%`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: '0 0 30px rgba(54,214,232,0.4)',
      }}>IQ</div>
    </div>
  );
}

Object.assign(window, {
  IQ, FONT_DISPLAY, FONT_UI,
  CinematicBG, LightStreaks, Particles,
  GreeceBanner, SceneTag, GlowRing, Icons, IQMark,
});
