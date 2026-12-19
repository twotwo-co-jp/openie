import type { Metadata } from "next";
import { Suspense } from "react";
import { areaRepository } from "@openie/data";
import { EstimateForm } from "@/components/EstimateForm";
import { ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "推定価格" };

export default async function EstimatePage() {
  const areas = await areaRepository.list();
  const options = areas.map((a) => ({ id: a.id, name: a.name, unit: a.unit, n: a.n }));
  return (
    <section className="pt-9">
      <ViewHead title="推定価格">
        近隣の成約・取引事例から、参考価格の<strong>レンジ（相場帯）</strong>を推定します。不動産鑑定評価ではなく、重要事項説明等の根拠には使えません。入力は保存されません。
      </ViewHead>
      {/* ?area= はクライアント側で読む（ページ自体は静的のまま） */}
      <Suspense>
        <EstimateForm areas={options} />
      </Suspense>
    </section>
  );
}
