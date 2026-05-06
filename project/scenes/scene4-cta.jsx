// Scene 4: Final CTA — QR codes, badges, ending logo

function Scene4CTA({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      <Scene4Inner/>
    </Sprite>
  );
}

function Scene4Inner() {
  const { localTime, duration, progress } = useSprite();
  const t = localTime;

  return (
    <>
      <CinematicBG tint="navy"/>
      <LightStreaks count={6} color={IQ.turquoise} opacity={0.4}/>
      <Particles count={40} color={IQ.amber}/>

      {/* Sunset glow behind logo */}
      <div style={{
        position: 'absolute',
        left: '50%', top: 380,
        width: 700, height: 700,
        transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle, ${IQ.sunset}40 0%, transparent 60%)`,
        filter: 'blur(30px)',
      }}/>

      {/* Logo */}
      <FinalLogo t={t} duration={duration}/>

      {/* Orbiting transport icons around logo */}
      <Sprite start={0.6} end={duration - 0.1}>
        <OrbitingIcons centerX={540} centerY={380}/>
      </Sprite>

      {/* Headline */}
      <Sprite start={0.4} end={duration - 0.1}>
        <TextSprite
          text="Μία εφαρμογή. Κάθε ταξίδι."
          x={540} y={720}
          size={66}
          color={IQ.white}
          font={FONT_DISPLAY}
          weight={800}
          align="center"
          letterSpacing="-0.02em"
          entryDur={0.5}
        />
      </Sprite>

      <Sprite start={1.1} end={duration - 0.1}>
        <TextSprite
          text="Κατέβασε το iQtravel σήμερα"
          x={540} y={820}
          size={36}
          color={IQ.amber}
          font={FONT_DISPLAY}
          weight={600}
          align="center"
          letterSpacing="0.01em"
          entryDur={0.5}
        />
      </Sprite>

      {/* QR codes */}
      <QRBlock t={t} duration={duration}/>

      {/* Feature strip — animated stats above QR */}
      <Sprite start={1.4} end={duration - 0.1}>
        <FeatureStrip/>
      </Sprite>

      {/* Bottom CTA strip */}
      <Sprite start={1.6} end={duration - 0.1}>
        <ScanCTA/>
      </Sprite>

      {/* Floating ratings + ticker at bottom */}
      <Sprite start={2.2} end={duration - 0.1}>
        <RatingsBlock/>
      </Sprite>
    </>
  );
}

// Orbiting transport icons around final logo
function OrbitingIcons({ centerX, centerY }) {
  const t = useTime();
  const items = [
    { Icon: Icons.taxi, color: IQ.amber, angle: 0 },
    { Icon: Icons.bus, color: IQ.turquoise, angle: 90 },
    { Icon: Icons.train, color: IQ.sunset, angle: 180 },
    { Icon: Icons.plane, color: IQ.skyblue, angle: 270 },
  ];
  const rx = 240, ry = 230;
  const speed = 18; // deg/s
  return (
    <>
      {items.map((it, i) => {
        const a = (it.angle + t * speed) * Math.PI / 180;
        const x = centerX + Math.cos(a) * rx;
        const y = centerY + Math.sin(a) * ry;
        const depth = (Math.sin(a) + 1) / 2; // 0 back, 1 front
        const scale = 0.7 + depth * 0.5;
        const opacity = 0.4 + depth * 0.6;
        const Comp = it.Icon;
        return (
          <div key={i} style={{
            position: 'absolute',
            left: x, top: y,
            width: 56, height: 56,
            transform: `translate(-50%,-50%) scale(${scale})`,
            opacity,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `radial-gradient(circle, ${it.color}30, transparent 70%)`,
            borderRadius: '50%',
            filter: `drop-shadow(0 0 14px ${it.color}90)`,
            zIndex: depth > 0.5 ? 5 : 1,
          }}>
            <div style={{ width: 36, height: 36 }}>
              <Comp color={it.color}/>
            </div>
          </div>
        );
      })}
    </>
  );
}

function FeatureStrip() {
  const t = useTime();
  const items = [
    { num: '50K+', lbl: 'Δρομολόγια', color: IQ.turquoise },
    { num: '4', lbl: 'Μέσα μεταφοράς', color: IQ.amber },
    { num: '24/7', lbl: 'Υποστήριξη', color: IQ.sunset },
    { num: '€0', lbl: 'Έξοδα κράτησης', color: IQ.skyblue },
  ];
  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0, top: 880,
      display: 'flex', justifyContent: 'center', gap: 18,
      padding: '0 60px',
    }}>
      {items.map((it, i) => {
        const local = t - i * 0.12;
        const enter = clamp(local / 0.4, 0, 1);
        const ease = 1 - Math.pow(1 - enter, 3);
        const pulse = (Math.sin(t * 2 + i) + 1) / 2;
        return (
          <div key={i} style={{
            flex: 1,
            opacity: ease,
            transform: `translateY(${(1 - ease) * 24}px)`,
            padding: '14px 10px',
            background: `linear-gradient(180deg, ${it.color}28, ${it.color}10)`,
            border: `1px solid ${it.color}55`,
            borderRadius: 18,
            backdropFilter: 'blur(10px)',
            textAlign: 'center',
            boxShadow: `0 0 ${10 + pulse * 12}px ${it.color}40`,
          }}>
            <div style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 36, fontWeight: 800,
              color: it.color,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              textShadow: `0 0 14px ${it.color}80`,
            }}>{it.num}</div>
            <div style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 15, fontWeight: 600,
              color: IQ.white, opacity: 0.85,
              marginTop: 6,
              letterSpacing: '0.01em',
            }}>{it.lbl}</div>
          </div>
        );
      })}
    </div>
  );
}

function RatingsBlock() {
  const t = useTime();
  return (
    <div style={{
      position: 'absolute',
      left: '50%', top: 1740,
      transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 28,
    }}>
      <RatingCard num="4.9" stars={5} label="App Store" color={IQ.amber} delay={0}/>
      <div style={{
        width: 1, height: 60,
        background: `linear-gradient(180deg, transparent, ${IQ.white}40, transparent)`,
      }}/>
      <RatingCard num="4.8" stars={5} label="Google Play" color={IQ.turquoise} delay={0.2}/>
    </div>
  );
}

function RatingCard({ num, stars, label, color, delay }) {
  const t = useTime();
  const local = t - delay;
  const enter = clamp(local / 0.5, 0, 1);
  const ease = 1 - Math.pow(1 - enter, 3);
  const pulse = (Math.sin(t * 2.5) + 1) / 2;
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      opacity: ease,
      transform: `translateY(${(1 - ease) * 16}px)`,
    }}>
      <div style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 44, fontWeight: 800,
        color: IQ.white,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        textShadow: `0 0 14px ${color}90`,
      }}>{num}</div>
      <div style={{ display: 'flex', gap: 3, marginTop: 6 }}>
        {Array.from({ length: stars }).map((_, i) => (
          <svg key={i} width="18" height="18" viewBox="0 0 24 24" style={{
            filter: `drop-shadow(0 0 ${4 + pulse * 4}px ${color})`,
          }}>
            <path d="M12 2 L14.5 9 L22 9.5 L16 14 L18 22 L12 17.5 L6 22 L8 14 L2 9.5 L9.5 9 Z"
              fill={color}/>
          </svg>
        ))}
      </div>
      <div style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 14, fontWeight: 600,
        color: IQ.white, opacity: 0.7,
        marginTop: 6, letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}>{label}</div>
    </div>
  );
}

function FinalLogo({ t, duration }) {
  const scale = interpolate(
    [0, 0.6, duration - 0.4, duration],
    [0.6, 1, 1, 1.08],
    Easing.easeOutBack
  )(t);
  const op = interpolate([0, 0.4, duration - 0.3, duration], [0, 1, 1, 0], Easing.linear)(t);
  const rimPulse = (Math.sin(t * 2.5) + 1) / 2;
  const ringRot = t * 12;

  return (
    <>
      {/* Outer dashed orbit ring */}
      <div style={{
        position: 'absolute',
        left: '50%', top: 380,
        width: 560, height: 560,
        transform: `translate(-50%, -50%) rotate(${ringRot}deg) scale(${scale})`,
        opacity: op * 0.5,
        borderRadius: '50%',
        border: `2px dashed ${IQ.turquoise}80`,
      }}/>
      {/* Inner spinning ring with dots */}
      <div style={{
        position: 'absolute',
        left: '50%', top: 380,
        width: 460, height: 460,
        transform: `translate(-50%, -50%) rotate(${-ringRot * 1.3}deg) scale(${scale})`,
        opacity: op * 0.7,
      }}>
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: '50%', top: '50%',
            width: 10, height: 10,
            background: i % 2 ? IQ.amber : IQ.turquoise,
            borderRadius: '50%',
            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-230px)`,
            boxShadow: `0 0 12px ${i % 2 ? IQ.amber : IQ.turquoise}`,
          }}/>
        ))}
      </div>

      <div style={{
        position: 'absolute',
        left: '50%', top: 380,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: op,
        width: 380, height: 380,
        zIndex: 3,
      }}>
        {/* Conic glow halo */}
        <div style={{
          position: 'absolute', inset: -16,
          borderRadius: '50%',
          background: `conic-gradient(from ${t * 30}deg, ${IQ.turquoise}, ${IQ.sunset}, ${IQ.amber}, ${IQ.turquoise})`,
          opacity: 0.7,
          filter: 'blur(10px)',
        }}/>
        {/* White ring frame for contrast */}
        <div style={{
          position: 'absolute', inset: -4,
          borderRadius: '50%',
          background: '#fff',
        }}/>
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          overflow: 'hidden',
          background: '#fff',
          boxShadow: `
            0 0 ${70 + rimPulse * 36}px ${IQ.turquoise},
            0 0 40px ${IQ.amber}90,
            0 30px 60px rgba(0,0,0,0.7)
          `,
        }}>
          <img src="assets/iqtravel-logo.png" alt="IQ Travel" style={{
            width: '100%', height: '100%', display: 'block',
          }}/>
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(${135 + Math.sin(t) * 10}deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%)`,
            mixBlendMode: 'overlay',
          }}/>
        </div>
      </div>
    </>
  );
}

function QRBlock({ t, duration }) {
  const baseStart = 1.8;
  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0, top: 1080,
      display: 'flex', justifyContent: 'center', gap: 40,
    }}>
      <QRCard
        title="Google Play"
        sub="Κατέβασέ το για Android"
        src="assets/qr-google-play.png"
        accent={IQ.turquoise}
        appearAt={baseStart}
        t={t}
        duration={duration}
        Badge={GooglePlayBadge}
      />
      <QRCard
        title="App Store"
        sub="Κατέβασέ το για iOS"
        src="assets/qr-app-store.png"
        accent={IQ.amber}
        appearAt={baseStart + 0.25}
        t={t}
        duration={duration}
        Badge={AppStoreBadge}
      />
    </div>
  );
}

function QRCard({ title, sub, src, accent, appearAt, t, duration, Badge }) {
  const local = t - appearAt;
  const show = clamp(local / 0.5, 0, 1);
  const exit = t > duration - 0.4 ? clamp((t - (duration - 0.4)) / 0.4, 0, 1) : 0;
  const opacity = show * (1 - exit);
  const ty = (1 - show) * 50;
  // Pulsing scan line
  const scanY = ((Math.sin(t * 1.6) + 1) / 2) * 100;
  const glow = (Math.sin(t * 2) + 1) / 2;

  return (
    <div style={{
      width: 320,
      padding: 22,
      background: 'rgba(255, 255, 255, 0.96)',
      borderRadius: 28,
      boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 ${20 + glow * 20}px ${accent}80`,
      border: `2px solid ${accent}`,
      opacity, transform: `translateY(${ty}px)`,
      position: 'relative',
    }}>
      {/* Verified check badge — INSIDE the QR card, top-right corner, bigger */}
      <div style={{
        position: 'absolute',
        top: 14, right: 14,
        width: 60, height: 60,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${IQ.turquoise}, ${IQ.turquoise2})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 4px 14px rgba(0,0,0,0.5), 0 0 ${14 + glow * 18}px ${IQ.turquoise}`,
        zIndex: 2,
      }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M5 12.5 L10 17.5 L19 7"
            stroke="#0A1430" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{
        position: 'relative',
        borderRadius: 14, overflow: 'hidden',
        marginBottom: 14,
        background: '#fff',
      }}>
        <img src={src} alt={title} style={{ width: '100%', display: 'block' }}/>
        {/* scan line */}
        <div style={{
          position: 'absolute',
          left: 0, right: 0,
          top: `${scanY}%`,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          boxShadow: `0 0 12px ${accent}`,
          opacity: 0.9,
        }}/>
        {/* corner markers */}
        {[
          { left: 6, top: 6, t: true, l: true },
          { right: 6, top: 6, t: true, r: true },
          { left: 6, bottom: 6, b: true, l: true },
          { right: 6, bottom: 6, b: true, r: true },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: c.left, right: c.right, top: c.top, bottom: c.bottom,
            width: 16, height: 16,
            borderTop: c.t ? `3px solid ${accent}` : 'none',
            borderBottom: c.b ? `3px solid ${accent}` : 'none',
            borderLeft: c.l ? `3px solid ${accent}` : 'none',
            borderRight: c.r ? `3px solid ${accent}` : 'none',
          }}/>
        ))}
      </div>
      <Badge/>
      <div style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 13, fontWeight: 600, color: '#666',
        textAlign: 'center', marginTop: 6,
        letterSpacing: '0.01em',
      }}>{sub}</div>
    </div>
  );
}

function GooglePlayBadge() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      padding: '10px 14px',
      background: '#000',
      borderRadius: 10,
    }}>
      <svg width="22" height="24" viewBox="0 0 24 26">
        <path d="M2 1.5v23l11.5-11.5z" fill="#00C2B7"/>
        <path d="M2 1.5l11.5 11.5L18 9 4.5.5C3.5.1 2.5.5 2 1.5z" fill="#FFD400"/>
        <path d="M2 24.5l11.5-11.5L18 17l-13.5 8.5c-1 .5-2 0-2.5-1z" fill="#FF3D44"/>
        <path d="M22 11.5l-4 2.5-4.5-1.5L18 9z" fill="#0085F2"/>
      </svg>
      <div style={{ color: '#fff', textAlign: 'left' }}>
        <div style={{ fontSize: 8, opacity: 0.8, letterSpacing: '0.04em' }}>GET IT ON</div>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', marginTop: -2 }}>Google Play</div>
      </div>
    </div>
  );
}

function AppStoreBadge() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      padding: '10px 14px',
      background: '#000',
      borderRadius: 10,
    }}>
      <svg width="22" height="26" viewBox="0 0 22 26" fill="#fff">
        <path d="M16.5 13.5c0-3 2.5-4.5 2.6-4.6-1.4-2-3.6-2.3-4.4-2.3-1.9-.2-3.6 1.1-4.6 1.1-1 0-2.4-1-3.9-1-2 0-3.9 1.2-4.9 3-2.1 3.7-.5 9.1 1.5 12.1 1 1.5 2.2 3.1 3.7 3.1 1.5-.1 2-1 3.8-1 1.7 0 2.2 1 3.8 1 1.6 0 2.6-1.5 3.6-3 1.1-1.7 1.6-3.4 1.6-3.5-.1 0-3.1-1.2-3.1-4.9zM13.6 4.6c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.6.8-3.5 1.8-.7.9-1.4 2.3-1.2 3.7 1.4.1 2.7-.7 3.5-1.7z"/>
      </svg>
      <div style={{ color: '#fff', textAlign: 'left' }}>
        <div style={{ fontSize: 8, opacity: 0.8, letterSpacing: '0.04em' }}>Download on the</div>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', marginTop: -2 }}>App Store</div>
      </div>
    </div>
  );
}

function ScanCTA() {
  const t = useTime();
  const pulse = (Math.sin(t * 3) + 1) / 2;
  return (
    <div style={{
      position: 'absolute',
      left: '50%', top: 1560,
      transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '14px 28px',
      background: `linear-gradient(135deg, ${IQ.sunset}, ${IQ.amber})`,
      borderRadius: 100,
      fontFamily: FONT_DISPLAY,
      fontSize: 30, fontWeight: 800,
      color: IQ.navy,
      letterSpacing: '-0.01em',
      boxShadow: `0 16px 40px ${IQ.sunset}90, 0 0 ${20 + pulse * 14}px ${IQ.amber}90`,
    }}>
      <div style={{ width: 32, height: 32 }}>
        <Icons.scan color={IQ.navy}/>
      </div>
      Σκάναρε & ξεκίνα
    </div>
  );
}

window.Scene4CTA = Scene4CTA;
