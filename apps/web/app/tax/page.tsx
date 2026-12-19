import type { Metadata } from "next";
import { TaxForm } from "@/components/TaxForm";
import { ViewHead } from "@/components/ui";

export const metadata: Metadata = { title: "税金・諸費用の試算" };

export default function TaxPage() {
  return (
    <section className="pt-9">
      <ViewHead title="税金・諸費用の試算">
        購入時の諸費用と毎年の固定資産税を範囲で、住宅ローン返済を計算値で、前提つきで示します。機械的な計算であり、個別の税務相談ではありません。入力は保存されません。
      </ViewHead>
      <TaxForm />
    </section>
  );
}
