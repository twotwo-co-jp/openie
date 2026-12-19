"use client";

import { useState } from "react";
import { calcInvestment } from "@openie/calc";
import { fmtMan, fmtPct } from "@/lib/format";
import { SelectField, SliderField } from "./controls";
import { Kv, Muted, Panel, PanelTitle } from "./ui";

export interface InvestArea {
  id: string;
  name: string;
  /** 取引価格の中央値（万円・70㎡換算） */
  median: number;
  /** 2LDKの家賃参考値（万円/月） */
  rent2ldk: number;
}

const MANUAL = "manual";

/** 符号つきの万円表記（赤字は「−」で示す）。 */
const fmtSigned = (v: number): string => `${v < 0 ? "−" : ""}${fmtMan(Math.abs(v))}`;

function Big({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-border py-3 first:border-t-0 md:block md:border-l md:border-t-0 md:px-3 md:py-3.5 md:first:border-l-0 md:first:pl-0">
      <span className="block text-[11px] font-bold text-muted-foreground">{label}</span>
      <b className="num block whitespace-nowrap text-[clamp(18px,2.4vw,20px)] leading-tight">
        {value}
        {unit && <span className="ml-0.5 text-[.55em] font-medium text-muted-foreground">{unit}</span>}
      </b>
    </div>
  );
}

export function InvestForm({ areas, isSample }: { areas: InvestArea[]; isSample: boolean }) {
  const [areaId, setAreaId] = useState<string>(MANUAL);
  const [price, setPrice] = useState(6000);
  const [rent, setRent] = useState(25);
  const [vacancy, setVacancy] = useState(8);
  const [mgmt, setMgmt] = useState(5);
  const [repair, setRepair] = useState(1);
  const [ptax, setPtax] = useState(12);
  const [loan, setLoan] = useState(4500);
  const [rate, setRate] = useState(1.8);
  const [years, setYears] = useState(30);

  function pickArea(id: string) {
    setAreaId(id);
    const a = areas.find((x) => x.id === id);
    if (!a) return;
    setPrice(Math.min(30000, Math.max(500, Math.round(a.median / 100) * 100)));
    setRent(a.rent2ldk);
  }

  const r = calcInvestment({
    priceMan: price,
    monthlyRentMan: rent,
    vacancy: vacancy / 100,
    mgmtRate: mgmt / 100,
    repairMonthlyMan: repair,
    propertyTaxMan: ptax,
    loanMan: loan,
    rate: rate / 100,
    years,
  });

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1.05fr_.95fr]">
      <Panel>
        <SelectField
          label={`初期値に使うエリア${isSample ? "（サンプル）" : ""}`}
          value={areaId}
          onValueChange={pickArea}
          options={[
            { value: MANUAL, label: "選ばない（自分で入力）" },
            ...areas.map((a) => ({ value: a.id, label: a.name })),
          ]}
        />
        <SliderField label="物件価格" output={fmtMan(price)} value={price} onValueChange={setPrice} min={500} max={30000} step={100} />
        <SliderField label="満室時の月額賃料（合計）" output={`${rent.toFixed(1)}万円`} value={rent} onValueChange={setRent} min={1} max={200} step={0.5} />
        <SliderField label="空室率" output={`${vacancy}%`} value={vacancy} onValueChange={setVacancy} min={0} max={40} />
        <SliderField label="管理委託料（賃料に対して）" output={`${mgmt}%`} value={mgmt} onValueChange={setMgmt} min={0} max={15} />
        <SliderField label="修繕・その他（月）" output={`${repair.toFixed(1)}万円`} value={repair} onValueChange={setRepair} min={0} max={30} step={0.1} />
        <SliderField label="固定資産税等（年）" output={`${ptax}万円`} value={ptax} onValueChange={setPtax} min={0} max={300} />
        <SliderField label="借入額" output={fmtMan(r.loanMan)} value={Math.min(loan, price)} onValueChange={setLoan} min={0} max={price} step={100} />
        <SliderField label="金利（年）" output={`${rate.toFixed(2)}%`} value={rate} onValueChange={setRate} min={0.2} max={6} step={0.05} />
        <SliderField label="返済期間" output={`${years}年`} value={years} onValueChange={setYears} min={5} max={40} />
      </Panel>
      <div className="md:sticky md:top-24">
        <Panel>
          <div className="grid border-y border-foreground md:grid-cols-3">
            <Big label="表面利回り" value={fmtPct(r.grossPct)} />
            <Big label="実質利回り" value={fmtPct(r.netPct)} />
            <Big label="返済後の年間CF" value={fmtSigned(r.cashFlowMan)} />
          </div>
          <div className="mt-3.5">
            <Kv label="年間の賃料収入（空室を引いた額）">{fmtMan(r.incomeMan)}</Kv>
            <Kv label="年間の経費（管理・修繕・税）">{fmtMan(r.expenseMan)}</Kv>
            <Kv label="年間の運営収益（返済前）">{fmtMan(r.noiMan)}</Kv>
            <Kv label="年間の返済額（元本＋利息）">{r.loanMan > 0 ? fmtMan(r.annualDebtMan) : "—"}</Kv>
            <Kv label="自己資金（価格−借入）">{fmtMan(r.equityMan)}</Kv>
            <Kv label="自己資金に対する年間CF">{r.equityYieldPct === null ? "—" : fmtPct(r.equityYieldPct)}</Kv>
            <Kv label="返済余裕率（運営収益÷返済額）">{r.dscr === null ? "—" : `${r.dscr.toFixed(2)}倍`}</Kv>
          </div>
          <Muted>入力した条件から決まる計算値です。将来の収益や、投資としての良し悪しを示すものではありません。</Muted>
        </Panel>
        <Panel className="mt-5">
          <PanelTitle>計算の前提（すべて表示します）</PanelTitle>
          <Muted>表面利回り＝満室時の年間賃料÷物件価格。実質利回り＝（空室と経費を引いた年間収益）÷物件価格。</Muted>
          <Muted>
            返済後の年間CFは、運営収益から元利均等返済の年間額を引いた現金の増減です。返済額には元本が含まれるため、
            ここがプラスでも会計上の利益とは一致しません。
          </Muted>
          <Muted>
            購入時の諸費用、所得税・住民税、減価償却、大規模修繕、売却時の損益、金利の変動は含みません。
            税金の目安は「税金・諸費用」で、範囲として確認できます。個別の判断は、税理士などの専門家に確認してください。
          </Muted>
          {isSample && <Muted>エリアを選ぶと、価格は中央値（70㎡換算）、賃料は2LDKの家賃参考値を初期値に入れます。いずれもサンプル（架空）の数値です。</Muted>}
          <Muted>スライダーの初期値は計算を見せるための例で、推奨する条件ではありません。入力は保存されません。</Muted>
        </Panel>
      </div>
    </div>
  );
}
