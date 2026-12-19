import Link from "next/link";
import { areaRepository } from "@openie/data";
import { MLIT_API_DISCLAIMER, MLIT_CREDIT, MLIT_PROCESSED, MLIT_SOURCE_URL } from "@/lib/attribution";
import { wrap } from "./ui";

export async function Footer() {
  const meta = await areaRepository.meta();
  return (
    <footer className="mt-[72px] border-t border-border pb-10 pt-5">
      <div className={`${wrap} grid gap-6 text-xs leading-[1.75] text-muted-foreground md:grid-cols-3`}>
        <p>
          <b className="text-muted-foreground">Open家（オープンイエ）</b> — 不動産データを、ひらく。
          {meta.isSample && "現在は開発中で、掲載の数値はすべて架空のサンプルです（実データ未接続）。"}
        </p>
        {meta.isSample ? (
          <p>
            架空のサンプルデータです。正式版では、国土交通省の公開データを加工して作成し、規約に沿って出典を明記します。公式データは町・大字級に匿名化され、全取引を網羅するものではありません。推定価格は参考価格のレンジであり、不動産鑑定評価ではありません。
          </p>
        ) : (
          <p>
            {MLIT_CREDIT}（{MLIT_SOURCE_URL}）。{MLIT_PROCESSED}。{MLIT_API_DISCLAIMER}。公式データは町・大字級に匿名化され、全取引を網羅するものではありません。推定価格は参考価格のレンジであり、不動産鑑定評価ではありません。
          </p>
        )}
        <p>当サイトは投資勧誘・個別銘柄の推奨・物件媒介・税務相談を行いません。広告・紹介報酬を受け取るリンクには「PR」と表示します。</p>
      </div>
      <nav aria-label="サイト情報" className={`${wrap} mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs`}>
        <Link href="/about" className="text-muted-foreground underline underline-offset-4 hover:no-underline">運営者情報・編集方針</Link>
        <Link href="/terms" className="text-muted-foreground underline underline-offset-4 hover:no-underline">利用規約・免責事項</Link>
        <Link href="/privacy" className="text-muted-foreground underline underline-offset-4 hover:no-underline">プライバシーポリシー</Link>
        <Link href="/contact" className="text-muted-foreground underline underline-offset-4 hover:no-underline">お問い合わせ</Link>
      </nav>
    </footer>
  );
}
