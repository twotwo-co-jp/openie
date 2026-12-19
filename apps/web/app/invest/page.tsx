import type { Metadata } from "next";
import { areaRepository } from "@openie/data";
import { InvestForm } from "@/components/InvestForm";
import { SampleBadge, SectionHead, ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "投資する｜利回りと収支の試算" };

export default async function InvestPage() {
  const [areas, meta] = await Promise.all([areaRepository.list(), areaRepository.meta()]);
  const options = areas.map((a) => ({ id: a.id, name: a.name, median: a.median, rent2ldk: a.rent[2] }));
  return (
    <section className="pt-9">
      <ViewHead title="投資する" badge={meta.isSample && <SampleBadge />}>
        収益用不動産の利回りと、ローン返済後のキャッシュフローを、前提つきで計算します。物件や商品の推奨・紹介は行いません。入力は保存されません。
      </ViewHead>
      <InvestForm areas={options} isSample={meta.isSample} />
      <section className="mt-16">
        <SectionHead title="今後追加予定" />
        <p className="mt-2 max-w-[44em] text-sm text-muted-foreground">
          宅建業者の免許・処分情報の確認方法、J-REITの横断比較は、出典を確認できたものから順に追加します。
        </p>
      </section>
    </section>
  );
}
