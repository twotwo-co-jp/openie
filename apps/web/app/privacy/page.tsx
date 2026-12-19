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
                現在のOpen家は、会員登録・ログイン機能を持たず、氏名・メールアドレス等の個人情報を利用者から取得しません。ただし、下記2のとおりアクセス解析のための情報が収集されます。推定価格や税金・諸費用の試算に入力した値は、ブラウザ上で計算するだけで、サーバーに送信・保存しません。
              </p>
              <p>
                なお、サイトの配信に利用しているホスティング事業者（Vercel Inc.）の仕組みにより、アクセス時のIPアドレス、ブラウザの種類、アクセス日時などが、運用・障害対応・不正アクセス対策の目的でサーバーのログに記録されることがあります。
              </p>
              <p>
                「地図で探す」ページでは、地図の画像を国土地理院のサーバーから直接読み込みます。そのため、このページを開くと、利用者のIPアドレスやブラウザの情報が国土地理院のサーバーに送信されます。
              </p>
            </>
          ),
        },
        {
          heading: "2. Cookie・アクセス解析・広告",
          body: (
            <>
              <p>
                当サイトは、利用状況を把握してサイトを改善する目的で、Google LLC の「Google タグ マネージャー」を利用し、同サービスを通じて「Google アナリティクス」を配信しています。これらはCookieなどの識別子を使って、閲覧したページ、閲覧日時、流入元、利用している端末・ブラウザの種類、おおよその地域といった情報を収集します。収集した情報は、Google LLC のプライバシーポリシーに従って同社に送信・管理されます。
              </p>
              <p>
                収集される情報は統計的な分析に使用し、氏名・メールアドレス等の個人を特定する情報とは結びつけません。広告配信や、利用者を追跡して広告を表示する目的では使用していません。
              </p>
              <p>
                Cookieの利用は、ブラウザの設定で無効にできます。無効にしても、当サイトの閲覧・試算に支障はありません。Google アナリティクスによる収集は、
                <a href="https://tools.google.com/dlpage/gaoptout" className={textLink} target="_blank" rel="noopener noreferrer">Google アナリティクス オプトアウト アドオン</a>
                で停止できます。Googleによるデータの扱いは、
                <a href="https://policies.google.com/technologies/partner-sites" className={textLink} target="_blank" rel="noopener noreferrer">「Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用」</a>
                をご覧ください。
              </p>
              <p>今後、使用するツールや取得する情報を変更・追加する場合は、このページで事前にお知らせします。</p>
            </>
          ),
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
