import Link from "next/link";
import type { Area } from "@openie/data";
import { Sparkline } from "./Sparkline";

/** エリアの一覧表。1行が1エリアで、行全体がリンク。 */
export function AreaLedger({ areas }: { areas: Area[] }) {
  return (
    <table className="ledger">
      <caption className="px-3 pb-1.5 text-left text-[12.5px] text-muted-foreground">
        成約・取引価格の中央値（70㎡あたりに換算）。事例件数は直近1年。数値はサンプルです。
      </caption>
      <thead>
        <tr>
          <th>エリア</th>
          <th>中央値（万円）</th>
          <th>㎡単価</th>
          <th>前年比</th>
          <th>事例</th>
          <th>㎡単価の推移</th>
        </tr>
      </thead>
      <tbody>
        {areas.map((a) => (
          <tr key={a.id}>
            <td className="c-name">
              <Link href={`/area/${a.id}`} className="al">
                <b className="block text-[17px] leading-snug">{a.name}</b>
                <small className="block text-xs leading-normal text-muted-foreground">{a.station}</small>
              </Link>
            </td>
            <td className="c-med num">
              <span className="text-[26px] font-bold leading-tight">{a.median.toLocaleString("ja-JP")}</span>
              <span className="ml-0.5 text-[13px] text-muted-foreground">万円</span>
            </td>
            <td className="c-unit num">
              <span className="text-[17px]">{a.unit.toFixed(1)}</span>
              <span className="ml-0.5 text-[11px] text-muted-foreground">万円/㎡</span>
            </td>
            <td className="c-yoy num">
              {a.yoy >= 0 ? "+" : ""}
              {a.yoy.toFixed(1)}%
            </td>
            <td className="c-n num">{a.n}件</td>
            <td className="c-spark">
              <Sparkline values={a.trend} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
