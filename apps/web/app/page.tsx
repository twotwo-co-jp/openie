import Link from "next/link";
import { areaRepository } from "@openie/data";
import { AreaLedger } from "@/components/AreaLedger";
import { AreaSearch } from "@/components/AreaSearch";
import { Badge, LinkButton, SampleBadge, SectionHead, textLink } from "@/components/ui";
import { PILLARS } from "@/lib/content";

const PROMISES = [
  { n: "01", t: "出典と時点を明記", d: "集計期間・件数・加工方法をすべての数字に添えます。" },
  { n: "02", t: "相場帯で示す", d: "中央値と分布、推定はレンジで正直に示します。" },
  { n: "03", t: "推奨はしない", d: "物件の媒介・個別商品の推奨は行いません。" },
] as const;

export default async function HomePage() {
  const [areas, meta] = await Promise.all([areaRepository.list(), areaRepository.meta()]);
  const searchOptions = areas.map(({ id, name, city, station }) => ({ id, name, city, station }));
  return (
    <>
      <section className="pb-[clamp(32px,5vw,52px)] pt-[clamp(36px,7vw,72px)]">
        <p className="text-xs font-bold tracking-[.14em] text-primary">不動産データ公開プラットフォーム</p>
        <h1 className="mb-4 mt-3.5 text-[clamp(36px,6.4vw,64px)] font-bold leading-tight tracking-tight">
          <span className="inline-block">不動産データを、</span>
          <span className="inline-block">ひらく。</span>
        </h1>
        <p className="max-w-[38em] text-base text-muted-foreground">
          成約価格・相場・推定価格・税金まで、出典と時点つきで誰でも見られる形に。物件の掲載・媒介はしません。
        </p>
        <div className="mt-8 max-w-[640px]">
          <AreaSearch areas={searchOptions} />
        </div>
        <div className="mt-[22px] flex flex-wrap gap-2.5">
          <LinkButton primary href="/area">エリア相場を見る</LinkButton>
          <LinkButton href="/estimate">推定価格を試す</LinkButton>
        </div>
      </section>

      <section>
        <SectionHead title="街の相場を見る">
          <SampleBadge />
        </SectionHead>
        <AreaLedger areas={areas.slice(0, 6)} />
        <div className="mt-3.5 flex flex-wrap justify-between gap-2">
          <Link className={textLink} href="/area">すべてのエリアを見る →</Link>
          <span className="text-[12.5px] text-muted-foreground">
            データ：{meta.source}（{meta.period}）
          </span>
        </div>
      </section>

      <section className="mt-16">
        <SectionHead title="目的から探す">
          <span className="text-[12.5px] text-muted-foreground">借りる人も、買う人も、貸す人も、投資する人も</span>
        </SectionHead>
        <ul className="mt-1.5 grid gap-x-7 md:grid-cols-2">
          {PILLARS.map((p) => (
            <li key={p.id} className="border-t border-border">
              {p.href ? (
                <Link href={p.href} className="block px-3 py-4 no-underline hover:bg-muted">
                  <PillarBody title={p.title} desc={p.desc} status={p.status} live />
                </Link>
              ) : (
                <div className="px-3 py-4 text-muted-foreground">
                  <PillarBody title={p.title} desc={p.desc} status={p.status} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <SectionHead title="データの読み方、3つの約束" />
        <div className="mt-1.5 grid gap-7 md:grid-cols-3">
          {PROMISES.map((p) => (
            <div key={p.n} className="border-t border-border pt-3.5">
              <span className="num text-sm font-bold tracking-[.08em] text-primary">{p.n}</span>
              <h3 className="mb-1 mt-1 text-[19px] font-bold leading-normal">{p.t}</h3>
              <p className="text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function PillarBody({ title, desc, status, live }: { title: string; desc: string; status: string; live?: boolean }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-[22px] font-bold leading-snug">
          {title}
          {live && <span aria-hidden="true" className="ml-1.5 text-primary">→</span>}
        </h3>
        <Badge variant={live ? "info" : "sample"}>{status}</Badge>
      </div>
      <p className="mt-1 text-sm">{desc}</p>
    </>
  );
}
