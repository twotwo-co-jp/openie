import type { Metadata } from "next";
import { areaRepository } from "@openie/data";
import { MapView } from "@/components/MapView";
import { SampleBadge, SrcNote, ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "地図で探す" };

export default async function MapPage() {
  const [areas, meta] = await Promise.all([areaRepository.list(), areaRepository.meta()]);
  return (
    <section className="pt-9">
      <ViewHead title="地図で探す" badge={meta.isSample && <SampleBadge />}>
        首都圏のエリア相場を地図の上で比べます。ピンまたは右の一覧を選ぶと、そのエリアの数字を表示します。
      </ViewHead>
      <MapView areas={areas} />
      <SrcNote className="mt-6">
        <b className="text-foreground">データ：</b>
        {meta.source}（{meta.period}）。ピンの位置は最寄り駅のおおよその位置で、エリアの範囲を表すものではありません。
        <br />
        <b className="text-foreground">地図：</b>
        国土地理院の淡色地図タイルを使用しています。
      </SrcNote>
    </section>
  );
}
