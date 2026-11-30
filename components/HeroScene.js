"use client";

import { useEffect, useRef } from "react";
import { Zap, Mail, BarChart3, Database, CalendarCheck, MessageCircle, Check } from "lucide-react";

/*
 * Hero 3D scene: the brand book's hub graphic (section 7) built as a small
 * isometric world. A Cobalt hub tile with a bolt sits on a white platform,
 * linked by node lines to five white icon tiles. Data dots travel along the
 * lines, tiles float, and the whole stage tilts toward the pointer.
 *
 * Pure CSS 3D transforms and one inline SVG: no WebGL, no extra library, so it
 * stays light on phones. Animations pause when the hero is off screen and are
 * switched off for people who prefer reduced motion.
 */

const PLATFORM = 440; // px, side of the square platform
const C = PLATFORM / 2;
const R = 158; // radius of the satellite ring

const satellites = [
  { icon: MessageCircle, angle: -90 },
  { icon: Mail, angle: -18 },
  { icon: BarChart3, angle: 54 },
  { icon: Database, angle: 126 },
  { icon: CalendarCheck, angle: 198 },
].map((s, i) => {
  const rad = (s.angle * Math.PI) / 180;
  return {
    ...s,
    x: Math.round(C + R * Math.cos(rad)),
    y: Math.round(C + R * Math.sin(rad)),
    delay: i * 0.45,
  };
});

function Tile({ x, y, size, layers, variant, delay, drop, children }) {
  return (
    <div
      className={`hs-tile hs-tile--${variant}`}
      style={{ "--x": `${x}px`, "--y": `${y}px`, "--w": `${size}px`, "--d": `${delay}s`, "--drop": `${drop}s` }}
    >
      <span className="hs-shadow" />
      <div className="hs-drop">
        <div className="hs-bob">
          {Array.from({ length: layers }, (_, i) => (
            <span key={i} className="hs-layer" style={{ "--i": i }} />
          ))}
          <span className="hs-top" style={{ "--i": layers }}>
            {children}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HeroScene() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Pause every animation while the hero is scrolled out of view.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = root.querySelector("svg");
    // Let the entrance animation finish before pausing is allowed, so it never freezes mid-drop.
    const bornAt = performance.now();
    const io = new IntersectionObserver(([entry]) => {
      const visible = (entry.isIntersecting || performance.now() - bornAt < 2600) && !reduce;
      root.dataset.paused = visible ? "false" : "true";
      if (svg) visible ? svg.unpauseAnimations() : svg.pauseAnimations();
    });
    io.observe(root);

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return () => io.disconnect();

    // Pointer tilt, eased with requestAnimationFrame so it feels weighty.
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      root.style.setProperty("--px", cx.toFixed(3));
      root.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lines = satellites.map((s) => `M${C} ${C} L${s.x} ${s.y}`);

  return (
    <div ref={rootRef} className="hero-scene" aria-hidden="true">
      <div className="hs-viewport">
        <div className="hs-enter">
          <div className="hs-stage">
            {/* Platform with thickness */}
            <div className="hs-platform">
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className="hs-platform-layer" style={{ "--i": i }} />
              ))}
              <div className="hs-platform-top">
                <svg viewBox={`0 0 ${PLATFORM} ${PLATFORM}`} width={PLATFORM} height={PLATFORM} className="hs-svg">
                  <circle cx={C} cy={C} r="96" className="hs-ring" />
                  <circle cx={C} cy={C} r={R} className="hs-ring hs-ring--dash" />
                  <circle cx={C} cy={C} r="200" className="hs-ring hs-ring--faint" />
                  {lines.map((d, i) => (
                    <path key={i} d={d} className="hs-link" />
                  ))}
                  {lines.map((d, i) => (
                    <circle key={`dot-${i}`} r={i === 2 ? 5 : 4} className={i === 2 ? "hs-pulse hs-pulse--amber" : "hs-pulse"}>
                      <animateMotion dur={`${2.6 + i * 0.35}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" path={d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
                    </circle>
                  ))}
                  {/* Node pairs at the line ends: the brand's node-and-line motif */}
                  {satellites.map((s, i) => (
                    <circle key={`node-${i}`} cx={s.x} cy={s.y} r="5" className="hs-node" />
                  ))}
                </svg>
              </div>
            </div>

            {/* Hub */}
            <Tile x={C} y={C} size={112} layers={8} variant="hub" delay={0} drop={0.2}>
              <Zap size={48} strokeWidth={2} color="#ffffff" />
            </Tile>

            {/* Satellites */}
            {satellites.map(({ icon: Icon, x, y, delay }, i) => (
              <Tile key={i} x={x} y={y} size={72} layers={6} variant="sat" delay={delay} drop={0.45 + i * 0.12}>
                <Icon size={30} strokeWidth={2} className="text-cobalt" />
              </Tile>
            ))}
          </div>
        </div>
      </div>

      {/* Floating 2D cards with gentle parallax */}
      <div className="hs-card hs-card--proof">
        <span className="icon-tile bg-amber! text-navy! h-10! w-10!">
          <Check size={20} strokeWidth={2.5} />
        </span>
        <div>
          <div className="text-sm font-semibold text-navy leading-tight">Working demo</div>
          <div className="text-xs text-slate leading-tight mt-1">Before anything goes live</div>
        </div>
      </div>

      <div className="hs-card hs-card--chat">
        <div className="hs-bubble hs-bubble--in">Can I move my booking to Thursday?</div>
        <div className="hs-bubble hs-bubble--out">Done. You&apos;re booked for Thursday, 3 PM.</div>
        <div className="text-[11px] text-slate mt-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" /> Handled automatically · demo data
        </div>
      </div>
    </div>
  );
}
