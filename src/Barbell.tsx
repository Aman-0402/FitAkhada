/** A flat barbell, drawn. Each pair of plates has a class so the intro and the phone hero can move it. */
export function Barbell({ className = "" }: { className?: string }) {
  const plates = [
    { x: 92, h: 150, w: 22, c: "#2f342b" },
    { x: 68, h: 128, w: 20, c: "#c8f31d" },
    { x: 47, h: 104, w: 18, c: "#2f342b" },
    { x: 29, h: 78, w: 15, c: "#4a5143" },
  ];
  return (
    <svg viewBox="0 0 400 180" className={`barbell ${className}`} aria-hidden>
      <rect x="8" y="84" width="384" height="12" rx="6" fill="#c9ccd0" />
      {plates.map((p, i) => (
        <g key={p.x} className={`plate plate-${i + 1}`}>
          {[p.x, 400 - p.x - p.w].map((x) => (
            <rect key={x} x={x} y={90 - p.h / 2} width={p.w} height={p.h} rx="5" fill={p.c} stroke="#e8ffa0" strokeOpacity="0.45" />
          ))}
        </g>
      ))}
      <rect x="116" y="76" width="12" height="28" rx="3" fill="#9aa0a6" />
      <rect x="272" y="76" width="12" height="28" rx="3" fill="#9aa0a6" />
    </svg>
  );
}
