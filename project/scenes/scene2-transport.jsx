// Scene 2: Transport Integration (animated map with multi-modal routes)
// We see a stylized navy world map. Routes draw themselves between cities,
// with moving dots representing live transport. Bullet captions appear in sequence.

function Scene2Transport({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      <Scene2Inner/>
    </Sprite>
  );
}

function Scene2Inner() {
  const { localTime, duration, progress } = useSprite();
  const t = localTime;

  // Subtle camera "pan" via parallax
  const camX = Math.sin(t * 0.3) * 18;
  const camY = Math.cos(t * 0.25) * 12;

  return (
    <>
      <CinematicBG tint="navy"/>

      {/* Map layer */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `translate(${camX}px, ${camY}px) scale(${1 + progress * 0.06})`,
        transformOrigin: 'center',
      }}>
        <StylizedMap time={t}/>
      </div>

      <LightStreaks count={4} color={IQ.amber} opacity={0.35}/>

      {/* Bullet captions cycle through */}
      <BulletCycle t={t}/>

      {/* Top headline */}
      <Sprite start={0.1} end={duration - 0.2}>
        <TextSprite
          text="Ένα ταξίδι. Πολλοί τρόποι."
          x={540} y={140}
          size={64}
          color={IQ.white}
          font={FONT_DISPLAY}
          weight={800}
          align="center"
          entryDur={0.5}
          exitDur={0.4}
          letterSpacing="-0.02em"
        />
      </Sprite>
    </>
  );
}

// ── Stylized world map: hand-drawn dotted continents + route arcs ──────────
function StylizedMap({ time }) {
  // 1080x1920 canvas; we put map roughly in the middle 1080x1080 area.
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="mapGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={IQ.navyHi} stopOpacity="0.45"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
        <linearGradient id="routeAmber" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IQ.amber} stopOpacity="0"/>
          <stop offset="40%" stopColor={IQ.amber}/>
          <stop offset="60%" stopColor={IQ.sunset}/>
          <stop offset="100%" stopColor={IQ.sunset} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="routeCyan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IQ.turquoise} stopOpacity="0"/>
          <stop offset="50%" stopColor={IQ.turquoise}/>
          <stop offset="100%" stopColor={IQ.turquoise} stopOpacity="0"/>
        </linearGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="3"/>
          <feComponentTransfer><feFuncA type="linear" slope="2"/></feComponentTransfer>
        </filter>
      </defs>

      <ellipse cx="540" cy="900" rx="520" ry="520" fill="url(#mapGlow)"/>

      {/* Latitude/longitude grid */}
      <g stroke={IQ.turquoise} strokeOpacity="0.15" strokeWidth="1">
        {[300, 500, 700, 900, 1100, 1300, 1500].map((y) => (
          <line key={'h'+y} x1="0" y1={y} x2="1080" y2={y}/>
        ))}
        {[140, 320, 540, 760, 940].map((x) => (
          <line key={'v'+x} x1={x} y1="200" x2={x} y2="1600"/>
        ))}
      </g>

      {/* Stylized continent dots — Greece-centric */}
      <DottedContinents time={time}/>

      {/* Cities */}
      <Cities time={time}/>

      {/* Animated route arcs — drawn over time */}
      <RouteArcs time={time}/>
    </svg>
  );
}

function DottedContinents({ time }) {
  // Generate dot grid that lights up like a holographic map
  const dots = [];
  const seedRand = (i) => {
    // Deterministic pseudo-random
    const x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  // Loose pattern of dots to suggest mediterranean / europe
  const region = [
    // {x, y, density}
    { cx: 540, cy: 760, rx: 280, ry: 160 },  // mediterranean
    { cx: 480, cy: 600, rx: 240, ry: 140 },  // europe
    { cx: 720, cy: 720, rx: 180, ry: 120 },  // middle east
    { cx: 320, cy: 680, rx: 140, ry: 90 },   // iberia
    { cx: 540, cy: 920, rx: 200, ry: 100 },  // n. africa
  ];

  let i = 0;
  for (const r of region) {
    const count = Math.floor((r.rx * r.ry) / 400);
    for (let n = 0; n < count; n++) {
      const a = seedRand(i + 1) * Math.PI * 2;
      const rd = Math.sqrt(seedRand(i + 7));
      const x = r.cx + Math.cos(a) * r.rx * rd;
      const y = r.cy + Math.sin(a) * r.ry * rd;
      const tw = (Math.sin(time * 1.5 + i * 0.7) + 1) / 2;
      dots.push(
        <circle key={i} cx={x} cy={y} r={1.6 + tw * 0.8}
          fill={IQ.turquoise2}
          opacity={0.35 + tw * 0.4}
        />
      );
      i++;
    }
  }
  return <g>{dots}</g>;
}

function Cities({ time }) {
  const cities = [
    { x: 540, y: 800, name: 'Athens', big: true },
    { x: 580, y: 770, name: '' },
    { x: 460, y: 760, name: '' },
    { x: 660, y: 710, name: '' },
    { x: 380, y: 680, name: '' },
    { x: 720, y: 850, name: '' },
    { x: 480, y: 620, name: '' },
    { x: 600, y: 880, name: '' },
  ];
  return (
    <g>
      {cities.map((c, i) => {
        const pulse = (Math.sin(time * 2 + i) + 1) / 2;
        const r = c.big ? 8 : 4;
        return (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={r + pulse * 6} fill={IQ.amber} opacity={0.18}/>
            <circle cx={c.x} cy={c.y} r={r} fill={IQ.amber}/>
            {c.big && (
              <>
                <circle cx={c.x} cy={c.y} r={r + 4} fill="none" stroke={IQ.white} strokeWidth="2"/>
                <text x={c.x + 14} y={c.y + 5} fill={IQ.white} fontSize="20" fontFamily="Manrope, sans-serif" fontWeight="700">{c.name}</text>
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

function RouteArcs({ time }) {
  // Routes between cities; each arc draws over a window
  const routes = [
    { from: [540, 800], to: [380, 680], start: 0.6, color: 'url(#routeAmber)', strokeColor: IQ.amber },
    { from: [540, 800], to: [720, 710], start: 1.0, color: 'url(#routeCyan)', strokeColor: IQ.turquoise },
    { from: [540, 800], to: [480, 620], start: 1.4, color: 'url(#routeAmber)', strokeColor: IQ.sunset },
    { from: [540, 800], to: [660, 880], start: 1.8, color: 'url(#routeCyan)', strokeColor: IQ.turquoise },
    { from: [540, 800], to: [320, 760], start: 2.2, color: 'url(#routeAmber)', strokeColor: IQ.amber },
  ];

  return (
    <g>
      {routes.map((r, i) => {
        const draw = clamp((time - r.start) / 0.9, 0, 1);
        if (draw <= 0) return null;
        const [x1, y1] = r.from, [x2, y2] = r.to;
        // Quadratic curve with raised midpoint
        const mx = (x1 + x2) / 2;
        const my = Math.min(y1, y2) - 80 - i * 12;
        const path = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
        // Approximate length for stroke-dash anim
        const len = 600;
        return (
          <g key={i}>
            <path d={path} fill="none" stroke={r.strokeColor} strokeWidth="3"
              strokeDasharray={len}
              strokeDashoffset={len * (1 - draw)}
              opacity={0.85}
              filter="url(#softGlow)"
              strokeLinecap="round"
            />
            {/* Moving dot along path */}
            {draw > 0.4 && (
              <RouteDot x1={x1} y1={y1} x2={x2} y2={y2} mx={mx} my={my}
                t={Math.min(1, (time - r.start - 0.4) / 1.5)} color={r.strokeColor}/>
            )}
          </g>
        );
      })}
    </g>
  );
}

function RouteDot({ x1, y1, x2, y2, mx, my, t, color }) {
  // Quadratic Bezier point
  const u = 1 - t;
  const x = u*u*x1 + 2*u*t*mx + t*t*x2;
  const y = u*u*y1 + 2*u*t*my + t*t*y2;
  return (
    <>
      <circle cx={x} cy={y} r="14" fill={color} opacity="0.25"/>
      <circle cx={x} cy={y} r="6" fill={color}/>
      <circle cx={x} cy={y} r="3" fill="#fff"/>
    </>
  );
}

// ── Bullet captions cycling at the bottom ───────────────────────────────────
function BulletCycle({ t }) {
  const items = [
    { icon: 'taxi', label: 'Ταξί με ένα tap', color: IQ.amber },
    { icon: 'bus', label: 'Αστικά λεωφορεία', color: IQ.turquoise },
    { icon: 'train', label: 'Τρένα & υπεραστικά', color: IQ.white },
    { icon: 'plane', label: 'Πτήσεις & ταξίδια', color: IQ.sunset },
  ];

  // Each bullet has a 1.4s window
  const bulletDur = 1.4;
  const startOffset = 0.8;

  return (
    <>
      {items.map((item, i) => {
        const s = startOffset + i * bulletDur;
        const e = s + bulletDur + 0.3;
        if (t < s || t > e) return null;
        return <BulletCard key={i} item={item} t={t - s} dur={bulletDur + 0.3}/>;
      })}
    </>
  );
}

function BulletCard({ item, t, dur }) {
  const Comp = Icons[item.icon];
  // Slide in from below, hold, slide out up
  const inDur = 0.35, outDur = 0.35;
  const exitStart = dur - outDur;
  let opacity = 1, ty = 0, scale = 1;
  if (t < inDur) {
    const p = Easing.easeOutBack(t / inDur);
    opacity = p; ty = (1 - p) * 60; scale = 0.92 + 0.08 * p;
  } else if (t > exitStart) {
    const p = Easing.easeInQuad((t - exitStart) / outDur);
    opacity = 1 - p; ty = -p * 30; scale = 1 - p * 0.04;
  }

  return (
    <div style={{
      position: 'absolute',
      left: '50%', top: 1480,
      transform: `translate(-50%, ${ty}px) scale(${scale})`,
      opacity,
      display: 'flex', alignItems: 'center', gap: 24,
      padding: '24px 40px',
      background: 'rgba(10, 20, 48, 0.85)',
      backdropFilter: 'blur(24px)',
      border: `1.5px solid ${item.color}80`,
      borderRadius: 24,
      boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 60px ${item.color}40, inset 0 1px 0 rgba(255,255,255,0.1)`,
    }}>
      <div style={{
        width: 80, height: 80,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `linear-gradient(140deg, ${item.color}40, ${item.color}10)`,
        borderRadius: 20,
        border: `1px solid ${item.color}60`,
        filter: `drop-shadow(0 0 16px ${item.color}90)`,
        position: 'relative',
      }}>
        <div style={{ width: 56, height: 56 }}><Comp color={item.color}/></div>
        {/* Check badge — CENTERED on the square, large */}
        <div style={{
          position: 'absolute',
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 64, height: 64,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${IQ.turquoise}, ${IQ.turquoise2})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 12px rgba(0,0,0,0.5), 0 0 18px ${IQ.turquoise}`,
        }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5 L10 17.5 L19 7" stroke="#0A1430" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 56,
        fontWeight: 800,
        color: IQ.white,
        letterSpacing: '-0.02em',
      }}>
        {item.label}
      </div>
    </div>
  );
}

window.Scene2Transport = Scene2Transport;
