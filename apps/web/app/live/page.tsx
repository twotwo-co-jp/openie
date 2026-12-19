import type { Metadata } from "next";
import Link from "next/link";
import { areaRepository } from "@openie/data";
import { LinkButton, Panel, SampleBadge, SectionHead, textLink, ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "住む" };

const th = "border-b border-foreground px-2 py-2 md:px-3 text-right text-[11.5px] font-bold text-muted-foreground first:pl-0 first:text-left";
const td = "border-b border-border px-2 py-3 md:px-3 text-right first:pl-0 first:text-left";

export default async function LivePage() {
  const areas = await areaRepository.list();
  return (
    <section className="pt-9">
      <ViewHead title="住む">
        借りる人・買う人へ。家賃相場の参考、宅建業者の免許チェック入口。物件の掲載・媒介は行いません。数値はサンプルです（実データ未接続）。
      </ViewHead>

      <SectionHead title="家賃相場（参考）">
        <SampleBadge />
      </SectionHead>
      <p className="mb-3 max-w-[46em] text-[13px] text-muted-foreground">
        表示している賃料はすべて架空のサンプル値です。賃貸の成約賃料は公的な公開データベースがないため、正式版では参考値として出典を明記したうえで掲載します。
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className={th}>エリア</th>
              <th className={th}>1K</th>
              <th className={th}>1LDK</th>
              <th className={th}>2LDK</th>
              <th className={`${th} max-md:hidden`}>成約㎡単価（売買）</th>
            </tr>
          </thead>
          <tbody>
            {areas.map((a) => (
              <tr key={a.id}>
                <td className={td}>
                  <Link href={`/area/${a.id}`} className="text-[15px] font-bold text-foreground underline decoration-1 underline-offset-4">
                    {a.name}
                  </Link>
                </td>
                <td className={`${td} num`}>{a.rent[0]}万円</td>
                <td className={`${td} num`}>{a.rent[1]}万円</td>
                <td className={`${td} num`}>{a.rent[2]}万円</td>
                <td className={`${td} num max-md:hidden`}>{a.unit.toFixed(1)}万円/㎡</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12">
        <SectionHead title="宅建業者チェック" />
        <p className="max-w-[46em] text-muted-foreground">
          取引する不動産会社が宅地建物取引業の免許を持っているかは、免許番号（例：東京都知事（3）第○○○○○号）や商号で調べられます。行政処分の履歴は、免許の検索とは別のサイトで確認します。
        </p>
        <ul className="mt-3 grid gap-2">
          <li>
            <a className={textLink} href="https://etsuran2.mlit.go.jp/TAKKEN/takkenKensaku.do" target="_blank" rel="noopener noreferrer">
              免許の確認：国土交通省 建設業者・宅建業者等企業情報検索システム（外部サイト）↗
            </a>
          </li>
          <li>
            <a className={textLink} href="https://www.mlit.go.jp/nega-inf/" target="_blank" rel="noopener noreferrer">
              処分の確認：国土交通省 ネガティブ情報等検索サイト（外部サイト）↗
            </a>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              最近5年分の行政処分（免許取消・業務停止・指示）が対象です。都道府県によっては独自のサイトでも公開しているため、必要に応じて各自治体のサイトも確認してください。
            </p>
          </li>
        </ul>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Panel>
          <h3 className="text-lg font-bold">買う人の入口</h3>
          <p className="mb-4 mt-1 text-[13px] text-muted-foreground">気になる街の成約相場と、掲載価格が相場帯のどこにあるかを先に確認。</p>
          <LinkButton href="/area">エリア相場を見る</LinkButton>
        </Panel>
        <Panel>
          <h3 className="text-lg font-bold">費用の入口</h3>
          <p className="mb-4 mt-1 text-[13px] text-muted-foreground">諸費用・固定資産税・ローン返済の目安を前提つきで。</p>
          <LinkButton href="/tax">税金・諸費用を試算する</LinkButton>
        </Panel>
      </div>
    </section>
  );
}
