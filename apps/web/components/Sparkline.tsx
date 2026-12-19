export function Sparkline({ values, width = 112, height = 30 }: { values: number[]; width?: number; height?: number }) {
  const lo = Math.min(...values), hi = Math.max(...values), pad = 3;
  const pts = values.map((v, i) => [
    pad + ((width - 2 * pad) * i) / Math.max(1, values.length - 1),
    pad + (height - 2 * pad) * (1 - (v - lo) / (hi - lo || 1)),
  ] as const);
  const [lx, ly] = pts[pts.length - 1]!;
  return (
    <svg
      className="ml-auto block"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`㎡単価の推移（${values[0]!.toFixed(1)}→${values[values.length - 1]!.toFixed(1)}万円/㎡）`}
    >
      <polyline
        points={pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}
        fill="none"
        className="stroke-primary"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={lx} cy={ly} r={3.2} className="fill-primary" />
    </svg>
  );
}
