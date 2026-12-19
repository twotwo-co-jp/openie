"use client";

import { useState } from "react";
import { calcTaxRange, TAX_ASSUMPTIONS, TAX_RANGE_ASSUMPTIONS, type Range, type TaxPropertyType } from "@openie/calc";
import { fmtMan, fmtNum } from "@/lib/format";
import { SelectField, SliderField } from "./controls";
import { Kv, Muted, Panel, PanelTitle } from "./ui";

/** 下限は切り捨て・上限は切り上げて、万円単位の範囲表記にする。 */
const fmtRange = ({ lo, hi }: Range): string => {
  const l = Math.floor(lo), h = Math.ceil(hi);
  return l === h ? `${l.toLocaleString("ja-JP")}` : `${l.toLocaleString("ja-JP")}〜${h.toLocaleString("ja-JP")}`;
};

function Big({ label, value, unit, hot }: { label: string; value: string; unit?: string; hot?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-border py-3 first:border-t-0 md:block md:border-l md:border-t-0 md:px-3 md:py-3.5 md:first:border-l-0 md:first:pl-0">
      <span className="block text-[11px] font-bold text-muted-foreground">{label}</span>
      <b className={`num block whitespace-nowrap text-[clamp(18px,2.4vw,20px)] leading-tight ${hot ? "text-primary" : ""}`}>
        {value}
        {unit && <span className="ml-0.5 text-[.55em] font-medium text-muted-foreground">{unit}</span>}
      </b>
    </div>
  );
}

export function TaxForm() {
  const [price, setPrice] = useState(6000);
  const [type, setType] = useState<TaxPropertyType>("used");
  const [loan, setLoan] = useState(5000);
  const [rate, setRate] = useState(1.2);
  const [years, setYears] = useState(35);

  const r = calcTaxRange({ priceMan: price, type, loanMan: loan, rate: rate / 100, years });
  const A = TAX_ASSUMPTIONS;
  const R = TAX_RANGE_ASSUMPTIONS;

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1.05fr_.95fr]">
      <Panel>
        <SliderField label="物件価格" output={fmtMan(price)} value={price} onValueChange={setPrice} min={1000} max={20000} step={100} />
        <SelectField<TaxPropertyType>
          label="種別"
          value={type}
          onValueChange={setType}
          options={[
            { value: "used", label: "中古住宅" },
            { value: "new", label: "新築住宅" },
            { value: "land", label: "土地のみ" },
          ]}
        />
        <SliderField label="借入額" output={fmtMan(r.loanMan)} value={Math.min(loan, price)} onValueChange={setLoan} min={0} max={price} step={100} />
        <SliderField label="金利（年）" output={`${rate.toFixed(2)}%`} value={rate} onValueChange={setRate} min={0.2} max={4} step={0.05} />
        <SliderField label="返済期間" output={`${years}年`} value={years} onValueChange={setYears} min={5} max={40} />
      </Panel>
      <div className="md:sticky md:top-24">
        <Panel>
          <div className="grid border-y border-foreground md:grid-cols-3">
            <Big label="諸費用の目安" value={fmtRange(r.feesMan)} unit="万円" />
            <Big label="固定資産税等／年" value={fmtRange(r.annualPropertyTaxMan)} unit="万円" />
            <Big label="月々返済額" value={r.loanMan > 0 ? Math.round(r.monthlyYen).toLocaleString("ja-JP") : "—"} unit={r.loanMan > 0 ? "円" : undefined} />
          </div>
          <div className="mt-3.5">
            <Kv label="不動産取得税">{fmtRange(r.acquisitionTaxMan)}万円</Kv>
            <Kv label="登録免許税（抵当権設定を含む）">{fmtRange(r.registrationTaxMan)}万円</Kv>
            <Kv label="仲介手数料（法定上限・税込）">{type === "new" ? "なし（新築想定）" : `〜${fmtNum(r.brokerFeeCapMan)}万円`}</Kv>
            <Kv label="印紙税（目安）">{fmtMan(r.stampMan)}</Kv>
            <Kv label="ローン総返済額">{r.loanMan > 0 ? fmtMan(r.totalRepaymentMan) : "—"}</Kv>
          </div>
          <Muted>税費は範囲でのみ表示します。月々返済額とローン総返済額は、入力した条件から決まる計算値です。</Muted>
        </Panel>
        <Panel className="mt-5">
          <PanelTitle>前提（すべて表示します）</PanelTitle>
          <Muted>
            固定資産税評価額は価格の{R.assessedRatio.lo * 100}〜{R.assessedRatio.hi * 100}%と仮定。固定資産税{(A.propertyTaxRate * 100).toFixed(1)}%＋都市計画税{(A.cityPlanningTaxRate * 100).toFixed(1)}%で計算し、下限は住宅用地の特例などで約{R.propertyTaxReliefFactor * 100}%に下がる場合、上限は特例なしとしています。
          </Muted>
          <Muted>
            不動産取得税は、下限を軽減・控除で0円、上限を評価額×{A.acquisitionTaxRate * 100}%としています。登録免許税は、下限を軽減税率（評価額×{(R.registrationRate.lo * 100).toFixed(1)}%＋借入額×{(R.mortgageRegistrationRate.lo * 100).toFixed(1)}%）、上限を評価額×{(R.registrationRate.hi * 100).toFixed(1)}%＋借入額×{(R.mortgageRegistrationRate.hi * 100).toFixed(1)}%としています。
          </Muted>
          <Muted>
            仲介手数料は法定上限（価格×{A.brokerRate * 100}%＋{A.brokerFixedMan}万円）に消費税を加えた額で、実際は下回ることがあります。印紙税は目安額です。実際の税額は、物件の種類・面積・築年数・自治体の評価や軽減の適用で変わります。個別の税額は、自治体・司法書士・税理士に確認してください。
          </Muted>
        </Panel>
      </div>
    </div>
  );
}
