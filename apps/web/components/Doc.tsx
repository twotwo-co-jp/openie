import type { ReactNode } from "react";
import { OPERATOR } from "@/lib/operator";
import { Badge, ViewHead } from "./ui";

export interface DocSection {
  heading: string;
  body: ReactNode;
}

/** 規約・ポリシー用の共通レイアウト。運営者が未定の間は、その旨を上部に明示する。 */
export function Doc({ title, lead, sections }: { title: string; lead: string; sections: DocSection[] }) {
  return (
    <article className="pt-9">
      <ViewHead title={title}>{lead}</ViewHead>
      {OPERATOR.policyUpdated === null && (
        <p className="mb-6 flex flex-wrap items-center gap-2 border border-dashed border-input px-4 py-3 text-[13px] text-muted-foreground">
          <Badge variant="sample">案</Badge>
          開発中の暫定版です。運営者が確定し、内容を確認したうえで正式に公開します。
        </p>
      )}
      <div className="max-w-[42em]">
        {sections.map((s) => (
          <section key={s.heading} className="mb-8">
            <h2 className="mb-2 border-t border-border pt-4 text-lg font-semibold leading-snug">{s.heading}</h2>
            <div className="space-y-3 text-[15px] leading-[1.9]">{s.body}</div>
          </section>
        ))}
      </div>
      <p className="text-[12.5px] text-muted-foreground">
        制定・最終改定：{OPERATOR.policyUpdated ?? "未定"}
      </p>
    </article>
  );
}

export function Pending({ value }: { value: string | null }) {
  return value ? <>{value}</> : <span className="text-muted-foreground">未定（公開前に記載します）</span>;
}
