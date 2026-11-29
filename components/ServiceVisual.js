/*
 * Made, not sourced: a small visual at the top of each service card, picked
 * from the service name so new Sanity services get one with no new asset.
 * A blueprint-style diagram: automation (the fallback for any name that
 * matches nothing else), chat/support, web, or data. Nothing in it claims a
 * real result.
 */
export function serviceKind(name = "") {
  if (/chat|support|bot|assistant/i.test(name)) return "chat";
  if (/web|site|store|shop|landing/i.test(name)) return "web";
  if (/data|report|analytic|dashboard/i.test(name)) return "data";
  return "flow";
}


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
      </svg>
    </div>
  );
}

export default function ServiceVisual({ name }) {
  return <Diagram kind={serviceKind(name)} />;
}
