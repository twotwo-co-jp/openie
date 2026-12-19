import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Pending } from "@/components/Doc";
import { textLink } from "@/components/ui";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = { title: "運営者情報・編集方針" };

export default function AboutPage() {
  return (
    <Doc
      title="運営者情報・編集方針"
      lead="Open家（オープンイエ）の運営者と、データの扱い方についての方針です。"
      sections={[
        {
          heading: "運営者",
          body: (
            <dl className="grid grid-cols-[8em_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-muted-foreground">サイト名</dt>
              <dd>Open家（オープンイエ）／ openie.jp</dd>
              <dt className="text-muted-foreground">運営者</dt>
              <dd><Pending value={OPERATOR.name} /></dd>
              <dt className="text-muted-foreground">運営責任者</dt>
              <dd><Pending value={OPERATOR.representative} /></dd>
              <dt className="text-muted-foreground">所在地</dt>
              <dd><Pending value={OPERATOR.address} /></dd>
              <dt className="text-muted-foreground">問い合わせ</dt>
              <dd>
                <Link href="/contact" className={textLink}>お問い合わせ</Link>
              </dd>
            </dl>
          ),
        },
        {
          heading: "このサイトでしないこと",
          body: (
            <p>
              物件の掲載・売買や賃貸の媒介、投資の勧誘、個別銘柄・個別商品の推奨、税務・法律の相談は行いません。宅地建物取引業の免許を必要とするサービスではありません。
            </p>
          ),
        },
        {
          heading: "データの扱い（編集方針）",
          body: (
            <>
              <p>
                数字には、出典・集計の時点・事例件数を添えます。価格の推定は、近隣の事例件数が足りる場合に限り、単一の値ではなくレンジ（範囲）で示します。税金・諸費用も範囲で示し、前提条件を表示します。
              </p>
              <p>
                現在、掲載している数値はすべて架空のサンプルで、実データには接続していません。実データを使う場合は、利用規約に従って出典を明記し、加工の方法を公開します。
              </p>
              <p>
                誤りや古い情報に気づいた場合は、<Link href="/contact" className={textLink}>お問い合わせ</Link>からお知らせください。確認のうえ、訂正した場合はその旨を記録します。
              </p>
            </>
          ),
        },
        {
          heading: "広告・紹介報酬について",
          body: (
            <p>
              現在、広告や紹介報酬を受け取るリンクはありません。今後導入する場合は、該当するリンクや枠に「PR」と明示し、掲載の有無でデータや順位を変えません。
            </p>
          ),
        },
      ]}
    />
  );
}
