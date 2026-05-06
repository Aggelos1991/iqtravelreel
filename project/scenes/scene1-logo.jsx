// Scene 1: 3D Logo Reveal (0–6s)
// Cinematic dark frame, IQ Travel logo flies in with metallic glass treatment,
// transport icons orbit around it, sunset rim-light pulses.

function Scene1Logo({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      <Scene1Inner sceneStart={start} sceneEnd={end}/>
    </Sprite>
  );
}

function Scene1Inner({ sceneStart, sceneEnd }) {
  const { localTime, duration, progress } = useSprite();
  const t = localTime;

  // Logo entry: 0 → 1.2s; massive scale → settle
  const logoScale = interpolate(
    [0, 0.4, 1.2, duration - 1.0, duration],
    [3.4, 1.6, 1.0, 1.0, 1.18],
    [Easing.easeOutCubic, Easing.easeOutBack, Easing.linear, Easing.easeInQuad]
  )(t);
  const logoOpacity = interpolate(
    [0, 0.5, duration - 0.6, duration],
    [0, 1, 1, 0],
    Easing.easeOutCubic
  )(t);
  const logoRotate = -8 + (t / duration) * 16; // slow rotate
  const logoTilt = Math.sin(t * 0.8) * 4;

  // Rim glow pulse
  const rimPulse = (Math.sin(t * 2.4) + 1) / 2;

  // Headline timing
  const showHeadline1 = t > 1.6 && t < 4.0;
  const showHeadline2 = t > 3.6 && t < duration - 0.3;

  return (
    <>
      <CinematicBG tint="navy"/>
      <LightStreaks count={8} color={IQ.turquoise} opacity={0.5}/>
      <Particles count={50} color={IQ.white}/>

      {/* Sunset glow behind the logo */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '40%',
        width: 900, height: 900,
        transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle, ${IQ.sunset}55 0%, ${IQ.amber}22 30%, transparent 65%)`,
        filter: 'blur(20px)',
        opacity: 0.5 + rimPulse * 0.3,
      }}/>

      {/* Big animated rings — sci-fi/tech feel */}
      <div style={{
        position: 'absolute', left: '50%', top: '40%',
        transform: `translate(-50%, -50%) rotate(${t * 8}deg)`,
        width: 760, height: 760, borderRadius: '50%',
        border: `1px dashed ${IQ.turquoise}60`,
        boxShadow: `0 0 30px ${IQ.turquoise}40 inset`,
      }}/>
      <div style={{
        position: 'absolute', left: '50%', top: '40%',
        transform: `translate(-50%, -50%) rotate(${-t * 6}deg)`,
        width: 920, height: 920, borderRadius: '50%',
        border: `1px solid ${IQ.amber}30`,
      }}/>

      {/* Orbiting transport icons */}
      <OrbitingIcons centerX={540} centerY={768} time={t} duration={duration}/>

      {/* The logo itself — supplied PNG with glass/metallic treatment */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '40%',
        width: 520, height: 520,
        transform: `translate(-50%, -50%) scale(${logoScale}) rotateZ(${logoRotate * 0.2}deg) rotateY(${logoTilt}deg)`,
        transformStyle: 'preserve-3d',
        opacity: logoOpacity,
        perspective: 1000,
      }}>
        {/* outer rim glow */}
        <div style={{
          position: 'absolute', inset: -40,
          background: `radial-gradient(circle, ${IQ.turquoise}${Math.floor(40 + rimPulse * 30).toString(16)} 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}/>
        {/* sunset rim */}
        <div style={{
          position: 'absolute', inset: -10,
          borderRadius: '50%',
          background: `conic-gradient(from ${t * 30}deg, ${IQ.turquoise}, ${IQ.sunset}, ${IQ.amber}, ${IQ.turquoise})`,
          opacity: 0.5,
          filter: 'blur(8px)',
        }}/>
        {/* the logo image */}
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          overflow: 'hidden',
          boxShadow: `
            0 0 80px ${IQ.turquoise}60,
            0 0 40px ${IQ.amber}40,
            inset 0 0 40px rgba(255,255,255,0.2),
            0 30px 80px rgba(0,0,0,0.6)
          `,
        }}>
          <img src="assets/iqtravel-logo.png" alt="IQ Travel" style={{
            width: '100%', height: '100%', display: 'block',
          }}/>
          {/* Glass shimmer overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(${135 + Math.sin(t) * 10}deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)`,
            mixBlendMode: 'overlay',
            opacity: 0.6,
          }}/>
        </div>
      </div>

      {/* Headlines */}
      {showHeadline1 && (
        <Sprite start={1.6} end={4.0}>
          <TextSprite
            text="Ταξίδεψε έξυπνα."
            x={540} y={1180}
            size={92}
            color={IQ.white}
            font={FONT_DISPLAY}
            weight={800}
            align="center"
            entryDur={0.5}
            exitDur={0.4}
            letterSpacing="-0.02em"
          />
        </Sprite>
      )}
      {showHeadline2 && (
        <Sprite start={3.6} end={duration - 0.3}>
          <TextSprite
            text={"Όλες οι μετακινήσεις σου\nσε μία εφαρμογή."}
            x={540} y={1180}
            size={68}
            color={IQ.white}
            font={FONT_DISPLAY}
            weight={700}
            align="center"
            entryDur={0.5}
            exitDur={0.4}
            letterSpacing="-0.015em"
          />
        </Sprite>
      )}

      {/* Bottom underline accent */}
      <div style={{
        position: 'absolute',
        left: '50%', top: 1380,
        transform: 'translateX(-50%)',
        width: Math.min(360, t * 200),
        height: 3,
        background: `linear-gradient(90deg, transparent, ${IQ.amber}, ${IQ.sunset}, ${IQ.amber}, transparent)`,
        boxShadow: `0 0 12px ${IQ.amber}`,
        opacity: t > 1.8 ? 1 : 0,
      }}/>
    </>
  );
}

function OrbitingIcons({ centerX, centerY, time, duration }) {
  // Four icons orbiting at different radii
  const icons = [
    { Comp: Icons.taxi,  color: IQ.amber,    radius: 360, speed: 0.55, phase: 0,         size: 70 },
    { Comp: Icons.bus,   color: IQ.turquoise, radius: 420, speed: -0.42, phase: Math.PI/2, size: 76 },
    { Comp: Icons.train, color: IQ.white,    radius: 360, speed: 0.55, phase: Math.PI,    size: 72 },
    { Comp: Icons.plane, color: IQ.sunset,   radius: 480, speed: -0.35, phase: 3*Math.PI/2, size: 80 },
  ];

  // Don't show before logo settles
  const opacity = time > 0.9 ? Math.min(1, (time - 0.9) / 0.6) : 0;
  const exitOp = time > duration - 0.5 ? Math.max(0, 1 - (time - (duration - 0.5)) / 0.5) : 1;

  return (
    <>
      {icons.map((ic, i) => {
        const angle = ic.phase + time * ic.speed;
        const x = centerX + Math.cos(angle) * ic.radius;
        const y = centerY + Math.sin(angle) * ic.radius * 0.55; // ellipse
        const z = Math.sin(angle); // depth proxy
        const scale = 0.85 + z * 0.18;
        const op = opacity * exitOp * (0.65 + z * 0.35);
        return (
          <div key={i} style={{
            position: 'absolute',
            left: x, top: y,
            width: ic.size, height: ic.size,
            transform: `translate(-50%, -50%) scale(${scale})`,
            opacity: op,
            filter: `drop-shadow(0 0 14px ${ic.color}99)`,
          }}>
            <ic.Comp color={ic.color} />
          </div>
        );
      })}
    </>
  );
}

window.Scene1Logo = Scene1Logo;
