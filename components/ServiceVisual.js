import { serviceKind } from "@/lib/serviceFamilies";

/*
 * Made, not sourced: a small visual at the top of each service card, picked
 * from the service name so new Sanity services get one with no new asset.
 * A blueprint-style diagram: automation (the fallback for any name that
 * matches nothing else), chat/support, web, data, fine tuning, model
 * training, MVP/product or point of sale. Nothing in it claims a real result.
 * The name rules live in lib/serviceFamilies.js.
 */
export { serviceKind };

function Diagram({ kind }) {
  const node = "sv-node";
  return (
    <div className="sv-panel line-grid" aria-hidden="true">
      <svg viewBox="0 0 320 140" className="h-full w-full" fill="none">
        {kind === "flow" && (
          <>
            <path className="sv-wire" d="M84 70 C112 70 116 70 138 70" />
            <path className="sv-wire" d="M182 70 C206 70 206 36 232 36" />
            <path className="sv-wire" d="M182 70 C206 70 206 104 232 104" />
            <path className="sv-pulse" d="M84 70 C112 70 116 70 138 70 M182 70 C206 70 206 36 232 36" />
            <rect className={node} x="28" y="50" width="56" height="40" rx="10" />
            <path className="sv-ink" d="M42 64h28M42 76h18" />
            <circle className="sv-amber" cx="160" cy="70" r="22" />
            <path className="sv-spark" d="M160 58 L163 67 L172 70 L163 73 L160 82 L157 73 L148 70 L157 67 Z" />
            <rect className={node} x="232" y="18" width="60" height="36" rx="10" />
            <path className="sv-ink" d="M246 32h32M246 42h20" />
            <rect className={node} x="232" y="86" width="60" height="36" rx="10" />
            <path className="sv-ink" d="M246 100h32M246 110h20" />
          </>
        )}
        {kind === "chat" && (
          <>
            <rect className={node} x="26" y="22" width="150" height="30" rx="15" />
            <path className="sv-ink" d="M44 37h86" />
            <rect className="sv-cobalt" x="138" y="62" width="156" height="30" rx="15" />
            <path className="sv-ink-light" d="M156 77h96" />
            <rect className={node} x="26" y="102" width="70" height="24" rx="12" />
            <circle className="sv-dot-ink" cx="48" cy="114" r="3.5" />
            <circle className="sv-dot-ink" cx="61" cy="114" r="3.5" />
            <circle className="sv-dot-ink" cx="74" cy="114" r="3.5" />
            <path className="sv-wire" d="M196 37 C250 37 270 30 280 46" />
            <circle className="sv-amber" cx="282" cy="30" r="14" />
          </>
        )}
        {kind === "web" && (
          <>
            <rect className={node} x="40" y="14" width="240" height="112" rx="12" />
            <path className="sv-wire-solid" d="M40 34h240" />
            <circle className="sv-amber" cx="56" cy="24" r="4" />
            <path className="sv-ink-strong" d="M60 54h96" />
            <path className="sv-ink" d="M60 68h72M60 80h56" />
            <rect className="sv-cobalt" x="60" y="92" width="44" height="14" rx="5" />
            <rect className="sv-tint" x="180" y="48" width="84" height="62" rx="8" />
            <path className="sv-pulse" d="M180 48h84v62h-84z" />
          </>
        )}
        {kind === "data" && (
          <>
            <path className="sv-wire-solid" d="M40 116h244M40 20v96" />
            {[44, 62, 52, 78, 98, 70].map((h, i) => (
              <rect key={i} className={i === 4 ? "sv-cobalt sv-bar" : "sv-bar-soft sv-bar"} x={58 + i * 36} y={116 - h} width="20" height={h} rx="4" style={{ "--i": i }} />
            ))}
            <path className="sv-pulse" d="M68 66 L104 50 L140 58 L176 36 L212 20 L248 42" />
            <circle className="sv-amber" cx="212" cy="20" r="6" />
          </>
        )}
        {kind === "tune" && (
          <>
            <rect className={node} x="26" y="44" width="64" height="52" rx="12" />
            <path className="sv-spark" d="M58 56 L61 66 L71 70 L61 74 L58 84 L55 74 L45 70 L55 66 Z" />
            <path className="sv-wire" d="M90 70 C112 70 112 38 136 38 M90 70 L136 70 M90 70 C112 70 112 102 136 102" />
            <path className="sv-pulse" d="M90 70 C112 70 112 38 136 38" />
            {[
              { y: 38, x: 236, accent: false },
              { y: 70, x: 196, accent: true },
              { y: 102, x: 262, accent: false },
            ].map((s, i) => (
              <g key={i}>
                <path className="sv-wire-solid" d={`M148 ${s.y}h140`} />
                <path className="sv-track" d={`M148 ${s.y}H${s.x}`} />
                <circle className={`sv-knob ${s.accent ? "sv-amber" : node}`} cx={s.x} cy={s.y} r="9" style={{ "--i": i }} />
              </g>
            ))}
          </>
        )}
        {kind === "model" && (
          <>
            {[40, 70, 100].flatMap((a) =>
              [28, 56, 84, 112].map((b) => <path key={`a${a}-${b}`} className="sv-wire-solid" d={`M76 ${a} L160 ${b}`} />)
            )}
            {[28, 56, 84, 112].flatMap((b) =>
              [52, 88].map((c) => <path key={`b${b}-${c}`} className="sv-wire-solid" d={`M160 ${b} L244 ${c}`} />)
            )}
            <path className="sv-pulse" d="M76 70 L160 56 L244 52" />
            {[40, 70, 100].map((y) => <circle key={y} className={node} cx="76" cy={y} r="9" />)}
            {[28, 56, 84, 112].map((y) => <circle key={y} className={y === 56 ? "sv-cobalt" : node} cx="160" cy={y} r="9" />)}
            <circle className="sv-amber" cx="244" cy="52" r="10" />
            <circle className={node} cx="244" cy="88" r="10" />
            <path className="sv-ink" d="M266 52h26M266 88h16" />
          </>
        )}
        {kind === "product" && (
          <>
            <rect className={node} x="44" y="12" width="76" height="116" rx="14" />
            <path className="sv-ink" d="M72 22h20" />
            <path className="sv-ink-strong" d="M58 46h40" />
            <path className="sv-ink" d="M58 60h48M58 72h32" />
            <rect className="sv-cobalt" x="58" y="96" width="48" height="16" rx="6" />
            <path className="sv-wire" d="M120 70 C144 70 146 36 166 36" />
            <path className="sv-pulse" d="M120 70 C144 70 146 36 166 36" />
            {[36, 70, 104].map((y, i) => (
              <g key={y}>
                <rect className={i < 2 ? "sv-cobalt" : node} x="166" y={y - 10} width="20" height="20" rx="6" />
                {i < 2 && <path className="sv-check" d={`M171 ${y} l4 4 l7 -8`} />}
                <path className="sv-ink" d={`M200 ${y}h${i === 1 ? 52 : 70}`} />
              </g>
            ))}
            <circle className="sv-amber" cx="286" cy="104" r="8" />
          </>
        )}
        {kind === "pos" && (
          <>
            <rect className={node} x="36" y="30" width="118" height="96" rx="12" />
            <rect className="sv-tint" x="50" y="42" width="90" height="28" rx="6" />
            <path className="sv-ink-strong" d="M62 56h40" />
            {[0, 1, 2].flatMap((c) =>
              [0, 1].map((r) => <circle key={`${c}${r}`} className="sv-dot-ink" cx={66 + c * 29} cy={88 + r * 20} r="5" />)
            )}
            <path className="sv-wire" d="M154 70 C170 70 172 60 186 60" />
            <path className={node} d="M190 14h92v100l-11.5 8l-11.5-8l-11.5 8l-11.5-8l-11.5 8l-11.5-8l-11.5 8l-11.5-8z" />
            <path className="sv-pulse" d="M190 14h92v100l-11.5 8l-11.5-8l-11.5 8l-11.5-8l-11.5 8l-11.5-8l-11.5 8l-11.5-8z" />
            <path className="sv-ink" d="M204 34h52M204 48h40M204 62h48" />
            <path className="sv-wire-solid" d="M204 78h64" />
            <path className="sv-ink-strong" d="M204 94h32" />
            <circle className="sv-amber" cx="262" cy="94" r="8" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function ServiceVisual({ name }) {
  return <Diagram kind={serviceKind(name)} />;
}
