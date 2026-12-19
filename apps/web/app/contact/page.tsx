import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Pending } from "@/components/Doc";
import { textLink } from "@/components/ui";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = { title: "お問い合わせ" };

export default function ContactPage() {
  return (
    <Doc
      title="お問い合わせ"
      lead="データの誤り、掲載内容のご指摘、ご意見などはこちらから受け付けます。"
      sections={[
        {
          heading: "連絡先",
          body: (
            <p>
              <Pending value={OPERATOR.contact} />
            </p>
          ),
        },
        {
          heading: "お問い合わせの前に",
          body: (
            <>
              <p>
                物件の売買・賃貸の仲介、個別の投資判断、税務・法律の相談には対応できません。それぞれ、宅地建物取引業者、金融商品取扱業者、税理士・弁護士などの専門家にご相談ください。
              </p>
              <p>
                データの誤りを連絡いただくときは、該当ページのURL、誤りだと思う箇所、根拠となる資料（あれば）をお知らせください。
              </p>
            </>
          ),
        },
        {
          heading: "関連ページ",
          body: (
            <p>
              <Link href="/about" className={textLink}>運営者情報・編集方針</Link>／
              <Link href="/privacy" className={textLink}>プライバシーポリシー</Link>／
              <Link href="/terms" className={textLink}>利用規約・免責事項</Link>
            </p>
          ),
        },
      ]}
    />
  );
}
