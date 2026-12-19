import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areaRepository } from "@openie/data";
import { RangeBand } from "@/components/RangeBand";
import { TrendChart } from "@/components/TrendChart";
import { Kv, LinkButton, textLink, Muted, SampleBadge, SrcNote } from "@/components/ui";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await areaRepository.list()).map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const area = await areaRepository.get((await params).id);
  return { title: area ? `${area.name}の相場` : "エリア相場" };
}

function Metric({ label, value, note, accent }: { label: string; value: string; note: string; accent?: boolean }) {
  return (
    <div className="py-4 [&:nth-child(2)]:border-l [&:nth-child(2)]:border-border max-md:[&:nth-child(2)]:pl-5 md:[&:nth-child(2)]:pl-[clamp(20px,4vw,48px)]">
      <dt className="text-[12.5px] font-bold text-muted-foreground">{label}</dt>
      <dd className={`num my-0.5 text-[26px] font-bold leading-snug md:text-[32px] ${accent ? "text-primary" : ""}`}>{value}</dd>
      <div className="text-[12.5px] text-muted-foreground">{note}</div>
    </div>
  );
}

export default async function AreaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [area, meta] = await Promise.all([areaRepository.get(id), areaRepository.meta()]);
  if (!area) notFound();
  const lo = Math.round(area.unit * 0.82 * 10) / 10;
  const hi = Math.round(area.unit * 1.18 * 10) / 10;
  return (
    <section>
      <Link className={`${textLink} mb-3.5 mt-[22px] inline-block py-2 no-underline`} href="/area">← エリア一覧へ</Link>
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <h1 className="text-[clamp(30px,5vw,46px)] font-bold leading-tight">{area.name}</h1>
        {meta.isSample && <SampleBadge />}
      </div>
      <p className="mt-1.5 text-muted-foreground">{area.city}｜{area.station} 駅圏・中古マンション</p>

      <div className="mt-[26px] grid gap-[clamp(24px,5vw,64px)] border-y border-t-foreground border-b-border py-6 md:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="text-[12.5px] font-bold text-muted-foreground">成約・取引価格 中央値</div>
          <div className="num mt-1 text-[clamp(56px,9vw,96px)] font-bold leading-[1.05] tracking-tight">
            {area.median.toLocaleString("ja-JP")}
            <span className="ml-1 text-[.28em] font-medium tracking-normal text-muted-foreground">万円</span>
          </div>
          <div className="text-[12.5px] text-muted-foreground">70㎡あたりに換算した金額（サンプル）</div>
        </div>
        <div>
          <div className="text-[12.5px] font-bold text-muted-foreground">㎡単価 中央値</div>
          <div className="num mt-1 text-[clamp(34px,5vw,46px)] font-bold leading-tight">
            {area.unit.toFixed(1)}
            <span className="ml-1 text-[.4em] font-medium text-muted-foreground">万円/㎡</span>
          </div>
          <RangeBand lo={lo} hi={hi} mid={area.unit} label={`相場帯 ${lo.toFixed(1)}〜${hi.toFixed(1)}万円/㎡、中央値 ${area.unit.toFixed(1)}`} />
          <div className="num flex justify-between text-[12.5px] text-muted-foreground">
            <span>{lo.toFixed(1)}</span>
            <span className="font-sans">相場帯（万円/㎡）※示意</span>
            <span>{hi.toFixed(1)}</span>
          </div>
          <Muted>※相場帯は中央値±18%で描いた示意です。正式版では実際の分布（25〜75パーセンタイル）を表示します。</Muted>
        </div>
      </div>

      <dl className="grid grid-cols-2 border-b border-border">
        <Metric label="前年比" value={`${area.yoy >= 0 ? "+" : ""}${area.yoy.toFixed(1)}%`} note="㎡単価ベース" accent />
        <Metric label="事例件数" value={`${area.n}件`} note="直近1年（サンプル）" />
      </dl>

      <div className="mt-11">
        <h2 className="mb-3 border-t border-foreground pt-3 text-[22px] font-bold leading-snug">㎡単価の推移（四半期）</h2>
        <TrendChart values={area.trend} labels={meta.trendLabels} title={`${area.name} ㎡単価推移（${area.trend[0]!.toFixed(1)}→${area.trend[area.trend.length - 1]!.toFixed(1)}万円/㎡）`} />
        <Muted className="max-w-[46em]">公式データは四半期更新で公表まで時差があります。「今の価格」ではなく、直近の記録としてご覧ください。</Muted>
      </div>

      <div className="mt-11 grid gap-[clamp(24px,5vw,64px)] md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-[22px] font-bold leading-snug">この街の読み方</h2>
          <p className="text-muted-foreground">{area.note}</p>
          <div className="mt-[22px] flex flex-wrap gap-2.5">
            <LinkButton primary href={`/estimate?area=${area.id}`}>この街で推定価格を試す</LinkButton>
            <LinkButton href="/tax">税金・諸費用を試算する</LinkButton>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-muted-foreground">家賃相場（参考）</h2>
          <div className="mt-3.5">
            <Kv label="1K">{area.rent[0]}万円</Kv>
            <Kv label="1LDK">{area.rent[1]}万円</Kv>
            <Kv label="2LDK">{area.rent[2]}万円</Kv>
          </div>
        </div>
      </div>

      <SrcNote>
        <b className="text-foreground">データ：</b>
        {meta.source}（{meta.period}）。実サービスでは国土交通省 不動産情報ライブラリを加工して集計し、出典を明記します。
      </SrcNote>
    </section>
  );
}
