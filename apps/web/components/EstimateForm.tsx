"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { calcEstimate, positionInRange, type EstimateType, type ListingPosition } from "@openie/calc";
import { fmtMan } from "@/lib/format";
import { RangeBand } from "./RangeBand";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { SelectField, SliderField } from "./controls";
import { Badge, Kv, Muted, Panel, PanelTitle, SrcNote } from "./ui";

interface AreaOption { id: string; name: string; unit: number; n: number }

const POSITION_LABEL: Record<ListingPosition, string> = {
  below: "相場帯より安い位置",
  low: "相場帯の下の方",
  mid: "相場帯の真ん中あたり",
  high: "相場帯の上の方",
  above: "相場帯より高い位置",
};

export function EstimateForm({ areas }: { areas: AreaOption[] }) {
  const initialAreaId = useSearchParams().get("area");
  const [areaId, setAreaId] = useState(areas.find((a) => a.id === initialAreaId)?.id ?? areas[0]!.id);
  const [type, setType] = useState<EstimateType>("mansion");
  const [size, setSize] = useState(70);
  const [age, setAge] = useState(15);
  const [walk, setWalk] = useState(8);
  const [listed, setListed] = useState("");

  const area = areas.find((a) => a.id === areaId)!;
  const r = calcEstimate({ unitMan: area.unit, sampleCount: area.n, type, sizeSqm: size, ageYears: age, walkMinutes: walk });
  const round10 = (v: number) => Math.round(v / 10) * 10;
  const listedMan = Number(listed);
  const diff = r && listedMan > 0 ? Math.round((listedMan / r.midMan - 1) * 100) : 0;

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1.05fr_.95fr]">
      <Panel>
        <SelectField label="所在地（エリア）" value={areaId} onValueChange={setAreaId} options={areas.map((a) => ({ value: a.id, label: `${a.name}（事例${a.n}件）` }))} />
        <SelectField<EstimateType>
          label="種別"
          value={type}
          onValueChange={setType}
          options={[
            { value: "mansion", label: "中古マンション" },
            { value: "house", label: "一戸建て" },
            { value: "land", label: "土地" },
          ]}
        />
        <SliderField label="専有面積／土地面積" output={`${size}㎡`} value={size} onValueChange={setSize} min={25} max={200} />
        <SliderField label="築年数" output={`${age}年`} value={age} onValueChange={setAge} min={0} max={50} />
        <SliderField label="最寄り駅まで徒歩" output={`${walk}分`} value={walk} onValueChange={setWalk} min={1} max={25} />
      </Panel>

      <div className="md:sticky md:top-24">
        <Panel>
          <Badge>参考価格レンジ</Badge>
          {r ? (
            <>
              <div className="num mb-0.5 mt-3 text-[clamp(26px,5vw,38px)] font-bold leading-tight text-primary">
                {fmtMan(round10(r.loMan))} 〜 {fmtMan(round10(r.hiMan))}
              </div>
              <Muted className="mt-0">中央の目安 {fmtMan(round10(r.midMan))}</Muted>
              <RangeBand lo={r.loMan} hi={r.hiMan} mid={r.midMan} label={`相場帯 ${fmtMan(round10(r.loMan))}〜${fmtMan(round10(r.hiMan))}`} />
              <div className="num mb-3.5 flex justify-between text-[12.5px] text-muted-foreground">
                <span>{fmtMan(round10(r.loMan))}</span>
                <span className="font-sans">相場帯</span>
                <span>{fmtMan(round10(r.hiMan))}</span>
              </div>
              <Kv label="根拠とした近隣事例">{area.n}件</Kv>
              <Kv label="エリア㎡単価（中央値）">{area.unit.toFixed(1)}万円/㎡</Kv>
              <Kv label="補正" compact>
                築年数 ×{r.ageFactor.toFixed(2)}／駅距離 ×{r.walkFactor.toFixed(2)}
                {type !== "mansion" && `／種別 ×${r.typeFactor.toFixed(2)}`}
              </Kv>
            </>
          ) : (
            <Muted className="mt-3">事例件数が少ないため、このエリアでは推定を表示しません。</Muted>
          )}
        </Panel>
        {r && (
          <Panel className="mt-5">
            <PanelTitle>掲載価格チェック</PanelTitle>
            <Field>
              <FieldLabel>掲載価格（万円）</FieldLabel>
              <Input type="number" min={0} step={10} placeholder="例：6800" value={listed} onValueChange={setListed} />
            </Field>
            {listedMan > 0 ? (
              <Muted className="mt-3">
                <Badge>{POSITION_LABEL[positionInRange(listedMan, r)]}</Badge>{" "}
                中央の目安に対して {diff >= 0 ? "+" : ""}{diff}%。安い／高いだけで良し悪しは決まりません。
              </Muted>
            ) : (
              <Muted className="mt-3">価格を入力すると判定が表示されます。</Muted>
            )}
          </Panel>
        )}
      </div>
      <SrcNote className="mt-0 md:col-span-2">
        <b className="text-foreground">方法と限界：</b>エリアの㎡単価中央値に面積・築年数・駅距離の補正を掛けた簡易推定です。室内状態・眺望・管理状態など個別要因は反映されません。数値は架空のサンプルです。
      </SrcNote>
    </div>
  );
}
