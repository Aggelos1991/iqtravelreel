// Scene 3: Phone UI Demo
// A floating phone mockup with glassmorphism cards and live Greek UI.

function Scene3Phone({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      <Scene3Inner/>
    </Sprite>
  );
}

function Scene3Inner() {
  const { localTime, duration, progress } = useSprite();
  const t = localTime;

  // Phone tilt + parallax
  const tilt = Math.sin(t * 0.6) * 4;
  const phoneRotY = -8 + tilt;
  const phoneRotZ = -2 + Math.cos(t * 0.5) * 1.5;
  const phoneScale = interpolate(
    [0, 0.6, duration - 0.6, duration],
    [0.7, 1, 1, 1.05],
    Easing.easeOutCubic
  )(t);
  const phoneOp = interpolate(
    [0, 0.4, duration - 0.4, duration],
    [0, 1, 1, 0],
    Easing.linear
  )(t);

  return (
    <>
      <CinematicBG tint="navy"/>
      <Particles count={30} color={IQ.turquoise} />

      {/* Big radial glow behind phone */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '50%',
        width: 1100, height: 1100,
        transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle, ${IQ.turquoise}33 0%, ${IQ.sunset}22 35%, transparent 65%)`,
        filter: 'blur(40px)',
      }}/>

      {/* Headline */}
      <Sprite start={0} end={duration - 0.2}>
        <TextSprite
          text="Κράτησε τη διαδρομή σου."
          x={540} y={130}
          size={62}
          color={IQ.white}
          font={FONT_DISPLAY}
          weight={800}
          align="center"
          letterSpacing="-0.02em"
        />
      </Sprite>

      {/* Phone */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '52%',
        transform: `translate(-50%, -50%) scale(${phoneScale}) rotateY(${phoneRotY}deg) rotateZ(${phoneRotZ}deg)`,
        opacity: phoneOp,
        transformStyle: 'preserve-3d',
        perspective: 1400,
        filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.6)) drop-shadow(0 0 60px rgba(54,214,232,0.3))',
      }}>
        <PhoneFrame t={t} duration={duration}/>
      </div>

      {/* Floating side cards */}
      <FloatingCards t={t} duration={duration}/>
    </>
  );
}

function PhoneFrame({ t, duration }) {
  const W = 480, H = 980;
  return (
    <div style={{
      width: W, height: H,
      borderRadius: 64,
      background: `linear-gradient(160deg, #2A3258, #0D1330 60%, #1A2244)`,
      padding: 8,
      boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.15), inset 0 -4px 12px rgba(0,0,0,0.5)',
      position: 'relative',
    }}>
      {/* Screen */}
      <div style={{
        width: '100%', height: '100%',
        borderRadius: 56,
        background: '#08102A',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <PhoneScreen t={t} duration={duration}/>
        {/* Notch */}
        <div style={{
          position: 'absolute',
          left: '50%', top: 18,
          transform: 'translateX(-50%)',
          width: 130, height: 32,
          background: '#000',
          borderRadius: 18,
          zIndex: 10,
        }}/>
        {/* Glass shimmer */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(${110 + Math.sin(t) * 8}deg, transparent 35%, rgba(255,255,255,0.08) 50%, transparent 65%)`,
          pointerEvents: 'none',
        }}/>
      </div>
    </div>
  );
}

function PhoneScreen({ t, duration }) {
  // Sequence:
  // 0.0–1.0: search input filling in
  // 1.0–2.4: results appearing (3 transport modes)
  // 2.4–3.4: selected option highlights, "Κράτηση" button glows
  // 3.4–end: confirmation checkmark
  const phase = t < 1.0 ? 'search' : t < 2.4 ? 'results' : t < 3.6 ? 'selected' : 'confirmed';

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: `linear-gradient(180deg, ${IQ.navyDeep} 0%, #0F1B40 50%, ${IQ.navy} 100%)`,
      padding: '70px 24px 32px',
      fontFamily: FONT_UI,
      color: IQ.white,
    }}>
      {/* Status bar mock */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 14, opacity: 0.7, padding: '0 16px 16px',
      }}>
        <span>9:41</span>
        <span>●●●●</span>
      </div>

      {/* App header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '0 8px 18px',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `linear-gradient(140deg, ${IQ.turquoise}, ${IQ.sunset})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, fontSize: 16, color: IQ.navy,
          letterSpacing: '-0.04em',
        }}>IQ</div>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>iQtravel</div>
        <div style={{ flex: 1 }}/>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}/>
      </div>

      {/* Search input */}
      <SearchInput t={t}/>

      {/* From → To */}
      <FromTo t={t}/>

      {/* Results */}
      {(phase === 'results' || phase === 'selected') && (
        <ResultsList t={t} phase={phase}/>
      )}

      {phase === 'confirmed' && <Confirmed t={t - 3.6}/>}
    </div>
  );
}

function SearchInput({ t }) {
  const text = 'Σύνταγμα → Πειραιάς';
  const typed = Math.floor(clamp(t / 0.8, 0, 1) * text.length);
  const visible = text.slice(0, typed);
  const cursor = (Math.floor(t * 4) % 2) === 0;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '14px 16px',
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: 14,
      marginBottom: 14,
    }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={IQ.turquoise} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7"/>
        <path d="m21 21-4.3-4.3"/>
      </svg>
      <span style={{ fontSize: 16, fontWeight: 500 }}>
        {visible}{t < 1.0 && cursor ? '|' : ''}
      </span>
    </div>
  );
}

function FromTo({ t }) {
  const show = t > 0.85 ? Math.min(1, (t - 0.85) / 0.4) : 0;
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 10,
      padding: '12px 14px',
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 14,
      marginBottom: 14,
      opacity: show,
      transform: `translateY(${(1 - show) * 8}px)`,
    }}>
      <Row dot={IQ.turquoise} label="Από" value="Πλατεία Συντάγματος"/>
      <div style={{ height: 1, background: 'rgba(255,255,255,0.1)' }}/>
      <Row dot={IQ.sunset} label="Προς" value="Λιμάνι Πειραιά"/>
    </div>
  );
}
function Row({ dot, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 10, height: 10, borderRadius: 5, background: dot, boxShadow: `0 0 10px ${dot}` }}/>
      <div style={{ fontSize: 12, opacity: 0.6, width: 44 }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 600, flex: 1 }}>{value}</div>
    </div>
  );
}

function ResultsList({ t, phase }) {
  const options = [
    { icon: 'taxi',  label: 'Ταξί',          eta: '4 λεπτά',   price: '€12,40', color: IQ.amber,    selected: true },
    { icon: 'bus',   label: 'Λεωφορείο 040', eta: '8 λεπτά',  price: '€1,20',  color: IQ.turquoise },
    { icon: 'train', label: 'Μετρό Γρ. 1',   eta: '6 λεπτά',  price: '€1,40',  color: IQ.white },
  ];
  const baseStart = 1.0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {options.map((o, i) => {
        const s = baseStart + i * 0.18;
        const show = clamp((t - s) / 0.4, 0, 1);
        const Comp = Icons[o.icon];
        const isSel = phase === 'selected' && o.selected;
        const pulse = isSel ? (Math.sin((t - 2.4) * 6) + 1) / 2 : 0;
        return (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '14px 14px',
            background: isSel
              ? `linear-gradient(135deg, ${IQ.amber}30, ${IQ.sunset}20)`
              : 'rgba(255,255,255,0.06)',
            border: isSel
              ? `2px solid ${IQ.amber}`
              : '1px solid rgba(255,255,255,0.1)',
            borderRadius: 14,
            opacity: show,
            transform: `translateY(${(1 - show) * 12}px) scale(${0.97 + show * 0.03 + pulse * 0.01})`,
            boxShadow: isSel ? `0 0 ${20 + pulse * 14}px ${IQ.amber}80` : 'none',
            transition: 'box-shadow 0.2s',
          }}>
            <div style={{
              width: 44, height: 44,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 12,
              background: `linear-gradient(140deg, ${o.color}40, ${o.color}10)`,
              border: `1px solid ${o.color}60`,
            }}>
              <div style={{ width: 28, height: 28 }}><Comp color={o.color}/></div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{o.label}</div>
              <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>{o.eta}</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: o.color }}>{o.price}</div>
          </div>
        );
      })}
      {/* Book button */}
      {phase === 'selected' && (
        <BookButton t={t - 2.4}/>
      )}
    </div>
  );
}

function BookButton({ t }) {
  const show = clamp(t / 0.4, 0, 1);
  const pulse = (Math.sin(t * 4) + 1) / 2;
  return (
    <div style={{
      marginTop: 8,
      padding: '16px',
      background: `linear-gradient(135deg, ${IQ.sunset}, ${IQ.amber})`,
      borderRadius: 14,
      textAlign: 'center',
      fontSize: 18,
      fontWeight: 800,
      color: IQ.navy,
      letterSpacing: '-0.01em',
      opacity: show,
      transform: `scale(${0.96 + show * 0.04 + pulse * 0.01})`,
      boxShadow: `0 8px 24px ${IQ.sunset}90, 0 0 ${20 + pulse * 14}px ${IQ.amber}90`,
    }}>
      Κράτηση τώρα
    </div>
  );
}

function Confirmed({ t }) {
  // Big checkmark animation
  const draw = clamp(t / 0.5, 0, 1);
  const scale = Easing.easeOutBack(clamp(t / 0.6, 0, 1));
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 24,
      background: `radial-gradient(circle at 50% 50%, ${IQ.turquoise}30, transparent 60%)`,
    }}>
      <div style={{
        width: 140, height: 140,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${IQ.turquoise}, ${IQ.turquoise2})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${scale})`,
        boxShadow: `0 0 80px ${IQ.turquoise}, 0 0 30px ${IQ.turquoise}80`,
      }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M20 42 L34 56 L60 28"
            stroke="#0A1430" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="80" strokeDashoffset={80 * (1 - draw)}/>
        </svg>
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: IQ.white, letterSpacing: '-0.02em' }}>
        Επιβεβαίωση κράτησης
      </div>
      <div style={{ fontSize: 14, opacity: 0.7 }}>Ο οδηγός είναι καθ' οδόν</div>
    </div>
  );
}

function FloatingCards({ t, duration }) {
  // Two glass info cards floating beside the phone
  const card1Op = interpolate([0, 1.4, 2.0, duration - 0.5, duration], [0, 0, 1, 1, 0], Easing.easeOutCubic)(t);
  const card2Op = interpolate([0, 1.8, 2.4, duration - 0.5, duration], [0, 0, 1, 1, 0], Easing.easeOutCubic)(t);
  const float1 = Math.sin(t * 1.2) * 8;
  const float2 = Math.cos(t * 1.0) * 6;

  return (
    <>
      <div style={{
        position: 'absolute',
        left: 60, top: 600 + float1,
        width: 260,
        padding: '18px 20px',
        background: 'rgba(10, 20, 48, 0.7)',
        backdropFilter: 'blur(20px)',
        border: `1.5px solid ${IQ.turquoise}80`,
        borderRadius: 20,
        opacity: card1Op,
        transform: `rotate(-4deg)`,
        boxShadow: `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${IQ.turquoise}30`,
      }}>
        <div style={{ fontSize: 12, color: IQ.turquoise, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
          Live ETA
        </div>
        <div style={{ fontSize: 36, fontWeight: 900, color: IQ.white, letterSpacing: '-0.03em' }}>4 λεπτά</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>Ταξί έρχεται</div>
      </div>

      <div style={{
        position: 'absolute',
        right: 50, top: 1100 + float2,
        width: 280,
        padding: '18px 20px',
        background: 'rgba(10, 20, 48, 0.7)',
        backdropFilter: 'blur(20px)',
        border: `1.5px solid ${IQ.amber}80`,
        borderRadius: 20,
        opacity: card2Op,
        transform: `rotate(5deg)`,
        boxShadow: `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${IQ.amber}30`,
      }}>
        <div style={{ fontSize: 12, color: IQ.amber, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
          Πληρωμή
        </div>
        <div style={{ fontSize: 36, fontWeight: 900, color: IQ.white, letterSpacing: '-0.03em' }}>€12,40</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>Apple Pay · Κάρτα</div>
      </div>
    </>
  );
}

window.Scene3Phone = Scene3Phone;
