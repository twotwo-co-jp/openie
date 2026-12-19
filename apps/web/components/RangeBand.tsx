/** 相場帯（lo〜hi）を帯で、中央値（mid）を縦線で示す。 */
export function RangeBand({ lo, hi, mid, label }: { lo: number; hi: number; mid: number; label: string }) {
  const span = hi - lo;
  const min = lo - span * 0.35;
  const max = hi + span * 0.35;
  const pos = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div role="img" aria-label={label} className="relative my-[22px] mb-1.5 h-[34px]">
      <div className="absolute inset-x-0 top-[15px] h-[3px] bg-border" />
      <div
        className="absolute top-2 h-[18px] border-[1.5px] border-primary bg-primary/10"
        style={{ left: `${pos(lo)}%`, width: `${pos(hi) - pos(lo)}%` }}
      />
      <div className="absolute top-0.5 -ml-[1.5px] h-[30px] w-[3px] bg-foreground" style={{ left: `${pos(mid)}%` }} />
    </div>
  );
}
