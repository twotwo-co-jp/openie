import type { Metadata } from "next";
import { LearnClient } from "@/components/LearnClient";
import { ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "学ぶ" };

export default function LearnPage() {
  return (
    <section className="pt-9">
      <ViewHead title="学ぶ">
        不動産データを読むときに知っておきたいことを解説します。一般的な解説であり、個別の投資・税務相談ではありません。
      </ViewHead>
      <LearnClient />
    </section>
  );
}
