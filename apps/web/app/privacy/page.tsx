import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Pending } from "@/components/Doc";
import { textLink } from "@/components/ui";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = { title: "プライバシーポリシー" };

export default function PrivacyPage() {
  return (
    <Doc
      title="プライバシーポリシー"
      lead="Open家が、利用者の情報をどう扱うかを説明します。現在の仕様に基づく内容で、機能を追加するときは事前に改定します。"
      sections={[
        {
          heading: "1. 取得する情報",
          body: (
            <>
              <p>
                現在のOpen家は、会員登録・ログイン機能を持たず、氏名・メールアドレス等の個人情報を利用者から取得しません。推定価格や税金・諸費用の試算に入力した値は、ブラウザ上で計算するだけで、サーバーに送信・保存しません。
              </p>
              <p>
                なお、サイトの配信に利用しているホスティング事業者（Vercel Inc.）の仕組みにより、アクセス時のIPアドレス、ブラウザの種類、アクセス日時などが、運用・障害対応・不正アクセス対策の目的でサーバーのログに記録されることがあります。
              </p>
            </>
          ),
        },
        {
          heading: "2. Cookie・アクセス解析・広告",
          body: <p>現在、アクセス解析ツールや広告配信、利用者を追跡するCookieは使用していません。導入する場合は、使用するツール、取得する情報、利用目的、停止の方法を、このページで事前にお知らせします。</p>,
        },
        {
          heading: "3. 外部サービスへのリンク",
          body: <p>当サイトには、国土交通省など外部サイトへのリンクがあります。リンク先での情報の取り扱いは、各サイトの方針に従います。</p>,
        },
        {
          heading: "4. 今後の機能追加について",
          body: <p>ログインして物件台帳を管理する機能などを追加する場合は、取得する情報・利用目的・保管期間・第三者提供の有無・削除の方法を定めたうえで、このポリシーを改定し、機能の提供前にお知らせします。</p>,
        },
        {
          heading: "5. お問い合わせ・開示等の請求",
          body: (
            <>
              <p>
                個人情報の取扱いに関するお問い合わせは、<Link href="/contact" className={textLink}>お問い合わせ</Link>からご連絡ください。
              </p>
              <p>運営者：<Pending value={OPERATOR.name} /></p>
            </>
          ),
        },
      ]}
    />
  );
}
