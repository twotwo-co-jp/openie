import type { Metadata } from "next";
import { areaRepository } from "@openie/data";
import { AreaLedger } from "@/components/AreaLedger";
import { SampleBadge, SrcNote, ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "エリア相場" };

export default async function AreaListPage() {
  const [areas, meta] = await Promise.all([areaRepository.list(), areaRepository.meta()]);
  return (
    <section className="pt-9">
      <ViewHead title="エリア相場" badge={meta.isSample && <SampleBadge />}>
        首都圏の市区町村・駅圏ごとに、成約・取引価格の中央値、㎡単価、推移を公開します。
      </ViewHead>
      <AreaLedger areas={areas} />
      <SrcNote className="mt-6">
        <b className="text-foreground">データ：</b>
        {meta.source}（{meta.period}）
      </SrcNote>
    </section>
  );
}
