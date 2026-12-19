interface ChartProps {
  values: number[];
  labels: string[];
  show: number[];
  W: number; H: number; L: number; R: number; T: number; B: number;
  fs: number;
  startBelow?: boolean;
  title: string;
  className: string;
}

function Chart({ values, labels, show, W, H, L, R, T, B, fs, startBelow, title, className }: ChartProps) {
  const min = Math.min(...values), max = Math.max(...values);
  const step = max - min < 30 ? 5 : 10;
  const y0 = Math.floor(min / step) * step, y1 = Math.ceil(max / step) * step;
  const n = values.length - 1;
  const X = (i: number) => L + ((W - L - R) * i) / n;
  const Y = (v: number) => T + (H - T - B) * (1 - (v - y0) / (y1 - y0));
  const ticks: number[] = [];
  for (let v = y0; v <= y1; v += step) ticks.push(v);
  const pts = values.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const area = `M${X(0).toFixed(1)},${Y(y0).toFixed(1)} L${pts.split(" ").join(" L")} L${X(n).toFixed(1)},${Y(y0).toFixed(1)}Z`;
  return (
    <svg className={`h-auto w-full overflow-visible ${className}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ fontSize: fs }}>
      <text x={L - 8} y={12} textAnchor="end" className="fill-muted-foreground">万円/㎡</text>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} className={v === y0 ? "stroke-input" : "stroke-border"} />
          <text x={L - 8} y={Y(v) + 4} textAnchor="end" className="fill-muted-foreground">{v}</text>
        </g>
      ))}
      <path d={area} className="fill-primary/10" />
      <polyline points={pts} fill="none" className="stroke-primary" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      {values.slice(0, -1).map((v, i) => (
        <circle key={i} cx={X(i)} cy={Y(v)} r={3.5} className="fill-background stroke-primary" strokeWidth={2} />
      ))}
      <circle cx={X(n)} cy={Y(values[n]!)} r={6} className="fill-primary stroke-background" strokeWidth={2.5} />
      <text x={X(0)} y={Y(values[0]!) + (startBelow ? 18 : -12)} className="fill-muted-foreground font-bold">{values[0]!.toFixed(1)}</text>
      <text x={X(n)} y={Y(values[n]!) - 14} textAnchor="end" className="fill-primary font-bold" style={{ fontSize: fs + 2 }}>
        {values[n]!.toFixed(1)}万円/㎡
      </text>
      {show.map((i) => (
        <text key={i} x={X(i)} y={H - 12} textAnchor={i === n ? "end" : i === 0 ? "start" : "middle"} className="fill-muted-foreground">
          {labels[i]}
        </text>
      ))}
    </svg>
  );
}

/** 四半期ラベルの "Q4" に年を補う（"2024Q3","Q4" → "2024Q3","2024Q4"）。 */
function withYears(labels: string[]): string[] {
  const out: string[] = [];
  for (const l of labels) out.push(l.startsWith("Q") ? out[out.length - 1]!.slice(0, 4) + l : l);
  return out;
}

/** 実寸1:1の広い図（md以上）と、スマホ用に文字が読める狭い図を別々に描く。 */
export function TrendChart({ values, labels, title }: { values: number[]; labels: string[]; title: string }) {
  const last = values.length - 1;
  return (
    <>
      <Chart className="hidden md:block" title={title} values={values} labels={labels} show={values.map((_, i) => i)} W={1016} H={300} L={44} R={16} T={30} B={40} fs={12} />
      <Chart className="md:hidden" title={title} values={values} labels={withYears(labels)} show={[0, 2, 4, last]} W={358} H={250} L={34} R={10} T={26} B={34} fs={11} startBelow />
    </>
  );
}
